import * as THREE from 'three';
import {alignMinxuePorch} from './survey-minxue-porch.mjs';
import {alignMinxueEntrance} from './survey-minxue-fire.mjs';

// Local metres at T4S. +u looks across to building ⑤, +v follows RD161.
export const lane=[219.80216,-78.11622,.15670738];
const [x0,z0,a]=lane,c=Math.cos(a),s=Math.sin(a);
const done=new WeakSet();
const local=(x,z)=>[(x-x0)*c+(z-z0)*s,(z-z0)*c-(x-x0)*s];

export function onMinxueVerge(x,z){
  if(x<177||x>224||z< -116||z> -42)return false;
  const [u,v]=local(x,z);
  return u<0 && u> -31 && v> -29 && v<33;
}

function removeTriangles(geo,test){
  const {index,attributes:{position:p}}=geo,retained=[];
  const n=index?.count??p.count;
  for(let i=0;i<n;i+=3){
    const j=index?index.getX(i):i,k=index?index.getX(i+1):i+1,l=index?index.getX(i+2):i+2;
    const x=(p.getX(j)+p.getX(k)+p.getX(l))/3;
    if(x>177&&x<232){
      const z=(p.getZ(j)+p.getZ(k)+p.getZ(l))/3;
      if(z> -119&&z< -40 && test(...local(x,z)))continue;
    }
    retained.push(j,k,l);
  }
  if(retained.length!==n)geo.setIndex(retained);
}

export function alignMinxueLane(root){
  alignMinxuePorch(root);
  alignMinxueEntrance(root);
  root.traverse(m=>{
    const {source,trees}=m.userData;
    if(trees && /天演路街景|岸石与支撑树阵/.test(source)){
      for(let i=trees.length-2;i>=0;i-=2){
        if(onMinxueVerge(trees[i]/10,trees[i+1]/10))trees.splice(i,2);
      }
    }
    if(!m.isMesh||!m.geometry||done.has(m.geometry))return;
    const mat=m.material.name,geo=m.geometry;
    const name=m.parent?.userData.source||m.name;
    if(/天演路街景|岸石与支撑树阵/.test(name)){
      if(/^(leaf_|trunk)/.test(mat)){
        // The foliage pass reads raw vertices, including unindexed ones.
        const p=geo.attributes.position;
        for(let i=0;i<p.count;i++){
          const x=p.getX(i),z=p.getZ(i);
          if(onMinxueVerge(x,z))p.setY(i,-2);
        }
        p.needsUpdate=true;
      }
      // The original lamp heads outlived their poles in the survey mesh.
      if((mat==='lab_metal'||mat==='facade')&&name.includes('天演路街景'))
        removeTriangles(geo,(u,v)=>Math.abs(u)<11&&v> -8&&v<27);
    }else if(mat==='qs_gold'){
      // No centre dashes between the yellow fire box and the junction.
      removeTriangles(geo,(u,v)=>Math.abs(u)<.3&&v> -12&&v<31);
    }else if(mat==='qs_slab'){
      // The film shows a narrow dark kerb against grass, not paving.
      removeTriangles(geo,(u,v)=>u< -4&&u> -5.61&&v> -29&&v<32.72);
    }else if(['qs_border','qs_asphalt','qs_curb'].includes(mat)){
      // Move the west bend of the baked return lane down to the steps.
      // Keep the main carriageway, its two radii and the north end fixed.
      const p=geo.attributes.position;
      let moved=false;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=p.getZ(i);
        if(x<190||x>209||z< -92||z> -72)continue;
        const [u,v]=local(x,z);
        if(u> -16||u< -24||v< -4||v>4)continue;
        p.setXYZ(i,x-4.8,p.getY(i),z+5.72);
        moved=true;
      }
      if(moved){p.needsUpdate=true;geo.computeBoundingBox();geo.computeBoundingSphere();}
    }else return;
    done.add(geo);
  });
}
