import * as THREE from 'three';
import {banner} from './survey-lettering.mjs';

function landingLamp(kit,f,heads){
  const u=36.713,v=-46.24,white=0xe2e1dc;
  f.tube(white,[u,v,0],[u,v,.626],.095);
  f.tube(white,[u,v,.61],[u,v,5.72],.062);
  let prev=[u,v,5.72];
  for(let j=1;j<=10;j++){
    const a=j*.135,p=[u-.81*(1-Math.cos(a)),v,5.72+.81*Math.sin(a)];
    f.tube(white,prev,p,.046);prev=p;
  }
  f.tube(white,prev,[u-1.474,v,6.69],.048);
  f.box(0x373d40,u-1.716,v,6.731,.656,.193,.098,kit.metal,0,0,-.167);
  f.box(0xf4f4ef,u-1.716,v,6.679,.581,.172,.027,kit.lamp,0,0,-.167);
  heads.push(f.at(u-1.716,v,6.64));
  for(const h of [2.693,3.811])f.box(0x909090,u,v,h,1.648,.036,.037,kit.metal);
  const flags=[false,true].map(emblem=>{
    const map=new THREE.CanvasTexture(banner(emblem).canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    return kit.material('avenue_flag',{map});
  });
  for(const side of [-1,1]){
    const x=u+side*.438;
    f.box(0xa5336b,x,v,3.252,.741,.043,1.082);
    for(const facing of [-1,1]){
      const mat=flags[side===facing?1:0];
      f.face(mat,x,v+.024*facing,3.252,.739,1.078,facing>0?0:Math.PI);
    }
  }
}

export function bridgeGarden(kit,f,heads){
  // IMG_110251 and the elevated view show an irregular paved trail
  // between the curved roadside hedge and the boulders at the water.
  landingLamp(kit,f,heads);
  const path=new THREE.CatmullRomCurve3([
    [37.12,-49.75],[41.31,-48.24],[45.16,-46.71],[50.84,-46.31],
    [57.15,-46.89],[63.54,-46.49],[68.69,-44.21],[71.68,-42.85]
  ].map(([x,y])=>new THREE.Vector3(x,0,y)));
  let seed=110251;
  function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
  const gray=[0x938e7d,0xa39c87,0x827e6f,0x8d8877,0x999986];
  for(let i=0;i<99;i++){
    const t=(i+.5)/99,p=path.getPointAt(t),a=path.getTangentAt(t);
    const angle=Math.atan2(a.z,a.x);
    for(let j=-3;j<=3;j++){
      if(i>87&&rand()<(i-87)/12)continue;
      const offset=j*.282+.017*rand();
      f.box(gray[Math.floor(rand()*5)],p.x-offset*a.z,p.z+offset*a.x,.028+rand()*.006,
        .303+.018*rand(),.237+.022*rand(),.064,kit.solid,angle+rand()*.054-.027);
    }
  }
  const stone=new THREE.IcosahedronGeometry(1,1);
  for(const [x,v,w,d,h] of [[44.76,-53.54,1.83,.811,.597],[51.32,-56.04,1.041,.892,.779],
    [41.97,-41.63,.94,.563,.475],[47.43,-40.31,.698,.452,.381],[56.11,-40.72,1.118,.636,.535]]){
    f.shape(stone,0x433d37,x,v,h*.28,w,d,h,kit.solid,.29*rand(),-.12,.092);
  }
  const leaves=new THREE.BufferGeometry();
  const verts=[],idx=[];
  // Irregular, clipped sprays at the corners and along the curved bed.
  for(let i=0;i<92;i++){
    const a=i*2.4,h=.12+rand()*.86,r=.87*Math.sqrt(1-h*h),t=.18+.14*rand();
    const x=r*Math.cos(a),z=r*Math.sin(a),u=t*Math.cos(a),v=t*Math.sin(a),j=verts.length/3;
    verts.push(x,h,z,x+u*.57+v*.21,h+.077,z+v*.57-u*.21,x+u,h+.18,z+v,
      x+u*.57-v*.21,h+.077,z+v*.57+u*.21);
    idx.push(j,j+1,j+2,j+2,j+3,j);
  }
  leaves.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
  leaves.setIndex(idx);leaves.computeVertexNormals();
  const leaf=kit.material('anbang_verge',{side:THREE.DoubleSide,roughness:.86});
  function privet(x,v,r){
    const a=6*rand(),h=r*(.94+rand()*.13);
    f.shape(stone,0x334325,x,v,.29,r,r,h,kit.solid,a);
    f.shape(leaves,rand()>.47?0x50662f:0x465833,x,v,.28,r*1.09,r*1.11,h*1.09,leaf,a);
  }
  for(let i=0;i<94;i++){
    const a=.184+2.616*i/93;
    const x=45.571-6.616*Math.cos(a),v=-40.322-3.635*Math.sin(a);
    privet(x,v,.442);
  }
  for(let i=0;i<29;i++){
    const n=i/28;
    privet(38.4+2.9*n,-53.1+1.5*n,.386);
  }
  // Only the three yellow-green saplings distinguishable by the path.
  for(const [x,v,h] of [[49.15,-50.59,2.768],[52.715,-51.482,2.43],[61.83,-50.601,3.09]]){
    f.tube(0x68533a,[x,v,0],[x,v,h*.849],.052,kit.solid);
    for(let i=0;i<9;i++){
      const a=i*2.4,r=.45+.39*rand(),end=[x+r*Math.cos(a),v+r*Math.sin(a),h*(.64+.291*rand())];
      f.tube(0x64523c,[x,v,h*.417],end,.017,kit.solid);
      for(let j=0;j<6;j++){
        f.shape(stone,[0x939129,0x7d8e2d,0x9c9a39,0x6b8125][j%4],end[0]+rand()*.51-.25,
          end[1]+rand()*.46-.23,end[2]+rand()*.52-.172,.281,.297,.233,kit.solid,rand(),rand(),rand());
      }
    }
  }
}
