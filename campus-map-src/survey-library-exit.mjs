import * as THREE from 'three';
import {bowenBush} from './survey-bowen-leaves.mjs';
import {trimSurface} from './survey-cut.mjs';

// The tower corner is (-23.17,-2.21) in the stair frame. 110115 sees the
// mouth across the plaza, 110132 sees the long side following RD55.
// +x is right when facing the ramp, +z is uphill towards the photographer.
const origin=[-23.06,-6.40],theta=-2.1294;
const c=Math.cos(theta),s=Math.sin(theta),L=18.8,W=2.71;
const apronH=.258;
export const libraryFrame=[36.704,-11.02,1.687];
const [X,Z,A]=libraryFrame,C=Math.cos(A),S=Math.sin(A);
export function exitPoint(x,z){
  return [origin[0]+c*x-s*z,origin[1]+s*x+c*z];
}
function local(x,z){
  const u=x-origin[0],v=z-origin[1];
  return [u*c+v*s,v*c-u*s];
}
const seen=new WeakSet();
export function clearLibraryExit(root){
  root.updateWorldMatrix(true,true);
  const point=new THREE.Vector3();
  root.traverse(node=>{
    const g=node.geometry;
    if(!node.isMesh||node.isInstancedMesh||seen.has(g))return;
    const source=[node.parent?.userData.source,node.parent?.name,node.name].join(' ');
    const name=node.material?.name||'';
    const terrain=/水面、绿地与自然岸坡/.test(source)&&/^(grass_bank|facade)$/.test(name);
    const drive=/林荫弯道与车库出口/.test(source);
    const posts=/指示与绿地|路灯、/.test(source);
    const board=/蓝底指示牌|博文图书馆/.test(source)&&/facade|bowen|sign|牌|label/.test(name+' '+node.name);
    if(!terrain&&!drive&&!posts&&!board)return;
    if(drive&&/^(trunk|leaf_(?!privet))/.test(name))return;
    seen.add(g);
    if(!g.boundingBox)g.computeBoundingBox();
    const bounds=g.boundingBox.clone().applyMatrix4(node.matrixWorld);
    if(bounds.max.x<19||bounds.min.x>82||bounds.max.z<-57||bounds.min.z>-12||bounds.min.y>3.62)return;
    const pos=g.attributes.position;
    const coords=Array.from({length:pos.count},(_,i)=>{
      point.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld);
      const dx=point.x-X,dz=point.z-Z;
      return [C*dx+S*dz,C*dz-S*dx,point.y];
    });
    if(terrain){
      trimSurface(g,coords.map(([u,v])=>local(u,v)),[[-W-.044,W+.044,-L-.03,0]]);
      return;
    }
    // Keep the main road (.266), the stair, the tall lamp and the opposite
    // waterside equipment, even in the merged mobile preview.
    function retired([u,v,h]){
      if(h>3.58)return false;
      if(posts)return Math.abs(u+15.625)<.89&&Math.abs(v+13.455)<.92||
        Math.abs(u+27.31)<.9&&Math.abs(v-2.41)<.9||
        Math.abs(u+9.217)<.9&&Math.abs(v+24.845)<.92||Math.abs(u+12.065)<.9&&Math.abs(v+40.956)<.92;
      if(drive){
        if(u< -24.8&&u> -50.8&&Math.abs(h-.276)<.00037&&
           /campus_marking|facade/.test(name))return true;
        if(u>-28.41&&u<-21.9&&v>-11.12&&v<2.53)return true;
        if(u>-27.7&&u<-22.5&&v>-16.86&&v<-10.6&&h<.254)return true;
        if(u>-22.6&&u<-16.86&&v>-10.1&&v<-9.8&&h<1.1)return true;
      }
      return u>-28.24&&u<-26.62&&v>-11.17&&v<-10.58&&h>1.19&&h<2.54;
    }
    const drop=coords.map(retired),index=g.index?.array,n=index?.length??pos.count,keep=[];
    for(let i=0;i<n;i+=3){
      const a=index?index[i]:i,b=index?index[i+1]:i+1,d=index?index[i+2]:i+2;
      if(!(drop[a]&&drop[b]&&drop[d]))keep.push(a,b,d);
    }
    if(n!==keep.length)g.setIndex(keep);
  });
}

