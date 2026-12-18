import {placements} from './survey-east-grid.mjs';
import * as THREE from 'three';
import {leaves as leafSpray} from './survey-trees.mjs';
import {parts} from './survey-parts.mjs';
import {identifyPanes} from './survey-light.mjs';
import {lane} from './survey-minxue-lane.mjs';
import {minxuePond} from './survey-minxue-pond.mjs';
import {minxueVerge} from './survey-minxue-verge.mjs';
import {addMinxuePorch} from './survey-minxue-porch.mjs';
import {addMinxueFire} from './survey-minxue-fire.mjs';

export function minxueWalk(scene,materials,{trees,heads},turf,surfaces){
  const kit=parts(scene,materials,'敏学园④ · 东侧回车道和池岸');
  addMinxuePorch(kit);
  const road=kit.frame(...lane);
  const {at,box,shape}=road;
  const {solid}=kit;
  // Connect each staircase to the return drive, keeping the grass island open.
  const apron=kit.frame(190.1505,-74.626,.2729,0,placements.T04);
  for(const [u,v,length] of [[3.52,0,4.92],[4.84,-24.28,7.56]]){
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
    [-4.86,2.53],[-4.33,2.91],[-3.94,3.42],[-3.69,4.01],[-3.53,4.64],[-3.526,5.34]];
  const inner=[[-3.525,-5.33],[-3.53,-4.08],[-3.65,-3.48],[-3.88,-2.92],
    [-4.23,-2.41],[-4.71,-2.02],[-5.26,-1.78],[-5.8,-1.7],[-20.47,5.22]];
  const white=0xebe8d9;
  for(const path of [bend,inner])line(path,.122,.126,.005,white);
  // Follow both returns with the dark kerb visible from pavement height.
  line([[-21.02,9.52],[-6.06,2.59],[-5.50,2.64],[-4.98,2.83],[-4.53,3.16],
    [-4.19,3.59],[-3.96,4.10],[-3.89,4.65],[-3.89,30.84],[-3.96,31.4],
    [-4.19,31.91],[-4.53,32.34],[-4.98,32.66],[-5.5,32.86],[-6.06,32.90]],.296,.217,.024,0x595756);
  line([[-3.87,-30.32],[-3.89,-4.06],[-3.96,-3.54],[-4.15,-3.05],[-4.46,-2.63],
    [-4.86,-2.31],[-5.33,-2.10],[-5.85,-2.00],[-20.47,4.87]],.296,.217,.024,0x595756);
  line([[-3.53,30.95],[-3.65,31.47],[-3.92,32.05],[-4.29,32.56],
    [-4.84,32.94],[-5.4,33.18],[-6.06,33.26]],.119,.126,.006,white);

  minxueVerge(kit,road,turf);
  minxuePond(kit,turf,surfaces);
  const stone=new THREE.IcosahedronGeometry(1,3);
  const pp=stone.attributes.position;
  for(let i=0;i<pp.count;i++){
    const x=pp.getX(i),y=pp.getY(i),z=pp.getZ(i);
    const k=1+.099*Math.cos(4*x+z)*Math.sin(2*y-3*z);
    pp.setXYZ(i,k*x,k*y,k*z);
  }
  stone.computeVertexNormals();
  for(const [u,v,h,w,d,t,rot,col] of [
    [-7.93,7.58,.157,1.13,.432,.404,-.36,0x3e3834],[-7.04,5.21,.194,.251,.296,.185,.29,0x756b66],
    [-6.74,11.93,.152,.39,.56,.15,-.26,0x675e56],[-5.58,11.42,.17,.54,.43,.149,.38,0x584e49],
    [-23.38,20.24,.067,.78,.43,.27,.19,0x383532],[-9.81,-5.33,.425,.49,.407,.585,.21,0x504441]
  ])shape(stone,col,u,v,h,w,d,t,solid,rot);

  let seed=657;
  const random=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const twig=kit.material('summer_sprays',{map:leafSpray(random),side:THREE.DoubleSide,
    alphaTest:.4,roughness:.91});
  const leafPlane=new THREE.PlaneGeometry();
  // Through the fine branches at 0–2 s the opposite bank stays visible.
  // A short single trunk forks below shoulder level. Only some outer
  // twigs still carry leaves. Vary the forks independently of the hedge.
  const shoot=new THREE.CylinderGeometry(.52,1,1,6,1,true);
  const spray=leafPlane.clone().translate(0,.31,0);
  const up=new THREE.Vector3(0,1,0);
  function branch(a,b,r,col){
    const axis=b.clone().sub(a),length=axis.length();
    const tilt=Math.acos(THREE.MathUtils.clamp(axis.normalize().dot(up),-1,1));
    shape(shoot,col,(a.x+b.x)*.5,(a.z+b.z)*.5,(a.y+b.y)*.5,r,r,length+.009,
      solid,Math.atan2(axis.z,axis.x),0,-tilt);
  }
  function tree(u,v,h,spread,density){
    const wood=0x473d33;
    const base=new THREE.Vector3(u,-.02,v);
    const fork=base.clone().add(new THREE.Vector3(.17*random()-.08,.42+.37*random(),-.085));
    branch(base,fork,.118,wood);
    const dir=random()*6.28;
    function grow(start,angle,reach,rise,width,level){
      const end=start.clone().add(new THREE.Vector3(
        reach*Math.cos(angle),rise,reach*Math.sin(angle)));
      const mid=start.clone().lerp(end,.48);
      mid.x+=.17*rise*(random()-.5);
      mid.z+=.17*rise*(random()-.5);
      branch(start,mid,width,wood);
      branch(mid,end,width*.8,wood);
      if(!level){
        const leafy=random()<density;
        for(let j=0;j<3;j++){
          const a=angle+j*2.09+.77*random(),r=.11+.24*random();
          const stem=j===0?end:mid.clone().lerp(end,.2+.44*random());
          const tip=stem.clone().add(new THREE.Vector3(r*Math.cos(a),.17+random()*.4,r*Math.sin(a)));
          branch(stem,tip,.009,0x5a4f40);
          if(leafy){
            const size=.52+.59*random();
            shape(spray,random()<.55?0xe1d689:0xe1f2a8,tip.x,tip.z,tip.y,
              size,1,size*.92,twig,a,.98*random()-.39,random()-.5);
          }
        }
        return;
      }
      for(const side of [-1,0,1]){
        const turn=angle+side*(.88+random()*.91)+.57*(random()-.5);
        const main=side===0;
        const stem=main?end:start.clone().lerp(end,.54+random()*.44);
        grow(stem,turn,spread*(.13+.15*random())*level**.26,
          rise*(main?.73+.23*random():.38+.49*random()),width*(main?.64:.41),level-1);
      }
    }
    for(let k=0;k<4;k++){
      grow(fork,dir+k*1.57+.44*random(),spread*(.25+.39*random()),
        (h-fork.y)*(.265+.116*random()),.066+.019*random(),3);
    }
  }
  for(const site of [
    [-14.2,17.91,4.08,1.47,.136],[-12.1,22.16,5.04,1.83,.083],
    [-14.74,26.54,4.12,1.68,.072],[-9.08,29.82,4.9,1.85,.31],
    [-24.87,23.54,4.83,1.83,.48],[-22.72,29.35,4.61,1.79,.38],
    [-29.16,25.03,4.52,1.36,.34],[-12.21,-6.47,3.49,1.31,.28],
    [-10.84,-13.92,3.92,1.38,.35]
  ])tree(...site);
  trees.push({base:at(-10.49,-25.58,0),h:4.36,crownRadius:1.51,stemRadius:.071});

  // Low growth along the depression, visible below the sapling at 4.35 s.
  road.tube(0x69503f,[-14.31,-5.95,0],[-14.25,-5.91,1.46],.027,solid);
  for(let j=0;j<15;j++){
    const a=j*2.4;
    shape(spray,0xe9ee98,-14.25+.17*Math.sin(a),-5.91+.15*Math.cos(a),
      .78+random()*.65,.66,1,.76,twig,a,.34);
  }
  for(let j=0;j<128;j++){
    const v=-5.01-random()*13.7,side=j%2?1:-1;
    const u=-14.12-.36*Math.sin(.43*v)+side*(.63+random()*.85);
    shape(spray,j%3===1?0xc9c373:0xbfc88c,u,v,.117,.72,1,.27+random()*.36,twig,
      j*2.4,random()*.8-.12,.41*Math.cos(j));
  }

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
