// Generate the first interactive view and independent lossless detail tiles.
import {isShopPrint} from './survey-shop-print.mjs';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { gzipSync, gunzipSync } from 'node:zlib';
import { MeshoptEncoder } from 'meshoptimizer';
import { Box3, Matrix4, Quaternion, Vector3, Color } from 'three';

const separate = /^(water|hills|forest|lawn_far|grass|grass_bank|sidewalk|qs_.*|night_.*|dorm_green_glass|window_lit|zijin_night_.*|turf_.*|track_surface|bowen_road|bowen_pavers)$/;
const sampleColours = {
  sidewalk:0xc6c0b4, entry_tile_roof:0x46586e, care_ashlar:0xe0d8cd,
  bridge_stone:0xbdb9b2, qingyun_granite:0xb9b9b6, qingyun_infill:0xd3cfc6,
  stone:0xb8b3a8, entry_mosaic:0xe3dfd6, lab_roof_tiles:0x435872, lab_tile:0xe3ddd0,
  lab_brick:0xdbdbd4, care_pavers:0xa1998c, care_mosaic:0xe0dcd6, care_schist:0x93897e,
  care_walk:0xbab8ac, zijin_photo_details:0x506273, mx1_brushed:0x868d93,
  mx1_maple:0x8d5844, qs_curb:0xcac7bf, qs_terrace:0xd3c9bb, qs_stone:0xadaaa6,
  qs_slab:0xbbb9b3, qs_turf:0x819658, qs_band:0x767578
};

