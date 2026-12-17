import * as THREE from 'three';

// Plan coordinates in the Minxue 5 frame. Each section gives distance
// along the channel and the two waterline offsets. One section sequence
// runs from the library past Tianyan Road to the existing eastern reach.
// The street and the grass lips cover the channel at the crossing.
export const sections=[
  [-59.20,36.433,53.40],[-58.3,36.31,50.72],[-56.3,36.08,48.91],
  [-52.4,35.46,47.67],[-48,34.83,46.28],[-44,34.18,44.98],
  [-39.3,33.12,43.34],[-35.4,32.21,42.06],[-31,30.99,40.64],
  [-26,29.37,39.03],[-22,27.85,37.95],[-18,26.55,36.84],
  [-15,25.67,36.05],[-13.2,25.32,35.63],[-11.5,24.96,35.21],
  [-7.4,24.06,34.32],[-3.35,23.21,33.51],[-.54,22.65,33.01],
  [.19,22.56,32.93],[.76,22.4,32.75],[1.21,22.22,32.45],
  [1.68,22.09,32.26],[2.47,21.8,32.12],[3.15,21.76,31.74],
  [4.2,21.46,31.71],[6.4,21.05,31.22],[8.5,20.51,30.73],
  [11.6,19.82,30.09],[14.5,19.02,29.33],[20,17.93,28.21],
  [26,16.72,27.07],[37,14.91,25.61],[49,13.8,25.12],[58,13.63,25.18],
  [67,13.92,25.5],[75,14.6,26.36],[82,15.63,27.55],[89,16.85,29.01],
  [96,18.2,30.53],[104,19.41,32.09],[114,20.16,33.72],
  [124,20.81,34.91],[132.71,21.03,35.49],[134.64,21.05,34.86]
];

