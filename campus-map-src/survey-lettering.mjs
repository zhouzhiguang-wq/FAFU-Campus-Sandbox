// Close-range details transcribed from the December walk. Positions use the same
// frames as december-views.py and hongyi-west.py (east, north, elevation).
import { lampShift } from './survey-west-road.mjs';
import * as THREE from 'three';
import { groundPoint } from './campus-landscape.mjs';
import plan from './campus-layout.json';
import wordmark from './fafu-wordmark.json';

const { PI, sin, cos, atan2 } = Math;
const inscriptions = [
  // IMG_20261216_110027 and _110040. Flowers hide the end of each English
  // paragraph, so the transcription stops at the last complete sentence.
  {
    name: '林景润', english: 'Lin Jingrun', side: -1,
    chinese: [
      '林景润（1898-1947），福建莆田人，哈佛大学硕',
      '士，著名教育家，于1927-1946年担任福建协和大学',
      '校长，确立了“博爱、服务、牺牲”的校训，创办农科，',
      '奠定了福建农林大学办学根基。抗战期间带领师生迁',
      '校邵武，抗战胜利后又回迁福州魁岐，为学校发展呕',
      '心沥血，为我国教育事业发展作出了不可磨灭的贡献。'
    ],
    latin: [
      'Lin Jingrun (1898 - 1947), a native of Putian, Fujian, was a',
      'distinguished educator. After earning a master’s degree from',
      'Harvard University, he served as President of Fukien Christian',
      'University from 1927 to 1946. He established the university',
      'motto, “Love, Service, and Sacrifice”, and founded its agricultural',
      'programmes, laying the foundation for the subsequent',
      'development of Fujian Agriculture and Forestry University.'
    ]
  },
  {
    name: '江一真', english: 'Jiang Yizhen', side: 1,
    chinese: [
      '江一真（1915—1994），福建连城人，我国农业战线',
      '和医疗卫生界的优秀高级领导干部和著名专家。1952',
      '年8月至1956年10月，他兼任福建农学院首任院长。',
      '曾先后任福建省副省长、省长、省委副书记、省委书记、',
      '省政协主席，国家农垦部副部长、农业部代部长兼党委',
      '书记、卫生部部长兼党组书记，河北省委第二书记、省',
      '人大常委会主任，并当选中央顾问委员会委员。习近平',
      '同志评价他“始终是一位勇于战胜困难的铁汉子，敢于',
      '坚持真理的硬骨头，忠心耿耿为人民服务的好干部。”'
    ],
    latin: [
      'Jiang Yizhen (1915-1994), a native of Liancheng County,',
      'Fujian Province, was an outstanding official and expert in',
      'China’s agriculture and public health sectors. From 1952 to',
      '1956, he concurrently served as the founding President of Fujian',
      'Agricultural College. He later served in Fujian as Governor, Party',
      'Secretary, and Chairman of the Provincial Committee of the',
      'Chinese People’s Political Consultative Conference.'
    ]
  }
];

function point(origin,angle,x,y,height) {
  return new THREE.Vector3(origin.x+x*cos(angle)-y*sin(angle),height,
    origin.z-x*sin(angle)-y*cos(angle));
}

function surface(w,h) {
  const canvas=document.createElement('canvas');
  canvas.width=w;
  canvas.height=h;
  return canvas.getContext('2d');
}

function granite(record,random) {
  const c=surface(1024,1440);
  const pixels=c.createImageData(1024,1440);
  const data=pixels.data;
  for(let i=0;i<data.length;i+=4) {
    const shade=177+63*random()-39*random()-(random()<.092?83:0);
    data[i]=shade+3;
    data[i+1]=shade+1;
    data[i+2]=shade+2;
    data[i+3]=255;
  }
  c.putImageData(pixels,0,0);
  const jiang=record.side>0;
  function line(text,font,x,y,width) {
    c.font=font;
    c.save();
    c.translate(x,y);
    c.scale(width/c.measureText(text).width,1);
    c.fillStyle='#f6f2ec';
    c.fillText(text,0,1.6);
    c.fillStyle='#082421';
    c.fillText(text,0,-.8);
    c.fillStyle=jiang?'#18382f':'#104234';
    c.fillText(text,0,0);
    c.restore();
  }
  line(record.name,'bold 77px "SimSun","Songti SC",serif',402,144,220);
  record.chinese.forEach((text,i)=>{
    const pad=i===0?74:0;
    line(text,jiang?'600 36px "Microsoft YaHei",sans-serif':'600 39px "Microsoft YaHei",sans-serif',
      70+pad,218+i*(jiang?53:64),884-pad);
  });
  const baseline=jiang?724:615;
  line(record.english,'bold 45px Arial,sans-serif',367,baseline,290);
  record.latin.forEach((text,i)=>{
    const pad=i===0?68:0;
    line(text,'600 32px "Segoe UI",Arial,sans-serif',70+pad,baseline+63+i*41,
      (jiang && i===6 ? 719 : 884)-pad);
  });
  return c;
}

