// 10:32:21–10:33:08, from the pond annex toward the dorms.
// Chainage is inferred from the junctions and tree spacing in the photographs.
import * as THREE from 'three';
import { banner } from './survey-lettering.mjs';
import { groundPoint } from './campus-landscape.mjs';
import plan from './campus-layout.json';

export function addAvenue(scene,materials,trees,heads) {
  const group=new THREE.Group();
  group.name='田径场东路 · 分类屋、林荫路与弯臂灯';
  scene.add(group);
  const batches=new Map();
  function material(name,options) {
    const m=new THREE.MeshStandardMaterial({name,roughness:.83,...options});
    materials.add(m);
    return m;
  }
  const solid=material('avenue_metal');
  const lamps=material('night_lamp');
  const green=material('avenue_leaf');
  const pavement=material('avenue_ink');
  const up=new THREE.Vector3(0,1,0);
  const cube=new THREE.BoxGeometry();
  const tube=new THREE.CylinderGeometry(1,1,1,10);
  const egg=new THREE.SphereGeometry(1,8,6);
  const plane=new THREE.PlaneGeometry();
  const orient=a=>new THREE.Quaternion().setFromAxisAngle(up,a);
  const vec=(...p)=>new THREE.Vector3(...p);
  function instance(shape,mat,color,point,rotation,size) {
    const key=shape.uuid+mat.uuid;
    if(!batches.has(key))batches.set(key,{shape,mat,list:[]});
    batches.get(key).list.push([new THREE.Matrix4().compose(point,rotation,size),new THREE.Color(color)]);
  }
  // Local X is toward the dormitory. Local +Z is down the road, looking south.
  function frame(origin,angle) {
    const rot=orient(angle);
    const at=(x,y,z)=>vec(x,y,z).applyQuaternion(rot).add(origin);
    const box=(c,x,y,z,w,h,d,mat=solid,a=0)=>instance(cube,mat,c,at(x,y,z),orient(angle+a),vec(w,h,d));
    const shrub=(x,y,z,w,h,d,i=0)=>instance(egg,green,[0x335528,0x4f732e,0x3e602a][i%3],at(x,y,z),rot,vec(w,h,d));
    function pole(c,r,p,q) {
      const v=at(...p), to=at(...q), delta=to.clone().sub(v);
      instance(tube,solid,c,v.lerp(to,.5),new THREE.Quaternion().setFromUnitVectors(up,delta.clone().normalize()),vec(r,delta.length(),r));
    }
    function face(mat,x,y,z,w,h) {
      instance(plane,mat,0xffffff,at(x,y,z),rot,vec(w,h,1));
    }
    return {angle,at,box,shrub,pole,face};
  }
  function section(start,end) {
    const p=groundPoint(plan.nodes[start]), q=groundPoint(plan.nodes[end]);
    return frame(p,Math.atan2(q.x-p.x,q.z-p.z));
  }
  const bend=section('GE','TRN'), lane=section('TRN','TRM'), south=section('TRM','TRS');
  function board(name,w,h,draw) {
    const canvas=document.createElement('canvas');
    canvas.width=w; canvas.height=h;
    draw(canvas.getContext('2d'));
    const map=new THREE.CanvasTexture(canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    return material(name,{map});
  }
  const trim=0xc3c9c8, charcoal=0x39464c, ivory=0xebece6;
  // Classification hut. The tree hides the last words, so only the visible text is transcribed.
  const hut=frame(bend.at(-3.62,0,19.4),bend.angle+Math.PI/2);
  {
    const {box,shrub}=hut;
    box(0x7e847e,0,.117,-1.34,6.34,.238,3.05);
    box(0x203233,0,1.43,-2.72,6.04,2.51,.1);
    for(const u of [-2.96,.24,2.96])box(0x50676a,u,1.45,-1.37,.09,2.5,2.72);
    box(0x398778,0,2.795,-1.34,6.29,.106,3.08);
    box(0xc02943,0,2.558,.018,6.095,.415,.096);
    const name=board('avenue_sign',2048,160,ctx=>{
      ctx.fillStyle='#d40734';ctx.fillRect(0,0,2048,160);
      ctx.fillStyle='#fffaf4';ctx.font='bold 100px "Microsoft YaHei",sans-serif';
      ctx.fillText('福州大学城校区5#垃圾分类屋',24,116,927);
      ctx.fillText('福州大学城校区厨余垃圾',1038,116,789);
    });
    hut.face(name,0,2.56,.073,6.06,.407);
    box(0x314b47,-1.067,1.285,-.94,.051,2.11,1.79);
    box(0xbee1da,-2.64,1.29,0,.68,2.12,.062);
    for(const x of [-2.998,-2.267,.264,2.986])box(trim,x,1.298,.025,.083,2.102,.11);
    for(const x of [-2.77,-2.48]){
      box(0x156046,x,1.547,.035,.215,.064,.008);
      for(let k=0;k<13;k++)box(0x566761,x,1.426-k*.047,.036,.17+.041*Math.sin(k),.009,.009);
    }
    box(0x22624b,-2.627,2.112,.034,.552,.125,.009);
    for(const x of [-2.269,.26])box(0xd69868,x,1.614,.09,.123,.18,.013);
    // North roller door is closed, south bay is open with its guide tracks exposed.
    box(0x77878b,1.63,1.288,-.022,2.68,2.14,.032);
    for(let i=0;i<24;i++)box(i%2?0xcfd4d1:0xd5d9d6,1.631,2.296-i*.088,.005,2.625,.083,.047);
    for(let i=0;i<3;i++)box(trim,-1,2.31-i*.047,.008,2.46,.042,.048);
    for(let j=0;j<3;j++){
      const x=-1.73+j*.765;
      box(0x294d44,x,.662,-1.24,.646,.781,.63);
      box(0x4b7263,x,1.052,-1.24,.672,.051,.661);
      for(const d of [-.24,.24])hut.pole(charcoal,.069,[x+d,.292,-1.48],[x+d+.04,.292,-1.48]);
    }
    for(const s of [-1,1])for(let i=0;i<10;i++){
      shrub(s*(3.41+i*.49),.49,-.63,.55,.59+i%4*.095,.61,i);
      shrub(s*(3.63+i*.47),.43,-1.3,.6,.74,.65,i+1);
    }
    for(let i=0;i<6;i++)shrub(3.3+.4*Math.sin(i),1.2+i*.26,-.39,.51,.638,.55,i);
  }

  // Both incoming lanes have a single stem splitting into left and right arrows.
  function fork(f,x,t) {
    const outline=[[.116,1.97],[.116,.51],[.836,-.413],[1.086,-.025],[1.056,-1.73],
      [.35,-.864],[.676,-.765],[0,.026],[-.676,-.765],[-.35,-.864],[-1.056,-1.73],
      [-1.086,-.025],[-.836,-.413],[-.116,.51],[-.116,1.97]];
    const points=outline.map(([u,v])=>new THREE.Vector2(u,-v));
    const geo=new THREE.ShapeGeometry(new THREE.Shape(points)).rotateX(-Math.PI/2);
    const mesh=new THREE.Mesh(geo,material('avenue_arrow',{color:0xf0eae1}));
    mesh.position.copy(f.at(x,.131,t)); mesh.rotation.y=f.angle;
    mesh.receiveShadow=true;
    group.add(mesh);
  }
  fork(bend,1.54,12.4);
  fork(section('GE','GN'),1.76,11.8);
  function drain(f,x,t) {
    f.box(0x494141,x,.122,t,.413,.012,.662,pavement);
    for(let j=-4;j<=4;j++)for(const d of [-1,1])
      f.box(0x17191b,x+d*.093,.131,t+j*.066,.148,.006,.035,pavement);
  }
  drain(bend,2.92,15.62);drain(bend,-2.91,33.62);
  for(const t of [10.55,37.65,61.1])drain(lane,-2.91,t);

  // Pair of short hydrants, utility lids and the service covers at the curve.
  for(const t of [1.82,4.25]){
    const x=-7.46;
    const red=0x922d21;
    lane.pole(red,.096,[x,0,t],[x,.53,t]);
    lane.pole(red,.13,[x,.501,t],[x,.564,t]);
    lane.pole(red,.076,[x-.164,.39,t],[x+.164,.39,t]);
    lane.pole(0x763427,.062,[x+.164,.39,t],[x+.2,.39,t]);
    lane.pole(0x622f22,.052,[x,.555,t],[x,.595,t]);
  }
  for(const [f,x,t] of [[lane,-6.25,-.68],[lane,-6.85,5.55],[bend,14.8,34.7]]){
    f.pole(0x737068,.347,[x,0,t],[x,.124,t]);
    f.pole(0x434640,.296,[x,.123,t],[x,.134,t]);
  }
  for(const [f,x,t] of [[lane,-6.26,-3.4],[bend,12.1,34.8]]){
    for(let i=0;i<5;i++){
      f.box([0x89887d,0xa5a59a,0x969489][i%3],x,.059,t+.46*i,1.41,.124,.446);
      for(const s of [-1,1])f.box(charcoal,x+s*.55,.124,t+.46*i,.036,.009,.059);
    }
  }

  // Tall, narrow, peeling trunks in the photos, over the shared crown layer.
  const bark=board('avenue_bark',256,768,c=>{
    let seed=12394;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    c.fillStyle='#958576';c.fillRect(0,0,256,768);
    for(let j=0;j<1700;j++){
      const x=random()*256,y=random()*960-170;
      const d=15+random()*157;
      c.strokeStyle=['#d8cbbb','#674e41','#a59c8b','#54463b','#ab7854','#dcd2c1'][j%6];
      c.lineWidth=random()*random()*11+.47;
      c.globalAlpha=.64*random()+.2;
      c.beginPath(); c.moveTo(x,y);
      c.bezierCurveTo(x+random()*14-7,y+.27*d,x+random()*23-11,y+.6*d,x+random()*12-6,y+d);
      c.stroke();
    }
  });
  const bole=new THREE.CylinderGeometry(.666,1,1,11,1,true);
  function tree(f,x,t,h,bed=false) {
    const base=f.at(x,0,t);
    trees.push({base,h});
    if(h>10)instance(bole,bark,0xffffff,f.at(x,h*.31,t),orient(t),vec(h*.027,h*.62,h*.027));
    if(bed){
      f.box(0x554a32,x,.209,t,1.225,.043,1.46);
      for(const d of [-1,1]){
        f.box(0xaba393,x+d*.604,.221,t,.052,.055,1.48);
        f.box(0xaba393,x,.221,t+d*.715,1.19,.055,.047);
      }
    }
  }
  // Existing P09 trees and the inner row alongside dorm 1 stay in the base model.
  for(const [x,t,h] of [[-5.21,8.32,13.4],[-5.11,14.6,11.6],[-5.06,25.9,12.88],
    [-4.89,32.34,14.22],[-4.7,39.9,12.9],[5.77,9.26,13.7],[6.04,17.36,12.93],
    [5.64,24.97,14.01],[5.94,31.96,12.62],[6.02,38.34,11.77],[14.9,38.5,6.4]])tree(bend,x,t,h);
  tree(section('GE','GN'),-5.81,10.44,11.67);
  tree(section('GE','GN'),-5.72,18.9,12.61);
  tree(lane,-5.57,2.4,14.34);
  for(const [i,t] of [9.9,17.7,24.8,32.06,39.88,47.22,54.03,61.5,68.84,76.5].entries())
    tree(lane,t<17?-4.62:-4.05,t,12.79+1.32*Math.cos(i*4.6),true);
  for(const [i,t] of [9.5,17.9,25.88,34.21,42.59,50.69,59.1,67.26,75.63].entries())
    tree(lane,5.65+.19*Math.sin(t),t,12.69+1.7*Math.sin(i*3.85));
  for(const t of [2.81,11.38,19.4])tree(south,-4.74,t,12.88+.93*Math.sin(t),true);
  for(const t of [11,19,27.1,35.3,43.7,51.56,59.9,67.55])tree(south,5.68,t,12.3+.87*Math.sin(t));
  for(let i=0;i<74;i++){
    const t=9+.83*i;
    lane.shrub(7.15,.38,t,.63,.48+.043*Math.cos(t),.71,i);
  }

  // Single curved white arms along the dorm edge, with a pair of anniversary flags.
  const flags=[false,true].map(emblem=>{
    const map=new THREE.CanvasTexture(banner(emblem).canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    return material('avenue_flag',{map});
  });
  function lantern(f,x,t,flag=false) {
    f.pole(ivory,.094,[x,0,t],[x,.61,t]);
    f.pole(ivory,.061,[x,.59,t],[x,5.71,t]);
    let prev=[x,5.71,t];
    for(let j=1;j<=9;j++){
      const angle=j/9*1.31;
      const next=[x-.76*(1-Math.cos(angle)),5.71+.76*Math.sin(angle),t];
      f.pole(ivory,.044,prev,next);
      prev=next;
    }
    f.pole(ivory,.043,prev,[x-1.43,6.68,t]);
    f.box(charcoal,x-1.62,6.699,t,.68,.097,.206);
    f.box(0xeff4ff,x-1.62,6.642,t,.588,.033,.18,lamps);
    heads.push(f.at(x-1.62,6.62,t));
    if(flag){
      for(const y of [2.697,3.773])f.box(trim,x,y,t,1.62,.038,.038);
      for(const s of [-1,1]){
        f.box(trim,x+s*.781,3.237,t,.032,1.08,.039);
        f.box(0xad336b,x+s*.427,3.237,t,.69,1.051,.035);
      }
      for(const a of [0,Math.PI]){
        const front=frame(f.at(x,3.237,t),f.angle+a);
        flags.forEach((m,i)=>front.face(m,i===0?-.427:.427,0,.022,.69,1.053));
      }
    }
  }
  lantern(bend,4.13,18.09);
  lantern(lane,4.74,14.11);
  lantern(lane,4.72,38.33,true);
  lantern(lane,4.73,63.12,true);
  lantern(south,4.8,5.73,true);
  lantern(south,4.7,30.58,true);
  lantern(south,4.71,55.82,true);
  for(const {shape,mat,list} of batches.values()) {
    const mesh=new THREE.InstancedMesh(shape,mat,list.length);
    list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
    mesh.castShadow=mat!==pavement&&mat!==lamps&&shape!==plane;
    mesh.receiveShadow=true;
    group.add(mesh);
  }
}
