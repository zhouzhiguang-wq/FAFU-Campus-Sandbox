import * as THREE from 'three';
import {schoolSeal} from './survey-seal.mjs';
import {curve} from './survey-zijin-lines.mjs';
import {minxuePalms} from './survey-minxue-palm.mjs';

// VID_155518: the thin stone walk is on the road side of the brook.
// The community entrance is a separate, wider crossing of the same brook.
// Coordinates are world metres after P04's east-grid adjustment.
function rainGarden(kit,survey,turf,surfaces,rnd,{section,strip,mesh}){
  const {box,oval,tube,at}=kit.frame(0,0);
  const brook=curve([[55.36,106.94],[56.62,109.64],[59.44,110.94],[65.9,111.29],
    [74.95,112.85],[85.5,115.67],[96.36,118.55],[105.72,120.61],[115.3,124.7],
    [120.38,129.62],[121.23,136.27],[122.26,141.11],[125.16,143.47],
    [129.74,141.79],[134.23,134.91],[140.3,132.87]]);
  const mud=kit.material('zijin_verge',{map:turf,vertexColors:true,roughness:.95});
  const pool=kit.material('zijin_pool',{color:0x71725a,roughness:.27});
  const width=t=>(1.12+.22*Math.sin(29*t)+.14*Math.sin(39*t)+.06*Math.sin(118*t))*
    (.9+THREE.MathUtils.smoothstep(t,.55,.75)*.31)*Math.min(1,13*Math.sqrt(1-t));
  const water=strip(kit,'子衿南侧 · 浅溪回弯',brook,204,t=>[[-width(t),.029],[width(t),.029]],pool);
  water.userData.reflectBank=true;
  surfaces.push(water);
  // The bend below the palms is a shallow, sparsely planted cut.
  // Exposed bank here contrasts with dense long leaves by the pool.
  const blades=[],colors=[];
  const bankRand=(()=>{let s=155518;return ()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)})();
  for(let i=0;i<1200;i++){
    const t=.018+.132*bankRand(),sign=i%4===0?1:-1;
    const u=bankRand(),p=section(brook,t)(sign*(width(t)+.039+u*.92),.046+u*.222);
    const h=.133+bankRand()*.39;
    for(let j=0;j<3;j++){
      const a=bankRand()*6.283,d=at(Math.sin(a),Math.cos(a),0),w=at(.031*Math.cos(a),-.031*Math.sin(a),0);
      const q=p.clone().addScaledVector(d,.112).setY(p.y+h*.79);
      const b=p.clone().addScaledVector(d,.247).setY(p.y+h);
      const l=q.clone().sub(w),r=q.clone().add(w);
      blades.push(p,r,l,l,r,b);
      const tint=new THREE.Color([0x425928,0x74873a,0x607c2d,0x8ca347][i%4]);
      for(const f of [.29,.71,.69,.69,.71,1.12])colors.push(...tint.clone().multiplyScalar(f).toArray());
    }
  }
  for(const side of [-1,1]){
    strip(kit,'泥岸与微坡草地',brook,204,t=>{
      const w=width(t),rise=.36+.09*Math.sin(17*t)+.044*Math.cos(t*137);
      const end=Math.min(1,t*15,28*(1-t));
      const bare=THREE.MathUtils.smoothstep(t,.51,.63)*(1-THREE.MathUtils.smoothstep(t,.77,.93));
      const row=[[w-.08,.004,0x534731],[w+.1,.057,0x5c4935],[w+.48,.151,bare>.27?0x745135:0x836e4b],
        [w+1.01,.28,bare>.42?0x876040:0x8f844c],[w+1.72,rise,bare>.57?0x918455:0x87a951],[w+2.31,rise*.69,0xa7b459],
        [w+3.47,-.015,0x96a652]].map(([d,y,col])=>[side*d*end,y*end,col]);
      return side<0?row.reverse():row;
    },mud,5.8);
    for(let j=0;j<375;j++){
      const t=.038+.94*(j+rnd())/375;
      if(Math.sin(87*t)*Math.cos(35*t)<-.23||rnd()<.41)continue;
      const offset=section(brook,t),p=offset((width(t)+rnd()*.43-.08)*side,.025);
      const straw=t>.62&&t<.83;
      for(let k=0;k<7;k++){
        const a=k*2.4+rnd(),r=.096+rnd()*.27,h=.2+rnd()*(straw?.17:.52);
        const bend=at(Math.sin(a)*r,Math.cos(a)*r,0),w=at(.041*Math.cos(a),-.041*Math.sin(a),0);
        const mid=p.clone().addScaledVector(bend,.32).setY(h*.66);
        const top=p.clone().add(bend).setY(h);
        const l=mid.clone().sub(w),b=mid.clone().add(w);
        blades.push(p,b,l,l,b,top);
        const col=new THREE.Color(straw?(k%2?0x87643b:0x6f6439):(k%2?0x80a838:0xb2be52));
        for(const f of [.32,.92,.68,.68,.92,1.32])colors.push(...col.clone().multiplyScalar(f).toArray());
      }
    }
  }
  mesh(kit,'子衿浅溪 · 挺水叶簇与残茎',kit.material('creek_blades',
    {side:THREE.DoubleSide,vertexColors:true}),blades,null,colors);
  // Cross the apron at the three granite blocks, continuing towards Qunji.
  const approach=curve([[76.87,107.51],[74.92,114.08],[71.21,126.27],[65.44,142.88]]);
  const stone=kit.material('zijin_wet_stone',{vertexColors:true,roughness:.48});
  strip(kit,'社区门前石桥与坡道',approach,50,t=>{
    const w=2.81+.18*Math.cos(t*3.14),h=.154+.386*THREE.MathUtils.smoothstep(t,0,.09)*(1-THREE.MathUtils.smoothstep(t,.3,1));
    return [[-w,-.01,0x666058],[-w,h,0x82817f],[w,h,0x82817f],[w,-.01,0x666058]];
  },stone);
  for(const s of [-1,1])strip(kit,'灰石压边',approach,50,t=>{
    const u=s*(2.77+.18*Math.cos(t*3.14)),h=.154+.386*THREE.MathUtils.smoothstep(t,0,.09)*(1-THREE.MathUtils.smoothstep(t,.3,1));
    return [[u-.09,h-.07,0x575754],[u-.09,h+.106,0xa6a6a0],[u+.09,h+.106,0x94938f],[u+.09,h-.07,0x595856]];
  },stone,1,[0,.98]);
  const walk=curve([[50.9,115.3],[58,116.08],[67.2,117.53],[77,119.44],[86.3,121.96],[96.7,125.09],[104.4,127.47]]);
  for(let j=0;j<83;j++){
    const t=j/82,p=walk.getPointAt(t),d=walk.getTangentAt(t);
    if(p.x>69.8&&p.x<76.4)continue;
    box([0x686961,0x6b6c6a,0x71736e][j%3],p.x,p.z,.046,.624,1.55,.124,kit.solid,Math.atan2(d.z,d.x)+.013*rnd());
  }
  const hedge=kit.material('zijin_hedge',{map:turf,roughness:.88});
  for(const [x,z,a,length,h,c] of [[52.87,113.66,.19,4.7,.84,0x527829],[65.8,104.65,.17,7.7,.99,0x567629],
    [89.3,100,.17,6.45,.49,0x41661e],[120.6,105.8,.17,5.2,.79,0x813442]]){
    const f=kit.frame(x,z,a);
    f.box(c,0,0,h*.48,length,1.29,h,hedge);
    for(let j=0;j<length*3;j++)f.oval(c,j/3-length/2,.13*rnd(),h*.84,.47,.754,.22+rnd()*.08);
  }
  const f=kit.frame(79.984,96.996,.16862);
  f.box(0x706f6b,-8.37,3.46,.064,5.7,5.93,.134);
  f.box(0x706f6b,3.95,2.61,.069,2.06,4.98,.134);
  f.box(0x706f6b,-1.52,10.82,.08,6.4,1.19,.151);
  minxuePalms(kit,kit.frame(0,0,0,-.16),[[128.1,105.96,8.5,[]],[131.05,108.8,8.98,[]],[134.7,110.01,7.82,[]]]);
  for(const [x,z,r] of [[133.8,138.92,.42],[131.87,142.6,.34],[129.6,145.3,.31],[138.5,136.09,.43]]){
    oval(0x74716a,x,z,.14,r,r*.83,r*.67,r*7);
  }
  for(const [x,z] of [[81,128.39],[103.09,131.63],[127.6,148.75],[92,111.38]]){
    tube(0x555451,[x,z,.006],[x,z,.068],.41);
    tube(0x3b3c37,[x,z,.065],[x,z,.072],.34);
    for(let j=-3;j<=3;j++)box(0x60615a,x,z+j*.082,.074,.44,.024,.009,kit.metal);
  }
}

