import * as THREE from 'three';

// At RD69 the old stadium floodlight was 1.47 m inside the traffic lane.
// Move only the pole, upper frame and lenses. Coordinates are in metres, so
// this also works on the overview's combined facade and the local HD meshes.
export function alignTrack(root){
  if(!root)return;
  const p=new THREE.Vector3(),inverse=new THREE.Matrix4();
  root.updateWorldMatrix(true,true);
  root.traverse(mesh=>{
    if(!mesh.isMesh||mesh.isInstancedMesh)return;
    if(!['court_metal','dorm_frame','dorm_glass_light','night_lamp','facade'].includes(mesh.material?.name))return;
    const geo=mesh.geometry,positions=geo.attributes.position;
    inverse.copy(mesh.matrixWorld).invert();
    let moved=false;
    for(let i=0;i<positions.count;i++){
      p.fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld);
      if(Math.hypot(p.x-9.45,p.z-150.9)>(p.y>18?1.8:.27))continue;
      p.x-=4.18;
      p.z-=.62;
      p.applyMatrix4(inverse);
      positions.setXYZ(i,p.x,p.y,p.z);
      moved=true;
    }
    if(moved){
      positions.needsUpdate=true;
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
    }
  });
}
