import * as THREE from 'three';
import { parts } from './survey-parts.mjs';

// A night pass over the existing P10 entrance. Local (0,0) is its eastern
// header. Positive u runs towards Luming 6, positive v towards Luming 7.
export function addShopNight(scene,materials){
  const p=parts(scene,materials,'兴福兴超市 · 东门夜间橱窗与砖道');
  const f=p.frame(190.865,114.365,.177);
  const PI=Math.PI;
  let seed=1053131;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  function lit(id,w,h,draw,strength=1){
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    draw(c.getContext('2d'));
    const map=new THREE.CanvasTexture(c);
    map.colorSpace=THREE.SRGBColorSpace;
    map.anisotropy=4;
    const m=new THREE.MeshBasicMaterial({name:id,map,toneMapped:false});
    m.color.multiplyScalar(strength);
    return m;
  }

  // Reflected light on the header, with the illuminated edge directly above.
  // Keep the two entrance signs independent and leave the west one unaltered.
  const red=lit('东门灯箱',1536,272,g=>{
    const wash=g.createLinearGradient(0,0,0,272);
    wash.addColorStop(0,'#dc7772');wash.addColorStop(.35,'#a8535a');
    wash.addColorStop(.76,'#a95d61');wash.addColorStop(1,'#7e6165');
    g.fillStyle=wash;g.fillRect(0,0,1536,272);
    g.font='bold 154px KaiTi, STKaiti, Microsoft YaHei, sans-serif';
    g.textAlign='center';g.textBaseline='middle';
    function lettering(){
      g.fillStyle='#ff5944';
      Array.from('兴福兴超市').forEach((ch,i)=>g.fillText(ch,411+i*207,147));
      g.lineWidth=19;g.lineCap='round';g.strokeStyle='#ff5944';
      g.beginPath();g.moveTo(143,172);g.quadraticCurveTo(172,158,203,186);
      g.quadraticCurveTo(235,158,263,172);g.stroke();
      for(const [x,y,r] of [[203,141,12],[186,123,13],[220,123,13],
        [148,129,5],[163,99,6],[203,83,7],[241,99,6],[258,129,5]]){
        g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();
      }
    }
    for(const radius of [60,30,11,6]){
      g.shadowBlur=radius;g.shadowColor='#f30016';lettering();
    }
  });
  f.face(red,.17,-.037,3.38,3.73,.622,PI);
  const led=new THREE.MeshBasicMaterial({color:0xff3942,toneMapped:false});
  f.box(0xffffff,.14,-.232,3.723,4.06,.04,.039,led);
  const spill=lit('门楣红光',512,128,g=>{
    const col=g.createLinearGradient(0,0,0,128);
    col.addColorStop(0,'#916f6c');col.addColorStop(.6,'#d45750');col.addColorStop(1,'#ff3131');
    g.fillStyle=col;g.fillRect(0,0,512,128);
  });
  f.face(spill,.14,-.122,3.742,4.06,.258,0,PI/2);

  // In the source the shop is open and lit. The original model has a
  // dark rectangle over the opening. Project the interior onto the inside
  // of its metal frame; no legible product names are invented.
  const inside=lit('兴福兴夜间门内',1152,960,g=>{
    const wash=g.createLinearGradient(0,0,0,960);
    wash.addColorStop(0,'#c2d7e1');wash.addColorStop(.5,'#acc2cd');wash.addColorStop(1,'#a0aeb0');
    g.fillStyle=wash;g.fillRect(0,0,1152,960);
    g.fillStyle='#82888b';g.fillRect(0,216,172,584);
    g.fillStyle='#bfd5de';g.fillRect(16,235,137,517);
    g.fillStyle='#99a5a7';g.fillRect(387,150,624,634);
    const colors=['#d53929','#fac440','#287168','#f3e49b','#f59744','#256e97','#a33c48','#f4f6f6'];
    for(let row=0;row<6;row++){
      const y=255+row*101;
      for(let i=0;i<19;i++){
        const x=394+i*32,h=46+rand()*37;
        g.fillStyle=colors[(rand()*colors.length)|0];
        g.fillRect(x,y-h,29,h);
        g.fillStyle='#ffffff9e';g.fillRect(x+2,y-h*.56,24,13);
      }
      g.fillStyle='#66787f';g.fillRect(384,y,638,12);
      g.fillStyle='#f5f4da';g.fillRect(384,y,638,5);
    }
    for(let i=0;i<6;i++){
      const x=i*46+24,h=120+rand()*45;
      g.fillStyle='#6aacc4';g.fillRect(x,924-h,40,h);
      g.fillStyle='#d8f6fd';g.fillRect(x+6,930-h,21,h-13);
      g.fillStyle='#319374';g.fillRect(x,858,40,44);
      g.fillStyle='#628ba8';g.fillRect(x+10,910-h,21,14);
    }
    g.fillStyle='#ce2439';g.fillRect(440,784,120,38);
    for(const x of [445,530])g.fillRect(x,812,23,90);
    g.fillStyle='#e5f6ff3b';g.fillRect(0,0,1152,960);
    g.fillStyle='#364e5d';g.fillRect(0,919,1152,41);
    g.fillStyle='#4a8b765d';g.fillRect(0,579,1152,40);
    g.fillStyle='#f9ffffbc';g.fillRect(0,515,1152,62);
    for(const x of [0,285,570,855,1139]){
      g.fillStyle='#282734';g.fillRect(x,0,13,960);
      g.fillStyle='#a8a9b4';g.fillRect(x+13,0,2,960);
    }
    g.fillStyle='#38343b';g.fillRect(0,146,1152,24);
    g.fillStyle='#815055';g.fillRect(218,41,115,59);
    for(let j=0;j<3;j++){
      g.fillStyle='#d8eafe';g.fillRect(315+j*287,9,186,12);
    }
  },.89);
  f.face(inside,.214,.109,1.648,2.866,2.912,PI);
  for(const x of [.073,.354]){
    f.tube(0x7a7d82,[x,.054,1.03],[x,.054,1.59],.019);
    for(const y of [1.03,1.59])f.tube(0x777a7c,[x,.054,y],[x,.14,y],.016);
  }

  // Small offset courses on the raised path, running from the apron into
  // the gap between the shop and the residence. The broad paving below
  // remains the base layer, so the entrance threshold stays accessible.
  const paving=lit('超市侧道 · 夜间砖缝',384,2048,g=>{
    g.fillStyle='#231f23';g.fillRect(0,0,384,2048);
    for(let j=0;j<32;j++)for(let i=-1;i<3;i++){
      const x=i*192+(j%2)*96,y=j*64;
      const c=74+Math.floor(rand()*22);
      g.fillStyle='rgb('+c+','+(c-4)+','+(c-3)+')';g.fillRect(x+1,y+1,190,62);
      g.fillStyle='#ffffff21';g.fillRect(x+1,y+1,190,1);
    }
    for(let i=0;i<65000;i++){
      g.fillStyle=rand()<.5?'#ffefe71b':'#0000001a';
      g.fillRect(rand()*384,rand()*2048,2,2);
    }
  });
  paving.map.wrapT=THREE.RepeatWrapping;
  const edge=lit('超市侧道路缘',2,2,g=>{g.fillStyle='#998b86';g.fillRect(0,0,2,2)});
  const path=[[-11.02,1.28],[-8.5,2.51],[-5.7,3.69],[-3.3,4.05],[-.42,4.23],
    [.39,4.25],[2,4.41],[7.4,5.74],[14,7.9],[19.8,9.45],[24.68,10.53]];
  function ribbon(a,b,ya,yb,mat,bank=false){
    const points=[],uv=[],idx=[];
    let dist=0;
    path.forEach(([z,x],i)=>{
      if(bank&&z>.4)return;
      if(i)dist+=Math.hypot(z-path[i-1][0],x-path[i-1][1]);
      points.push(...f.at(x+a,z,ya).toArray(),...f.at(bank?b:x+b,z,yb).toArray());
      uv.push(0,dist/10.6,bank?(b-x-a)/7:1,dist/10.6);
      if(i){const k=i*2;idx.push(k-2,k-1,k,k,k-1,k+1)}
    });
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    g.setIndex(idx);mat.side=THREE.DoubleSide;
    p.root.add(new THREE.Mesh(g,mat));
  }
  ribbon(-1.18,1.18,.223,.223,paving);
  ribbon(-1.28,-1.18,.137,.223,edge);


  const apron=lit('门廊的投光与淡黄划线',768,1024,g=>{
    const light=g.createRadialGradient(472,1012,20,472,1012,996);
    light.addColorStop(0,'#dfcfbf');light.addColorStop(.22,'#ba9f94');
    light.addColorStop(.52,'#846f6b');light.addColorStop(1,'#393436');
    g.fillStyle=light;g.fillRect(0,0,768,1024);
    for(let j=0;j<5;j++){
      g.fillStyle='#23171e62';g.fillRect(0,176+j*204,768,2);
      g.fillRect(145+j*311,0,1,1024);
    }
    g.fillStyle='#b891308e';
    g.fillRect(0,671,701,3);
    for(let i=0;i<4;i++)g.fillRect(41+i*211,559,3,112);
    for(let i=0;i<90000;i++){
      g.fillStyle=rand()<.5?'#e1ebfa20':'#3c25262b';
      g.fillRect(rand()*768,rand()*1024,2.5,1.5);
    }
  });
  f.face(apron,-.736,-5.387,.166,7.65,11.26,0,-PI/2);
  // In the original photograph the left side of the path is turf.
  const verge=lit('宿舍侧草坪',512,768,g=>{
    const grad=g.createLinearGradient(0,0,512,0);
    grad.addColorStop(0,'#422f24');grad.addColorStop(.055,'#2b301f');grad.addColorStop(.65,'#2e3922');grad.addColorStop(1,'#28301e');
    g.fillStyle=grad;g.fillRect(0,0,512,768);
    for(let i=0;i<46000;i++){
      g.fillStyle=rand()<.48?'#888c5647':'#0b13164b';
      g.fillRect(rand()*512,rand()*768,4,1+7*rand());
    }
  });
  verge.map.wrapS=verge.map.wrapT=THREE.RepeatWrapping;
  ribbon(1.18,12.41,.204,.148,verge,true);
  ribbon(1.18,1.21,.223,.161,verge);
  const lightSpill=lit('入口灯光',256,256,g=>{
    const haze=g.createRadialGradient(128,128,0,128,128,128);
    haze.addColorStop(0,'#fff6e235');haze.addColorStop(1,'#ecddd100');
    g.fillStyle=haze;g.fillRect(0,0,256,256);
  });
  lightSpill.blending=THREE.AdditiveBlending;
  lightSpill.transparent=true;
  lightSpill.depthWrite=false;
  f.face(lightSpill,1.35,-1.46,.23,7.32,4.71,0,-PI/2);

  // Pair of short red hydrants at the grassy edge of the crossing.
  const enamel=p.material('shop_hydrants',{color:0x7c2223,emissive:0x2b090a});
  for(const [x,z] of [[10.69,18.82],[10.97,19.73]]){
    f.tube(0xffffff,[x,z,.01],[x,z,1.079],.116,enamel);
    for(const y of [.32,.88,1.07])f.tube(0xffffff,[x,z,y-.029],[x,z,y+.029],.159,enamel);
    f.tube(0xffffff,[x-.21,z,.8],[x+.21,z,.8],.084,enamel);
    f.oval(0x892626,x,z,1.103,.138,.138,.103);
  }
  p.finish();
  for(const mesh of p.root.children)mesh.castShadow=false;
  p.root.visible=false;
  return p.root;
}