export function pondEdges(scene,waterSurfaces,materials,turf){
  const water=waterSurfaces.find(m=>(m.parent?.userData.source??m.parent?.name??'').includes('图书馆至子衿餐厅'));
  if(!water)return;
  const parent=new THREE.Group();
  parent.name='图书馆至子衿餐厅 · 天演路河道';
  parent.position.set(226.58794,0,-61.38341);
  parent.rotation.y=-.21127;
  scene.add(parent);parent.updateWorldMatrix(true,true);
  const level=new THREE.Box3().setFromObject(water).max.y;
  // Clip just the old branch. A single GLB mesh also carries the large
  // pool beside the library and the channel beneath Qingyun Bridge.
  const left=-59.2;
  const {index,attributes:{position}}=water.geometry;
  const matrix=parent.matrixWorld.clone().invert().multiply(water.matrixWorld);
  const point=i=>new THREE.Vector3().fromBufferAttribute(position,index?index.getX(i):i).applyMatrix4(matrix);
  const clipped=[];
  for(let i=0;i<(index?.count??position.count);i+=3){
    const tri=[point(i),point(i+1),point(i+2)];
    // Only these triangles occupy the branch. Do not cut the other
    // inlet on the opposite shore of the main lake.
    if(!tri.some(p=>p.x>left+.2 && p.z<50)){
      for(const p of tri)clipped.push(p.x,level,p.z);
      continue;
    }
    const poly=[];
    for(let j=0;j<3;j++){
      const a=tri[j],b=tri[(j+1)%3];
      const inside=p=>p.x<=left;
      if(inside(a))poly.push(a);
      if(inside(a)!==inside(b)){
        const t=(left-a.x)/(b.x-a.x);
        poly.push(a.clone().lerp(b,THREE.MathUtils.clamp(t,0,1)));
      }
    }
    for(let j=1;j<poly.length-1;j++)for(const p of [poly[0],poly[j],poly[j+1]])clipped.push(p.x,level,p.z);
  }
  const pool=new THREE.BufferGeometry();
  pool.setAttribute('position',new THREE.Float32BufferAttribute(clipped,3));pool.computeVertexNormals();
  const retained=new THREE.Mesh(pool,water.material);
  parent.add(retained);
  water.visible=false;
  waterSurfaces[waterSurfaces.indexOf(water)]=retained;
  const lawn=new THREE.MeshStandardMaterial({name:'pond_grass',map:turf,color:0x94ae6e,roughness:1});
  const edge=new THREE.MeshStandardMaterial({name:'pond_soil',color:0x635643,roughness:1});
  materials.add(lawn);materials.add(edge);
  function strip(rows,mat,section){
    const pos=[],uv=[],indices=[];
    rows.forEach(([x,l,r],i)=>{
      const [z0,h0,z1,h1]=section(x,l,r);
      pos.push(x,h0,z0,x,h1,z1);uv.push(x/37,z0/37,x/37,z1/37);
      if(i){const k=2*i;indices.push(k-2,k-1,k,k,k-1,k+1);}
    });
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    g.setIndex(indices);g.computeVertexNormals();
    const m=new THREE.Mesh(g,mat);
    m.receiveShadow=true;parent.add(m);
    return m;
  }
  waterSurfaces.push(strip(sections,water.material,(x,l,r)=>[l,level,r,level]));
  const cap=x=>(x< -16||x>1.5) ? .172 : .099;
  for(const bank of [sections.filter(p=>p[0]<=-11.5),sections.filter(p=>p[0]>=-3.35)]){
    // Cover the old sunken water and any old shore under both grass banks.
    // Stop at the southern pavement, below the loaded road surface.
    strip(bank,lawn,(x,l)=>[x>75?Math.min(l-1,14):l-1.45,.006,l-.13,cap(x)]);
    strip(bank,edge,(x,l)=>[l-.13,cap(x),l+.046,level-.008]);
    strip(bank,edge,(x,l,r)=>[r-.046,level-.008,r+.14,cap(x)]);
    strip(bank,lawn,(x,l,r)=>[r+.14,cap(x),Math.max(r+.24,x<0?54.3:x<88?47.4-x*.103:51.4),.076]);
  }
  // Two grass verges beside the road, as seen in opposite directions
  // in 112707 and 112657. The underlying channel stays continuous.
  strip([[-19.27,33.11,37.55],[-18.24,30.03,37.04],[-16.93,27.26,36.75],[-14.98,25.06,36.35],[-12.01,24.79,36.33]],lawn,
    (x,l,r)=>[l,.113,r,.107]);
  strip([[-3.63,22.98,34.11],[-.54,22.4,33.1],[.27,22.31,29.44],[1.26,21.99,23.34]],lawn,
    (x,l,r)=>[l,.107,r,.108]);
  parent.updateWorldMatrix(true,true);
}

