import {footprint,eastReturns} from './survey-east-grid.mjs';
import {onSouthStreet} from './survey-south-line.mjs';
import {onZijinShore} from './survey-zijin-bank.mjs';
import {onMinxueVerge} from './survey-minxue-lane.mjs';
import {farmPlanting} from './survey-farm-banks.mjs';
import { onShopPath } from './survey-shop-path.mjs';
import { makeFoliage } from './survey-trees.mjs';
import { rendePlanting } from './survey-rende-align.mjs';
import * as THREE from 'three';
import plan from './campus-layout.json';

const { origin, matrix:[a,b,c,d], metresPerUnit:s, worldOrigin:[ox,oz] } = plan.transform;
const det = a*d-b*c;

export function groundPoint([px,py], height=0) {
  const x = px-origin[0], y = py-origin[1];
  return new THREE.Vector3(((d*x-b*y)/det-ox)*s, height, ((a*y-c*x)/det-oz)*s);
}

function canvas(width,height=width) {
  const element = document.createElement('canvas');
  element.width = width;
  element.height = height;
  return element.getContext('2d');
}

// Work in the plan's own grid, so changes to a road or footprint clear trees automatically.
function plantingMask(model) {
  const ctx = canvas(1360,1000);
  ctx.lineJoin = ctx.lineCap = 'round';
  function shape(loop, buffer, closed=true) {
    ctx.beginPath();
    for (const [x,y] of loop) ctx.lineTo(x,y);
    if (closed) {
      ctx.closePath();
      ctx.fill();
    }
    ctx.lineWidth = buffer*2;
    ctx.stroke();
  }
  ctx.fillStyle = ctx.strokeStyle = '#fff';
  for (const outline of plan.ground) shape(outline,1);
  ctx.fillStyle = ctx.strokeStyle = '#000';
  for (const outline of plan.waters) shape(outline,3);
  // Some channels are wider in the original terrain mesh than on the road plan.
  const p = new THREE.Vector3();
  model.traverse(mesh => {
    if (!mesh.isMesh || mesh.material.name!=='water') return;
    const {index,attributes:{position}} = mesh.geometry;
    const pixels = Array.from({length:position.count},(_,i)=>{
      p.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld);
      const x = p.x/s+ox, z = p.z/s+oz;
      return [origin[0]+a*x+b*z,origin[1]+c*x+d*z];
    });
    const at = i => pixels[index ? index.getX(i) : i];
    for (let i=0;i<(index?.count ?? pixels.length);i+=3) shape([at(i),at(i+1),at(i+2)],3);
  });
  for (const item of [...plan.buildings.map(footprint),...plan.sports,...plan.planned,...plan.nurseries]) shape(item.outline,4);
  for (const {from,to,via,width} of plan.roads) {
    shape([plan.nodes[from],...via,eastReturns[to]??plan.nodes[to]],width/(2*plan.metresPerPixel)+3,false);
  }
  // Retain the lawns, bridge sightlines, dedicated photo plantings and courtyards.
  for (const {name,outline} of plan.greens) {
    if (name.includes('草坪') || name==='鹤鸣苑环岛') shape(outline,2);
  }
  for (const [x,y,w,h] of [[685,532,36,26],[881,380,73,81],[839,474,192,100],[969,563,257,78],
    [1060,806,133,102],[1080,359,158,202],[590,569,164,62],[681,654,46,38]]) ctx.fillRect(x,y,w,h);
  // Keep random trees off the west gallery, return stair and court sign.
  shape([[765,690],[799,686],[792,709],[764,784],[746,784]],2);
  shape([[779,701],[785,674],[815,649],[849,662],[838,718]],2);
  shape([[871,610],[902,617],[887,662],[871,661]],1);
  const data = ctx.getImageData(0,0,1360,1000).data;
  return (x,y) => data[4*(Math.floor(y)*1360+Math.floor(x))]===255;
}

