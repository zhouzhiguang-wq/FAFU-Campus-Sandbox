import {Box3, Matrix4, Vector3} from 'three';
import grid from './campus-layout.json' with {type:'json'};

// Each row is [original envelope, registered envelope, open courts].
// [east, south, clockwise degrees, width, depth] in the north-up z17 mosaic.
// The phone image matches (584.1,1276.58) at (1100,450), 3.754 px/unit.
// Use the eaves, not POI pins. Off-nadir towers project east/south of
// their plinths. The road and both ends of Qingyun Bridge stay fixed.
// The source envelopes include the GLB parent offsets and roof overhangs.
export const blocks={
  T01:[[1015.02,370.9,9.73,74.2,40.2],[1014.8,369.6,10.55,74.8,43.7],[[.05,.256,.864,.732]]],
  T02:[[1110.22,390.44,10.46,68.3,45.4],[1111.3,387.35,10.55,67.5,46.4],[[.147,.244,.884,.756]]],
  T03:[[1199.72,402.95,10.15,71.3,48.1],[1201.8,403.65,10.55,72.4,47],[[.14,.24,69/145,.76]]],
  T04:[[1073.7,492.92,15.5,80.3,64],[1076.65,489.9,10.55,67.2,78.8],[[.132,.21,.825,.419],[.132,.583,.825,.796]]],
  T11:[[1185.58,500.27,13.05,81.5,76.9],[1180.9,497.65,10.3,67,79.7],[[.172,.212,.867,.435],[.172,.576,.867,.787]]],
  P04:[[1020.68,664.45,12.9,54.5,29.2],[1021.6,664.35,10.65,54.5,29.2],[]],
  R07:[[1146.01,663.24,9.25,47.7,26.3],[1151,660.1,10.55,47.7,22],[]],
  R08:[[1141.05,713.76,11.45,49.3,22],[1143.3,709.3,10.55,47.7,22],[]]
};
// Ends at the east apron of the two teaching wings. Keep the street fixed.
export const eastReturns={E5N:[1217.85,477.5],E5S:[1208.7,527.9]};
const {matrix:[a,b,c,d],metresPerUnit:k,origin:[x0,z0],worldOrigin:[i,j]}=grid.transform;
const radians=Math.PI/180;
// Share the road/building projection without importing the landscape renderer.
export function groundPoint([x,z],height=0){
  const dx=x-x0,dz=z-z0,r=a*d-b*c;
  return new Vector3(((d*dx-b*dz)/r-i)*k,height,((a*dz-c*dx)/r-j)*k);
}
function frame([x,z,heading,w,h]){
  return new Matrix4().setPosition(groundPoint([x,z]))
    .multiply(new Matrix4().makeRotationY(Math.atan2(c,a)-heading*radians))
    .scale(new Vector3(w,1,h));
}
export const placements=Object.fromEntries(Object.entries(blocks).map(([id,[before,after]])=>
  [id,frame(after).multiply(frame(before).invert())]));

export function footprint(item){
  const data=blocks[item.id];
  if(!data)return item;
  const [,[x,z,heading,w,h],courts]=data;
  const co=Math.cos(heading*radians),si=Math.sin(heading*radians);
  function corner(u,v){
    const dx=(u-.5)*w,dz=(v-.5)*h;
    return [x+dx*co-dz*si,z+dx*si+dz*co].map(n=>+n.toFixed(3));
  }
  function box([l,t,r,b]){return [corner(l,t),corner(r,t),corner(r,b),corner(l,b)];}
  const extra=item.id==='T03'?{trainingRoof:box([92/145,0,1,1]),aliases:[...item.aliases,'工程训练中心']}: {};
  return {...item,outline:box([0,0,1,1]),courts:courts.map(box),...extra};
}

