import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {banner} from './survey-lettering.mjs';
import {streetlight} from './survey-minxue-fire.mjs';
import {bowenBush} from './survey-bowen-leaves.mjs';
import {angle,ox,oz,world,bikeAngle,bikePoint as pt,sortingHut} from './survey-south-line.mjs';

const pi=Math.PI,white=0xf2eee2,yellow=0xf4bd27,grey=0x98958e,black=0x25262a;
const curve=(a,b,c,d)=>Array.from({length:17},(_,i)=>{
  const s=i/16,t=1-s;
  return a.map((v,k)=>v*t**3+3*b[k]*s*t*t+3*c[k]*t*s*s+d[k]*s**3);
});

function roads(kit){
  const {box}=kit.frame(0,0);
  const pos=[],uv=[],rgb=[];
  const section=(outline,height=.21)=>{
    const tint=new THREE.Color(0x47464a);
    const indices=THREE.ShapeUtils.triangulateShape(outline.map(([x,z])=>new THREE.Vector2(x,-z)),[]);
    for(const tri of indices)for(const index of tri){
      const [x,z]=outline[index];
      pos.push(x,typeof height==='function'?height(z):height,z);
      uv.push(x/4,-z/4);rgb.push(...tint.toArray());
    }
  };
  function line(points,col,width,top,depth=.012){
    for(let i=1;i<points.length;i++){
      const [a,b]=points[i-1],[x,z]=points[i];
      box(col,(x+a)/2,(z+b)/2,top-depth/2,Math.hypot(x-a,z-b)+.012,width,depth,kit.solid,Math.atan2(z-b,x-a));
    }
  }
  const edge=(points,col=grey,h=.343)=>line(points,col,.156,h,h+.01);
  const lane=(points,col=white,w=.106)=>line(points,col,w,.225);
  // Tangent to the full-width south street. The old RD124 connected to
  // another point; leave the surveyed EX10 junction untouched at the far end.
  const left=offset=>curve([183.5,-20.51+offset],[187.75,-20.51+offset],[188.12+offset,-23.14],pt(-4.8+offset,0));
  const right=offset=>curve([196,-10.49-offset],[198.75,-10.49-offset],[196.23-offset,-18.94],pt(4.8-offset,0));
  section([...left(0),...right(0).reverse(),[183.5,-10.49]]);
  edge(left(0),yellow); edge(right(0),yellow);lane(left(.32));lane(right(.34));
  const l=pt(-4.8,54),r=pt(4.8,54);
  section([pt(-4.8,0),l,r,pt(4.8,0)]);
  const endL=[205.79,-89],endR=[210.83,-89];
  section([l,endL,endR,r],z=>.116+.094*Math.min(1,(z+89)/(r[1]+89)));
  for(const side of [-1,1]){
    const end=side<0?endL:endR;
    const points=[pt(4.8*side,0),pt(4.8*side,54)];
    edge(points);edge([points[1],end],grey,.24);
    lane([pt(4.49*side,0),pt(4.49*side,54)]);
  }
  // The parking apron reaches the road at the pedestrian crossing.
  section([r,endR,pt(6.55,68),pt(14.2,68),pt(14.2,54)],.209);
  section([pt(6.55,30),pt(14.2,30),pt(14.2,54),pt(6.55,54)],.209);
  const road=kit.frame(193.55,-27,bikeAngle);
  for(let i=0;i<8;i++)road.box(yellow,0,-2.03-i*6.67,.218,.134,3.15,.013);
  for(let i=-5;i<=5;i++)road.box(white,i*.828,-52.7,.222,.433,2.7,.016);
  const arrow=kit.texture('haiguo_direction',256,512,g=>{
    g.fillStyle='#fff';
    g.fill(new Path2D('M158 496V240L67 187V228L6 130L98 111L80 143L158 186V116H125L178 8L234 116H200V496Z'));
  },{alphaTest:.5});
  road.face(arrow,2.22,-46,.226,1.73,3.78,0,-pi/2);
  // The gable step lands at local (186.85,-43.64).
  box(0xb5b3a9,187.77,-43.61,.117,1.98,3.28,.097,kit.solid,.0304,0,-.015);
  box(0xbdbcb4,189.86,-45.54,.07,2.39,8.69,.142,kit.solid,.03);
  for(const t of [4,23,38]){
    road.box(black,4.54,-t,.228,.29,.76,.012);
    for(let i=-5;i<=5;i++)road.box(0x676767,4.54,-t+i*.065,.237,.27,.021,.013,kit.metal);
  }
  road.tube(0x444248,[-1.12,-33,.206],[-1.12,-33,.221],.353);
  road.tube(0x515055,[-1.12,-33,.22],[-1.12,-33,.226],.326);
  // Speed hump immediately before the crossing in the last straight.
  for(let i=-12;i<=12;i++){
    road.box(i%2?0xc29c3c:0x2d2c2c,i*.348,-49.97,.237,.343,.348,.054);
    road.box(i%2?0xf4c432:0x252524,i*.348,-49.97,.267,.34,.191,.02);
  }
  // 161524: side crossing perpendicular to the westbound path and a rounded
  // yellow kerb with two recessed iron panels in the tiled corner.
  const cross=kit.frame(105.35,-91.38,-.2296);
  for(let i=-3;i<=3;i++)cross.box(white,0,i*.709,.13,2.67,.354,.015);
  cross.box(white,1.91,1.17,.13,.145,2.22,.015);
  const corner=curve([101.09,-98.4],[101.13,-95.45],[101.74,-93.33],[106.4,-94.25]);
  edge(corner,yellow,.267);
  line(curve([100.8,-98.4],[100.8,-95.07],[101.7,-92.98],[106.43,-93.97]),white,.105,.138);
  const rim=curve([103.22,-98.4],[103.24,-97.19],[103.7,-95.81],[106.4,-96.37]);
  const slabs=new THREE.BufferGeometry(),vertices=[],indices=[];
  for(let i=0;i<rim.length;i++){
    for(const [x,z] of [corner[i],rim[i]])vertices.push(x,.254,z);
    if(i){
      const j=i*2;
      indices.push(j-2,j,j+1,j-2,j+1,j-1);
      line([corner[i],rim[i]],0x928d85,.015,.259,.004);
    }
  }
  slabs.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));slabs.setIndex(indices);slabs.computeVertexNormals();
  const stone=new THREE.Mesh(slabs,kit.material('haiguo_stone',{color:0xbcb7ae,side:THREE.DoubleSide}));
  stone.receiveShadow=true;kit.root.add(stone);
  for(const [x,z] of [[101.74,-96.41],[103.27,-95.11]]){
    box(black,x,z,.264,.646,.618,.013,kit.metal,.24);
    box(0x585456,x,z,.272,.575,.546,.01,kit.metal,.24);
  }
  const geo=new THREE.BufferGeometry();
  for(const [name,values,size] of [['position',pos,3],['uv',uv,2],['color',rgb,3]])
    geo.setAttribute(name,new THREE.Float32BufferAttribute(values,size));
  geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,kit.material('qs_asphalt_south',{vertexColors:true,roughness:.84}));
  mesh.receiveShadow=true;kit.root.add(mesh);
}

