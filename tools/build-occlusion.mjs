import {placements} from '../campus-map-src/survey-east-grid.mjs';
// Rebuild the daylight ground-contact atlas when structural geometry changes.
// node tools/build-occlusion.mjs   (reads only the local, assembled GLB)
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync, gzipSync } from 'node:zlib';
import { Matrix4, Quaternion, Vector3 } from 'three';

const binary=gunzipSync(readFileSync(new URL('../assets/campus-model.glb.gz',import.meta.url)));
const end=20+binary.readUInt32LE(12);
const gltf=JSON.parse(binary.subarray(20,end));
function read(i) {
  const a=gltf.accessors[i], view=gltf.bufferViews[a.bufferView];
  const T={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType];
  const width={VEC3:3,SCALAR:1}[a.type];
  if(!T || !width || view.byteStride && view.byteStride!==width*T.BYTES_PER_ELEMENT) {
    throw new Error('Unexpected GLB accessor '+i);
  }
  return new T(binary.buffer,binary.byteOffset+end+8+(view.byteOffset||0)+(a.byteOffset||0),a.count*width);
}

// Use the same world projection as surveyPoint. Leave a border wider than
// the filter kernel on all sides. Fill at 2x to keep narrow columns.
const width=4096, extent=768, size=2*width, scale=size/extent;
const solid=new Uint8Array(size*size), overhang=new Uint8Array(size*size);
function span(bitmap,y,start,end) {
  const from=Math.ceil(start-.5), to=Math.ceil(end-.5);
  if(y<0 || y>=size || from<0 || to>size)throw new Error('Increase atlas bounds');
  bitmap.fill(1,y*size+from,y*size+to);
}
function scan(a,b,callback) {
  if(a.z>b.z)[a,b]=[b,a];
  const slope=(b.x-a.x)/(b.z-a.z);
  for(let z=Math.ceil(a.z-.5);z<b.z-.5;z++) callback(z,a.x+(z+.5-a.z)*slope);
}

function raster(primitive,world) {
  const raw=read(primitive.attributes.POSITION), idx=read(primitive.indices);
  const vertices=Array.from({length:raw.length/3},(_,i)=>{
    const p=new Vector3().fromArray(raw,i*3).applyMatrix4(world);
    p.x=size*.5+p.x*scale;
    p.z=size*.5+p.z*scale;
    return p;
  });
  // Slice above steps and planting beds. A plan footprint would darken
  // porticoes right up to the kerb, obliterating the individual pillars.
  const rows=new Map(), h=1.247;
  for(let i=0;i<idx.length;i+=3) {
    const a=vertices[idx[i]], b=vertices[idx[i+1]], c=vertices[idx[i+2]];
    const low=Math.min(a.y,b.y,c.y), high=Math.max(a.y,b.y,c.y);
    if(low<=h && high>h) {
      const points=[];
      for(const [u,v] of [[a,b],[b,c],[c,a]]) {
        if((u.y>h)===(v.y>h))continue;
        points.push(u.clone().lerp(v,(h-u.y)/(v.y-u.y)));
      }
      const [p,q]=points;
      scan(p,q,(z,x)=>{
        if(!rows.has(z))rows.set(z,[]);
        rows.get(z).push(x);
      });
    }
    // Project the underside and deck of low balconies separately from
    // floor contacts so that the larger shadow stays much softer.
    if(low<2.35 || high>7.4 || high-low>.045)continue;
    const [p,q,r]=[a,b,c].sort((u,v)=>u.z-v.z);
    const dx=(r.x-p.x)/(r.z-p.z);
    const project=(z,x)=>{
      const edge=p.x+(z+.5-p.z)*dx;
      span(overhang,z,Math.min(edge,x),Math.max(edge,x));
    };
    scan(p,q,project);
    scan(q,r,project);
  }
  for(const [z,xs] of rows) {
    xs.sort((a,b)=>a-b);
    // Only fill closed cross sections. Rails and uncapped walls can
    // contribute a thin contact but must never cast a solid stripe.
    if(xs.length%2) {
      for(const x of xs)span(solid,z,x-.65,x+.65);
    } else {
      for(let i=0;i<xs.length;i+=2)span(solid,z,xs[i],xs[i+1]);
    }
  }
}
function visit(i,parent) {
  const n=gltf.nodes[i];
  const local=n.matrix ? new Matrix4().fromArray(n.matrix) : new Matrix4().compose(
    new Vector3(...(n.translation??[])),new Quaternion(...(n.rotation??[])),new Vector3(...(n.scale??[1,1,1])));
  const world=parent.clone().multiply(local);
  for(const p of gltf.meshes[n.mesh]?.primitives??[]) {
    const name=gltf.materials[p.material].name;
    if(!/leaf|trunk|wire|joint|lamp|banner|grass|lawn|stake|marking|sign/.test(name))raster(p,world);
  }
  for(const j of n.children??[])visit(j,world);
}
for(const id of gltf.scenes[gltf.scene??0].nodes) {
  const key=gltf.nodes[id].extras?.campusId;
  if(/^[PRTG]\d+$/.test(key))visit(id,placements[key]??new Matrix4());
}

// Integrate the fraction of sky obscured at several radii. Two box passes
// per axis avoid ringing and hide all pixel steps on diagonal walls.
const result=new Float32Array(width*width);
function blur(buffer,temp,r) {
  const factor=1/(2*r+1);
  function pass(input,output) {
    for(let row=0;row<width;row++) {
      const i=row*width;
      let sum=0;
      for(let j=0;j<=r;j++)sum+=input[i+j];
      for(let j=0;j<width;j++) {
        output[j*width+row]=sum*factor;
        if(j>=r)sum-=input[i+j-r];
        if(j+r+1<width)sum+=input[i+j+r+1];
      }
    }
  }
  pass(buffer,temp);
  pass(temp,buffer);
}
function shade(mask,weights) {
  const m=new Float32Array(width*width), temp=new Float32Array(m.length);
  for(let z=0;z<width;z++)for(let x=0;x<width;x++) {
    const j=z*2*size+x*2;
    m[z*width+x]=.25*(mask[j]+mask[j+1]+mask[j+size]+mask[j+size+1]);
  }
  for(const [r,w] of weights) {
    if(r) {blur(m,temp,r); blur(m,temp,r);}
    for(let j=0;j<m.length;j++)result[j]+=m[j]*w;
  }
}
shade(solid,[[0,.12],[1,.33],[3,.27],[8,.21],[18,.12]]);
shade(overhang,[[7,.14],[16,.09]]);
// Quantise the prefiltered visibility rather than shipping a full lightmap.
// One step modulates at most 1.6% of linear light before bilinear filtering.
const output=Uint8Array.from(result,t=>Math.round(Math.round(Math.min(1,t)*39)*255/39));
const data=gzipSync(output,{level:9}).toString('base64');
console.log('Daylight atlas:',data.length,'bytes');
const source='// Generated by tools/build-occlusion.mjs.\nexport const span='+extent+', side='+width+';\nexport const encoded='+JSON.stringify(data)+';\n';
if(data.length>495000)throw new Error('Adjust quantization before updating the atlas');
writeFileSync(new URL('../campus-map-src/survey-occlusion-data.mjs',import.meta.url),source);
