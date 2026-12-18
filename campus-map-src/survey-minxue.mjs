import {placements} from './survey-east-grid.mjs';
import * as THREE from 'three';
import plan from './campus-layout.json';
import {groundPoint} from './campus-landscape.mjs';
import {parts} from './survey-parts.mjs';
import {banner} from './survey-lettering.mjs';

export function addMinxue(scene,materials,heads) {
  const p=parts(scene,materials,'敏学园 · 楼间路与外廊');
  const {frame,metal,lamp,solid,texture}=p;
  const half=Math.PI/2;
  const ink=0x39383a, silver=0xadb1ad;
  const gold=texture('MINXUE BUILDING',192,2048,g=>{
    g.translate(96,1024);g.rotate(half);
    g.font='bold italic 169px "Times New Roman",serif';
    g.fillStyle='#67451b';g.fillText('MINXUE BUILDING',6,7,1980);
    g.fillStyle='#fddd96';g.fillText('MINXUE BUILDING',0,0,1980);
  },{alphaTest:.28,metalness:.18,roughness:.38,emissive:0x44310f});
  const signs=[0,1].map(k=>{
    const map=new THREE.CanvasTexture(banner(k).canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    return p.material('anniversary_flag',{map});
  });
  const lights=(f,x,v,side)=>{
    f.tube(0xe1e5e8,[x,v,0],[x,v,5.74],.064);
    for(let i=0;i<10;i++){
      const t=i=>[x-side*.88*(1-Math.cos(.146*i)),v,5.74+.94*Math.sin(.146*i)];
      f.tube(0xd8dce2,t(i),t(i+1),.05);
    }
    f.box(ink,x-1.06*side,v,6.68,.74,.25,.13,metal);
    f.box(0xffffff,x-1.06*side,v,6.62,.64,.21,.05,lamp);
    heads.push(f.at(x-1.06*side,v,6.62));
    f.box(silver,x,v,3.41,1.64,.046,1.18,metal);
    for(const b of [-1,1])for(let k=0;k<2;k++)
      f.face(signs[k],x+b*(k-.5)*.846,v+b*.031,3.41,.765,1.126,b===1?0:Math.PI);
  };
  const label=texture('消防通道 禁止占用',1024,768,g=>{
    g.strokeStyle=g.fillStyle='#f5c343';
    g.lineWidth=29;g.strokeRect(16,16,992,736);
    g.font='bold 147px "Microsoft YaHei",sans-serif';
    for(const [i,s] of ['消防通道','禁止占用'].entries())
      [...s].forEach((c,j)=>g.fillText(c,221+j*194,254+i*254));
  },{alphaTest:.33});
  const arrow=texture('分向箭头',384,960,g=>{
    g.fillStyle='#ece8df';
    g.beginPath();
    for(const [x,y] of [[173,950],[173,337],[55,188],[9,233],[3,0],[158,134],
      [101,140],[192,251],[283,140],[226,134],[381,0],[375,233],[329,188],[211,337],[211,950]])g.lineTo(x,y);
    g.closePath();g.fill();
  },{alphaTest:.33});
  // Photo 112140: the tower on the right reads ③. Align the street to both
  // junctions. The intervening bends are estimated from the west stair apron.
  const lane=plan.roads.find(r=>r.id==='RD170');
  const axis=[plan.nodes[lane.from],...lane.via,plan.nodes[lane.to]].map(k=>groundPoint(k));
  const asphalt=p.material('qs_asphalt_lane',{roughness:.91});
  const concrete=p.material('qs_slab_lane');
  for(let i=1;i<axis.length;i++){
    const start=axis[i-1],delta=axis[i].clone().sub(start);
    const d=delta.length(),f=frame(start.x,start.z,Math.atan2(-delta.x,delta.z));
    const a=i===1?2.13:-.33,b=d-(i===3?3.85:-.33),mid=(a+b)/2;
    f.box(0x494950,0,mid,.051+i*.001,6,b-a,.136,asphalt);
    for(const s of [-1,1]){
      f.box(0xeae7df,s*2.79,mid,.13+i*.001,.105,b-a,.009);
      f.box(0xbab5ac,s*3.88,mid,.092+i*.001,1.74,b-a,.227,concrete);
      f.box(0xcfc7b3,s*3.04,mid,.175+i*.001,.15,b-a,.11);
      for(let k=a+1.16;k<b;k+=1.16)f.box(0x87827c,s*3.91,k,.211,1.65,.015,.009);
    }
    for(let k=a+2;k<b-1;k+=6)if(i!==2||Math.abs(k-7.69)>3.6)
      f.box(0xe8bc50,0,k,.14,.122,2.69,.012);
    if(i===2){
      f.face(label,0,7.67,.157,4.82,3.88,0,-half);
      f.face(arrow,1.21,12.56,.168,1.83,4.1,0,-half);
      f.face(arrow,-1.21,3,.168,1.83,4.1,Math.PI,-half);
      lights(f,4.33,-3.16,1); lights(f,-4.39,16.82,-1);
      for(const s of [-1,1]){
        f.box(silver,4.82,7.65+9.96*s,.187,3.65,1.91,.1,concrete);
        for(let j=0;j<4;j++)f.tube(silver,[3.58+j*.75,7.65+9.42*s,.22],[3.58+j*.75,7.65+9.42*s,1.11],.026);
        for(let j=0;j<3;j++)f.tube(silver,[3.58,7.65+9.42*s,1.11-.21*j],[5.83,7.65+9.42*s,1.11-.21*j],.029);
      }
    }else{
      lights(f,i===1?-4.42:4.42,d*.51,i===1?-1:1);
      for(let k=0;k<7;k++)f.box(0xd9d8cb,-2.34+.78*k,i===1?4.35:d-6.5,.147,.4,2.41,.011);
    }
  }

  // Retain the existing Chinese relief. Mount the smaller English lettering
  // beside it. Coordinates use the same corner projection as december-views.py.
  for(const key of ['T02','T03']){
    const pts=plan.buildings.find(r=>r.id===key).outline.map(k=>groundPoint(k));
    const u=pts[1].clone().sub(pts[0]).normalize(),v=new THREE.Vector3(-u.z,0,u.x);
    const U=pts.map(q=>q.dot(u)),V=pts.map(q=>q.dot(v));
    const e=(Math.max(...U)-Math.min(...U))/2,d=(Math.max(...V)-Math.min(...V))/2;
    const origin=u.clone().multiplyScalar(e+Math.min(...U)).addScaledVector(v,d+Math.min(...V));
    const a=Math.atan2(u.z,u.x);
    const west=origin.clone().addScaledVector(u,-e);
    const portal=frame(west.x,west.z,a+half,0,placements[key]);
    portal.face(gold,(key==='T02'?-1:1)*(d-5.36)-1.68,.213,18.12,.466,6.64);
    for(const x of [-6.05,6.05]){
      portal.box(0xb0a9a0,x,6.285,4.49,4.93,.075,.86);
      portal.box(0xe0dacd,x,6.352,4.92,5.22,.18,.084);
      for(let i=0;i<5;i++)portal.box(0x635a51,x-2.44+1.22*i,6.33,4.49,.014,.025,.84);
    }
    for(let i=0;i<=6;i++)portal.box(0x1c2529,(i-3)*1.16,key==='T02'?2.09:1.59,2.31,.089,.10,3.09,metal);
    for(const s of [-1,1]){
      const o=origin.clone().addScaledVector(v,-s*(d-10.7));
      const f=frame(o.x,o.z,a+(s<0?Math.PI:0),0,placements[key]);
      for(let k=1;k<=5;k++){
        const y=3.57*k;
        f.box(0x595349,0,-1.76,y+3.252,2*e,.199,.087,metal);
        for(const z of [-1.65,-1.87])f.box(0x3c362e,0,z,y+3.276,2*e,.022,.117,metal);
        for(let j=0;j<11;j++){
          const x=(j-5)*2*e/11;
          for(const t of [-1,1]){
            f.tube(0x393531,[x+1.7*t,-1.66,y+3.18],[x+1.7*t,-1.66,y+3.45],.011);
            f.box(0x514737,x+1.7*t,-1.95,y+3.193,.04,.98,.04,metal);
          }
          f.box(0x174452,x-.528,-2.371,y+2.032,.528,.031,.221);
          f.box(0xddd3c0,x-.524,-2.36,y+2.122,.52,.04,.032);
          f.box(0x3a352f,x-1.56,-2.313,y+2.648,.291,.029,.129);
          if(k===5){
            f.box(0x847762,x-.71,-2.35,y+2.72,.243,.112,.145,metal);
            for(const t of [-1,1])f.oval(0xe2dfcf,x-.71+t*.067,-2.275,y+2.798,.053,.063,.052);
            f.box(0x34312b,x-1.07,-2.242,y+1.31,.069,.099,.276,metal);
            f.tube(0xd0c4ac,[x-1.08,-2.14,y+1.32],[x-1.27,-2.14,y+1.32],.021);
          }
        }
      }
    }
  }
  const tiles=texture('porcelain_floor',512,512,g=>{
    g.fillStyle='#d6ccba';g.fillRect(0,0,512,512);
    g.lineWidth=3;g.strokeStyle='#776e62';g.strokeRect(0,0,512,512);
    g.strokeStyle='#a19885';g.lineWidth=1;g.strokeRect(0,0,256,256);g.strokeRect(256,256,256,256);
  },{roughness:.33,metalness:.067});
  tiles.map.wrapS=tiles.map.wrapT=THREE.RepeatWrapping;
  tiles.map.repeat.set(44,1.5);
  const upper=frame(190.0734,-210.4976,.16565737,0,placements.T02);
  upper.face(tiles,0,-13.92,18.016,71.287,2.396,0,-half);
  p.finish();
}
