import {placements} from './survey-east-grid.mjs';
import * as THREE from 'three';
import { parts } from './survey-parts.mjs';
import { banner } from './survey-lettering.mjs';
import { identifyPanes } from './survey-light.mjs';

// The built canopy is rotated a little relative to the road. Its two
// original square supports straddle this centre, 5.74 m to each side.
const X=226.13152,Z=-85.79754,YAW=.205407;
const replaced=new WeakSet();
export function alignMinxueEntrance(root){
  const p=new THREE.Vector3(),s=Math.sin(YAW),c=Math.cos(YAW);
  root.traverse(mesh=>{
    const name=mesh.material?.name,geo=mesh.geometry;
    if(!mesh.isMesh||!['lab_base','lab_tile','lab_trim','facade'].includes(name)||replaced.has(geo))return;
    let owner=mesh;
    while(owner&&owner.userData.campusId!=='T11')owner=owner.parent;
    if(!owner)return;
    const pos=geo.attributes.position,index=geo.index,mask=new Uint8Array(pos.count);
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
      const x=(p.x-X)*c+(p.z-Z)*s,z=Math.abs((p.z-Z)*c-(p.x-X)*s);
      // Keep the walls and upper volume. Only the five protruding steps,
      // two square posts and the original floating canopy are replaced.
      const contains=m=>name===m||name==='facade';
      mask[i]=(contains('lab_base')&&x>-1.5&&x<1&&z<5.4&&p.y<.69) ||
        (contains('lab_tile')&&Math.abs(x)<.4&&z>5.2&&z<6.3&&p.y<3.25) ||
        (contains('lab_trim')&&x>-.99&&x<5.51&&z<6.91&&p.y>3.2&&p.y<3.7);
    }
    if(!mask.includes(1))return;
    const keep=[];
    for(let i=0;i<(index?.count??pos.count);i+=3){
      const a=index?index.getX(i):i,b=index?index.getX(i+1):i+1,d=index?index.getX(i+2):i+2;
      if(!(mask[a]&&mask[b]&&mask[d]))keep.push(a,b,d);
    }
    geo.setIndex(keep);
    replaced.add(geo);
  });
}

