import * as THREE from 'three';
import {bridgeX,bridgeNorth,bridgeSouth} from './survey-zijin-lines.mjs';
import {farmWorld,farmPixel} from './survey-farm-grid.mjs';
import {stream,wetland,hollows,tracks} from './survey-farm-survey.mjs';
import {addFarmPlots} from './survey-farm-plots.mjs';
import {addFarmHouse} from './survey-farm-house.mjs';
import {addMarsh} from './survey-marsh.mjs';

const waterY=-1.26;
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
const dist=(x,y,a,b,c,d)=>{
  const u=c-a,v=d-b,t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v||1));
  return (x-a-t*u)**2+(y-b-t*v)**2;
};
// Negative on the wet side. The outline also defines the two narrow
// openings, so the last few metres at each join use the original section.
function signed(x,y,poly){
  let d=1e9,inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [a,b]=poly[j],[c,e]=poly[i];
    if((b>y)!==(e>y) && x<a+(y-b)*(c-a)/(e-b))inside=!inside;
    d=Math.min(d,dist(x,y,a,b,c,e));
  }
  return Math.sqrt(d)*(inside?-1:1);
}
const wave=(x,y)=>.44*Math.sin(x*.124+Math.sin(y*.34))+.28*Math.cos(y*.29+x*.24)+.18*Math.sin(y*.563-x*.45)+.1*Math.sin(1.48*x+1.52*y);
function channel(x,y){
  const edge=Math.min(x+20,820-x);
  const join=smooth((edge-4)/30);
  const t=signed(x,y,stream)+wave(x,y)*1.95*join;
  const width=10.5+2.7*wave(y+49,x);
  const u=t>0?smooth(t/width):0;
  let h=waterY+(t>0?1.26*u:-.62*smooth(-t/9));
  // Tie both ends to the original sloping bed, including the lip below
  // the road crossing. The bank opens into the pool south of T05.
  if(join<1){
    const [a,b,c,d]=x<0?[561.399,566.483,614.458,618.802]:[472.12,475.912,541.602,545.345];
    const section=-1.34*Math.min(clamp((y-a)/(b-a)),clamp((d-y)/(d-c)));
    h=join*h+(1-join)*section;
  }
  return h;
}
const hummocks=[[654,873,25],[714,969,31],[767,933,24],[745,1021,21],[693,861,21],[620,888,20],[786,906,18]];
function marsh(x,y){
  const t=signed(x,y,wetland)+4.4*wave(x,y);
  if(t>=12)return 0;
  const bed=wave(.68*x,.65*y)*.235+.166*wave(.29*y,.23*x)+.046*wave(1.5*y,1.5*x);
  let d=.165+bed;
  for(const outline of hollows){
    const offset=signed(x,y,outline);
    d-=.84*smooth((8-offset)/14);
  }
  // Raised hummocks break up the reed beds. Only the low hollows
  // intercept the water plane; the other areas have exposed ground.
  for(const [a,b,r] of hummocks){
    d+=.91*smooth(1-Math.hypot(x-a,y-b)/r);
  }
  return Math.min(0,waterY+d)*(1-smooth((t+1)/13));
}
// The bridge lies inside the separate Rende terrain patch. Ease the last
// shallow hollow up to the library waterline, under the arch, without
// raising the water beneath the rest of the reed beds.
const reach=16.8,bridgeY=.026;
function archSection(x){
  const t=clamp((bridgeX-x)/reach),k=smooth(t);
  const z=(bridgeNorth+bridgeSouth)/2-16.42*k;
  const half=(bridgeSouth-bridgeNorth)/2-3.87*k;
  return [z,half,bridgeY+(waterY-bridgeY)*k];
}
function riverBed(x,z,h){
  if(x>bridgeX || x<bridgeX-reach-3 || z<44 || z>77)return h;
  const [mid,w,level]=archSection(x);
  const d=Math.abs(z-mid)-w;
  // Taper into the existing bed outside the open channel.
  const blend=(1-smooth((d-.56)/2.7))*smooth((x-bridgeX+reach+3)/3);
  const bank=level+Math.min(.37,Math.max(-.52,.425*d));
  return h+blend*(Math.min(bank,Math.max(h,level+.107))-h);
}
function underBridge(root,materials,surfaces){
  const points=[],idx=[];
  for(let i=0;i<=56;i++){
    const x=bridgeX-reach*i/56,[mid,w,level]=archSection(x);
    points.push(x,level,mid-w-.43,x,level,mid+w+.43);
    const k=i*2;
    if(i)idx.push(k-2,k,k-1,k-1,k,k+1);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  g.setIndex(idx);g.computeVertexNormals();
  const source=surfaces.find(m=>(m.parent?.userData.source||m.parent?.name||'').includes('图书馆至子衿餐厅'));
  const mat=source?.material||new THREE.MeshStandardMaterial({name:'lingyun_water',color:0x407268});
  const span=new THREE.Mesh(g,mat);
  span.name='凌云桥下 · 湿地与图书馆南岸衔接';
  root.add(span);materials.add(mat);surfaces.push(span);
}
const clips=[[-20,820,394,746],[561,866,766,1080]];
function bounds(x,y){
  return clips.findIndex(([a,b,c,d])=>x>=a&&x<=b&&y>=c&&y<=d);
}
function trackClear(x,y){
  for(const [,width,p] of tracks){
    for(let k=1;k<p.length;k++)if(dist(x,y,...p[k-1],...p[k])<(width*1.19+2.7)**2)return false;
  }
  return true;
}
function bank(root,materials,turf,surfaces,zones,i){
  const [x0,x1,y0,y1]=clips[i],terrain=i===0?channel:marsh;
  const xs=[],ys=[];
  const step=i===0?2.6:2;
  for(let x=x0;x<x1-.05;x+=step)xs.push(x);
  for(let y=y0;y<y1-.05;y+=step)ys.push(y);
  xs.push(x1);ys.push(y1);
  if(i===0){
    ys.push(561.399,566.483,614.458,618.802,472.120,475.912,541.602,545.345);
    ys.sort((a,b)=>a-b);
  }
  const verts=[],colors=[],uv=[],index=[],n=xs.length;
  const lawn=new THREE.Color(0x9eb374),mud=new THREE.Color(0x746143);
  const grass=new THREE.Color(),upper=new THREE.Color(0x879446);
  const wet=new THREE.Color(0x574f32);
  for(let j=0;j<ys.length;j++)for(let k=0;k<n;k++){
    const x=xs[k],y=ys[j],[u,v]=farmWorld(x,y);
    const h=i?riverBed(u,v,terrain(x,y)):terrain(x,y),d=h-waterY;
    verts.push(u,h,v);uv.push(u/37,v/37);
    const patch=wave(x*1.12,y*.95);
    grass.copy(wet).lerp(mud,smooth((d+.17)*3)).lerp(upper,smooth((d+.08+patch*.18)*2.67));
    grass.multiplyScalar(.98+.12*patch).lerp(lawn,smooth(1+h/.46));
    colors.push(grass.r,grass.g,grass.b);
    const a=j*n+k;
    if(j&&k)index.push(a-n-1,a-1,a-n,a-n,a-1,a);
    const arch=i && u>bridgeX-reach-2 && u<=bridgeX && Math.abs(v-archSection(u)[0])<archSection(u)[1]+.38;
    if(!arch && (h<-.05 || (i && signed(x,y,wetland)<2))&&d>-.52&&
        (i||d<1.2)&&x>x0+6&&x<x1-7&&trackClear(x,y)){
      // The highest ground is at the outer lawn. Reserve trees for the
      // interior crests, where the aerial shows clusters of darker crowns.
      const crest=i&&d>.32&&hummocks.some(([a,b,r])=>(x-a)**2+(y-b)**2<(.65*r)**2);
      zones[i?2:x<574?0:1].sites.push({x:u,z:v,h,d,crest});
    }
  }
  const g=new THREE.BufferGeometry();
  for(const [key,arr,size] of [['position',verts,3],['color',colors,3],['uv',uv,2]])
    g.setAttribute(key,new THREE.Float32BufferAttribute(arr,size));
  g.setIndex(index);g.computeVertexNormals();
  const earth=new THREE.MeshStandardMaterial({name:'grass_bank',map:turf,roughness:.96,vertexColors:true});
  const mesh=new THREE.Mesh(g,earth);
  mesh.receiveShadow=true;root.add(mesh);materials.add(earth);
  // Shared datum with the existing channel, so intersections at the
  // western bend and under the eastern crossing have no vertical step.
  const face=new THREE.BufferGeometry();
  const data=[];
  for(const [x,y] of [[x0,y0],[x1,y0],[x1,y1],[x0,y1]]){
    const [u,v]=farmWorld(x,y);
    data.push(u,waterY,v);
  }
  face.setAttribute('position',new THREE.Float32BufferAttribute(data,3));
  face.setIndex([0,3,1,1,3,2]);face.computeVertexNormals();
  const material=new THREE.MeshStandardMaterial({name:'farm_water',color:i?0x526844:0x407268});
  const water=new THREE.Mesh(face,material);
  water.name=i?'仁德楼南 · 浅水洼地':'试验田 · 弯流水道';
  root.add(water);materials.add(material);surfaces.push(water);
}

// Soft shoulders slope out from a lightly crowned track. Height at the
// old path joins is fixed by the .274 m top of the baked slab.
function farmWays(root,materials){
  const pos=[],rgb=[],uv=[],ix=[],tint=new THREE.Color();
  for(const [id,width,line] of tracks){
    const path=new THREE.CatmullRomCurve3(line.map(([x,y])=>new THREE.Vector3(x,0,y)));
    const count=Math.ceil(path.getLength()/2);
    const w=width/.84;
    const offsets=[-w-2.9,-w-.28,-w,0,w,w+.28,w+2.9],n=offsets.length;
    for(let j=0;j<=count;j++){
      const t=j/count,p=path.getPoint(t),dir=path.getTangent(t);
      const splice=(id==='RD90'||id==='RD131'||id==='RD133'||id==='RD138'||id==='RD141'||id==='RD94');
      const gap=Math.min(Math.abs(p.x+20),Math.hypot(p.x-555,p.z-144),Math.hypot(p.x-428.44,p.z-738));
      const h=(splice?.274*(1-smooth(gap/15)):0)+(.102+.004*(Number(id.slice(2))%7))*(splice?smooth(gap/15):1);
      for(let i=0;i<n;i++){
        const off=offsets[i],x=p.x-dir.z*off,y=p.z+dir.x*off;
        const a=pos.length/3,[u,v]=farmWorld(x,y);
        const bank=bounds(x,y)===0?channel(x,y):0;
        const edge=i===0||i===6, verge=i===1||i===5;
        const height=edge?bank-.021:verge?h-.049:i===3?h+.021:h;
        pos.push(u,height,v);uv.push(u/3,v/3);
        tint.set(edge?0x858449:verge?0xa39a78:id==='RD179'?0xb5a988:0xd6d0bd);
        tint.multiplyScalar(.988+.034*wave(x,y));rgb.push(tint.r,tint.g,tint.b);
        if(j&&i)ix.push(a-n-1,a-1,a-n,a-n,a-1,a);
      }
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
  const mat=new THREE.MeshStandardMaterial({name:'qs_slab_farm',roughness:.95,vertexColors:true,side:THREE.DoubleSide});
  const m=new THREE.Mesh(g,mat);m.name='试验田 · 田埂与沿岸园路';m.receiveShadow=true;
  root.add(m);materials.add(mat);
}

// The untrimmed vegetation at the glasshouse (104909/104919) wraps the
// shade frame. Leave the worn access gap at its SW corner and the path east.
function fieldMargins(sites){
  const cover=[[301,711],[363,698],[372.5,742.7],[310.5,755.7]];
  for(let y=697;y<788;y+=1.92)for(let x=273;x<400;x+=1.92){
    const d=signed(x,y,cover);
    if(d<2.1||d>16+6*wave(x*.58,y*.58)||!trackClear(x,y))continue;
    if(y>760&&Math.abs(x-(309-.56*(y-760)))<4.4)continue;
    const [u,v]=farmWorld(x,y);
    sites.push({x:u,z:v,h:0,d:1.26,margin:1-smooth((d-5)/17)});
  }
}
export function farmPlanting(x,z){
  const [u,v]=farmPixel(x,z);
  return (u>=-25&&u<=593&&v>=141&&v<827) || (u>560&&u<821&&v>405&&v<612) ||
    (u>=561&&u<821&&v>783&&v<1060);
}
export function addFarm(scene,materials,trees,turf,waterSurfaces){
  const root=new THREE.Group();
  root.name='西区试验田 · 溪流与仁德楼南湿地';
  scene.add(root);
  const zones=['creek','pond','rende'].map(type=>({type,sites:[]}));
  for(const i of [0,1])bank(root,materials,turf,waterSurfaces,zones,i);
  underBridge(root,materials,waterSurfaces);
  fieldMargins(zones[0].sites);
  farmWays(root,materials);
  addFarmPlots(root,materials);
  addFarmHouse(root,materials,trees);
  addMarsh(root,materials,trees,zones);
}