// Three black swans seen together at 00:10–00:22. The white wing tips and
// red bill with a pale band remain legible at the height of the roadside path.
function swans(kit){
  const ink=0x202027;
  for(const [x,z,a,lift] of [[112.42,131.57,.36,.29],[113.53,132.54,-.72,.04],[114.78,130.88,1.04,.73]]){
    const {oval,tube}=kit.frame(x,z,a);
    oval(ink,0,0,.352,.361,.182,.186);
    oval(ink,-.31,0,.418,.198,.13,.086,0,0,-.38);
    for(const s of [-1,1]){
      const v=s*.094;
      tube(0x303235,[-.052,v,.266],[.044,v,.026],.022);
      oval(0x3d3f3b,.094,v,.019,.088,.041,.017);
      oval(0xe2dfd5,-.204,s*.134,.342,.168,.035,.045,0,0,-.23);
      for(let i=0;i<5;i++)oval(0x2f2d31,-.18+.055*i,s*.134,.412,.154,.062,.087,0,0,-.37);
    }
    const p=new THREE.CatmullRomCurve3([
      new THREE.Vector3(.23,.344,0),new THREE.Vector3(.374,.49,.022),
      new THREE.Vector3(.533-.16*lift,.49+.36*lift,.043),
      new THREE.Vector3(.737-.365*lift,.203+lift,.099),
      new THREE.Vector3(.779-.297*lift,.105+lift,.146)]);
    const neck=p.getPoints(21);
    for(let i=1;i<neck.length;i++){
      const point=q=>[q.x,q.z,q.y];
      tube(ink,point(neck[i-1]),point(neck[i]),.038+.032*Math.exp(-i*.26),kit.solid);
    }
    const q=neck.at(-1),u=q.x,v=q.z,h=q.y;
    oval(ink,u,v,h,.081,.049,.056);
    for(const s of [-1,1])oval(0x0e0e11,u+.026,v+s*.048,h+.014,.009,.006,.009);
    const tip=i=>[u+.043+i*.11,v,h-.009-i*(.07-.064*lift)];
    tube(0xb53431,tip(0),tip(.72),.023);
    tube(0xe5dcbe,tip(.72),tip(.86),.019);
    tube(0x932a23,tip(.86),tip(1),.016);
  }
}