function scooterRow(kit){
  // A low-poly mesh shared by the packed rows, including two mirrors and
  // wheel hubs. The open bay ends and passage between the rows stay clear.
  const body=new THREE.IcosahedronGeometry(1,0),tyre=new THREE.TorusGeometry(.18,.047,5,12);
  const paint=[0xe2e4dc,0x29323c,0x191e1d,0x9dd2c6,0x3d494b,0x8d4446,0x202628];
  return (u,v,a,index,h=.21)=>{
    const {box,tube,shape}=kit.frame(u,v,a,h);
    const col=paint[index%paint.length];
    for(const s of [-1,1]){
      shape(tyre,0x181818,0,s*.536,.227,1,1,1,kit.solid,pi/2);
      tube(0x666968,[-.055,s*.536,.227],[.055,s*.536,.227],.135);
      tube(black,[0,s*.54,.23],[0,s*.355,.48],.05);
      tube(0x737674,[s*.225,-.39,.99],[s*.289,-.46,1.16],.011);
      shape(body,0x353d40,s*.289,-.46,1.16,.092,.038,.069,kit.metal);
    }
    box(black,0,0,.29,.32,.91,.11);
    box(col,0,.312,.502,.372,.49,.34);
    shape(body,col,0,.416,.53,.283,.466,.229,kit.solid);
    shape(body,black,0,.32,.718,.253,.476,.117,kit.solid);
    box(col,0,-.447,.61,.31,.129,.624,kit.solid,0,.246);
    tube(black,[0,-.48,.374],[0,-.37,.99],.041);
    tube(black,[-.33,-.37,.99],[.33,-.37,.99],.028);
    shape(body,col,0,-.393,.96,.184,.139,.135,kit.solid);
    box(0xd7d9cf,0,-.508,.964,.144,.043,.071);
    box(0xac393a,0,.725,.566,.155,.073,.057);
    if(index%4===1)box(col,0,.72,.856,.423,.385,.306);
  };
}

