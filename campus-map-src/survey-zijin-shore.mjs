import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {banner} from './survey-lettering.mjs';
import {leaves} from './survey-trees.mjs';
import {libraryBank,diningBank,nearBank,garagePoint,garageEnd,curve,street,walk,inlet} from './survey-zijin-lines.mjs';
import {addZijinAnnex} from './survey-zijin-annex.mjs';
import {addZijinCreek} from './survey-zijin-creek.mjs';

// At the balcony, the lane curves away behind the blue-roofed annex.
// Cross sections use positive offsets to the right in the plan.
function section(path,t){
  const p=path.getPointAt(t),d=path.getTangentAt(t);
  return (s,h)=>new THREE.Vector3(p.x-d.z*s,h,p.z+d.x*s);
}
function mesh(kit,name,mat,points,indices,color,uv){
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(points.flatMap(p=>p.toArray()),3));
  if(indices)g.setIndex(indices);
  if(uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  if(color)g.setAttribute('color',new THREE.Float32BufferAttribute(color,3));
  g.computeVertexNormals();
  const obj=new THREE.Mesh(g,mat);
  obj.name=name;obj.receiveShadow=true;kit.root.add(obj);
  return obj;
}

function strip(kit,name,path,n,profile,material,scale=1,range=[0,1]){
  const pos=[],idx=[],colors=[],uv=[];
  const [start,end]=range;
  for(let i=0;i<=n;i++){
    const t=start+(end-start)*i/n,offset=section(path,t);
    const row=profile(t);
    for(let j=0;j<row.length;j++){
      const [s,h,col=0xffffff]=row[j],q=offset(s,h);
      const k=pos.length,m=k-row.length;
      pos.push(q);colors.push(...new THREE.Color(col).toArray());
      uv.push(q.x/scale,q.z/scale);
      if(i&&j)idx.push(m-1,m,k-1,k-1,m,k);
    }
  }
  return mesh(kit,name,material,pos,idx,colors,uv);
}

