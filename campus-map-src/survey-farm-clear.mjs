import * as THREE from 'three';
import {trimSurface} from './survey-cut.mjs';
import { farmPixel } from './survey-farm-grid.mjs';

// The terrain is one campus-wide indexed mesh, including both old pools.
// Coordinates are pixels in the uncropped north-up aerial, not the red inset.
const river=[-20,820,394,746],pond=[561,866,766,1080];
const fields=[-20,555,135,590],bend=[397,581,641,738];
const processed=new WeakSet();
const inside=([x0,x1,y0,y1],x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1;
const replaceTree=(x,y)=>inside(fields,x,y)||inside(pond,x,y)||
  (inside(river,x,y)&&!(x>590&&y>615));
const sourceOf=o=>o.parent?.userData.source||o.parent?.name||o.name||'';
const grove=/乔木、棕榈、岸边灌木|照片视野内的近岸乔木与灌木|校区绿化、沿河步道与球场/;
const foliage=/^(trunk$|leaf_)/;

// Keep or retire crowns according to the nearest stem in their own GLB
// batch. This keeps the trees on the Rende side intact at the crop edge.
function treeBases(stem){
  const p=new THREE.Vector3(),pos=stem.geometry.attributes.position;
  const bases=[];
  for(let i=0;i<pos.count;i++){
    p.fromBufferAttribute(pos,i).applyMatrix4(stem.matrixWorld);
    if(p.y<-.1||p.y>.21)continue;
    const [x,y]=farmPixel(p.x,p.z);
    if(x< -45||x>895||y<110||y>1110)continue;
    if(bases.some(b=>(x-b.x)**2+(y-b.y)**2<2.25))continue;
    bases.push({x,y,remove:replaceTree(x,y)});
  }
  return (x,y)=>{
    let nearest=400,remove=replaceTree(x,y);
    for(const b of bases){
      const d=(b.x-x)**2+(b.y-y)**2;
      if(d<nearest){nearest=d;remove=b.remove;}
    }
    return remove;
  };
}

export function clearFarm(root){
  root.updateWorldMatrix(true,true);
  const bases=new Map(),p=new THREE.Vector3();
  root.traverse(node=>{
    if(node.isMesh&&node.material?.name==='trunk'&&grove.test(sourceOf(node))&&
      !processed.has(node.geometry))bases.set(node.parent,treeBases(node));
  });
  root.traverse(node=>{
    const coords=node.userData.trees;
    if(coords&&grove.test(node.userData.source||node.name)){
      for(let i=coords.length-2;i>=0;i-=2){
        if(replaceTree(...farmPixel(coords[i]*.1,coords[i+1]*.1)))coords.splice(i,2);
      }
    }
    if(!node.isMesh||node.isInstancedMesh||processed.has(node.geometry))return;
    const source=sourceOf(node),mat=node.material?.name||'',g=node.geometry;
    const soil=/水面、绿地与自然岸坡/.test(source)&&
      ['grass_bank','water','soil_bank','facade'].includes(mat);
    const walks=mat==='qs_slab',turf=mat==='qs_turf';
    const tree=grove.test(source)&&foliage.test(mat);
    const garden=mat==='facade'&&/校区绿化、沿河步道与球场/.test(source);
    const bank=/滨水卵石边|照片视野内的近岸乔木与灌木/.test(source)&&
      /^(rock_|green_|hedge_|facade$)/.test(mat);
    if(/鹤鸣苑北侧棚架[12]/.test(source)||/^field_(garden|path)$/.test(mat)){
      // Preview groups may be re-enabled after an HD tile unloads.
      g.setIndex([]);node.visible=false;processed.add(g);return;
    }
    if(!(soil||walks||tree||turf||bank||garden))return;
    processed.add(g);
    const pos=g.attributes.position;
    if(soil||walks){
      const points=Array.from({length:pos.count},(_,i)=>{
        p.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld);
        return farmPixel(p.x,p.z);
      });
      trimSurface(g,points,soil?[river,pond]:[fields,bend]);
      return;
    }
    const drop=new Uint8Array(pos.count),retire=bases.get(node.parent)??replaceTree;
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld);
      const [x,y]=farmPixel(p.x,p.z);
      if(x< -45||x>895||y<110||y>1110)continue;
      // The .088 m roundabout shares the material of the .064 m marsh.
      if(turf)drop[i]=x>625&&x<860&&y>754&&y<998&&Math.abs(p.y-.064)<.001;
      else if(tree)drop[i]=retire(x,y);
      else if(garden)drop[i]=x>231&&x<653&&y>237&&y<564;
      else drop[i]=inside(river,x,y)||inside(pond,x,y);
    }
    if(!drop.includes(1))return;
    const ix=g.index?.array,n=ix?.length??pos.count,keep=[];
    for(let i=0;i<n;i+=3){
      const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,c=ix?ix[i+2]:i+2;
      if(!(drop[a]||drop[b]||drop[c]))keep.push(a,b,c);
    }
    g.setIndex(keep);
    if(tree){
      // survey-trees samples the position buffer directly for extra leaves.
      const below=new THREE.Vector3(0,-4,0).applyMatrix4(node.matrixWorld.clone().invert());
      for(let i=0;i<pos.count;i++)if(drop[i])pos.setXYZ(i,below.x,below.y,below.z);
      pos.needsUpdate=true;
    }
  });
}
