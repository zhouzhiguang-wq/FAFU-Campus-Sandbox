import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {identifyPanes} from './survey-light.mjs';
import {bowenBush} from './survey-bowen-leaves.mjs';
import {banner} from './survey-lettering.mjs';
import {streetlight} from './survey-minxue-fire.mjs';
import {addSouthPortal} from './survey-south-portal.mjs';
import {addSouthPlaza} from './survey-south-plaza.mjs';
import {addParcelShop} from './survey-parcel.mjs';
import {jingyiStreet} from './survey-jingyi-street.mjs';
import {ox,oz,angle,world} from './survey-south-line.mjs';

const PI=Math.PI,gold=0xf4c332,white=0xeae9e0,curb=0xe4ad2f;
function finish(kit){
  kit.finish();
  kit.root.position.set(ox,0,oz);
  kit.root.rotation.y=-angle;
  kit.root.updateMatrixWorld(true);
  kit.root.traverse(mesh=>{if(mesh.isMesh)identifyPanes(mesh)});
  return kit.root;
}
function paving(kit,type){
  const red=type==='brick',pervious=type==='grid';
  let seed=496;
  const next=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const m=kit.texture('parcel_'+type,512,512,c=>{
    c.fillStyle=red?'#62483e':pervious?'#625e5a':'#a19d96';
    c.fillRect(0,0,512,512);
    const h=red?16:32;
    for(let i=0;i<512/h;i++){
      for(let j=-1;j<16;j++){
        const x=j*32+(red&&i%2?16:0),y=i*h;
        const r=next()*15;
        c.fillStyle=red?'rgb('+(122+r)+','+(62+r)+','+(49+r)+')':
          pervious?'rgb('+(137+r)+','+(131+r)+','+(121+r)+')':'rgb('+(187+r)+','+(182+r)+','+(174+r)+')';
        c.fillRect(x,y,30.8,h-1.2);
        if(pervious){
          c.fillStyle='#4a463f';c.beginPath();
          c.arc(x+15,y+15,8.35,0,PI*2);c.fill();
        }
      }
    }
    for(let j=0;j<22500;j++){
      c.fillStyle=j%2?'#fff2':'#0002';
      c.fillRect(next()*512,next()*512,1.54,1.26);
    }
  },{roughness:.72});
  m.map.wrapS=m.map.wrapT=THREE.RepeatWrapping;
  m.bumpMap=m.map;m.bumpScale=.006;
  return m;
}