// The two prints stay attached to opposite sides of the pole as one walks past.
// Reuse the roof's calligraphic outlines in the small school signature.
const printsByDesign = new Map();
export function banner(emblem) {
  const key=Boolean(emblem);
  if(printsByDesign.has(key))return printsByDesign.get(key);
  const c=surface(512,768);
  printsByDesign.set(key,c);
  const bg=c.createLinearGradient(0,0,0,768);
  bg.addColorStop(0,'#8b2075');
  bg.addColorStop(.13,'#ad388a');
  bg.addColorStop(.65,'#982978');
  bg.addColorStop(1,'#ee93d6');
  c.fillStyle=bg;
  c.fillRect(0,0,512,768);
  c.strokeStyle='#70276435';
  c.lineWidth=4;
  for(let i=0;i<9;i++) {
    c.beginPath();
    c.ellipse(128,782,46+13*i,33+9*i,0,PI,PI*2);
    c.stroke();
  }
  c.fillStyle=c.strokeStyle='#fff9ff';
  c.textAlign='center';
  const x=emblem?166:72;
  for(const radius of [22,17,7]) {
    c.beginPath();
    c.arc(x,64,radius,0,2*PI);
    c.stroke();
  }
  if(!emblem) {
    c.font='bold 64px "Microsoft YaHei",sans-serif';
    [...'九秩弦歌传薪火'].forEach((s,i)=>c.fillText(s,322,101+i*84));
    [...'深耕﹃三农﹄谱华章'].forEach((s,i)=>c.fillText(s,196,[101,174,247,291,360,427,469,544,619][i]));
    return c;
  }
  c.beginPath();
  for(const ring of wordmark.contours) {
    c.moveTo(282+177*ring[0][0],84-177*ring[0][1]);
    for(const [u,v] of ring)c.lineTo(282+177*u,84-177*v);
    c.closePath();
  }
  c.fill('evenodd');
  const fade=c.createLinearGradient(90,190,421,190);
  for(const [t,col] of [[0,'#fff'],[.27,'#e2c6e4'],[.48,'#fff'],[.56,'#fff'],[.71,'#e2c6e4'],[1,'#fff']])
    fade.addColorStop(t,col);
  c.lineWidth=80;
  c.strokeStyle=fade;
  c.beginPath();
  c.arc(176,261,80,PI/2,2*PI);
  c.arc(336,261,80,PI,-PI/2,true);
  c.stroke();
  c.fillStyle=fade;
  c.fill(new Path2D('M140 367 L178 313 L226 390 L154 455 L50 455 Z'));
  c.fillStyle='#fff';
  c.font='italic bold 32px Arial';
  c.fillText('FAFU',256,476);
  c.font='bold 58px Consolas,monospace';
  c.fillText('1936',256,533);
  c.fillRect(219,549,74,3);
  c.fillText('2026',256,612);
  return c;
}

