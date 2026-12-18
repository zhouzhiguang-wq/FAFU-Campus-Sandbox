import * as THREE from 'three';
import {leaves as leafSpray} from './survey-trees.mjs';
import {parts} from './survey-parts.mjs';
import {identifyPanes} from './survey-light.mjs';
import {lane} from './survey-minxue-lane.mjs';
import {minxuePond} from './survey-minxue-pond.mjs';
import {minxuePalms} from './survey-minxue-palm.mjs';
import {addMinxuePorch} from './survey-minxue-porch.mjs';
import {addMinxueFire} from './survey-minxue-fire.mjs';

export function minxueWalk(scene,materials,{trees,heads},turf,surfaces){
  const kit=parts(scene,materials,'敏学园④ · 东侧回车道和池岸');
  addMinxuePorch(kit);
  const {at,box,shape,tube}=kit.frame(...lane);
  const {solid}=kit;
  // Connect each staircase to the return drive, keeping the grass island open.
  const apron=kit.frame(190.1505,-74.626,.2729);
  for(const [u,v,length] of [[2.47,0,2.77],[3.27,-24.28,4.71]]){
    apron.box(0x7d6e62,u,v,.09,length,9.31,.112);
    for(let i=-5;i<=5;i++)apron.box(0x5a524e,u,v+i*.832,.148,length,.016,.006);
  }
  function line(points,width,y,h,col){
    for(let i=1;i<points.length;i++){
      const [u,v]=points[i-1],[x,z]=points[i],a=Math.atan2(z-v,x-u);
      box(col,(x+u)/2,(z+v)/2,y,Math.hypot(x-u,z-v)+.019,width,h,solid,a);
    }
  }
  const bend=[[-24.92,8.36],[-21.02,9.16],[-6.09,2.27],[-5.44,2.33],
    [-4.86,2.53],[-4.33,2.91],[-3.94,3.42],[-3.69,4.01],[-3.56,4.64],[-3.56,5.38]];
  const inner=[[-3.56,-5.35],[-3.56,-4.08],[-3.65,-3.48],[-3.88,-2.92],
    [-4.23,-2.41],[-4.71,-2.02],[-5.26,-1.78],[-5.8,-1.7],[-20.47,5.22]];
  const white=0xebe8d9;
  for(const path of [bend,inner])line(path,.122,.126,.005,white);
  line([[-3.89,4.64],[-3.89,30.82]],.305,.217,.024,0x595756);
  line([[-3.87,-4.08],[-3.85,-29.39]],.309,.217,.024,0x595756);
  line([[-3.57,30.88],[-3.65,31.47],[-3.92,32.05],[-4.29,32.56],
    [-4.84,32.94],[-5.4,33.18],[-6.06,33.24]],.119,.126,.006,white);

  // The upper-storey view resolves the four palms on the island. Three
  // more pass the camera between the double white bends, at 8, 14 and 18 s.
  const palms=[[-6.68,-26.54,10.9],[-6.55,-20.11,10.18],[-6.67,-13.59,10.62],[-6.6,-7.44,11.3],
    [-5.74,6.4,10.5],[-5.98,17.28,11.73],[-5.92,27.72,11.21]];
  minxuePalms(kit,palms.map(([u,v,h],j)=>{
    const p=at(u,v,0);return [p.x,p.z,h,lane[2]+Math.PI+.12*Math.sin(j*3.53)];
  }));
  // A shallow crowned verge drops away at the pond. Use the same UV
  // projection as the campus lawn, right up to the lip of the kerb.
  const grass=kit.material('grass_bank',{map:turf,color:0x9eb374,roughness:1});
  const soil=kit.material('mx_palm_soil',{map:turf,color:0x76613f});
  for(const [start,end] of [[-29.35,-4.12],[4.63,30.87]]){
    const pos=[],uv=[],index=[];
    for(let i=0;i<=40;i++){
      const v=start+(end-start)*i/40;
      const edge=Math.min(1,i*.49,(40-i)*.49);
      const swell=palms.reduce((k,[,z])=>k+.16*Math.exp(-(((v-z)/1.52)**2)),0);
      for(const [j,[u,y]] of [[-4.014,.198],[-4.55,.222+swell*.53],[-5.94,.239+swell],
          [-7.45,.195+swell*.46],[-9.5,.117],[-11.57,-.02]].entries()){
        const p=at(u,v,y*edge);
        pos.push(...p);uv.push(p.x/37,p.z/37);
        if(i&&j){const k=i*6+j;index.push(k-7,k-6,k-1,k-1,k-6,k);}
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geo.setIndex(index);geo.computeVertexNormals();
    const lawn=new THREE.Mesh(geo,grass);lawn.receiveShadow=true;kit.root.add(lawn);
  }
  const mound=new THREE.SphereGeometry(1,24,10);
  for(const [u,v] of palms)shape(mound,0xffffff,u,v,.242,.96,1.16,.174,soil);
  minxuePond(kit,turf,surfaces);
  const stone=new THREE.IcosahedronGeometry(1,2);
  const pp=stone.attributes.position;
  for(let i=0;i<pp.count;i++){
    const x=pp.getX(i),y=pp.getY(i),z=pp.getZ(i);
    const k=1+.099*Math.cos(4*x+z)*Math.sin(2*y-3*z);
    pp.setXYZ(i,k*x,k*y,k*z);
  }
  stone.computeVertexNormals();
  for(const [u,v,h,w,d,t,rot,col] of [
    [-8.37,7.83,.21,.96,.64,.52,.21,0x393431],[-7.44,9.41,.13,.51,.39,.27,.66,0x69605a],
    [-6.99,12.54,.15,.64,.39,.24,-.26,0x6c6663],[-5.38,13.74,.24,.46,.33,.19,.38,0x574e48],
    [-23.87,18.11,.007,.86,.43,.36,.19,0x383532],[-9.8,-4.34,.22,.58,.49,.72,.21,0x544640]
  ])shape(stone,col,u,v,h,w,d,t,solid,rot);

  let seed=657;
  const random=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const twig=kit.material('summer_sprays',{map:leafSpray(random),side:THREE.DoubleSide,
    alphaTest:.4,roughness:.91});
  const leafPlane=new THREE.PlaneGeometry();
  // The small trees beside the water have visible forks and open crowns.
  // Do not fill these sightlines with the generic dense avenue planting.
  for(const [u,v,h,phase] of [[-12.68,17.36,4.5,.21],[-11.46,22.19,5.3,.64],
    [-13.84,26.89,4.65,.91],[-8.47,29.76,5.6,.42],[-14.53,-7.25,3.83,.06]]){
    const bark=0x52453d;
    for(let j=0;j<4;j++){
      const a=phase+j*2.4,spread=.69+random()*.53;
      const reach=h*(.79+random()*.36);
      const limb=t=>[u+Math.sin(a)*h*t*spread,v+Math.cos(a)*h*t*spread,.11+reach*(t*2.74+.014)];
      tube(bark,[u+.13*Math.sin(a),v+.13*Math.cos(a),0],limb(.128),.05,solid);
      tube(bark,limb(.128),limb(.27),.028,solid);
      for(let k=0;k<5;k++){
        const b=a+.45+k*1.8,base=limb(.14+.029*k);
        const fork=[base[0]+h*.124*Math.cos(b),base[1]+h*.124*Math.sin(b),base[2]+h*.168];
        tube(bark,base,fork,.017,solid);
        for(const dir of [-1,1]){
          const tip=[fork[0]+.38*Math.cos(b+dir),fork[1]+.38*Math.sin(b+dir),fork[2]+h*.111];
          tube(bark,fork,tip,.008,solid);
          const w=.75+random()*.63;
          shape(leafPlane,dir>0?0xf5ecaf:0xc4eea3,...tip,w,1,w*.83,twig,b+dir,.28-random(),random()-.5);
        }
      }
    }
  }
  for(const [u,v,h,radius] of [[-24.87,23.54,4.42,1.64],[-22.72,29.35,4.93,1.78],
    [-29.16,25.03,4.52,1.36],[-13.94,-19.27,5.07,1.67],[-10.49,-25.58,4.36,1.51]])
    trees.push({base:at(u,v,0),h,crownRadius:radius,stemRadius:.071});

  // Clipped hedge, a taller upright bush and a spreading cycad against
  // the stone plinth, set back from the low grassy margins of the pool.
  const hedge=kit.material('mx_clipped_hedge',{map:turf,roughness:.95});
  for(let j=0;j<14;j++){
    apron.shape(stone,0x435d28,-1.89,9.31+j*.487,.46,.65,.49,.48+.05*Math.cos(j),hedge,j*1.6);
  }
  for(let j=0;j<12;j++){
    const a=2.399*j;
    apron.shape(stone,0x395433,-.27+.44*Math.cos(a),11.45+.44*Math.sin(a),.92,.218,.26,.78+.48*(j%3)/3,hedge,a,0,.24);
  }
  for(let j=0;j<23;j++)apron.shape(stone,0x405a2a,.59,7.17+.133*j,.35,.52,.325,.29+.06*Math.cos(j),hedge,j);
  for(let j=0;j<60;j++){
    const a=j*2.4;
    apron.shape(leafPlane,0xb6d37d,-1.49+.15*Math.cos(j),9.22+j*.112,.45+.36*Math.sin(a),
      .86,1,.73,twig,a,.58,Math.cos(a));
  }
  const frond=new THREE.BufferGeometry();
  const leaves=[];
  for(let i=0;i<25;i++){
    const t=i/25,y=.44*Math.sin(2.57*t),w=.128*Math.sin(Math.PI*t)**.57;
    for(const side of [-1,1])leaves.push(t,y,0,t+.11,y+.045,w*side,t+.043,.44*Math.sin(2.57*(t+.043)),0);
  }
  frond.setAttribute('position',new THREE.Float32BufferAttribute(leaves,3));frond.computeVertexNormals();
  const leaf=kit.material('mx_cycad',{side:THREE.DoubleSide});
  apron.tube(0x4d3426,[.21,6.83,0],[.21,6.83,.78],.16,solid);
  for(let j=0;j<43;j++){
    const l=1.19-.008*j;
    apron.shape(frond,[0x243c21,0x394f2b,0x4f6729][j%3],.21,6.83,.75,l,l,l,leaf,j*2.399,0,.022*j-.12);
  }
  kit.finish();
  for(const mesh of kit.root.children)if(mesh.material.name.includes('glass'))identifyPanes(mesh);
  addMinxueFire(scene,materials,heads);
}