function gallery(kit,road){
  const {box,tube,face,shape}=road;
  const title=kit.texture('medal_heading',128,1024,g=>{
    g.fillStyle='#6a462f';g.fillRect(0,0,128,1024);
    g.font='bold 107px KaiTi,STKaiti,serif';g.fillStyle='#e2bb98';
    Array.from('共和国勋章人物').forEach((s,i)=>g.fillText(s,64,73+i*126));
  });
  // Stylised silhouettes instead of copying faces or guessing biographies
  // from moving footage. Five separate inset panels per timber frame.
  const art=kit.texture('medal_displays',1280,352,g=>{
    for(let i=0;i<5;i++){
      g.save();g.translate(i*256,0);
      const shade=g.createLinearGradient(0,0,0,352);
      shade.addColorStop(0,'#1b2825');shade.addColorStop(.53,'#424038');shade.addColorStop(1,'#8f2118');
      g.fillStyle=shade;g.fillRect(0,0,256,352);
      const circle=(x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,2*Math.PI);g.fill()};
      circle(33,32,14,14,'#d7ab62');circle(33,32,10,10,'#913d23');
      const fill=(path,col)=>{g.fillStyle=col;g.fill(new Path2D(path))};
      g.save();
      g.translate(i%2?252:0,0);g.scale(i%2?-1:1,1);
      const suit=['#48413a','#69594b','#383e3d','#666d71','#263c52'][i];
      const skin=g.createLinearGradient(78,40,168,150);
      skin.addColorStop(0,'#71675a');skin.addColorStop(1,'#b79c78');
      fill('M91 107L86 148Q39 163 27 194L22 235L221 238L214 181L155 149L145 114Z',suit);
      fill('M94 147L124 161L149 144L129 224Z','#d7d4c7');
      fill('M116 167L133 166L136 216L126 227L119 212Z','#702427');
      fill('M72 158L90 148L125 226L68 190L79 179L63 173Z M154 146L186 167L164 178L179 190L132 222Z','#303336');
      fill('M95 113 Q77 78 97 49 Q118 23 153 41 Q171 49 169 75 L178 95 L168 100 L163 127 Q159 136 144 135 L145 149 L123 166 L96 143Z',skin);
      fill('M99 110 Q71 81 88 49 Q113 14 154 35 L168 51 L138 50 Q127 66 112 69 L105 96Z',i%3?'#98978e':'#706859');
      if(i===4)fill('M75 64 Q114 -2 162 41L175 66L198 72L80 76Z','#344a64');
      if(i===1||i===3){g.lineWidth=3;g.strokeStyle='#343d3b';g.stroke(new Path2D('M108 80L139 84Q153 104 166 82L173 80'))}
      g.restore();
      for(let j=0;j<3;j++){
        g.fillStyle=['#d79266','#c35f3e','#922819'][j];
        g.beginPath();g.moveTo(0,209+j*9);g.quadraticCurveTo(123,261+j*9,256,200+j*9);
        g.lineTo(256,352);g.lineTo(0,352);g.fill();
      }
      g.font='bold 23px KaiTi,serif';g.fillStyle='#ffe2ac';g.fillText('共和国勋章',128,296);
      g.restore();
    }
  });
  const wood=kit.texture('display_oak',128,256,g=>{
    g.fillStyle='#b8a088';g.fillRect(0,0,128,256);
    for(let j=0;j<129;j++){
      g.strokeStyle=j%4?'#62390833':'#ffe6cd69';g.beginPath();g.moveTo(j,0);
      g.quadraticCurveTo(j+Math.cos(j*.21)*3,96,j,256);g.stroke();
    }
  });
  const post=0xad8c6d;
  for(const [u,v] of [[8.11,-6.35],[-9.83,-5.72]]){
    for(const s of [-1,1]){
      box(post,u+s*2.978,v,1.43,.52,.24,2.86,wood);
      box(0x5d4330,u+s*2.978,v,.046,.574,.288,.087);
      face(title,u+s*2.978,v+.124,1.72,.263,2.023);
      tube(0x50443c,[u+s*1.22,v-.08,1.02],[u+s*1.22,v-1.28,.02],.027);
    }
    box(post,u,v,1.79,5.54,.143,1.575,wood);
    face(art,u,v+.077,1.79,5.438,1.467);
    for(let i=1;i<5;i++)box(post,u-2.719+1.0876*i,v+.081,1.79,.067,.071,1.515,wood);
  }
  const guide=kit.texture('zijin_direction',768,1920,g=>{
    g.scale(1.5,1.5);
    const white='#fffef6',green='#167241';
    g.fillStyle='#f5f5ef';g.fillRect(0,0,512,1280);
    g.fillStyle=green;g.fillRect(0,0,512,193);g.fillRect(0,589,512,236);g.fillRect(0,946,512,334);
    g.fillStyle='#bb8551';g.fillRect(0,188,512,5);
    g.fillStyle=white;g.font='bold 44px KaiTi,serif';g.fillText('福建农林大学',256,128);
    g.font='11px Arial,sans-serif';g.fillText('FUJIAN AGRICULTURE AND FORESTRY UNIVERSITY',256,165);
    const arrow=(y,path,inverse=false)=>{
      g.fillStyle=inverse?white:green;g.fillRect(15,y,55,55);
      g.save();g.translate(15,y);
      g.strokeStyle=inverse?green:white;g.lineWidth=4;g.lineJoin='round';
      g.stroke(new Path2D(path));g.restore();
    };
    arrow(214,'M6 42 H35 V10 M20 25 L35 10 L50 25');
    arrow(616,'M48 43 H18 V10 M4 24 L18 10 L33 24',true);
    arrow(856,'M6 28 H47 M30 10 L47 28 L30 46');
    arrow(979,'M28 5 V48 M9 30 L28 48 L46 30',true);
    g.textAlign='left';
    const word=(x,y,cn,en,w=134)=>{
      g.fillStyle=y<589||y>825&&y<946?'#1f332c':white;
      g.font='bold 23px "Microsoft YaHei",sans-serif';g.fillText(cn,x,y,w);
      g.font='13px Arial,sans-serif';g.fillText(en,x,y+22,w);
    };
    const places=[
      [89,226,'敏学园','Minxue Building'],[225,226,'侯官环路','Houguan Ring Road'],[388,226,'东广场','East Plaza',106],
      [89,288,'子衿餐厅','Zijin Canteen'],[242,288,'超市','Supermarket'],[388,288,'医务室','Infirmary',106],
      [89,350,'青云桥','Qingyun Bridge'],[300,350,'博文图书馆','Bowen Library',191],
      [89,412,'观澜报告厅','Guanlan Auditorium',181],[300,412,'汇智报告厅','Huizhi Lecture Hall',185],
      [89,474,'仁德楼','Rende Building'],[216,474,'安邦桥','Anbang Bridge'],[341,474,'庄启程楼','Chong Kee Ting Building',162],
      [89,536,'北广场','North Plaza'],[222,536,'北门','North Gate'],
      [89,626,'弘毅田径场','Hongyi Athletic Field',193],[314,626,'弘毅文体馆','Hongyi Gymnasium',182],
      [89,699,'弘毅篮排球场','Hongyi Basketball & Volleyball Courts',220],[314,699,'梧桐餐厅','Wutong Canteen',181],
      [89,771,'鹤鸣苑','Heming Student Dormitory',200],
      [89,875,'医务室','Infirmary'],[217,875,'鹿鸣苑⑤⑥⑦⑧','Luming Student Dormitory',260],
      [89,989,'鹿鸣苑①②③④','Luming Student Dormitory',256],
      [89,1064,'快递服务中心','Express Service Center',203],[366,1064,'景艺楼','Jingyi Building',130],
      [89,1141,'国家甘蔗工程技术研究中心基地','National Engineering Research Center of Sugarcane Research Base',412],
      [89,1217,'南门','South Gate']
    ];
    for(const p of places)word(...p);
  });
  box(0xb1b2ac,4.17,-6.41,1.228,.879,.103,2.456,kit.metal,.25);
  face(guide,4.155,-6.35,1.3,.86,2.245,.25);
  schoolSeal(kit,shape,4.15,-6.34,2.318,.154,.25,true,'zijin_sign_seal');
  const garage=kit.texture('garage_arrow',256,352,g=>{
    g.fillStyle='#155296';g.fillRect(0,0,256,352);
    g.strokeStyle=g.fillStyle='#f5f5f3';g.lineWidth=5;g.strokeRect(6,6,244,340);
    g.font='bold 54px sans-serif';g.fillText('车库入口',128,284);
    g.lineWidth=21;g.beginPath();g.moveTo(84,218);g.lineTo(84,97);g.lineTo(184,97);
    g.moveTo(145,58);g.lineTo(190,97);g.lineTo(145,136);g.stroke();
  });
  box(0x767876,-.05,-5.08,2.797,.049,.615,.86,kit.metal);
  face(garage,-.019,-5.08,2.797,.596,.839,-Math.PI/2);
  box(0x5b5952,1.84,-5.63,.026,.82,.6,.082);
  for(let i=-4;i<5;i++)for(let j=-3;j<4;j++)box(0x737067,1.84+i*.085,-5.63+j*.081,.071,.062,.058,.013);
}

