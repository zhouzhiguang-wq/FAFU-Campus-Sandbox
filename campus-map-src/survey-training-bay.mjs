import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {eastReturns} from './survey-east-grid.mjs';
import grid from './campus-layout.json' with {type:'json'};

// The two east approaches are embedded in the old road mesh.
// Only extend their blind ends. Keep the intersections and road crowns.
export function addEastAprons(scene,materials,groundPoint){
  const kit=parts(scene,materials,'敏学园⑤ · 东侧支路接坡');
  for(const [node,end] of Object.entries(eastReturns)){
    const p=groundPoint(grid.nodes[node]),q=groundPoint(end);
    const angle=Math.atan2(q.z-p.z,q.x-p.x),length=p.distanceTo(q);
    const {box}=kit.frame(p.x,p.z,angle);
    const width=grid.roads.find(road=>road.to===node).width;
    box(0xb9b4a9,length/2,0,.096,length+.32,width,.164);
    for(const side of [-1,1])box(0xd4cfc0,length/2,side*width/2,.115,length+.32,.18,.2);
    const n=Math.round(length/1.45);
    for(let i=1;i<n;i++)box(0x928f89,length*i/n,0,.179,.022,width-.18,.004);
  }
  kit.finish();
}


// T03 in the original december-views.py frame, before the campus alignment.
// Along the north eave the transverse gallery starts at 69 / 145 and the
// pale roof at 92 / 145. Only the plan is visible in the satellite image.
export function addTrainingBay(scene,materials){
  const kit=parts(scene,materials,'敏学园③ · 工程训练中心东跨');
  const {box,shape,tube}=kit.frame(286.350702,-198.703877,.160322902);
  const width=74.654273,depth=49.906129;
  const pier=width*(69/145-.5),west=width*(92/145-.5);
  const halfCourt=depth/2-10.7,level=3.57,deck=7.515;
  const wall=0xd6cec0,stone=0xe5dfd2,trim=0x978f83;

  // Continue the side galleries across the platform. Keep the west entrance
  // and the sightline through to the original east windows open.
  const span=3.3,mid=pier+span/2;
  for(let i=0;i<4;i++){
    const z=halfCourt*(2*i/3-1);
    box(wall,mid,z,(6*level+deck)/2,.54,.52,6*level-deck);
  }
  for(let k=3;k<=6;k++){
    const y=k*level;
    box(stone,mid,0,y,span,2*halfCourt,.32);
    for(const x of [pier+.13,pier+span-.13]){
      box(wall,x,0,y+.61,.24,2*halfCourt,.98);
      box(trim,x,0,y+1.14,.29,2*halfCourt,.09);
      box(stone,x,0,y+1.20,.34,2*halfCourt,.065);
    }
  }

  // A narrow recessed strip separates the gallery from the blue eave.
  // Match the existing eaves and clear their highest ridge at 24.08 m.
  const east=width/2+.9,b=depth/2+.78,a=(east-west)/2,x=west+a;
  const top=24.34,base=6*level;
  box(0xa69f92,(pier+span+west)/2,0,base-.25,west-pier-span,2*halfCourt,.44);
  box(wall,west-1.84,0,base+.29,3.7,2*halfCourt,1.53);
  box(stone,west-1.85,0,base+1.1,3.85,2*halfCourt,.15);
  box(wall,x,0,(top+base-.2)/2,2*a,2*b,top-base-.2);
  box(0x566b83,x,0,top-.11,2*a+.16,2*b+.16,.22,kit.metal);

  // A shallow hip with a long north–south ridge. Its rise is estimated.
  const rise=1.12;
  const nw=[-a,0,-b],ne=[a,0,-b],se=[a,0,b],sw=[-a,0,b];
  const north=[0,rise,a-b],south=[0,rise,b-a];
  const roof=new THREE.BufferGeometry();
  const triangles=[nw,north,ne, sw,se,south,
    nw,sw,south, nw,south,north, ne,north,south, ne,south,se];
  roof.setAttribute('position',new THREE.Float32BufferAttribute(triangles.flat(),3));
  roof.computeVertexNormals();
  const sheet=kit.material('roof_blue',{roughness:.63,metalness:.09});
  shape(roof,0x9cbcd5,x,0,top,1,1,1,sheet);
  const seam=([u,h,v])=>[x+u,v,top+h];
  for(const [p,q] of [[north,south],[nw,north],[ne,north],[sw,south],[se,south]]){
    tube(0x849fb8,seam(p),seam(q),.066,sheet);
  }
  kit.finish();
  return kit.root;
}