function shelter(kit){
  const ride=scooterRow(kit);
  const {box,tube}=kit.frame(193.55,-27,bikeAngle);
  const enamel=0xe1eee6,rail=0xa1d4c2;
  const cover=kit.material('haiguo_canopy',{roughness:.36,metalness:.1,transparent:true,opacity:.75});
  const rise=t=>2.58+.49*(1-t*t/9);
  for(let n=0;n<6;n++){
    const mid=-34-6*n;
    for(let i=0;i<10;i++){
      const a=-3+i*.6,b=a+.6,dh=rise(b)-rise(a);
      box(0x4bc9ac,10,mid+(a+b)/2,(rise(a)+rise(b))/2,6,Math.hypot(dh,.6),.033,cover,0,-Math.atan2(dh,.6));
      for(const x of [7,10,13])tube(rail,[x,mid+a,rise(a)-.041],[x,mid+b,rise(b)-.041],.034);
    }
    for(const d of [-2,-1,0,1,2])box(rail,10,mid+d,rise(d)-.045,6,.035,.051,kit.metal);
    for(const x of [7.7,12.3]){
      box(enamel,x,mid,2.985,.22,.092,.112,kit.metal);
      box(0xecebe0,x,mid,2.908,.48,.176,.069,kit.lamp);
    }
    for(let i=-2;i<=2;i++)for(const s of [-1,1]){
      const k=n*10+2*i+4+(s>0?1:0);
      if(k%13===8||k===17)continue;
      const [u,v]=pt(10+s*1.02+.11*Math.sin(k),-mid+i*1.037+.09*Math.sin(k*2));
      ride(u,v,bikeAngle-s*pi/2+.122*Math.cos(k),k);
    }
  }
  for(let i=0;i<=6;i++){
    const z=-31-6*i;
    for(const x of [7,10,13]){
      box(enamel,x,z,1.361,.101,.12,2.36,kit.metal);
      box(0x919c94,x,z,.296,.238,.249,.174,kit.metal);
      for(const d of [-1,1])if((i||d<0)&&(i<6||d>0))tube(enamel,[x,z,2.25],[x,z+d*.615,2.74],.034);
    }
    box(enamel,10,z,2.509,6.1,.109,.123,kit.metal);
    tube(0xb52931,[7,z+.098,2.415],[13,z+.098,2.415],.038);
    if(i%2===0)tube(0xad2639,[7,z+.077,.217],[7,z+.077,2.43],.038);
    if(i<6)box(rail,10,z-3,1.03,.089,6,.139,kit.metal);
  }
  for(const [u,v,w,h] of [[7.12,-31.88,.78,.93],[8.36,-30.53,.89,.578]]){
    box(0xaba79f,u,v,.21+h/2,.486,w,h,kit.metal);
    box(0xbab9b2,u,v,.21+h,.535,w+.047,.045,kit.metal);
    box(0x434440,u-.255,v,.21+h*.63,.027,.044,.135);
  }
  for(const t of [33.18,51.55,63.22])box(0xbe2638,6.86,-t,.431,.361,.562,.437);
  box(0x4f5351,4.97,-53.66,.74,.339,.436,1.09,kit.metal);
  box(0x999b99,4.97,-53.66,1.29,.377,.45,.052,kit.metal);
}

