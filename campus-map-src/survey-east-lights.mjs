import * as THREE from 'three';
import { banner } from './survey-lettering.mjs';

// The bridge photographs 215718 and 215723 show seven curved lamps on
// each walk. These are estimated stations, not an interval repeated
// beyond the photographed ends. Heights refer to the actual GLB surface.
const north=[
  [180,-16.74],[200.2,-15],[219.92,-13.08],[239.2,-11.1],
  [259.43,-9.05],[278.35,-7.1],[296.13,-5.27]
];
const south=[
  [180.22,37.61],[198.52,40.53],[217.83,42.53],[236.64,45.73],
  [255.82,48.87],[274.83,52.12],[293.5,57.7]
];

export function eastLights(kit,heads){
  const {frame,metal,lamp,material}=kit;
  const white=0xe3e6e5,collar=0x8d949a,cap=0x616971;
  const flags=[0,1].map(i=>{
    const map=new THREE.CanvasTexture(banner(i).canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    return material('anniversary_flag',{map});
  });

  function pole(f,h,r=.072){
    f.tube(white,[0,0,.23],[0,0,h],r);
    f.tube(collar,[0,0,-.02],[0,0,.06],r*1.96);
    f.tube(white,[0,0,.05],[0,0,.43],r*1.42);
    f.tube(collar,[0,0,.41],[0,0,.46],r*1.46);
  }

  function flag(f,turn){
    // A pair of panels normal to the walk, with a legible face each way.
    const {x,y,z}=f.at(0,0,0);
    const sign=frame(x,z,turn,y);
    sign.box(collar,0,0,3.39,1.78,.064,1.25,metal);
    for(const side of [-1,1])for(let k=0;k<2;k++){
      sign.face(flags[k],(k-.5)*.917*side,.036*side,3.39,.79,1.16,side>0?0:Math.PI);
    }
  }

  function head(f,v,h,mat=lamp,axis=.164,bridge=false){
    f.box(cap,0,v,h,.28,.72,.091,metal);
    f.box(0xe6ebec,0,v,h-.059,.228,.61,.035,mat);
    if(mat!==metal){
      const point=f.at(0,v,h-.081);
      point.plazaLight=mat===lamp?'white':'amber';
      point.plazaAxis=axis;
      point.plazaBridge=bridge;
      heads.push(point);
    }
  }

  function bend(f,h,s=1){
    const arc=i=>[0,s*.98*(1-Math.cos(i*.184)),h+.946*Math.sin(i*.184)];
    for(let i=0;i<8;i++)f.tube(white,arc(i),arc(i+1),.049);
  }

  // Both rows turn inward. The second lamp on each side carries pink
  // panels in the night views; two farther southern pairs appear in 112729.
  function row(points,angle,baseHeight,marked){
    points.forEach(([x,z],i)=>{
      const f=frame(x,z,angle,baseHeight);
      pole(f,5.65);
      bend(f,5.64);
      head(f,1.17,6.59,lamp,angle);
      if(marked.includes(i))flag(f,angle+Math.PI/2);
    });
  }
  row(north,.101,.274,[1]);
  row(south,Math.PI+.163,0,[1,3,5]);

  // 112729: a fork on the near kerb of the cross road. Only the amber
  // side is luminous in the bridge view. The farther single arm is dark.
  const amber=new THREE.DataTexture(new Uint8Array([255,107,23,255]),1,1);
  amber.needsUpdate=true;
  const warm=material('night_lamp',{emissiveMap:amber});
  const fork=frame(304.5,-4.5,.164,.274);
  pole(fork,6.92,.088);
  for(const s of [-1,1]){
    bend(fork,6.91,s);
    head(fork,s*1.17,7.86,s>0?warm:metal);
  }
  flag(fork,.164);
  const far=frame(313.3,3.5,.164,.274);
  pole(far,5.65);bend(far,5.64);head(far,1.17,6.59,metal);

  // Both parapet-end lamps have a straight braced arm and a separate
  // photovoltaic panel. Their feet sit on the raised bridge sidewalk.
  for(const [x,z,angle] of [[159.65,-3.79,.13105],[157.55,12.185,Math.PI+.13105]]){
    const f=frame(x,z,angle,.421);
    pole(f,7.02,.082);
    f.tube(white,[0,0,6.1],[0,1.53,6.73],.059);
    f.tube(white,[0,0,5.87],[0,.974,6.51],.028);
    head(f,1.695,6.77,lamp,angle,true);
    f.box(collar,0,0,7.031,1.31,.853,.067,metal,0,.29);
    f.box(0x35475c,0,-.012,7.067,1.257,.796,.021,metal,0,.29);
    for(let k=-2;k<=2;k++)f.box(collar,k*.21,-.017,7.079,.009,.796,.009,metal,0,.29);
  }
}
