import * as THREE from 'three';
import plan from './campus-layout.json';
import {groundPoint} from './survey-east-grid.mjs';
import {parts} from './survey-parts.mjs';

// Look west towards the track. Along the straight section of RD79, +u is
// eastbound, +v is towards the racks. Keep the two existing qs_white edges.
const lane=plan.roads.find(r=>r.id==='RD79');
const [west,east]=lane.via.map(point=>groundPoint(point));
const middle=west.clone().lerp(east,.5);
const yaw=Math.atan2(east.z-west.z,east.x-west.x);
const edge=lane.width*plan.metresPerPixel/2;
const toRoad=new THREE.Matrix4().makeRotationY(-yaw).setPosition(middle);
const fromOld=new THREE.Matrix4().makeRotationY(-.261389918).setPosition(45.874544,0,230.332671).invert();
const corrected=new WeakSet();

// The original Blender street group contains two extra white edges, the
// entire old stencil and kerbs, plus the pink bay, racks, bikes and lamps.
// The mobile preview batches all of them into a single vertex-colour mesh.
export function alignLumingLane(root,tile=''){
  const group='停车带和地面标线';
  if(tile&&!tile.includes(group))return;
  const p=new THREE.Vector3();
  root.traverse(mesh=>{
    const g=mesh.geometry;
    if(!mesh.isMesh||!g||corrected.has(g))return;
    const parent=mesh.parent;
    if(!tile&&!(parent.userData.source||parent.name).includes(group))return;
    corrected.add(g);
    const toLocal=fromOld.clone().multiply(mesh.matrixWorld);
    const toMesh=mesh.matrixWorld.clone().invert().multiply(toRoad);
    const pos=g.attributes.position,idx=g.index,paint=new Uint8Array(pos.count);
    // Slab and joint heights in millimetres after mobile mesh quantization.
    const previewBrick=parent.userData.source?new Set([36,192,204,216]):null;
    const paving=/photo_parking|photo_paver/.test(mesh.name);
    const pathEdge=edge+1.72*plan.metresPerPixel;
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(toLocal);
      const v=Math.abs(p.z);
      // Paint is below 14 cm. The two raised yellow strips have a 24.6 cm
      // top. Do not clip the overlapping 20.4 cm pavers or the lamp bases.
      if(v<2.86&&((p.y>.11&&p.y<.145)||(p.y>.23&&p.y<.26))){
        paint[i]=1;
        continue;
      }
      // Register the rack row against the outside of the grey footpath.
      // Fit only the brick slab and joints between the paving and tree line.
      const brick=paving||previewBrick?.has(Math.round(p.y*1000));
      if(brick){
        const depth=mesh.name.includes('paver')?5.26:5.1;
        p.z=pathEdge+(p.z-2.812)*3.47/depth;
      }else if(p.z>3&&p.z<5.8&&p.y<1.3){
        p.z+=pathEdge-2.812;
      }
      p.applyMatrix4(toMesh);
      pos.setXYZ(i,p.x,p.y,p.z);
    }
    if(paint.includes(1)){
      const keep=[],at=i=>idx?idx.getX(i):i;
      for(let i=0;i<(idx?.count??pos.count);i+=3){
        const a=at(i),b=at(i+1),c=at(i+2);
        if(!(paint[a]&&paint[b]&&paint[c]))keep.push(a,b,c);
      }
      g.setIndex(keep);
    }
    // Preserve the shading of the existing bikes, rails and lamp arms.
    if(g.attributes.normal){
      const normalMatrix=new THREE.Matrix3().getNormalMatrix(toMesh.multiply(toLocal));
      g.attributes.normal.applyNormalMatrix(normalMatrix);
      g.attributes.normal.needsUpdate=true;
    }
    pos.needsUpdate=true;
    g.computeBoundingBox();
    g.computeBoundingSphere();
  });
}

// Draw once outside the streamed tile, so no change of LOD can obscure a
// character or bring back the dash through the fire-lane marking.
export function addLumingLane(scene,materials){
  const kit=parts(scene,materials,'鹿鸣苑③北侧 · 消防通道标线');
  const {box,face}=kit.frame(middle.x,middle.z,yaw);
  const yellow=0xe4ae24,centre=8.4,length=5.35;
  const width=2*(edge-.27*plan.metresPerPixel-.30);
  for(const side of [-1,1]){
    box(yellow,0,side*(edge+.13*plan.metresPerPixel),.224,30,.16,.014);
    box(yellow,centre,side*(width-.14)/2,.123,length,.14,.01);
    box(yellow,centre+side*(length-.14)/2,0,.123,.14,width-.28,.01);
  }
  const dash=2.65;
  for(let u=-11;u<15;u+=7){
    if(Math.abs(u-centre)<(length+dash)/2+.6)continue;
    box(0xf5f3eb,u,0,.123,dash,.09,.01);
  }
  const label=kit.texture('消防通道 禁止占用',1024,800,g=>{
    g.fillStyle='#e4ae24';
    g.font='bold 172px "Microsoft YaHei",sans-serif';
    ['消防通道','禁止占用'].forEach((row,j)=>{
      [...row].forEach((ch,i)=>g.fillText(ch,152+240*i,215+370*j,198));
    });
  },{alphaTest:.32,roughness:.9});
  label.map.anisotropy=8;
  face(label,centre,0,.13,width-.39,3.52,-Math.PI/2,-Math.PI/2);
  kit.finish();
}
