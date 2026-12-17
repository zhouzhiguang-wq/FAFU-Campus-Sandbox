import * as THREE from 'three';

// The aerial reference distinguishes the continuous rough meadow below
// Rende from the open channel and the greener pond. It does not resolve
// individual stems. Keep the patch pattern stable in world space.
function hash(x,z) {
  let q=Math.imul(x,73856093)^Math.imul(z,19349663);
  q=Math.imul(q^(q>>>16),0x45d9f3b);
  return ((q^(q>>>16))>>>0)/4294967296;
}
const clamp=x=>Math.min(1,Math.max(0,x));
const mix=(a,b,k)=>a+(b-a)*k;
function field(x,z) {
  const i=Math.floor(x),j=Math.floor(z);
  let u=x-i,v=z-j;
  u*=u*(3-2*u);v*=v*(3-2*v);
  return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v);
}

// Reeds, arching sedge, broad marsh leaves and branching shrubs. Colour
// and occlusion are painted into the cutouts, with an extra per-clump tint.
function botanicalMap(kind) {
  let seed=1327+kind;
  const rand=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=512;
  const c=canvas.getContext('2d');
  function stem(x,y,u,v,w,col,bend=0) {
    c.lineWidth=w;c.strokeStyle=col;
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)*.5+bend,(y+v)*.5,u,v);c.stroke();
  }
  function blade(x,y,a,b,u,v,w,col) {
    const s=u>x?1:-1;
    c.beginPath();c.moveTo(x,y);
    c.quadraticCurveTo(a-s*w,b-w,u,v);
    c.quadraticCurveTo(a+s*w,b+w,x,y);c.fillStyle=col;c.fill();
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,u,v);
    c.lineWidth=w*.105;c.strokeStyle='#e7eea44f';c.stroke();
  }
  function tuft(x,y,s) {
    for(let m=0;m<13;m++){
      const t=m/13,side=m%2===0?-1:1;
      const a=x+side*(5+rand()*9)*(1-t*.7)+s*t*9,b=y-t*41-12;
      stem(x+s*t*9,b+17,a,b,2.8,m%2?'#b69752':'#ccb77c');
      for(let i=0;i<6;i++)stem(a,b+5,a+(rand()-.5)*10,b-8*rand(),1.3,'#e9d9a6');
    }
  }
  if(kind===0){
    for(let n=0;n<18;n++){
      const x=141+rand()*230,s=(rand()-.5)*1.5,u=x+75*s,v=70+rand()*163;
      stem(x,511,u,v,4.1,n%3?'#7a8438':'#a0984c');
      for(let i=1;i<=8;i++){
        const t=i*.106,px=mix(x,u,t),py=mix(511,v,t),side=i%2?1:-1;
        const w=side*(45+rand()*88)*(1-.35*t);
        blade(px,py,px+w*.36,py-50-rand()*48,px+w,py-18-rand()*57,
          8+rand()*9,['#67833d','#90a84e','#758932','#497044','#a1a451'][(i+n)%5]);
      }
      if(v<148)tuft(u,v,s);
    }
  }else if(kind===1){
    for(let k=0;k<146;k++){
      const x=86+rand()*340,t=rand()*2-1;
      const u=x+162*t,v=52+rand()*177+139*Math.abs(t);
      blade(x,506,x+t*55,9+rand()*137,u,v,6+13*rand(),
        ['#88a044','#4f7529','#527d39','#708e2d','#9cab52','#a49945'][k%6]);
    }
  }else if(kind===2){
    for(let j=0;j<55;j++){
      const x=168+rand()*176,u=48+rand()*416,v=62+rand()*246;
      stem(x,502,u,v,5,'#47602a');
      const s=u>x?1:-1;
      blade(u,v,u+7*s,v-55,u+s*(30+rand()*50),v-23-rand()*34,
        30+rand()*20,['#669544','#366b37','#568239','#658f38'][j%4]);
      if(j%14===0){
        stem(u,v,u-9,v-50,2,'#84984b');
        for(let i=0;i<8;i++){
          c.fillStyle=i%2?'#e3d393':'#edead0';c.beginPath();
          c.arc(u-9+rand()*16-8,v-52+rand()*18-9,3.4,0,6.284);c.fill();
        }
      }
    }
  }else if(kind===3){
    for(let j=0;j<13;j++){
      const u=90+rand()*332,v=57+rand()*108;
      stem(236+rand()*40,510,u,v,6,'#665532');
      for(let i=0;i<9;i++){
        const t=i/9,x=mix(u,256,t),y=mix(v,510,t),s=i%2?1:-1;
        const a=x+s*(40+rand()*86),b=y-52;
        stem(x,y,a,b,2.7,'#736e33');
        for(let k=0;k<14;k++){
          const p=rand(),q=mix(x,a,p),r=mix(y,b,p),side=k%2?s:-s;
          blade(q,r,q+side*10,r-22,q+side*(18+rand()*19),r-6-rand()*23,
            11+rand()*8,['#335722','#496a31','#648a36','#6f963d','#83a347'][k%5]);
        }
      }
    }
  }else{
    // Fragmented low patches. The second texture floats on shallow water.
    for(let i=0;i<(kind===4?3900:1700);i++){
      const a=rand()*6.284,r=Math.sqrt(rand())*204,x=256+Math.sin(a)*r,y=256+Math.cos(a)*r;
      if(field(x/62,y/65)<.15+r/575)continue;
      const w=kind===4?7+rand()*22:2+rand()*11;
      c.beginPath();c.ellipse(x,y,w,w*(.4+rand()*.51),a,0,6.284);
      c.fillStyle=kind===4?['#646038','#4c542d','#586431','#655636','#687b3c'][i%5]:
        ['#557532','#77a348','#7d9842','#678637'][i%4];c.fill();
    }
  }
  if(kind<4){
    const shade=c.createLinearGradient(0,0,0,512);
    shade.addColorStop(0,'#181f0900');shade.addColorStop(.61,'#1d260d31');
    shade.addColorStop(1,'#171609ac');
    c.globalCompositeOperation='source-atop';c.fillStyle=shade;c.fillRect(0,0,512,512);
  }
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=2;
  return map;
}