function roadside(kit,road,survey,rnd){
  const {box,tube,face,at}=road;
  const tree=(u,v,h,r)=>survey.trees.push({base:at(u,v,0),h,crownRadius:r,stemRadius:h*.017});
  for(const u of [-49,-42,-32,-26.4,-20,-14.4,-8.6,-3.3,3.06,8.69,14.71,20.04,26.34,32.68,38.24]){
    tree(u,u<0?-7.3:-8.1,7.76+rnd(),2.74+rnd()*.5);
  }
  // Pollarded, nearly leafless shrubs on the stream side of the avenue.
  for(const [u,v] of [[-48,-12],[-41,-12.4],[-31,-12.6],[-24,-13],[-18,-13.8],[-11,-13.6],
    [-5,-13],[1,-13.43],[5,-13.4],[9,-14.03],[12.5,-15.7],[14.9,-18.3],[17.1,-21.5]]){
    tube(0x584632,[u,v,.01],[u,v,1.33],.054,kit.solid);
    for(let k=0;k<7;k++){
      const a=k*2.4,c=Math.cos(a),s=Math.sin(a);
      const mid=[u+.31*c,v+.31*s,1.73+rnd()*.34];
      tube(0x634330,[u,v,1+rnd()*.31],mid,.026,kit.solid);
      for(let m=-1;m<=1;m++){
        const tip=[u+.72*c+.26*m,v+.71*s-.13*m,2.38+rnd()*.62];
        tube(0x584233,mid,tip,.013,kit.solid);
        tube(0x604432,tip,[tip[0]+.17*s,tip[1]-.19*c,tip[2]+.28],.007,kit.solid);
      }
    }
  }
  // Slotted drains interrupt the painted edge. The pole behind the first
  // display carries the right-turn garage sign seen at 00:36.
  for(const [u,len,v] of [[-21.07,28.7,-3.37],[22.12,40.21,-4.09]]){
    box(0x4d4c4c,u,v-.44,.151,len,.235,.168);
    box(0xeae6d6,u,v,.129,len,.113,.008);
  }
  for(const u of [-32.2,-17,1.1,15.33,31.24]){
    const v=u<0?-3.2:-4;
    box(0x282929,u,v,.136,.611,.444,.012);
    for(let i=-4;i<=4;i++)box(0x50514e,u+.061*i,v,.145,.022,.432,.016,kit.metal);
    box(0x585753,u,v,.154,.6,.028,.008,kit.metal);
  }
  for(let j=0;j<9;j++)box(0xd8d5c5,-15.07,-3.12+j*.767,.136,2.48,.389,.011);
  box(0xe5e1d2,-25.7,-1.68,.135,2.83,.132,.019);
  for(const s of [-1,1])box(0xe1dece,-26.76,-1.68+s*.183,.137,.821,.149,.017,kit.solid,s*.49);
  for(const [u,v,id] of [[20.65,-5.23,'D27'],[-.15,-5.08,'D28'],[-27.5,-4.78,'']]){
    tube(0xe0dfdb,[u,v,0],[u,v,6.57],.081);
    tube(0xdeddd8,[u,v,.02],[u,v,.28],.114);
    let q=[u,v,6.57];
    for(let i=1;i<=7;i++){
      const a=i*Math.PI/14,p=[u,v+1-Math.cos(a),6.57+Math.sin(a)];
      tube(0xd4d4cf,q,p,.051);q=p;
    }
    box(0xa3a7a7,u,v+1.34,7.57,.26,.849,.1,kit.metal);
    box(0xf1eee6,u,v+1.34,7.501,.218,.78,.041,kit.lamp);
    survey.heads.push(at(u,v+1.34,7.45));
    if(id){
      const code=kit.texture('qunji_pole',64,192,g=>{
        g.fillStyle='#e1e3de';g.fillRect(0,0,64,192);g.fillStyle='#252d35';g.font='bold 42px sans-serif';
        Array.from(id).forEach((s,j)=>g.fillText(s,32,j*64+32));
      });
      face(code,u,v+.083,1.108,.084,.252);
    }
  }
  // Fallen ochre leaves share one lightweight triangle batch.
  const leaf=new THREE.CircleGeometry(1,6);
  for(let i=0;i<321;i++){
    const u=-49+rnd()*89,v=-(u>0?5.26:4.21)-rnd()*9;
    if((u>-40&&u<-33)||(u>20&&u<31&&v<-8))continue;
    road.shape(leaf,[0xafa15a,0x9e773a,0xb59e5b,0x805134][i%4],u,v,.021+rnd()*.014,
      .055+rnd()*.067,1,.033,kit.solid,6*rnd(),-Math.PI/2);
  }
}

