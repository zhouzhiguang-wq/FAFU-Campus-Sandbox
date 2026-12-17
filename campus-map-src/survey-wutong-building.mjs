import * as THREE from 'three';
import {wutongLane} from './survey-wutong-lane.mjs';
import {parts} from './survey-parts.mjs';
import {identifyPanes} from './survey-light.mjs';
import {addWutongService} from './survey-wutong-service.mjs';
import {addWutongCourt} from './survey-wutong-court.mjs';
import {addWutongEast} from './survey-wutong-east.mjs';
import {addWutongRamp} from './survey-wutong-ramp.mjs';
import {addWutongSigns} from './survey-wutong-signs.mjs';

// The end carrying the vertical name faces the roundabout (104304).
// Coordinates start at the NW corner of the surveyed footprint.
const x=-284.072,z=73.337,angle=.1831926465;
const ivory=0xe4dfd7,ash=0xb8b1a7,stone=0xd4cfc6,frame=0x20272f,slat=0x916046;
const pi=Math.PI;

// Continuous courses across the returns of the recessed bays. The upper
// ceramic facing has narrow vertical joints, the base has large split slabs.
function facing(k,upper){
  const m=k.material(upper?'wutong_ceramic':'wutong_limestone',{roughness:.81});
  m.customProgramCacheKey=()=>upper?'wt-tile':'wt-block';
  m.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 wtPosition;\n'+s.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec4 wt=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        wt=instanceMatrix*wt;
      #endif
      wtPosition=(modelMatrix*wt).xyz;
    `);
    s.fragmentShader='varying vec3 wtPosition;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      mat2 axis=mat2(.983267,-.18217,.18217,.983267);
      vec2 p=axis*(wtPosition.xz-vec2(-284.072,73.337));
      vec3 nm=inverseTransformDirection(normalize(vNormal),viewMatrix);
      vec2 wall=vec2(abs((axis*nm.xz).x)>.7?p.y:p.x,wtPosition.y-.22);
      vec2 t=wall/vec2(${upper?'.078,.249':'1.284,.68'});
      vec2 edge=abs(fract(t+.5)-.5);
      vec2 aa=max(fwidth(t),vec2(.0001));
      vec2 join=(1.-smoothstep(vec2(.0),aa+vec2(${upper?'.035,.014':'.007,.012'}),edge))*
        min(vec2(1.),vec2(${upper?'.065,.029':'.015,.026'})/aa);
      float shade=fract(sin(dot(floor(t),vec2(13.17,53.24)))*6724.456);
      diffuseColor.rgb*=1.-(1.-abs(nm.y))*(max(join.x,join.y)*${upper?'.24':'.69'}+shade*.039);
    `);
  };
  return m;
}