function unpack(compressed) {
  const bytes = gunzipSync(compressed);
  const end = 20 + bytes.readUInt32LE(12);
  const doc = JSON.parse(bytes.subarray(20,end));
  function read(index) {
    const acc = doc.accessors[index], view = doc.bufferViews[acc.bufferView];
    const Type = {5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[acc.componentType];
    const size = {VEC3:3,VEC2:2,SCALAR:1}[acc.type];
    if (!Type || (view.byteStride && view.byteStride !== size*Type.BYTES_PER_ELEMENT)) {
      throw new Error('Unexpected Blender accessor '+index);
    }
    return new Type(bytes.buffer,bytes.byteOffset+end+8+(view.byteOffset||0)+(acc.byteOffset||0),acc.count*size);
  }
  function image(index) {
    const view=doc.bufferViews[index];
    const start=end+8+(view.byteOffset||0);
    return bytes.subarray(start,start+view.byteLength);
  }
  return {doc,read,image};
}

function pack(json,parts,length) {
  const meta = Buffer.from(JSON.stringify(json));
  const chunk = Buffer.alloc(Math.ceil(meta.length/4)*4,32);
  meta.copy(chunk);
  const head = Buffer.alloc(20), body = Buffer.alloc(8);
  head.write('glTF'); head.writeUInt32LE(2,4); head.writeUInt32LE(28+length+chunk.length,8);
  head.writeUInt32LE(chunk.length,12); head.write('JSON',16);
  body.writeUInt32LE(length); body.write('BIN',4);
  return gzipSync(Buffer.concat([head,chunk,body,...parts]),{level:9});
}

// Extract exactly the original attributes and index order. Use INDICES instead of
// TRIANGLES here since the latter may rotate the corners within a triangle.
function detailTile(doc,read,root) {
  let length=0, decoded=0, faces=0;
  const nodes=[], meshes=[], accessors=[], bufferViews=[], parts=[];
  function attribute(i) {
    const a=doc.accessors[i], array=read(i);
    const mode=a.type==='SCALAR' ? 'INDICES' : 'ATTRIBUTES';
    const stride=array.byteLength/a.count;
    const src=new Uint8Array(array.buffer,array.byteOffset,array.byteLength);
    const data=MeshoptEncoder.encodeGltfBuffer(src,a.count,stride,mode);
    const check=new Uint8Array(src.length);
    MeshoptDecoder.decodeGltfBuffer(check,a.count,stride,data,mode);
    if (Buffer.compare(src,check)!==0) throw new Error('Geometry mismatch '+i);
    const ext={buffer:0,byteOffset:length,byteLength:data.byteLength,byteStride:stride,count:a.count,mode};
    bufferViews.push({buffer:1,byteOffset:decoded,byteLength:src.length,extensions:{EXT_meshopt_compression:ext}});
    decoded+=Math.ceil(src.length/4)*4;
    const size=Math.ceil(data.length/4)*4;
    parts.push(data,Buffer.alloc(size-data.length));
    length+=size;
    return accessors.push({...a,bufferView:bufferViews.length-1,byteOffset:0})-1;
  }
  function copy(index) {
    const node={...doc.nodes[index]};
    const id=nodes.push(node)-1;
    if(node.children) node.children=node.children.map(copy);
    if(node.mesh!==undefined) {
      const original=doc.meshes[node.mesh];
      const primitives=original.primitives.map(p=>{
        faces+=doc.accessors[p.indices].count/3;
        const attrs=Object.entries(p.attributes).map(([k,i])=>[k,attribute(i)]);
        return {...p,indices:attribute(p.indices),attributes:Object.fromEntries(attrs),material:undefined};
      });
      node.extras={...node.extras,sourceMaterials:original.primitives.map(p=>p.material)};
      node.mesh=meshes.push({primitives})-1;
    }
    return id;
  }
  const first=copy(root);
  const json={asset:{version:'2.0'},scene:0,scenes:[{nodes:[first]}],nodes,meshes,accessors,bufferViews,
    extensionsUsed:['EXT_meshopt_compression'],extensionsRequired:['EXT_meshopt_compression'],
    buffers:[{byteLength:length},{byteLength:decoded,extensions:{EXT_meshopt_compression:{fallback:true}}}]};
  return {data:pack(json,parts,length),decoded,faces};
}

function writeGlb(nodes, groups) {
  const parts = [], bufferViews = [], accessors = [], meshes = [], materials = [];
  const palette = new Map();
  let length = 0, decodedLength = 0;
  function append(array,type,min,max) {
    const width = {SCALAR:1,VEC3:3,VEC4:4}[type];
    const count = array.length/width, byteStride = width*array.BYTES_PER_ELEMENT;
    const mode = type==='SCALAR' ? 'TRIANGLES' : 'ATTRIBUTES';
    const data = MeshoptEncoder.encodeGltfBuffer(new Uint8Array(array.buffer),count,byteStride,mode);
    const ext = {buffer:0,byteOffset:length,byteLength:data.length,byteStride,count,mode};
    const index = bufferViews.push({buffer:1,byteOffset:decodedLength,byteLength:array.byteLength,
      extensions:{EXT_meshopt_compression:ext}})-1;
    decodedLength += Math.ceil(array.byteLength/4)*4;
    parts.push(data);
    const padding = (4-data.length%4)%4;
    parts.push(Buffer.alloc(padding));
    length += data.length+padding;
    return accessors.push({bufferView:index,type,min,max,count,
      componentType:array instanceof Float32Array ? 5126 : array instanceof Uint8Array ? 5121 :
        array instanceof Uint16Array ? 5123 : 5125,normalized:array instanceof Uint8Array || undefined})-1;
  }
  let triangles = 0;
  for (const g of groups.values()) {
    if (!g.index.length) continue;
    if (!palette.has(g.name)) {
      palette.set(g.name,materials.push({name:g.name,doubleSided:true,pbrMetallicRoughness:{
        baseColorFactor:g.colour,metallicFactor:0,roughnessFactor:.83
      }})-1);
    }
    const attr = {POSITION:append(new Float32Array(g.vertices),'VEC3',g.min,g.max)};
    if (g.colours.length) attr.COLOR_0 = append(new Uint8Array(g.colours),'VEC4');
    const Index = g.vertices.length/3>65535 ? Uint32Array : Uint16Array;
    const primitive = {attributes:attr,indices:append(new Index(g.index),'SCALAR'),material:palette.get(g.name)};
    const mesh = meshes.push({primitives:[primitive]})-1;
    g.root.children.push(nodes.length);
    nodes.push({mesh,scale:[.001,.001,.001]});
    triangles += g.index.length/3;
  }
  const json = {asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes,meshes,materials,
    extensionsRequired:['EXT_meshopt_compression'],extensionsUsed:['EXT_meshopt_compression'],
    bufferViews,accessors,buffers:[{byteLength:length},{byteLength:decodedLength,
      extensions:{EXT_meshopt_compression:{fallback:true}}}]};
  const gzip = pack(json,parts,length);
  console.log('Overview:',{triangles,meshes:meshes.length,decodedLength,gzip:gzip.length});
  return gzip;
}

export async function mobileModel(compressed, catalog, emit) {
  await Promise.all([MeshoptEncoder.ready,MeshoptDecoder.ready]);
  const {doc,read,image} = unpack(compressed);
  const images=doc.images.map(({bufferView,mimeType,name},i)=>{
    const uri='map-'+i+(mimeType==='image/jpeg'?'.jpg':'.png');
    emit(uri,image(bufferView));
    return {name,uri,mimeType};
  });
  // Textures are downloaded only on first use and shared by all tiles.
  const library={asset:{version:'2.0'},scene:0,scenes:[{nodes:[]}],nodes:[],images,
    extensionsUsed:doc.extensionsUsed,materials:doc.materials,textures:doc.textures,samplers:doc.samplers};
  const scene = {name:'Campus',children:[],extras:{library}};
  const nodes = [scene], groups = new Map(), ids = new Map();
  function addNode(node) {
    scene.children.push(nodes.length);
    nodes.push(node);
  }
  const up = new Vector3(), tmp = new Vector3(), bounds = new Box3();
  // Collapse detailed botanical meshes to one record per rooted trunk. The
  // viewer draws these in the same instanced batches as the roadside planting.
  const trees = new Map();
  function treeBases(positions,world,root) {
    for (let i=0;i<positions.length;i+=3) {
      tmp.fromArray(positions,i).applyMatrix4(world);
      if (tmp.y>.21 || tmp.y<-.1) continue;
      const x=Math.round(tmp.x), z=Math.round(tmp.z);
      if (trees.has(x+4096*z)) continue;
      trees.set(x+4096*z,true);
      (root.extras.trees ??= []).push(Math.round(tmp.x*10),Math.round(tmp.z*10));
    }
  }
  function addPrimitive(primitive,world,root) {
    const mat = doc.materials[primitive.material], name = mat.name;
    if(root.extras.campusId==='T04' && name==='survey_rock')return;
    const {min,max}=doc.accessors[primitive.attributes.POSITION];
    bounds.union(new Box3(new Vector3(...min),new Vector3(...max)).applyMatrix4(world));
    const lawn = ['L04','L10'].includes(root.extras.campusId);
    if (!lawn && !isShopPrint(root.extras.campusId,name) && /^leaf_|^ls_(leaf|sage|tip|bark)$/.test(name)) return;
    const positions = read(primitive.attributes.POSITION);
    if (!lawn && name==='trunk') return treeBases(positions,world,root);
    const pbr = mat.pbrMetallicRoughness;
    let colour = pbr.baseColorFactor?.slice(0,3) ?? [1,1,1];
    if (pbr.baseColorTexture && name!=='qs_asphalt') {
      colour = new Color(sampleColours[name] ?? (name.startsWith('zijin_night') ? 0x566678 : 0xe4e1d9)).toArray();
    }
    const vertexColour = !separate.test(name);
    const batch = vertexColour ? 'facade' : name;
    const key = root.name+'/'+batch;
    if (!groups.has(key)) groups.set(key,{name:batch,root,vertices:[],colours:[],index:[],lookup:new Map(),
      colour:vertexColour ? [1,1,1,1] : [...colour,1], min:[Infinity,Infinity,Infinity],max:[-Infinity,-Infinity,-Infinity]});
    const g = groups.get(key);
    const rgb = colour.map(n=>Math.round(n*255));
    const colourKey = vertexColour ? primitive.material : 0;
    const terrain = name==='lawn_far' || name==='forest';
    const fine = /^(night_|qs_|ut_|turf_|track_|white$|water$|grass|ls_|road|window_lit)/.test(name);
    const text = /gold|bronze|sign|merlot|photo_net|joint|care_white/.test(name);
    // Round finer than a screen pixel in overview. Preserve elevations on
    // stacked horizontal surfaces, and keep painted lines on top of roads.
    const step = terrain ? 1 : fine ? 2 : text ? 30 : 8;
    const vertical = terrain ? 1 : fine ? 1 : text ? 24 : 4;
    const coords = new Int32Array(positions.length);
    const remap = new Int32Array(positions.length/3).fill(-1);
    for(let i=0;i<positions.length;i+=3) {
      tmp.fromArray(positions,i).applyMatrix4(world).multiplyScalar(1000);
      coords[i]=Math.round(tmp.x/step)*step;
      coords[i+1]=Math.round(tmp.y/vertical)*vertical;
      coords[i+2]=Math.round(tmp.z/step)*step;
    }
    function point(i) {
      if (remap[i]>=0) return remap[i];
      const j=i*3, x=coords[j], y=coords[j+1], z=coords[j+2];
      const id = x+','+y+','+z+','+colourKey;
      let index = g.lookup.get(id);
      if (index===undefined) {
        index = g.vertices.length/3;
        g.lookup.set(id,index);
        g.vertices.push(x,y,z);
        if(vertexColour) g.colours.push(...rgb,255);
        for (let k=0;k<3;k++) {
          g.min[k]=Math.min(g.min[k],coords[j+k]);
          g.max[k]=Math.max(g.max[k],coords[j+k]);
        }
      }
      remap[i]=index;
      return index;
    }
    const minArea = terrain ? 0 : fine ? .001 : text ? .012 : .024;
    const threshold = (minArea*2e6)**2;
    const ix = read(primitive.indices);
    for (let i=0;i<ix.length;i+=3) {
      const a=ix[i]*3, b=ix[i+1]*3, c=ix[i+2]*3;
      const ux=coords[b]-coords[a], uy=coords[b+1]-coords[a+1], uz=coords[b+2]-coords[a+2];
      const vx=coords[c]-coords[a], vy=coords[c+1]-coords[a+1], vz=coords[c+2]-coords[a+2];
      if ((uy*vz-uz*vy)**2+(uz*vx-ux*vz)**2+(ux*vy-uy*vx)**2<=threshold) continue;
      g.index.push(point(ix[i]),point(ix[i+1]),point(ix[i+2]));
    }
  }
  function walk(index,parent,root) {
    const node = doc.nodes[index];
    if(root.extras.campusId==='T11' && node.name?.includes('天演路与池岸'))return;
    const local = node.matrix ? new Matrix4().fromArray(node.matrix) :
      new Matrix4().compose(new Vector3(...(node.translation??[0,0,0])),
        new Quaternion(...(node.rotation??[0,0,0,1])),new Vector3(...(node.scale??[1,1,1])));
    const world = parent.clone().multiply(local);
    // Keep the original light positions independently of which tiles are loaded.
    if (node.extras?.nightColor!==undefined) {
      addNode({name:node.name,extras:node.extras,translation:up.setFromMatrixPosition(world).toArray()});
    }
    if (node.mesh!==undefined) for(const p of doc.meshes[node.mesh].primitives) addPrimitive(p,world,root);
    for(const child of node.children??[]) walk(child,world,root);
  }
  let triangles=0, total=0;
  for(const index of doc.scenes[doc.scene??0].nodes) {
    const node=doc.nodes[index];
    const id=node.extras?.campusId;
    const name=id || 'env-'+index;
    const root={name,children:[],extras:{campusId:id,source:node.name}};
    bounds.makeEmpty();
    if (node.mesh!==undefined || node.children?.length) {
      addNode(root);
      if(id) ids.set(id,root);
      const tile=detailTile(doc,read,index);
      if(tile.faces) {
        const file=name+'.glb.gz';
        emit(file,tile.data);
        Object.assign(root.extras,{file,decoded:tile.decoded,faces:tile.faces});
        triangles+=tile.faces;
        total+=tile.data.length;
      }
    }
    walk(index,new Matrix4(),root);
    if(root.extras.file) root.extras.box=[...bounds.min,...bounds.max];
  }
  console.log('Verified original HD geometry:',triangles,'triangles,',total,'compressed bytes');
  const result = writeGlb(nodes,groups);
  // The depot, bike shelter and sorting station are built from the ground survey after loading either base model.
  for (const {id} of catalog.features) if (!['P12','P13','P14'].includes(id) && !ids.get(id)?.children.length) throw new Error('Lost campus feature '+id);
  return result;
}