function paving(kit,random,turf){
  const tile=kit.texture('zijin_granite',768,768,ctx=>{
    ctx.fillStyle='#85837f';ctx.fillRect(0,0,768,768);
    for(let j=0;j<8;j++)for(let i=0;i<6;i++){
      const v=Math.floor(165+random()*21);
      ctx.fillStyle='rgb('+v+','+v+','+(v-1)+')';
      ctx.fillRect(i*128+1,j*96+1,126.8,94.9);
    }
    const a=ctx.getImageData(0,0,768,768);
    for(let y=0;y<768;y++)for(let x=0;x<768;x++){
      const g=(random()-.5)*48+9*Math.sin(x*.049+y*.033)*Math.sin(y*.041)+4*Math.cos(y*.21+x*.1);
      for(let c=0;c<3;c++)a.data[4*(x+768*y)+c]+=g;
    }
    ctx.putImageData(a,0,0);
  },{roughness:.63,vertexColors:true});
  tile.map.wrapS=tile.map.wrapT=THREE.RepeatWrapping;
  tile.map.anisotropy=6;
  const stone=kit.material('zijin_stone_edges',{vertexColors:true});
  const asphalt=kit.texture('zijin_asphalt',256,256,ctx=>{
    const a=ctx.createImageData(256,256);
    for(let i=0;i<a.data.length;i+=4){
      const g=63+random()*42;
      a.data.set([g,g+1,g+5,255],i);
    }
    ctx.putImageData(a,0,0);
  },{roughness:.55,vertexColors:true});
  asphalt.map.wrapS=asphalt.map.wrapT=THREE.RepeatWrapping;
  // The two approaches are independent. At the library the bend starts
  // after the entrance sign. Its curb and verge stop at the parking area.
  const span=garageEnd-22.49;
  const garage=curve(Array.from({length:56},(_,i)=>garagePoint(22.49+span*i/55)));
  strip(kit,'图书馆南侧车库 · 泊车道',garage,86,()=>[
    [-3.355,-.02],[-3.355,.193],[3.355,.193],[3.355,-.02]
  ],asphalt,3.8);
  for(let u=27;u+1.115<garageEnd;u+=4.6)strip(kit,'车库前黄虚线',garage,8,()=>[
    [-.068,.202,0xe6b866],[.068,.202,0xe6b866]
  ],stone,1,[(u-1.115-22.49)/span,(u+1.115-22.49)/span]);
  const rim=kit.material('bowen_verge',{vertexColors:true,map:turf,roughness:.96});
  strip(kit,'车库岸侧树池',garage,84,t=>{
    const w=6.38-2.46*THREE.MathUtils.smoothstep(t,.68,1);
    return [[-w,.005,0x6b6547],[-w+.21,.115,0x7b8a4e],[-3.56,.203,0x798b48],[-3.56,0,0x705b3d]];
  },rim,6.4);
  strip(kit,'车库外侧石缘',garage,84,()=>[
    [-3.84,0,0x948d81],[-3.84,.255,0xaaa297],[-3.36,.255,0xafa89f],[-3.36,0,0x958e82]
  ],stone);
  const endFrame=kit.frame(...garagePoint(garageEnd));
  endFrame.box(0xa9a393,0,-.2,.129,.16,7.13,.26);

  // IMG_102907 shows a transverse white stripe at the RIGHT edge of the
  // granite path. Keep the west entrance on the restaurant side of the creek.
  const height=.133,width=3.63;
  strip(kit,'子衿西门 · 沿岸车道',street,92,t=>{
    const join=1-THREE.MathUtils.smoothstep(t,0,.164);
    const w=width+.52*join,h=height-.008*join;
    const col=new THREE.Color(0xd8d6d4).lerp(new THREE.Color(0xfff7f0),join);
    return [[-w,-.02,col],[-w,h,col],[w,h,col],[w,-.02,col]];
  },asphalt,3.8);
  const cap=street.getPointAt(1),dir=street.getTangentAt(1);
  const stop=kit.frame(cap.x,cap.z,Math.atan2(dir.z,dir.x));
  stop.box(0xb3afa1,0,0,.106,.18,7.54,.223);
  stop.box(0xe9e9e0,-.36,0,.138,.123,6.82,.008);
  // Drain slots and the short grey fixture at the end of the hedge in 102907.
  stop.box(0x393938,-.38,3.27,.14,.615,.42,.016,kit.metal);
  for(let j=0;j<10;j++)stop.box(0x77746c,-.65+j*.06,3.27,.152,.024,.4,.018,kit.metal);
  stop.box(0x515657,.41,2.53,.364,.441,.45,.71,kit.metal);
  stop.box(0x2a3031,.41,2.53,.715,.384,.395,.155);
  for(const side of [-1,1])stop.box(0x989c9a,.41+side*.129,2.53,.799,.272,.56,.056,kit.metal,0,0,-side*.206);
  const len=street.getLength();
  for(let s=5.4;s+2.86<len-1;s+=6.8)strip(kit,'黄虚线',street,6,()=>[
    [-.064,height+.008,0xf3bd43],[.064,height+.008,0xf3bd43]
  ],stone,1,[s/len,(s+2.86)/len]);
  const end=walk.getPointAt(1);
  const gate=street.getSpacedPoints(300).reduce((r,p,i)=>{
    const d=p.distanceToSquared(end);
    return d<r.d?{d,t:i/300}:r;
  },{d:Infinity}).t;
  for(const side of [-1,1]){
    strip(kit,'白边线',street,114,()=>{
      const w=side*(width-.275),h=height+.006;
      return [[w-.046,h,0xe8e7df],[w+.046,h,0xe8e7df]];
    },stone,1,[.098,1-.36/len]);
    const lip=()=>{
      const h=height+.084,w=width,c=0xa09e94;
      const row=[[w-.07,h-.11,c],[w-.07,h,c],[w+.14,h,c],[w+.14,-.01,c]];
      return side>0?row:row.reverse().map(([s,y,col])=>[-s,y,col]);
    };
    const runs=side===1?[[.142,gate-2.07/len]]:[[.085,1]];
    for(const run of runs)strip(kit,'车道路缘',street,Math.ceil((run[1]-run[0])*108),lip,stone,1,run);
  }
  // The stone band around the broad apron is continuous with the footpath.
  const patio=curve([[58.91,90.23],[61.46,71.5]]);
  const face=()=>[[0,-.01],[0,.179],[.18,.179],[.18,.182],[7.04,.182],[7.04,.179],[7.24,.179],[7.24,-.01]];
  const floor=strip(kit,'第一食堂西侧石材地坪',patio,2,face,tile,4.8);
  const uv=floor.geometry.attributes.uv;
  for(let i=0;i<uv.count;i++){
    uv.setXY(i,[0,0,.18,.18,7.04,7.04,7.24,7.24][i%8]/4.8,Math.floor(i/8)*9.45/4.8);
  }
  const dark=0x79797c;
  for(const r of [0,7.04])strip(kit,'广场深灰收边',patio,2,()=>[[r,.186,dark],[r+.2,.186,dark]],stone);
  for(const t of [0,.72,.987])strip(kit,'石材分缝',patio,1,()=>[[0,.188,dark],[7.24,.188,dark]],stone,1,[t,t+(t===.72?.0016:.009)]);
  strip(kit,'绕池步道',walk,46,t=>{
    const h=.173-.01*t,w=1.58+.32*THREE.MathUtils.smoothstep(t,.72,1);
    return [[-w,0],[-w,h],[-w+.15,h],[w-.15,h],[w,h],[w,0]];
  },tile,4.8);
  for(const side of [-1,1])strip(kit,'步道镶边',walk,46,t=>{
    const h=.177-.01*t,s=side*(1.505+.32*THREE.MathUtils.smoothstep(t,.72,1));
    return [[s-.075,h,dark],[s+.075,h,dark]];
  },stone);
  const cover=new THREE.CylinderGeometry(1,1,1,40);
  for(const [x,z,y,r] of [[64.43,78.4,.193,.335],[57.25,76.9,.036,.284],
    [56,75.46,.039,.239],[54.86,74.39,.037,.22],[59.56,94.26,.034,.33],
    [59.12,97.1,.035,.33],[58.86,100.22,.039,.31]]){
    const {shape,box}=kit.frame(x,z,.142);
    shape(cover,0x605d58,0,0,y-.019,r,r,.055,kit.metal);
    shape(cover,0x413e3a,0,0,y+.009,r*.91,r*.91,.009,kit.metal);
    for(let j=-6;j<=6;j++)box(0x68635b,0,j*r*.13,y+.016,r*2*Math.sqrt(.77-(j*.13)**2),.014,.006,kit.metal);
  }
}

