import { lumingApron } from './survey-shop-path.mjs';
import * as THREE from 'three';
import { parts } from './survey-parts.mjs';

export function streetFurniture(scene,materials,trees,heads){
  const p=parts(scene,materials,'图书馆车库、球场边及鹿鸣苑路口');
  const {frame,solid,lamp,metal}=p;
  const ink=0x1e2021,silver=0xb1b9b7,red=0x9e3231;
  const rim=new THREE.TorusGeometry(.226,.041,7,21);
  const inner=new THREE.TorusGeometry(.174,.013,6,21);
  // Scooter wheelbase runs along the frame's local X. No readable number
  // plates are carried over from the reference photos.
  function moped(x,z,y,angle,i){
    const f=frame(x,z,angle,y);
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
  const lane=frame(36.704,-11.02,1.687);
  for(let j=0;j<10;j++){
    const c=lane.at(34.26+1.39*j,-16.18,0);
    moped(c.x,c.z,.195,Math.PI+.21+.138*Math.sin(j*2.74),j);
  }
  const gate=frame(44.209,16.213,.1162);
  for(const s of [-1,1])for(let j=0;j<34;j++){
    gate.oval([0x365124,0x4f6c2f,0x335624][j%3],3.48*s,-.34-j*.381,1.043+.051*Math.sin(j),
       .534,.423,.307+.052*Math.sin(2.55*j),.83*j);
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
}
