import * as THREE from 'three';
import plan from './campus-layout.json';
import {groundPoint} from './campus-landscape.mjs';
import {parts} from './survey-parts.mjs';

// Use the hydrant, first column and road edge as relative landmarks in
// IMG_20261216_104046, 104049 and 104057. Local +x faces the gallery.
const north=groundPoint(plan.nodes.HYW),axis=groundPoint(plan.nodes.HYS).sub(north);
const yaw=Math.atan2(-axis.x,axis.z);
const toRoad=new THREE.Matrix4().makeRotationY(-yaw).setPosition(north).invert();
const moved=new WeakSet();
export const lampShift=10.66;
const signShift=7.47;

export function alignWestRoad(root,id) {
  root.updateWorldMatrix(true,true);
  const p=new THREE.Vector3();
  root.traverse(mesh=>{
    const name=mesh.material?.name;
    if(!mesh.isMesh || moved.has(mesh.geometry))return;
    const court=id==='L09';
    if(court ? !/^(hy_letters|hy_sill|hy_steel|hy_shade|facade)$/.test(name) :
      !/^(hy_lime|hy_steel|hy_trim|hy_sill|hy_banner|night_lamp|facade)$/.test(name))return;
    const local=toRoad.clone().multiply(mesh.matrixWorld),inv=local.clone().invert();
    const geo=mesh.geometry,pos=geo.attributes.position;
    let changed=false;
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(local);
      if(court){
        if(p.x< -6.26||p.x> -5.57||p.z<10.4||p.z>16.7||p.y<.09||p.y>1.51)continue;
        p.z-=signShift;
      } else {
        if(p.x<1.95||p.x>4.85||Math.abs(p.z-16.2)>.14||p.y<.20||p.y>7.1)continue;
        p.z-=lampShift;
      }
      p.applyMatrix4(inv);
      pos.setXYZ(i,p.x,p.y,p.z);changed=true;
    }
    if(changed){
      moved.add(geo);
      pos.needsUpdate=true;
      geo.computeBoundingBox();geo.computeBoundingSphere();
    }
  });
}

export function westRoad(scene,materials,trees) {
  const kit=parts(scene,materials,'弘毅西路 · 球场边网与入口');
  const {box,tube,shape,at}=kit.frame(north.x,north.z,yaw);
  const steel=kit.material('hy_fence_steel',{metalness:.29,roughness:.48});
  const slate=kit.material('hy_walk_granite',{roughness:.88});
  const grass=kit.material('hy_edge_grass');
  const grid=kit.texture('hy_gate_wire',256,256,c=>{
    c.lineWidth=1.92;c.strokeStyle='#203633';
    for(let i=-8;i<=8;i++){
      c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32+256,256);
      c.moveTo(i*32,0);c.lineTo(i*32-256,256);c.stroke();
    }
  },{side:THREE.DoubleSide,transparent:true,depthWrite:false,roughness:.74});
  grid.map.wrapS=grid.map.wrapT=THREE.RepeatWrapping;
  grid.map.anisotropy=4;
  const black=0x25403d;
  // Leave the three-metre footpath to WPC open between the end posts.
  for(const [start,stop,count] of [[-14.39,-1.73,4],[1.73,6.61,2]]){
    const span=(stop-start)/count;
    const plane=new THREE.PlaneGeometry();
    const uv=plane.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*span/.904,uv.getY(i)*4.36/.904);
    for(let k=0;k<=count;k++){
      const z=start+k*span;
      if(z<6.55){
        tube(black,[-6.46,z,.158],[-6.46,z,4.55],.055,steel);
        tube(0x364945,[-6.46,z,.075],[-6.46,z,.31],.084,steel);
        tube(black,[-6.46,z,4.52],[-6.46,z,4.575],.061,steel);
      }
      if(k<count){
        for(const h of [.23,2.18,4.51])tube(black,[-6.46,z,h],[-6.46,z+span,h],.035,steel);
        shape(plane,0xffffff,-6.45,z+.5*span,2.37,span,1,4.36,grid,-Math.PI/2);
      }
    }
  }
  // Close the overhead line at the gate, keeping the path itself clear.
  tube(black,[-6.46,-1.73,4.52],[-6.46,1.73,4.52],.041,steel);
  const header=new THREE.PlaneGeometry();
  const uv=header.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*3.8,uv.getY(i)*1.7);
  shape(header,0xffffff,-6.455,0,3.766,3.46,1,1.47,grid,-Math.PI/2);
  tube(black,[-6.46,-1.73,3.025],[-6.46,1.73,3.025],.03,steel);
  // Both sides of the opening have paving. Follow the small bend at RD169.
  for(let i=0;i<36;i++){
    const z=-14.19+(i+.5)*.576;
    const x=-3.525+Math.min(z,0)*.032+Math.min(z+7.15,0)*.15;
    if(Math.abs(z)<1.89)continue;
    const w=6.58+x;
    box(0x766e65,x-w/2,z,.117,w,.576,.176);
    box(i%3===0?0x8c8a56:0x848648,x-.22,z,.218,.44,.574,.037,grass);
    const depth=(w-.45)/3;
    for(let j=0;j<3;j++){
      box([0xc2bbb0,0xb2aca1,0xaea89f,0xb8b4ac][(i+j*3)%4],x-.45-(j+.5)*depth,z,.219,depth-.007,.569,.029,slate);
    }
    if(i%7===1){
      box(0x372c28,x-.82,z,.241,.49,.42,.009);
      for(let j=-6;j<=6;j++)box(0x6e5144,x-.82+j*.037,z,.249,.014,.42,.011,steel);
    }
    if(z< -5.95){
      box(0xe7b750,x+.146,z,.179,.28,.574,.133,kit.solid,z< -7.15?-.18:-.032);
    }
  }
  // Keep the grass seam continuous as the older field turf begins.
  box(0x778441,-3.874,3.483,.246,.695,3.18,.03,grass);
  // Tree line near the far end of the courts in 104049. Leave RD168 open.
  for(const [x,z,h] of [[-6.6,95.3,7.1],[-11.8,95.9,6.5],[-4.5,103.6,6.2],
      [7.8,96.7,6.4],[10.5,101,6.2],[-13.7,102.4,8.7],[13.6,99,7.7]]){
    trees.push({base:at(x,z,0),h});
  }
  kit.finish();
}
