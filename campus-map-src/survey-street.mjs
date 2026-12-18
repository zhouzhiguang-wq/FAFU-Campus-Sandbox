import {garagePoint} from './survey-zijin-lines.mjs';
import { lumingApron } from './survey-shop-path.mjs';
import * as THREE from 'three';
import { parts } from './survey-parts.mjs';

import { bowenBush } from './survey-bowen-leaves.mjs';
import { trimSurface } from './survey-cut.mjs';

const entry=[44.209,16.213,.1162],seen=new WeakSet();
// Separate the lower plaza slabs from the roof in the mobile facade batch.
// The HD file uses individual materials for the same parts.
export function clearLibraryEntry(root){
  root.updateWorldMatrix(true,true);
  const [ox,oz,yaw]=entry,c=Math.cos(yaw),s=Math.sin(yaw),p=new THREE.Vector3();
  root.traverse(node=>{
    const g=node.geometry;
    if(!node.isMesh||node.isInstancedMesh||seen.has(g))return;
    const source=[node.parent?.userData.source,node.parent?.name,node.name].join(' ');
    const name=node.material?.name||'';
    if(!/图书馆|题字|绿地与自然岸坡|道路、步道/.test(source))return;
    if(/leaf|trunk/.test(name))return;
    seen.add(g);
    if(!g.boundingBox)g.computeBoundingBox();
    const b=g.boundingBox.clone().applyMatrix4(node.matrixWorld);
    if(b.max.x<38||b.min.x>50||b.max.z<2||b.min.z>19||b.min.y>2.56)return;
    const pos=g.attributes.position;
    const xyz=Array.from({length:pos.count},(_,i)=>{
      p.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld);
      const x=p.x-ox,z=p.z-oz;
      return [x*c+z*s,z*c-x*s,p.y];
    });
    // Replace the direction plaque on the front post, the boom and the
    // old flat pad. The blue sign on the separate streetlamp is retained.
    function remove([x,z,y]){
      return (Math.abs(x)<2.736&&z< -13.49&&z> -13.74&&y<3.2&&/南侧车库|博文图书馆/.test(source))||
        x>-3.45&&x<-2.19&&z>.15&&z<.37&&y>1.31&&y<2.56||
        Math.abs(x)<2.44&&z<.06&&z>-5.34&&y>.17&&y<1.123||
        Math.abs(x)<2.73&&z<.05&&z>-13.82&&y>.03&&y<.30&&/南侧车库|博文图书馆/.test(source)||
        x>-5.15&&x<-2.77&&z>1.24&&z<1.68&&y>.22&&y<.96;
    }
    const ix=g.index?.array,n=ix?.length??pos.count,ground=[],keep=[];
    for(let i=0;i<n;i+=3){
      const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,d=ix?ix[i+2]:i+2;
      if(remove(xyz[a])&&remove(xyz[b])&&remove(xyz[d]))continue;
      const low=Math.max(xyz[a][2],xyz[b][2],xyz[d][2])<.30;
      (low?ground:keep).push(a,b,d);
    }
    if(ground.length){
      g.setIndex(ground);
      trimSurface(g,xyz,[[-2.691,2.691,-13.585,-.02]]);
      for(const i of g.index.array)keep.push(i);
      g.setIndex(keep);
    }else if(keep.length!==n)g.setIndex(keep);
  });
}