function shoreline(kit,turf,surfaces,random){
  const {at,oval,tube}=kit.frame(0,0);
  const bank=kit.material('grass_bank',{vertexColors:true,map:turf,roughness:1});
  const pool=kit.material('zijin_pool',{roughness:.29,color:0x788579});
  const ring=inlet.getSpacedPoints(192).slice(0,-1);
  const face=ring.map(q=>new THREE.Vector2(q.x,q.z));
  const water=mesh(kit,'配楼东侧小池',pool,ring.map(q=>q.setY(.026)),
    THREE.ShapeUtils.triangulateShape(face,[]).flat().reverse());
  water.userData.reflectBank=true;surfaces.push(water);
  for(const path of [inlet,libraryBank,diningBank,nearBank]){
    const main=path!==inlet;
    strip(kit,main?'图书馆南岸':'临水草坡',path,main?340:192,t=>{
      if(!main && inlet.getPointAt(t).distanceTo(new THREE.Vector3(56.34,0,108.05))<1.38)
        return [0,.1,.2,.4,.6,.8].map(d=>[-.8+d,-.015,0x514834]);
      const v=.97+.038*Math.cos(138*t)+.028*Math.cos(213*t);
      const u=Math.sin(t*Math.PI*24)*.03;
      // The large channel is wound in the opposite direction to the pond.
      const row=[[-.06,.014,0x484534],[.034,.048,0x504631],[.12+u,.069,0x74683d],
        [.24+u,v*.088,0x859345],[.49,v*.076,0x98a958],[.87,-.014,0x93ac64]];
      return main?row:row.reverse().map(([s,h,c])=>[-s,h,c]);
    },bank,6.4);
  }
  // Short irregular blades break the lip of the small pond without a
  // continuous hard edging. Avoid the submerged stones near the bend.
  const grass=kit.material('zijin_bank_blades',{vertexColors:true,side:THREE.DoubleSide});
  const blades=[],tones=[];
  let seed=91;
  const noise=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  for(let j=0;j<418;j++){
    const t=(j+noise())/418,point=section(inlet,t);
    if(point(0,0).distanceTo(new THREE.Vector3(56.34,0,108.05))<1.38)continue;
    if((t>.78&&t<.934)||noise()<.18)continue;
    for(let i=0;i<8;i++){
      const origin=point(-.04-noise()*.18,.035);
      const w=at(.015*noise(),.014*noise(),0);
      const tip=origin.clone().add(at(.075*(noise()-.5),.075*(noise()-.5),.055+.131*noise()));
      blades.push(origin.clone().sub(w),origin.add(w),tip);
      const tone=new THREE.Color(noise()>.55?0x89964a:0x718639);
      tones.push(...tone.clone().multiplyScalar(.36).toArray(),...tone.toArray(),...tone.multiplyScalar(1.32).toArray());
    }
  }
  for(const bank of [libraryBank,diningBank]){
    const count=Math.ceil(bank.getLength()*4);
    for(let j=0;j<count;j++){
      const t=(j+noise())/count;
      const point=section(bank,t),p=point(0,0);
      if(p.x>41 || Math.sin(t*52)+Math.sin(t*91)<-.18)continue;
      for(let i=0;i<6;i++){
        const base=point(noise()*.31,.045);
        const root=base.clone().add(at((noise()-.5)*.22,(noise()-.5)*.31,0));
        const w=at(.023*noise(),.018*noise(),0);
        const top=root.clone().add(at(.16*(noise()-.5),.13*(noise()-.5),.105+.22*noise()));
        blades.push(root.clone().sub(w),root.add(w),top);
        const tone=new THREE.Color(noise()>.47?0x859642:0x687934);
        tones.push(...tone.clone().multiplyScalar(.49).toArray(),...tone.toArray(),...tone.multiplyScalar(1.35).toArray());
      }
    }
  }
  mesh(kit,'配楼与河岸水际短草',grass,blades,null,tones);
  const outcrop=new THREE.DodecahedronGeometry(1,0);
  for(const [x,z,r] of [[51.52,89.17,.43],[51.74,87.72,.28],[50.64,85.52,.3],
    [55.97,91.97,.31],[18,72.39,.63],[23.15,48.7,.74],[25.2,47.73,.53],
    [68.51,39.48,.514],[68.89,38.6,.322],[69.28,38.96,.218]]){
    const tall=x>65&&z<45;
    if(tall)kit.frame(x,z,random()*3).shape(outcrop,0x574f4b,0,0,r*.84,r*.58,r*.78,
      r*1.21,kit.solid,.12,.07,-.13);
    else oval(0x776e62,x,z,r*.15,r,r*.65,r*.52,random()*3,.14,-.2);
  }
  const plaque=kit.texture('zijin_pond_notice',512,312,g=>{
    g.fillStyle='#2264a2';g.fillRect(0,0,512,312);
    g.strokeStyle='#d9e7ed';g.lineWidth=7;g.strokeRect(10,10,492,292);
    g.fillStyle='#fff';g.font='bold 94px "Microsoft YaHei",sans-serif';
    g.fillText('水深危险',256,95);g.fillText('请勿靠近',256,219);
  });
  for(const [x,z,a] of [[47.26,66.68,-.72],[53.26,82.66,-2.04],[63.7,38.45,-.54]]){
    const s=kit.frame(x,z,a);
    s.box(0x315683,0,0,.731,.835,.033,.51,kit.metal);
    s.face(plaque,0,.019,.731,.835,.51);
    for(const d of [-.236,.236])s.tube(0x656561,[d,0,.01],[d,0,.57],.019);
  }
  const plumage=kit.material('zijin_dark_plumage',{color:0x211f22,roughness:.63});
  // Two long-necked dark birds on the waterline in the telephoto view.
  for(const [x,z,a] of [[32.49,64.83,-.23],[31.37,65.51,-.39]]){
    oval(0x242224,x,z,.201,.39,.193,.189,a);
    oval(0x343033,x+.096,z,.268,.302,.172,.158,a,0,.2);
    const q=kit.frame(x,z,a).at;
    const n=new THREE.CatmullRomCurve3([q(-.21,0,.21),q(-.32,0,.35),q(-.32,0,.648),q(-.415,0,.715),q(-.493,0,.668)]);
    const neck=new THREE.Mesh(new THREE.TubeGeometry(n,16,.043,7),plumage);
    kit.root.add(neck);
    const h=q(-.49,0,.674),b=q(-.595,0,.637);
    oval(0x211d22,h.x,h.z,h.y,.073,.055,.062,a);
    tube(0xbb4933,[h.x,h.z,h.y],[b.x,b.z,b.y],.028);
  }
}

