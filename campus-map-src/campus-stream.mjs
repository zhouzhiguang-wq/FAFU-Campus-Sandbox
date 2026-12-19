import {shopSurface} from './survey-shop-print.mjs';
import {clearZijinShore} from './survey-zijin-bank.mjs';
import { archQingyun,alignWaterfront } from './survey-qingyun.mjs';
import { retireClinicShrubs } from './survey-clinic.mjs';
import { retireHemingTrees } from './survey-heming-trees.mjs';
import { alignHemingIsland } from './survey-heming-island.mjs';
import {clearAuditorium} from './survey-auditorium.mjs';
import {alignTwinDetail} from './survey-twin-detail.mjs';
import {alignLanding} from './survey-bowen-shore.mjs';
import {clearLibraryEntry} from './survey-street.mjs';
import {clearLibraryExit} from './survey-library-exit.mjs';
import {clearFarm} from './survey-farm-clear.mjs';
import {cutWutongRamp} from './survey-wutong-ramp.mjs';
import { alignHemingRoad } from './survey-heming-road.mjs';
import {clearSouthWing} from './survey-minxue-shell.mjs';
import {alignMinxueLane} from './survey-minxue-lane.mjs';
import { alignRamp } from './survey-minxue-ramp.mjs';
import {alignLumingLane} from './survey-luming-lane.mjs';
import { alignLumingSigns } from './survey-luming-night.mjs';
import { alignRende } from './survey-rende-align.mjs';
import { alignMeadow } from './survey-meadow.mjs';
import {alignTrack} from './survey-align.mjs';
import { alignHongyi } from './survey-hongyi.mjs';
import { alignWestRoad } from './survey-west-road.mjs';
import {alignSports} from './survey-sports.mjs';
import { identifyPanes } from './survey-light.mjs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { gunzipSync } from 'three/addons/libs/fflate.module.js';
import { projectSurface } from './campus-landscape.mjs';
import {clearLingyunFlags} from './survey-lingyun-flags.mjs';
import {clearSouthStreet} from './survey-south-clear.mjs';
import {clearLumingFour} from './survey-luming-four.mjs';
import {clearJingyi} from './survey-jingyi.mjs';

const version = '__GEOMETRY_VERSION__';
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const folder = new URL('./assets/hd/',location.href).href;
const detailURL = name => folder+name+'?v='+version;

export async function loadGLB(url, onProgress, signal, embedded) {
  let bytes;
  if (embedded) {
    bytes = Uint8Array.fromBase64 ? Uint8Array.fromBase64(embedded) :
      Uint8Array.from(atob(embedded),c=>c.charCodeAt(0));
  } else {
    const response = await fetch(url,{signal});
    if (!response.ok) throw new Error(response.status+' '+url);
    const total = Number(response.headers.get('content-length'));
    if (onProgress && response.body && total) {
      const reader = response.body.getReader();
      const parts=[];
      let size=0;
      while (true) {
        const {done,value} = await reader.read();
        if (done) break;
        parts.push(value);
        size += value.byteLength;
        onProgress(Math.min(1,size/total));
      }
      bytes = new Uint8Array(size);
      let offset=0;
      for (const part of parts) {
        bytes.set(part,offset);
        offset+=part.length;
      }
    } else bytes = new Uint8Array(await response.arrayBuffer());
  }
  onProgress?.(1);
  let data=bytes.buffer;
  if (bytes[0]===31 && bytes[1]===139) {
    data=typeof DecompressionStream==='function'
      ? await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
      : gunzipSync(bytes).buffer;
  }
  signal?.throwIfAborted?.();
  const gltf=await loader.parseAsync(data,'');
  // The full GLB contains materials. HD tiles resolve theirs below.
  const shop=gltf.scene.children.find(o=>o.userData.campusId==='P10');
  shop?.traverse(o=>{
    if(o.isMesh)o.material=shopSurface(shop.userData.campusId,o.material);
  });
  return gltf;
}