export function streetFurniture(scene,materials,trees,heads){
  const p=parts(scene,materials,'图书馆车库、球场边及鹿鸣苑路口');
  const {frame,solid,lamp,metal}=p;
  const ink=0x1e2021,silver=0xb1b9b7,red=0x9e3231;
  const rim=new THREE.TorusGeometry(.226,.041,7,21);
  const inner=new THREE.TorusGeometry(.174,.013,6,21);
  // Scooter wheelbase runs along the frame's local X. No readable number
  // plates are carried over from the reference photos.
  function moped(x,z,y,angle,i,kit=p){
    const {solid,metal}=kit;
    const f=kit.frame(x,z,angle,y);
    const colour=[0x334550,0xdfdbd2,0x912d3d,0x2c3031,0x6a8088,0xbebaba][i%6];
    for(const u of [-.533,.533]){
      f.shape(rim,ink,u,0,.267,1,1,1,solid);
      f.shape(inner,silver,u,0,.267,1,1,1,metal);
      f.tube(0x484746,[u,-.065,.267],[u,.065,.267],.103);
      for(let j=0;j<6;j++)f.tube(silver,[u,0,.267],[u+.164*Math.cos(j*1.047),0,.267+.164*Math.sin(j*1.047)],.013);
      for(const s of [-1,1])f.tube(0x646466,[u,.073*s,.267],[u*.763,.089*s,.635],.029);
    }
    f.box(ink,-.06,0,.347,.862,.365,.082);
    f.oval(colour,-.38,0,.556,.383,.189,.167);
    f.oval(0x242325,-.339,0,.735,.366,.194,.088);
    f.box(0x9d171d,-.71,0,.597,.056,.226,.084);
    f.box(0x24756b,-.731,0,.465,.029,.24,.139,solid,0,0,.14);
    f.oval(colour,.339,0,.667,.107,.193,.365,0,0,-.28);
    f.tube(ink,[.382,0,.726],[.31,0,1.075],.036);
    f.tube(ink,[.316,-.36,1.043],[.316,.36,1.043],.026);
    f.oval(colour,.345,0,1.013,.141,.157,.106);
    f.oval(0xddd9b7,.461,0,1.011,.057,.117,.074);
    for(const s of [1,-1]){
      f.tube(0x565456,[.32,s*.136,1.036],[.365,s*.304,1.247],.01);
      f.oval(ink,.35,s*.304,1.25,.023,.075,.054);
      f.oval(silver,.334,s*.304,1.25,.009,.061,.042);
    }
    f.tube(ink,[-.241,0,.34],[-.326,-.175,.014],.019);
    if(i%3!==1){
      f.box(ink,-.698,0,.781,.387,.328,.036);
      f.oval(colour,-.727,0,.905,.202,.212,.163);
      f.box(0xb63429,-.91,0,.938,.026,.277,.034);
    }
  }
  // The embedded garage frame is shared with december-views.py.
  for(let j=0;j<10;j++){
    const [x,z,a]=garagePoint(34.26+1.39*j,16.18);
    moped(x,z,.195,a+Math.PI/2+.094+.138*Math.sin(j*2.74),j);
  }
  const gate=frame(...entry),bush=bowenBush(p,gate);
  const font='px "Microsoft YaHei",sans-serif';
  const restriction=p.texture('bowen_south_rule',512,654,g=>{
    g.fillStyle='#174477';g.fillRect(0,0,512,654);
    g.strokeStyle=g.fillStyle='#faf9f4';g.lineWidth=8;g.strokeRect(10,10,492,634);
    g.font='bold 131'+font;
    g.fillText('非机动车辆',256,213,461);g.fillText('禁止入内',256,431,428);
  });
  gate.box(0x646c71,-2.795,.147,1.952,.801,.095,.998,metal);
  gate.face(restriction,-2.795,.198,1.952,.79,.99);
  const depth=13.55,drop=2.52,grade=z=>.265+z*drop/depth;
  const pitch=-Math.atan(drop/depth);
  gate.box(0x65615b,0,-depth*.5,grade(-depth*.5)-.087,5.37,Math.hypot(depth,drop),.171,solid,0,pitch);
  for(let j=0;j<111;j++){
    const z=-.056-j*.121;
    gate.box(0x4b4844,0,z,grade(z)+.002,5.348,.025,.011,solid,0,pitch);
  }
  gate.box(0x46403c,0,-depth,-1.17,5.41,.157,2.46);
  gate.box(0xb1aaa0,0,-depth,.501,5.64,.254,1.153);
  for(let i=0;i<15;i++){
    bush(i%3?0x35512b:0x485933,-2.73+i*.39,-depth-.74,1.297+.035*Math.sin(77*i),.413,.491,1.03);
  }
  gate.box(0x262727,0,.147,.274,5.36,.321,.014);
  for(let j=0;j<125;j++)gate.box(0x646260,-2.656+j*.043,.147,.286,.018,.319,.012,metal);
  for(const side of [-1,1]){
    const x=side*2.76;
    gate.box(0xd6cdbc,x,-6.74,-.596,.222,13.54,3.528);
    gate.box(0xddd6cc,x,-6.74,1.198,.301,13.58,.046);
    gate.tube(silver,[x,.011,1.412],[x,-13.51,1.412],.037);
    for(let j=0;j<17;j++){
      const z=-.091-j*.82;
      gate.tube(silver,[x,z,1.218],[x,z,1.414],.019);
    }
    for(let j=0;j<55;j++){
      gate.box(0xaea99e,side*2.646,-.114-j*.246,-.524,.009,.008,3.38);
    }
    for(let j=0;j<12;j++){
      const z=-.72-j*1.074,u=side*2.437,h=grade(z);
      gate.tube(0xc8273b,[u,z,h],[u,z,h+.768],.048);
      gate.tube(0xa42934,[u,z,h],[u,z,h+.041],.098);
      for(const k of [0,1,2])gate.tube(0xf5cd55,[u,z,h+.435+k*.112],[u,z,h+.488+k*.112],.052);
    }
    for(let j=0;j<6;j++){
      const z=-.002-j*2.69;
      gate.box(0x766e66,side*2.764,z+.101,3.443,.177,.029,.257,metal);
      for(const a of [-1,1])for(const b of [-1,0,1])
        gate.tube(0x423831,[side*2.764+.051*a,z+.115,3.443+.082*b],
          [side*2.764+.051*a,z+.139,3.443+.082*b],.013);
    }
  }
  const flood=p.texture('bowen_south_flood',1024,156,g=>{
    const bg=g.createLinearGradient(0,0,1024,0);
    bg.addColorStop(0,'#635b54');bg.addColorStop(.45,'#8c8178');bg.addColorStop(1,'#6e6866');
    g.fillStyle=bg;g.fillRect(0,0,1024,156);
    g.fillStyle='#aa2725';g.font='bold 93'+font;g.fillText('防汛挡板',512,78);
  });
  gate.box(0x66605a,-2.571,-3.26,grade(-3.26)+.347,.053,4.612,.687,solid,0,pitch);
  gate.face(flood,-2.541,-3.26,grade(-3.26)+.347,4.59,.682,-Math.PI/2,0,pitch);
  // 105541 shows linked cones beside the west post and not across the lane.
  const wrap=p.texture('bowen_south_cones',1024,768,g=>{
    g.fillStyle='#e91d60';g.fillRect(0,0,1024,768);
    g.fillStyle='#ffe333';g.fillRect(0,139,1024,551);
    g.fillStyle='#303031';g.font='bold 64'+font;
    for(let i=0;i<4;i++)for(const [k,line] of ['规范停车','文明你我'].entries())
      [...line].forEach((ch,j)=>g.fillText(ch,78+256*i+88*k,264+j*87+k*67));
  });
  const cone=new THREE.CylinderGeometry(.064,.192,.609,4,1,false,Math.PI/4);
  for(let j=0;j<5;j++){
    const x=-2.984-j*.47,z=.48+j*.865;
    gate.box(ink,x,z,.293,.392,.392,.055);
    gate.shape(cone,0xffffff,x,z,.625,1,1,1,wrap);
    if(j){
      gate.tube(0xf1f2eb,[x,z,.924],[x+.235,z-.432,.782],.016);
      gate.tube(0xf1f2eb,[x+.235,z-.432,.782],[x+.47,z-.865,.924],.016);
    }
  }
  // Staked tree, mulch and boulder next to the slow sign in 8F68 / 105615.
  gate.oval(0x8a7b69,4.012,-7.081,.406,.597,.446,.391,.46);
  gate.box(0x635c40,4.179,-6.786,.22,2.45,13.41,.131);
  gate.box(0xa39b8e,5.431,-6.786,.243,.142,13.5,.2);
  gate.box(0x9b9386,4.217,-.112,.243,2.56,.142,.2);
  for(let j=0;j<30;j++){
    const z=-.37-j*.43;
    if(Math.abs(z+1.65)<.6 || Math.abs(z+6.98)<.5)continue;
    bush(j%3?0x43532b:0x566338,4.582+.21*Math.sin(j*5),z,.481,.461,.374,.27,j);
  }
  const trunk=gate.at(4.38,-6.981,.222);
  trees.push({base:trunk,h:8.1,crownRadius:2.005,stemRadius:.129});
  for(let i=0;i<3;i++){
    const a=i*2.094+.9;
    gate.tube(0x65594d,[4.38+.79*Math.cos(a),-6.981+.79*Math.sin(a),.256],[4.38,-6.981,2.34],.041);
  }
  for(let j=0;j<44;j++){
    const z=-.312-j*.292;
    bush([0x36482c,0x334a2d,0x283d22][j%3],-3.285,z,1.781+.054*Math.sin(j*4),.453,.48,.759+.054*Math.sin(j*7),j*.181);
    if(j%6===4)gate.oval(0xa5444d,-2.928,z,2.198,.059,.118,.072);
  }
  for(const s of [-1,1])for(let j=0;j<34;j++){
    bush([0x365124,0x4f6c2f,0x335624][j%3],3.48*s,-.34-j*.381,1.043+.051*Math.sin(j),
       .534,.423,.307+.052*Math.sin(2.55*j),.83*j);
  }
  for(let j=0;j<94;j++){
    const a=1.81*j,z=-.33-j*.133;
    bush([0x5d783e,0x6b8741,0x50662a][j%3],3.93+.083*Math.sin(a),z,.934+.184*Math.cos(a),.224,.284,.177,a);
    bush([0x3d602b,0x294524,0x36582d][j%3],-2.949+.048*Math.cos(a),z,2.156+.235*Math.sin(a),.191,.27,.288,a);
  }
  for(let j=0;j<4;j++){
    gate.box(0xdce1e2,0,-1.43-3.4*j,3.361,1.06,.296,.064,lamp);
    gate.box(0x464952,0,-1.43-3.4*j,3.415,1.16,.332,.071,metal);
  }
  // Continuation above the blue direction marker seen in 105529.
  gate.tube(0xd5d8da,[3.85,5.41,4.45],[3.85,5.41,5.632],.061);
  for(let k=0;k<9;k++){
    const arc=i=>[3.85+.92*(1-Math.cos(.15*i)),5.41,5.63+.99*Math.sin(.15*i)];
    gate.tube(silver,arc(k),arc(k+1),.049);
  }
  gate.box(ink,4.946,5.41,6.602,.81,.251,.108);
  gate.box(0xf1f6fc,4.946,5.41,6.545,.773,.215,.046,lamp);
  heads.push(gate.at(4.946,5.41,6.54));
  const west=frame(-165.693,125.098,.22086);
  const atCourt=west.at(-2.04,39.91,0);
  moped(atCourt.x,atCourt.z,.116,.27,3);
  // Near the red pavers at Luming 7 the hydrants stand behind the curb.
  const corner=frame(...lumingApron);
  for(const u of [-2.2,-1.60]){
    const v=-4.59;
    corner.tube(0x514849,[u,v,.035],[u,v,.304],.134);
    corner.tube(red,[u,v,.255],[u,v,.953],.107);
    for(const y of [.333,.86,.957])corner.tube(0xa03332,[u,v,y],[u,v,y+.045],.137);
    corner.oval(0x9a3530,u,v,1.001,.127,.127,.079);
    corner.tube(0x772722,[u,v,1.062],[u,v,1.122],.048);
    corner.tube(0x821d24,[u,v-.191,.743],[u,v+.196,.743],.08);
    for(const s of [-1,1])corner.tube(red,[u,v+s*.188,.743],[u,v+s*.222,.743],.099);
  }
  // In 1050 the brick grid runs from the hydrants to the bend in RD41.
  // Follow that existing kerb instead of leaving a rectangular grass gap.
  // Local east-west offset, distance along the apron, height at the road.
  const boundary=[
    [-4.195,14.19,.121],[-3.5,14.19,.121],[-3,14.145,.121],[-2.5,13.946,.121],
    [-2,13.57,.121],[-1.81,12.95,.204],[-1.5,12.45,.204],[0,10.11,.204],
    [1,8.56,.204],[1.5,7.9,.204],[2,7.47,.204],[3,6.77,.204],[4.195,5.94,.204]
  ];
  const start=-4.185,half=4.195,px=1024/(2*half);
  const pavement=p.texture('porphyry_pavers',1024,2304,g=>{
    g.fillStyle='#766654';g.fillRect(0,0,1024,2304);
    for(let i=0;i<180;i++)for(let j=-1;j<40;j++){
      g.fillStyle=['#935946','#9e6551','#9b6856','#b0745e','#8c5442'][(i*29+j*3+112+i*j)%5];
      g.fillRect(j*25.6+(i%2)*12.8,12.8*i,24.5,11.6);
    }
    g.beginPath();g.moveTo(7,2297);
    for(const [u,v] of boundary)g.lineTo(THREE.MathUtils.clamp((u+half)*px,7,1017),2304-(v-start)*px+10);
    g.lineTo(1017,2297);g.closePath();
    g.strokeStyle='#eabc54';g.lineWidth=14;g.stroke();g.clip();
    g.beginPath();
    for(let i=-5;i<16;i++)for(const s of [-1,1]){
      g.moveTo(0,202*i+512-512*s);g.lineTo(1024,202*i+512+512*s);
    }
    g.lineWidth=10;g.stroke();
  });
  pavement.map.anisotropy=4;
  const pos=[],uv=[],indices=[];
  boundary.forEach(([u,v,y],i)=>{
    for(const [z,h] of [[start,.181],[4,.181],[v,y]]){
      pos.push(u,h,z);uv.push((u+half)*px/1024,(z-start)*px/2304);
    }
    if(i)for(let k=3*i-3;k<3*i-1;k++)indices.push(k,k+1,k+3,k+3,k+1,k+4);
  });
  const pad=new THREE.BufferGeometry();
  pad.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  pad.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  pad.setIndex(indices);pad.computeVertexNormals();
  corner.shape(pad,0xffffff,0,0,0,1,1,1,pavement);
  for(const [u,v,y] of [boundary[0],boundary.at(-1)]){
    const left=u<0;
    const x=u+(left?-.05:.05),w=v-start;
    corner.box(0xa59a8a,x,(start+v)/2,(.181+y)/2-.101,.105,w,.199,solid,
      0,Math.atan2(.181-y,w));
  }
  corner.box(0xb0a699,0,-4.23,.087,8.39,.091,.187);
  for(const [x,z] of [[-3.7,13.54],[3.7,5.71]]){
    const h=x<0?.126:.199;
    corner.box(0xd5a624,x,z,h+.046,.328,.328,.093);
    corner.tube(0xe6b33e,[x,z,h+.07],[x,z,h+.42],.086);
    corner.tube(0xf0ece2,[x,z,h+.26],[x,z,h+.36],.091);
  }
  p.finish();
  return moped;
}
