import * as THREE from 'three';
import {world} from './survey-south-line.mjs';
import {serviceSide,outsideVerge} from './survey-south-fixtures.mjs';

const gold=0xe6b83b,white=0xeeeae1,edge=0x4b4744,asphalt=0x49474c;
const sides=[-1,1],pi=Math.PI;
const boundary=u=>u<0?19.875+.163*u:19.335+.15331*u;
const roadY=v=>.21-Math.max(0,Math.min(1,(v-8)/10))*.094;
const west=[[-8.2,-3],[-8.2,2.83],[-5.15,2.83],[-5.15,6.27],[-5.45,8.97],[-5.92,10.96],
  [-6.83,13.12],[-8,14.92],[-9.39,16.34],[-10.74,17.18],[-12,17.68],[-13,boundary(-13)]];
const east=[[8.2,-3],[8.2,2.83],[5.15,2.83],[5.15,5.35],[5.45,8.12],[6.18,10.53],
  [7.27,13.07],[8.6,15.55],[10.03,17.68],[11.66,19.58],[13.31,20.99],[15,boundary(15)]];

function strip(f,color,[x,z],[u,v],w,y,t=.009,mat){
  f.box(color,(x+u)/2,(z+v)/2,y,Math.hypot(x-u,z-v)+.015,w,t,mat,Math.atan2(v-z,u-x));
}
function chain(f,color,points,w,y,t,mat){
  for(let i=1;i<points.length;i++)strip(f,color,points[i-1],points[i],w,y,t,mat);
}
function floor(f,points,y,mat,color=0xffffff){
  const g=new THREE.ShapeGeometry(new THREE.Shape(points.map(([u,v])=>new THREE.Vector2(u,-v))));
  f.shape(g,color,0,0,y,1,1,1,mat,0,-pi/2);
}

function approaches(kit,f,road){
  // Only replace the cut in the old gate approach. The last strip meets
  // the outside asphalt at the original 116 mm level (survey-south-clear).
  const g=new THREE.BufferGeometry(),p=[],idx=[];
  for(const v of [-3,8,18,23.5]){
    const i=p.length/3;
    p.push(-13,roadY(v),v,15,roadY(v),v);
    if(i)idx.push(i-2,i,i-1,i-1,i,i+1);
  }
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();
  f.shape(g,asphalt,0,0,0,1,1,1,road);

  const paving=kit.texture('portal_pavers',768,768,c=>{
    c.fillStyle='#665e55';c.fillRect(0,0,768,768);
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
      const shade=181+Math.round(7*Math.sin(23*i+11*j))-(i===2&&j===6?16:0);
      c.fillStyle='rgb('+[shade+5,shade,shade-9]+')';
      c.fillRect(i*96+1,j*96+1,94.7,94.7);
      c.fillStyle='#ffffff50';c.fillRect(i*96+1,j*96+1,94,1);
    }
  },{roughness:.61});
  paving.map.wrapS=paving.map.wrapT=THREE.RepeatWrapping;
  paving.map.repeat.set(1/6.4,1/4.8);
  for(const s of sides){
    const curve=s<0?west:east;
    const limit=s<0?-45:49;
    const plaza=[...curve,[limit,boundary(limit)],[limit,s<0?-.43:4.25],
      ...(s<0?[[-14.65,-.43]]:[[38.65,4.25],[30.65,4.25],[30.65,2.15],[22.65,2.15],[22.65,0],[14.65,0]]),
      [14.65*s,-3]];
    floor(f,plaza,.29,paving);
    chain(f,0xaca095,plaza,.073,.131,.32);
    chain(f,edge,curve.slice(3),.19,.147,.3);
    chain(f,0xb68729,curve.slice(0,4),.14,.149,.3);
    const inner=curve.slice(3).map(([u,v],i)=>[u+s*1.72,v-.193*i]);
    inner.unshift([s*6.87,2.93]);
    inner.push([limit,boundary(limit)-1.61]);
    chain(f,edge,inner,.132,.297,.011);
    const border=curve.slice(3).map(([u,v],i)=>[u-.21*s,v+.024*i]);
    for(let i=1;i<border.length;i++){
      const [a,b]=border[i-1],[x,z]=border[i];
      const h=roadY(b),k=roadY(z),len=Math.hypot(x-a,z-b);
      f.box(white,(x+a)/2,(z+b)/2,(h+k)/2+.01,len+.02,.092,.009,kit.solid,Math.atan2(z-b,x-a),0,Math.atan2(k-h,len));
    }
  }

  // The yellow frame sits between the speed cushions and the start of
  // the curved apron in 155844 / 161008.
  const stencil=kit.texture('portal_fire_mark',1024,560,c=>{
    c.fillStyle=c.strokeStyle='#e3b43e';c.lineWidth=12;
    c.strokeRect(6,6,1012,548);c.strokeRect(69,69,886,422);
    for(const s of sides){
      for(let x=12;x<=939;x+=101){
        const y=s>0?7:553;
        c.beginPath();c.moveTo(x,y);c.lineTo(x+59,y+s*59);c.stroke();
      }
      for(let y=76;y<486;y+=82){
        const x=s>0?7:1017;
        c.beginPath();c.moveTo(x,y);c.lineTo(x+s*59,y+56);c.stroke();
      }
    }
    c.font='bold 106px "Microsoft YaHei",sans-serif';
    ['消防通道','禁止占用'].forEach((l,i)=>[...l].forEach((k,j)=>c.fillText(k,213+199*j,199+164*i)));
  },{alphaTest:.45});
  f.face(stencil,0,5.639,.224,7.48,4.08,0,-pi/2);
}

