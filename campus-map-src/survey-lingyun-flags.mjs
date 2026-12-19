import * as THREE from 'three';
import plan from './campus-layout.json' with {type:'json'};
import {groundPoint} from './survey-east-grid.mjs';
import {parts} from './survey-parts.mjs';

// Keep the stationing and crest of the original L07 stone arch (hongyi-west.py).
const north=groundPoint(plan.nodes.LS);
const along=groundPoint(plan.nodes.GN).sub(north).normalize();
const across=new THREE.Vector3(along.z,0,-along.x);
const yaw=Math.atan2(across.z,across.x),spacing=17.3/9;
const columns=[];
for(const side of [-1,1])for(let j=0;j<10;j++){
  const t=j/9;
  const p=north.clone().addScaledVector(across,3.044*side).addScaledVector(along,24.5-j*spacing);
  p.y=1.147-.836*t+2.92*t*(1-t);
  columns.push(p);
}

const cleared=new WeakSet();
export function clearLingyunFlags(root,detail=false){
  const point=new THREE.Vector3();
  root.traverse(m=>{
    const g=m.geometry;
    if(!m.isMesh||!g||cleared.has(g))return;
    if(!detail&&m.parent?.userData.campusId!=='L07')return;
    // Limit the replacement to this bridge. The Qingyun stone, red cloth
    // and stainless finishes are also used by other bridges.
    const name=m.material?.name||m.name;
    const preview=name==='facade';
    if(!preview&&!/(qingyun_(silk|vermilion|granite|infill)|hy_(steel|sill))$/.test(name))return;
    cleared.add(g);
    if(/(qingyun_(silk|vermilion)|hy_steel)$/.test(name)){
      g.setIndex([]);
      return;
    }
    const {position,color}=g.attributes,mask=new Uint8Array(position.count);
    for(let i=0;i<position.count;i++){
      point.fromBufferAttribute(position,i).applyMatrix4(m.matrixWorld);
      if(point.z<56.8||point.z>75.5)continue;
      // The mobile preview has one batch of stone, flags, and lamp fittings.
      if(preview&&color.getX(i)>.5&&color.getY(i)<.17&&color.getZ(i)<.17){
        mask[i]=1;continue;
      }
      point.sub(north);
      const u=Math.abs(Math.abs(point.dot(across))-3.044);
      const d=24.5-point.dot(along),v=Math.abs(d-Math.round(d/spacing)*spacing);
      // Only the square corners of a post, its cap and its inset dark joint.
      // This keeps the horizontal rails, their ends and both gold inscriptions.
      if(u>.106&&u<.14&&v>.106&&v<.14)mask[i]=1;
    }
    const keep=[],at=i=>g.index?g.index.getX(i):i;
    for(let i=0;i<(g.index?.count??position.count);i+=3){
      const a=at(i),b=at(i+1),c=at(i+2);
      if(!(mask[a]&&mask[b]&&mask[c]))keep.push(a,b,c);
    }
    g.setIndex(keep);
  });
}

// Cut granite has small dark mineral inclusions. Mipmaps average out the
// grain at distance so the near post and the full arch use one material.
function stoneFinish(kit){
  const n=256,pixels=new Uint8Array(n*n*4);
  let seed=91037;
  const random=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=4*(x+n*y),chip=random();
    const grey=chip<.115?60+66*random():165+82*random();
    pixels[i]=grey;pixels[i+1]=grey-2;pixels[i+2]=grey-3;pixels[i+3]=255;
  }
  const map=new THREE.DataTexture(pixels,n,n);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.colorSpace=THREE.SRGBColorSpace;
  map.generateMipmaps=true;
  map.magFilter=THREE.LinearFilter;map.minFilter=THREE.LinearMipmapLinearFilter;
  map.needsUpdate=true;
  return kit.material('lingyun_post',{map,vertexColors:true,roughness:.83});
}