function grassMap(random) {
  const ctx = canvas(512);
  ctx.fillStyle = '#d2d2c9';
  ctx.fillRect(0,0,512,512);
  // Wrapped, multi-scale value noise. Each repeat covers 37 metres, across tile seams.
  for (const [size,opacity] of [[5,.22],[19,.17],[92,.18],[512,.25]]) {
    const layer = canvas(size+2);
    const pixels = layer.createImageData(size+2,size+2);
    const values = Array.from({length:size*size},()=>random()*113+139);
    for(let y=0;y<size+2;y++) for(let x=0;x<size+2;x++) {
      const val = values[(y%size)*size+(x%size)];
      pixels.data.set([val,val,Math.min(255,val*1.06),255],4*(y*(size+2)+x));
    }
    layer.putImageData(pixels,0,0);
    ctx.globalAlpha = opacity;
    ctx.drawImage(layer.canvas,1,1,size,size,0,0,512,512);
  }
  const map = new THREE.CanvasTexture(ctx.canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

// The overview uses a small repeating aggregate texture. The detailed road
// replaces it with the original albedo and normal maps at full resolution.
function pavement(mesh) {
  let seed = 6201;
  const random = () => (seed = Math.imul(seed,1664525)+1013904223 >>> 0)/4294967296;
  const ctx = canvas(256);
  const pixels = ctx.createImageData(256,256);
  for(let i=0;i<pixels.data.length;i+=4) {
    const n = Math.round(49+random()*29+random()*11);
    pixels.data.set([n,n+1,n+6,255],i);
  }
  ctx.putImageData(pixels,0,0);
  const map = new THREE.CanvasTexture(ctx.canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  mesh.material.map = map;
}

// Original Blender tiles may carry a local transform. Project the same
// continuous texture across their boundaries in both viewer modes.
export function projectSurface(mesh, repeat) {
  const pos = mesh.geometry.attributes.position;
  const vertex = new THREE.Vector3();
  const uv = new THREE.BufferAttribute(new Float32Array(pos.count*2),2);
  for (let i=0;i<pos.count;i++) {
    vertex.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
    uv.setXY(i,vertex.x/repeat,vertex.z/repeat);
  }
  mesh.geometry.setAttribute('uv',uv);
}

export function addLandscape(model,materials,createSurvey) {
  let state = 71851;
  const random = () => (state = Math.imul(state,1664525)+1013904223 >>> 0)/4294967296;
  const turf = grassMap(random);
  model.traverse(mesh => {
    if (!mesh.isMesh) return;
    const road = mesh.material.name==='qs_asphalt' && !mesh.geometry.attributes.uv;
    if (!road && !['grass','grass_bank'].includes(mesh.material.name)) return;
    projectSurface(mesh,road ? 3.8 : 37);
    if (road) {
      if (!mesh.material.map) pavement(mesh);
      return;
    }
    mesh.material.map = turf;
    mesh.material.color.set(mesh.material.name==='grass' ? 0x91ac68 : 0x9eb374);
    mesh.material.needsUpdate = true;
  });
  const valid = plantingMask(model);
  const trees = [], occupied = new Set();
  function plant(x,y,scale) {
    const i = Math.round(x/4), j = Math.round(y/4);
    if (!valid(x,y) || occupied.has(i+400*j)) return;
    for (let r=-1;r<=1;r++) for(let t=-1;t<=1;t++) occupied.add(i+r+400*(j+t));
    trees.push({base:groundPoint([x,y]),h:(5.3+random()*4.6)*scale});
  }
  // Minxue and Wutong use surveyed planting along their dedicated roads.
  for (const road of plan.roads) {
    if (/^RD(?:166|17[0-8])$/.test(road.id)||road.kind==='walk'||road.width<4) continue;
    const line = [plan.nodes[road.from],...road.via,plan.nodes[road.to]];
    for (let i=1;i<line.length;i++) {
      const [x,y] = line[i-1], dx=line[i][0]-x, dy=line[i][1]-y;
      const length=Math.hypot(dx,dy);
      for (const side of [-1,1]) for(let t=7;t<length-5;t+=11.8) {
        const n = side*(road.width/(2*plan.metresPerPixel)+5.6);
        plant(x+(dx*t-dy*n)/length,y+(dy*t+dx*n)/length,.79);
      }
    }
  }
  // Dense eastern screen seen from Minxue 5, looser groups on the west and by water.
  for (const [x,y,w,h,count,height] of [
    [1238,327,56,490,520,1.62],[1213,489,28,258,96,.62],
    [492,249,292,460,340,1],[508,670,165,80,106,.9],
    [710,275,286,297,145,.91],[758,560,330,261,114,.78],
    [994,309,220,280,90,.72],[900,615,321,253,112,.67]
  ]) {
    for(let i=0;i<count;i++) plant(x+random()*w,y+random()*h,height);
  }
  // Keep the photo-modelled creek and bridge sightlines clear, without
  // changing the seed used to place the rest of the campus groves.
  for (let i=trees.length-1;i>=0;i--) {
    const {x,z} = trees[i].base;
    if(onSouthStreet(x,z)||farmPlanting(x,z)||onMinxueVerge(x,z)||onZijinShore(x,z)){trees.splice(i,1);continue;}
    const wu=.98327*(x+284.072)+.18217*(z-73.337);
    const wv=.98327*(z-73.337)-.18217*(x+284.072);
    if((wu>-21&&wu<60&&wv>-8&&wv<78)||(wu>=60&&wu<103&&wv>-17&&wv<29)){
      trees.splice(i,1);
      continue;
    }
    const hu=.18205*(x+196.946)-.98329*(z-29.005);
    const hv=.98329*(x+196.946)+.18205*(z-29.005);
    if(rendePlanting(x,z)||(hu>-32 && hu<26 && hv>0 && hv<20)){
      trees.splice(i,1);
      continue;
    }
    // Exclude automatic planting only inside the photographed strips.
    // The fixed street trees, pond and lawn are supplied by the survey.
    const east=.984808*(x-250.531)+.173648*(z-21.913);
    const south=.984808*(z-21.913)-.173648*(x-250.531);
    if((east> -43 && east<49 && south> -77.9 && south<37) ||
       (east>57 && east<81 && south> -18.6 && south<21.2) ||
       (east> -78 && east<= -43 && south> -60 && south<36)){
      trees.splice(i,1);
      continue;
    }
    // Keep both photographed brick aprons clear of generated trees.
    const u=.98438*(x-190.865)+.17608*(z-114.365);
    const v=.98438*(z-114.365)-.17608*(x-190.865);
    if (onShopPath(x,z) || (u> -1 && u<11 && v> -11.3 && v<3) ||
        (x>194.9 && x<220 && z>142 && z<179) ||
        (z < -166 && z > -237 && Math.abs(x-245.3+.162*(z+237))<5.9) ||
        (x>69 && x<97 && z>-207 && z<-179) ||
        (x>-205 && x<-161 && z>22 && z<48)) trees.splice(i,1);
  }
  const {trees:observed,heads,flock,rende}=createSurvey(turf);
  for(let i=trees.length-1;i>=0;i--){
    if(observed.some(t=>t.base.distanceToSquared(trees[i].base)<25))trees.splice(i,1);
  }
  trees.push(...observed);
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(.68,1,1,6),
    new THREE.MeshStandardMaterial({color:0x615140,roughness:1}),trees.length);
  const crown = new THREE.IcosahedronGeometry(1,1);
  const pos = crown.attributes.position;
  const vertex = new THREE.Vector3();
  for(let i=0;i<pos.count;i++) {
    vertex.fromBufferAttribute(pos,i);
    vertex.multiplyScalar(1+.13*Math.sin(14*vertex.x+7*vertex.y-12*vertex.z));
    pos.setXYZ(i,vertex.x,vertex.y,vertex.z);
  }
  crown.computeVertexNormals();
  const leaves = new THREE.InstancedMesh(crown,new THREE.MeshStandardMaterial({roughness:1}),trees.length*4);
  const ctx = canvas(64), gradient=ctx.createRadialGradient(32,32,0,32,32,32);
  gradient.addColorStop(0,'rgba(18,33,13,.68)');
  gradient.addColorStop(.65,'rgba(18,33,13,.2)');
  gradient.addColorStop(1,'rgba(18,33,13,0)');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,64,64);
  const shadows = new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),
    new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(ctx.canvas),transparent:true,depthWrite:false}),trees.length);
  const proxy = new THREE.Object3D(), tint = new THREE.Color();
  const shades = [0x416331,0x658742,0x375a39,0x6e893d,0x456736,0x596e32,0x304f30];
  trees.forEach(({base,h,crownRadius,stemRadius=h*.022},i)=>{
    const r = crownRadius ?? h*(h>10 ? .185 : .292);
    proxy.position.copy(base).y = base.y+h*.31;
    proxy.scale.set(stemRadius,h*.62,stemRadius);
    proxy.updateMatrix();
    trunk.setMatrixAt(i,proxy.matrix);
    proxy.position.y=base.y+.055;
    proxy.scale.set(r*3.1,1,r*3.1);
    proxy.updateMatrix();
    shadows.setMatrixAt(i,proxy.matrix);
    const color = shades[Math.floor(random()*shades.length)];
    for(let k=0;k<4;k++) {
      const angle=k*2.094+random()*.55;
      const width = k===3 ? .85 : .64+random()*.25;
      proxy.position.copy(base);
      proxy.position.y=base.y+h*(k===3 ? .82 : .55+random()*.16);
      if(k!==3) {
        proxy.position.x+=r*.57*Math.sin(angle);
        proxy.position.z+=r*.57*Math.cos(angle);
      }
      proxy.rotation.y=angle;
      proxy.scale.set(width*r*.65,h*(h>10 ? .182 : .158),width*r*.65);
      proxy.updateMatrix();
      leaves.setMatrixAt(i*4+k,proxy.matrix);
      leaves.setColorAt(i*4+k,tint.set(color).multiplyScalar(k===3 ? 1.17 : .78+.25*random()));
    }
  });
  leaves.castShadow = leaves.receiveShadow = true;
  // Match each temporary grove to its own tile so it disappears atomically
  // when the high-detail branches and foliage for that tile are ready.
  const coarseCrown = new THREE.IcosahedronGeometry(1,0);
  for(const root of model.children) {
    const coords = root.userData.trees;
    if (!coords?.length) continue;
    const count = coords.length/2;
    const batch = new THREE.InstancedMesh(coarseCrown,leaves.material,count);
    const stems = new THREE.InstancedMesh(trunk.geometry,trunk.material,count);
    for(let j=0;j<count;j++) {
      const h=4.2+random()*3.6;
      proxy.position.set(coords[j*2]/10,h*.34,coords[j*2+1]/10);
      proxy.scale.set(.14,h*.68,.14);
      proxy.updateMatrix();
      stems.setMatrixAt(j,proxy.matrix);
      proxy.position.y=h*.76;
      proxy.scale.set(h*.37,h*.39,h*.35);
      proxy.updateMatrix();
      batch.setMatrixAt(j,proxy.matrix);
      batch.setColorAt(j,tint.set(shades[j%shades.length]));
    }
    batch.castShadow = true;
    root.add(stems,batch);
  }
  trunk.castShadow=trunk.receiveShadow=true;
  leaves.material.name='grove_foliage';
  materials.add(leaves.material);
  model.add(trunk,leaves,shadows);
  const foliage=makeFoliage();
  foliage.grove(model,trees);
  foliage.dress(model);
  return {trees,heads,foliage,turf,flock,rende};
}