function streets(kit,survey,turf){
  const f=kit.frame(0,0),{box,face,tube,oval,shape}=f;
  const bush=bowenBush(kit,f);
  const asphalt=kit.material('qs_asphalt_south',{roughness:.84});
  const green=kit.material('qs_turf_south',{map:turf});
  const brick=paving(kit,'brick'),grid=paving(kit,'grid'),concrete=paving(kit,'slabs');
  const tree=(u,v,h,r,base=0)=>{
    const [x,z]=world(u,v);
    survey.trees.push({base:new THREE.Vector3(x,base,z),h,crownRadius:r,stemRadius:.018*h});
  };
  // Batch the visible top faces per surface. Texture coordinates are metres,
  // independent of the direction and length of each strip.
  const surfaces=new Map();
  function surface(mat,color,outline,y,unit=4){
    if(!surfaces.has(mat))surfaces.set(mat,{pos:[],uv:[],rgb:[]});
    const {pos,uv,rgb}=surfaces.get(mat),tint=new THREE.Color(color);
    const faces=THREE.ShapeUtils.triangulateShape(outline.map(([x,z])=>new THREE.Vector2(x,-z)),[]);
    for(const tri of faces)for(const k of tri){
      const [x,z]=outline[k];
      pos.push(x,typeof y==='function'?y(x,z):y,z);uv.push(x/unit,-z/unit);
      rgb.push(tint.r,tint.g,tint.b);
    }
  }
  const rect=(m,x,X,z,Z,y,s=4,col=0xffffff)=>surface(m,col,[[x,z],[x,Z],[X,Z],[X,z]],y,s);
  function strip(a,b,width,y,col,thick=.014,mat=kit.solid){
    const dx=b[0]-a[0],dz=b[1]-a[1];
    box(col,(a[0]+b[0])/2,(a[1]+b[1])/2,y-thick/2,Math.hypot(dx,dz)+.008,width,thick,mat,Math.atan2(dz,dx));
  }
  function edge(points,c=curb,y=.346){
    for(let i=1;i<points.length;i++)strip(points[i-1],points[i],.161,y,c,y+.015);
  }
  function bend(x,z,r,from,to){
    return Array.from({length:11},(_,j)=>{
      const a=from+(to-from)*j/10;
      return [x+r*Math.cos(a),z+r*Math.sin(a)];
    });
  }
  const road=(xy,y=.21)=>surface(asphalt,0x47464a,xy,y);
  const lane=(a,b,w=.107,h=.225,col=white)=>strip(a,b,w,h,col);
  const patch=(x,X,z,Z,y=.21)=>rect(asphalt,x,X,z,Z,y,4,0x47464a);
  // At the eastern seam the full-width lane continues into the bend.
  patch(-17,183.5,-20.51,-10.49);
  road([[-21,-19.27],[-17,-20.51],[-17,-10.49],[-21,-11.73]],x=>.116+(x+21)*.0235);
  for(const [u,w] of [[.16,2.898],[93.941,3.225]]){
    road([[u-w,-23.5],[u+w,-23.5],[u+w+1.4,-20.5],[u-w-1.4,-20.5]],
      (x,z)=>.116+(z+23.5)*.094/3);
  }
  patch(-8.2,8.2,-10.5,-3);
  for(const d of [-1,1]){
    const arc=bend(d*11.2,-7.5,3,-PI/2,d===1?-PI:0);
    road([...arc,[8.2*d,-10.5]],.209);
    edge([...arc,[8.2*d,-3]],0x978e7b);
    edge([[d*11.2,-10.5],[d===1?64.75:-17,-10.5]]);
  }
  edge([[-17,-20.5],[-4.16,-20.5]]);
  edge([[4.47,-20.5],[89.1,-20.5]]);
  const turning=bend(89.1,-24.4,3.9,PI/2,.24);
  edge(turning);
  road([...turning,[92.95,-20.5]],.209);
  edge([[98.18,-20.5],[122,-20.5],...bend(122,-24.0,3.5,PI/2,0)]);
  // Apron fits the as-built Jingyi facade, rotated slightly from the road.
  const front=z=>-34.32+(z-143)*.0304;
  road([[125.5,-20.5],[125.5,front(125.5)-1],[161.3,front(161.3)-1],[161.3,-20.5]],.211);
  for(const [x,d] of [[125.5,-1],[161.3,1]]){
    const arc=bend(x+d*3.5,-24,3.5,PI/2,d===1?PI:0);
    road([...arc,[x,-20.5]],.209);
    if(d===1)edge([[183.5,-20.5],...arc]);
    for(let j=1;j<arc.length;j++){
      const inset=([u,v])=>[x+d*3.5+(u-x-d*3.5)*1.09,-24+(v+24)*1.09];
      lane(inset(arc[j-1]),inset(arc[j]));
    }
    lane([x-d*.315,-24],[x-d*.315,front(x)]);
    edge([[x,-24],[x,front(x)]]);
  }
  // 161041: crossing on the campus side, perpendicular to the gate axis.
  for(let i=-6;i<=6;i++)box(white,i*1.2,-6.22,.218,.606,3.63,.011);
  for(const [x,X] of [[10,63],[99,122],[164.8,183.5]])lane([x,-20.19],[X,-20.19]);
  lane([12,-10.83],[99,-10.83]);lane([112.6,-10.83],[196,-10.83]);
  lane([77.3,-15.5],[98.24,-15.5],.134,.223,gold);
  for(const x of [135,142,150,166,173])lane([x-1.59,-15.5],[x+1.59,-15.5],.136,.223,gold);
  lane([110,-15.5],[120,-15.5],.14,.223,gold);
  lane([110,-15.5],[110,-20.19],.234);
  const noParking=kit.texture('fire_lettering',768,448,c=>{
    c.font='bold 152px "Microsoft YaHei",sans-serif';c.fillStyle='#ffca33';
    c.fillText('消 防 通 道',384,116,705);c.fillText('禁 止 占 用',384,330,705);
  },{alphaTest:.46});
  const hatch=kit.texture('fire_yellow_grid',2048,320,c=>{
    c.strokeStyle='#f9bc25';c.lineWidth=5;
    c.strokeRect(3,3,2042,314);
    for(let i=-320;i<2380;i+=128)for(const d of [-1,1]){
      c.beginPath();c.moveTo(i,0);c.lineTo(i+320*d,320);c.stroke();
    }
    for(const x of [427,1427])c.clearRect(x-78,46,156,228);
  },{alphaTest:.4});
  face(hatch,47.3,-15.5,.226,60,9.26,0,-PI/2);
  for(const x of [29.81,59.11])face(noParking,x,-15.5,.231,5.45,3.42,PI/2,-PI/2);
  for(const x of [126,157,181]){
    const w=3.12,d=2.34;
    for(const i of [-1,1]){
      lane([x+i*d,-15.5-w],[x+i*d,-15.5+w],.137,.232,gold);
      lane([x-d,-15.5+i*w],[x+d,-15.5+i*w],.137,.232,gold);
    }
    face(noParking,x,-15.5,.234,5.46,3.62,PI/2,-PI/2);
  }
  const arrow=kit.texture('turn_arrow',768,512,c=>{
    c.fillStyle='white';
    c.fill(new Path2D('M20 300H523V218L748 343L523 462V379H20Z M191 313V134H119L231 10L347 134H270V313Z'));
  },{alphaTest:.55});
  face(arrow,83.5,-13.2,.227,5.24,2.68,0,-PI/2);
  const straight=kit.texture('jingyi_straight',512,192,c=>{
    c.fillStyle='white';
    c.fill(new Path2D('M4 95L157 7V70H508V121H157V184Z'));
  },{alphaTest:.55});
  face(straight,115,-17.93,.227,5.24,1.43,0,-PI/2);
  lane([98.24,-15.5],[98.24,-10.54],.234);

  // North forecourt: permeable parking bricks, the L of red brick paving,
  // and the narrow lawn with a rounded corner at the west entrance.
  rect(grid,69.35,96.9,-10.5,-5.71,.212,3.1);
  rect(brick,64.72,97.76,-5.71,-3.47,.431,3.58);
  rect(brick,64.72,66.57,-10.5,-5.71,.428,3.58);
  const corner=bend(67.82,-6.96,1.25,PI,PI/2);
  surface(brick,0xffffff,[[66.57,-5.71],...corner],.429,3.58);
  const grass=(x,X,z,Z,y)=>rect(green,x,X,z,Z,y,32,0x92a85c);
  grass(66.57,69.35,-10.5,-5.71,.334);
  grass(96.91,101.2,-10.48,-5.71,.331);
  edge([[66.58,-10.49],[69.34,-10.49],[69.34,-5.71]],curb,.35);
  edge([[96.91,-5.72],[96.91,-10.5],[101.15,-10.5],[101.15,-4.21]],curb,.351);
  for(const points of [[[64.72,-10.5],[64.72,-3.48],[65,-3.48]],[[64.72,-10.44],[66.58,-10.44]],
    [[66.57,-10.49],...corner,[97.76,-5.71],[97.76,-3.49]]])edge(points,0x534943,.431);
  for(const x of [72.4,85.62,97.35,132.97,152.13,172.78]){
    box(0x323539,x,-10.99,.225,.85,.336,.017);
    for(let j=-6;j<=6;j++)box(0x757678,x+j*.06,-10.99,.237,.028,.31,.012,kit.metal);
  }
  // Side loading lane terminates at the retained connection to the perimeter.
  rect(concrete,101.16,112.6,-10.5,17,.209,10.2,0xd6d2cd);
  surface(concrete,0xd6d2cd,[[101.16,17],[112.6,17],[110.934,29],[106.616,29]],
    (x,z)=>.209-(z-17)*.093/12,10.2);
  for(let i=0;i<8;i++)lane([109.4,-7.29+i*3.04],[112.56,-7.29+i*3.04],.064,.217);
  for(const [x,X] of [[101.16,106.616],[112.6,110.934]]){
    const mid=(x+X)/2;
    edge([[x,17],[mid,23]],0xa29883,.237);
    edge([[mid,23],[X,29]],0xa29883,.194);
  }
  rect(concrete,97.04,101.17,-4.2,9.2,.217,9.5);
  rect(brick,96.9,101.17,-5.71,-4.2,.424,3.58);
  edge([[101.17,-5.71],[101.17,-4.2],[97.02,-4.2]],0x726358,.426);
  edge([[112.6,17],[112.6,-10.5],[161.75,-10.5]]);
  for(let x=113;x<=161;x+=1.5){
    box(0x1a4837,x,-8.53,1.122,1.506,.114,2.245,kit.metal);
    for(let q=-.68;q<=.68;q+=.158)box(0x26503d,x+q,-8.617,1.12,.059,.079,2.24,kit.metal);
  }
  for(let j=0;j<17;j++)box(0x1b4a39,112.9,-7.78+1.5*j,1.12,.142,1.52,2.24);
  // Low rear boundary and the two young supported trees beside the pick-up opening.
  for(let j=0;j<61;j++){
    const x=49.42+j*.843,z=4.72+j*.266;
    bush([0x415728,0x324921,0x37552b][j%3],x,z,.72,.823,.647,.947);
    box(0x2e4925,x,z,.703,.9,.63,1.29,kit.solid,.305);
  }
  for(const [u,v,h,r,y] of [[98.5,-8.94,4.24,.84,.33],[99.9,-6.38,3.54,.65,.33],[84.77,-22.73,4.29,1.19,0],
    [18.52,-3.42,5.24,1.68,0],[26.57,-2.57,4.73,1.41,0],[34.45,-2,5.5,1.68,0]]){
    tree(u,v,h,r,y);
    for(const a of [0,2.1,4.2])tube(0x433932,[u+.86*Math.cos(a),v+.86*Math.sin(a),y],[u,v,y+2.1],.044);
  }
  for(const [x,z] of [[86.9,-21.51],[87.84,-21.63]]){
    tube(0x9b2927,[x,z,0],[x,z,.883],.124);
    tube(0xa82924,[x,z-.22,.633],[x,z+.22,.633],.092);
    tube(0xc53e30,[x,z,.818],[x,z,.886],.176);
    oval(0xb83125,x,z,.897,.143,.143,.084);
    box(0x403533,x,z,.999,.33,.051,.038,kit.metal);
  }
  // Two exterior lights are also part of the plaza geometry.
  for(const [u,v] of [[-24.3,14.634],[42.04,22.884]]){
    const [x,z]=world(u,v);
    survey.heads.push(new THREE.Vector3(x,6.278,z));
  }
  const flags=[0,1].map(i=>{
    const map=new THREE.CanvasTexture(banner(i).canvas);map.colorSpace=THREE.SRGBColorSpace;
    return kit.material('anniversary_flag',{map});
  });
  for(const [x,z,d,flag] of [[13.56,-9.82,1,1],[63.56,-9.85,1,1],[72,-6.32,1],[83.46,-6.34,1],
    [95.06,-6.32,1],[89.42,-21.89,-1],[104.59,-21.44,-1,1],[123.64,-21.67,-1,1],
    [164.03,-21.91,-1,1],[181.35,-21.41,-1,1]]){
    const points=[];
    streetlight(kit,kit.frame(x,z,d*PI/2,z> -7 ? .212 : 0),points,flag?flags:null);
    for(const p of points){
      const [a,b]=world(p.x,p.z);survey.heads.push(new THREE.Vector3(a,p.y,b));
    }
  }
  const cone=new THREE.CylinderGeometry(.055,.182,.604,12),cap=new THREE.CylinderGeometry(.033,.055,.121,12);
  const warning=kit.texture('parcel_cone_text',128,384,c=>{
    c.fillStyle='#2e2720';c.font='bold 47px "Microsoft YaHei",sans-serif';
    for(const [i,word] of [...'平安校园'].entries())c.fillText(word,64,111+i*64);
    c.strokeStyle='#a2232a';c.lineWidth=6;c.beginPath();c.arc(64,47,32,0,PI*2);c.stroke();
    c.beginPath();c.moveTo(41,24);c.lineTo(87,70);c.stroke();
  },{alphaTest:.47});
  for(const [x,z] of [[70.77,-10.21],[72.05,-10.15],[72.75,-10.22],[87.73,-10.25],[94.86,-10.18],
    [101.72,-8.6],[101.71,-6.2],[101.69,-3.79],[101.69,-1.41],[101.68,2.1],[101.67,5.34],[108.35,-5.73]]){
    box(0x28262c,x,z,.238,.42,.42,.068);
    shape(cone,0xf7c623,x,z,.571,1,1,1,kit.solid);
    shape(cap,0xb5214d,x,z,.929,1,1,1,kit.solid);
    box(0xa61e47,x,z,.289,.389,.389,.044);
    for(const a of [0,PI*.5,PI,PI*1.5])face(warning,x-.122*Math.sin(a),z+.122*Math.cos(a),.567,.118,.47,a,-.208);
  }
  for(const z of [-7.39,-2.36]){
    box(0x272a2a,101.71,z,.236,.341,.341,.054);
    shape(cone,0x242528,101.71,z,.461,.79,.79,.705,kit.solid);
  }
  box(0x5d574e,98.38,-6.21,.341,.514,.474,.022,kit.metal);
  for(let j=-4;j<=4;j++)box(0x33312e,98.38+j*.052,-6.21,.356,.019,.379,.012);
  eastBays(kit,f,survey);
  jingyiStreet(kit,f,rect,grid);
  for(const [mat,{pos,rgb,uv}] of surfaces){
    const geo=new THREE.BufferGeometry();
    for(const [key,array,stride] of [['position',pos,3],['color',rgb,3],['uv',uv,2]])
      geo.setAttribute(key,new THREE.Float32BufferAttribute(array,stride));
    geo.computeVertexNormals();mat.vertexColors=true;
    const mesh=new THREE.Mesh(geo,mat);mesh.receiveShadow=true;kit.root.add(mesh);
  }
}