function street(kit,road,trees){
  // Follow the oblique outside road, not the axis of the gate. The crossing
  // is by the name wall on the west; the hatch is opposite the driveway.
  const f=kit.frame(0,28.455,Math.atan(.1578));
  f.box(asphalt,-4.33,0,.121,33.14,16.34,.026,road);
  for(let i=-9;i<=9;i++)f.box(white,-18.434,i*.851,.147,4.83,.411,.012);
  for(const s of sides)f.box(gold,-18.434+2.56*s,0,.147,.257,16.28,.012);
  f.box(white,-22.15,4.25,.139,.248,7.87,.014);
  for(const s of sides)f.box(gold,-12.09,.173*s,.147,6.24,.096,.01);

  const l=-8.45,r=12.04,w=8.00;
  for(const s of sides){
    f.box(gold,(l+r)/2,s*w,.142,r-l,.135,.009);
    f.box(gold,s===1?r:l,0,.142,.135,w*2,.009);
    for(let j=-2;j<=9;j++){
      const x=l+j*3.43;
      const a=Math.max(-w,l-x),b=Math.min(w,r-x);
      if(b>a)strip(f,gold,[x+a,s*a],[x+b,s*b],.105,.147,.007);
    }
  }
  // Low separator visible west of the crossing in 160910.
  for(let j=0;j<9;j++){
    const x=-22.29-2.51*j;
    f.box(0x693b2d,x+1.25,0,.207,.37,.49,.168);
    f.box(white,x+1.25,0,.723,.068,.073,.96,kit.metal);
    for(const y of [.45,1.11])f.box(white,x,0,y,2.49,.036,.053,kit.metal);
    for(let i=0;i<12;i++)f.box(j===0&&i%2?gold:white,x-1.133+i*.206,0,.775,.03,.029,.625,kit.metal);
  }
  const arrow=kit.texture('portal_arrow',384,160,c=>{
    c.fillStyle='#eeeae1';
    c.fill(new Path2D('M5 49 H225 V10 L379 80 L225 150 V111 H5 Z'));
  },{alphaTest:.35});
  f.face(arrow,-25.45,2.18,.145,3.92,1.19,0,-pi/2);
  const cycle=kit.texture('portal_cycle',384,232,c=>{
    c.lineWidth=14;c.lineJoin=c.lineCap='round';c.strokeStyle='#efeadd';
    for(const x of [71,313]){c.beginPath();c.arc(x,161,59,0,pi*2);c.stroke()}
    c.stroke(new Path2D('M71 161 L130 69 H268 L190 161 H71 M190 161 L103 26 H78 H146 M313 161 L252 14 H299 L310 34'));
  },{alphaTest:.35});
  outsideVerge(kit,f,trees,world);
  f.face(cycle,-12.211,7.082,.153,1.647,1.102,0,-pi/2);
}

