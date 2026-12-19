import * as THREE from 'three';
import {libraryLane,lanePoint,laneLength,laneHalf} from './survey-zijin-lines.mjs';
import {bowenBush} from './survey-bowen-leaves.mjs';
import {banner} from './survey-lettering.mjs';

const {PI,sin,cos}=Math;
const smooth=THREE.MathUtils.smoothstep;
const deck=71.913,edge=laneHalf-.19;
const top=s=>.253+.019*smooth(s,0,2.4)-.007*smooth(s,17,23)+.036*smooth(s,102,107.8);
const frameAt=(kit,s,v=0)=>kit.frame(...lanePoint(s,v),top(s));

// The two ends of the road are different. At the east end there is a straight
// dark joint across the granite. At the west end the existing circular slab
// trims the approach to an arc. Keep the gutter open beside the lookout.
function pavement(kit,{strip,asphalt,stone,mesh,tile,turf}){
  const half=laneHalf;
  const band=(name,a,b,profile,mat=stone,scale=1)=>strip(kit,name,libraryLane,
    Math.ceil((b-a)*4),t=>profile(top(t*laneLength),t*laneLength),mat,scale,[a/laneLength,b/laneLength]);
  band('侯官环路 · 图书馆南侧沥青路',0,109.06,(y,s)=>{
    const c=0xf1f1ed;
    return [[-half,-.018,c],[-half,y,0xc8c8c8],[-half+.265,y,c],
      [0,y,0xfaf9f7],[half-.265,y,c],[half,y,0xc8c8c8],[half,-.018,c]];
  },asphalt,3.32);
  const turfEdge=kit.material('bowen_verge',{vertexColors:true,map:turf,roughness:.96});
  // Inside return curves open onto the garage forecourt. Only its mouth
  // has stone infill. It does not project over the ramp or the through lane.
  band('车库口 · 石材接坡',5.19,14.94,(y,s)=>[
    [half-.027,y-.002,0xefefef],[half+.241,y-.003,0xffffff],
    [half+1.12,.264,0xffffff],[half+1.12,0,0xffffff]
  ],tile,4.17);
  for(const [a,b,side] of [[.03,5.19,1],[14.94,108.39,1],[.03,deck-.70,-1],[deck+5.10,108.44,-1]]){
    const mirror=row=>side>0?row:row.reverse().map(([x,...rest])=>[-x,...rest]);
    band('深灰花岗岩侧石',a,b,(y,s)=>{
      const drop=side>0?1:1-smooth(s,deck-1.02,deck-.70)+smooth(s,deck+5.10,deck+5.42);
      const h=y+.009+.116*drop;
      return mirror([[half-.008,-.01,0x4d5050],[half-.008,h-.017,0x525559],
        [half+.009,h,0x999c9d],[half+.166,h,0x777c7d],[half+.166,0,0x636569]]);
    });
    band('路缘背土',a,b,(y,s)=>{
      const w=side<0?1.18:1.58;
      const k=smooth(s,a,a+.6)*smooth(b-s,0,.6);
      return mirror([[half+.162,0,0x4a3c2d],[half+.162,(y+.078)*k,0x68603a],
        [half+.39,(y+.051)*k,0x787844],[half+w,-.01,0x7f944e]]);
    },turfEdge,4.1);
  }
  const paint=(a,b,v,w,col)=>band('南路标线',a,b,y=>[
    [v-w*.5,y+.006,col],[v+w*.5,y+.006,col]]);
  for(let s=.88;s<103;s+=6.61)paint(s,s+(s<1?4.05:3.03),0,.128,0xe5ae43);
  paint(.31,107.88,-edge,.112,0xe1dfd4);
  paint(.31,5.13,edge,.112,0xe1dfd4);
  for(const a of [5.6,9.01,12.42])paint(a,a+1.93,edge,.112,0xe1dfd4);
  paint(14.95,107.88,edge,.112,0xe1dfd4);

  // 00:13.83. The straight/right arrow belongs to the library lane. The
  // opposing marking is reversed as a whole, including the small branch.
  function arrow(s,sign,branch){
    const f=frameAt(kit,s),points=[],idx=[],colors=[];
    const forward=[[-2.13,-.131],[.72,-.131],[.72,-.455],[2.13,0],
      [.72,.455],[.72,.131],[-2.13,.131]];
    const turn=[[-1.64,.123],[-.77,.123],[-.17,.76],[.39,.76],
      [-.33,1.25],[-1.57,.76],[-.94,.76]];
    for(const row of branch?[forward,turn]:[forward]){
      const shape=row.map(([x,z])=>new THREE.Vector2(x,z)),start=points.length;
      for(const [x,z] of row){
        points.push(f.at(sign*x,sign*(1.44+z),top(s+sign*x)-top(s)+.012));
        colors.push(.84,.828,.75);
      }
      idx.push(...THREE.ShapeUtils.triangulateShape(shape,[]).flat().reverse().map(i=>i+start));
    }
    mesh(kit,branch?'广场端直行转向箭头':'凌云桥端直行箭头',stone,points,idx,colors);
  }
  for(const sign of [-1,1]){arrow(3.14,sign,true);arrow(99.48,sign,false);}
  const seam=frameAt(kit,.07);
  // Feather the original .175 m stone slab into the .253 m header course.
  const apron=kit.frame(...lanePoint(0));
  for(let j=0;j<12;j++){
    apron.box(j%3?0xaaa8a3:0x999a98,-.57,(j-5.5)*.561,.156,.964,.558,.112,
      kit.solid,0,0,.086);
  }
  for(let j=0;j<24;j++)seam.box(j%3?0x606367:0x575b5c,0,(j-11.5)*.282,-.037,.39,.279,.088);
  for(const [s,v] of [[.57,3.092],[107.46,-3.033]]){
    const f=frameAt(kit,s,v);
    f.box(0x232727,0,0,.011,.69,.381,.02);
    for(let j=-6;j<=6;j++)f.box(0x53585a,j*.051,0,.026,.021,.367,.015,kit.metal);
    f.box(0x53585a,0,0,.027,.64,.021,.015,kit.metal);
  }
}

