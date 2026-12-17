import * as THREE from 'three';
import { parts } from './survey-parts.mjs';
import { addRendeFront,addRendeService } from './survey-rende-front.mjs';
import { addRendeWing } from './survey-rende-wing.mjs';
import { addBendCar,addRendeParking } from './survey-rende-parking.mjs';
import { rendeGround } from './survey-rende-ground.mjs';


export function addRende(scene,materials,trees,heads){
  addRendeFront(scene,materials);
  addRendeService(scene,materials);
  addRendeWing(scene,materials,trees);
  const site=parts(scene,materials,'仁德楼 · 西侧草地与楼后小路');
  const f=site.frame(-108.3046,-71.974,Math.PI/15);
  rendeGround(site,f,heads);
  const brush=site.material('rende_shrubs',{roughness:.96});
  const leaf=new THREE.IcosahedronGeometry(1,1);
  function hedge(u,v,length,h=.74){
    for(let i=0;i<length/.32;i++){
      const x=u+i*.32;
      f.shape(leaf,i%2?0x445f2c:0x4a692b,x,v,h*.45,.52,.54,h*.57,brush,2.41*i);
      for(let j=0;j<5;j++) f.shape(leaf,j%2?0x6d8b36:0x59752f,x,v+.42*Math.sin(j*2.4+i),
        h*(.81+.08*Math.sin(2.4*i+j)),.176,.139,.152,brush,j*2.4);
    }
  }
  // Behind the equipment door in 105200 there are two individual small
  // trees, a pollarded trunk, two hedges and a gap at the covers.
  hedge(-12.6,25.31,6.2);hedge(-.83,25.66,5.65);hedge(8.82,25.1,5);
  const young=(u,v,h,r,stemRadius=.073)=>trees.push({base:f.at(u,v,0),h,crownRadius:r,stemRadius});
  young(-4.62,25.92,2.89,.89);young(-.12,26.63,4.47,1.49);
  f.tube(0x614432,[-6.38,26.2,0],[-6.36,26.24,1.27],.072,site.solid);
  for(let i=0;i<5;i++){
    f.tube(0x614432,[-6.36,26.24,1.08],[-6.36+.27*Math.cos(i*2.4),26.24+.27*Math.sin(i*2.4),1.64+.17*Math.sin(i)],.033,site.solid);
  }
  // The grass and parking aisle in 105040 are open. The large trees are
  // clustered to the left of the cars, along the water.
  for(const a of [[-44.5,-8.75,9.76,3.89],[-46.71,-8.2,9.42,3.84],[-44.31,-13.61,9.1,3.37],
    [-41.4,-10.83,9.2,3.73],[-48.6,-14.55,8.7,3.48],[-39.7,-14.32,7.7,3.42],
    [-34,-19.6,5.1,2.18],[-32.47,-14.21,4.6,1.92],[-33.46,-10.78,4.36,1.81]])young(...a);
  // The small dark-leaved trees against the right-hand return.
  for(const [u,v,h] of [[-22.88,15.73,3.21],[-22.41,18.85,4.76],[-20.06,20.52,2.93]]){
    f.tube(0x594030,[u,v,.18],[u,v,h*.82],.062,site.solid);
    for(let i=0;i<9;i++){
      const t=2.4*i,x=u+Math.sin(t)*.77,z=v+Math.cos(t)*.77,y=h*(.79+.15*Math.cos(i));
      f.tube(0x594030,[u,v,h*.41],[x,z,y],.026,site.solid);
      for(let j=0;j<9;j++)f.shape(leaf,j%2?0x6e4244:0x51373a,x+.43*Math.sin(j*2.42),z+.4*Math.cos(j*2.42),
        y+.38*Math.cos(j),.23,.19,.2,brush,t);
    }
  }
  // Both directions from the same lay-by (105345 and 105358).
  for(const [u,v,h,r,stake] of [
    [12.73,25.03,8.6,3.25,true],
    [17.5,26.64,7.27,2.91,true],
    [46.84,28.66,9.8,3.72,true],
    [50.22,29.81,10.2,3.81,true],[54.33,31.21,8.73,3.48,true],
    [58.98,33.26,8.53,3.44,true],[62.27,34.66,8.4,3.17,false],
    [65.06,36.41,8.21,3.39,false],[-3,40.25,8.45,3.5,false],
    [4.42,38,8.62,3.23,false],[11.66,39.32,8.24,3.31,false],
    [18.01,39.44,8.61,3.2,false],[23.85,40.06,9.64,3.79,false],
    [29.41,39.62,9.74,3.84,false],[33.68,42.55,9.41,3.48,false],
    [49.23,43.56,4.21,1.63,false],[55.64,45.64,5.28,1.68,false]]){
    young(u,v,h,r,.145);
    if(!stake)continue;
    for(let i=0;i<3;i++)f.tube(0x216e62,[u+1.23*Math.cos(i*2.094),v+1.23*Math.sin(i*2.094),.068],[u,v,2.26],.052,site.solid);
    f.tube(0x3b332b,[u,v,2.09],[u,v,2.32],.19);
  }
  site.finish();
  return {forecourt:addRendeParking(scene,materials),layby:addBendCar(scene,materials)};
}