const ca=Math.cos(.21127),sa=Math.sin(.21127);
function rampCoord(x,z){
  return [x*ca+z*sa,z*ca-x*sa];
}
export function eastBanks(kit,tree,{deep,red}){
  const f=kit.frame(226.58794,-61.38341,.21127);
  // Tree stems that can be distinguished in 112657 on the plaza side.
  for(const point of [[-.04,34.10,7.6,3.24],[5.43,33.38,8.65,3.66],[10.55,33.44,8.15,3.43],
    [16.7,32.55,7.63,3.18],[23.68,32.46,7.25,3.7]])tree(point,deep);
  tree([8.8,32.17,4.6,1.39],deep,true);
  // Groups of shoreline stones at this end only. The more distant edge
  // is straight and clear in the access-lane photographs.
  const boulder=new THREE.DodecahedronGeometry(1,0);
  for(const [x,bank,w,d,y,a] of [
    [2.1,1,.54,.69,.18,.03],[3.17,1,.34,.32,.14,-.3],
    [4.87,1,.27,.19,.15,.22],[5.8,1,.29,.24,.14,.32],
    [6.6,1,.28,.22,.13,.34],[9.04,1,.42,.26,.18,.32],[10.1,1,.29,.21,.13,.4],
    [.07,2,.43,.43,.22,.14],[.71,2,.36,.46,.15,.47],
    [1.56,2,.46,.43,.22,-.45],[2.47,2,.39,.35,.19,.37],
    [3.4,2,.49,.46,.28,-.19],[4.3,2,.43,.38,.18,.12],
    [6.4,2,.26,.24,.11,-.25]
  ]){
    const i=sections.findIndex(s=>s[0]>=x);
    const p=sections[i-1],q=sections[i];
    const z=THREE.MathUtils.lerp(p[bank],q[bank],(x-p[0])/(q[0]-p[0]));
    f.shape(boulder,a<0?0x78715e:0x908574,x,z+.08*Math.sin(7*a),.129,w,d,y,kit.solid,a);
  }

  // 112707 looks west. The Tianyan sign faces east, with south on the left.
  const signPos=f.at(-15.4,34.2,0);
  const sign=kit.frame(signPos.x,signPos.z,.21127-Math.PI/2);
  const label=kit.texture('天演路 · Tianyan Road',1536,400,g=>{
    g.fillStyle='#007854';g.beginPath();g.roundRect(0,0,1536,400,69);g.fill();g.clip();
    g.fillStyle='#f2f6f4';g.fillRect(0,274,1536,126);
    g.font='bold 164px "Microsoft YaHei",sans-serif';
    g.fillText('天  演  路',768,136,925);
    g.font='bold 87px "Microsoft YaHei",sans-serif';
    g.fillText('◀ 南',151,135);g.fillText('北 ▶',1387,135);
    g.font='bold 50px Arial';g.fillText('S',205,208);g.fillText('N',1334,208);
    g.font='600 87px Arial';g.fillStyle='#192a39';g.fillText('Tianyan Road',768,339);
  },{alphaTest:.47,side:THREE.DoubleSide});
  sign.tube(0x939fa4,[0,0,-.01],[0,0,1.92],.057);
  sign.face(label,0,.074,1.76,2.08,.542);
  tree([-18.62,35.06,10.35,5.1],deep);
  tree([-21.35,38.42,4.4,1.81],red);
  tree([-16.65,31.52,2.42,.86],red);
  tree([-20.1,15.47,6.48,2.37],deep,true);
  tree([-27.06,15.05,5.52,2.05],deep,true);
  tree([-36.65,14.47,5.63,2.04],deep);

  // 112729 and the two bridge views put the trunks beyond the paving.
  // All plan coordinates below are relative to the centre of the lawn.
  const lawn=kit.frame(250.531,21.913,.174533);
  function lineTree(u,v,h,r,support=false){
    const base=lawn.at(u,v,0);
    tree([...rampCoord(base.x-226.58794,base.z+61.38341),h,r],deep,support);
  }
  // Near the foot of the bridge the existing grove is retained.
  for(const t of [[-33.9,-33.12,6.4,2.81],[-24.7,-34.8,6.7,2.74],
    [-13.8,-34.8,6.9,2.84],[-5.35,-35.2,7.25,2.87],[5.62,-35.67,7.2,2.9],
    [15.49,-36.38,6.1,2.43],[26.4,-37.42,6.55,2.77],[35.4,-37.67,5.4,2.12]])lineTree(...t);
  for(const t of [[-62.4,30.2,7.53,3.13,true],[-51.4,30.7,7.1,3.66],
    [-37.6,30.1,7.53,3.76],[-25.6,28.4,8.32,4.12,true],[-14.78,28.84,8.15,4],
    [-4.43,28.69,8.7,4.43,true],[5.09,28.9,7.63,3.81],[14.34,28.69,8.65,4.13],
    [23.4,29.47,8.21,4.36,true],[32.61,30.47,7.74,3.76],[41.61,31.78,8,3.94]])lineTree(...t);
}
