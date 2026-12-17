import * as THREE from 'three';

// 215846 / 1053 face south from the shop. The stone courses in 1050
// finish at the north kerb of the brick apron beside the two hydrants.
export const lumingApron=[201.82,151.55,.1684];
const [ox,oz,angle]=[190.865,114.365,.177];
const c=Math.cos(angle),s=Math.sin(angle);
function toLocal(x,z){
  return [(x-ox)*c+(z-oz)*s,(z-oz)*c-(x-ox)*s];
}
function atApron(v){
  const [x,z,a]=lumingApron;
  return toLocal(x-3.39*Math.cos(a)-v*Math.sin(a),z-3.39*Math.sin(a)+v*Math.cos(a));
}
// Control points follow the photographed bend. The middle stretch behind
// the shop is interpolated between the two unobstructed ends.
const points=[
  [1.47,-10.78],[1.51,-10.31],[2.52,-8.22],[3.67,-5.63],[4.09,-3.27],
  [4.25,-.35],[4.41,2],[5.74,7.4],[8.1,14],[9.94,18],[11.45,21],
  [12.93,23.7],[13.68,25.25],atApron(-8.485),atApron(-7.45),atApron(-4.253)
];
const line=new THREE.CatmullRomCurve3(points.map(([u,v])=>new THREE.Vector3(u,0,v)));
line.arcLengthDivisions=600;
const length=line.getLength();
const smooth=THREE.MathUtils.smoothstep;
const halfWidth=v=>1.18-.28*smooth(v,9,26.2);
export function onShopPath(x,z){
  const [u,v]=toLocal(x,z);
  if(v< -11||v>31||u<0||u>16)return false;
  for(let i=1;i<points.length;i++){
    const [a,b]=points[i-1],[d,e]=points[i];
    const t=THREE.MathUtils.clamp(((u-a)*(d-a)+(v-b)*(e-b))/((d-a)**2+(e-b)**2),0,1);
    if(Math.hypot(u-a-(d-a)*t,v-b-(e-b)*t)<halfWidth(v)+.4)return true;
  }
  return false;
}

// Distances along the path run from 0 to 1. Sweep perpendicular to the
// tangent so the joints turn with the path instead of stretching around it.
function section(t){
  const p=line.getPointAt(t),d=line.getTangentAt(t);
  const v=p.z,half=halfWidth(v);
  const y=.204+.024*smooth(v,-10.78,-6)-.048*smooth(v,.4,25.8);
  const at=(w,h=0)=>[p.x+d.z*w,y+h,v-d.x*w];
  return {at,half,v};
}

export function addShopPath(scene,materials,turf){
  const path=new THREE.Group();
  path.name='鹿鸣苑⑥与兴福兴超市之间 · 通往双消火栓的石板路';
  path.position.set(ox,0,oz);path.rotation.y=-angle;scene.add(path);
  // Per-course colour, shallow bevels and small recesses keep the joints
  // visible under both sunlight and the shop lights, including in free flight.
  const stone=new THREE.MeshStandardMaterial({name:'luming_pavers',vertexColors:true,roughness:.86});
  const grass=new THREE.MeshStandardMaterial({name:'grass_bank',map:turf,color:0x9eb374,vertexColors:true,roughness:1});
  materials.add(stone);materials.add(grass);
  function batch(mat){
    const xyz=[],rgb=[],uv=[],indices=[];
    function quad(a,b,d,e,color){
      const k=xyz.length/3;
      const col=new THREE.Color(color);
      for(const [u,y,v] of [a,b,d,e]){
        xyz.push(u,y,v);rgb.push(col.r,col.g,col.b);
        uv.push((ox+u*c-v*s)/37,(oz+u*s+v*c)/37);
      }
      indices.push(k,k+1,k+2,k,k+2,k+3);
    }
    function finish(){
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
      g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
      g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
      g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
      const mesh=new THREE.Mesh(g,mat);
      mesh.name=mat.name;mesh.receiveShadow=true;path.add(mesh);
    }
    return {quad,finish};
  }
  const {quad,finish}=batch(stone),lawn=batch(grass);
  const count=Math.round(length/.301);
  const mortar=0x655e55;
  const palette=[0xa29d92,0xb1ab9f,0xa09990,0x96928b,0xb1aa9b,0xa79e94,0xaca497];
  let seed=1053;
  const random=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const grid=Array.from({length:count+1},(_,i)=>section(i/count));
  for(let i=0;i<count;i++){
    const a=grid[i],b=grid[i+1],aw=a.half,bw=b.half;
    const left=a.at(-aw,-.009),right=a.at(aw,-.009);
    const farLeft=b.at(-bw,-.009),farRight=b.at(bw,-.009);
    quad(left,farLeft,farRight,right,mortar);
    quad(right,farRight,b.at(bw,-.24),a.at(aw,-.24),mortar);
    // Pale, sloping kerb between the entrance and the darker pavers.
    const lipA=a.at(-aw-.103,-.078),lipB=b.at(-bw-.103,-.078);
    quad(lipA,lipB,farLeft,left,i%4===0?0xbbb5aa:0xc9c3b7);
    quad(a.at(-aw-.103,-.24),b.at(-bw-.103,-.24),lipB,lipA,0x8d877a);
    const start=section((i+.013)/count),end=section((i+.987)/count);
    const top=section((i+.026)/count),bottom=section((i+.974)/count);
    // Three 600 mm flags across at the hydrants, staggered half a flag.
    for(let j=i%2?-1:0;j<3;j++){
      const u=(j+(i%2)*.5)*2/3-1;
      const l=Math.max(-1,u),r=Math.min(1,u+2/3);
      const h=.002*random(),tint=palette[Math.floor(random()*palette.length)];
      const corners=(p,q,gap,y)=>[p.at(l*p.half+gap,y),q.at(l*q.half+gap,y),
        q.at(r*q.half-gap,y),p.at(r*p.half-gap,y)];
      const foot=corners(start,end,.003,-.011),cap=corners(top,bottom,.007,h);
      quad(...cap,tint);
      for(let n=0;n<4;n++){
        const m=(n+1)%4;
        quad(foot[n],foot[m],cap[m],cap[n],tint);
      }
    }
  }
  // Blend the dormitory side back into the existing grass. The old apron
  // extends to u=12.41 in front of the shop, so cover its surplus here.
  function bank(row){
    const a=row.at(row.half,-.01),v=a[2];
    const edge=smooth(v,-.1,4.5);
    const x=THREE.MathUtils.lerp(12.55,a[0]+.42,edge);
    const y=.154-.112*smooth(v,.45,4.5);
    return [a,[a[0]+.13,a[1]-.017,v],[x,y,v],[x+1.35,-.009,v]];
  }
  for(let i=0;i<count;i++){
    const a=bank(grid[i]),b=bank(grid[i+1]);
    for(let j=0;j<3;j++)lawn.quad(a[j],b[j],b[j+1],a[j+1],j===0?0x9a835c:0xffffff);
  }
  finish();lawn.finish();
  return path;
}