function bins(kit){
  // VID_161524, 09–23 s. The printed "2#" refers to the sorting hut.
  const f=kit.frame(...sortingHut,-pi/2),{box,face,tube}=f;
  const rail=0x9aaba8,tin=0xc4cac9;
  box(0x827c76,0,.03,.116,5.26,2.54,.222);
  box(0x214d43,0,-1.067,1.477,4.981,.126,2.5);
  for(const s of [-1,1]){
    box(tin,s*2.46,0,1.45,.12,2.23,2.49);
    box(rail,s*2.47,1.135,1.42,.103,.111,2.435,kit.metal);
  }
  box(0x296c57,0,.028,2.828,5.263,2.486,.148,kit.metal);
  box(0x227354,0,1.266,2.881,5.29,.115,.058,kit.metal);
  box(0xb51a3a,0,1.153,2.502,5.095,.16,.534);
  const sign=kit.texture('haiguo_sorting',1536,160,g=>{
    g.fillStyle='#ba163f';g.fillRect(0,0,1536,160);
    g.fillStyle='#fff9f5';g.font='bold 107px "Microsoft YaHei",sans-serif';
    g.fillText('福州大学城校区2#垃圾分类屋',768,87,1442);
  });
  face(sign,0,1.241,2.502,5.06,.53);
  box(0x6c7a77,1.764,1.004,1.23,1.322,.076,2.023);
  for(let i=0;i<6;i++)box(tin,1.211+i*.213,1.06,1.229,.19,.068,2.021);
  box(0x44715c,-.648,-.983,1.36,3.451,.057,1.715);
  box(0x23564a,-.71,-.741,.803,3.378,.485,1.114);
  box(0x638373,-.718,-.532,1.423,3.405,.762,.068);
  for(let i=0;i<2;i++)box(0x9cb6a2,-1.88+i*.643,-.937,1.769,.56,.036,.569);
  const blue=0x146688,green=0x1b774d;
  function bin(x,z,col,lying=false,lid=false,tilt=0){
    const depth=lying?.95:.646,h=lying?.562:.961;
    const base=lying?.04:.232;
    const y=base+h/2;
    // A dark open mouth and separate rim distinguish the tipped empty bins.
    box(col,x,z,y,.59,depth,h,kit.solid,0,tilt);
    if(lying){
      box(col,x,z+.473,y,.646,.068,.635);
      box(0x102529,x,z+.512,y,.538,.026,.518);
    }else{
      box(col,x,z-.439*Math.sin(tilt),y+.449,.639,.71,.069);
      if(!lid)box(0x18221e,x,z,y+.487,.565,.598,.012);
      for(const s of [-1,1]){
        box(col,x+s*.239,z+.332,y,.039,.037,.67);
        tube(black,[x+s*.225,z-.218,.295],[x+s*.315,z-.218,.295],.115);
      }
    }
  }
  for(const [i,col] of [green,yellow,yellow,black].entries()){
    const x=-2.096+.71*i;
    bin(x,1.561,col,false,i===0);
    if(i)for(let j=-1;j<=1;j++)f.oval([0xeae4d8,0xfef9ee,0xc72532][j+1],x+.13*j,1.573,1.171,.11,.145,.102+.03*j);
  }
  bin(1.243,1.599,black,false,true,-.32);
  for(let i=0;i<3;i++){
    box(0xb19771,2.366+.118*i,1.298,.28+i*.082,.65,.632,.07,kit.solid,-.16*i);
    box(0x9b815f,2.296+.1*i,1.081,.481+i*.067,.622,.028,.192,kit.solid,.11,.27*i);
  }
  for(const [i,col] of [green,blue,green,blue,black].entries())bin(-8.22+.72*i,.88,col,true);
  for(const [i,col] of [black,blue,black].entries())bin(-8.04+.76*i,-.15,col,false,true);
  const bush=bowenBush(kit,f);
  for(const x of [-3.64,3.55]){
    for(let i=0;i<17;i++){
      const u=x+.63*Math.sin(i*7.32),v=-.71+.88*Math.cos(i*.954),h=1.8+.69*Math.cos(i*2.7);
      tube(0x626336,[x+.138*Math.sin(i),v,.04],[u,v,h],.022,kit.solid);
      bush([0x566632,0x687839,0x40562c][i%3],u,v,h,.55,.51,.693,i*.49);
    }
  }
}

