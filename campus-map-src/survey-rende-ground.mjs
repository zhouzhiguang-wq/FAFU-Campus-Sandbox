import * as THREE from 'three';
import { banner } from './survey-lettering.mjs';

// Measured in the roof frame. The two 24 mm photographs place the same
// two curved poles on opposite shoulders of the light concrete path.
export function rendeGround(site,f,heads){
  const {metal,solid,lamp}=site;
  const {box,shape,tube}=f;
  const cream=0xeeeae1;
  const panels=[0,1].map(k=>{
    const map=new THREE.CanvasTexture(banner(k).canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    return site.material('anniversary_flag',{map});
  });
  function pole(u,v,height,yaw,flags=false,base=0){
    const pos=f.at(u,v,base);
    const g=site.frame(pos.x,pos.z,Math.PI/15+yaw,base);
    const col=flags?0xe3e6e7:cream;
    g.tube(0x928a7d,[0,0,-.03],[0,0,.14],.142);
    g.tube(col,[0,0,.09],[0,0,1.16],.087);
    g.tube(col,[0,0,1.14],[0,0,height-.98],.069);
    const point=a=>[0,.84*(1-Math.cos(a)),height-1+.97*Math.sin(a)];
    for(let i=0;i<9;i++)g.tube(col,point(.16*i),point(.16*(i+1)),.055);
    g.box(0x4d5354,0,.99,height-.023,.23,.69,.082,metal,0,-.14);
    g.box(0xe6eceb,0,1.03,height-.074,.207,.585,.03,lamp,0,-.14);
    heads.push(g.at(0,1.03,height-.094));
    if(flags){
      const b=site.frame(pos.x,pos.z,Math.PI/15+yaw+Math.PI/2,base);
      b.box(0x999e9f,0,0,3.43,1.68,.053,1.17,metal);
      for(const s of [-1,1])for(let k=0;k<2;k++) b.face(panels[k],(k-.5)*.868*s,.035*s,3.43,.766,1.08,s<0?Math.PI:0);
    }
  }
  pole(-41.63,21.52,5.24,-.61);
  pole(-37.8,26.81,5.27,Math.PI-.61);
  pole(-21.22,18.33,5.35,-.13,false,.18);
  // Along the arrow the lane runs east. The nearest flag is on the outer
  // kerb. Do not repeat lamps down the opposite side of the road.
  pole(-9.55,35.21,5.89,Math.PI-.055,true,.06);
  pole(18.91,33.78,5.84,Math.PI-.055,false,.06);
  pole(31.2,32.84,5.94,Math.PI+.04,true,.06);
  pole(54.79,41.21,5.9,Math.PI+.63,true,.06);

  function paving(name,col,brick=false){
    const mat=site.texture(name,512,512,g=>{
      g.fillStyle=col;g.fillRect(0,0,512,512);
      let state=105040;
      const next=()=> (state=Math.imul(state,1664525)+1013904223>>>0)/4294967296;
      if(brick)for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
        g.fillStyle='hsl('+(16+next()*7)+',19%,'+(39+next()*14)+'%)';
        g.fillRect(i*64+(j%2)*32+1,j*32+1,61,29);
      }
      for(let i=0;i<41000;i++){
        g.fillStyle=next()>.48?'rgba(30,20,10,.08)':'rgba(255,254,242,.14)';
        g.fillRect(next()*512,next()*512,1+next()*2,1+next()*1.2);
      }
      if(!brick){
        g.strokeStyle='rgba(58,48,41,.23)';
        g.beginPath();g.moveTo(0,.5);g.lineTo(512,.5);g.stroke();
      }
    },{roughness:.93});
    mat.map.wrapS=mat.map.wrapT=THREE.RepeatWrapping;
    mat.map.anisotropy=4;
    return mat;
  }
  const concrete=paving('rende_concrete','#d8cdc0');
  const granite=paving('rende_paver','#918c88');
  const brick=paving('rende_brick','#55483d',true);
  function apron(u,v,w,d,h,mat,tile){
    const g=new THREE.BoxGeometry(1,1,1);
    const uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/tile,uv.getY(i)*d/tile);
    shape(g,0xffffff,u,v,h/2,w,d,h,mat);
  }
  apron(-24.45,-1.77,13.7,40.5,.18,granite,2.38);
  apron(-32.41,26.5,7.78,5.1,.18,granite,2.36);
  apron(-26.74,22.62,4.0,12.9,.18,granite,2.36);
  apron(31.63,26.94,6.7,2.94,.175,brick,2.05);
  apron(6.7,25.56,2.38,6.95,.092,brick,2.05);
  apron(-.78,22.44,26.52,1.01,.088,granite,1.25);
  for(let k=0;k<3;k++){
    box(0xcac4b5,-5.28+1.02*k,27.39,.109,1.0,1.12,.112);
    for(let i=0;i<2;i++)box(0x615752,-5.28+1.02*k,27.39+(i-.5)*.8,.168,.149,.054,.018,metal);
  }

  // Smooth the former angular RD130. Match the original segment at the
  // waterside end, then use lamp bases, the kerb and the entrance as ties.
  const path=new THREE.CatmullRomCurve3([
    [-91.56,36.35],[-84.9,39.09],[-76.25,42.75],[-69,41.86],
    [-60.86,38.36],[-50.69,34.01],[-45.4,30.21],[-41.73,25.92],
    [-38.7,22.16],[-35.07,18.71],[-30.01,14.35],[-25.54,11.84]
  ].map(([u,v])=>new THREE.Vector3(u,0,v)));
  const pos=[],uv=[],index=[];
  const n=105;
  for(let i=0;i<=n;i++){
    const t=i/n,k=4*i,p=path.getPointAt(t),d=path.getTangentAt(t);
    const w=1.96+.48*Math.min(1,t*3)+.39*Math.max(0,t-.72)/.28;
    const height=.274-.087*Math.min(1,t*4);
    for(let j=0;j<4;j++){
      const q=j<2?-w:w;
      pos.push(...f.at(p.x-q*d.z,p.z+q*d.x,j===1||j===2?height:0).toArray());
      uv.push(q/3.2,t*path.getLength()/3.2);
    }
    if(i)for(let j=0;j<3;j++){
      const a=k+j;
      index.push(a-4,a-3,a,a,a-3,a+1);
    }
  }
  const ribbon=new THREE.BufferGeometry();
  ribbon.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  ribbon.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  ribbon.setIndex(index);ribbon.computeVertexNormals();
  const walk=new THREE.Mesh(ribbon,concrete);
  walk.name='仁德楼 · 草坪弯道';walk.receiveShadow=true;site.root.add(walk);
  // Fixed high stone behind the row of parked cars and the lower stones
  // visible on the grass. Small pale clumps in 105040 are cut grass.
  const rock=new THREE.DodecahedronGeometry(1,1);
  const attr=rock.attributes.position;
  for(let i=0;i<attr.count;i++){
    const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i);
    const k=.96+.12*Math.sin(23*x+14*y+7*z);
    attr.setXYZ(i,x*k,Math.min(.79,y*k),z*k);
  }
  rock.computeVertexNormals();
  for(const [u,v,w,d,h,col,a] of [
    [-68.56,34.88,.41,.56,.32,0x50443e,.65],[-66.77,26.68,.54,.59,.51,0x524543,.89],
    [-66.36,16.03,.48,.68,.46,0x795444,.91],[-69.34,11.21,.64,.73,.57,0x695f58,.8],
    [-67.87,10.18,.63,.84,.53,0x63544c,.23],[-54.4,29.87,.58,.74,.42,0x54463e,.67],
    [-35.05,-.17,.81,1.29,1.84,0x58483f,.38],[14.9,38.26,.94,.72,.68,0x68554b,.1],
    [52.48,40.86,1,.82,1.43,0x71514a,-.27]
  ])shape(rock,col,u,v,h*.13,w,d,h,solid,a);
  for(const [u,v] of [[-62.4,20.4],[-61,29.4],[-58.3,23.9],[-58,16.5],[-55,20.3],[-53,18.6],
    [-50.2,14.2],[-50.5,17.5],[-46,10.9],[-44,16.1],[-48,26.3],[-45.3,21.1],[-56.2,9.4]]){
    shape(rock,0x918245,u,v,-.025,.42,.39,.15,solid,u);
  }
}
