import * as THREE from 'three';

// Small overlapping crowns. A shared low-poly shell keeps the close-up
// foreground shrubs inexpensive even in the phone preview.
export function bowenBush(kit,f){
  const leaf=kit.material('bowen_leaf_privet',{roughness:.91});
  const geo=new THREE.IcosahedronGeometry(1,1),p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const r=1+.124*Math.sin(42*x+64*y+71*z);
    p.setXYZ(i,r*x,r*y,r*z);
  }
  return (col,x,z,h,w,d,t,yaw=0)=>f.shape(geo,col,x,z,h,w,d,t,leaf,yaw);
}
