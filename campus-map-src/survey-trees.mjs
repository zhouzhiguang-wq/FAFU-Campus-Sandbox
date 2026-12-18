import * as THREE from 'three';

// Make a spray of distinct leaves on tapering branchlets. The cutout is used
// by the shadow pass as well as the double-sided leaf surfaces.
export function leaves(random) {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=384;
  const g=canvas.getContext('2d');
  const blades=[];
  function branch(x,y,angle,len,d){
    const nx=x+Math.cos(angle)*len,ny=y+Math.sin(angle)*len;
    g.lineWidth=.85+d*.55;
    g.strokeStyle=d>2?'#705438':'#5a6327';
    g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();
    if(d) {
      for(let i=-1;i<=1;i++)branch(nx,ny,angle+.65*i+random()*.57-.285,len*(.59+random()*.22),d-1);
    } else {
      for(let k=0;k<14;k++){
        const a=angle+(random()-.5)*4.7;
        const r=random()*30;
        blades.push([nx+Math.cos(a)*r,ny+Math.sin(a)*r,a,7+random()*12]);
      }
    }
  }
  for(let k=-1;k<=1;k++)branch(189,327,-1.56+.70*k,67,3);
  for(const [x,y,a,s] of blades){
    const v=Math.round(43*random()+31*(1-y/384));
    g.save();g.translate(x,y);g.rotate(a);
    g.beginPath();g.moveTo(-s*.63,0);
    g.quadraticCurveTo(s*.15,-s*.48,s*.63,0);
    g.quadraticCurveTo(s*.11,s*.44,-s*.63,0);
    g.fillStyle='rgb('+(43+v)+','+(74+v)+','+(29+.41*v)+')';
    g.fill();g.restore();
  }
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  return map;
}

export function makeFoliage(){
  let seed=19092;
  const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const mat=new THREE.MeshStandardMaterial({map:leaves(rand),side:THREE.DoubleSide,
    alphaTest:.39,roughness:.91,emissive:0x091006,emissiveIntensity:.36});
  mat.name='summer_sprays';
  const proxy=new THREE.Object3D(),color=new THREE.Color();
  const palette=[0xb8ddae,0xfff4b0,0xc0c78b,0xfbffe0,0xc7f4cf];
  const sheet=new THREE.PlaneGeometry();
  // All positions supplied below are world coordinates. Keep the instance
  // batch local to its tile, so eviction cannot leave ghost foliage.
  function scatter(root,points){
    if(!points.length)return;
    const batch=new THREE.InstancedMesh(sheet,mat,points.length);
    batch.name='枝梢与透光树叶';
    batch.castShadow=batch.receiveShadow=true;
    const inv=root.matrixWorld.clone().invert();
    points.forEach(([x,y,z,width,angle,tilt],i)=>{
      proxy.position.set(x,y,z);
      proxy.rotation.set(tilt,angle,rand()*.94-.47,'YXZ');
      proxy.scale.set(width,width*(.75+rand()*.45),1);
      proxy.updateMatrix();
      batch.setMatrixAt(i,proxy.matrix.premultiply(inv));
      batch.setColorAt(i,color.set(palette[Math.floor(rand()*5)]).multiplyScalar(.82+rand()*.33));
    });
    root.add(batch);
  }
  function grove(root,trees){
    const points=[];
    const forks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.28,1,1,6),
      new THREE.MeshStandardMaterial({color:0x534536,roughness:1}),trees.length*5);
    const up=new THREE.Vector3(0,1,0);
    trees.forEach(({base,h,crownRadius,stemRadius},i)=>{
      const r=crownRadius ?? h*(h>10 ? .205 : .29);
      const start=base.clone();start.y+=.32*h;
      const phase=rand()*6;
      for(let j=0;j<5;j++){
        const a=j*2.4+phase;
        const d=r*(.42+.24*rand());
        const end=base.clone().add(new THREE.Vector3(d*Math.cos(a),(.54+rand()*.22)*h,d*Math.sin(a)));
        proxy.position.lerpVectors(start,end,.5);
        const radius=stemRadius ? .53*stemRadius : .014*h;
        proxy.scale.set(radius,start.distanceTo(end),radius);
        proxy.quaternion.setFromUnitVectors(up,end.sub(start).normalize());
        proxy.updateMatrix();forks.setMatrixAt(5*i+j,proxy.matrix);
      }
      for(let j=0;j<30;j++){
        const a=j*2.4+phase;
        const t=(j+rand())/30;
        const d=r*(.86+rand()*.32)*Math.sqrt(1-(2*t-1)**2);
        points.push([base.x+d*Math.sin(a),base.y+h*(.43+t*.55),base.z+d*Math.cos(a),
          r*(1.12+rand()*.61),a+rand()*.84-.42,rand()*1.5-.97]);
      }
    });
    forks.castShadow=forks.receiveShadow=true;
    root.add(forks);
    scatter(root,points);
  }
  function dress(root){
    const points=[],bins=new Set(),p=new THREE.Vector3();
    root.traverseVisible(mesh=>{
      if(!mesh.isMesh || mesh.isInstancedMesh || !/^leaf_/.test(mesh.material?.name))return;
      const pos=mesh.geometry.attributes.position;
      for(let i=0;i<pos.count;i+=2){
        p.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
        if(p.y<.47 || (p.y<5 && p.x>38.4 && p.x<43.2 &&
          (Math.abs(p.z+1.58)<1.1 || Math.abs(p.z+19.5)<1.1)))continue;
        const size=p.y<1.68 ? .47 : 1.27;
        const key=Math.round(p.x/size)+Math.round(p.z/size)*4096+Math.round(p.y/size)*16777216;
        if(bins.has(key))continue;
        bins.add(key);
        points.push([p.x,p.y,p.z,(1.16+rand()*.57)*size,rand()*6.28,rand()*2.6-1.3]);
      }
    });
    scatter(root,points);
  }
  return {grove,dress};
}