// Splay the three sprays away from the stem as they rise. This avoids
// cross-shaped gaps when looking straight down from the campus overview.
function clump() {
  const position=[],uv=[],index=[];
  for(let i=0;i<3;i++){
    const a=i*Math.PI*2/3,c=Math.cos(a),s=Math.sin(a);
    for(let k=0;k<=2;k++){
      const t=k*.5,spread=.055+.32*t*t;
      for(const x of [-.5,.5]){
        position.push(x*c-spread*s,t*(1-.075*i),x*s+spread*c);
        uv.push(x+.5,t);
      }
      const j=6*i+2*k;
      if(k!==2)index.push(j,j+1,j+2,j+2,j+1,j+3);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(index);geo.computeVertexNormals();
  return geo;
}

export function addMarsh(scene,materials,trees,zones) {
  const root=new THREE.Group();
  root.name='仁德楼南侧湿地与河塘浅滩';
  scene.add(root);
  const sheets=clump(),flat=new THREE.PlaneGeometry().rotateX(-Math.PI/2);
  const names=['芦苇','莎草','浅水草叶','岸边灌丛','泥滩苔藓','浮萍'];
  const mats=[],pose=new THREE.Object3D(),tint=new THREE.Color();
  for(const {type,sites} of zones){
    const meadow=type==='rende',pond=type==='pond';
    const batches=names.map(()=>[]),saplings=[];
    for(const {x,z,h,d,crest,margin} of sites){
      const i=Math.round(40*x),j=Math.round(40*z);
      const rand=k=>hash(i+17*k,j-89*k);
      const patch=field(x*.152,z*.152)*.71+field(x*.49,z*.49)*.29;
      const local=field(z*.26+7,x*.24-6);
      const submerged=d<0;
      const width=clamp(1+(d+.024)/(meadow?.48:pond?.31:.24));
      const density=width*(meadow?(.45+.93*patch)*(1-.77*clamp((d-.91)*3)):
        clamp(1-(d-.10)*.94)*clamp((patch-.16)*1.91));
      if(d<-.52)continue;
      const green=.7+local*.47+rand(2)*.14;
      const autumn=clamp((.51-patch)*1.24);
      const a=rand(3)*6.283;
      if(margin!==undefined){
        if(rand(1)>.28+.75*margin)continue;
        const woody=rand(4)<.22+.59*margin;
        const scale=.46+.35*margin+.3*patch+.3*rand(6);
        batches[woody?3:1].push([x,z,-.08,1.68*scale,(woody?1.49:.75)*scale,a,green*.89,autumn]);
        continue;
      }
      if(submerged && d<-.065 && local>.35 && rand(8)<
        clamp(1+(d+.09)/.41)*(meadow?.88:pond?.64:.27)){
        batches[5].push([x,z,h-d+.009+.007*rand(4),.89+rand(6),1,a,green,0]);
      }
      if(!submerged && d<.4 && rand(5)<(meadow?.77:.41)*(.44+patch)){
        batches[4].push([x,z,h+.012,.84+rand(6)*.86,1,a,green,.1]);
      }
      if(crest){
        saplings.push({x,z,h,p:rand(12),rank:h+.54*patch+.28*rand(11)});
      }
      if(rand(1)>density)continue;
      const shrub=d>.075 && local>.62 && rand(7)<(meadow?.54:.34);
      const reed=!shrub && d<.28 && (d<-.175 || local+.27*rand(7)>.59);
      const species=shrub?3:reed?0:submerged||rand(4)<.19?2:1;
      const size=.73+.34*rand(6)+.61*(patch-.45);
      const t=[1.83,.64,.55,1.69][species]*size;
      const span=[1.31,1.52,1.19,1.75][species]*size;
      const u=x+.29*(rand(9)-.5),v=z+.29*(rand(10)-.5);
      batches[species].push([u,v,h-.091,span,t+.09,a,green,autumn]);
    }
    // Prefer the locally green crests on the raised islands. Keep the
    // tree count independent of small changes to the sampled grid.
    saplings.sort((a,b)=>b.rank-a.rank);
    let count=0;
    for(const {x,z,h,p} of saplings){
      if(count>=32)break;
      if(trees.some(t=>(t.base.x-x)**2+(t.base.z-z)**2<15))continue;
      trees.push({base:new THREE.Vector3(x,h-.04,z),h:4.45+p*4.33,
        crownRadius:1.48+p*.99,stemRadius:.08+.068*p});
      count++;
    }
    batches.forEach((batch,k)=>{
      if(!batch.length)return;
      if(!mats[k]){
        mats[k]=new THREE.MeshLambertMaterial({name:'marsh_'+k,map:botanicalMap(k),
          side:THREE.DoubleSide,alphaTest:k===5?.24:.35,emissive:0x090c03});
        materials.add(mats[k]);
      }
      const mesh=new THREE.InstancedMesh(k<4?sheets:flat,mats[k],batch.length);
      mesh.name=type+' · '+names[k];
      mesh.receiveShadow=true;
      mesh.castShadow=k===3;
      batch.forEach(([x,z,y,w,h,a,shade,amber],id)=>{
        pose.position.set(x,y,z);
        pose.rotation.set(0,a,0);
        pose.scale.set(w,h,w);
        pose.updateMatrix();
        mesh.setMatrixAt(id,pose.matrix);
        mesh.setColorAt(id,tint.setRGB(1+.31*amber,1-.19*amber,1-.26*amber).multiplyScalar(shade));
      });
      root.add(mesh);
    });
  }
  return root;
}
