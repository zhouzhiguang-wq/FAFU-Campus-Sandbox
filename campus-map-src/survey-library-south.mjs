import * as THREE from 'three';
import {parts} from './survey-parts.mjs';

export function addLibrarySouth(scene,materials){
  const kit=parts(scene,materials,'图书馆南翼 · 架空方塔与蓝瓦');
  const tower=kit.frame(-8.85,30.85,.095);
  const stone=0xe0d6cc, joint=0x948c83, cap=0xcac0b7, steel=0x9da1a3;
  // 6100FB68：石材分缝、双层压顶、正面两跨和侧面三跨。
  tower.box(stone,0,0,7.28,8,8,14.56);
  for(let i=1;i<20;i++)tower.box(joint,0,0,i*.72,8.012,8.012,.022);
  for(const s of [-1,1]){
    for(let i=-2;i<=2;i++){
      tower.box(joint,i*1.35,s*4,7.28,.022,.018,14.56);
      tower.box(joint,s*4,i*1.35,7.28,.018,.022,14.56);
    }
    for(const u of [-3.56,0,3.56])pier(u,3.56*s,0);
    for(const v of [-1.19,1.19])pier(3.56*s,v,Math.PI/2);
  }
  function pier(u,v,angle){
    tower.box(stone,u,v,15.73,.88,.88,1.58);
    for(const h of [15.25,15.95])tower.box(joint,u,v,h,.89,.89,.022);
    const sign=Math.sign(angle?u:v);
    tower.box(stone,u+(angle ? .54*sign : 0),v+(angle ? 0 : .54*sign),16.8,.34,.26,.95,kit.solid,angle);
  }
  tower.box(joint,0,0,14.53,8.22,8.22,.16);
  tower.box(cap,0,0,14.77,8.65,8.65,.46);
  tower.box(stone,0,0,16.88,8.12,8.12,.76);
  tower.box(cap,0,0,19.48,11.8,11.8,.64);
  const soffit=kit.material("library_soffit",{side:THREE.DoubleSide,color:0xbcb4ac});
  for(let i=0;i<4;i++){
    const p=(u,v,h)=>tower.at(...[[u,v,h],[v,-u,h],[-u,-v,h],[-v,u,h]][i]);
    const point=(t,k)=>p(t*(4.06+1.84*k),4.06+1.84*k,17.26+1.9*k);
    panel([point(-1,0),point(1,0),point(1,1),point(-1,1)],soffit);
    for(let j=1;j<8;j++)line(point(j/4-1,0),point(j/4-1,1),.015,joint);
    for(let j=1;j<4;j++)line(point(-1,j/4),point(1,j/4),.015,joint);
  }

  // F278F6D9：保留门廊原塔，只按压顶边缘走细金属线和角杆。
  function roofWire(frame,u,v,h){
    const loop=[[-u,-v],[u,-v],[u,v],[-u,v]];
    loop.forEach(([x,z],i)=>{
      const [nx,nz]=loop[(i+1)%4];
      const n=Math.ceil(Math.hypot(nx-x,nz-z)/1.24);
      frame.tube(steel,[x,z,h+.12],[nx,nz,h+.12],.014);
      for(let j=0;j<n;j++){
        const a=x+(nx-x)*j/n,b=z+(nz-z)*j/n;
        frame.tube(steel,[a,b,h],[a,b,h+(j ? .12 : .83)],.019);
      }
    });
  }
  roofWire(tower,5.76,5.76,19.8);
  roofWire(kit.frame(29.735,6.015,.116),7.23,5.53,16.33);
  roofWire(kit.frame(33.845,-29.21,.116),7.23,5.53,16.33);

  function line(a,b,r,color){
    kit.frame(0,0).tube(color,[a.x,a.z,a.y],[b.x,b.z,b.y],r);
  }
  function panel(points,mat,w=1,h=1){
    const geo=new THREE.BufferGeometry().setFromPoints(points);
    geo.setIndex([0,1,2,0,2,3]);
    geo.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,w,0,w,h,0,h],2));
    geo.computeVertexNormals();
    const mesh=new THREE.Mesh(geo,mat);
    mesh.receiveShadow=true;
    kit.root.add(mesh);
  }
  const tiles=kit.texture('library_south_tile',384,384,ctx=>{
    for(let j=0;j<8;j++)for(let i=0;i<12;i++){
      const x=i*32,y=j*48;
      for(let k=0;k<32;k++){
        const t=Math.cos(k*Math.PI/16);
        ctx.fillStyle='hsl(210,32%,'+(42+11*t+2*Math.sin(i*15+j*3))+ '%)';
        ctx.fillRect(x+k,y,1,48);
        ctx.fillStyle='#263d54';
        ctx.fillRect(x+k,y+42-3*t,1,3);
        ctx.fillStyle='#92abc0';
        ctx.fillRect(x+k,y+40-3*t,1,2);
      }
    }
  },{roughness:.42,side:THREE.DoubleSide});
  tiles.map.wrapS=tiles.map.wrapT=THREE.RepeatWrapping;
  tiles.map.anisotropy=4;
  // 与原屋面相同的三角剖分，维持接缝和坡度。
  for(const [a,b,c,d] of [
    [[36.241,-3.651],[27.073,13.47],[23.533,7.727],[31.234,-6.654]],
    [[26.988,13.579],[12.512,26.994],[11.374,18.996],[23.533,7.727]],
    [[12.333,27.098],[-8.545,34.068],[-6.164,24.851],[11.374,18.996]],
    [[-9.011,34.02],[-31.262,20.997],[-24.855,13.912],[-6.164,24.851]]
  ]){
    const points=[a,b,c,d].map(([x,z],i)=>new THREE.Vector3(x,i<2?12.59:15.09,z));
    const [A,B,C,D]=points, width=A.distanceTo(B);
    panel(points,tiles,width/2.8,B.distanceTo(C)/2.15);
    line(A,D,.105,0x425e7c);
    line(C,D,.12,cap);
    const edge=kit.frame((A.x+B.x)/2,(A.z+B.z)/2,Math.atan2(B.z-A.z,B.x-A.x));
    edge.box(cap,0,0,12.44,width+.15,.43,.49);
    edge.box(stone,0,0,12.1,width+.1,.33,.19);
  }
  kit.finish();
}
