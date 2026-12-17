import * as THREE from 'three';
import plan from './campus-layout.json';
import {groundPoint} from './campus-landscape.mjs';
import {parts} from './survey-parts.mjs';
import {addWestGarden, retireWestBed} from './survey-sports-garden.mjs';

// Local x points to the arcade, z down the street, just as in hongyi-west.py
// with the Blender north axis reflected for the WebGL scene.
const north=groundPoint(plan.nodes.HYW);
const delta=groundPoint(plan.nodes.HYS).sub(north);
const angle=Math.atan2(-delta.x,delta.z);
const aligned=new WeakSet();

// The two stencils face in opposite directions in IMG_20261216_104049.
// Reuse the original raised type. Leave its yellow border and all kerbs fixed.
export function alignSports(root) {
  root.updateWorldMatrix(true,true);
  const p=new THREE.Vector3();
  const base=new THREE.Matrix4().makeRotationY(-angle).setPosition(north);
  retireWestBed(root,base.clone().invert());
  const extra=[];
  root.traverse(mesh=>{
    if(!mesh.isMesh || mesh.material?.name!=='hy_stencil')return;
    const geo=mesh.geometry;
    if(aligned.has(geo))return;
    const local=base.clone().invert().multiply(mesh.matrixWorld);
    const inverse=local.clone().invert();
    const pos=geo.attributes.position;
    let changed=false;
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(local);
      if(Math.abs(p.x)>1.65 || p.y<.13 || p.y>.145)continue;
      const near=p.z<39;
      const middle=.128+(near?2.5:7.5)*93.57/12;
      if(Math.abs(p.z-middle)>.81)continue;
      p.x*=near?-.845:.845;
      if(near)p.z=2*middle-p.z;
      p.applyMatrix4(inverse);
      pos.setXYZ(i,p.x,p.y,p.z);
      changed=true;
    }
    if(changed){
      pos.needsUpdate=true;
      geo.computeVertexNormals();
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
      aligned.add(geo);
    }
    // A second copy of the near stencil lies between the dashes, in
    // front of the lamp, before the original model's first marking.
    const index=geo.index;
    const selected=[];
    for(let i=0;i<(index?.count??pos.count);i+=3){
      const a=index?index.getX(i):i;
      p.fromBufferAttribute(pos,a).applyMatrix4(local);
      if(Math.abs(p.x)<1.8 && Math.abs(p.z-19.62)<1.3 && p.y>.122)
        selected.push(a,index?index.getX(i+1):i+1,index?index.getX(i+2):i+2);
    }
    if(selected.length){
      const copy=geo.clone();
      copy.setIndex(selected);
      const shift=new THREE.Matrix4().makeTranslation(0,0,-14.82);
      copy.applyMatrix4(inverse.multiply(shift).multiply(local));
      const paint=new THREE.Mesh(copy,mesh.material);
      paint.name='西路近端 · 消防通道禁止占用';
      paint.receiveShadow=true;
      paint.applyMatrix4(mesh.matrix);
      extra.push([mesh.parent,paint]);
      aligned.add(copy);
    }
  });
  for(const [parent,paint] of extra)parent.add(paint);
}

export function addSports(scene,materials) {
  const kit=parts(scene,materials,'弘毅文体馆西路 · 边线与排水');
  const {metal,frame}=kit;
  const street=frame(north.x,north.z,angle);
  const {box,tube}=street;
  addWestGarden(kit,street);
  const half=plan.metresPerPixel*3.05;
  // Close the white edge line breaks where RD169 meets RD100. The footpath
  // at WPC interrupts the western kerb, not the road markings.
  const offset=v=>Math.min(0,v)*.0318;
  function run(col,x,from,to,y,w,h) {
    const dx=offset(to)-offset(from),dz=to-from;
    box(col,x+(offset(to)+offset(from))/2,(from+to)/2,y,w,Math.hypot(dx,dz),h,
      kit.solid,Math.atan2(-dx,dz));
  }
  for(const side of [-1,1]){
    const white=0xe9e6d9,x=side*(half-.21*plan.metresPerPixel);
    run(white,x,side===1?-4.925:-4.73,0,.122,.129,.009);
    run(white,x,0,4.83,.122,.129,.009);
    run(0xf3c455,side*(half+.091),-5.95,side===1?0:-1.76,.174,.231,.123);
    if(side===1)run(0xf3c455,half+.091,0,.604,.174,.231,.123);
    // Narrow mortar seams and varied top faces follow the original kerb.
    for(let j=-5;j<93;j++){
      if(side<0&&j>=-2&&j<2)continue;
      const v=j+.27;
      const u=side*(half+.093)+offset(v);
      const shade=[0xf4c455,0xf1c456,0xf6c95e,0xe7b953,0xf2c159][(j+5)%5];
      box(shade,u,v+.49,.237,.224,.973,.006,kit.solid,j<0?-.0318:0);
      box(0x98763f,u,v,.18,.246,.012,.121);
    }
    // The original grates have a coarse seven-bar support underneath.
    // Add thin cast-iron slots, centre web and two end flanges.
    for(let i=-1;i<10;i++){
      const v=5+9.16*i,u=side*(half-.29)+offset(v);
      box(0x17171a,u,v,.149,.381,.676,.007);
      for(let k=-6;k<=6;k++)box(0x5e534e,u+k*.0308,v,.158,.012,.661,.014,metal);
      for(const t of [-1,0,1])box(0x635953,u,v+t*.326,.159,.384,.026,.016,metal);
    }
  }
  run(0xf0bf49,0,-.77,0,.122,.148,.01);
  run(0xf0bf49,0,0,2.82,.122,.148,.01);
  // Service covers alternate along the wall. The drain next to the court
  // lettering sits between the slab joints and the narrow turf strip.
  for(let i=0;i<5;i++){
    const v=4.09+i*18.38;
    const u=i===0?4.29:4.58;
    tube(0x736763,[u,v,.228],[u,v,.242],.328);
    tube(0x423b3a,[u,v,.242],[u,v,.247],.302);
    for(const s of [-1,1])box(0x201d1e,u+s*.19,v,.249,.027,.069,.006);
    for(const [x,z,hue] of [[4.18,v+4.16,0x714e39],[4.48,v+9.22,0x575251],[-4.83,v+6.9,0x644b3c]]){
      box(0x231e1f,x,z,.233,.559,.43,.014);
      for(let k=-8;k<=8;k++)box(hue,x+k*.033,z,.242,.018,.414,.009,metal);
      for(const s of [-1,1])box(hue,x,z+s*.204,.243,.57,.025,.011,metal);
    }
  }
  kit.finish();
}