function planting(kit,survey,turf,rand){
  const {tube,shape,at,box}=kit.frame(0,0);
  const tree=(x,z,h,r,s=h*.018)=>survey.trees.push({base:at(x,z,0),h,crownRadius:r,stemRadius:s});
  const leaf=leaves(rand);
  const sprays=kit.material('summer_sprays',{map:leaf,side:THREE.DoubleSide,alphaTest:.36,roughness:.91});
  const bush=kit.texture('zijin_shrub',384,192,g=>{
    g.fillStyle='#909487';g.fillRect(0,0,384,192);
    // Dense clipped foliage, including a shaded skirt beneath the sunlit tips.
    let seed=2438;
    const rnd=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
    for(let i=0;i<10700;i++){
      const v=Math.floor(123+130*rnd());
      g.fillStyle='rgb('+v+','+v+','+(v*.93)+')';
      g.beginPath();g.ellipse(384*rnd(),192*rnd(),1.2+2.7*rnd(),.68+1.19*rnd(),rnd()*6,0,6.284);g.fill();
    }
  });
  const globe=new THREE.SphereGeometry(1,16,10),plane=new THREE.PlaneGeometry();
  const green=[0x96c34e,0xc7e991],olive=[0x778452,0xabaf73],wine=[0x745765,0xce76ac];
  function tuft(x,z,y,w,d,h,colors,count=35,angle=0){
    const [base,tint]=colors;
    const foliageScale=count>40?.78:.91;
    shape(globe,base,x,z,y,w,d,h,bush,angle);
    const c=Math.cos(angle),s=Math.sin(angle);
    for(let i=0;i<count;i++){
      const a=i*2.4,t=1-1.48*rand(),r=Math.sqrt(1-t*t);
      const X=w*.99*Math.cos(a)*r,Z=d*.99*Math.sin(a)*r;
      const size=foliageScale*Math.min(.46,Math.max(.21,h*.8))*(.92+rand()*.4);
      shape(plane,tint,x+X*c-Z*s,z+X*s+Z*c,y+t*h,size,1,size,sprays,
        rand()*6.28,rand()*1.3-.63,a*.45);
    }
  }
  // Three individual shrubs between the warning sign and the apron. The
  // middle one is wider and nearly touches the turf. The others have stems.
  for(const [x,z,y,r,h,colors] of [[57.1,88.8,.92,.625,.478,olive],[58.52,86.35,.8,.961,.89,green],
    [55.9,83.8,1.01,.84,.56,olive],[57.57,73.5,.56,.91,.63,wine],[59.55,72.05,.56,.91,.59,wine]]){
    tube(0x443529,[x,z,.01],[x,z,y],.057);
    tuft(x,z,y,r*.86,r,h,colors,85);
  }
  function hedge(path,w,h,colors,red=false,low=false){
    const count=Math.ceil(path.getLength()/.43);
    for(let i=0;i<count;i++){
      const t=(i+.5)/count,p=path.getPointAt(t),d=path.getTangentAt(t);
      const a=Math.atan2(d.z,d.x),y=h*(.97+.047*rand());
      if(low){
        tuft(p.x,p.z,y*.46,.5,w*(.49+.13*rand()),y*.62,colors,32,a);
      }else{
        box(colors[0],p.x,p.z,y*.44,.5,w*.91,y*.9,bush,a);
        tuft(p.x,p.z,y*.79,.39,w*.54,y*.27,colors,16,a);
      }
      if(red)for(let k=0;k<6;k++){
        const across=(rand()-.5)*w;
        shape(plane,[0xc5754b,0xa8362e,0xd16851][k%3],
          p.x+.33*(rand()-.5)-across*Math.sin(a),p.z+.3*(rand()-.5)+across*Math.cos(a),
          y*(1.04+.07*rand()),.245,1,.188,sprays,rand()*5,.59,rand()*1.6);
      }
    }
  }
  hedge(curve([[50.77,108.68],[51.83,102.4],[52.28,95.1]]),1.54,1.09,[0x507639,0x97bf6b]);
  hedge(curve([[59.44,79.29],[55.36,77.6],[52.05,75.36],[49.01,72.67],[46.83,69.28]]),
    .77,.587,[0x6b7348,0x9c9b66],true);
  tree(57.17,73.91,5.96,1.39,.096);
  for(const [x,z,h,r] of [[32.6,111.6,9,3.31],[41.4,111.9,7.7,2.85],[48.23,111.13,6.44,2.49],
    [54.19,113.82,7.1,2.31],[59.21,114.63,6.54,2.26]])tree(x,z,h,r);

  // Bare crowns visible below the library entrance, between the footpath
  // and the near edge of the channel. The short branches leave gaps.
  for(const [x,z,h] of [[53.05,64.5,5.3],[55.38,62.1,5.84],[56.79,60.5,5.16],
    [64.67,45.84,4.37],[63.7,41.59,4.94],[68.58,43.08,4.91],[63.19,38.33,4.24],
    [67.61,35.55,3.25],[68.29,34.63,3.12],[69.51,33.23,3.96],[72.66,39,4.35],[71.9,31.79,3.21]]){
    tube(0x49342a,[x,z,.03],[x,z,h*.32],.056);
    for(let j=0;j<9;j++){
      const a=j*2.4+rand()*.36,r=.26+rand()*.79;
      const mid=[x+Math.sin(a)*r,z+Math.cos(a)*r,h*(.48+rand()*.2)];
      const fork=[x+Math.sin(a+.45)*r*.46,z+Math.cos(a+.45)*r*.46,h*(.34+.092*rand())];
      tube(0x51332b,[x,z,h*(.16+.152*rand())],fork,.031);
      tube(0x54392b,fork,mid,.019);
      for(let k=-1;k<=1;k++){
        const b=a+k*.83;
        const tip=[mid[0]+Math.sin(b)*(.26+rand()*.53),mid[1]+Math.cos(b)*(.19+rand()*.65),h*(.61+.34*rand())];
        const twig=[(mid[0]+tip[0])*.5+.127*Math.cos(a),(mid[1]+tip[1])*.5+.115*Math.sin(a),(mid[2]+tip[2])*.5];
        tube(0x44352b,mid,twig,.015,kit.solid);
        tube(0x473532,twig,tip,.011,kit.solid);
        for(let n=0;n<6;n++){
          const a=b+n*2;
          const end=[tip[0]+Math.sin(a)*(.12+.24*rand()),tip[1]+Math.cos(a)*.27,tip[2]+.14+.57*rand()];
          tube(0x574138,tip,end,.008,kit.solid);
          if(n%2===0)tube(0x493528,end,[end[0]+.21*Math.cos(a),end[1]+.17*Math.sin(a),end[2]+rand()*.26],.005,kit.solid);
        }
        const yellow=x>=67&&x<69&&z<36;
        if(rand()<(yellow?.97:x<65?.63:.17))shape(plane,yellow?0xffdf65:0xb1c266,tip[0],tip[1],tip[2],1.07,1,.94,sprays,rand()*5,.6);
      }
    }
  }
  hedge(curve([[51.5,67.16],[55.9,65.21],[60.99,63.54],[64.78,62.75]]),1.25,.68,[0xa2b859,0xfff9aa]);
  hedge(curve([[64.11,45.44],[66.24,44.51],[68.97,42.9],[71.52,41.97]]),1.16,.46,[0xb7cd75,0xffffbd],false,true);
  hedge(curve([[70.75,39.77],[72.79,38.41],[74.08,36.21]]),1.36,.324,wine,false,true);

  // Preserve the measured intervals from the junction when shortening the lane.
  for(const [s,h,r] of [[10.26,5.6,1.97],[17.29,5.36,1.96],[24.9,5.14,1.78],[29.2,5.64,1.84],
    [33.51,5.15,1.54],[41.33,5.28,1.63],[47.36,5.45,1.66]]){
    const p=section(street,s/street.getLength())(-4.84,0);
    tree(p.x,p.z,h,r,.105);
  }
  const line=[22.24,26.47,28.7,31.57,34.44,36.74].map(s=>{
    const p=section(street,s/street.getLength())(-5.52,0);return [p.x,p.z];
  });
  hedge(curve(line),.68,.48,olive);
  // The aerial shows a continuous, deeper canopy along the library side.
  // Stations are measured along this bank alone, clear of the parked bikes.
  for(const [s,h,r,off] of [[40,9.9,3.7,2.4],[44.4,11.5,4.24,4.2],[49.2,10.05,3.6,2.28],
    [53.3,11.78,4.12,4.11],[57.9,10.9,4,2.43],[62.5,12.4,4.48,4.06],[67,11,4.25,2.41],
    [71.8,11.8,4.21,3.54],[77.1,9.98,3.44,2.7],[82.6,10.1,3.44,4.04],
    [87.75,8.53,3.52,2.67],[92.9,8.1,3.2,3.41],[98,8.6,3.1,2.74],[103.1,8.9,3.31,3.23],
    [108.2,8.3,3.01,2.38],[113,7.4,2.79,2.14]]){
    const p=section(libraryBank,s/libraryBank.getLength())(off,0);tree(p.x,p.z,h,r);
  }
  // The track-side bank is broken into small groups, with grass still
  // visible between the trunks and the water towards the stone staircase.
  for(const [x,z,h,r] of [[-40.8,76.68,6.72,2.66],[-34.5,77.24,6.18,2.43],
    [-29.2,76.47,6.82,2.68],[-21.7,76.02,5.94,2.23],[-16.43,76.79,6.42,2.54],
    [-11.85,77.03,6.73,2.65],[-4.44,78.7,6.91,2.81],[1.64,79.63,6.35,2.62]]){
    tree(x,z,h,r);
  }
  // Light chartreuse, drooping foliage breaks up the dark tree line.
  const willow=at(57.42,28.34,.22);
  tube(0x52442d,[willow.x,willow.z,0],[willow.x,willow.z,5.71],.121);
  for(let i=0;i<11;i++){
    const a=i*2.4,d=i?1.22:0;
    const x=willow.x+d*Math.cos(a),z=willow.z+d*Math.sin(a),y=5.53+rand()*1.51;
    tube(0x574632,[willow.x,willow.z,3.8],[x,z,y],.044);
    tuft(x,z,y,.94,.89,.99,[0xd1cd41,0xffff82],39);
    for(let j=0;j<7;j++)shape(plane,0xfff691,x+.62*Math.sin(j),z+.62*Math.cos(j),y-1,.86,1,2.68,sprays,j,.07,3.16);
  }
}

