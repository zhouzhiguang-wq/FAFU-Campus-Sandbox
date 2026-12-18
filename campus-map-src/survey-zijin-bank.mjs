import * as THREE from 'three';
import {trimSurface} from './survey-cut.mjs';
import {alignZijinAnnex} from './survey-zijin-annex.mjs';

// Metres in the existing campus frame. The site is the open west forecourt
// and the two banks beyond it, excluding the path around the library itself.
export function onZijinShore(x,z){
  if(x>52 && x<75 && z>28 && z<56.9)return true;
  return x>3 && x<70 && z>Math.max(32,53-.48*x) && z<Math.min(109,89+.35*x);
}

const changed=new WeakSet();
const asXZ=(p,unit=1)=>Array.from({length:p.count},(_,i)=>[p.getX(i)*unit,p.getZ(i)*unit]);
const avenue=/校区绿化、沿河步道与球场|图书馆至子衿餐厅/;

// Reuse the remainder of the main channel verbatim. Find the ordered outline
// by matching the exported reach, so another small pond cannot be reshaped.
const westReach=[
  [53.14,25.25],[41.3,34.3],[32,39.4],[24.7,46.3],[15.6,55.6],
  [10.2,64.6],[7.3,71],[7.6,75.6],[10.1,77.5],[13,77],[21,72.2],
  [30.6,66.8],[38.1,61.7],[42.1,57.6],[44.3,52],[45.4,48.2],
  [46.6,42],[54.4,42.9]
];
export const channel=new THREE.CatmullRomCurve3(westReach.map(([x,z])=>new THREE.Vector3(x,0,z)));
// The balustrade, return stair and foreground rocks in F278F6D9 constrain
// the second shore, viewed from the north side of the dining terrace.
export const nearBank=new THREE.CatmullRomCurve3([
  [54.4,42.9],[55.25,43.24],[58.45,41.65],[60.5,39.74],[63.2,37.71],
  [66.61,35.03],[69.63,32.67],[72.36,30.75],[75.62,30.79],[78.22,34.98],[79.88,39.53],[81.19,40.61],[82.38,40.85]
].map(([x,z])=>new THREE.Vector3(x,0,z)));

function realignWater(m){
  const p=m.geometry.attributes.position;
  // Meshopt preview vertices use millimetres and are stored in triangle
  // order. Recover the same perimeter by cancelling paired internal edges.
  const unit=m.scale.x,idx=m.geometry.index;
  if(!idx||p.count!==33)return;
  const points=asXZ(p,unit),edges=new Map();
  for(let i=0;i<idx.count;i+=3)for(let j=0;j<3;j++){
    const a=idx.getX(i+j),b=idx.getX(i+(j+1)%3);
    if(!edges.delete(b*33+a))edges.set(a*33+b,[a,b]);
  }
  const next=new Map(edges.values()),outline=[];
  let start=points.findIndex(([x,z])=>Math.hypot(x-52.3,z+24.1)<.04);
  for(let i=0;i<33;i++){
    if(!points[start])return;
    outline.push(points[start]);start=next.get(start);
  }
  if(Math.abs(outline[3][0]-53.14)>.08||Math.abs(outline[10][1]-47.61)>.08)return;
  const revised=channel.getPoints(90).concat(nearBank.getPoints(37).slice(1));
  outline.splice(3,9,...revised.map(q=>[q.x,q.z]));
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(outline.flatMap(([x,z])=>[x/unit,p.getY(0),z/unit]),3));
  geometry.setIndex(THREE.ShapeUtils.triangulateShape(outline.map(v=>new THREE.Vector2(...v)),[]).flat().reverse());
  geometry.computeVertexNormals();
  m.geometry=geometry;
}

export function clearZijinShore(root){
  alignZijinAnnex(root);
  const obsolete=[];
  root.traverse(m=>{
    const {source,trees}=m.userData;
    if((source||m.name).includes('配楼小池')){obsolete.push(m);return;}
    if(trees && avenue.test(source)){
      for(let i=trees.length-2;i>=0;i-=2)
        if(onZijinShore(trees[i]/10,trees[i+1]/10))trees.splice(i,2);
    }
    const g=m.geometry;
    if(!m.isMesh||m.isInstancedMesh||!g||changed.has(g))return;
    const name=m.parent?.userData.source||m.parent?.name||m.name;
    const mat=m.material.name,p=g.attributes.position,unit=m.scale.x;
    if(avenue.test(name)){
      if(mat==='water' && name.includes('图书馆至子衿餐厅'))realignWater(m);
      if(/^(leaf_|trunk)/.test(mat)){
        // Both the triangle renderer and the canopy sampler read this batch.
        for(let i=0;i<p.count;i++)if(onZijinShore(p.getX(i),p.getZ(i)))p.setY(i,-5);
        const idx=g.index?.array,kept=[];
        for(let i=0;i<(idx?.length??p.count);i+=3){
          const a=idx?idx[i]:i,b=idx?idx[i+1]:i+1,c=idx?idx[i+2]:i+2;
          if(Math.min(p.getY(a),p.getY(b),p.getY(c))> -4)kept.push(a,b,c);
        }
        g.setIndex(kept);p.needsUpdate=true;
      }
    }else if(name.includes('西侧第一食堂')){
      if(mat==='qs_slab')trimSurface(g,asXZ(p,unit),[[56.6,66.8,69,76]]);
      if(/^leaf_/.test(mat)){
        trimSurface(g,asXZ(p,unit),[[59,67.8,70,92]]);
        // The foliage detailer also samples unreferenced points of clipped hedges.
        const attr=g.attributes.position;
        for(let i=0;i<attr.count;i++){
          const x=attr.getX(i),z=attr.getZ(i);
          if(x>59&&x<67.8&&z>70&&z<92)attr.setY(i,-1);
        }
        attr.needsUpdate=true;
      }
    }else if(name.includes('道路、步道')&&/^qs_(slab|asphalt|border|curb)$/.test(mat)){
      // RD83 was a white footway running diagonally through the new street.
      // RD159's round terminal overlapped the long tail of the small pond.
      const rects=[[47.1,56.5,94.8,109.1]];
      if(mat==='qs_slab')rects.push([-3.45,44,61,93.6]);
      else if(mat==='qs_curb'||mat==='qs_border')rects.push([-3.45,4,87.7,93.4]);
      trimSurface(g,asXZ(p,unit),rects);
    }else return;
    changed.add(g);
  });
  for(const old of obsolete){
    if(old===root)old.clear();else old.removeFromParent();
  }
}