export function addLibraryExit(kit,stairs,trees,heads,banner){
  const {metal,solid,texture,lamp,root}=kit;
  const base=stairs.at(...origin,0);
  const f=kit.frame(base.x,base.z,A+theta);
  const {box,tube,face,oval}=f;
  const bush=bowenBush(kit,f),wallBush=bowenBush(kit,stairs);
  const dark=0x333638,steel=0xb5b7b5,white=0xf1eee5,red=0xc83c33;
  const granite=kit.material('bowen_ramp_granite',{roughness:.77});
  const mouthL=exitPoint(-W-.145,0),mouthR=exitPoint(W+.145,0);
  let seed=110115;
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  function area(outline,h,mat){
    const pts=outline.map(([x,z])=>new THREE.Vector2(x,z));
    const geo=new THREE.BufferGeometry().setFromPoints(outline.map(([u,v])=>stairs.at(u,v,h)));
    geo.setIndex(THREE.ShapeUtils.triangulateShape(pts,[]).flat());
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(outline.flatMap(([u,v])=>[u/4.8,v/4.8]),2));
    geo.computeVertexNormals();
    if(geo.attributes.normal.getY(0)<0){
      const ix=geo.index.array;
      for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+2]]=[ix[i+2],ix[i]];
      geo.computeVertexNormals();
    }
    const mesh=new THREE.Mesh(geo,mat);mesh.receiveShadow=true;root.add(mesh);
  }
  // Continuous granite fan, interrupted only by the drainage slot. The
  // curb turns back beside the regulatory sign rather than into the lane.
  const graniteMap=texture('bowen_exit_apron',1024,1024,g=>{
    g.fillStyle='#706e6c';g.fillRect(0,0,1024,1024);
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
      const d=Math.floor(rnd()*13)+172;g.fillStyle='rgb('+d+','+(d-3)+','+(d-7)+')';
      g.fillRect(i*128+1,j*128+1,126,126);
    }
    const pix=g.getImageData(0,0,1024,1024);
    for(let i=0;i<pix.data.length;i+=4){const d=(rnd()-.5)*23;
      for(let k=0;k<3;k++)pix.data[i+k]+=d;
    }
    g.putImageData(pix,0,0);
  });
  graniteMap.map.wrapS=graniteMap.map.wrapT=THREE.RepeatWrapping;
  graniteMap.map.anisotropy=8;
  const corner=[mouthR,[-24.88,-9.52],[-25.62,-10.33],[-26.44,-11.78],[-26.86,-12.94],[-26.91,-14.13]];
  area([[-7.51,-2.215],[-20.24,-2.215],[-20.96,-3.64],mouthL,...corner,[-23.82,-15.49],
    [-21,-15.95],[-20.98,-5.43],[-7.51,-5.43]],apronH,graniteMap);
  // Reveal the stone edge where the plaza abuts the planting.
  function kerb(list){
    for(let i=1;i<list.length;i++){
      const [u,v]=list[i-1],[x,z]=list[i],a=Math.atan2(z-v,x-u),l=Math.hypot(x-u,z-v);
      stairs.box(0xaaa59e,(x+u)*.5,(v+z)*.5,.177,l+.015,.162,.36,granite,a);
    }
  }
  const verge=[...corner.slice(-1),[-29.09,-12.95],[-34.75,-9.50],[-40.42,-5.32],[-45.92,-.27]];
  kerb(corner);kerb(verge);
  const soil=kit.material('bowen_mulch',{color:0x665740,roughness:.99});
  area([...corner,...verge.slice(1),exitPoint(W+.14,-L)],.229,soil);
  const green=kit.material('bowen_lawn',{color:0x778645});
  area([[-20.24,-2.205],[-20.96,-3.64],mouthL,exitPoint(-W-.14,-L),[-37,13],[-24,3],[-23.15,-2.205]],.176,green);
  // Sloped running surface and retaining walls extend below the cut terrain.
  const slope=2.55/L,angle=Math.atan(slope),grade=z=>apronH+z*slope;
  box(0x65615c,0,-L/2,grade(-L/2)-.09,2*W+.03,Math.hypot(L,2.55),.18,granite,0,-angle);
  for(let i=1;i<135;i++)box(0x4c4944,0,-i*.138,grade(-i*.138)+.003,2*W,.031,.012,solid,0,-angle);
  box(0x554e47,0,-L,-1.483,2*W+.16,.31,3.16);
  box(0xaaa39a,0,-L-.12,.587,2*W+.4,.66,1.077,granite);
  for(const side of [-1,1]){
    const x=side*(W+.01);
    box(0xcac3b7,x,-L/2,-.953,.225,L,4.094,granite);
    box(0xe5ded4,x,-L/2,1.11,.266,L+.08,.071,granite);
    for(let j=0;j<59;j++)box(0x999389,x-side*.116,-.199-j*.317,-.916,.009,.008,3.97);
    for(let j=0;j<14;j++)box(0xa7a59e,x-side*.116,-L/2,1.046-j*.268,.008,L,.009);
    tube(steel,[x,0,1.36],[x,-L,1.36],.038);
    for(let j=0;j<=12;j++)tube(steel,[x,-L*j/12,1.14],[x,-L*j/12,1.36],.025);
    for(let j=0;j<16;j++){
      const z=-.79-1.057*j,u=side*(W-.187),y=grade(z);
      box(0x382b29,u,z,y+.31,.093,.103,.625);
      for(let k=0;k<3;k++)box(0xe7bb40,u,z,y+.235+k*.14,.102,.114,.068);
    }
    box(0x212738,side*(W-.117),-2.95,.758,.028,2.24,.341);
    for(let j=0;j<7;j++)for(const k of [-1,1])
      box(0xe8e7dc,side*(W-.14),-3.852+j*.302,.758+k*.066,.018,.048,.175,solid,0,k*.58);
  }
  box(0x292b2b,0,.115,.262,W*2,.218,.009);
  for(let i=0;i<125;i++)box(0x73716b,-W+.046+i*.043,.115,.27,.025,.22,.015,metal);
  // The open steel structure has transverse glazing bars and no front wall.
  const roof=kit.material('bowen_canopy_glass',{color:0xc1a878,side:THREE.DoubleSide,roughness:.28});
  const top=3.415;
  for(let j=0;j<=8;j++){
    const z=-.17-(L-.3)*j/8;
    for(const side of [-1,1]){
      const x=side*(W+.01);
      box(0x5a5c5c,x,z,2.209,.17,.175,2.14,metal);
      box(dark,x,z,1.159,.219,.227,.052,metal);
      box(0x474948,x,z,3.168,.215,.244,.236,metal);
    }
    box(0x585750,0,z,3.246,W*2+.26,.116,.202,metal);
    box(0x757269,0,z,3.339,W*2+.29,.202,.041,metal);
  }
  for(const k of [-1,1])box(dark,k*W,-L/2,3.277,.188,L+.13,.221,metal);
  for(let j=0;j<26;j++){
    const z=-(j+.5)*L/26;
    box(j%4?0xc3b184:0xcbbc92,0,z,top,W*2+.2,L/26-.025,.027,roof);
    box(0x404546,0,z+L/52,top+.006,W*2+.32,.045,.058,metal);
  }
  for(let j=0;j<164;j++)oval(j%2?0x846336:0xb4924d,(rnd()-.5)*W*2,-rnd()*L,top+.026,.022,.056,.008,rnd()*Math.PI);
  const font='px "Microsoft YaHei",sans-serif';
  const warning=texture('bowen_exit_regulation',512,696,g=>{
    g.fillStyle='#204878';g.fillRect(0,0,512,696);
    g.strokeStyle=g.fillStyle='#f5fbff';g.lineWidth=10;g.strokeRect(11,11,490,674);
    g.font='bold 122'+font;
    ['车库出口','行人及车辆','禁止逆行'].forEach((line,i)=>g.fillText(line,256,127+219*i,448));
  });
  box(0x55595d,W,-.027,2.064,.972,.065,1.312,metal);
  face(warning,W,.011,2.064,.96,1.30);
  const flood=texture('bowen_flood_panel',1024,128,g=>{
    g.fillStyle='#464443';g.fillRect(0,0,1024,128);
    g.fillStyle='#bd362b';g.font='bold 81'+font;g.fillText('防汛挡板',512,66);
  });
  box(0x514a42,-W+.175,-2.59,.557,.11,4.93,.556);
  face(flood,-W+.237,-2.59,.557,4.91,.54,-Math.PI/2);

  // Low wall-side hedge, spaced dark and light shrubs, and a setback to
  // the trunks along the roadway. Keep the entrance clear to its full width.
  function shrub(x,z,y,r,t,light){
    const shades=light?[0x648547,0x839a5b,0x49763e,0x7b965a]:[0x354f2e,0x475e2a,0x455531,0x3f4e27];
    for(let j=0;j<6;j++){
      const a=rnd()*6.283;
      if(t<1)for(let k=0;k<3;k++){
        const tilt=a+k*1.7,leaf=r*(.47+rnd()*.52);
        bush(shades[(j+k)%4],x+leaf*Math.sin(tilt),z+leaf*Math.cos(tilt),y+t*(.52+.45*rnd()),.093,.111,.079,tilt);
      }
      bush(shades[j%4],x+.47*r*Math.cos(a),z+.45*r*Math.sin(a),y+t*(.48+rnd()*.11),r*.67,r*.71,t*(.44+.09*rnd()),a);
    }
  }
  for(let j=0;j<46;j++){
    const z=-.53-j*.4;
    shrub(-W-.74,z,.18,.49,2.36+.22*rnd(),false);
    shrub(W+.59,z,.22,.48,.74+.13*rnd(),false);
    if(j%4<2)shrub(W+1.36,z,.23,.51,.66+rnd()*.19,true);
  }
  for(let j=0;j<11;j++)shrub(-W-.6+j*.56,-L-.59,.55,.8,1.96+.26*rnd(),false);
  for(let j=0;j<28;j++)shrub(-W-.55,-.75-.63*j,.95,.45,1.67+.13*rnd(),false);
  for(let i=0;i<47;i++){
    const z=-.9-i*.41;
    if(i>4&&i%4===1)continue;
    shrub(W+2.1+rnd()*.51,z,.22,.47,.42+.28*rnd(),i%6<4);
  }
  for(const [x,z,w] of [[4.48,-.53,.66],[5.6,-3.16,.82],[5.9,-4.11,.51]])
    oval(0x978a75,x,z,.397,w*.71,w,.393,.33);
  // Emergency door and low planting between the curtain window and the mouth.
  stairs.box(0x8c8279,-18.52,-2.88,.304,4.24,1.01,.167,granite);
  stairs.box(0x574a3b,-18.52,-2.88,.393,4.05,.87,.02);
  for(let i=0;i<3;i++){
    const u=-17.2-i*1.42;
    stairs.tube(0x67513b,[u,-2.96,.396],[u,-2.96,.76],.043);
    for(let k=0;k<7;k++)wallBush(k%2?0x365434:0x45672e,u+.256*Math.sin(k),-2.92+.166*Math.cos(k),.798+.092*rnd(),.235,.234,.26,k);
  }
  for(let i=0;i<3;i++)stairs.box(0xb3a494,-13.79,-2.99+i*.274,.318+i*.126,1.91,.288,.139,granite);
  const noParking=texture('bowen_door_notice',400,250,g=>{
    g.fillStyle='#1b7095';g.fillRect(0,0,400,250);g.fillStyle='#f8fbf5';g.font='bold 81'+font;
    g.fillText('消防通道',200,73);g.fillText('禁止停车',200,175);
  });
  stairs.face(noParking,-13.514,-2.425,2.018,.531,.334,Math.PI);
  let prev;
  for(const [x,z] of [[-12.9,-4.37],[-14.75,-4.38],[-16.61,-4.4],[-18.47,-4.4],[-20.17,-4.41],[-21.29,-4.14]]){
    stairs.tube(red,[x,z,.259],[x,z,1.02],.044);
    stairs.tube(dark,[x,z,.26],[x,z,.297],.107);
    for(const y of [.78,.91])stairs.tube(white,[x,z,y],[x,z,y+.058],.046);
    if(prev){
      let a=prev;
      for(let j=1;j<=12;j++){
        const t=j/12,b=[prev[0]+(x-prev[0])*t,prev[1]+(z-prev[1])*t,.956-.225*Math.sin(t*Math.PI)];
        stairs.tube(steel,a,b,.009);a=b;
      }
    }
    prev=[x,z,.956];
  }
  for(const [u,v,h] of [[-26.68,-10.37,9.84],[-29.48,-9.45,10.42],[-35.91,-5.2,10.17],[-40.72,-2.19,9.53]]){
    trees.push({base:stairs.at(u,v,.205),h,crownRadius:h*.332});
    for(let k=0;k<3;k++){
      const a=2.0944*k;
      stairs.tube(0x615643,[u+.97*Math.sin(a),v+.95*Math.cos(a),.216],[u,v,2.59],.042,solid);
    }
  }
  // Short yellow dashes on the tree-lined turn in 110132. The
  // centre and edge markings share a material in the original GLB.
  for(const [x,z,u,v] of [[-50.65,-.448,-49,-2.89],[-27,-18.39,-25.01,-19.31],[-32.99,-15.31,-31.01,-16.52],[-38.99,-11.39,-37.01,-12.855],[-44.99,-6.608,-43.01,-8.435]]){
    stairs.box(0xe3b453,(x+u)*.5,(v+z)*.5,.279,Math.hypot(u-x,v-z)+.04,.116,.01,solid,Math.atan2(v-z,u-x));
  }
  const pole=[-30.31,-11.51];
  stairs.tube(white,[...pole,.203],[...pole,5.27],.064);
  const bend=i=>{const t=1.36*i/10,r=1.48*(1-Math.cos(t));return [pole[0]-.52*r,pole[1]-.85*r,5.27+1.48*Math.sin(t)]};
  for(let j=0;j<10;j++)stairs.tube(white,bend(j),bend(j+1),.057);
  stairs.box(0x525653,-31.04,-12.71,6.774,.269,.748,.105,metal,-.55);
  stairs.box(white,-31.04,-12.71,6.714,.224,.688,.034,lamp,-.55);
  heads.push(stairs.at(-31.04,-12.71,6.7));
  stairs.face(banner,-30.225,-11.55,3.73,1.52,1.115,-2.12);
  const hx=-33.35,hz=-9.31;
  stairs.tube(0x763330,[hx,hz,.2],[hx,hz,.857],.098);
  stairs.tube(0xa13a33,[hx,hz,.704],[hx,hz,.773],.145);
  stairs.tube(0x8e3430,[hx-.219,hz,.593],[hx+.219,hz,.593],.084);
  stairs.oval(0xa2443c,hx,hz,.865,.114,.114,.067);
  return roof;
}