function parkedCar(kit){
  // Orange crossover next to Jingyi's east door, facing up the road.
  const {box,tube,shape}=kit.frame(...pt(-3.361,18.9),bikeAngle,.21);
  const paint=0xb76541,window=0x293837,trim=0xbebeba;
  const shell=(w,d,h,x,z,y,col,r)=>{
    const outline=new THREE.Shape();
    const a=w/2,b=h/2;
    outline.moveTo(-a+r,-b);
    outline.lineTo(a-r,-b);outline.quadraticCurveTo(a,-b,a,-b+r);
    outline.lineTo(a,b-r);outline.quadraticCurveTo(a,b,a-r,b);
    outline.lineTo(-a+r,b);outline.quadraticCurveTo(-a,b,-a,b-r);
    outline.lineTo(-a,-b+r);outline.quadraticCurveTo(-a,-b,-a+r,-b);
    const geo=new THREE.ExtrudeGeometry(outline,{depth:d-2*r,bevelThickness:r,bevelSize:r,bevelSegments:3,curveSegments:3});
    geo.center();geo.scale(w/(w+2*r),h/(h+2*r),1);
    shape(geo,col,x,z,y,1,1,1,kit.metal);
  };
  shell(1.83,4.53,.45,0,0,.421,0x2a2827,.125);
  shell(1.877,4.57,.63,0,0,.764,paint,.194);
  const glass=new THREE.BoxGeometry(1.73,.65,3.56);
  const position=glass.attributes.position;
  for(let i=0;i<position.count;i++){
    if(position.getY(i)>0){
      position.setX(i,position.getX(i)*.855);
      position.setZ(i,position.getZ(i)<0?-1.08:1.444);
    }
  }
  glass.computeVertexNormals();
  shape(glass,window,0,.31,1.272,1,1,1,kit.metal);
  shell(1.605,2.792,.154,0,.501,1.589,paint,.062);
  box(0x232525,0,-2.27,.692,1.075,.047,.334);
  box(0x154782,0,2.286,.593,.42,.037,.137);
  box(trim,0,2.27,.835,1.516,.069,.048,kit.metal);
  for(let i=0;i<4;i++)box(0x4f5051,0,-2.302,.59+i*.061,.94,.024,.015);
  for(const s of [-1,1]){
    for(const z of [-1.395,1.441]){
      tube(0x181a1e,[s*.741,z,.346],[s*.954,z,.346],.346);
      tube(0x414142,[s*.952,z,.346],[s*.966,z,.346],.221);
      for(let i=0;i<5;i++)box(0xaaa8a4,s*.972,z,.346,.015,.405,.039,kit.metal,0,pi*i/5);
    }
    for(const [a,b] of [[-1.46,-.762],[0,.029],[1.141,1.14],[2.077,1.744]])
      tube(0x1d1e1b,[s*.861,a,.996],[s*.731,b,1.594],.038);
    tube(trim,[s*.611,-.385,1.67],[s*.611,1.582,1.67],.032);
    tube(trim,[s*.87,-1.484,1.046],[s*.87,2.015,1.046],.018);
    for(const z of [-.2,.817])box(paint,s*.946,z,.937,.039,.172,.036,kit.metal);
    box(paint,s*.936,-.941,1.162,.217,.147,.106,kit.metal);
    box(white,s*.662,-2.236,.842,.372,.09,.12,kit.metal);
    box(0xa6261e,s*.644,2.225,.904,.416,.116,.139,kit.metal);
  }
}

