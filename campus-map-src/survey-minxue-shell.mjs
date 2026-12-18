import * as THREE from 'three';

// Metres in the wing's own frame (not the somewhat different street grid).
// +x from 301 towards 303, +z towards the canal. The source footprint was
// surveyed before the Dec 18 walk; the road and west portal are separate.
export const wing=[229.52961,-76.8322,.211273712];
const [X,Z,yaw]=wing, c=Math.cos(yaw),s=Math.sin(yaw);
const corrected=new WeakSet();
export const level=3.76, deck=2*level+.065;
export function clearSouthWing(root,detail=false){
  const p=new THREE.Vector3(),inv=new THREE.Matrix4();
  root.traverse(mesh=>{
    if(!detail && mesh.userData.campusId==='T11' && mesh.userData.trees){
      const a=mesh.userData.trees;
      for(let j=a.length-2;j>=0;j-=2){
        const z=(a[j+1]/10-Z)*c-(a[j]/10-X)*s;
        if(z>-18.9&&z<0)a.splice(j,2);
      }
    }
    const g=mesh.geometry;
    if(!mesh.isMesh||!g||corrected.has(g))return;
    if(!detail){
      let parent=mesh;
      while(parent&&parent.userData.campusId!=='T11')parent=parent.parent;
      if(!parent)return;
    }
    corrected.add(g);
    const pos=g.attributes.position,idx=g.index,keep=[],flags=new Uint8Array(pos.count);
    inv.copy(mesh.matrixWorld).invert();
    const foliage=/^leaf_/.test(mesh.material?.name);
    let moved=false;
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
      const x=(p.x-X)*c+(p.z-Z)*s,z=(p.z-Z)*c-(p.x-X)*s;
      // Keep the separate survey of the garage, trees along the canal,
      // the blue road sign and the raised gold lettering on the west tower.
      if(z>16.25) continue;
      const lettering=x<-1.69&&x>-1.87&&z>4.3&&z<8.95&&p.y>12.65&&p.y<18.15;
      if(!lettering && (z>-18.9 || (x<6.5&&z>-25.4))){
        flags[i]=1;
        // Foliage decorations sample positions, including unindexed vertices.
        if(foliage){p.y=0;p.applyMatrix4(inv);pos.setXYZ(i,p.x,p.y,p.z);moved=true;}
      } else if(z<=-18.9 && (p.y>18.39 || Math.abs(p.y-18.015)<.006)){
        // Extend piers, then lift the existing north roof and stair crowns.
        p.y+=level;p.applyMatrix4(inv);pos.setXYZ(i,p.x,p.y,p.z);moved=true;
      }
    }
    const read=i=>idx?idx.getX(i):i,n=idx?.count??pos.count;
    for(let i=0;i<n;i+=3){
      const a=read(i),b=read(i+1),d=read(i+2);
      if(!(flags[a]||flags[b]||flags[d]))keep.push(a,b,d);
    }
    if(keep.length!==n)g.setIndex(keep);
    if(moved){pos.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();}
  });
}

// Sixth floor over the existing north court. Reuse its bay spacing. The
// unfilmed side stays schematic, including its two old open galleries.
export function upperFloor(kit,f,glass){
  const {box,tube}=f;
  const wall=0xd7cfc4,frame=0x293639;
  for(const [x0,x1,z,side] of [[-3.6,81.2,-66.6,-1],[-3.6,81.2,-49.5,1],[-3.5,77.3,-25.77,-1]]){
    for(const h of [18.78,22.52])box(wall,(x0+x1)*.5,z+side*.35,h,x1-x0+.6,1.14,.24);
    for(let i=0;i<12;i++){
      const step=(x1-x0)/12,x=x0+step*(i+.5);
      box(frame,x,z+side*.29,20.58,step-.99,.13,2.51);
      for(let k=-2;k<=2;k++){
        box(0x4a6875,x+k*(step-1.07)/5,z+side*.37,20.58,(step-1.07)/5-.052,.053,2.39,glass);
      }
      box(frame,x,z+side*.41,21.12,step-.99,.05,.065);
    }
  }
  // Restore a fifth walkway above the retained four.
  for(const [x,z,len,d,rot,bays] of [[36.38,-28.35,74.91,4.7,0,11],[77.18,-37.49,24.32,10.37,Math.PI/2,4]]){
    box(wall,x,z,18.675,len,d,.36,kit.solid,rot);
    for(const sign of rot?[1,-1]:[-1]){
      const along=u=>[x+Math.cos(rot)*u-Math.sin(rot)*sign*(d/2-.3),z+Math.sin(rot)*u+Math.cos(rot)*sign*(d/2-.3)];
      for(let j=0;j<bays;j++){
        const at=along(len*((j+.5)/bays-.5));
        box(wall,...at,19.31,len*.43/bays,.28,.92,kit.solid,rot);
      }
      for(let j=0;j<5;j++)tube(frame,[...along(-len/2),18.99+.228*j],[...along(len/2),18.99+.228*j],.019);
    }
  }
  // The old middle roof met the demolished southern elevation.
  box(wall,38,-21.96,22.4,81,8.1,.4);
  box(wall,77.34,-22,11.27,.36,8.4,22.54);
  box(wall,-3.44,-22,11.27,.33,8.2,22.54);
}