// The small batches avoid separate draws for every lamp and pot.
export function addLettering(scene,materials) {
  const root=new THREE.Group();
  root.name='图书馆碑文与校庆灯旗';
  scene.add(root);
  let seed=121611;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  function batch(name,geometry,items,context) {
    const mat=new THREE.MeshStandardMaterial({roughness:.8});
    if(context) {
      mat.map=new THREE.CanvasTexture(context.canvas);
      mat.map.colorSpace=THREE.SRGBColorSpace;
    } else mat.side=THREE.DoubleSide;
    mat.name=name;
    materials.add(mat);
    const mesh=new THREE.InstancedMesh(geometry,mat,items.length);
    mesh.name=name;
    const m=new THREE.Object3D();
    items.forEach(({center,angle,w,h,tilt=0,color},i)=>{
      m.position.copy(center);
      m.rotation.set(0,angle,tilt,'YXZ');
      m.scale.set(w,h,1);
      m.updateMatrix();
      mesh.setMatrixAt(i,m.matrix);
      if(color)mesh.setColorAt(i,new THREE.Color(color));
    });
    mesh.receiveShadow=true;
    root.add(mesh);
  }

  const leaves=[];
  const eye=new THREE.Vector3(78.423,2.16,-6.154);
  const outward=eye.clone().sub(new THREE.Vector3(39.895,6.59,-10.65)).setY(0).normalize();
  const normal=atan2(-outward.z,outward.x);
  for(const record of inscriptions) {
    const origin=point(eye,normal,-37.81,-9.38*record.side,0);
    const angle=normal-PI/2-record.side*PI/2;
    // The original raised names end at 0.369 m. Face the plinth with a
    // continuous printed front so the English name falls below the Chinese.
    batch(record.name+' · 石座生平',new THREE.BoxGeometry(1,1,.016),[
      {center:point(origin,angle,0,-.366,4.534),angle,w:.907,h:1.269}
    ],granite(record,random));

    // Five pots below each bust. Bent red bracts crown the darker, broader leaves.
    for(let pot=-2;pot<=2;pot++)for(let tier=0;tier<3;tier++)for(let i=0;i<11;i++) {
      const a=i*2.4+tier+pot*1.2;
      const d=.07+.033*random();
      const color=[0x294123,0x496029,0xb8053a,0xde1046,0xae092f,0xe11f55];
      leaves.push({
        center:point(origin,angle,pot*.217+d*cos(a),-.511+d*sin(a),4.048+tier*.064+random()*.024),
        angle:angle+a,w:.17+.037*random(),h:.062+random()*.033,
        tilt:.45*random()-(tier===0?.89:.19),
        color:color[tier===0 ? i%2 : 2+Math.floor(random()*4)]
      });
    }
  }
  const leaf=new THREE.BufferGeometry();
  leaf.setAttribute('position',new THREE.Float32BufferAttribute([
    -.42,0,0, -.07,.5,0, .24,.3,-.003, .59,-.29,0, .24,-.26,-.003,
    -.07,-.49,0, -.05,0,.015, .25,0,.007
  ],3));
  leaf.setIndex([0,6,1,1,6,7,1,7,2,2,7,3,3,7,4,4,7,5,5,7,6,5,6,0]);
  leaf.computeVertexNormals();
  batch('一品红 · 苞片',leaf,leaves);

  const prints=[[],[]];
  const north=groundPoint(plan.nodes.HYW);
  const delta=groundPoint(plan.nodes.HYS).sub(north);
  const bearing=atan2(delta.x,delta.z);
  for(const pole of [0,2,4])for(const side of [-1,1])for(const face of [-1,1]) {
    prints[side===-1?1:0].push({
      center:point(north,bearing,3.94+side*.435,-16.2-pole*18.38+(pole===0?lampShift:0)+face*.059,3.62),
      angle:bearing+(face===1?PI:0),w:.739,h:1.079
    });
  }
  const lane=plan.roads.find(r=>r.id==='RD122');
  const pts=[plan.nodes[lane.from],...lane.via,plan.nodes[lane.to]].map(p=>groundPoint(p));
  // Only the far lamp survives in the base mesh. The others now carry
  // their lettering directly on their surveyed supports.
  for(let i=pts.length-2;i<pts.length-1;i++) {
    const d=pts[i+1].clone().sub(pts[i]);
    const a=atan2(-d.z,d.x);
    const x=.32*d.length()/Math.max(1,Math.floor(d.length()/17));
    const y=i%2 ? 2.43 : -2.43;
    for(const side of [-1,1])for(const face of [-1,1]) {
      prints[side===1?1:0].push({
        center:point(pts[i],a,x+face*.035,y+side*.391,3.68),
        angle:a+face*PI/2,w:.646,h:1.11
      });
    }
  }
  prints.forEach((items,i)=>batch(i?'校庆 · 1936—2026':'校庆 · 九秩弦歌传薪火',
    new THREE.PlaneGeometry(1,1),items,banner(i)));
}