function lights(kit,survey){
  const flags=[0,1].map(i=>{
    const map=new THREE.CanvasTexture(banner(i).canvas);map.colorSpace=THREE.SRGBColorSpace;
    return kit.material('zijin_banner',{map,side:THREE.DoubleSide});
  });
  for(const [distance,flag] of [[21.6,true],[street.getLength()-.48,false]]){
    const t=distance/street.getLength();
    const p=section(street,t)(-4.08,0),d=street.getTangentAt(t);
    const {tube,box,at,face}=kit.frame(p.x,p.z,Math.atan2(d.z,d.x));
    const stem=0xcbcccb;
    tube(stem,[0,0,0],[0,0,6.13],.069);
    tube(stem,[0,0,.04],[0,0,.38],.122);
    let last=[0,0,6.13];
    for(let j=1;j<=7;j++){
      const a=j*Math.PI/15,next=[0,.98*(1-Math.cos(a)),6.13+.98*Math.sin(a)];
      tube(stem,last,next,.053);last=next;
    }
    box(0x485154,0,1.32,7.13,.254,.95,.089,kit.metal);
    box(0xeae9de,0,1.32,7.08,.221,.85,.03,kit.lamp);
    survey.heads.push(at(0,1.32,7.04));
    if(flag)for(let j=0;j<2;j++){
      const s=j?1:-1;
      face(flags[j],0,s*.456,3.21,.79,1.18,Math.PI/2);
      for(const h of [2.61,3.81])tube(stem,[0,0,h],[0,s*.89,h],.022);
    }
  }
}

export function addZijinShore(scene,materials,survey,turf,surfaces){
  const kit=parts(scene,materials,'子衿餐厅西台 · 配楼小池与图书馆南岸');
  let seed=510472;
  const random=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  addZijinAnnex(kit,kit.frame(36.652795,97.425327,.16295),20.992646,15.790309);
  paving(kit,random,turf);
  shoreline(kit,turf,surfaces,random);
  planting(kit,survey,turf,random);
  lights(kit,survey);
  addZijinCreek(kit,survey,turf,surfaces,random,{section,mesh,strip});
  kit.finish();
}
