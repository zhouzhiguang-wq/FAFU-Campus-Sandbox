import * as THREE from 'three';

// 112657 looks east along the pond. The left row is in survey-t11-bank.
// The second strip was previously open water all the way to the pavement.
const stations=[
  // east along the building, north edge of pond, south edge, back of grass
  // The near waterline crosses the frame diagonally in 112657.
  [-.52,22.37,22.55,47.3],[-.19,21.7,23.14,47.3],[.26,19.9,23.36,47.3],
  [.61,18.4,23.31,47.3],[1.21,14.92,23.08,47.3],[1.68,14.24,23.04,47.3],
  [2.47,13.79,23.01,47.3],[3.15,13.87,22.74,47.3],[4.2,13.82,22.89,47.2],
  [6.4,13.66,22.71,46.8],[8.5,13.37,22.66,46.6],[11.6,12.88,22.89,46.3],
  [14.5,12.31,23.14,46],[20,12.1,23.65,45.3],[26,11.95,23.95,44.7],
  [37,11.8,24.36,43.6],[49,12.3,25.1,42.4],[64,13,25.96,40.6],
  [70,14.1,26.1,40],[78,14.9,26.2,39.1],[84.7,15.8,26.21,38.4]
];
export function pondEdges(scene,waterSurfaces,materials,turf){
  const existing=waterSurfaces.find(m=>m.material.name==='water');
  if(!existing)return;
  const parent=new THREE.Group();
  parent.name='图书馆至子衿餐厅 · 敏学园⑤池岸';
  parent.position.set(226.58794,0,-61.38341);
  parent.rotation.y=-.21127;
  scene.add(parent);
  const lawn=new THREE.MeshStandardMaterial({name:'pond_grass',map:turf,color:0x91ac68,roughness:1});
  const edge=new THREE.MeshStandardMaterial({name:'pond_soil',color:0x625441,roughness:1});
  materials.add(lawn);materials.add(edge);
  function ribbon(mat,section){
    const pos=[],uv=[],indices=[];
    stations.forEach(([x,l,r,end],i)=>{
      const [z0,h0,z1,h1]=section(l,r,end);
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
  const sheet=ribbon(existing.material,(l,r)=>[l,.032,r,.032]);
  ribbon(lawn,(l)=>[l-1.24,.012,l-.14,.196]);
  ribbon(edge,(l)=>[l-.14,.196,l+.05,.012]);
  ribbon(edge,(l,r)=>[r-.05,.012,r+.16,.208]);
  ribbon(lawn,(l,r,end)=>[r+.16,.208,end,.209]);
  // The grass at the head of the pond continues to the road verge.
  const apronWidth=stations[0][0]+4.365;
  const apron=new THREE.PlaneGeometry(apronWidth,27.6);
  apron.rotateX(-Math.PI/2);
  const uv=apron.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*apronWidth/37,uv.getY(i)*27.6/37);
  const front=new THREE.Mesh(apron,lawn);
  front.position.set(stations[0][0]-apronWidth/2,.135,33.6);
  front.receiveShadow=true;parent.add(front);
  parent.updateWorldMatrix(true,true);
  waterSurfaces.push(sheet);
}

const ca=Math.cos(.21127),sa=Math.sin(.21127);
function rampCoord(x,z){
  return [x*ca+z*sa,z*ca-x*sa];
}
export function eastBanks(kit,tree,{deep,red}){
  const f=kit.frame(226.58794,-61.38341,.21127);
  // Tree stems that can be distinguished in 112657 on the plaza side.
  for(const point of [[-.04,23.94,7.6,3.24],[5.43,24.83,8.65,3.66],[10.55,25.48,8.15,3.43],
    [16.7,25.74,7.63,3.18],[23.68,26.02,7.25,3.7]])tree(point,deep);
  tree([8.8,23.83,4.6,1.39],deep,true);
  // Groups of shoreline stones at this end only. The more distant edge
  // is straight and clear in the access-lane photographs.
  const boulder=new THREE.DodecahedronGeometry(1,0);
  for(const [x,z,w,d,y,a] of [
    [2.1,14.01,.54,.69,.18,.03],[3.17,13.91,.34,.32,.14,-.3],
    [4.87,13.83,.27,.19,.15,.22],[5.8,13.71,.29,.24,.14,.32],
    [6.6,13.56,.28,.22,.13,.34],[9.04,13.21,.42,.26,.18,.32],[10.1,13.06,.29,.21,.13,.4],
    [.07,23.2,.43,.43,.22,.14],[.71,23.24,.36,.46,.15,.47],
    [1.56,23.04,.46,.43,.22,-.45],[2.47,23.11,.39,.35,.19,.37],
    [3.4,22.76,.49,.46,.28,-.19],[4.3,22.89,.43,.38,.18,.12],
    [6.4,22.75,.26,.24,.11,-.25]
  ])f.shape(boulder,a<0?0x78715e:0x908574,x,z,.129,w,d,y,kit.solid,a);

  // 112707 looks west. The Tianyan sign faces east, with south on the left.
  const signPos=f.at(-17.13,29.05,0);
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
  tree([-19.78,28.8,10.35,5.1],deep);
  tree([-21.75,26.25,4.4,1.81],red);
  tree([-18.63,24.92,2.42,.86],red);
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
