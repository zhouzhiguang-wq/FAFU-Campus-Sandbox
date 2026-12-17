import * as THREE from 'three';

const cx=-108.3046,cz=-71.974,c=Math.cos(Math.PI/15),s=Math.sin(Math.PI/15);
const corrected=new WeakSet();

// Local coordinates follow the building, with the approach across -u and
// the service lane along +v. Leave the north gate and river bank intact.
function surveyed(u,v){
  return (u> -82&&u< -12&&v> -21.8&&v<45.4) ||
    (u>=-12&&u<54&&v>10&&v<48) || (u>=54&&u<70&&v>17&&v<41);
}
export function rendePlanting(x,z){
  const dx=x-cx,dz=z-cz;
  return surveyed(c*dx+s*dz,c*dz-s*dx);
}

export function alignRende(root){
  const p=new THREE.Vector3();
  root.updateWorldMatrix(true,true);
  root.traverse(node=>{
    const {trees}=node.userData;
    if(trees?.length)for(let i=trees.length-2;i>=0;i-=2){
      if(rendePlanting(trees[i]*.1,trees[i+1]*.1))trees.splice(i,2);
    }
    if(!node.isMesh||node.isInstancedMesh||corrected.has(node.geometry))return;
    const name=node.material?.name||'',geo=node.geometry;
    const grove=/^(trunk|leaf_|photo_stake)/.test(name);
    const path=name==='qs_slab',curb=name==='qs_curb';
    const tower=/仁德楼/.test(node.name)||node.parent?.userData.campusId==='P03';
    if(!grove&&!path&&!curb&&!tower)return;
    if(!geo.boundingBox)geo.computeBoundingBox();
    const b=geo.boundingBox.clone().applyMatrix4(node.matrixWorld);
    if(b.min.x> -33||b.max.x< -209||b.max.z< -112||b.min.z>0)return;
    corrected.add(geo);
    const pts=geo.attributes.position;
    const inv=node.matrixWorld.clone().invert();
    const zero=new THREE.Vector3(cx,-4,cz).applyMatrix4(inv);
    const removed=new Uint8Array(pts.count);
    for(let i=0;i<pts.count;i++){
      p.fromBufferAttribute(pts,i).applyMatrix4(node.matrixWorld);
      const dx=p.x-cx,dz=p.z-cz;
      if(dx< -100||dx>73||dz< -51||dz>70)continue;
      const u=c*dx+s*dz,v=c*dz-s*dx;
      if(grove){
        if(!surveyed(u,v))continue;
        // Old foliage samples are gathered from vertex positions as well
        // as from the index, so discard both representations.
        pts.setXYZ(i,zero.x,zero.y,zero.z);
      }else if(path){
        if(u<=-90||u> -22||v<16||v>39)continue;
      }else if(curb){
        if(u> -17||u< -27.6||v< -21.8||v>20.7)continue;
      }else{
        // Replace the former projecting south entrance and its paved
        // forecourt, but keep the wall behind and the eaves above.
        const portico=Math.abs(u)<16&&v>22.02&&v<34.1&&p.y<8.4&&
          !/^(hy_banner|hy_trim|hy_shade|qs_white|hy_sill)$/.test(name);
        const lamp=(name==='hy_banner'||name==='hy_trim'||name==='hy_shade')&&v>26.5&&u<58;
        if(!portico&&!lamp)continue;
      }
      removed[i]=1;
    }
    if(!removed.includes(1))return;
    if(grove)pts.needsUpdate=true;
    const ix=geo.index?.array,n=ix?.length??pts.count,keep=[];
    for(let i=0;i<n;i+=3){
      const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,d=ix?ix[i+2]:i+2;
      if(!(removed[a]||removed[b]||removed[d]))keep.push(a,b,d);
    }
    if(keep.length)geo.setIndex(keep);
    else node.visible=false;
  });
}
