import * as THREE from 'three';

const inside=([x0,x1,y0,y1],x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1;
// Coordinates are in the caller's local frame. Keep the original surface
// outside each opening, including on long triangles spanning the campus.
export function trimSurface(g,points,rectangles){
  const attrs=Object.entries(g.attributes),extra=attrs.map(()=>[]);
  const index=g.index?.array,n=index?.length??points.length,original=points.length;
  const faces=[];
  function cut(a,b,t){
    for(let k=0;k<attrs.length;k++){
      const attr=attrs[k][1],list=extra[k],size=attr.itemSize;
      for(let h=0;h<size;h++){
        const value=i=>i<original?attr.getComponent(i,h):list[(i-original)*size+h];
        list.push(value(a)*(1-t)+value(b)*t);
      }
    }
    const p=points[a],q=points[b];
    return points.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])-1;
  }
  // At each half-plane save the outer strip and pass the remaining polygon
  // to the next plane. Carry normal, colour and UV attributes through cuts.
  function clip(poly,r){
    if(r===rectangles.length){
      for(let i=2;i<poly.length;i++)faces.push(poly[0],poly[i-1],poly[i]);
      return;
    }
    const rect=rectangles[r];
    for(let j=0;j<4;j++){
      const axis=j>>1,sign=j%2?-1:1,limit=rect[j];
      if(poly.every(id=>sign*(points[id][axis]-limit)<=0)){
        clip(poly,r+1);return;
      }
    }
    if(poly.every(i=>inside(rect,...points[i])))return;
    for(let j=0;j<4&&poly.length>2;j++){
      const axis=j>>1,sign=j%2?-1:1,limit=rect[j];
      const outside=[],rest=[];
      for(let k=0;k<poly.length;k++){
        const a=poly[k],b=poly[(k+1)%poly.length];
        const u=(points[a][axis]-limit)*sign,v=(points[b][axis]-limit)*sign;
        if(u<=0)outside.push(a);
        if(u>=0)rest.push(a);
        if(u*v<0){
          const id=cut(a,b,u/(u-v));
          outside.push(id);rest.push(id);
        }
      }
      if(outside.length>=3)clip(outside,r+1);
      poly=rest;
    }
  }
  for(let i=0;i<n;i+=3)clip(index?[index[i],index[i+1],index[i+2]]:[i,i+1,i+2],0);
  if(extra[0].length)attrs.forEach(([name,attr],k)=>{
    const size=attr.itemSize,values=new Float32Array(size*points.length);
    for(let i=0;i<original;i++)for(let h=0;h<size;h++)values[size*i+h]=attr.getComponent(i,h);
    values.set(extra[k],size*original);
    g.setAttribute(name,new THREE.BufferAttribute(values,size));
  });
  g.setIndex(faces);
}
