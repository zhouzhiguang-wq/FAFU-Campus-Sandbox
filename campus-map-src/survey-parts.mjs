import * as THREE from 'three';

export function parts(scene,materials,name){
  const root=new THREE.Group();
  scene.add(root);root.name=name;
  const block=new THREE.BoxGeometry(),bar=new THREE.CylinderGeometry(1,1,1,10);
  const globe=new THREE.SphereGeometry(1,16,12),flat=new THREE.PlaneGeometry();
  const up=new THREE.Vector3(0,1,0),tmp=new THREE.Object3D();
  function material(name,props={}){
    const m=new THREE.MeshStandardMaterial({name,roughness:.79,...props});
    materials.add(m);
    return m;
  }
  const solid=material('site_parts'),lamp=material('night_lamp'),metal=material('site_trim',{roughness:.44,metalness:.38});
  const batches=new Map();
  function make(shape,mat,col,placement){
    const id=shape.uuid+mat.uuid;
    if(!batches.has(id))batches.set(id,{shape,mat,items:[]});
    tmp.updateMatrix();
    const matrix=tmp.matrix.clone();
    if(placement)matrix.premultiply(placement);
    batches.get(id).items.push([matrix,new THREE.Color(col)]);
  }
  // Local geometry can follow a building while road furniture in the
  // same batch stays in its original surveyed position.
  function frame(x,z,a=0,y=0,placement=null){
    const c=Math.cos(a),s=Math.sin(a);
    function at(u,v,h){return new THREE.Vector3(x+c*u-s*v,y+h,z+c*v+s*u)}
    function shape(geo,col,u,v,h,w,d,t,mat,angle=0,pitch=0,roll=0){
      tmp.position.copy(at(u,v,h));
      tmp.rotation.set(pitch,-a-angle,roll,'YXZ');
      tmp.scale.set(w,t,d);
      make(geo,mat,col,placement);
    }
    function box(col,u,v,h,w,d,t,mat=solid,angle=0,pitch=0,roll=0){
      shape(block,col,u,v,h,w,d,t,mat,angle,pitch,roll);
    }
    function oval(col,u,v,h,w,d,t,angle=0,pitch=0,roll=0){
      shape(globe,col,u,v,h,w,d,t,solid,angle,pitch,roll);
    }
    function tube(col,p,b,r,mat=metal){
      const start=at(...p),end=at(...b),axis=end.clone().sub(start);
      tmp.position.lerpVectors(start,end,.5);
      tmp.scale.set(r,axis.length(),r);
      tmp.quaternion.setFromUnitVectors(up,axis.normalize());
      make(bar,mat,col,placement);
    }
    function face(mat,u,v,h,w,t,angle=0,pitch=0){
      shape(flat,0xffffff,u,v,h,w,1,t,mat,angle,pitch);
    }
    return {at,box,tube,oval,face,shape};
  }
  function texture(id,w,h,draw,options={}){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const ctx=c.getContext('2d');
    ctx.textAlign='center';ctx.textBaseline='middle';
    draw(ctx);
    const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;
    return material(id,{map,...options});
  }
  function finish(){
    for(const {shape,mat,items} of batches.values()){
      const mesh=new THREE.InstancedMesh(shape,mat,items.length);
      items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});
      mesh.castShadow=shape!==flat && mat!==lamp;
      mesh.receiveShadow=true;
      root.add(mesh);
    }
  }
  return {root,metal,solid,lamp,frame,finish,material,texture};
}