function planting(kit,trees){
  const {tube,box}=kit.frame(193.55,-27,bikeAngle);
  const sapling=(x,z,h,r,stake=true)=>{
    const [u,v]=world(x,z);
    trees.push({base:new THREE.Vector3(u,0,v),h,crownRadius:r,stemRadius:h*.014});
    const f=kit.frame(x,z);
    if(stake)for(let k=0;k<3;k++)f.tube(0x40362f,[.84*Math.cos(k*2.094),.84*Math.sin(k*2.094),.008],[0,0,2.36],.048,kit.solid);
  };
  for(const t of [-7,-1.3,4.8,10.6,16.3,22.2,28.7,35.4,42.6,49.6])
    sapling(...pt(5.78+.09*Math.cos(t),t),5.91+.77*Math.sin(t),.956+.223*Math.sin(t));
  for(let i=0;i<15;i++)sapling(...pt(18.42+2.71*Math.sin(i*4.2),-5+5.44*i),13.46+2.89*Math.cos(i*.82),3.26,false);
  // At 01:57–01:59 the canopy stands against a tall, dense tree belt.
  // Keep understory on the far side of the shelter, away from the stalls.
  const grove=kit.frame(193.55,-27,bikeAngle);
  const bush=bowenBush(kit,grove);
  for(let j=0;j<21;j++){
    const t=16.33+j*3.37,side=17.68+.51*Math.sin(t);
    if(j%2===0)sapling(...pt(21.55,t),9.78+1.962*Math.cos(t),3.32,false);
    if(j%3!==0)sapling(...pt(side,t),5.51+Math.cos(j*1.64),2.12,false);
    for(let i=0;i<3;i++)bush([0x314a29,0x263e21,0x455738][i],side-.65+i*.76,-t+i*.707,
      .88+.56*Math.cos(i*j),1.51,1.3,1.33+.4*Math.cos(j),i+1.16*j);
  }
  // The verge has dry ochre grass, with a wider area below the cane.
  const mulch=kit.texture('haiguo_grass',384,384,g=>{
    g.fillStyle='#9c814c';g.fillRect(0,0,384,384);
    for(let i=0;i<6600;i++){
      g.fillStyle=['#b4ae756f','#85603d8c','#dac4898a','#61512b7d'][i%4];
      g.fillRect((i*83.72)%384,192+190*Math.sin(i*4.439),3+2*Math.cos(i),1.97);
    }
  });
  mulch.map.wrapS=mulch.map.wrapT=THREE.RepeatWrapping;
  mulch.map.repeat.set(2,11);
  box(0xffffff,5.738,-41.91,.059,1.615,23.79,.122,mulch);
  box(0xcfba7f,6.462,-21.494,.059,3.032,16.89,.119,mulch);
  for(let i=0;i<9;i++){
    const u=5.67+.46*Math.cos(i),v=-26.24-i*.201;
    tube(0x60412e,[u,v,.1],[u-.119,v,.728],.023,kit.solid);
    for(let j=0;j<4;j++)tube(0x79543e,[u-.073,v,.449],[u+.25*Math.cos(j*1.59),v+.169*Math.sin(j*1.59),.612+.19*Math.cos(i*j)],.009,kit.solid);
  }
  for(const [x,z,h] of [[185,-87.5,6.1],[177.5,-87.3,5.25],[163.89,-86.9,5.32],[192.6,-89.8,5.01],[87.94,-109.6,4.18],[87.1,-106.51,3.72]])
    sapling(x,z,h,h*.24);
  // Dark green site hoarding behind the road sign with cane overtopping it.
  box(0x133e2a,8,-4.5,.819,.116,35,1.66);
  for(let i=0;i<94;i++)box(0x204b34,7.933,12.95-i*.374,.817,.028,.042,1.633);
  const blades=new THREE.BufferGeometry(),xyz=[],colors=[];
  const f=kit.frame(193.55,-27,bikeAngle);
  for(let j=0;j<530;j++){
    const x=9.164+.99*Math.sin(j*17),v=12.3-j*.078,h=2.5+.51*Math.cos(j*.3)+.19*Math.sin(j);
    for(let k=0;k<5;k++){
      const a=j*3.05+k*1.258;
      const color=new THREE.Color([0x587738,0x92a34f,0x718943,0x4d652f,0x859649][k]);
      const tip=f.at(x+.69*Math.sin(a),v+.79*Math.cos(a),h+.44*Math.cos(k*1.2));
      const p=f.at(x,v,0),q=f.at(x+.188*Math.sin(a),v+.19*Math.cos(a),h*.93);
      for(const pt of [p,p.clone().addScalar(.075),q,q,q.clone().addScalar(-.052),tip]){
        xyz.push(...pt.toArray());colors.push(...color.toArray());
      }
    }
  }
  blades.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  blades.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));blades.computeVertexNormals();
  const leaves=new THREE.Mesh(blades,kit.material('haiguo_verge',{vertexColors:true,side:THREE.DoubleSide}));
  leaves.receiveShadow=true;kit.root.add(leaves);
}