// Low fence and parking bays seen down the east side at 16–20 s.
// The parked vehicles describe that recording, not permanent assigned spaces.
function eastBays(kit,f,survey){
  const tire=new THREE.TorusGeometry(.184,.042,6,17);
  const steel=0x97999a,black=0x222329;
  function scooter(x,z,a,tint,y=.21){
    const {box,tube,oval,shape}=kit.frame(x,z,a,y);
    for(const j of [-1,1]){
      const v=j*.589;
      shape(tire,0x19181c,0,v,.227,1,1,1,kit.solid,PI/2);
      tube(steel,[-.071,v,.227],[.071,v,.227],.129);
      tube(black,[-.091,v,.227],[.091,v,.227],.078);
      tube(black,[j*.079,v,.23],[j*.079,.393*j,.538],.036);
      tube(steel,[.03*j,-.384,.985],[.324*j,-.33,.982],.025);
      tube(black,[j*.184,-.367,.985],[j*.34,-.33,.97],.035);
      tube(steel,[j*.179,-.358,.975],[j*.27,-.422,1.2],.009);
      oval(black,j*.27,-.429,1.207,.082,.023,.052);
      oval(0xb8c9c9,j*.27,-.404,1.207,.077,.009,.047);
    }
    box(0x292929,0,.029,.248,.329,.873,.106);
    oval(tint,0,.387,.494,.239,.431,.198);
    box(tint,0,.273,.497,.376,.335,.34);
    oval(black,0,.373,.725,.221,.419,.094);
    oval(tint,0,-.46,.628,.192,.106,.304,0,.26);
    tube(black,[0,-.541,.285],[0,-.392,1.015],.037);
    oval(tint,0,-.411,.946,.154,.141,.112);
    oval(0xe2e1cb,0,-.534,.958,.103,.026,.079);
    oval(0xbd3525,0,.783,.56,.128,.024,.053);
    box(0xe1e1d1,0,.8,.429,.214,.023,.095);
    tube(black,[.12,.12,.31],[.208,.155,.007],.017);
  }
  const cols=[0x262931,0xebebe6,0x716b67,0x3b4749,0x1a2123,0x343d48];
  for(let j=0;j<18;j++){
    const z=-6.56+j*1.088+(j>5?1.12:0)+(j>11?1.17:0);
    scooter(111.18+.2*Math.sin(3.7*j),z,1.49+.22*Math.cos(j*5),cols[j%cols.length]);
  }
  scooter(86.63,-6.94,-1.88,0xf4f2e9);
  scooter(109.46,-6.29,-.63,0xd6b6a8);
  scooter(110.44,-7.94,-.45,0xe3e8bf);
  scooter(111.68,-8.96,-.67,0xe4ded4);
  scooter(114.82,-9.26,1.51,0x282728,.284);
  scooter(83.79,-9.17,.51,0x27262a);
  scooter(80.44,-4.35,-1.43,0x384044,.44);
  scooter(78.86,-4.52,-1.69,0x1e2125,.44);
  // Irregular grass behind the sheet fence (not a row of full-size trees).
  const blades=new THREE.BufferGeometry(),pos=[],rgb=[];
  let seed=161359;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  for(let i=0;i<1220;i++){
    const side=i%4===0;
    const x=113.24+rand()*(side?2.91:48.23),z=-7.74+rand()*(side?24.21:3.81),base=2+rand()*.27;
    const h=.65+rand()*1.53+.32*Math.sin(x*.48);
    for(let q=0;q<6;q++){
      const a=rand()*2*PI,dx=h*.45*Math.cos(a),dz=h*.46*Math.sin(a);
      const t=.54+rand()*.61;
      const color=new THREE.Color([0x728346,0xb2b952,0x68803c,0x495c27,0x879d43][q%5]);
      pos.push(x-.082,base,z,x+.085,base,z-.025,x+dx*.38,base+h*t*.83,z+dz*.36,
        x+dx*.38-.05,base+h*t*.79,z+dz*.36,x+dx*.38+.045,base+h*t*.79,z+dz*.36,x+dx,base+h*t,z+dz);
      for(let k=0;k<6;k++)rgb.push(color.r,color.g,color.b);
    }
  }
  blades.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  blades.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  blades.computeVertexNormals();
  const leaf=kit.material('parcel_grass_tops',{side:THREE.DoubleSide,vertexColors:true});
  const canopy=new THREE.Mesh(blades,leaf);canopy.receiveShadow=true;kit.root.add(canopy);
  f.box(0x53672b,137.5,-5.78,1.2,48.5,4.81,2.4);
  f.box(0x51662d,114.75,6.5,1.2,3.21,20.9,2.4);
  const [x,z]=world(102.65,23.16);
  survey.trees.push({base:new THREE.Vector3(x,0,z),h:6.25,crownRadius:2.57,stemRadius:.14});
}

export function addSouthStreet(scene,materials,survey,turf){
  const gate=parts(scene,materials,'南门 · 双塔与两侧校墙');
  const depot=parts(scene,materials,'旗山校内快递驿站');
  const street=parts(scene,materials,'南门广场与景艺楼南路');
  addSouthPortal(gate);
  addSouthPlaza(street,survey.trees);
  streets(street,survey,turf);
  addParcelShop(depot);
  finish(street);
  return {gate:finish(gate),depot:finish(depot)};
}
