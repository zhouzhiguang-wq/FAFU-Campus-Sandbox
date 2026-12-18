import * as THREE from 'three';
import {parts} from './survey-parts.mjs';

// The survey shows a larger central opening and two smaller ones. Work along
// the axis through the existing granite parapets. The centre line is in metres.
const cx=131.633,cz=.653,angle=.13105,cos=Math.cos(angle),sin=Math.sin(angle);
const half=28.565;
const rise=u=>1.73*Math.pow(Math.max(0,1-(u/half)**2),2);
const deck=u=>.27+.96*Math.cos(Math.PI*.5*u/half)**2+rise(u);
const adjusted=new WeakSet();

// The legacy crescent's foliage was exported on the vehicle turn, separated
// from the stone edging. Only remove these two compact batches. The trunks
// share a mesh with the whole north bank and must be repositioned by vertex.
export function alignWaterfront(root){
  const point=new THREE.Vector3();
  root.updateWorldMatrix(true,true);
  root.traverse(mesh=>{
    if(!mesh.isMesh||mesh.isInstancedMesh||!['trunk','leaf_plum','leaf_boxwood'].includes(mesh.material?.name))return;
    const g=mesh.geometry;
    if(!g.boundingBox)g.computeBoundingBox();
    const {min,max}=g.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
    if(mesh.material.name!=='trunk'){
      if(min.x>58&&max.x<67&&min.z>-31.3&&max.z< -20&&max.y<2.8)mesh.visible=false;
      return;
    }
    if(min.x>64.1 || min.x<63.3 || max.x<222 || max.z< -24 || max.z> -23 || adjusted.has(g))return;
    const pos=g.attributes.position,inv=mesh.matrixWorld.clone().invert();
    for(let i=0;i<pos.count;i++){
      point.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
      if(point.x<63.36||point.x>64.13||point.z< -31||point.z> -23)continue;
      point.y-=3.5;
      point.applyMatrix4(inv);pos.setXYZ(i,point.x,point.y,point.z);
    }
    pos.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();adjusted.add(g);
  });
}

// Keep the existing gold lettering, balusters, standards and paving together
// when lifting the crown. Leave both approaches exactly at the street grade.
export function archQingyun(root){
  root.updateWorldMatrix(true,true);
  root.traverse(mesh=>{
    if(!mesh.isMesh||adjusted.has(mesh.geometry))return;
    const geom=mesh.geometry,pos=geom.attributes.position;
    const point=new THREE.Vector3(),inverse=mesh.matrixWorld.clone().invert();
    // Leaf dressing adds oversized green sprays to the clipped red median.
    // Retain the exported colour and the short leaves placed on the bed.
    if(['leaf_plum','leaf_privet'].includes(mesh.material?.name)){
      const isPlum=mesh.material.name==='leaf_plum';
      mesh.material=mesh.material.clone();
      mesh.material.name=isPlum?'qingyun_clipped_plum':'qingyun_clipped_privet';
      if(isPlum)mesh.material.color.setHex(0x462b32);
    }
    const pier=mesh.material?.name==='bridge_stone';
    for(let i=0;i<pos.count;i++){
      point.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
      const u=(point.x-cx)*cos+(point.z-cz)*sin;
      if(Math.abs(u)>=half)continue;
      let delta=0;
      if(pier && u>-9) {
        // Old intermediate cylindrical supports are inside the new stone piers.
        delta=(u<0?-9.22:17.19)-(u<0?-3.72:13.65);
        point.x+=delta*cos;point.z+=delta*sin;
      }
      if(!pier||point.y>-.9)point.y+=rise(u+delta);
      point.applyMatrix4(inverse);
      pos.setXYZ(i,point.x,point.y,point.z);
    }
    pos.needsUpdate=true;
    geom.computeBoundingBox();geom.computeBoundingSphere();adjusted.add(geom);
  });
}