export function addWutong(scene,materials,trees,heads){
  const k=parts(scene,materials,'梧桐楼 · 第四食堂与人工智能学院');
  const f=k.frame(x,z,angle);
  const glass=k.material('wutong_shade_glass',{roughness:.18,metalness:.16});
  const panel=facing(k,false),tile=facing(k,true);
  const palette={glass,frame,slat,stone,ash,trees,panel,tile};
  const side=(u,v,a)=>{
    const p=f.at(u,v,0);
    return k.frame(p.x,p.z,angle+a);
  };
  const east=side(60,20.4,-pi/2),north=side(60,0,pi);
  const courtLong=side(21.44,20.4,0),courtShort=side(21.44,46.5,-pi/2);
  // Solid cores of the two wings stop behind the glass and leave room for the loading bays.
  f.box(0x584e44,31.1,10.2,9.91,55,17.44,19.75);
  f.box(0x524a43,11.76,32,9.91,16.32,26.22,19.75);
  f.box(ivory,2.36,23.18,14.3,2.6,44.43,10.94,tile);

  function window(a,c,d,y,w,h,n,door=false){
    const top=y+h,split=top-Math.min(.74,h*.29);
    a.box(0x151c21,c,d-.078,y+h/2,w+.08,.116,h+.08);
    for(let i=0;i<n;i++){
      const t=c+w*((i+.5)/n-.5);
      a.box(0x586a77,t,d,y+h*.5,w/n-.033,.027,h-.053,glass);
      if(door&&Math.abs(i+.5-n/2)<1.08){
        a.box(frame,t,d+.052,y+1.16,w/n,.083,.047,k.metal);
        const p=t+(i<n/2?1:-1)*(w/n*.5-.123);
        a.tube(0xb9b9b5,[p,d+.167,y+.67],[p,d+.167,y+1.61],.023);
        for(const h1 of [.75,1.53])a.tube(ash,[p,d+.09,y+h1],[p,d+.17,y+h1],.018);
      }
    }
    for(let i=0;i<=n;i++)a.box(frame,c+w*(i/n-.5),d+.046,y+h*.5,i===0||i===n?.106:.064,.12,h+.055,k.metal);
    for(const g of [y,split,top])a.box(frame,c,d+.053,g,w,.123,.076,k.metal);
    if(n>3)for(let j=1;j<n;j+=2)a.box(frame,c+w*(j/n-.5),d+.048,top-.18,w/n*1.96,.123,.034,k.metal);
  }
  function vent(a,c,d,y,w,h){
    a.box(0x191b1c,c,d,y,w,.128,h);
    const n=Math.ceil(h/.106);
    for(let j=0;j<n;j++)a.box(0x424343,c,d+.076,y+h*((j+.5)/n-.5),w-.063,.091,.038,k.metal,0,.28);
  }
  function screen(a,c,d,w,y,height){
    a.box(0x43322c,c,d-.082,y,w,.066,height-.042);
    for(const j of [-1,1])a.box(ivory,c,d+.006,y+j*(height/2+.067),w+.04,.38,.134,panel);
    const count=Math.ceil(w/.211);
    for(let i=0;i<count;i++)a.box([slat,0x85543e,0x996750,0x805442][i%4],
      c+w*((i+.5)/count-.5),d+.065,y,.073,.155,height,k.solid,0);
  }
  // Lower two storeys: actual deep reveals in front of recessed frames.
  function base(a,w,bays,which){
    const front=which==='east',outer=which==='north';
    const left=front?3.55:outer?1.87:1.31,right=front?3.67:outer?1.69:1.35;
    const pitch=(w-left-right+1.38)/bays;
    function pier(at,width){
      a.box(stone,at,-.831,4.16,width,1.662,8.32,panel);
      a.box(ash,at,.007,.245,width,.037,.184,panel);
    }
    pier(left/2,left);pier(w-right/2,right);
    for(let i=0;i<bays;i++){
      const span=pitch-1.38,mid=left+span/2+pitch*i;
      if(i>0)pier(left+pitch*i-.69,1.38);
      const dining=front&&i===0||outer&&(i===1||i===4),college=outer&&i===5;
      const door=dining||college||!outer&&!front&&i===1;
      a.box(stone,mid,-.825,8.073,span,1.66,.798,panel);
      a.box(stone,mid,-.858,4.49,span,1.23,1.59,panel);
      if(college){
        a.box(0xd2c8b7,mid,-.618,2.16,span,.87,3.47,panel);
        window(a,mid-.19,-.139,.495,span*.438,3.14,3,true);
      }else if(outer&&i===0){
        a.box(stone,mid,-.87,2.09,span,1.36,3.56,panel);
        window(a,mid+.11,-.14,.32,span*.56,3.42,4);
      }else window(a,mid,-.936,door?.473:.233,span-.08,door?3.29:3.54,6,door);
      if(outer&&(i===0||i===5)){
        a.box(stone,mid,-.84,6.46,span,1.1,2.6,panel);
        window(a,mid+(i===0?1:-1)*.64,-.235,5.71,span*.346,1.76,2);
      }else if(outer&&i===4)vent(a,mid,-.91,6.49,span,2.34);
      else window(a,mid,-.934,5.32,span-.075,2.38,6);
      if(!dining&&!college&&!(outer&&i===0))screen(a,mid,-.257,span,4.645,1.41);
      else a.box(ivory,mid,.006,3.795,span+.84,1.18,.21,panel);
      if(dining||college){
        for(let j=0;j<3;j++){
          const z=.71-.358*j;
          a.box(0xb7b1a7,mid,z-.796,.224+.096*j,pitch,1.892,.117);
          a.box(0x7a7268,mid,z+.147,.229+.096*j,pitch,.013,.025);
        }
      }
    }
    for(const [y,d,h,col] of [[8.36,.056,.085,ash],[8.55,0,.32,stone],[8.775,.131,.115,ivory],[8.895,.072,.077,ash]]){
      a.box(col,w/2,d-.78,y,w+.14,1.693,h,panel);
    }
    if(front){vent(a,1.76,.018,1.91,1.17,1.11);vent(a,w-1.88,.018,3.15,1.72,1.36);}
  }
  base(east,20.4,2,'east');
  base(north,60,6,'north');
  base(courtLong,38.56,4,'court');
  base(courtShort,26.1,3,'court');
  addWutongService(k,f,palette);

  // Paired upper windows share one large opening below. The stone-coloured
  // returns, not painted shadow strips, shade the recessed frames.
  function upper(a,w,bays,which){
    const end=which==='east',outer=which==='north',south=which==='south';
    const pad=end?2.57:1.35,post=.89;
    const stride=(w-2*pad+post)/bays;
    for(const loc of [pad/2,w-pad/2])a.box(ivory,loc,-.897,12.56,pad,1.727,7.32,tile);
    for(let i=0;i<bays;i++){
      const width=stride-post,c=pad+i*stride+width/2;
      if(i>0)a.box(ivory,pad+i*stride-post/2,-.897,12.56,post,1.727,7.32,tile);
      a.box(ivory,c,-1.426,12.637,width,.734,7.43,tile);
      a.box(ivory,c,-.829,15.99,width,1.6,.65,tile);
      a.box(ivory,c,-.838,9.027,width,1.58,.276,tile);
      screen(a,c,-.25,width,12.457,1.32);
      for(const j of [0,1]){
        const cut=(end&&i===3)||(outer&&(i===0||i===1||i>9))||south&&i===3;
        const y=j?13.18:9.205;
        if(outer&&(i===8||i===9))vent(a,c,-.994,y+1.277,width*.882,2.48);
        else if(!(outer&&i===11||outer&&i===0&&!j)){
          const m=cut?width*.483:width-.132;
          window(a,c+(cut?(i>3?.199:-.199)*width:0),-.984,y,m,2.486,cut?2:3);
          a.box(0xbcb5a9,c,-.83,y-.041,width,.495,.082);
        }
      }
    }
    for(const [height,col,depth,h] of [[16.28,ash,.025,.132],[16.444,ivory,.162,.239],[16.62,0x613e31,.101,.115],
      [16.755,0x744e39,.098,.131],[16.876,ivory,.161,.102]]){
      a.box(col,w/2,depth-.913,height,w+.2,1.846,h);
    }
    // Recessed clerestory and paired returns under the projecting eaves.
    const n=bays/2;
    const bay=(w-1.48)/n;
    for(let j=0;j<=n;j++){
      const at=.74+bay*j;
      a.box(ivory,at,-1.044,18.41,1.27,1.57,3.02,tile);
      for(const sign of [-1,1])a.box(0xded8cf,at+sign*.36,-.241,18.41,.193,.305,3.02,tile);
      if(j===n)break;
      const col=at+.5*bay;
      a.box(ivory,col,-1.42,18.415,bay-1.27,.73,3.02,tile);
      if(outer&&j===4)vent(a,col,-.971,18.09,bay*.68,2.212);
      else window(a,col,-.986,17.003,bay*(end?.676:outer&&(j===0||j===n-1)?.39:.822),2.37,end?6:7);
    }
  }
  upper(east,20.4,4,'east');
  upper(north,60,12,'north');
  upper(courtLong,38.56,8);
  upper(courtShort,26.1,6);
  upper(side(0,0,pi/2),46.5,12);
  upper(side(0,46.5,0),21.44,4,'south');
  // One continuous L soffit. The old crossed roof boxes left a seam
  // through the corner. Each horizontal tier has only a single top face.
  const outline=e=>[[-e,-e],[60+e,-e],[60+e,20.4+e],[21.44+e,20.4+e],[21.44+e,46.5+e],[-e,46.5+e]];
  function layer(e,y,h,color){
    const shape=new THREE.Shape(outline(e).map(([u,v])=>new THREE.Vector2(u,-v)));
    const g=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});
    const mesh=new THREE.Mesh(g,k.material('wutong_roof',{color,roughness:.61}));
    mesh.rotation.set(-pi/2,-angle,0,'YXZ');mesh.position.copy(f.at(0,0,y));k.root.add(mesh);
  }
  layer(2.02,19.815,.166,0x928f8b);
  layer(2.12,19.981,.093,0x57565b);
  layer(1.94,20.074,.248,0x595b61);
  layer(2.47,20.322,.123,0x8e8e91);
  layer(2.524,20.445,.117,0x4a5058);
  layer(2.517,20.562,.057,0x7b8184);
  layer(2.349,20.619,.026,0xcccac3);
  for(const [i,o] of outline(0).entries()){
    const end=outline(0)[(i+1)%6];
    const a=side(...end,Math.atan2(o[1]-end[1],o[0]-end[0]));
    const len=Math.hypot(o[0]-end[0],o[1]-end[1]);
    const count=Math.ceil(len/1.364);
    for(let j=0;j<=count;j++){
      const t=len*j/count;
      a.box(0x4b4846,t,.59,19.809,.022,2.85,.014);
      a.box(0x414349,t,2.469,20.388,.023,.012,.135);
    }
    for(const v of [.48,1.58])a.box(0x4b4a4c,len/2,v,19.805,len,.023,.014);
    const corner=outline(2.415),[u,v]=corner[i],[x,z]=corner[(i+1)%6];
    f.box(0xa3a3a3,(u+x)/2,(v+z)/2,20.67,Math.hypot(x-u,z-v)+.129,.129,.125,k.metal,Math.atan2(z-v,x-u));
  }
  // East access ramp below the right-hand glazed bay, with a level landing.
  for(let i=0;i<3;i++){
    east.box(0xb9b5af,6.62,1.616-.355*i,.18+i*.096,6.23,.44,.18);
    east.box(0x807c79,6.62,1.842-.355*i,.248+i*.096,6.23,.023,.025);
  }
  east.box(stone,13.65,.535,.277,8.22,1.76,.127,k.solid,0,0,-.036);
  for(const v of [.08,1.332]){
    for(let i=0;i<=6;i++){
      const u=9.62+i*1.35,base=.477-i*.048;
      east.tube(0x7a7d7a,[u,v,base],[u,v,base+.866],.031);
    }
    for(const h of [.352,.856])east.tube(0x969794,[9.62,v,.477+h],[17.72,v,.189+h],.036);
  }
  addWutongSigns(k,east,north);
  k.finish();
  k.root.traverse(m=>{if(m.isMesh)identifyPanes(m);});
  // Keep approach paving outside the clickable building bounds.
  const site=parts(scene,materials,'梧桐餐厅 · 庭院、后勤路和东侧绿地');
  const ground=site.frame(x,z,angle);
  addWutongCourt(site,ground,heads,palette);
  addWutongEast(site,ground,heads,palette);
  addWutongRamp(site,ground,heads,palette);
  wutongLane(site,ground,palette,heads);
  site.finish();
  return k.root;
}
