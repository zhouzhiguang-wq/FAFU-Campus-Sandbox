import * as THREE from 'three';

// Plan (781.6,648.4). The spoke ends are 27.11 m from the centre, the
// inner kerb begins at 29.44 m. The continuous qs_turf is already below.
const inside=p=>(p.x+157.896)**2+(p.z-72.17)**2<27.5**2;
const processed=new WeakSet();

// The overview batches the garden paving with distant paths. Keep those
// triangles, the independently placed lamps and the road geometry intact.
export function alignHemingIsland(root){
  const p=new THREE.Vector3();
  root.updateWorldMatrix(true,true);
  root.traverse(node=>{
    if(!node.isMesh||node.isInstancedMesh)return;
    const source=node.parent?.userData.source||node.parent?.name||'';
    const mat=node.material?.name,geo=node.geometry;
    if(!source.includes('校区绿化、沿河步道与球场') ||
       (mat!=='garden_paving' && mat!=='facade') || processed.has(geo))return;
    processed.add(geo);
    const pos=geo.attributes.position,idx=geo.index?.array,drop=new Uint8Array(pos.count);
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld);
      if(inside(p) && p.y>.12 && p.y<.133)drop[i]=1;
    }
    const faces=[],n=idx?.length??pos.count;
    for(let i=0;i<n;i+=3){
      const a=idx?idx[i]:i,b=idx?idx[i+1]:i+1,c=idx?idx[i+2]:i+2;
      if(!(drop[a]&&drop[b]&&drop[c]))faces.push(a,b,c);
    }
    if(faces.length!==n)geo.setIndex(faces);
    if(!faces.length)node.visible=false;
  });
}