function forecourt(kit,f){
  const {box,oval,tube,shape}=f,stone=kit.material('qs_stone',{roughness:.52});
  // The outer line of granite balls follows the dark curb, not the seam.
  const base=new THREE.CylinderGeometry(1,1,1,18);
  const balls=[[6.49,9.62],[7.22,11.53],[8.14,13.49],[9.15,15.36],[10.45,17.29],
    [11.83,18.89],[13.33,20.28],[-6.12,9.02],[-9.78,15.85],[-11.62,16.94],
    [-13.34,17.19],[-15.24,16.86],[-37.17,13.1],[-39.17,12.79],[-41.17,12.46],[-43.17,12.15]];
  for(const [i,[u,v]] of balls.entries()){
    const col=i%2?0x908a81:0x80655d;
    shape(base,col,u,v,.343,.289,.289,.104,stone);
    shape(base,col,u,v,.418,.248,.248,.052,stone);
    oval(col,u,v,.659,.255,.255,.246);
  }
  // White foot barriers stop short of the crossing.
  const fence=(u,v,angle,n)=>{
    const r=kit.frame(u,v,angle);
    for(let i=0;i<n;i++){
      r.box(white,i*2.4,0,.524,2.392,.044,.044,kit.metal);
      r.box(white,i*2.4,0,.363,2.392,.039,.026,kit.metal);
      for(let j=0;j<8;j++)r.box(white,i*2.4-1.054+.3*j,0,.447,.026,.028,.165,kit.metal);
      for(const s of sides){
        r.box(white,i*2.4+s*1.177,0,.441,.041,.041,.299,kit.metal);
        r.box(white,i*2.4+s*1.177,0,.315,.068,.314,.038,kit.metal);
      }
    }
  };
  fence(-37.36,4.99,1.587,3);
  fence(-26.34,14.996,.162,3);
  fence(32,23.58,.152,7);
  for(const [u,v] of [[-24.3,13.42],[42.04,21.67]]){
    tube(white,[u,v,.29],[u,v,5.426],.062);
    tube(white,[u,v,5.426],[u,v+.056,5.775],.051);
    tube(white,[u,v+.056,5.775],[u,v+.244,5.951],.047);
    tube(white,[u,v+.244,5.951],[u,v+.92,6.213],.047);
    box(0x535654,u,v+1.21,6.326,.235,.703,.105,kit.metal,0,-.286);
    box(0xf2edd7,u,v+1.214,6.278,.184,.62,.034,kit.lamp,0,-.286);
  }
}

function shrubIsland(kit,f){
  // The single open-branched tree, low clipped shrubs and two dark rocks
  // stand on a small island in the drive, clear of both the gate and road.
  const rim=[[.36,12.08],[1.05,11.7],[2.14,11.98],[3.59,12.86],[5.42,14.86],
    [6.25,16.25],[6.24,16.81],[5.48,17.18],[1.52,16.84],[.35,16.44],[-.36,15.65],[-.55,14.6],[-.21,12.86]];
  floor(f,rim,.287,kit.material('qs_turf_portal'),0x909153);
  chain(f,0x99938a,[...rim,rim[0]],.129,.198,.196);
  const stone=new THREE.DodecahedronGeometry(1,1);
  f.shape(stone,0x62514a,2.624,15.434,.658,.805,.618,.815,kit.solid,.77,.23,-.44);
  f.shape(stone,0x766559,3.682,15.756,.322,.297,.246,.196,kit.solid,.18);
  for(const [x,z,r] of [[.669,14.19,.988],[1.24,15.741,.838],[3.799,14.336,.917],[4.988,15.94,.856]]){
    f.oval(0x42621f,x,z,.568,r,r*.93,r*.734);
    for(let i=0;i<11;i++){
      const a=i*2.398,t=i/11,d=Math.sqrt(1-t*t)*r*.71;
      f.oval(i%2?0x587528:0x63802c,x+d*Math.sin(a),z+d*Math.cos(a),.699+r*t*.454,r*.297,r*.275,r*.247);
    }
  }
  const bark=0x4c3f34;
  f.tube(bark,[2.023,13.588,.282],[2.01,13.578,1.28],.128,kit.solid);
  for(let i=0;i<9;i++){
    const a=i*2.4,t=i/9,reach=1.914-t;
    const branch=(d,h,b=a)=>[2.01+d*Math.sin(b),13.578+d*Math.cos(b),h];
    const crotch=branch(.498,1.53+t*.858),tip=branch(reach,2.18+t*1.503);
    f.tube(bark,branch(0,.812+t*.467),crotch,.061,kit.solid);
    f.tube(bark,crotch,tip,.036,kit.solid);
    for(const s of sides){
      const bud=branch(reach+.398,tip[2]+.543,a+s*.195);
      f.tube(bark,tip,bud,.022,kit.solid);
      f.tube(bark,bud,branch(reach+.684,tip[2]+.648,a+s*.338),.012,kit.solid);
      f.tube(bark,bud,branch(reach+.456,tip[2]+.788,a+s*.132),.012,kit.solid);
    }
  }
}