// Do not decompose the product into Euler angles and world-aligned scales.
// Unequal scaling is in the building axes, never in the map axes or height.
export function placeBlock(node,id){
  const transform=placements[id];
  if(node.matrixAutoUpdate)node.updateMatrix();
  node.matrixAutoUpdate=false;
  node.matrix.premultiply(transform);
  node.matrixWorldNeedsUpdate=true;
  const box=node.userData.box;
  if(box){
    const bounds=new Box3(new Vector3().fromArray(box),new Vector3().fromArray(box,3)).applyMatrix4(transform);
    node.userData.box=[...bounds.min.toArray(),...bounds.max.toArray()];
  }
  node.updateWorldMatrix(true,true);
  return node;
}

// Cross-building views require two separate references. Leave cameras
// mounted on roads, bridges, the foot of the ramp and the south bank in place.
const fixed='-';
const views={
  T01:{street:[fixed,'T01'],south:[fixed,'T01']},
  T02:{street:[fixed,'T02'],reverse:['T02','T03']},
  T03:{street:[fixed,'T03'],panorama:['T02','T03'],reverse:['T02','T03']},
  T04:{street:[fixed,fixed],courtyard:[fixed,'T04'],reverse:[fixed,'T04'],
    apron:['T11','T04'],verge:[fixed,'T11'],terrace:['T11','T04'],porch:[fixed,fixed],
    lane:[fixed,fixed],north:[fixed,fixed],bend:[fixed,fixed],turn:[fixed,fixed],
    canopy:[fixed,fixed],forecourt:[fixed,fixed],exit:[fixed,fixed],south:[fixed,fixed]},
  T11:{street:[fixed,fixed],reverse:[fixed,'T11'],approach:['T11',fixed],panorama:[fixed,fixed],
    terrace:[fixed,fixed],south:[fixed,fixed],bend:['T11',fixed],forecourt:['T11',fixed],
    lane:[fixed,'T11'],turn:[fixed,'T11'],exit:[fixed,'T11']},
  P04:{street:[fixed,'P04'],courtyard:[fixed,'P04'],approach:[fixed,'P04'],reverse:[fixed,'P04'],
    panorama:[fixed,'P04'],exit:['P04',fixed],lane:[fixed,'P04'],porch:['P04',fixed],
    west:['P04',fixed],apron:['P04',fixed],steps:['P04',fixed],turn:[fixed,fixed],
    bend:[fixed,fixed],verge:[fixed,fixed],canopy:[fixed,fixed],north:[fixed,fixed],terrace:[fixed,fixed],forecourt:[fixed,fixed]},
  R07:{street:[fixed,'R07'],night:[fixed,fixed]},R08:{street:[fixed,'R08'],lane:[fixed,fixed]}
};
export function eastCatalog(catalog){
  for(const item of catalog.features){
    const id=item.id;
    if(!placements[id])continue;
    if(id==='T03')item.aliases.push('工程训练中心');
    item.reference+=' 楼位和朝向按东区卫星图估绘。';
    for(const [key,view] of Object.entries(item)){
      if(!key.endsWith('View')||!view?.position)continue;
      const [eye,look]=views[id][key.slice(0,-4)]??[id,id];
      for(const [field,ref] of [['position',eye],['target',look]]){
        if(ref===fixed)continue;
        view[field]=new Vector3().fromArray(view[field]).applyMatrix4(placements[ref])
          .toArray().map(n=>+n.toFixed(5));
      }
    }
  }
  return catalog;
}

export function alignEast(root){
  root.traverse(o=>{
    const {campusId,source,nightPower}=o.userData;
    if(placements[campusId])placeBlock(o,campusId);
    else if(!o.isMesh&&(source||o.name).includes('三层外廊下的方砖平台'))placeBlock(o,'T11');
    else if(nightPower===152||nightPower===125){
      // The west gable washes are exported as standalone light nodes.
      const id=nightPower===152?'R07':'R08';
      if(Math.hypot(o.position.x-(id==='R07'?195.55:190.5),o.position.z-(id==='R07'?82.21:133.85))<2)
        o.position.applyMatrix4(placements[id]);
    }
  });
  root.updateMatrixWorld(true);
}
