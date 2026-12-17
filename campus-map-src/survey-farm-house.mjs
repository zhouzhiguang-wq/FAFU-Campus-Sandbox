import * as THREE from 'three';
import {farmWorld} from './survey-farm-grid.mjs';

// Pale eaves on the 868 px north-up aerial. The dark patch to the NW is
// cast shadow. There is no evidence of openings or lettering on these walls.
const eaves=[[521,484],[581,469],[586,489],[526,504]];
const grove=[[630,479,5.5,2.05],[646,462,4.6,1.77],[663,481,4.3,1.64]];

export function addFarmHouse(scene,materials,trees) {
  const root=new THREE.Group();
  root.name='庄启程楼西南侧 · 浅顶小木屋与岸边树地';
  scene.add(root);
  // Bake all static faces into one batch per finish, including stone edges.
  function batch(name,roughness,build) {
    const pos=[],rgb=[],indices=[];
    function face(tone,...points) {
      const color=new THREE.Color(tone),n=pos.length/3;
      for(const [x,y,h] of points) {
        const [u,v]=farmWorld(x,y);
        pos.push(u,h,v);
        rgb.push(color.r,color.g,color.b);
      }
      indices.push(n,n+2,n+1);
      if(points.length===4)indices.push(n,n+3,n+2);
    }
    build(face);
    const geom=new THREE.BufferGeometry();
    geom.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geom.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    const mat=new THREE.MeshStandardMaterial({name,vertexColors:true,side:THREE.DoubleSide,roughness});
    materials.add(mat);
    const mesh=new THREE.Mesh(geom,mat);
    mesh.name=name;
    mesh.castShadow=mesh.receiveShadow=true;
    root.add(mesh);
  }
  const at=(p,h)=>[...p,h];
  const walls=[[522.2,484.7],[580.3,470.2],[584.8,488.3],[526.7,502.8]];
  const mid=(p,q,h)=>[(p[0]+q[0])/2,(p[1]+q[1])/2,h];
  function band(face,corners,bottom,top,tone) {
    for(let i=0;i<4;i++){
      const a=corners[i],b=corners[(i+1)%4];
      face(tone,at(a,top),at(b,top),at(b,bottom),at(a,bottom));
    }
  }
  batch('timber_farm_house',.82,face=>{
    band(face,walls,-.035,.24,0x765944);
    band(face,walls,.24,3.14,0x9e734c);
  });
  batch('aerial_roof',.77,face=>{
    band(face,eaves,3.14,3.26,0xd7d6c9);
    face(0xb3afa2,...eaves.map(p=>at(p,3.14)));
    const [a,b,c,d]=eaves.map(p=>at(p,3.26));
    const w=mid(a,d,3.76),e=mid(b,c,3.76);
    face(0xcfc9b6,b,e,c);
    face(0xcfc9b6,d,w,a);
    face(0xc4c3ae,a,b,e,w);
    face(0xd2d2bc,w,e,c,d);
  });

  // Light, mottled strip between the three crowns. The footprint stays
  // inside the dry oval. Its ends taper into the surrounding ground.
  const walk=new THREE.CatmullRomCurve3([[624,469],[636,470],[644,477],[651,487],[660,492]]
    .map(([x,y])=>new THREE.Vector3(x,0,y)));
  batch('qs_band_farm_walk',.96,face=>{
    let prev;
    for(let j=0;j<=36;j++){
      const t=j/36,p=walk.getPointAt(t),v=walk.getTangentAt(t);
      const r=1.64+2.58*Math.sin(Math.PI*t)**2+.13*Math.sin(t*19);
      const q=(d,h)=>[p.x-v.z*d,p.z+v.x*d,h];
      const row=[q(-r-.38,.062),q(-r,.062),q(-r,.034),q(r,.034),q(r,.062),q(r+.38,.062)];
      if(prev){
        face(0xcfc6ad,prev[2],row[2],row[3],prev[3]);
        for(const k of [0,4]){
          face(j%3?0xdedac6:0xcac5b3,prev[k],row[k],row[k+1],prev[k+1]);
          for(const m of [k,k+1]){
            const a=prev[m],b=row[m];
            face(0xaaa38e,a,b,[b[0],b[1],0],[a[0],a[1],0]);
          }
        }
      }
      prev=row;
    }
  });
  for(const [u,v,h,crownRadius] of grove){
    const [x,z]=farmWorld(u,v);
    trees.push({base:new THREE.Vector3(x,0,z),h,crownRadius,stemRadius:.093});
  }
  return root;
}