function parking(kit,road,rnd){
  const tire=new THREE.TorusGeometry(.175,.045,5,15);
  const rounded=new THREE.SphereGeometry(1,8,5);
  const steel=0xb7bdbc,ink=0x202126;
  function bike(x,z,y,angle,c,covered=false){
    const f=kit.frame(x,z,angle,y);
    const oval=(color,u,v,h,w,d,t,angle,pitch,roll)=>f.shape(rounded,color,u,v,h,w,d,t,kit.solid,angle,pitch,roll);
    for(const u of [-.52,.52]){
      f.shape(tire,0x15171a,u,0,.22,1,1,1,kit.solid);
      f.tube(steel,[u,-.053,.22],[u,.053,.22],.127);
      f.tube(ink,[u,-.069,.22],[u,.069,.22],.077);
      f.tube(ink,[u,0,.22],[u*.71,0,.56],.047);
    }
    f.box(ink,0,0,.276,.94,.345,.12);
    oval(c,-.38,0,.48,.384,.204,.17);
    oval(ink,-.314,0,.666,.387,.229,.089);
    oval(c,.411,0,.648,.117,.183,.333,0,0,.171);
    oval(0xe2e2cd,.498,0,.888,.048,.094,.065);
    oval(0xba3531,-.726,0,.489,.057,.117,.042);
    f.box(0x497d70,-.72,0,.398,.029,.213,.098);
    f.tube(ink,[.403,0,.78],[.345,0,1.019],.04);
    f.tube(ink,[.345,-.325,1.019],[.345,.325,1.019],.027);
    for(const s of [-1,1]){
      f.tube(ink,[.345,.173*s,1.019],[.419,.277*s,1.174],.013);
      oval(steel,.424,.283*s,1.19,.026,.069,.043);
      if(covered){
        f.tube(ink,[.35,s*.19,1.04],[.619,s*.32,1.584],.015);
        f.tube(ink,[-.579,s*.196,.63],[-.677,s*.324,1.588],.015);
      }
    }
    if(covered)f.oval(0x495773,-.064,0,1.656,.872,.462,.148);
  }
  bike(71.27,98.75,.134,2.94,0x373940,true);
  bike(71.49,99.54,.134,3.32,0x292f33,true);
  bike(78.03,100.38,.155,1.68,0xe4e2d7);
  bike(80.77,100.94,.155,1.85,0x252b34);
  for(let i=0;i<43;i++){
    const u=-48.5+i*.936+(i>12?.54:0);
    const p=road.at(u,4.979+.21*rnd(),.196);
    bike(p.x,p.z,p.y,1.65+.35*rnd(),[0x283336,0xd2d2c9,0x282731,0x524c49,0x292d32,0x54453f][i%6]);
  }
}

export function addZijinCreek(kit,survey,turf,surfaces,random,geometry){
  const road=kit.frame(102.52,153.19,.176);
  rainGarden(kit,survey,turf,surfaces,random,geometry);
  swans(kit);
  gallery(kit,road);
  roadside(kit,road,survey,random);
  parking(kit,road,random);
}
