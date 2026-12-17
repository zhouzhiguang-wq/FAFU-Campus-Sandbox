import * as THREE from 'three';
import { parts } from './survey-parts.mjs';
import { identifyPanes } from './survey-light.mjs';

// Match the Blender roof frame (west is -u, south is +v). RD57 runs between
// the narrow service verge and the larger planted strip seen in 105326/105334.
export function addRende(scene,materials,trees=[]){
  const site=parts(scene,materials,'仁德楼西侧 · 修剪带、苏铁和小乔木');
  const {solid,metal}=site;
  const f=site.frame(-108.3046,-71.974,Math.PI/15);
  let seed=105334;
  const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const pick=a=>a[Math.floor(rand()*a.length)];
  const wood=0x97704a;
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
  strip(-27.53,-12.45,5.23,.73,wine,-.03);
  strip(-28.59,-10.78,6.21,.68,lime,-.031);
  strip(-28.58,6.23,11.46,.66,green,.062);
  strip(-18.89,-12.42,-6.6,.72,green);
  strip(-19.03,-3.93,-.74,.79,green);
  strip(-19.04,2.29,6.95,.69,green,.05);

  // Round shrubs, stakes and saplings outside the cut hedge.
  for(const [x,z,r] of [[-28.98,-11.77,.67],[-28.5,-13.59,.56],[-27.48,-13.86,.48],[-28.36,5.69,.61]]){
    f.shape(twig,0x41592c,x,z,.69,r,r,r,leaves);
    for(let i=0;i<31;i++){
      const a=i*2.4,t=(i+.5)/31*2-1,d=r*Math.sqrt(1-t*t);
      f.shape(sheet,pick(green),x+d*Math.sin(a),z+d*Math.cos(a),.69+r*t,
        .51,.01,.54,sprays,-a,-Math.asin(t),rand()*2);
    }
  }
  for(const [u,v,h,brace] of [[-28.04,-8.18,5.48,true],[-28.3,-4.37,5.2,true],
    [-28.63,4.71,3.97,false],[-30.08,8.74,4.35,false],[-28.29,12.8,4.58,false],
    [-18.85,-8.46,3.31,false],[-18.94,-3.64,2.65,false],[-18.64,5.71,3.53,false]]){
    trees.push({base:f.at(u,v,0),h});
    f.oval(0x644a31,u,v,.014,.46,.413,.046);
    if(!brace)continue;
    for(let i=0;i<3;i++){
      const a=i*2.094+.3;
      const pt=(r,y)=>[u+r*Math.sin(a),v+r*Math.cos(a),y];
      f.tube(wood,pt(.72,.03),pt(.069,1.915),.037,solid);
      f.tube(0x474330,pt(.146,1.67),pt(.101,1.8),.042,solid);
    }
    f.tube(0x594533,[u,v,1.68],[u,v,1.78],.156,solid);
  }
  for(const [u,v] of [[-30.69,-8.37],[-30.6,-6.94],[-30.83,2.92],[-31.6,6.53]]){
    const h=.29+rand()*.19;
    f.oval(0x765332,u,v,.012,.155,.161,.025);
    f.tube(wood,[u,v,0],[u,v,h],.007,solid);
    for(let i=0;i<9;i++){
      const a=i*2.4;
      f.shape(twig,pick(green),u+.049*Math.cos(a),v+.049*Math.sin(a),
        h*(.41+.076*i),.069,.024,.008,leaves,a,0,.49);
    }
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
  cycad(-29.32,-4.98,1.06);
  cycad(-29.39,.11,.86);
  const fronds=new THREE.BufferGeometry();
  fronds.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  fronds.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  fronds.computeVertexNormals();
  const plant=new THREE.Mesh(fronds,site.material('rende_cycad',{vertexColors:true,side:THREE.DoubleSide}));
  plant.position.copy(f.at(0,0,0));plant.rotation.y=-Math.PI/15;
  plant.castShadow=plant.receiveShadow=true;site.root.add(plant);

  // West service door, grilles, outdoor compressor and utility covers (105200).
  const ivory=0xe4dcc2, charcoal=0x373a38;
  f.box(charcoal,-18.093,0,1.59,.111,1.88,3.17);
  for(const s of [-1,1]){
    f.box(ivory,-18.159,.449*s,1.39,.063,.886,2.61,metal);
    f.box(charcoal,-18.201,.072*s,1.25,.033,.081,.14,metal);
    f.box(0xc5c1b2,-18.235,.117*s,1.28,.041,.156,.033,metal);
  }
  f.box(0xd9d4c5,-18.39,0,.072,.77,2.26,.14);
  for(const [v,h,w] of [[0,2.92,1.81],[-6.58,2.22,1.81],[4.06,2.1,1.28]]){
    f.box(charcoal,-18.118,v,h,.12,w,.51,metal);
    for(let i=-4;i<=4;i++)f.box(0x6a665b,-18.197,v,h+i*.054,.061,w-.05,.024,metal);
  }
  for(const v of [-5.34,7.04]){
    f.box(0xb4ac98,-18.268,v,.48,.421,.96,.68,metal);
    f.tube(charcoal,[-18.465,v,.48],[-18.501,v,.48],.273,metal);
    for(let j=-6;j<=6;j++)f.box(0xb4ada0,-18.51,v,.48+j*.041,.015,.61,.014);
    for(const s of [-1,1])f.box(0x807b6b,-18.261,v+.334*s,.084,.432,.116,.168);
  }
  for(let i=0;i<3;i++){
    const v=.06+i*.66;
    f.box(0xb3ae9e,-19.327,v,.049,.59,.65,.096);
    f.tube(0x4f4c46,[-19.493,v-.056,.091],[-19.493,v+.056,.104],.012,metal);
  }
  // A few top-hung sashes in the vertical glazing stay ajar in the photos.
  const pane=site.material('rende_glass',{color:0x6085a2});
  for(const [i,j] of [[1,3],[5,3],[3,7],[1,9],[5,9],[2,13],[4,13],[5,16]]){
    const v=(i-3.5)*.815,h=9.69+(j+.5)*1.3465;
    f.box(charcoal,-14.987,v,h,.079,.8,1.31,metal,0,0,-.165);
    f.box(0x82a0ae,-15.043,v,h,.022,.735,1.23,pane,0,0,-.165);
  }
  site.finish();
  for(const mesh of site.root.children)if(mesh.material===pane)identifyPanes(mesh);
}