// 00:30.45–00:38.20. Local x points out from the side door across
// the drive, z runs up the ramp. The dark drainage grating is at z=0.
function sideDoor(kit,{tile,mesh,turf}){
  const f=kit.frame(44.209,16.213,.1162);
  const {at,box,tube,oval}=f;
  const grass=kit.material('lane_island',{map:turf,vertexColors:true});
  function surface(name,list,y,mat,color,scale){
    const v=list.map(([x,z])=>new THREE.Vector2(x,z));
    const colors=list.flatMap(()=>new THREE.Color(color).toArray());
    return mesh(kit,name,mat,list.map(([x,z])=>at(x,z,y)),
      THREE.ShapeUtils.triangulateShape(v,[]).flat().reverse(),colors,list.flatMap(([x,z])=>[x/scale,z/scale]));
  }
  // Mouth flares on both sides. Lift the narrow soil returns above the old slab.
  const inner=[[5.755,1.51],[5.69,1.15],[5.56,.87],[5.36,.61],[5.07,.419],[4.71,.29],
    [4.39,.225],[3.17,.225],[3,-.06]];
  const outer=[[4.96,10.53],[4.83,10.06],[4.58,9.57],[4.27,9.1],[3.86,8.77],
    [3.36,8.55],[2.8,8.42],[1.98,8.38],[-7.09,8.38]];
  surface('车库前 · 侧门地坪',[[-8.42,-.01],[-2.7,-.01],[-2.7,.31],[2.7,.31],
    [2.7,0],[5.59,0],[5.59,5.97],[4.87,10.324],[-8.42,10.324]],.269,tile,0xffffff,3.94);
  surface('入口右侧绿地',[...inner,[3,-1.33],[5.7,-1.33]],.354,grass,0x75843d,3.8);
  surface('入口左侧绿地',[...outer,[-7.09,11.42],[4.39,11.42]],.354,grass,0x708439,3.8);
  for(const list of [inner,outer]){
    for(let j=1;j<list.length;j++){
      const [x,z]=list[j-1],[u,v]=list[j];
      box(0x60605e,(u+x)/2,(v+z)/2,.226,Math.hypot(u-x,v-z)+.025,.147,.341,
        kit.solid,Math.atan2(v-z,u-x));
    }
  }
  const bush=bowenBush(kit,f);
  for(let j=0;j<24;j++){
    bush(j%3?0x516e34:0x69823a,3.75+.28*sin(7*j),-.19-j*.431,.857,.481,.513,.426,j);
    bush(j%4?0x3c532c:0x4e642b,-7.13+.12*sin(3*j),6.3+j*.306,.639,.451,.395,.438,j);
  }
  oval(0x69685d,2.91,9.32,.335,.503,.342,.239);
  tube(0x373d39,[4.95,-3.81,.199],[4.95,-3.81,.289],.343);
  // Pale stone bays alongside the existing east gallery. The door, its
  // landing and the narrow canopy sit in the solid bay between two windows.
  const wall=0xd7cabe,shadow=0x555955,trim=0x93928a,glass=0x476570;
  const x=-8.12,door=3.68;
  box(wall,x-4.83,3.51,6.062,9.62,13.53,12.124);
  box(wall,x-12.842,6.075,5.695,6.419,8.4,11.39);
  box(0x28435c,x-4.866,3.52,12.164,9.73,13.97,.133);
  box(0xb9b3aa,x-4.86,3.52,12.046,9.94,14.18,.231);
  for(let j=1;j<=16;j++)box(0xb1aaa0,x-.009,3.5,j*.708,.03,13.531,.013);
  for(let j=0;j<15;j++)box(0xb4ada4,x-.009,-3.18+j*.937,5.851,.03,.012,11.7);
  for(const y of [1.041,8.258,10.94])box(0xc1b6a8,x,3.5,y,.227,13.56,.136);
  for(const v of [-2.04,1.15,6.21,9.02]){
    const w=v<0||v>8?1.75:2.176;
    box(shadow,x+.026,v,4.711,.102,w+.131,6.87);
    for(let j=0;j<6;j++)for(const sign of [-1,1]){
      box(j%3===1?0x42595d:glass,x+.084,v+sign*w*.25,1.856+1.139*j,
        .029,w*.5-.05,1.096,kit.metal);
    }
    box(shadow,x+.013,v,9.45,.07,w+.123,1.727);
    for(const sign of [-1,1])box(0x70929a,x+.069,v+sign*w*.25,9.45,.03,w*.5-.053,1.62,kit.metal);
  }
  box(0x323839,x+.035,door,1.828,.132,1.633,2.272);
  box(0x717575,x+.105,door,1.803,.034,1.53,2.176);
  box(0x78382c,x+.154,door+.511,1.816,.233,.397,2.122,kit.solid,.313);
  box(0x493e36,x+.404,door,5.068,.951,2.41,.109);
  for(const s of [-1,1])box(trim,x+.84,door+.633*s,5.216,.085,.047,.34);
  for(let j=0;j<3;j++)box(j===0?0xa99a8f:0x918681,x+.5+j*.37,door,.49-j*.074,1.04,2.756,.451-j*.148);
}