// The overview remains visible during transfer. Only exchange the meshes after
// every material used by the original Blender node has resolved.
export async function streamDetails(model,{renderer,lighting,foliage,swap,notify}) {
  const library=model.userData.library;
  for (const image of library.images) image.uri=detailURL(image.uri);
  const lawn = name => name==='grass' || name==='grass_bank';
  for (const m of library.materials) {
    // Both viewers use addLandscape's continuous grass instead of the baked map.
    if (lawn(m.name)) delete m.pbrMetallicRoughness.baseColorTexture;
  }
  let resources;
  const materials = new Map();
  function getMaterial(index) {
    if (materials.has(index)) return materials.get(index);
    const attempt = resources ??= loader.parseAsync(JSON.stringify(library),'');
    const result = attempt.then(data=>data.parser.getDependency('material',index)).then(m=>{
      // GLTFLoader resolves a material even if its image failed to transfer.
      const src=library.materials[index];
      if (!m || (src.pbrMetallicRoughness?.baseColorTexture && !m.map) ||
          (src.normalTexture && !m.normalMap) || (src.emissiveTexture && !m.emissiveMap)) {
        throw new Error('Incomplete material '+index);
      }
      return m;
    }).catch(error=>{
      if (resources===attempt) resources=null;
      materials.delete(index);
      throw error;
    });
    materials.set(index,result);
    return result;
  }
  const prepared = new Set();
  const aniso=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const jobs=[];
  for(const root of model.children) {
    const {file,box,decoded,campusId,source} = root.userData;
    if(!file || source==='水面、绿地与自然岸坡') continue;
    const bounds = new THREE.Box3(new THREE.Vector3(...box.slice(0,3)),new THREE.Vector3(...box.slice(3)));
    const preview = root.children.filter(child=>child.material?.name!=='water' && child.type!=='Reflector');
    jobs.push({root,bounds,preview,file,decoded,campusId,source,last:0,tries:0});
  }
  const compact=matchMedia('(pointer:coarse),(max-width:700px)').matches;
  const maxBytes=(compact ? 60 : 127)*1024*1024;
  const concurrent=compact ? 2 : 3;
  let loaded=0, pending=0, wanted=[], timer, serial=0;
  const frustum=new THREE.Frustum(), matrix=new THREE.Matrix4();
  function dispose(group) {
    group.traverse(mesh=>mesh.geometry?.dispose());
    group.removeFromParent();
  }
  function trim() {
    if (loaded<=maxBytes) return;
    for (const item of jobs.filter(j=>j.detail && !wanted.includes(j)).sort((a,b)=>a.last-b.last)) {
      for(const obj of item.preview) obj.visible=true;
      dispose(item.detail);
      item.detail=null;
      loaded-=item.decoded;
      swap(item.root,null);
      if (loaded<=maxBytes) break;
    }
  }
  async function fetchDetail(item) {
    pending++;
    const controller=item.loading=new AbortController();
    let group;
    try {
      group=(await loadGLB(detailURL(item.file),null,controller.signal)).scene;
      group.updateMatrixWorld(true);
      const assignments=[], defaults=new Set(), batch=new Set();
      group.traverse(node=>{
        if(!node.userData.sourceMaterials) return;
        node.userData.sourceMaterials.forEach((index,i)=>{
          const mesh=node.isMesh ? node : node.children[i];
          assignments.push(getMaterial(index).then(source=>{
            const material=shopSurface(item.campusId,source);
            if (lawn(material.name)) projectSurface(mesh,37);
            defaults.add(mesh.material);
            mesh.material=material;
            identifyPanes(mesh);
            if (material.name==='water') mesh.visible=false;
            if (!prepared.has(material)) batch.add(material);
            if (mesh.visible) {
              mesh.castShadow=!material.transparent && item.campusId!=='S01' &&
                !['water','grass','grass_bank','forest','lawn_far'].includes(material.name);
              mesh.receiveShadow=true;
            }
          }));
        });
      });
      await Promise.all(assignments);
      if(item.campusId==='S01') alignTrack(group);
      if(item.campusId==='P06') { alignSports(group); alignHongyi(group); }
      if(item.campusId==='P06' || item.campusId==='L09') alignWestRoad(group,item.campusId);
      if(item.campusId==='B03') archQingyun(group);
      alignRamp(group);
      alignMinxueLane(group);
      if(item.campusId==='T11')clearSouthWing(group,true);
      clearSouthStreet(group,item.source);
      if(item.campusId==='L07')clearLingyunFlags(group,true);
      if(item.campusId==='R06')clearLumingFour(group,true);
      if(item.campusId==='R11')clearJingyi(group,true);
      clearZijinShore(group);
      alignRende(group);
      alignLumingSigns(group);
      alignLumingLane(group,item.source);
      alignWaterfront(group);
      retireClinicShrubs(group);
      if(item.campusId==='R01')retireHemingTrees(group);
      alignHemingIsland(group);
      alignHemingRoad(group);
      cutWutongRamp(group);
      clearFarm(group);
      clearLibraryExit(group);
      clearLibraryEntry(group);
      alignLanding(group);
      clearAuditorium(group);
      alignTwinDetail(group);
      if(item.campusId==='L06'||item.source?.startsWith('滨水广场 · 乔木'))alignMeadow(group);
      for(const m of defaults) m.dispose();
      if (!wanted.includes(item) || controller.signal.aborted) return;
      for(const m of batch) {
        if(prepared.has(m)) { batch.delete(m); continue; }
        prepared.add(m);
        for(const texture of [m.map,m.emissiveMap,m.normalMap]) if(texture) texture.anisotropy=aniso;
        if (lawn(m.name)) {
          const surface=item.preview.find(obj=>obj.material?.name===m.name);
          if (surface) { m.map=surface.material.map; m.color.copy(surface.material.color); }
        }
      }
      if(batch.size) lighting.register(batch);
      for(const obj of item.preview) obj.visible=false;
      item.root.add(group);
      item.detail=group;
      group=null;
      item.root.updateMatrixWorld(true);
      loaded+=item.decoded;
      item.tries=0;
      foliage.dress(item.detail);
      swap(item.root,item.detail);
      trim();
    } catch(error) {
      if (!controller.signal.aborted) {
        console.warn('Detail tile unavailable',item.file,error);
        item.tries++;
        item.retry=performance.now()+2000;
        setTimeout(pump,2100);
      }
    } finally {
      if(group) dispose(group);
      item.loading=null;
      pending--;
      pump();
    }
  }
  function pump() {
    const now=performance.now();
    for(const item of wanted) {
      if(pending>=concurrent) break;
      if(item.detail || item.loading || item.retry>now || item.tries>=2) continue;
      fetchDetail(item);
    }
    const count=wanted.filter(j=>j.detail).length;
    const subjectReady=wanted[0]?.score===-1000 && !!wanted[0].detail;
    notify(count,wanted.length,wanted.some(j=>j.tries>=2),subjectReady);
  }
  function retry() {
    for (const item of jobs) { item.tries=0; item.retry=0; }
    pump();
  }
  window.addEventListener('online',retry);
  const ray=new THREE.Ray();
  function focus(camera,selected) {
    ray.origin.copy(camera.position);
    camera.getWorldDirection(ray.direction);
    matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(matrix);
    const candidates=[];
    const now=++serial;
    for(const job of jobs) {
      const distance=job.bounds.distanceToPoint(camera.position);
      const pinned=selected && job.campusId===selected;
      // The overview tile has no lettering on the far gable. Keep that
      // facade in the queue only while looking east from the bridge.
      const eastGable=job.campusId==='R07' && camera.position.y<10 &&
        Math.hypot(camera.position.x+49,camera.position.z-65)<13 && ray.direction.x>.85;
      // The distant mountains enclose the entire campus in their AABB.
      // Do not download that tile while the camera is high over the campus.
      if (!job.root.visible || (!pinned && (camera.position.y>230 || distance>(eastGable?300:190) ||
          !frustum.intersectsBox(job.bounds)))) continue;
      // A nearby facade at the centre of the screen takes precedence over
      // large groves whose bounding boxes cover several campus blocks.
      const facing=ray.intersectsBox(job.bounds);
      job.score=pinned ? -1000 : eastGable ? -30 : distance+(job.campusId ? 0 : 30)+
        (facing ? -40 : 0)+(job.decoded>12000000 ? 65 : 0);
      job.last=now;
      candidates.push(job);
    }
    candidates.sort((a,b)=>a.score-b.score);
    let bytes=0;
    wanted=candidates.filter(j=>{
      if (bytes && bytes+j.decoded>maxBytes) return false;
      bytes+=j.decoded;
      return true;
    });
    for (const item of jobs) if(!wanted.includes(item) && item.loading) item.loading.abort();
    trim();
    pump();
  }
  const eye=new THREE.Vector3(), rotation=new THREE.Quaternion();
  let previous,aspect;
  function update(camera,id) {
    // Orbit damping can leave subpixel changes indefinitely on animated views.
    // Let the download queue settle even while water and stars are animating.
    if (id===previous && aspect===camera.aspect && eye.distanceToSquared(camera.position)<.01 &&
        1-Math.abs(rotation.dot(camera.quaternion))<1e-7) return;
    eye.copy(camera.position);
    rotation.copy(camera.quaternion);
    previous=id;
    aspect=camera.aspect;
    clearTimeout(timer);
    timer=setTimeout(()=>focus(camera,id),160);
  }
  return {update,retry};
}
