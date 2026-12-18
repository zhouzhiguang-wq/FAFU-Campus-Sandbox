import * as THREE from 'three';
import {schoolSeal} from './survey-seal.mjs';
import wordmark from './fafu-wordmark.json';

const sides=[-1,1],pi=Math.PI;
const ivory=0xd6c9be, coping=0xb4a398, joint=0x7a6e68, sill=0x5e524c;
const frame=0x29282b, stainless=0xb7bab9, yellow=0xe2a42f;

// The gate is seen from both sides in 155832 and 161041. Each tower has a
// six-row grid of *tapering* panes. Keep the panels separate so the glass
// shader can reflect the street independently in each sheet.
function towerPanes(){
  const pos=[],index=[];
  for(let row=0;row<6;row++){
    for(let i=0;i<3;i++){
      const k=pos.length/3;
      for(const r of [row+.016,row+.984]){
        const outside=1.154-r*.075;
        const stops=[-outside,-.348,.348,outside];
        pos.push(stops[i]+.012,r,0,stops[i+1]-.012,r,0);
      }
      index.push(k,k+1,k+2,k+1,k+3,k+2);
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setIndex(index);g.computeVertexNormals();
  return g;
}

// Baked rolls and overlaps follow the slope, with a real ridge at each hip.
function roofs(kit,f){
  const mat=kit.texture('portal_terracotta',256,256,c=>{
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){
      const x=i*64,y=j*256/3;
      const grad=c.createLinearGradient(x,0,x+64,0);
      for(const [t,col] of [[0,'#73392a'],[.09,'#b95134'],[.21,'#ee9570'],[.37,'#c25b3b'],[.56,'#8a402b'],[.76,'#b9593c'],[1,'#a2462c']])grad.addColorStop(t,col);
      c.fillStyle=grad;c.fillRect(x,y,64,87);
      c.fillStyle='#4919058a';c.fillRect(x,y,64,7);
      c.fillStyle='#ffdfb744';c.fillRect(x,y+81,64,4);
    }
  },{roughness:.54});
  mat.map.wrapS=mat.map.wrapT=THREE.RepeatWrapping;
  const xyz=[],uv=[],index=[];
  function slope(points){
    const p=xyz.length/3;
    for(const [x,z,h,u,v] of points){xyz.push(x,h,z);uv.push(u/.74,v/.88)}
    index.push(p,p+1,p+2);
    if(points.length===4)index.push(p,p+2,p+3);
  }
  function top(x,y,w,d,rise,inset){
    const e=w-inset,t=Math.hypot(d,rise);
    for(const s of sides){
      slope([[x-s*w,s*d,y,-w,0],[x+s*w,s*d,y,w,0],[x+s*e,0,y+rise,e,t],[x-s*e,0,y+rise,-e,t]]);
      if(inset>0)slope([[x+s*w,s*d,y,-d,0],[x+s*w,-s*d,y,d,0],[x+s*e,0,y+rise,0,t]]);
      if(inset>0)for(const a of sides)f.tube(0xa04e34,[x+a*w,s*d,y],[x+a*e,0,y+rise],.057,kit.solid);
    }
    f.tube(0x98482e,[x-e,0,y+rise],[x+e,0,y+rise],.07,kit.solid);
  }
  top(0,6.19,8.28,1.82,1.02,0);
  for(const s of sides)top(s*10.33,8.63,2.42,2.38,1.08,2.22);
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(index);g.computeVertexNormals();
  f.shape(g,0xffffff,0,0,0,1,1,1,mat);
}

function gatehouse(kit,f){
  const {box,shape,oval,tube}=f,{metal}=kit;
  const glass=kit.material('south_entry_glass'),stone=kit.material('entry_granite');
  const panes=towerPanes();
  for(const s of sides){
    const x=s*10.33;
    box(ivory,x,0,4.12,4.12,4.34,8.24,stone);
    for(const [h,w,d,t,col] of [
      [1.14,4.32,4.58,.128,sill],[7.65,4.27,4.49,.09,joint],
      [7.735,4.37,4.56,.08,coping],[7.82,4.5,4.73,.092,ivory],
      [8.18,4.57,4.74,.08,sill],[8.42,5.11,5.22,.43,coping]
    ])box(col,x,0,h,w,d,t,stone);
    // Set-back service annex, visible on the outside of each gatepost.
    const a=s*13.48;
    box(ivory,a,0,2.84,2.42,3.42,5.68,stone);
    box(joint,a,0,5.36,2.54,3.53,.075);
    box(ivory,a,0,5.47,2.72,3.77,.14,stone);
    box(sill,a,0,5.69,2.81,3.82,.084);
    box(coping,a,0,5.937,3.04,4.14,.43,stone);
    box(0x252121,s*12.96,-1.746,1.45,1.06,.087,2.39);
    box(0x393436,s*12.96,-1.799,1.47,.93,.033,2.22);
    tube(stainless,[s*12.62,-1.827,1.19],[s*12.62,-1.827,1.48],.019);
    box(frame,s*14.714,.17,2.73,.072,1.16,.87);
    for(const b of sides)box(0x455359,s*14.752,.17+b*.276,2.73,.034,.515,.78,glass);
    for(const b of sides){
      const angle=b<0?pi:0;
      for(let i=1;i<=14;i++){
        const h=i*.575;
        box(joint,x,b*2.173,h,4.12,.009,.013);
        box(joint,x+s*2.062,0,h,.009,4.336,.013);
        if(i<10){
          box(joint,a,b*1.715,h,2.41,.012,.013);
          box(joint,s*14.693,0,h,.012,3.417,.013);
        }
      }
      for(const u of [-.68,0,.68]){
        box(joint,x+u,b*2.176,7.386,.013,.012,.701);
        box(joint,x+u,b*2.176,.56,.013,.012,1.12);
      }
      const z=b*2.21;
      shape(panes,b>0?0x8698a9:0x7f91a1,x,z,1.235,1,1,.964,glass,angle);
      for(const edge of sides){
        box(frame,x+edge*.348,z,4.127,.038,.068,5.81,metal);
        box(frame,x+edge*.93,z,4.127,.064,.086,5.87,metal,0,0,edge*.0776);
      }
      for(let i=0;i<=6;i++)box(frame,x,z,1.235+i*.964,2.322-i*.15,.078,.039,metal);
      box(0xbfb8ad,x-s*1.745,b*2.317,4.938,.199,.324,.139,metal);
      oval(0x212127,x-s*1.745,b*2.416,4.845,.101,.102,.097);
    }
    // Side glazing facing the vehicle lanes.
    box(frame,s*8.253,0,2.778,.074,3.02,3.271);
    for(let i=-1;i<=1;i++)for(const b of sides)
      box(0x687884,s*8.196,i*.974,2.778+b*.795,.054,.923,1.538,glass);
  }
  box(ivory,0,0,5.464,16.62,3.05,.803,stone);
  box(coping,0,0,5.823,16.66,3.4,.085,stone);
  box(joint,0,0,5.899,16.68,3.545,.074);
  box(coping,0,0,6.065,16.77,3.895,.292,stone);
  for(let i=-7;i<=7;i++){
    const x=i*1.12;
    box(joint,x,0,5.453,.017,3.072,.796);
    box(joint,x,0,6.059,.017,3.909,.288);
  }
  roofs(kit,f);
}

// Separate median for the two striped lifting arms, pedestrian lanes at
// the towers and a parked telescopic gate on the inside (161041).
function controls(kit,f){
  const {metal}=kit,{box,oval,tube}=f;
  const steel=0x989895;
  for(const s of sides){
    const x=s*6.61;
    box(yellow,x,0,.294,3.15,5.63,.167);
    box(0x695f59,x,0,.382,3.14,5.61,.037);
    for(const k of [-1,0,1]){
      const a=x+1.23*k;
      box(steel,a,0,.859,.245,1.454,.908,metal);
      box(0x292b2b,a,0,1.327,.264,1.474,.074);
      for(const b of sides){
        box(0xb0afaa,a,b*.416,1.513,.198,.142,.357,metal);
        box(0x282b2f,a,b*.452,1.598,.216,.128,.247,metal);
        box(0x72c990,a,b*.521,1.506,.155,.015,.019);
      }
    }
    const z=s*1.167;
    box(0xbfb39a,s*.343,z,.868,.38,.405,1.137,metal);
    box(frame,s*.343,z,1.489,.413,.429,.106);
    box(0xebeae1,s*2.829,z,1.235,4.72,.083,.115,metal);
    for(let i=0;i<21;i++)box(0xb83f38,s*(.657+.22*i),z,1.235,.097,.089,.116,metal,0,0,-.452);
    box(0x434748,s*.343,z-s*.42,.941,.095,.095,1.201,metal);
    box(0xe9e6db,s*.343,z-s*.416,1.565,.152,.396,.155,metal,0,-s*.158);
    box(frame,s*.343,z-s*.196,1.53,.127,.065,.108);
    for(const u of [0,1]){
      const a=s*(3.39+u*.604);
      box(frame,a,1.904,.252,.34,.34,.05);
      f.shape(cone,0xe3b132,a,1.904,.592,.14,.14,.643,kit.solid);
      f.shape(coneBand,0xf4efda,a,1.904,.72,.081,.081,.09,kit.solid);
    }
    box(0x363433,s*2.703,2.504,.231,4.38,.295,.048);
    for(let i=0;i<12;i++)box(0xe7aa35,s*(.718+i*.36),2.504,.26,.159,.289,.02);
  }
  box(yellow,0,0,.295,1.134,3.685,.167);
  box(0x514d47,0,0,.384,1.093,3.634,.025);
  for(let i=0;i<17;i++){
    const x=8.245+i*.099;
    for(const s of sides){
      tube(stainless,[x,-2.644+s*.298,.425],[x,-2.644+s*.275,1.947],.037);
      tube(stainless,[x,-2.644+s*.275,1.947],[x,-2.644+s*.178,2.063],.037);
    }
    tube(stainless,[x,-2.822,2.063],[x,-2.466,2.063],.037);
    if(i%3===0)oval(frame,x,-2.958,.41,.06,.035,.079);
  }
  box(steel,8.09,-2.634,1.143,.321,.73,1.488,metal);
  box(frame,8.09,-3.01,1.748,.286,.025,.174);
}
const cone=new THREE.CylinderGeometry(.244,1,1,10);
const coneBand=new THREE.CylinderGeometry(.629,.865,1,10);

// Ironwork and flowering vines meet the panels at right angles. Keep open
// gaps between the leaves so the bars remain visible at pedestrian height.
function vineFence(kit){
  let seed=155817;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const vine=kit.texture('portal_vine',512,256,c=>{
    for(let i=0;i<2350;i++){
      const x=512*rnd(),y=15+rnd()*225;
      if((y<38&&y<24+13*Math.cos(x*.033))||(y>94&&rnd()<.49))continue;
      c.fillStyle=['#183e23','#334522','#234726','#476431','#5f7338'][Math.floor(rnd()*5)];
      c.beginPath();c.ellipse(x,y,4+rnd()*6,2+rnd()*3,pi*rnd(),0,2*pi);c.fill();
    }
    for(let i=0;i<31;i++){
      const x=512*rnd(),y=29+180*rnd()**3;
      for(let j=0;j<9;j++){
        c.fillStyle=['#9b1637','#ce3343','#db4d57'][j%3];
        c.beginPath();c.ellipse(x+rnd()*19-9,y+rnd()*15-8,3.1,1.85,pi*rnd(),0,2*pi);c.fill();
      }
    }
  },{alphaTest:.44,side:THREE.DoubleSide});
  return (x1,z1,x2,z2)=>{
    const d=Math.hypot(x2-x1,z2-z1);
    const {box,face}=kit.frame((x1+x2)/2,(z1+z2)/2,Math.atan2(z2-z1,x2-x1));
    box(0xb49c88,0,0,.49,d,.43,.98);
    box(0xc9b9a3,0,0,1.044,d,.53,.135);
    for(let i=1;i<d/.72;i++)box(joint,-d/2+i*.72,0,.69,.01,.44,.55);
    box(joint,0,0,.731,d,.442,.014);
    const count=Math.ceil(d/.165);
    for(let i=0;i<count;i++)box(frame,(i+.5)*d/count-d/2,0,1.927,.025,.025,1.666,kit.metal);
    for(const y of [1.31,2.6])box(frame,0,0,y,d,.038,.033,kit.metal);
    const n=Math.ceil(d/4.3);
    for(let i=0;i<n;i++)for(const s of sides)
      face(vine,(i+.5)*d/n-d/2,.131*s,1.98,d/n,2+rnd()*.21,s<0?pi:0);
  };
}

function schoolName(kit,f,fence){
  const {box,face,shape,tube}=f;
  fence(-36,-.42,-14.62,-.42);
  let grain=155817;
  const wall=kit.texture('qs_stone_south',288,512,c=>{
    c.fillStyle='#eee7df';c.fillRect(0,0,288,512);
    for(let k=0;k<56000;k++){
      grain=Math.imul(1664525,grain)+1013904223>>>0;
      c.fillStyle=k%5?'#39271e38':'#ffffffab';
      c.fillRect((grain>>>16)%288,grain%511,1.36,1.62);
    }
  });
  wall.bumpMap=wall.map;wall.bumpScale=.005;
  const tilt=-.109;
  box(joint,-27,.852,1.638,15.995,.455,2.855,wall,0,tilt);
  // Nine rough slabs lean back from the coping; six gold characters and
  // the seal are taken from the same official paths as the hall signs.
  for(let i=-4;i<=4;i++){
    box(0xb09683,-27+i*16/9,.854,1.638,16/9-.014,.518,2.86,wall,0,tilt);
  }
  const gold=kit.texture('portal_wordmark',2048,512,c=>{
    c.beginPath();
    for(const ring of wordmark.contours){
      // Only the six Chinese characters are on the stone in 155817.
      if(ring.every(([,y])=>y<.04))continue;
      c.moveTo(1024+2023*ring[0][0],612-2470*ring[0][1]);
      for(const [x,y] of ring)c.lineTo(1024+2023*x,612-2470*y);
      c.closePath();
    }
    c.lineJoin='round';c.lineWidth=6;c.strokeStyle='#7f5018';c.stroke();
    const sheen=c.createLinearGradient(0,0,0,512);
    for(const [y,tint] of [[0,'#ba7d23'],[.28,'#ffd652'],[.54,'#fff39c'],[.73,'#ffd34b'],[1,'#ca8f25']])sheen.addColorStop(y,tint);
    c.fillStyle=sheen;c.fill('evenodd');
  },{roughness:.34,metalness:.23,alphaTest:.29,emissive:0x50390a});
  face(gold,-26.39,1.098,1.975,10.02,1.69,0,tilt);
  const seal=(geo,col,x,z,h,w,d,t,mat,angle,pitch=0)=>shape(geo,col,x,z,h,w,d,t,mat,angle,pitch+tilt);
  schoolSeal(kit,seal,-32.399,1.07,2.306,.776,0,false,'portal_seal');
  for(let i=0;i<25;i++)box(0xbda790,-35.64+.72*i,1.635,.443,.709,1.129,.384,wall);
  box(0x543228,-27,1.635,.63,17.86,.906,.083);
  box(0x253c22,-27,1.519,.848,17.94,.627,.38);
  let seed=155811;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const leaves=kit.texture('portal_hedge',512,128,c=>{
    for(let i=0;i<2100;i++){
      c.fillStyle=['#1d3519','#172d19','#284126','#364e2b','#4a552d'][i%5];
      c.beginPath();c.ellipse(rnd()*512,16+rnd()*105,8,4,rnd()*pi,0,pi*2);c.fill();
    }
  },{alphaTest:.42,side:THREE.DoubleSide});
  for(let i=-4;i<=4;i++){
    face(leaves,-27+i*2,1.88,.918,2,.657);
    face(leaves,-27+i*2,1.55,1.058,2,.683,0,-pi/2);
  }
  for(let i=-3;i<=3;i++){
    const x=-26.89+i*1.786;
    box(frame,x,2.016,.718,.186,.139,.165,kit.metal,0,.48);
    box(0x777973,x,1.972,.79,.15,.117,.02,kit.metal,0,.48);
  }
  for(let i=0;i<3;i++)tube(yellow,[-34.34-i*1.2,3.33,.297],[-34.34-i*1.2,3.33,.615],.037);
  for(let i=0;i<8;i++)tube(i%2?frame:yellow,[-34.34-i*.334,3.33,.619],[-34.674-i*.334,3.33,.619],.04);
}

// Simplified low relief, redrawn from 161006. The three panels depict
// research, agronomy and the campus. The small inscriptions are illegible.
function sculpture(kit,panel){
  const mat=kit.texture('portal_relief_'+panel,1024,288,c=>{
    const background=c.createLinearGradient(0,0,0,288);
    background.addColorStop(0,'#879096');background.addColorStop(.15,'#c2c8cb');background.addColorStop(1,'#abb2b6');
    c.fillStyle=background;c.fillRect(0,0,1024,288);
    c.lineCap='round';c.lineJoin='round';
    function relief(path,tone='#c6cdd2',width=1.6){
      c.save();
      c.translate(1.7,3);c.strokeStyle='#737d84';c.lineWidth=width+1;c.stroke(path);
      c.translate(-2.7,-4.2);c.strokeStyle='#e1e6eb';c.stroke(path);
      c.restore();c.lineWidth=width;
      if(tone){c.fillStyle=tone;c.fill(path)}
      c.strokeStyle='#a5adb4';c.stroke(path);
    }
    function rect(x,y,w,h,fill){
      const p=new Path2D();p.rect(x,y,w,h);relief(p,fill);
    }
    function disk(x,y,r,fill){
      const p=new Path2D();p.arc(x,y,r,0,2*pi);relief(p,fill);
    }
    const line=(d,w)=>relief(new Path2D(d),null,w);
    function person(x,h,size=1,tilt=0,hat=false){
      c.save();c.translate(x,h);c.scale(size,size);c.rotate(tilt);
      relief(new Path2D('M-15 -89 L-14 -6 L-22 -2 L-21 0 L-5 0 L0 -64 L5 -1 L22 -1 L13 -7 L16 -89 Z'),'#b5bcc2');
      relief(new Path2D('M-7 -143 L-26 -134 L-30 -101 L-23 -80 L-16 -86 L-20 -100 L-15 -114 L-17 -70 L19 -70 L16 -116 L22 -101 L19 -85 L26 -83 L30 -102 L25 -134 L7 -143 Z'));
      line('M-10 -141 L0 -127 L9 -141 M0 -125 V-78 M4 -114 H13');
      disk(0,-155,13);line('M-10 -157 L-3 -156 L-4 -149 L4 -149 M4 -156 L9 -157 M-3 -145 H3',.93);
      if(hat)relief(new Path2D('M-27 -159 Q-24 -152 29 -159 L12 -164 Q1 -183 -13 -164 Z'));
      c.restore();
    }
    function campus(x,y,w,h,levels){
      rect(x,y,w,h,'#b9c0c4');
      for(let j=1;j<=levels;j++){
        const bottom=y+h*j/levels;
        for(let k=0;k<9;k++)rect(x+w*(.036+k*.107),bottom-.74*h/levels,w*.061,h*.534/levels,'#9da7ad');
        rect(x-2,bottom-2,w+4,4);
      }
      rect(x-7,y-8,w+14,7);
    }
    function grass(x,y,h){
      c.save();c.translate(x,y);c.scale(h/100,h/100);
      line('M0 0 Q-3 -52 4 -100 M-1 -17 Q-9 -52 -28 -62 Q-14 -61 0 -39 M0 -38 Q9 -77 26 -75 Q5 -61 0 -19 M1 -64 Q-4 -89 -16 -87 L2 -68',3);
      c.restore();
    }
    if(panel===0){
      for(let i=0;i<3;i++)line('M0 '+(128+i*12)+' h130 l37 -30 h207 l36 -43 h209 l97 40 h308',2);
      for(let i=0;i<11;i++){
        const a=i*pi/7;
        line('M742 51 l'+(220*Math.cos(a))+' '+(80*Math.sin(a)));
      }
      for(const r of [48,36,19])disk(742,51,r,r===36?'#d6dce0':'#8f989f');
      for(const x of [70,138]){disk(x,231,45);disk(x,231,36);disk(x,231,9)}
      person(231,277,1.14);person(301,277,1.08);person(368,277,1.11);
      rect(275,148,48,33);rect(344,144,48,36);
      disk(261,78,16);line('M262 92 V120 L245 137 L221 132',6);
      campus(605,119,161,129,6);
      for(let i=0;i<5;i++)line('M610 '+(126+i*24)+' l48 9 l-48 13',3);
      c.fillStyle='#7b878b';c.font='21px serif';c.fillText('HIST',711,101);
      person(489,267,.93,-.12);person(559,267,.85,-.165);
      rect(435,203,164,11);rect(440,214,10,71);rect(575,214,10,71);
      person(816,273,1.02,-.117,true);person(901,264,1.147);person(966,269,1.16,true);
      line('M745 272 L788 130 L793 273 M901 151 L834 81',5);
      rect(765,113,45,17);
    }else if(panel===1){
      line('M0 94 Q169 70 230 116 Q270 79 388 42 L455 97 Q530 54 626 95 L991 114');
      for(let i=0;i<4;i++)line('M132 '+(105+i*23)+' Q492 '+(173+i*20)+' 791 '+(106+i*23));
      for(let i=0;i<7;i++)grass(28+20*i,262,178+48*Math.sin(i));
      person(113,259,.72,.323,true);person(211,252,1.01,.184,true);
      person(308,247,.974,-.385,true);person(378,267,.588,-.326);
      line('M126 232 L233 134 M214 240 L302 149',5);
      person(503,259,1.345,0,true);person(580,256,1.176);
      rect(545,124,45,34);
      for(let i=0;i<7;i++)grass(663+16*i,261,147+51*Math.sin(2*i));
      for(let i=0;i<4;i++)person(816+54*i,252,1.05+.056*Math.cos(i));
      for(let i=0;i<34;i++)grass(35+i*29,289,30+18*Math.cos(i));
    }else{
      campus(71,57,278,132,3);campus(591,65,327,117,5);
      relief(new Path2D('M26 48 L213 9 L376 48 Z'));
      person(83,271,1.13);person(139,268,1.073);
      person(234,276,.953,.165);rect(203,199,85,79);
      person(440,243,1.29);person(518,242,1.212);
      rect(573,194,222,24);rect(594,219,18,41);rect(758,219,18,41);
      for(let i=0;i<3;i++)rect(355-i*7,245+i*9,197+i*14,9);
      for(let i=0;i<3;i++)person(838+60*i,265,1.095+.078*Math.cos(i));
    }
  });
  mat.bumpMap=mat.map;mat.bumpScale=.014;
  return mat;
}

function historyWall(kit,f,fence){
  const {box,face}=f;
  for(let i=0;i<3;i++){
    const x=18.65+i*8,z=i*2.15;
    box(0xb4a497,x,z,1.5,8.004,.484,3.0);
    for(const s of sides)box(coping,x+s*3.788,z,1.51,.424,.573,3.02);
    box(0xd3c6bb,x,z+.066,.378,7.16,.417,.756);
    for(let k=-3;k<=3;k++){
      box(joint,x+k,z-.252,1.483,.013,.027,2.948);
      box(joint,x+k,z+.258,2.815,.011,.023,.33);
    }
    for(let k=1;k<=4;k++)box(joint,x,z-.256,.579*k,7.15,.023,.015);
    box(0x927d70,x,z+.119,2.662,7.15,.34,.051);
    face(sculpture(kit,i),x,z+.253,1.694,7.15,1.872);
    if(i<2)fence(x+4,z+.189,x+4,z+2.15-.189);
  }
}

export function addSouthPortal(kit){
  const f=kit.frame(0,0),fence=vineFence(kit);
  gatehouse(kit,f);
  controls(kit,f);
  schoolName(kit,f,fence);
  historyWall(kit,f,fence);
  fence(-45,-.42,-36,-.42);
  fence(38.65,4.3,49,4.3);
  for(const [x,z] of [[-44.6,-.42],[-39.8,-.42],[42.45,4.3],[48.54,4.3]]){
    f.box(ivory,x,z,1.47,.67,.67,2.94);
    f.box(coping,x,z,2.92,.81,.81,.13);
    f.box(coping,x,z,.594,.79,.79,.121);
    f.box(0x676969,x,z+.342,1.71,.372,.032,1.802);
  }
}