export function addQingyun(scene,materials){
  const kit=parts(scene,materials,'青云桥 · 敞肩石拱与两岸植被');
  const f=kit.frame(cx,cz,angle);
  // Westbound arrow visible in 1051. Split the paint at the last changes
  // of grade so it stays on the bridge deck and the level approach.
  const paint=kit.material('qingyun_paint',{roughness:.87,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const mark=[];
  const band=(a,h1,w1,b,h2,w2,z=-3.71)=>{
    for(const [u,y,w] of [[a,h1,-w1],[a,h1,w1],[b,h2,-w2],[b,h2,-w2],[a,h1,w1],[b,h2,w2]]){
      mark.push(u,y+.008,z+w);
    }
  };
  band(27.42,.301,.013,28.56,.27,.372);
  band(28.56,.27,.372,28.73,.258,.425);
  band(28.73,.258,.107,31.87,.258,.107);
  // Looking out from the library, there are two opposing arrows on
  // the first slope. Use its actual grade breaks so the paint lies flat.
  const grade=[-28.56,-26.08,-23.60,-21.11];
  function paintedRun(z,a,b,w0,w1){
    const width=x=>w0+(w1-w0)*(x-a)/(b-a);
    for(let i=1;i<grade.length;i++){
      const lo=grade[i-1],hi=grade[i];
      const h=x=>THREE.MathUtils.lerp(deck(lo),deck(hi),(x-lo)/(hi-lo))+.006;
      const l=Math.max(lo,a),r=Math.min(hi,b);
      if(r>l)band(l,h(l),width(l),r,h(r),width(r),z);
    }
  }
  paintedRun(-3.71,-27.91,-26.62,.015,.443);
  paintedRun(-3.71,-26.62,-23.78,.108,.108);
  paintedRun(3.71,-27.91,-25.07,.108,.108);
  paintedRun(3.71,-25.07,-23.78,.443,.015);
  const stroke=new THREE.BufferGeometry();
  stroke.setAttribute('position',new THREE.Float32BufferAttribute(mark,3));
  stroke.computeVertexNormals();
  f.shape(stroke,0xeae5d6,0,0,0,1,1,1,paint);
  // Both bridge-end photographs look across the top of the same clipped
  // hedge. Follow the exported bed's sloped top without widening its base.
  const blade=new THREE.BufferGeometry();
  blade.setAttribute('position',new THREE.Float32BufferAttribute([
    -.5,0,0, -.12,.08,-.26, 0,.17,0, .5,.21,0, -.09,.08,.26
  ],3));
  blade.setIndex([0,2,1,1,2,3,3,2,4,4,2,0]);
  blade.computeVertexNormals();
  const foliage=kit.material('qingyun_leaf',{side:THREE.DoubleSide,roughness:.67});
  const grades=[[18.63,2.12],[21.11,1.799],[23.6,1.534],[26.08,1.356]];
  let state=1051;
  const next=()=> (state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296;
  const tones=[0x714437,0x48392b,0x58462f,0x7f5035,0x756240,0x516033];
  for(let i=0;i<148;i++){
    const u=19.67+i*.043;
    const k=grades.findIndex(([x])=>x>=u);
    const [x,y]=grades[k-1],[xx,yy]=grades[k];
    const h=THREE.MathUtils.lerp(y,yy,(u-x)/(xx-x));
    for(let j=0;j<54;j++){
      const z=(j-26.5)*.043+.022*next();
      const size=.073+.053*next();
      f.shape(blade,tones[Math.floor(next()*tones.length)],u+.029*next(),z,h+.003+.041*next(),
        size,size,size,foliage,6.283*next(),next()-.5,next()-.5);
    }
  }
  // IMG 162109, looking down the south footway. A short cross-bed
  // sits on the level apron, with a clear break before the sloping median.
  const stop=-30.174;
  f.box(0x8d8882,stop,0,.344,1.83,3.37,.175);
  for(let i=0;i<5;i++)for(const s of [-1,1]){
    f.box(i%2?0xadaba1:0xaaa59f,stop+.898*s,(i-2)*.668,.345,.066,.661,.189);
    f.box(i%2?0xaaa59f:0x98958e,stop+(i-2)*.356,1.665*s,.345,.349,.062,.187);
  }
  f.box(0x534d4d,stop,0,.448,1.89,3.423,.055);
  f.box(0x442933,stop,0,.687,1.694,3.181,.437);
  const plum=[0x502934,0x38232c,0x533437,0x45252d,0x6b3737,0x473636];
  for(let i=0;i<15;i++)for(let j=0;j<28;j++){
    const u=stop+(i-7)*.113,z=(j-13.5)*.115;
    f.oval(plum[Math.floor(next()*6)],u,z,.809+.034*next(),.154,.155,.092);
    for(let k=0;k<4;k++){
      const t=.085+.06*next();
      f.shape(blade,plum[Math.floor(next()*6)],u+.096*next()-.048,z+.099*next()-.05,
        .901+.023*next(),t,t,t,foliage,next()*6.28,next()-.5,next()-.5);
    }
    if(i===0||i===14)for(let k=0;k<4;k++)
      f.oval(plum[(j+k)%6],u+.088*Math.sign(i-7),z,.538+k*.078,.055,.107,.085);
  }
  // West end, in the foreground of the 16:21 photo. Follow the
  // piecewise linear slopes of the planter rather than a flat box.
  for(let i=0;i<94;i++){
    const u=-26.055+.112*i,step=half*2/23;
    const start=Math.floor((u+half)/step)*step-half;
    const y=THREE.MathUtils.lerp(deck(start),deck(start+step),(u-start)/step);
    for(let j=0;j<21;j++){
      const z=(j-10)*.113;
      const size=.123+.06*next();
      f.shape(blade,plum[Math.floor(next()*6)],u,z,y+1.019+.018*next(),size,size,size,foliage,6.28*next(),next()-.5,next()-.5);
    }
    for(const s of [-1,1])for(let j=0;j<5;j++){
      f.shape(blade,plum[Math.floor(next()*6)],u,1.157*s,y+.531+.112*j,.173,.155,.178,foliage,next()*3,1.42*s,.14);
    }
  }
  const xyz=[],colors=[];
  function quad(a,b,c,d,hex){
    const color=new THREE.Color(hex);
    for(const pt of [a,b,c,a,c,d]){
      xyz.push(...pt);colors.push(color.r,color.g,color.b);
    }
  }
  // 103016 and 103038, looking north from Zijin: shallow segmental arch,
  // a raised opening on each haunch and a taller one at each springing.
  const spans=[[-6.94,.79,1.32,-.12],[-5.12,.54,1.18,.458],
    [4.30,8.38,1.89,-.22],[13.67,.53,.958,.349],[15.42,.74,.862,-.14]];
  function section(a,b,ha,hb){
    const crownA=deck(a)-.083,crownB=deck(b)-.083;
    for(const side of [-1,1]){
      const z=side*9.014;
      quad([a,ha,z],[b,hb,z],[b,crownB,z],[a,crownA,z],0xb9b5a9);
      const front=side*9.126;
      quad([a,crownA-.078,front],[b,crownB-.078,front],[b,crownB+.166,front],[a,crownA+.166,front],0xdad6c6);
      for(const h of [-.078,.166])
        quad([a,crownA+h,front],[b,crownB+h,front],[b,crownB+h,side*8.92],[a,crownA+h,side*8.92],0xa5a190);
    }
    quad([a,ha,-9.014],[b,hb,-9.014],[b,hb,9.014],[a,ha,9.014],0x676864);
  }
  function wall(a,b){
    const n=Math.ceil((b-a)*2);
    for(let i=0;i<n;i++)section(a+(b-a)*i/n,a+(b-a)*(i+1)/n,-1.47,-1.47);
  }
  let last=-half;
  for(const [m,r,h,sill] of spans){
    wall(last,m-r);
    const broad=r>3;
    const radius=(r*r+(h-sill)**2)/(2*(h-sill));
    const point=(i,t,z)=>{
      if(broad){
        const a=(2*i/31-1)*Math.asin(r/radius);
        return [m+(radius+t)*Math.sin(a),h-radius+(radius+t)*Math.cos(a),z];
      }
      const phi=i*Math.PI/31;
      return [m-(r+t)*Math.cos(phi),sill+(h-sill+t)*Math.sin(phi),z];
    };
    if(sill>0)f.box(0xa7a398,m,0,(sill-1.47)/2,2*r,18.024,1.47+sill);
    for(let j=0;j<31;j++){
      const [a,ya]=point(j,0,0),[b,yb]=point(j+1,0,0);
      section(a,b,ya,yb);
      for(const s of [-1,1]){
        const z=9.043*s;
        const width=broad?(j===15?.304:.217):.109;
        quad(point(j+.017,0,z),point(j+.983,0,z),point(j+.983,width,z),point(j+.017,width,z),
          [0xe0dccb,0xd4cdbf,0xccc9bf,0xdcd9cf][j%4]);
      }
    }
    last=m+r;
  }
  wall(last,half);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  const stone=kit.material('qingyun_arch_granite',{roughness:.87,vertexColors:true,side:THREE.DoubleSide});
  const arches=new THREE.Mesh(geo,stone);arches.castShadow=arches.receiveShadow=true;
  arches.position.set(cx,0,cz);
  arches.rotation.y=-angle;
  kit.root.add(arches);

  // Riprap follows the bank visible on the left in the south elevation.
  let seed=110310;
  const rnd=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const pebble=new THREE.DodecahedronGeometry(.5,0);
  const granite=kit.material('qingyun_rock',{roughness:.95});
  const bank=[[95,17.55],[104.8,16.64],[114,15.56],[120.23,13.91],[123.4,13.31],[123.72,10.65]];
  const world=kit.frame(0,0);
  for(let i=1;i<bank.length;i++){
    const [x,z]=bank[i-1],dx=bank[i][0]-x,dz=bank[i][1]-z;
    const n=Math.ceil(Math.hypot(dx,dz)*3.1);
    for(let j=0;j<n;j++){
      const t=j/n, w=.38+rnd()*.64;
      const col=[0xb6a392,0x8f8177,0xb5aea1,0x73675c,0xa59a8c][Math.floor(rnd()*5)];
      world.shape(pebble,col,x+t*dx+.53*rnd(),z+t*dz+.76*rnd(),.089,w,w*.84,w*.67,granite,6*rnd(),rnd(),rnd());
    }
  }
  // Local u runs towards the lawn. Negative v follows the north bank.
  const island=kit.frame(93.418,-4.398,angle);
  const stoneGeo=new THREE.DodecahedronGeometry(.5,1);
  const crown=new THREE.IcosahedronGeometry(.5,1);
  const leaf=kit.material('waterfront_leaf');
  // The crescent is a public stair, not a planted divider. Keep the
  // open upper tread clear up to the short bed at the bridge abutment.
  for(let j=0;j<=53;j++){
    const a=.49+1.848*j/53,variation=rnd();
    if(a>1.15)continue;
    island.shape(crown,j%3?0x304b25:0x42602b,2.55+10.36*Math.cos(a),-1.85-9.93*Math.sin(a),
      .74,1.08,.99,.62+variation*.13,leaf,a);
  }
  for(const a of [.65,.86,1.08]){
    const x=2.55+10.09*Math.cos(a),z=-1.85-9.66*Math.sin(a);
    island.tube(0x634836,[x,z,.36],[x,z,1.52],.069,kit.solid);
    shrub(x,z,1.11,.92,.91);
  }
  function shrub(x,z,w,h,base=.085){
    for(let k=0;k<8;k++){
      const t=k*2.4;
      island.shape(crown,[0x294e2e,0x2b542b,0x3f632f,0x435f2b][k%4],
        x+Math.sin(t)*w*.27,z+Math.cos(t)*w*.21,base+h*(.34+.038*k),
        w*(.68+.32*rnd()),w*(.61+.28*rnd()),h*(.79+.28*rnd()),leaf,t,.2*rnd(),.29*rnd());
    }
  }
  function rock(x,z,w){
    island.shape(stoneGeo,[0x7d746b,0x635e55,0x736e64,0x908277][Math.floor(rnd()*4)],
      x,z,.012+.09*rnd(),w,w*(.56+.38*rnd()),w*(.33+.24*rnd()),granite,6*rnd(),rnd()*.24,rnd()*.15);
  }
  // Gaps between rocks leave water exposed. Avoid the boardwalk and the
  // life ring at u=42.12, both already present in the base geometry.
  for(let j=0;j<47;j++){
    const x=-4+j*1.38;
    if(Math.abs(x-42.12)>2.04)shrub(x,-(46.25-.046*x+.5*rnd()),2.12+rnd(),1.2+1.28*rnd());
  }
  for(let i=0;i<35;i++){
    const x=1+i*1.1;
    if(x<17.6||x>30.82){
      const edge=43.58+(x<20.56?-.108:.058)*(x-20.56);
      rock(x,edge-.36+.51*rnd(),.58+rnd()*1.12);
      if(i%2===0)shrub(x,edge+.78,1.65+rnd(),.42+.31*rnd());
    }
  }
  // Follow the edge of the turn without extending across its junction.
  const rail=[[63.61,-22.65],[63.78,-25.39],[63.75,-28.12],[63.46,-30.52],[62.93,-32.85]];
  const dark=0x24242a;
  for(const [i,[x,z]] of rail.entries()){
    world.box(0xaba8a1,x,z-.01,.64,.418,.413,1.19,granite);
    world.box(0x888984,x,z,1.245,.469,.459,.103);
    world.box(dark,x,z,1.47,.374,.37,.352,kit.metal);
    world.box(0xe5eceb,x,z,1.47,.38,.379,.244,kit.lamp);
    world.box(dark,x,z,1.672,.421,.423,.055,kit.metal);
    for(const s of [-1,1]){
      world.box(dark,x+s*.179,z,1.47,.033,.394,.24);
      world.box(dark,x,z+s*.179,1.47,.395,.033,.24);
      for(const j of [-1,1]){
        world.box(dark,x+s*.073,z+j*.191,1.47,.018,.021,.144);
        world.box(dark,x,z+j*.191,1.47+s*.066,.16,.021,.017);
      }
    }
    if(!i)continue;
    const [px,pz]=rail[i-1],dx=px-x,dz=pz-z;
    const len=Math.hypot(dx,dz),yaw=Math.atan2(dz,dx);
    world.box(0x777469,x+dx*.5,z+dz*.5,-.12,len+.04,.478,.648,kit.solid,yaw);
    world.box(0x684334,x+dx*.5,z+dz*.5,1.118,len,.112,.115,kit.solid,yaw);
    for(let j=0;j<5;j++)world.tube(0xb2b6b6,[x,z,.382+.146*j],[px,pz,.382+.146*j],.019);
    for(const t of [.34,.66])world.tube(0xb9bec4,[x+dx*t,z+dz*t,.216],[x+dx*t-.102,z+dz*t,1.108],.037);
    for(let k=0;k<8;k++){
      const w=.34+rnd()*.89;
      world.shape(stoneGeo,k%3?0x746c63:0x5f5b53,x+dx*k/8+.22+1.12*rnd(),z+dz*k/8,.018,
        w,w*.84,w*(.31+.27*rnd()),granite,6*rnd(),.14*rnd(),.17*rnd());
    }
  }
  kit.finish();
}
