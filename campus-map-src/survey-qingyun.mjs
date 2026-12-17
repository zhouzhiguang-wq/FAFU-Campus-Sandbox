import * as THREE from 'three';
import {parts} from './survey-parts.mjs';

// The survey shows a larger central opening and two smaller ones. Work along
// the axis through the existing granite parapets. The centre line is in metres.
const cx=131.633,cz=.653,angle=.13105,cos=Math.cos(angle),sin=Math.sin(angle);
const half=28.565;
const rise=u=>1.73*Math.pow(Math.max(0,1-(u/half)**2),2);
const deck=u=>.27+.96*Math.cos(Math.PI*.5*u/half)**2+rise(u);
const adjusted=new WeakSet();

// Keep the existing gold lettering, balusters, standards and paving together
// when lifting the crown. Leave both approaches exactly at the street grade.
export function archQingyun(root){
  root.updateWorldMatrix(true,true);
  root.traverse(mesh=>{
    if(!mesh.isMesh||adjusted.has(mesh.geometry))return;
    const geom=mesh.geometry,pos=geom.attributes.position;
    const point=new THREE.Vector3(),inverse=mesh.matrixWorld.clone().invert();
    const pier=mesh.material?.name==='bridge_stone';
    for(let i=0;i<pos.count;i++){
      point.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
      const u=(point.x-cx)*cos+(point.z-cz)*sin;
      if(Math.abs(u)>=half)continue;
      let delta=0;
      if(pier && u>-9) {
        // Old intermediate cylindrical supports are inside the new stone piers.
        delta=(u<0?-1.16:10.8)-(u<0?-3.72:13.65);
        point.x+=delta*cos;point.z+=delta*sin;
      }
      if(!pier||point.y>-.9)point.y+=rise(u+delta);
      point.applyMatrix4(inverse);
      pos.setXYZ(i,point.x,point.y,point.z);
    }
    pos.needsUpdate=true;
    geom.computeBoundingBox();geom.computeBoundingSphere();adjusted.add(geom);
  });
}

export function addQingyun(scene,materials){
  const kit=parts(scene,materials,'青云桥 · 三孔石拱与西岸护石');
  const f=kit.frame(cx,cz,angle);
  const xyz=[],colors=[];
  function quad(a,b,c,d,hex){
    const color=new THREE.Color(hex);
    for(const pt of [a,b,c,a,c,d]){
      xyz.push(...pt);colors.push(color.r,color.g,color.b);
    }
  }
  // Horizontal openings in the spandrel wall, visible from both banks.
  const spans=[[-5.95,3.74,1.53],[4.85,5.02,1.79],[15.49,3.65,.91]];
  function section(a,b,ha,hb){
    const crownA=deck(a)-.083,crownB=deck(b)-.083;
    for(const side of [-1,1]){
      const z=side*9.014;
      quad([a,ha,z],[b,hb,z],[b,crownB,z],[a,crownA,z],0xb9b5a9);
      const front=side*9.126;
      quad([a,crownA-.078,front],[b,crownB-.078,front],[b,crownB+.166,front],[a,crownA+.166,front],0xdad6c6);
      for(const h of [-.078,.166])
        quad([a,crownA+h,front],[b,crownB+h,front],[b,crownB+h,side*8.92],[a,crownA+h,side*8.92],0xa5a190);
    }
    quad([a,ha,-9.014],[b,hb,-9.014],[b,hb,9.014],[a,ha,9.014],0x676864);
  }
  function wall(a,b){
    const n=Math.ceil((b-a)*2);
    for(let i=0;i<n;i++)section(a+(b-a)*i/n,a+(b-a)*(i+1)/n,-1.47,-1.47);
  }
  let last=-half;
  for(const [m,r,h] of spans){
    wall(last,m-r);
    const point=(i,t,z)=>{
      const phi=i*Math.PI/31;
      return [m-(r+t)*Math.cos(phi),-.24+(h+.24+t)*Math.sin(phi),z];
    };
    for(let j=0;j<31;j++){
      const [a,ya]=point(j,0,0),[b,yb]=point(j+1,0,0);
      section(a,b,ya,yb);
      for(const s of [-1,1]){
        const z=9.043*s;
        const width=j===15?.351:.232;
        quad(point(j+.017,0,z),point(j+.983,0,z),point(j+.983,width,z),point(j+.017,width,z),
          [0xe0dccb,0xd4cdbf,0xccc9bf,0xdcd9cf][j%4]);
      }
    }
    last=m+r;
  }
  wall(last,half);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  const stone=kit.material('qingyun_arch_granite',{roughness:.87,vertexColors:true,side:THREE.DoubleSide});
  const arches=new THREE.Mesh(geo,stone);arches.castShadow=arches.receiveShadow=true;
  arches.position.set(cx,0,cz);
  arches.rotation.y=-angle;
  kit.root.add(arches);

  // Riprap follows the bank visible on the left in the south elevation.
  let seed=110310;
  const rnd=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const pebble=new THREE.DodecahedronGeometry(.5,0);
  const granite=kit.material('qingyun_rock',{roughness:.95});
  const bank=[[95,17.55],[104.8,16.64],[114,15.56],[120.23,13.91],[123.4,13.31],[123.72,10.65]];
  const world=kit.frame(0,0);
  for(let i=1;i<bank.length;i++){
    const [x,z]=bank[i-1],dx=bank[i][0]-x,dz=bank[i][1]-z;
    const n=Math.ceil(Math.hypot(dx,dz)*3.1);
    for(let j=0;j<n;j++){
      const t=j/n, w=.38+rnd()*.64;
      const col=[0xb6a392,0x8f8177,0xb5aea1,0x73675c,0xa59a8c][Math.floor(rnd()*5)];
      world.shape(pebble,col,x+t*dx+.53*rnd(),z+t*dz+.76*rnd(),.089,w,w*.84,w*.67,granite,6*rnd(),rnd(),rnd());
    }
  }
  kit.finish();
}
