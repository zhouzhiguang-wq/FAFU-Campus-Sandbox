import * as THREE from 'three';
import { parts } from './survey-parts.mjs';
import { identifyPanes } from './survey-light.mjs';

// 105326: the low wing between Rende and the auditorium. In 105334 the
// white hedge and the two cycads are in front of the taller east bays.
export function addRendeWing(scene,materials,trees){
  const site=parts(scene,materials,'仁德楼南侧 · 连廊、报告厅竖窗与苏铁');
  const {solid,metal}=site;
  const {box}=site.frame(-108.3046,-71.974,Math.PI/15);
  const stone=site.material('hy_granite_wing',{roughness:.8});
  const pane=site.material('entry_glass_wing',{color:0xaec6d5,roughness:.23});
  const warm=0xd6cfc6,dark=0x23292c,edge=0x94897f;
  const f=site.frame(-108.3046,-71.974,Math.PI/15-Math.PI/2);
  let seed=105334;
  const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const pick=a=>a[Math.floor(rand()*a.length)];

  // The extension meets the existing blue roof. Don't cover the roof edge.
  box(warm,24.975,5.15,5.78,21.65,28.3,11.56,stone);
  box(0x625d57,25.175,5.15,11.61,21.9,29.1,.19,metal);
  box(0xbab4ac,25.175,5.15,11.8,22.17,29.58,.31,stone);
  box(0x677584,25.175,5.15,12.01,22.45,29.82,.16,metal);
  box(0x39464e,25.175,5.15,12.112,21.97,29.26,.072,metal);
  // Stone joints stay behind the jambs. The auditorium shell ends at v=15.76.
  function wall(left,right,v,ht){
    const span=right-left,mid=(right+left)*.5,cols=Math.round(span/1.21);
    box(warm,mid,v-.038,ht*.5,span,.089,ht,stone);
    for(let j=1;j<cols;j++)box(edge,left+span*j/cols,v+.01,ht*.5,.018,.014,ht);
    for(let j=1;j<14;j++)box(edge,mid,v+.009,j*ht/14,span,.015,.02);
    box(0x938c87,mid,v+.045,.21,span,.102,.42);
    for(const h of [1.1,9.42]){
      box(0x908981,mid,v+.073,h-.085,span,.185,.065);
      box(0xdfd9d0,mid,v+.101,h,span,.239,.13,stone);
    }
    box(0x776d65,mid,v+.22,ht-.12,span,.51,.09,metal);
    box(0xcdc7c0,mid,v+.21,ht+.013,span,.58,.216,stone);
  }
  wall(14.55,35.8,19.31,11.52);
  wall(35.8,71.2,15.8,11.86);
  function glazing(x,v,b,t,w,n,door=false,open=0){
    const h=(t-b)/n,dx=w*.5;
    box(dark,x,v+.062,(b+t)/2,w+.121,.081,t-b+.1,metal);
    for(let j=0;j<n;j++)for(const s of [-1,1]){
      const sash=j===0&&s===open;
      const y=b+h*(j+.5),u=x+dx*s*.5;
      const col=door&&!j?0x923c42:pick(j<2?[0x57616b,0x495862,0x556675]:[0x97aec5,0x9aaebf,0x899eaf]);
      const tilt=sash?-.32:0;
      if(sash)box(dark,u,v+.12+.16*h,y,dx-.015,.064,h-.015,metal,0,tilt);
      box(col,u,v+.135+(sash ? .16*h+.047 : 0),y,dx-.052,.034,h-.06,door&&!j?solid:pane,0,tilt);
    }
    box(0xbdb3a9,x,v+.097,b-.098,w+.234,.292,.104,stone);
  }
  for(let i=0;i<7;i++){
    const u=16.2+i*2.97;
    glazing(u,19.31,i<3?1.64:2.33,8.14,1.85,5,i===3);
    glazing(u+.075,19.31,9.88,10.75,1.24,1);
  }
  for(let i=0;i<10;i++){
    const u=37.68+i*3.48;
    glazing(u,15.8,1.35,9.22,1.98,6,false,i===6||i===7?1:0);
    glazing(u,15.8,9.71,10.87,1.98,1);
  }

  const leaves=site.material('rende_leaf',{roughness:.86,side:THREE.DoubleSide});
  const twig=new THREE.IcosahedronGeometry(1,1);
  const sprays=site.texture('rende_leaf_sprays',384,384,g=>{
    for(let i=0;i<460;i++){
      const a=rand()*6.283,r=Math.sqrt(rand())*160;
      const x=192+Math.sin(a)*r,y=192+Math.cos(a)*r;
      g.save();g.translate(x,y);g.rotate(a+rand()*2);
      const l=7+rand()*18;
      g.fillStyle=pick(['#949280','#e3ecd7','#9aab8d','#fbffdc','#b8c4a2']);
      g.beginPath();g.moveTo(-l,0);
      g.quadraticCurveTo(0,-l*.89,l,0);
      g.quadraticCurveTo(0,l*.79,-l,0);g.fill();
      g.restore();
    }
  },{alphaTest:.37,side:THREE.DoubleSide,roughness:.85});
  const sheet=new THREE.PlaneGeometry();
  const lime=[0xb5ca77,0xc8d591,0xd2e296,0xc9de8e];
  const wine=[0x804550,0x703748,0x712d41,0x955263];
  const green=[0x6f8e3f,0x587736,0x6e9545,0x84a945];
  // The outer cut edge is pale; the darker burgundy row is set back from it.
  function strip(x,a,b,h,palette,slope=0){
    const count=Math.ceil((b-a)/.32);
    for(let i=0;i<count;i++){
      const v=a+(i+.5)*(b-a)/count,u=x+(v-a)*slope;
      const top=h+.015*Math.cos(i*.46)+rand()*.03;
      const c=pick(palette);
      const base=new THREE.Color(c).multiplyScalar(.25);
      f.shape(twig,base,u,v,top*.51,.416,.388,top*.49,leaves,rand()*.78);
      for(const side of [-1,1]){
        for(let j=0;j<2;j++){
          const z=v+(rand()-.5)*.108;
          f.shape(sheet,j?c:base,u+side*(.315+rand()*.05),z,top*(.38+.33*j),
            .65,.01,.64,sprays,1.57-slope+rand()*.5-.25,.3*side,rand()-.5);
        }
        f.shape(sheet,pick(palette),u+side*.146,v,top,.67,.01,.64,sprays,
          rand()*6.28,1.57+rand()*.24-.12);
      }
    }
  }

  // The hedge runs east-west. Its frame uses (-v,u) from the roof frame.
  strip(-24.62,25.3,44.18,.736,lime,-.011);
  strip(-23.61,25.76,44.34,.78,wine,-.012);
  strip(-21.54,16.24,22.21,.77,green);
  strip(-19.25,45.5,69.75,.72,green);
  for(const [u,v,r] of [[22.73,22.76,.63],[24.34,23.96,.85],[44.73,23.85,.51],[47.98,21.47,.8]]){
    f.shape(twig,0x465e33,-v,u,.69,r,r,r,leaves);
    for(let i=0;i<29;i++){
      const a=i*2.4,t=(i+.5)/29*2-1,d=r*Math.sqrt(1-t*t);
      f.shape(sheet,pick(green),-v+d*Math.sin(a),u+d*Math.cos(a),.69+r*t,
        .57,.01,.54,sprays,-a,-Math.asin(t),rand()*2);
    }
  }
  for(const [u,v,h,r] of [[15.89,22.48,4.2,1.49],[19.26,22.84,3.72,1.41],[21.64,22.24,3.8,1.35],
    [29.95,22.88,6.18,1.86],[34.31,23.86,5.38,1.71],[38.48,24.21,4.68,1.62],
    [41.4,22.3,4.12,1.46],[43.78,25.58,3.66,1.02],[45.28,21.44,3.59,1.05],
    [46.69,25.02,3.85,1.24],[48.23,24.7,4.1,1.56]]){
    trees.push({base:f.at(-v,u,0),h,crownRadius:r,stemRadius:.068});
  }
  // Paired leaflets follow a bowed central rachis. Older outer fronds droop.
  const points=[],colors=[],color=new THREE.Color();
  function vertex(x,y,z,k){
    points.push(x,y,z);colors.push(color.r*k,color.g*k,color.b*k);
  }
  function cycad(u,v,scale){
    f.tube(0x5c452b,[u,v,.01],[u,v,.45*scale],.14*scale,solid);
    for(let i=0;i<29;i++){
      const a=i*2.4,dx=Math.cos(a),dz=Math.sin(a);
      const t=i/29,d=scale*(1.13-.64*t)*(.88+rand()*.23);
      const rise=scale*(.36+.81*t),drop=scale*(.73-.4*t);
      color.set(pick([0x245037,0x2b5832,0x386141,0x164333,0x356239]));
      const blade=(r,side,y,k)=>vertex(u+dx*d*r+dz*side,
        scale*.405+(rise+drop)*r-drop*r*r+y,v+dz*d*r-dx*side,k);
      for(let j=0;j<28;j++){
        const r=j/28,l=(j+1)/28;
        blade(r,-.009,0,.84);blade(r,.009,0,.84);blade(l,.009,0,.95);
        blade(r,-.009,0,.84);blade(l,.009,0,.95);blade(l,-.009,0,.95);
        if(j<3)continue;
        for(const sign of [-1,1]){
          const w=scale*sign*(.021+.136*Math.sin(r*3.14)**.7);
          const k=.8+.38*rand();
          blade(r,0,0,.62*k);blade(r+.024,0,0,k);
          blade(r+.081,w,Math.abs(w)*.26,k*1.3);
        }
      }
    }
  }
  cycad(-25.27,37.52,1.16);
  cycad(-25.42,40.86,.96);
  const fronds=new THREE.BufferGeometry();
  fronds.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  fronds.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  fronds.computeVertexNormals();
  const plant=new THREE.Mesh(fronds,site.material('rende_cycad',{vertexColors:true,side:THREE.DoubleSide}));
  plant.position.copy(f.at(0,0,0));plant.rotation.y=Math.PI/2-Math.PI/15;
  plant.castShadow=plant.receiveShadow=true;site.root.add(plant);

  site.finish();
  for(const mesh of site.root.children)if(mesh.material===pane)identifyPanes(mesh);
}