function stonePost(){
  // [height above deck, half side, tint]. The recessed waist forms a thin
  // shadow below the cap; neither the rail height nor the pole base changes.
  const section=[[.186,.1175,0xd6d6d6],[1.543,.1175,0xffffff],
    [1.554,.108,0xa7a6a6],[1.574,.108,0x505052],
    [1.587,.1275,0xb7b7b7],[1.72,.1275,0xffffff],[1.741,.107,0xfffefa]];
  const pts=[],uv=[],rgb=[],indices=[];
  function face(corners,a,b){
    const k=pts.length/3;
    for(const [i,p] of corners.entries()){
      pts.push(...p);
      uv.push((i===1||i===2?1:0)*.62,(a===b?p[2]+.15:p[1])*2.45);
      rgb.push(...new THREE.Color(i<2?a:b).toArray());
    }
    indices.push(k,k+1,k+2,k,k+2,k+3);
  }
  for(let j=1;j<section.length;j++){
    const [low,r,a]=section[j-1],[high,s,b]=section[j];
    for(let i=0;i<4;i++){
      const c=Math.cos(i*Math.PI/2),t=Math.sin(i*Math.PI/2);
      const q=(x,y,z)=>[c*x-t*z,y,t*x+c*z];
      face([q(-r,low,r),q(r,low,r),q(s,high,s),q(-s,high,s)],a,b);
    }
  }
  const [h,r,tint]=section.at(-1);
  face([[-r,h,r],[r,h,r],[r,h,-r],[-r,h,-r]],tint,tint);
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  g.setIndex(indices);g.computeVertexNormals();
  return g;
}

export function addLingyunFlags(scene,materials){
  const kit=parts(scene,materials,'凌云桥 · 花岗岩柱帽与垂旗');
  const post=stonePost(),stone=stoneFinish(kit);
  const points=[],rgb=[],indices=[];
  // IMG_20261219_091037: a white sleeve, a short tie and a diagonal fold
  // from the pole tip. The free corners hang north, slightly into the span.
  const us=[0,.016,...Array.from({length:19},(_,i)=>(i+1)/20),.985,1];
  const vs=[0,.014,...Array.from({length:11},(_,i)=>(i+1)/12),.986,1];
  columns.forEach(({x,y,z},j)=>{
    const {tube,shape}=kit.frame(x,z,yaw,y);
    shape(post,0xffffff,0,0,0,1,1,1,stone);
    const pipe=(a,b,r,color)=>tube(color,a,b,r,kit.solid);
    pipe([0,0,1.725],[0,0,2.891],.0115,0xeeeae2);
    pipe([0,0,2.028],[0,0,2.875],.0126,0xe5d9d2);
    pipe([0,0,2.018],[0,0,2.037],.017,0xf8efe6);
    pipe([0,0,2.027],[.008,.026,1.985],.0034,0xe5ddd6);
    const phase=2.47*(j-15),flutter=Math.sin(phase);
    for(const [i,v] of vs.entries())for(const [k,u] of us.entries()){
      const fold=Math.sin(12*u-2*v+phase*.19);
      const ripple=Math.sin(21*u+3*v+phase);
      const drape=.626-.252*v+.032*flutter;
      const lateral=u*(.416+.145*v-.045*flutter);
      const depth=u*(-.032-.109*v+.051*flutter)+Math.sin(u*Math.PI)*(.032*fold+.009*ripple);
      const drop=.834*v+u*drape+.021*u*(1-u)*ripple+.019*u*u*Math.sin(v*6+phase);
      const n=points.length/3;
      points.push(x-.011+depth,y+2.877-drop,z-.006-lateral);
      const edge=(i===0||k===us.length-1||i===vs.length-1);
      const tone=new THREE.Color(edge?0xb72732:0xe2444a);
      tone.multiplyScalar(.95+.065*fold+.029*ripple);
      if(!k)tone.lerp(new THREE.Color(0xffcbc4),.37);
      rgb.push(...tone.toArray());
      const m=n-us.length;
      if(i&&k)indices.push(m-1,m,n,m-1,n,n-1);
    }
  });
  kit.finish();
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  g.setIndex(indices);g.computeVertexNormals();
  const cloth=kit.material('lingyun_cloth',{vertexColors:true,roughness:.78,side:THREE.DoubleSide});
  const flags=new THREE.Mesh(g,cloth);
  flags.name='凌云桥两侧红旗';
  flags.castShadow=flags.receiveShadow=true;
  kit.root.add(flags);
}
