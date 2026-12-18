import * as THREE from 'three';
import {trimSurface} from './survey-cut.mjs';
import {local} from './survey-south-line.mjs';

// The original gate is a separate feature. Streets and the temporary grove
// belong to unrelated shared tiles, so cut those in the same frame on every LOD.
const done=new WeakSet();
export function clearSouthStreet(root,tile=''){
  const p=new THREE.Vector3();
  root.traverse(node=>{
    const label=tile||node.userData.source||node.parent?.userData.source||node.parent?.name||'';
    const yard=label.includes('鹿鸣苑南侧')&&label.includes('楼前');
    const roads=label.includes('道路、步道与连续路口');
    // In the original tile a solar lamp passes through the 2# hut roof
    // and a strip of generic trees occupies both sides of its approach.
    const verge=label.includes('路边行道树和防撞栏')&&label.includes('TD4');
    const lamp=label.includes('双桥与鹿鸣苑')&&label.includes('太阳能弯臂路灯');
    if(!yard&&!roads&&!verge&&!lamp)return;
    const clearVerge=(x,z)=>x>86&&x<110&&z> -134.4&&z< -90;
    const trees=node.userData.trees;
    if((yard||verge)&&trees)for(let j=trees.length-2;j>=0;j-=2){
      const [x,z]=local(trees[j]/10,trees[j+1]/10);
      if(verge?clearVerge(x,z):(x<115&&z>5)||(x>186&&x<195&&z> -75&&z< -20))trees.splice(j,2);
    }
    const g=node.geometry;
    if(!node.isMesh||!g||done.has(g))return;
    done.add(g);
    const pos=g.attributes.position,points=Array.from({length:pos.count},(_,i)=>{
      p.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld);
      return local(p.x,p.z);
    });
    if(roads){
      trimSurface(g,points,[[-21,188,-23.5,-4],[-13,15,-4,23.5],[96,117,-4,29],
        [188,216,-89,-6]]);
    }else{
      // Remove whole faces of the redundant foreground trees, fence and
      // parking strip without slicing through the opposite, north walkway.
      const ix=g.index?.array,n=ix?.length??pos.count,faces=[];
      const omit=points.map(([x,z])=>verge||lamp?clearVerge(x,z):(z> -9.5&&(x<116||z<4))||
        (x>186&&x<195&&z> -75&&z< -20));
      for(let i=0;i<n;i+=3){
        const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,c=ix?ix[i+2]:i+2;
        if(!omit[a]&&!omit[b]&&!omit[c])faces.push(a,b,c);
      }
      g.setIndex(faces);
      // The extra foliage pass samples positions even for unreferenced leaves.
      if(/^leaf_/.test(node.material.name)){
        omit.forEach((q,i)=>{if(q)pos.setY(i,-5)});
        pos.needsUpdate=true;
      }
    }
    g.computeBoundingBox();g.computeBoundingSphere();
  });
}
