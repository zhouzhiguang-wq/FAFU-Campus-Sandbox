// Run after npm run build. These probes exercise the actual triangulated
// surface, including the segment once blocked by the garage access road.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Raycaster,Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {clearZijinShore} from '../campus-map-src/survey-zijin-bank.mjs';
import {garagePoint,garageEnd,street} from '../campus-map-src/survey-zijin-lines.mjs';

function checkReach(mesh){
  const ray=new Raycaster(new Vector3(),new Vector3(0,-1,0));
  function wet(x,z){
    ray.ray.origin.set(x,12,z);
    return ray.intersectObject(mesh,false).length>0;
  }
  const route=[[-49,67],[-37,67],[-23,66],[-10,66],[2,64],[12,63],[25,56],
    [38,51],[48.1,46.15],[54,42],[61,35],[66,27],[69,14]];
  for(let i=1;i<route.length;i++){
    const [x,z]=route[i-1],[a,b]=route[i];
    for(let j=0;j<=40;j++){
      assert(wet(x+j*(a-x)/40,z+j*(b-z)/40),'Broken river segment '+i);
    }
  }
  for(let i=0;i<=100;i++){
    const t=i/100,point=street.getPointAt(t),d=street.getTangentAt(t);
    for(const side of [-1,0,1]){
      assert(!wet(point.x-d.z*3.63*side,point.z+d.x*3.63*side),'Dining lane over water');
      const [x,z]=garagePoint(22.49+(garageEnd-22.49)*t,19.72+3.355*side);
      assert(!wet(x,z),'Garage lane over water');
    }
  }
}

for(const file of ['campus-overview','hd/env-731']){
  const data=gunzipSync(readFileSync(new URL('../dist/assets/'+file+'.glb.gz',import.meta.url)));
  const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const {scene}=await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'');
  scene.updateMatrixWorld(true);
  // HD tiles normally receive their named materials from the streaming loader.
  scene.traverse(m=>{
    if(m.isMesh && m.name.includes('植栽岸线') && m.name.endsWith('water')){
      m.material=m.material.clone();m.material.name='water';
    }
  });
  clearZijinShore(scene);
  let channels=0,retired=0;
  scene.traverse(m=>{
    if(!m.isMesh)return;
    const source=m.parent.userData.source||m.parent.name;
    if(source.includes('图书馆至子衿餐厅')&&m.material.name==='water'){
      checkReach(m);channels++;
    }
    if(source==='校园 · 博文图书馆'&&['qs_asphalt','qs_gold'].includes(m.material.name)){
      assert.equal(m.geometry.index.count,0,'Old garage road still present');
      retired++;
    }
  });
  assert.equal(channels,1);
  if(file==='campus-overview')assert.equal(retired,2);
  console.log(file,'Lingyun to Qingyun verified');
}