function guards(kit){
  const dark=0x2a2a29,yellow=0xfac130;
  const cone=kit.texture('lane_cone',1024,768,g=>{
    g.fillStyle='#ed285e';g.fillRect(0,0,1024,768);
    g.fillStyle='#ffe824';g.fillRect(0,163,1024,544);
    g.fillStyle='#252423';g.font='bold 68px "Microsoft YaHei",sans-serif';
    for(let i=0;i<4;i++){
      const pair=i%2?['平安校园','共建共享']:['规范停车','文明你我'];
      pair.forEach((line,k)=>[...line].forEach((c,j)=>g.fillText(c,256*i+84+k*84,272+83*j+67*k)));
    }
  });
  const body=new THREE.CylinderGeometry(.064,.193,.59,4,1,false,PI/4);
  const ring=new THREE.TorusGeometry(.04,.012,6,12);
  function marker(s,v,a=0,lean=0){
    const f=frameAt(kit,s,v);
    const y=lean ? .225 : 0;
    const pos=h=>[0,v<0?h*sin(lean):0,y+h*cos(lean)];
    f.box(dark,...pos(.03),.39,.39,.06,kit.solid,a,lean);
    f.box(0xbc2654,...pos(.078),.321,.321,.043,kit.solid,a,lean);
    f.shape(body,0xffffff,...pos(.387),1,1,1,cone,a,lean);
    f.shape(ring,0xd91f59,...pos(.711),1,1,1,kit.solid,a,lean);
  }
  function rail(s,side){
    const f=frameAt(kit,s,side*2.26);
    for(const z of [-.917,0,.917]){
      f.tube(yellow,[0,z,0],[0,z,.235],.037);
      f.tube(yellow,[0,z,.003],[0,z,.016],.083);
      if(z)for(let k=0;k<6;k++){
        const arc=i=>[0,z-Math.sign(z)*.089*(1-cos(i*PI/12)),.235+.089*sin(i*PI/12)];
        f.tube(yellow,arc(k),arc(k+1),.037);
      }
    }
    f.tube(yellow,[0,0,.226],[0,0,.322],.037);
    const stops=[-.834,-.58,-.31,.346,.589,.834];
    for(let j=1;j<stops.length;j++)f.tube(j%2?yellow:dark,[0,stops[j-1],.324],[0,stops[j],.324],.037);
  }
  // 00:28, 01:01, 01:18. Short transverse rails mark the ends of
  // individual parking rows. Leave the deck opening and centre free.
  for(const [s,side] of [[21.6,-1],[20.73,1],[deck-.7,-1],[deck+5.35,-1],[106.92,-1]])rail(s,side);
  for(const [i,p] of [[20.83,-2.28],[20.89,-1.74],[20.39,3.02],[deck-.95,-1.74],
    [deck-.96,-3.02],[deck+5.74,-2.95],[deck+6.13,-3.1],[106.99,-2.79],
    [107.36,1.49],[107.48,2.95]].entries())marker(...p,.09*sin(i*3.6));
  marker(deck+5.59,-3.54,0,-.484);
}