function fixtures(kit,heads){
  const flags=[0,1].map(i=>{
    const map=new THREE.CanvasTexture(banner(i).canvas);map.colorSpace=THREE.SRGBColorSpace;
    return kit.material('anniversary_flag',{map});
  });
  function lamp(x,z,dir,flag=false){
    const points=[];
    streetlight(kit,kit.frame(x,z,dir),points,flag?flags:null);
    for(const p of points){
      const [u,v]=world(p.x,p.z);
      heads.push(new THREE.Vector3(u,p.y,v));
    }
  }
  for(const t of [3.71,22.55,40.59,57.92])lamp(...pt(-5.43,t),bikeAngle+pi,t<5);
  lamp(197.91,-102.95,-pi/2,true);
  lamp(101.85,-98.43,0,true);
  lamp(94.42,-114.62,pi);
  lamp(94.56,-126.4,pi);
  const direction=kit.texture('haiguo_street_name',1024,320,g=>{
    g.fillStyle='#fff';g.fillRect(0,0,1024,320);
    g.fillStyle='#108957';g.fillRect(0,0,1024,211);
    g.fillStyle='#fff';g.font='bold 147px "Microsoft YaHei", sans-serif';
    g.fillText('海 国 环 路',512,116,638);
    g.font='bold 51px "Microsoft YaHei", sans-serif';
    g.fillText('◀ 北',84,104);g.fillText('南 ▶',940,104);
    g.font='bold 37px Arial';g.fillText('N',102,172);g.fillText('S',926,172);
    g.fillStyle='#343735';g.font='bold 68px Arial';g.fillText('Haiguo Ring Road',512,268,860);
  });
  // 86 s: lettering faces the west shoulder, north arrow on the left.
  const sign=kit.frame(...pt(5.53,.49),bikeAngle+pi/2);
  sign.tube(0x909698,[0,0,0],[0,0,1.542],.045);
  sign.box(0xa9acaa,0,0,1.547,1.35,.054,.433,kit.metal);
  sign.face(direction,0,.03,1.547,1.346,.423);
  const warning=kit.texture('haiguo_fire_lane',600,430,g=>{
    g.fillStyle='#265998';g.fillRect(0,0,600,430);
    g.strokeStyle='#fff';g.lineWidth=6;g.strokeRect(10,10,580,410);
    g.fillStyle='#fff';g.font='bold 91px "Microsoft YaHei", sans-serif';
    g.fillText('消防通道',373,122,377);g.fillText('禁止停车',373,304,377);
    g.font='bold 103px Arial';g.fillText('P',100,220);
    g.strokeStyle='#e33e3d';g.lineWidth=16;g.beginPath();
    g.arc(101,210,74,0,2*pi);g.stroke();
    g.beginPath();g.moveTo(48,158);g.lineTo(155,264);g.stroke();
  });
  for(const [u,v,a] of [[106.78,-97.23,-1.03],[198.87,-106.05,-.56]]){
    const f=kit.frame(u,v,a);
    f.tube(0x5b5854,[0,0,0],[0,0,2],.036);
    f.box(0x9b9e9d,0,0,1.962,.919,.05,.658,kit.metal);
    f.face(warning,0,.028,1.962,.916,.655);
  }
  for(const [u,v] of [[88.79,-111.7],[102.62,-114.68]]){
    const f=kit.frame(u,v),red=0xbb2b21;
    f.tube(red,[0,0,0],[0,0,.87],.109);
    f.tube(red,[0,-.201,.58],[0,.201,.58],.083);
    f.tube(red,[0,0,.813],[0,0,.913],.145);
    f.tube(0x782721,[0,0,.913],[0,0,.981],.057);
    for(const s of [-1,1])f.tube(0x85483b,[0,s*.168,.58],[0,s*.202,.58],.099);
  }
}

function finish(kit){
  kit.finish();
  kit.root.position.set(ox,0,oz);
  kit.root.rotation.y=-angle;
  kit.root.updateMatrixWorld(true);
  return kit.root;
}

export function addEastBike(scene,materials,trees,heads){
  const street=parts(scene,materials,'景艺楼东口 · 海国环路及鹿鸣苑路口');
  roads(street);planting(street,trees);parkedCar(street);fixtures(street,heads);
  finish(street);
  const garage=parts(scene,materials,'海国环路非机动车棚');
  const hut=parts(scene,materials,'福州大学城校区2#垃圾分类屋');
  shelter(garage);bins(hut);
  return {shelter:finish(garage),waste:finish(hut)};
}