// T4S, with +u towards ⑤ and +v along RD161 towards Tianyan Road.
// In the built mesh the southern pair of columns ends at v = -2.36.
// Stations estimated from the pan across the entrance at 5.2–7.2 s.
export function addMinxueFire(scene,materials,heads) {
  const kit=parts(scene,materials,'敏学园⑤ · 西门消防通道与雨水篦');
  const {metal,solid}=kit;
  const road=kit.frame(219.80216,-78.11622,.15670738);
  const {box,face,tube,oval,shape}=road;

  // The stencil reads from the south. Its south edge aligns with the
  // interruption in the white kerb line below the accessible ramp.
  const paint=kit.texture('消防通道 禁止占用',1024,1216,g=>{
    g.fillStyle=g.strokeStyle='#f4c033';
    g.lineWidth=42;
    g.strokeRect(23,23,978,1170);
    g.font='600 146px "Microsoft YaHei",sans-serif';
    ['消防通道','禁止占用'].forEach((line,j)=>{
      [...line].forEach((ch,i)=>g.fillText(ch,212+i*200,463+j*290));
    });
  },{alphaTest:.3,roughness:.88});
  paint.map.anisotropy=4;
  face(paint,1.08,-3.23,.129,3.41,4.05,0,-Math.PI/2);
  for(const [a,b] of [[-5.31,-1.17],[1.53,3.84]])
    box(0xeeeae1,3.535,(a+b)/2,.122,.127,b-a,.006,solid);

  // Drains at the bend (6.7 s) and just before the junction (18 s).
  // Three rows of seven round-ended slots over a recessed dark backing.
  const plate=new THREE.Shape();
  plate.moveTo(-.225,-.375);
  plate.lineTo(-.225,.375);plate.lineTo(.225,.375);
  plate.lineTo(.225,-.375);plate.closePath();
  for(let col=-3;col<=3;col++)for(let row=-1;row<=1;row++){
    const slot=new THREE.Path(),x=col*.057,y=row*.239;
    slot.absarc(x,y-.082,.015,Math.PI,2*Math.PI,false);
    slot.absarc(x,y+.082,.015,0,Math.PI,false);
    slot.closePath();
    plate.holes.push(slot);
  }
  const casting=new THREE.ExtrudeGeometry(plate,{depth:.013,bevelEnabled:false,curveSegments:3});
  for(const [u,v] of [[-2.45,2.30],[-3.24,28.95]]){
    box(0x141316,u,v,.121,.463,.764,.006);
    shape(casting,0x554e4b,u,v,.125,1,1,1,metal,0,-Math.PI/2);
  }

  // A close pair on the grass, just beyond the eastern pavement.
  for(const v of [4.48,5.18]){
    const u=6.15,red=0xb42329,edge=0x711b23;
    const shaft=(col,a,b,r)=>tube(col,[u,v,a],[u,v,b],r,metal);
    shaft(edge,-.01,.049,.113);
    shaft(0xdea095,.049,.31,.078);
    shaft(red,.31,.69,.089);
    shaft(edge,.345,.389,.102);
    shaft(edge,.653,.68,.112);
    shaft(red,.68,.716,.11);
    oval(red,u,v,.71,.105,.105,.066);
    shaft(edge,.763,.81,.032);
    for(const side of [-1,1]){
      const branch=(col,a,b,r)=>tube(col,[u,v+a*side,.512],[u,v+b*side,.512],r,metal);
      branch(red,.06,.153,.057);
      branch(edge,.136,.166,.071);
      branch(red,.166,.18,.056);
    }
    tube(edge,[u-.04,v,.493],[u-.137,v,.493],.078,metal);
    tube(red,[u-.137,v,.493],[u-.168,v,.493],.088,metal);
    tube(edge,[u-.168,v,.493],[u-.188,v,.493],.034,metal);
  }
  entrance(kit);
  const flags=[0,1].map(i=>{
    const map=new THREE.CanvasTexture(banner(i).canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    return kit.material('anniversary_flag',{map});
  });
  // From the north portico towards Tianyan Road. The second flag pole
  // on the island is between the two northern palms in the upstairs view.
  // The plain lamp at 10 s stands just past the first pair of rear braces.
  const {PI}=Math;
  const poles=[
    [-4.49,-46.53,PI,flags],[-4.48,-24.18,PI,flags],[-4.47,-5.15,PI,flags],[-4.57,9.54,PI,null],
    [5.79,-29.57,0,flags],[5.83,-17.25,0,null],[5.86,-.67,0,flags],
    [5.98,13.03,-PI/2,null],[-9.07,32.38,-PI/2,[flags[1],flags[0]]]
  ];
  for(const [u,v,turn,print] of poles){
    const base=road.at(u,v,0);
    streetlight(kit,kit.frame(base.x,base.z,.15670738+turn),heads,print);
  }
  // Small green panel below the pair of flags at 4.5 s. The footage
  // does not resolve the lettering.
  box(0xa5acab,-4.47,-5.055,2.07,.716,.032,.49,metal);
  box(0x83bd4d,-4.47,-5.034,2.07,.688,.018,.459,solid);
  kit.finish();
  for(const mesh of kit.root.children)if(mesh.material.name==='lab_glass_west')identifyPanes(mesh);
}

function entrance(kit){
  const f=kit.frame(X,Z,YAW,0,placements.T11);
  const {box,tube,shape}=f;
  const stone=kit.material('minxue_porch_granite',{roughness:.73});
  const cream=0xd9d2c9,light=0xe4dfd9,joint=0x93887c,steel=0x9ba3a4;
  // The pavement is at 0.205, the landing at 0.625. Leave a clear path
  // in front of the bottom tread and continue the landing under the eave.
  box(0xb3aca2,.332,0,.095,10.136,12.85,.229,stone);
  for(let i=0;i<4;i++){
    const h=.313+i*.104,x=.42+i*.31;
    box(0xbcb3a8,x+.16,0,h/2,.32,12.64,h,stone);
    box(0xe1dbd1,x+.007,0,h-.014,.045,12.65,.031,stone);
  }
  box(0xbdb5ab,3.55,0,.3125,3.8,12.68,.625,stone);
  // Central beam set back behind the two projecting bays. Pairs of
  // jointed granite columns carry the bays above the top tread.
  box(cream,3.45,0,3.678,3.65,13.28,.51,stone);
  box(light,3.43,0,3.963,3.83,13.4,.083,stone);
  box(0xb5ab9e,4.68,0,4.04,1.32,13.27,.094,stone);
  // At 5.24 s the six transoms are visible above the entrance beam.
  const pane=kit.material('lab_glass_west',{roughness:.22});
  const mullion=0x34393b;
  // At 5.96 s the stone plinth continues past the ramp, with a single
  // grilled opening. The upper floor retains its two original windows.
  function wall(x,a,b,bays){
    const d=b-a,z=(a+b)*.5;
    box(0xa59b92,x+.229,z,1.817,.45,d,3.634,stone);
    for(let i=0;i<bays;i++)for(let j=0;j<6;j++){
      const tint=[0xd9d4ce,0xd7d2cc,0xdcd7d0,0xdad5cf][(i*3+j+i*j)%4];
      box(tint,x+.032,a+(i+.5)*d/bays,.302+j*.605,.064,d/bays-.012,.594,stone);
    }
    box(0xbcb5ae,x+.065,z,.106,.173,d,.207,stone);
    box(light,x+.019,z,1.137,.202,d+.014,.073,stone);
    box(0xbab1a9,x+.066,z,3.375,.237,d+.058,.314,stone);
    box(light,x+.053,z,3.589,.351,d+.094,.133,stone);
  }
  function grille(x,z){
    box(0x353636,x-.036,z,2.143,.088,1.478,2.061,kit.metal);
    box(0x425056,x-.093,z,2.143,.015,1.352,1.939,pane);
    for(let i=-4;i<=4;i++)
      box(mullion,x-.122,z+i*.147,2.143,.027,.019,1.974,kit.metal);
    for(let j=-3;j<=3;j++)
      box(0x343b39,x-.131,z,2.143+j*.278,.028,1.37,.026,kit.metal);
  }
  // Light returns to the west wing behind the stone base.
  box(light,4.84,9.52,11.23,.29,3.14,15.1,stone);
  box(light,1.49,-10.51,11.23,.29,1.81,15.1,stone);
  wall(3.065,9.34,19.41,9);
  grille(3.065,11.20);
  wall(1.392,-18.84,-8.795,9);
  for(const z of [-17.05,-10.68])grille(1.392,z);
  // Stone returns beside the landing meet the towers, set back from
  // their corners. Keep the centre open for the through passage.
  wall(3.89,6.31,9.38,3);
  wall(3.89,-8.85,-6.31,3);
  for(const [a,b] of [[6.31,9.68],[-9.14,-6.31]]){
    box(cream,4.19,(a+b)/2,5.306,.486,b-a,3.52,stone);
    box(light,4.121,(a+b)/2,3.926,.617,b-a,.152,stone);
  }
  for(const [x,z] of [[3.065,9.34],[1.392,-8.795]]){
    const w=4.23-x;
    box(cream,x+w*.5,z,1.802,w,.23,3.604,stone);
    for(let j=1;j<6;j++)box(joint,x+w*.5,z,.605*j,w,.243,.011,stone);
    box(light,x+w*.5,z,3.586,w,.41,.128,stone);
  }
  for(let i=0;i<6;i++){
    const z=(i-2.5)*2.14;
    box(mullion,4.00,z,5.5,.104,1.46,1.81,kit.metal);
    box(light,3.95,z,4.57,.28,1.58,.077,stone);
    for(const side of [-1,1]){
      const tint=side>0&&(i===1||i===5)?0x223037:0x5d7684;
      box(tint,3.919,z+side*.346,5.26,.027,.645,1.18,pane);
      box(0x637982,3.919,z+side*.346,6.12,.027,.645,.424,pane);
    }
  }
  const column=new THREE.CylinderGeometry(1,1,1,24);
  for(const side of [-1,1]){
    const bay=side*5.03;
    box(cream,3.08,bay,3.659,4.39,3.39,.68,stone);
    box(light,3.03,bay,4.031,4.52,3.57,.087,stone);
    box(0xbfb6ab,3.07,bay,3.94,4.46,3.49,.062,stone);
    box(light,3.06,bay,3.35,4.47,3.48,.092,stone);
    for(const off of [-.754,.754]){
      const ring=(h,r,depth,col)=>shape(column,col,2.19,bay+off,h,r,r,depth,stone);
      ring(1.976,.341,2.72,cream);
      ring(.694,.413,.145,0xc4bbae);
      ring(.913,.38,.303,cream);
      ring(1.096,.423,.07,light);
      for(const y of [1.155,1.727,2.296,2.86])ring(y,.344,.015,joint);
      ring(2.914,.414,.082,light);
      ring(3.119,.402,.34,cream);
      ring(3.284,.449,.064,light);
    }
  }
  // Southern return down to the pavement. Rails and intermediate bars
  // follow the actual incline rather than passing through the handrail.
  const start=6.34,end=11.24,run=end-start,fall=.414;
  const gradient=Math.atan2(fall,run);
  box(0xb8b1a8,2.293,(start+end)/2,.298,1.258,Math.hypot(run,fall),.241,stone,0,gradient);
  box(0xb8b1a8,1.462,11.942,.104,2.918,1.431,.214,stone);
  for(const x of [1.716,2.87]){
    for(let j=0;j<=5;j++){
      const z=start+run*j/5,h=.625-fall*j/5;
      tube(steel,[x,z,h-.08],[x,z,h+.87],.024);
    }
    for(const h of [.15,.324,.498,.669,.87])
      tube(steel,[x,start,.625+h],[x,end,.211+h],h>.8?.031:.013);
  }
  // One spreading cycad in the narrow patch between the walk and rail.
  tube(0x514331,[1.23,6.98,0],[1.23,6.98,.72],.129,kit.solid);
  const points=[];
  for(let j=0;j<22;j++){
    const t=.07+.04*j,r=.134*Math.sin(Math.PI*t),y=.47*Math.sin(t*2.87);
    for(const dir of [-1,1])points.push(t,y,0,t+.145,y+.049,dir*r,t+.045,.47*Math.sin((t+.045)*2.87),0);
  }
  const frond=new THREE.BufferGeometry();
  frond.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  frond.computeVertexNormals();
  const green=kit.material('minxue_cycad',{side:THREE.DoubleSide});
  for(let i=0;i<31;i++){
    const l=.62-i*.005;
    shape(frond,[0x1f4230,0x304f29,0x406232][i%3],1.23,6.98,.68,l,l,.96,green,i*2.4,0,.037*i-.09);
  }
}

export function streetlight(kit,road,heads,flags){
  const {box,tube,face}=road;
  const x=0,z=0,white=0xe3e7e9;
  tube(white,[x,z,-.015],[x,z,5.72],.065);
  tube(0xd6d7d3,[x,z,0],[x,z,.458],.074);
  tube(0xc3c4bf,[x,z,.456],[x,z,.476],.076);
  const arc=i=>[x-.98*(1-Math.cos(i*.184)),z,5.72+.946*Math.sin(i*.184)];
  for(let i=0;i<8;i++)tube(white,arc(i),arc(i+1),.049);
  box(0x65686b,x-1.15,z,6.666,.73,.266,.108,kit.metal);
  box(0xf6f6fc,x-1.15,z,6.603,.634,.223,.033,kit.lamp);
  heads.push(road.at(x-1.15,z,6.581));
  if(!flags)return;
  for(const y of [2.835,3.985])box(0xa9aeae,x,z,y,1.68,.054,.039,kit.metal);
  for(const s of [-1,1])box(0xadb1ad,x+.81*s,z,3.41,.032,.046,1.18,kit.metal);
  for(let i=0;i<2;i++){
    const flag=flags[i];
    for(const s of [-1,1]){
      const side=x+s*(i-.5)*.854;
      if(s>0)box(0xadb1ad,side,z,3.41,.782,.041,1.139,kit.metal);
      face(flag,side,z+s*.027,3.41,.757,1.115,s>0?0:Math.PI);
    }
  }
}