function parking(kit,survey){
  const tire=new THREE.TorusGeometry(.322,.028,6,24);
  const metal=0x7f898a,black=0x262c2b;
  function bicycle(s,v,a,i){
    const f=kit.frame(...lanePoint(s,v).slice(0,2),a,top(s));
    const col=[0x345451,0x272b2d,0xb6c1be,0x3e4d59][i%4];
    for(const u of [-.546,.546]){
      f.shape(tire,black,u,0,.35,1,1,1,kit.solid);
      for(let j=0;j<9;j++)f.tube(metal,[u,0,.35],[u+.31*sin(j*.698),0,.35+.31*cos(j*.698)],.005);
    }
    const stem=[-.175,0,.874],head=[.388,0,.862],pedal=[-.076,0,.339];
    for(const [p,q] of [[stem,head],[stem,pedal],[head,pedal],[stem,[-.546,0,.35]],
      [pedal,[-.546,0,.35]],[[.546,0,.35],[.35,0,1.016]]])f.tube(col,p,q,.022);
    f.tube(black,[.35,-.29,1.017],[.35,.29,1.017],.019);
    f.tube(black,stem,[-.194,0,.973],.019);
    f.oval(black,-.194,0,.98,.135,.081,.03);
    f.tube(black,pedal,[-.18,.16,.01],.012);
  }
  // These patterns describe spacing and the changing mix of vehicles.
  // Exact parking counts and individual vehicle colours vary with time.
  let index=0;
  function row(side,start,gaps,bikes=[]){
    let s=start;
    for(const [n,gap] of gaps.entries()){
      s+=gap;
      const i=index++,bike=bikes.includes(n);
      const v=side*(2.34+.119*cos(i*2.4));
      const [x,z,yaw]=lanePoint(s,v);
      const a=yaw+side*(PI/2+.208*sin(i*5.23));
      if(bike)bicycle(s,v,a,i);
      else{
        survey.moped(x,z,top(s),a,i,kit);
        if(i%7===2||i===0||i===5){
          const f=kit.frame(x,z,a,top(s));
          const c=i===0?0x24344a:i===5?0x9f3044:0xa7a69e;
          f.oval(c,.07,0,.866,.551,.246,.194,0,0,.311);
          f.oval(c,.275,0,.75,.227,.366,.457,0,0,-.163);
        }
      }
    }
  }
  row(1,21.63,[0,1.35,1.48,1.38,1.61,1.43,1.78,1.63,1.75,1.93,1.5,2.54,1.49,1.43,
    1.58,1.75,1.66,1.44,2.05,1.68,2.41,1.51,2.46,2.81],[3,12]);
  row(-1,22.5,[0,1.16,1.39,1.24,1.24,2.8,2.01,1.38,1.67,1.93,1.84,1.41,2.65,1.67,
    1.81,1.61,1.57,1.74,1.63,2.31,2.92,2.19,1.65,1.85,1.46],[0,1,2,3,4,7,10,15,20]);
  row(1,66.18,[0,1.53],[1]);
  row(-1,82.15,[0],[0]);
  row(1,89.6,[0]);
  row(-1,94.71,[0,4.27,1.82,1.01,1.14,1.04,.998,.946],[2,3,4,5,6,7]);
}