function courtyardTrees(kit,f,trees){
  // 161001: square dark stone wells and spreading, low-forked crowns.
  // The trunks and inner crowns join the campus batch. The golden outer
  // branchlets form a separate, shared, alpha-cut sheet.
  let seed=161001;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const spray=kit.texture('portal_leaf_tips',256,256,c=>{
    for(let i=0;i<25;i++){
      const x=32+rnd()*190,y=55+rnd()*114;
      c.strokeStyle='#5f6432';c.lineWidth=2;
      c.beginPath();c.moveTo(128,17);c.quadraticCurveTo(x,32,x,y+31);c.stroke();
      for(let k=0;k<56;k++){
        const a=rnd()-.5;
        c.beginPath();c.ellipse(x+34*a,y+rnd()*68-22,2.4,5+7*rnd(),-a*1.61,0,pi*2);
        c.fillStyle=['#afb336','#c2bc38','#94a024','#8c9324','#667522'][k%5];c.fill();
      }
    }
  },{side:THREE.DoubleSide,alphaTest:.38});
  const wells=[[-40.33,4.03],[-40.15,7.41],[30.39,8.331],[33.97,8.294],[30.46,11.64],
    [34.01,11.73],[30.54,15.12],[34.13,15.1],[37.72,15.092]];
  for(const [u,v] of wells){
    const [x,z]=world(u,v),h=3.84+rnd()*.493;
    trees.push({base:new THREE.Vector3(x,.31,z),h,crownRadius:1.199,stemRadius:.085});
    f.box(0x464520,u,v,.318,1.26,1.26,.054);
    for(const s of sides){
      f.box(edge,u+s*.663,v,.372,.108,1.43,.16);
      f.box(edge,u,v+s*.663,.372,1.222,.108,.16);
    }
    for(let i=0;i<5;i++){
      const a=i*2.4,dx=Math.sin(a),dz=Math.cos(a);
      const fork=[u+.571*dx,v+.571*dz,1.094+i*.063];
      f.tube(0x493e2e,[u,v,.473],fork,.055,kit.solid);
      f.tube(0x493e2e,fork,[u+.753*dx,v+.753*dz,2.231],.037,kit.solid);
    }
    for(let i=0;i<28;i++){
      const a=i*2.4,t=(i+rnd())/28,r=.36+1.104*Math.sqrt(1-t*t);
      f.face(spray,u+r*Math.sin(a),v+r*Math.cos(a),h*(.509+.501*t),1.195,1.26,-a,rnd()*.54-.27);
    }
  }
}

export function addSouthPlaza(kit,trees){
  const f=kit.frame(0,0);
  approaches(kit,f,kit.material('qs_asphalt_portal',{roughness:.86}));
  street(kit,kit.material('qs_asphalt_crossing',{roughness:.86}),trees);
  serviceSide(kit,f);
  forecourt(kit,f);
  shrubIsland(kit,f);
  courtyardTrees(kit,f,trees);
}
