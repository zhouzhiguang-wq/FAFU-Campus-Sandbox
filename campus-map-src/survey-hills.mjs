import * as THREE from 'three';

// Cues from IMG_20261216_104046: the first ridge is distinctly darker
// than the saddle behind it. Keep the map elevations and the real sun
// response. Three's scene fog adds the last layer of aerial perspective.
export const hillsideGLSL=`
    float radial=length(pt.xz);
    // Wrap a continuous forest coordinate around the terrain. Projecting
    // onto XZ alone smears the crowns into stripes on grazing slopes.
    vec2 wood=pt.xz*(.26+(820.+pt.y)/max(radial,1.));
    float valley=grain(pt.xz*.0063+vec2(.011,-.003)*pt.y);
    float stand=grain(wood*.024+valley*2.7);
    vec2 slope=wood+vec2(12.*stand,19.*valley);
    float groupTone=grain(slope*.068);
    float crowns=grain(slope*.192+groupTone*.87);
    float pixels=length(fwidth(wood));
    float twigs=(grain(wood*.41+crowns*.61)-.5)*(1.-smoothstep(2.,6.,pixels));
    float cluster=smoothstep(.27,.78,.62*crowns+.38*groupTone+.42*twigs);
    float sunlit=smoothstep(.033,.094,outgoingLight.g);
    float ridge=smoothstep(.25,.81,.33*stand+.39*valley+.28*sunlit);
    vec3 shade=mix(vec3(.029,.061,.061),vec3(.064,.113,.076),ridge);
    vec3 foliage=shade*(.68+.46*cluster+.31*sunlit+.22*twigs);
    foliage+=vec3(.025,.035,.009)*smoothstep(.64,.92,stand)*cluster;
    float mist=.06+.64*smoothstep(570.,3120.,range);
    mist+=.062*(1.-smoothstep(20.,186.,pt.y))*(.42+.58*valley);
    vec3 air=vec3(.244,.362,.488)*(.91+.15*ridge);
    vec3 forestLight=mix(foliage,air,mist);
    // Low foothills fade to the original fields at the grounds boundary.
    float periphery=smoothstep(390.,835.,radial);
    outgoingLight=mix(outgoingLight*(.90+.19*cluster),forestLight,periphery);
`;

// A 32-m terrain grid cannot resolve the individual tree silhouettes in
// the reference. Place a narrow fringe where the slope turns away from
// campus, rather than dotting the entire mountain with billboard trees.
export function addRidgeTrees(scene,materials) {
  const positions=[],indices=[];
  let seed=164046;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const mobile=matchMedia('(pointer:coarse),(max-width:700px)').matches;
  const a=new THREE.Vector3(), b=a.clone(), c=a.clone(), p=a.clone(), q=a.clone();
  function line(start,end) {
    const radius=Math.hypot(start.x,start.z);
    if(radius>3420 || start.y<57)return;
    const dx=-start.z/radius, dz=start.x/radius;
    const projected=Math.abs(dx*(end.x-start.x)+dz*(end.z-start.z));
    const count=Math.floor(projected/(mobile?5.7:4.2)+random());
    const cluster=4.6+random()*3.9;
    for(let i=0;i<count;i++){
      c.lerpVectors(start,end,(i+random())/count);
      const h=cluster*(.5+random()*.79);
      const w=(mobile?2.8:2.25)*(.6+random()*.92);
      const x=c.x, z=c.z, y=c.y, j=positions.length/3;
      positions.push(x-dx*w,y-3,z-dz*w, x+dx*w,y-3,z+dz*w,
        x+dx*w,y+h*.67,z+dz*w, x,y+h,z, x-dx*w,y+h*.75,z-dz*w);
      indices.push(j,j+1,j+2,j,j+2,j+4,j+2,j+3,j+4);
    }
  }
  scene.traverse(mesh=>{
    if(mesh.material?.name!=='forest')return;
    // Preview GLBs keep the elevation grid but omit the source normals.
    if(!mesh.geometry.index)return;
    if(!mesh.geometry.attributes.normal)mesh.geometry.computeVertexNormals();
    const {index,attributes:{position,normal}}=mesh.geometry;
    const face=new Float32Array(position.count);
    for(let i=0;i<face.length;i++){
      a.fromBufferAttribute(position,i);
      b.fromBufferAttribute(normal,i);
      face[i]=a.dot(b);
    }
    function intersect(out,i,j) {
      a.fromBufferAttribute(position,i);
      b.fromBufferAttribute(position,j);
      return out.lerpVectors(a,b,face[i]/(face[i]-face[j])).applyMatrix4(mesh.matrixWorld);
    }
    for(let i=0;i<index.count;i+=3){
      let x=index.getX(i),y=index.getX(i+1),z=index.getX(i+2);
      const u=face[x]>0,v=face[y]>0,w=face[z]>0;
      if(u===v && u===w)continue;
      // Bring the lone vertex on one side of the horizon to the front.
      if(u===v)[x,z]=[z,x];
      else if(u===w)[x,y]=[y,x];
      line(intersect(p,x,y),intersect(q,x,z));
    }
  });
  if(!positions.length)return;
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mat=new THREE.MeshStandardMaterial({name:'forest_crest',color:0x29433b,roughness:.96,side:THREE.DoubleSide});
  const tops=new THREE.Mesh(geometry,mat);
  tops.name='旗山 · 林冠轮廓';
  materials.add(mat);
  scene.add(tops);
}