function roadside(kit,survey){
  const steel=0xd1d6d3;
  const spray=[true,false].map(b=>{
    const map=new THREE.CanvasTexture(banner(b).canvas);map.colorSpace=THREE.SRGBColorSpace;
    return kit.material('library_lane_banner',{map,side:THREE.DoubleSide});
  });
  for(const [s,d,flag] of [[3.34,3.94,true],[15.57,-4.46,false],[39.8,4.42,false],[76.13,4.26,true]]){
    const f=frameAt(kit,s,d),side=-Math.sign(d);
    f.tube(steel,[0,0,-.28],[0,0,5.54],.064);
    f.tube(steel,[0,0,-.02],[0,0,.44],.094);
    const bend=i=>[0,side*(1-cos(.153*i)),5.54+sin(.153*i)];
    for(let j=0;j<10;j++)f.tube(steel,bend(j),bend(j+1),.048);
    f.box(0x51595b,0,side*1.39,6.57,.294,.96,.094,kit.metal);
    f.box(0xfffae5,0,side*1.39,6.51,.25,.805,.035,kit.lamp);
    survey.heads.push(f.at(0,side*1.39,6.483));
    if(flag){
      for(const y of [2.56,3.68])f.tube(0xaaaaa2,[0,-.831,y],[0,.831,y],.018);
      for(const sign of [-1,1])for(let j=0;j<2;j++)f.face(spray[j],sign*.027,(j-.5)*.846,3.12,.742,1.09,-sign*PI/2);
    }
  }
  // 00:15. The red hydrant stands behind the inside curb, not on the tarmac.
  const hyd=frameAt(kit,1.83,3.98);
  hyd.tube(0x8f302b,[0,0,-.19],[0,0,.43],.103);
  hyd.tube(0xc32430,[0,0,.41],[0,0,1.013],.116);
  for(const h of [.35,.49,.953])hyd.tube(0xa42128,[0,0,h],[0,0,h+.052],.149);
  hyd.tube(0xb5262d,[-.22,0,.77],[.22,0,.77],.074);
  hyd.oval(0xc62831,0,0,1.024,.123,.123,.093);
  const plate=(id,text,w,h,fs)=>kit.texture(id,w,h,g=>{
    g.fillStyle='#234d85';g.fillRect(0,0,w,h);
    g.strokeStyle='#e6eef1';g.lineWidth=7;g.strokeRect(8,8,w-16,h-16);
    g.fillStyle='#f3f4e9';
    text.forEach(([str,y,f])=>{
      g.font='bold '+(f||fs)+'px "Microsoft YaHei",sans-serif';
      g.fillText(str,w/2,y,w-43);
    });
  });
  // Convex mirror and second blue entrance sign on the far side of the opening.
  const mouth=frameAt(kit,16.04,4.27);
  mouth.tube(steel,[0,0,-.19],[0,0,2.747],.042);
  mouth.box(0x7d8182,0,0,1.622,.077,.682,1.02);
  mouth.face(plate('lane_entry',[['车 库',154],['入 口',365],['注意安全',551,84]],422,645,143),
    -.046,0,1.622,.679,1.018,PI/2);
  mouth.oval(0x77614c,-.04,0,2.57,.068,.417,.417);
  mouth.oval(0xc5bc99,-.103,0,2.57,.101,.383,.383);
  mouth.oval(0xeae4d6,-.197,.037,2.663,.009,.178,.027);
  // 01:13.41 is the sharpest readable frame of the blue direction plate.
  const road=frameAt(kit,98.43,-4.184);
  road.tube(0x94968f,[0,0,-.221],[0,0,1.731],.042);
  road.box(0xadb1b2,0,0,1.568,.066,1.332,.435);
  road.face(plate('houguan_lane',[['◀  侯官环路  ▶',100]],720,200,103),-.037,0,1.631,1.326,.32,PI/2);
  const no=kit.frame(-49.37,37.22,-.63);
  no.tube(steel,[0,0,0],[0,0,2.49],.044);
  const disc=new THREE.CircleGeometry(.447,48);
  no.shape(disc,0xecebe2,0,0,2.51,1,1,1,kit.solid);
  no.shape(disc,0xcb2031,0,.012,2.51,.949,1,.949,kit.solid);
  no.box(0xf5f1ea,0,.023,2.51,.565,.019,.114);
}

