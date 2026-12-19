import * as THREE from 'three';
import {libraryBank,diningBank,nearBank,parkingOffset} from './survey-zijin-lines.mjs';
import {trimSurface} from './survey-cut.mjs';
import {alignZijinAnnex} from './survey-zijin-annex.mjs';

// Metres in the existing campus frame. The site is the open west forecourt
// and the two banks beyond it, excluding the path around the library itself.
export function onZijinShore(x,z){
  // The trees along Qunji Road are individually spaced around the displays.
  if(x>48 && x<142 && z>98+.17*(x-80) && z<153.3+.176*(x-102))return true;
  // Remove the old isolated riverside grove, including the tree at
  // (25.45,38.55) that would otherwise grow through the new centreline.
  if(x>30&&x<44&&z>14&&z<27)return true;
  if(x>6&&x<41&&z>34.4&&z<50)return true;
  if(x> -45 && x<=7 && z>39 && z<81.6)return true;
  if(x>52 && x<75 && z>28 && z<56.9)return true;
  return x>3 && x<70 && z>Math.max(32,53-.48*x) && z<Math.min(109,89+.35*x);
}

// A second tree at the mouth belongs to the north exit batch. Its crown,
// trunk and preview marker must move together, separately from the garage.
function apronTree(x,z){
  return x>39.51&&x<47.91&&z>20.06&&z<28.91?[x-3.26,z+5.2]:null;
}
const changed=new WeakSet();
const asXZ=(p,unit=1)=>Array.from({length:p.count},(_,i)=>[p.getX(i)*unit,p.getZ(i)*unit]);
const avenue=/校区绿化、沿河步道与球场|图书馆至子衿餐厅/;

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
  const revised=libraryBank.getPoints(224).concat(diningBank.getPoints(360),nearBank.getPoints(48).slice(1));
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
    if(trees && source==='校园 · 博文图书馆' && !changed.has(trees)){
      for(let i=0;i<trees.length;i+=2){
        const x=trees[i]/10,z=trees[i+1]/10;
        const q=apronTree(x,z)||parkingOffset(x,z);
        if(q){trees[i]=Math.round(q[0]*10);trees[i+1]=Math.round(q[1]*10);}
      }
      changed.add(trees);
    }
    if(trees && avenue.test(source)){
      for(let i=trees.length-2;i>=0;i-=2)
        if(onZijinShore(trees[i]/10,trees[i+1]/10))trees.splice(i,2);
    }
    const g=m.geometry;
    if(!m.isMesh||m.isInstancedMesh||!g||changed.has(g))return;
    const name=m.parent?.userData.source||m.parent?.name||m.name;
    const mat=m.material.name,p=g.attributes.position,unit=m.scale.x;
    // Remove the baked straight ditch and its isolated crossing from both
    // the full model and the combined preview. Leave the doorway apron intact.
    if(name.includes('子衿餐厅')&&!name.includes('图书馆')){
      const idx=g.index?.array,keep=[];
      for(let i=0;i<(idx?.length??p.count);i+=3){
        const a=idx?idx[i]:i,b=idx?idx[i+1]:i+1,c=idx?idx[i+2]:i+2;
        const x=(p.getX(a)+p.getX(b)+p.getX(c))*unit/3-78.54;
        const z=(p.getZ(a)+p.getZ(b)+p.getZ(c))*unit/3-96.33;
        const u=.97846*x+.2064*z,v=.97846*z-.2064*x;
        if(u>3 && u<46.3 && v>2.5 && v<10.7 && p.getY(a)*unit<1)continue;
        keep.push(a,b,c);
      }
      if(keep.length!==(idx?.length??p.count))g.setIndex(keep);
    }
    const preview=m.parent?.userData.source==='校园 · 博文图书馆';
    if(name.includes('林荫弯道与车库出口')&&/^(trunk|leaf_|photo_stake)/.test(mat)){
      for(let i=0;i<p.count;i++){
        const q=apronTree(p.getX(i)*unit,p.getZ(i)*unit);
        if(q)p.setXYZ(i,q[0]/unit,p.getY(i),q[1]/unit);
      }
      p.needsUpdate=true;
      g.computeBoundingBox();g.computeBoundingSphere();
    }else if(name.includes('图书馆南侧车库')||preview){
      // The old long straight is a single box. Rebuild it with real sections.
      if(mat==='qs_asphalt'||mat==='qs_gold'){
        g.setIndex([]);m.visible=false;
      }else if(preview?mat==='facade':mat!=='qs_slab'){
        // The nine baked bicycles stood on the island at the garage
        // mouth. The new parking rows begin after the side apron.
        if(preview||/^(court_metal|dorm_recess|hy_shade|hy_steel|survey_wood)$/.test(mat)){
          const c=Math.cos(1.687),s=Math.sin(1.687),idx=g.index?.array,keep=[];
          for(let k=0;k<(idx?.length??p.count);k+=3){
            const a=idx?idx[k]:k,b=idx?idx[k+1]:k+1,d=idx?idx[k+2]:k+2;
            const x=p.getX(a)*unit-36.704,z=p.getZ(a)*unit+11.02,h=p.getY(a)*unit;
            const u=x*c+z*s,v=x*s-z*c;
            if(u>33.3&&u<45.1&&v>14.35&&v<16.15&&h>.18&&h<1.25)continue;
            keep.push(a,b,d);
          }
          if(keep.length!==(idx?.length??p.count))g.setIndex(keep);
        }
        for(let i=0;i<p.count;i++){
          const x=p.getX(i)*unit,z=p.getZ(i)*unit;
          const q=preview&&apronTree(x,z)||parkingOffset(x,z);
          if(q)p.setXYZ(i,q[0]/unit,p.getY(i),q[1]/unit);
        }
        p.needsUpdate=true;
        g.computeBoundingBox();g.computeBoundingSphere();
      }
    }else if(avenue.test(name)){
      if(mat==='water' && name.includes('图书馆至子衿餐厅'))realignWater(m);
      if(/^(leaf_|trunk)/.test(mat)){
        // The crowns behind the palms are a separate clump on the near
        // side of the service road. Preserve the stems and the path gap.
        // Both the triangle renderer and the canopy sampler read this batch.
        for(let i=0;i<p.count;i++){
          const x=p.getX(i)*unit,z=p.getZ(i)*unit;
          if(onZijinShore(x,z))p.setY(i,-5/unit);
          else if(z>=81.6 && z<92 && x> -31 && x< -17)
            p.setY(i,p.getY(i)*(.754+.246*THREE.MathUtils.smoothstep(x,-22,-17)));
        }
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
      // Replace the former T of tarmac on the grass with the transverse
      // service path and the separate narrow flagstone walk (155518, 01:30).
      const rects=[[46,56.5,94.8,109.1],[44,61,109,129],[61,104,119,138.5],
        [61,69,138.5,142.4]];
      if(mat==='qs_slab')rects.push([-3.45,44,61,93.6],[-51,59,0,56]);
      else if(mat==='qs_curb'||mat==='qs_border')rects.push([-3.45,4,87.7,93.4]);
      trimSurface(g,asXZ(p,unit),rects);
    }else return;
    changed.add(g);
  });
  for(const old of obsolete){
    if(old===root)old.clear();else old.removeFromParent();
  }
}
