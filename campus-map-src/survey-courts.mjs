// Ground-level references 104256–104919. Dimensions and planting are estimates
// against campus-layout's building axes, not survey-grade positions.
import * as THREE from 'three';
import plan from './campus-layout.json';
import {groundPoint} from './campus-landscape.mjs';
import {hemingRoadFrame} from './survey-heming-road.mjs';

export function addCourts(scene,materials,trees,heads) {
  const group=new THREE.Group();
  group.name='梧桐楼与鹤鸣苑 · 十二月补景';
  scene.add(group);
  const V=THREE.Vector3, up=new V(0,1,0), q=new THREE.Quaternion();
  const batches=new Map();
  const box=new THREE.BoxGeometry(), rod=new THREE.CylinderGeometry(1,1,1,9);
  const leaf=new THREE.IcosahedronGeometry(1,1), sheet=new THREE.PlaneGeometry();
  function paint(name,color,extra={}) {
    const m=new THREE.MeshStandardMaterial({color,roughness:.79,...extra});
    m.name=name;
    materials.add(m);
    return m;
  }
  const solid=paint('courts_base',0xffffff), shrub=paint('courts_leaf',0xffffff);
  const metal=paint('courts_trim',0xffffff,{metalness:.32,roughness:.45});
  const clear=paint('greenhouse_clear',0xffffff,{
    side:THREE.DoubleSide,opacity:.31,transparent:true,depthWrite:false,roughness:.15,metalness:.1
  });
  const bulbs=paint('night_lamp',0xe5f1f6);
  const asphalt=0xeaba47, ink=0x343636, slab=0xbfb7af, white=0xe4e2d9, silver=0xb9c3c5;
  function instance(geo,mat,color,p,dims,rot) {
    if(!batches.has(mat)) batches.set(mat,new Map());
    const batch=batches.get(mat);
    if(!batch.has(geo))batch.set(geo,[]);
    batch.get(geo).push([new THREE.Matrix4().compose(p,rot,new V(...dims)),new THREE.Color(color)]);
  }
  function frame(start,end) {
    const a=groundPoint(start),u=groundPoint(end).sub(a),len=u.length();
    u.normalize();
    const v=new V(-u.z,0,u.x), yaw=-Math.atan2(u.z,u.x);
    const at=(x,z,h=0)=>a.clone().addScaledVector(u,x).addScaledVector(v,z).setY(h);
    const rect=(color,x,z,h,w,d,y,mat=solid,angle=0,geo=box)=>
      instance(geo,mat,color,at(x,z,h),[w,y,d],q.setFromAxisAngle(up,yaw+angle));
    function beam(color,from,to,r,mat=metal) {
      const p=at(...from),b=at(...to),diff=b.clone().sub(p);
      instance(rod,mat,color,p.lerp(b,.5),[r,diff.length(),r],q.setFromUnitVectors(up,diff.normalize()));
    }
    function line(color,x,z,x2,z2,w=.102,h=.132) {
      rect(color,(x+x2)/2,(z+z2)/2,h,Math.hypot(x2-x,z2-z),w,.005,solid,Math.atan2(z-z2,x2-x));
    }
    function bush(x,z,r,i=0,base=0) {
      rect([0x5f8038,0x365827,0x48692c,0x6c853b][i%4],x,z,base+r*.58,r,.8*r,.88*r,shrub,i,leaf);
    }
    function sapling(x,z,h) {
      trees.push({base:at(x,z),h});
      for(const t of [0,2.094,4.189])beam(0x533e30,[x+.95*Math.cos(t),z+.95*Math.sin(t),0],[x,z,h*.38],.043,solid);
      for(const y of [.22,.36,.50,.64,.78,.92,1.06])beam(0x716661,[x,z,y],[x,z,y+.067],h*.026,solid);
    }
    function lamp(x,z,side) {
      beam(0xe0e2e3,[x,z,0],[x,z,5.25],.069);
      beam(0xf4f4ef,[x,z,0],[x,z,.36],.098);
      const arc=t=>[x,z+side*1.28*(1-Math.cos(t)),5.25+1.31*Math.sin(t)];
      for(let i=0;i<7;i++)beam(0xedeff2,arc(i*.19),arc((i+1)*.19),.055);
      rect(ink,x,z+side*1.36,6.56,.28,.76,.10,metal);
      rect(0xffffff,x,z+side*1.36,6.502,.23,.66,.031,bulbs);
      heads.push(at(x,z+side*1.36,6.5));
    }
    return {at,rect,beam,line,bush,sapling,lamp,len,yaw};
  }
  const building=id=>frame(...plan.buildings.find(b=>b.id===id).outline.slice(0,2));
  const hall=building('P05');
  function panel(draw,W,H) {
    const c=document.createElement('canvas');
    c.width=W;c.height=H;
    const ctx=c.getContext('2d');
    ctx.textAlign='center';ctx.textBaseline='middle';
    draw(ctx);
    const map=new THREE.CanvasTexture(c);
    map.colorSpace=THREE.SRGBColorSpace;
    return paint('courts_sign',0xffffff,{map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.24});
  }
  function place(mat,x,z,y,w,h,north) {
    instance(sheet,mat,0xffffff,hall.at(x,z,y),[w,h,1],q.setFromAxisAngle(up,hall.yaw+(north?Math.PI:0)));
  }
  // 104758: the red left margin is oblique, and the English sign reads
  // "NO.4 Dining HALL". Only legible inscriptions are transcribed.
  const sign=panel(c=>{
    c.fillStyle='#005942';c.fillRect(0,0,1536,320);
    c.fillStyle='#bd4527';c.beginPath();c.moveTo(0,0);c.lineTo(452,0);c.lineTo(338,320);c.lineTo(0,320);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(177,160,102,0,Math.PI*2);c.fill();
    c.strokeStyle='#4c8784';c.lineWidth=5;c.stroke();
    c.strokeStyle='#9cba55';c.lineWidth=15;c.beginPath();c.arc(177,160,68,-.8,4.44);c.stroke();
    c.strokeStyle='#399677';c.beginPath();c.arc(153,137,32,-.9,1.88);c.stroke();
    c.fillRect(431,71,1105,3);
    c.font='bold 39px "Microsoft YaHei",sans-serif';
    c.fillText('Fuzhou  University  Town  Campus     福州大学城校区',979,38,1023);
    c.font='900 163px "Microsoft YaHei",sans-serif';
    [...'第四食堂'].forEach((s,i)=>c.fillText(s,566+253*i,166));
    c.font='bold 72px Arial,sans-serif';c.fillText('NO.4      Dining      HALL',961,280);
  },1536,320);
  for(const x of [11.25,41.25])place(sign,x,-1.482,4.83,6.46,1.37,true);
  place(sign,10.72,58.482,4.83,6.46,1.37,false);
  const shop=panel(c=>{
    c.fillStyle='#231b16';c.fillRect(0,0,512,180);
    c.strokeStyle='#ffbe60';c.lineWidth=7;c.strokeRect(4,4,504,172);
    c.fillStyle='#fffce9';c.font='bold 99px "Microsoft YaHei",sans-serif';c.fillText('淘小橙',256,95);
  },512,180);
  place(shop,4.65,-.36,2.78,2.06,.74,true);
  const {rect,beam,bush,sapling,lamp}=hall;
  for(let k=0;k<2;k++)rect(0xd4ab55,2.25-k*1.27,-.36,3.30,1.19,.18,.59,metal);
  rect(0x952b19,1.61,-.46,3.58,2.31,.06,.068);
  for(let k=0;k<3;k++) {
    rect(slab,7.54,-1.42+.27*k,.26+.065*k,14.74,1.18,.071);
    rect(0x89817a,7.54,-2.01+.27*k,.26+.065*k,14.74,.026,.071);
  }
  for(const x of [4.44,4.91,10.96,11.46,41,41.5])beam(silver,[x,-.26,.94],[x,-.26,1.76],.023);
  rect(0x8b322a,11.24,-1.04,.431,2.84,.68,.012);
  for(const x of [10.47,10.95])beam(silver,[x,57.28,.78],[x,57.28,1.58],.021);
  rect(slab,9.4,62.09,.126,14.72,5.30,.24);
  for(let i=0;i<4;i++)rect(0x777571,9.4,60.04+i*1.39,.251,14.72,.19,.012);
  for(let i=0;i<13;i++) rect(i%2?0xbdb5ac:0xc7c2b2,11.28,65.05+.679*i,.079,1.36,.45,.177,solid,.017*Math.sin(i*1.38));
  beam(0xb3af97,[7.09,69.4,.01],[7.09,69.4,.104],.71,solid);
  beam(0x4e4845,[7.09,69.4,.105],[7.09,69.4,.12],.54);
  for(const [x,z,h] of [[5.6,66.7,5.77],[14.2,68.8,5.22],[18.8,64,5.87],[24.4,62.4,4.67],[29,61.2,4.78],[36.1,58.7,5.74],[58,45,5.74],[57,36,5.8]])sapling(x,z,h);
  for(let i=0;i<12;i++)bush(2.05+i*.66,58.63,.51+.077*Math.cos(i*1.7),i);
  for(let i=0;i<18;i++)bush(18.5+i*.64,-5.42,.59+.13*Math.sin(i*1.6),i,.21);
  rect(slab,24,-5.45,.289,12.92,1.58,.399);
  lamp(3.5,70.75,1);lamp(55.8,51.4,1);

  // Ground cover by the stops and paving inlays under the timber arcade.
  for(let k=0;k<10;k++)rect(0x8a8886,24+k*3.4,38,.201,.04,35,.007);
  for(const s of [-1,1])rect(0x88867e,11.28+s*1.66,61.96,.251,.091,4.96,.011);
  rect(slab,11.28,74.02,.082,3.19,1.44,.176);
  for(let k=0;k<21;k++)rect(0x777778,1.97+k*1.09,-3.65,.228,.023,6.9,.006);
  function arrow(f,x,z,reverse=false,fork=false) {
    const s=reverse?-1:1;
    const g=(a,b,c,d,w)=>f.line(white,x+s*a,z+s*b,x+s*c,z+s*d,w,.146);
    if(!fork) {
      g(-1.37,0,1.26,0,.136);
      for(const i of [-1,1])g(.31,i*.325,1.37,0,.19);
    } else {
      g(-1.34,0,.49,0,.13);
      for(const side of [-1,1]){
        g(-.22,0,.63,side*.643,.164);
        g(.24,side*.62,.68,side*.68,.12);
        g(.61,side*.31,.66,side*.68,.135);
      }
    }
  }
  // RD127 and RD98 are narrower than the base model's striping threshold.
  // Clip the diagonals to their own yellow box; never extend across a footway.
  function road(a,b,px,start,end,rd98=false) {
    const f=rd98?hemingRoadFrame(frame,a,b):frame(a,b),e=px*plan.metresPerPixel/2-.16;
    for(const side of [-1,1]) {
      f.line(white,2,e*side,f.len-2,e*side,.091);
      f.rect(asphalt,f.len/2,(e+.264)*side,.183,f.len-5,.197,.107);
    }
    if(start!=null) {
      const edge=e-.118;
      for(const s of [-1,1])f.line(asphalt,start,s*edge,end,s*edge,.107,.139);
      for(const x of [start,end])f.line(asphalt,x,-edge,x,edge,.107,.139);
      for(let i=start-2*edge;i<=end;i+=3.17){
        const l=Math.max(i,start),r=Math.min(i+2*edge,end);
        if(r-l<.21)continue;
        for(const s of [-1,1])f.line(asphalt,l,s*(l-i-edge),r,s*(r-i-edge),.086,s===1?.134:.14);
      }
    }
    return f;
  }
  const east=road([671.3,612],[684.6,562],4.8,1.6,22.4);
  arrow(east,10,1.16);arrow(east,15,-1.13,true);
  for(const x of [27,34,41,48])east.line(asphalt,x-1,0,x+1,0,.121);
  east.lamp(9,-3.39,1);east.lamp(29,-3.46,1);east.lamp(48,3.47,-1);
  east.sapling(35,-5.62,5.8);east.sapling(45,-5.31,5.2);
  const fore=road([668.3,637.8],[671.3,612],4.8,3.44,23.8);
  arrow(fore,11,1.08);arrow(fore,17,-1.04,true);
  fore.lamp(8,-3.23,1);
  const south=road([658.2,637],[608.5,627],4.4);
  for(let i=4;i<54;i+=6.55)south.line(asphalt,i-.97,0,i+.97,0,.106);
  south.lamp(10,3.44,-1);south.lamp(30,3.49,-1);south.lamp(48,3.48,-1);
  const north=road([685.7,640.3],[736.4,640.7],4.7,1.25,16.2,true);
  arrow(north,6.5,1.23);arrow(north,9,-1.22,true);
  for(let i=20;i<52;i+=7)north.line(asphalt,i-1,0,i+1,0,.104);
  const junction=road([668.3,637.8],[685.7,640.3],4.7,2.45,17.85,true);
  arrow(junction,6.78,1.18);arrow(junction,9.5,-1.12,true,true);
  for(const x of [19,39,50])north.lamp(x,-3.67,1);
  north.lamp(4,-3.74,1);
  for(let i=0;i<8;i++)north.sapling(4.29+6.4*i,-6.11,4.9+.73*Math.sin(i));
  // The dorm photos show dark metal pickets, opening sashes and individual
  // drying rails on the upper floors, not a continuous glass guard.
  for(const id of ['R01','R02']) {
    const f=building(id),w=f.len,d=47.18;
    const colours=[0x586a75,0xcac4b8,0x949b9d,0x6a4949,0x384052,0x797566];
    for(const s of [1,-1]) {
      const z=s>0?d:0;
      for(let i=0;i<14;i++) {
        const x=4+(i+.5)*(w-10)/14,span=(w-10)/14-.24;
        for(let j=0;j<10;j++){
          const h=j*3;
          f.rect(0x474d51,x,z+s*.023,h+.659,span,.051,.91,metal);
          for(let t=-2;t<=2;t++)f.rect(0x2a2d2f,x+t*span/5,z+s*.075,h+.67,.041,.062,.94,metal);
          f.rect(0x252a2c,x,z+s*.067,h+1.131,span,.064,.052,metal);
          if(j>0&&(j*7+i*3+s)%5<2) {
            f.rect(silver,x,z-s*.52,h+2.46,span-.42,.031,.038,metal);
            for(let k=0;k<2;k++){
              const length=.62+.17*((j+k+i)%4);
              f.rect(colours[(i+j*5+k)%6],x-.82+1.11*k,z-s*.49,h+2.46-length*.5,.67,.047,length,solid,.14*k);
            }
          }
        }
      }
      // R01 has its own open casements fitted to the photographed end wall.
      if(id==='R01')continue;
      for(let k=2;k<10;k++){
        const z0=z-s*6.43;
        if(k%3===0)continue;
        for(const j of [-1,1]){
          f.rect(0x3b515b,w+.69,z0+j*1.30,k*3+1.57,.71,.079,1.43,metal,j*.56);
          f.rect(0x202629,w+.99,z0+j*1.115,k*3+1.57,.07,.07,1.51,metal);
        }
      }
    }
  }
  // 104909/104919 and the satellite screenshot. Six ridges and an open
  // external shade frame, on the vacant plot north of residence 1.
  const greenhouse=frame([689,533],[717,534]);
  const {rect:r,beam:b,bush:hedge,at,yaw}=greenhouse;
  const L=28.5,D=19.2,H=5.7,pitch=3.2;
  const rail=0x879394;
  r(0x827e70,L/2,D/2,.18,L+.38,D+.38,.42);
  function pane(x,z,h,w,y,angle,tilt=0) {
    instance(sheet,clear,0xb9e2e8,at(x,z,h),[w,y,1],
      q.setFromEuler(new THREE.Euler(tilt,yaw+angle,0,'YXZ')));
  }
  for(const z of [0,D]){
    pane(L/2,z,H/2,L,H,0);
    for(let k=0;k<=20;k++)r(silver,L*k/20,z,H/2,.061,.073,H,metal);
    for(let k=0;k<=4;k++)r(rail,L/2,z,H*k/4,L,.084,.057,metal);
  }
  for(let k=0;k<=6;k++){
    const z=k*pitch;
    r(rail,L/2,z,H,L,.127,.141,metal);
    r(rail,L/2,z,H+1.26,L,.062,.089,metal);
    for(let j=0;j<=5;j++)r(silver,j*L/5,z,H/2+.59,.087,.093,H+1.34,metal);
    if(k===6)break;
    const mid=z+pitch/2;
    r(rail,L/2,mid,H+.83,L,.079,.091,metal);
    for(const side of [-1,1]){
      const edge=mid+side*1.6;
      pane(L/2,mid+side*.8,H+.411,L,1.797,0,-Math.PI/2+side*.475);
      for(let j=0;j<=10;j++)b(silver,[j*L/10,edge,H],[j*L/10,mid,H+.82],.036);
    }
    for(const x of [0,L]){
      pane(x,mid,H/2,pitch,H,Math.PI/2);
      r(silver,x,mid,H/2,.068,.067,H,metal);
      for(let j=1;j<4;j++)r(silver,x,mid,H*j/4,.063,pitch,.067,metal);
      for(let j=0;j<9;j++)r(rail,x,mid,1.52+j*.136,.098,2.17,.072,metal);
    }
  }
  for(let k=0;k<=5;k++)r(ink,L*k/5,D/2,H+1.28,.107,D+.57,.116,metal);
  for(let k=0;k<34;k++)hedge(k*.875,D+.93+.47*Math.sin(k*3),.61+.48*Math.sin(k)**2,k);
  for(let k=0;k<21;k++)hedge(-1.14+.43*Math.sin(k),k*.94,.47+.63*Math.cos(k*1.34)**2,k);
  for(const [mat,geometries] of batches)for(const [geo,list] of geometries) {
    const mesh=new THREE.InstancedMesh(geo,mat,list.length);
    list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)});
    mesh.receiveShadow=true;
    mesh.castShadow=mat!==clear&&mat!==bulbs&&geo!==sheet;
    group.add(mesh);
  }
}
