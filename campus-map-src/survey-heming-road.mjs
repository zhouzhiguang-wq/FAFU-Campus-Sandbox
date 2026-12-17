import * as THREE from 'three';
import plan from './campus-layout.json';

// Displacements of the original baked RD98 in the plan's z17 grid.
// Both WH and the approach to the circle stay on their original pavement.
// Use the immutable survey axis below even when the 2D route is updated.
const stations=[
  [668.3,0],[671.5,-.41],[674,-1.48],[677,-3],[680,-4.75],
  [683,-5.89],[685.7,-6.44],[688,-6.42],[691,-6.2],
  [734.15,1.3],[737.69,1.3],[744.74,0]
];
function shift(x){
  if(x<=668.3||x>=744.74)return 0;
  for(let i=1;i<stations.length;i++){
    const [end,to]=stations[i];
    if(x<=end){
      const [start,from]=stations[i-1];
      return from+(to-from)*(x-start)/(end-start);
    }
  }
}

// Project the road lines, diagonal hatch, lamps and trees through the same
// displacement. Split long lines so the markings follow the west bend.
export function hemingRoadFrame(frame,a,b){
  const f=frame(a,b),m=plan.metresPerPixel;
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const c=(b[0]-a[0])/length,s=(b[1]-a[1])/length;
  const station=(u,v)=>a[0]+(u*c-v*s)/m;
  function map(u,v){
    const h=shift(station(u,v))*m;
    return [u+s*h,v+c*h];
  }
  function draw(col,x,z,x2,z2,width,height,depth,material){
    const start=station(x,z),end=station(x2,z2);
    const steps=[0,1];
    if(Math.abs(end-start)>.001)for(const [p] of stations){
      const t=(p-start)/(end-start);
      if(t>.0001&&t<.9999)steps.push(t);
    }
    steps.sort((u,v)=>u-v);
    let [u,v]=map(x,z);
    for(const t of steps.slice(1)){
      const [r,q]=map(x+(x2-x)*t,z+(z2-z)*t);
      f.rect(col,(u+r)/2,(v+q)/2,height,Math.hypot(r-u,q-v)+.009,width,depth,material,Math.atan2(v-q,r-u));
      u=r;v=q;
    }
  }
  return {...f,
    line:(col,x,z,x2,z2,w=.102,h=.132)=>draw(col,x,z,x2,z2,w,h,.005),
    rect:(col,x,z,h,w,d,t,mat)=>draw(col,x-w/2,z,x+w/2,z,d,h,t,mat),
    lamp:(x,z,side)=>f.lamp(...map(x,z),side),
    sapling:(x,z,h)=>f.sapling(...map(x,z),h)
  };
}

const aligned=new WeakSet();
const {origin:[ox,oz],matrix:[a,b,c,d],worldOrigin:[wx,wz],metresPerUnit:scale}=plan.transform;
const factor=scale/(a*d-b*c);
const roadMaterials=new Set(['qs_asphalt','qs_border','qs_slab','qs_curb']);

// The source has one long triangle strip from 685.7 to 736.4. Cut the
// affected triangles only, carrying UVs and normals across every seam.
// Shared end coordinates also move the mouth of RD99 and taper RD97.
export function alignHemingRoad(root){
  root.updateWorldMatrix(true,true);
  root.traverse(mesh=>{
    const geometry=mesh.geometry;
    if(!mesh.isMesh||mesh.isInstancedMesh||!roadMaterials.has(mesh.material?.name)
      ||aligned.has(geometry))return;
    aligned.add(geometry);
    const g=geometry,p=g.attributes.position;
    const point=new THREE.Vector3();
    const affected=new Map();
    for(let i=0;i<p.count;i++){
      point.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);
      if(point.y<-.04||point.y>.28)continue;
      const u=point.x/scale+wx,v=point.z/scale+wz;
      const x=ox+a*u+b*v,y=oz+c*u+d*v;
      if(x<668.3||x>746.19||y<633||y>649)continue;
      if(mesh.material.name==='qs_slab'&&x<734)continue;
      affected.set(i,x);
    }
    if(!affected.size)return;
    const inv=mesh.matrixWorld.clone().invert();
    const delta=new THREE.Vector3(-b*factor,0,a*factor)
      .applyMatrix3(new THREE.Matrix3().setFromMatrix4(inv));
    const attrs=Object.entries(g.attributes);
    const extra=attrs.map(()=>[]);
    const faces=[];
    function between(i,j,x){
      const start=affected.get(i),end=affected.get(j);
      const t=(x-start)/(end-start);
      const id=p.count+extra[0].length/attrs[0][1].itemSize;
      for(let k=0;k<attrs.length;k++){
        const attr=attrs[k][1],arr=extra[k],size=attr.itemSize;
        for(let axis=0;axis<size;axis++){
          const read=idx=>idx<p.count ? attr.getComponent(idx,axis) : arr[(idx-p.count)*size+axis];
          arr.push(read(i)*(1-t)+read(j)*t);
        }
      }
      affected.set(id,x);
      return id;
    }
    function fan(poly){
      for(let k=2;k<poly.length;k++)faces.push(poly[0],poly[k-1],poly[k]);
    }
    const index=g.index?.array,count=index?.length??p.count;
    for(let i=0;i<count;i+=3){
      const i0=index?index[i]:i,i1=index?index[i+1]:i+1,i2=index?index[i+2]:i+2;
      if(!affected.has(i0)||!affected.has(i1)||!affected.has(i2)){
        faces.push(i0,i1,i2);continue;
      }
      let poly=[i0,i1,i2];
      for(const [x] of stations){
        if(x<671||x>744.74)continue;
        if(!poly.some(id=>affected.get(id)<x)||!poly.some(id=>affected.get(id)>x))continue;
        const left=[],right=[];
        for(let j=0;j<poly.length;j++){
          const u=poly[j],v=poly[(j+1)%poly.length],r=affected.get(u)-x,q=affected.get(v)-x;
          if(r<=0)left.push(u);
          if(r>=0)right.push(u);
          if(r*q<0){
            const id=between(u,v,x);
            left.push(id);right.push(id);
          }
        }
        fan(left);poly=right;
      }
      fan(poly);
    }
    if(extra[0].length){
      attrs.forEach(([key,attr],k)=>{
        const values=new Float32Array(attr.count*attr.itemSize+extra[k].length);
        if(attr.isInterleavedBufferAttribute){
          for(let j=0;j<attr.count;j++)for(let q=0;q<attr.itemSize;q++)values[j*attr.itemSize+q]=attr.getComponent(j,q);
        }else values.set(attr.array);
        values.set(extra[k],attr.count*attr.itemSize);
        g.setAttribute(key,new THREE.BufferAttribute(values,attr.itemSize));
      });
      g.setIndex(faces);
    }
    const positions=g.attributes.position;
    for(const [id,x] of affected){
      point.fromBufferAttribute(positions,id).addScaledVector(delta,shift(x));
      positions.setXYZ(id,point.x,point.y,point.z);
    }
    positions.needsUpdate=true;
    g.computeBoundingBox();g.computeBoundingSphere();
  });
}
