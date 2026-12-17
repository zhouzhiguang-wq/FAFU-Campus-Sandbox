import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

// Find broad, upright panes once per tile. Geometry remains owned by the
// streamer: no reference from the lookup keeps an evicted tile alive.
const faces=new WeakMap();
function sampleFaces(mesh) {
  if(faces.has(mesh))return faces.get(mesh);
  const {index,attributes:{position}}=mesh.geometry;
  const a=new THREE.Vector3(),b=a.clone(),c=a.clone(),normal=a.clone();
  const read=(p,i)=>p.fromBufferAttribute(position,index?index.getX(i):i).applyMatrix4(mesh.matrixWorld);
  const samples=[];
  for(let i=0;i<(index?.count??position.count);i+=3){
    read(a,i);read(b,i+1);read(c,i+2);
    b.sub(a);c.sub(a);
    normal.crossVectors(b,c);
    const area=normal.length()*.5;
    if(area<.067 || Math.abs(normal.y)>.035*area)continue;
    a.addScaledVector(b,1/3).addScaledVector(c,1/3);
    normal.y=0;normal.normalize();
    if(normal.x<-.001 || (Math.abs(normal.x)<=.001 && normal.z<0))normal.negate();
    const d=normal.dot(a);
    const key=Math.round(Math.atan2(normal.z,normal.x)*100)*10000+Math.round(d*2);
    samples.push({p:a.clone(),n:normal.clone(),d,key,area});
  }
  faces.set(mesh,samples);
  return samples;
}

// Only one extra, clipped, low-resolution pass for the most visible facade.
// Elsewhere the campus elevation atlas supplies the environment. Reproject
// the last capture as the user moves, instead of re-drawing on each frame.
export function facadeReflection(renderer) {
  const uniforms={
    qsMirror:{value:null},qsPlane:{value:new THREE.Vector4(0,0,0,0)},
    qsProjection:{value:new THREE.Matrix4()}
  };
  const mobile=matchMedia('(pointer:coarse),(max-width:700px)').matches;
  if(!renderer.extensions.has('EXT_color_buffer_float'))return {uniforms,update(){}};
  const probe=new Reflector(new THREE.BufferGeometry(),{
    textureWidth:mobile?384:896,textureHeight:mobile?448:576,multisample:0
  });
  const pose=new THREE.Vector3(),lastDir=pose.clone(),dir=pose.clone(),screen=pose.clone();
  const view=new THREE.Matrix4(),inverse=new THREE.Matrix4(),frustum=new THREE.Frustum();
  const zAxis=new THREE.Vector3(0,0,1);
  const groups=new Map();
  let last=0,lastZoom=0,lastFrame=0;
  function clear(){
    uniforms.qsPlane.value.set(0,0,0,0);
    uniforms.qsMirror.value=null;
  }
  function update(scene,camera,night,time) {
    if(night || camera.position.y>46){ clear();last=0;return; }
    camera.getWorldDirection(dir);
    const change=renderer.shadowMap.needsUpdate || lastZoom!==camera.projectionMatrix.elements[0];
    if(!change && last){
      if(pose.distanceToSquared(camera.position)<.008 && lastDir.dot(dir)>.9998)return;
      if(time-lastFrame<(mobile?220:105) && pose.distanceToSquared(camera.position)<2.5 && lastDir.dot(dir)>.96)return;
    }
    lastFrame=time;lastZoom=camera.projectionMatrix.elements[0];
    lastDir.copy(dir);pose.copy(camera.position);
    view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(view);
    let best=null,score=.022;
    groups.clear();
    const water=[];
    scene.traverseVisible(mesh=>{
      if(mesh.isReflector){water.push(mesh);return;}
      if(!mesh.isMesh || !mesh.geometry.attributes.qsPanel || mesh.isInstancedMesh ||
         !frustum.intersectsObject(mesh))return;
      for(const face of sampleFaces(mesh)){
        const {n,p,d,key,area}=face;
        const r2=p.distanceToSquared(pose);
        if(r2>102*102 || r2<.25)continue;
        const depth=Math.abs(n.dot(pose)-d);
        if(depth<1 || depth*depth<.018*r2)continue;
        screen.copy(p).applyMatrix4(view);
        if(screen.z<0 || screen.z>=1 || Math.abs(screen.x)>1.19 || Math.abs(screen.y)>1.19)continue;
        const weight=area*depth/(r2*Math.sqrt(r2))/(1.+screen.x**2+screen.y**2);
        const sum=(groups.get(key)??0)+weight;
        groups.set(key,sum);
        if(sum>score){best=face;score=sum;}
      }
    });
    last=1;
    clear();
    if(!best)return;
    const normal=best.n.clone();
    if(normal.dot(pose)<best.d)normal.negate();
    probe.position.copy(best.p).addScaledVector(normal,.14);
    probe.quaternion.setFromUnitVectors(zAxis,normal);
    probe.updateMatrixWorld();
    // Never recursively draw the river reflector or sample this target
    // from a pane inside the reflected view.
    try {
      for(const surface of water)surface.visible=false;
      probe.onBeforeRender(renderer,scene,camera);
    } finally {
      for(const surface of water)surface.visible=true;
    }
    uniforms.qsPlane.value.set(normal.x,0,normal.z,-normal.dot(best.p));
    inverse.copy(probe.matrixWorld).invert();
    uniforms.qsProjection.value.multiplyMatrices(probe.material.uniforms.textureMatrix.value,inverse);
    uniforms.qsMirror.value=probe.getRenderTarget().texture;
  }
  return {uniforms,update};
}