function grove(kit,survey){
  for(const [s,d,h,r] of [
    [10.1,-4.79,8.85,3.61],[19.36,-4.55,9.74,4.08],
    [25.28,-4.75,8.92,3.52],[32.18,-4.18,9.84,3.51],[38.5,-4.64,10.1,3.84],
    [44.63,-4.97,9.22,3.77],[51.21,-4.62,10.6,4.12],[59.3,-4.71,9.67,4.02],
    [deck-5.35,-3.96,9.16,3.57],[80.5,-4.53,8.19,3.2],[88.8,-4.71,8.86,3.64],
    [34.66,4.71,11.61,4.68],[42.22,4.5,10.72,4.53],[48.82,4.77,11.53,4.59],
    [55.88,4.67,10.73,4.37],[62.57,4.54,11.22,4.51],[69.5,4.64,10.84,4.39],
    [74.1,4.68,9.91,4.04],[80.3,4.84,10.47,4.37],
    [85.04,4.67,9.29,3.97],[91.46,4.62,10.82,4.18],[97.1,4.63,9.28,4.07],
    [103.67,4.71,9.64,4.16],[107.37,4.53,10.13,3.46]
  ]){
    const f=frameAt(kit,s,d);
    survey.trees.push({base:f.at(0,0,-.285),h,crownRadius:r,stemRadius:.176});
    for(let j=0;j<3;j++){
      const a=2*PI*j/3,span=Math.min(.96,Math.abs(d)-laneHalf-.184);
      f.tube(0x807e72,[span*cos(a),span*sin(a),-.258],[.126*cos(a),.126*sin(a),2.27],.033);
    }
    f.tube(0x3a3835,[0,0,2.169],[0,0,2.28],.218);
  }
  // Low clipped hedge behind the library side of the clear stretch.
  for(let j=0;j<74;j++){
    const s=65+j*.572,f=frameAt(kit,s,6.31+.22*sin(.4*j));
    f.oval(j%3?0x42552c:0x506534,0,0,.277,.551,.627,.421+.064*sin(4.3*j));
  }
  // Fine joints between the granite blocks around the original tree island.
  const court=kit.frame(-46.89,47.534);
  for(let j=0;j<82;j++){
    const a=j*PI/41;
    court.box(j%4?0x716f6b:0x7d7c77,3.521*cos(a),3.521*sin(a),.304,.208,.262,.009,kit.solid,a);
  }
}

export function addLibraryLane(kit,survey,surfaces){
  pavement(kit,surfaces);
  sideDoor(kit,surfaces);
  guards(kit);
  parking(kit,survey);
  roadside(kit,survey);
  grove(kit,survey);
}
