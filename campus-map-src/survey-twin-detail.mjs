import * as THREE from 'three';
import {parts} from './survey-parts.mjs';

// The axis runs from the auditorium end to the teaching building.
// Coordinates match the abutments of the original surveyed roadway.
const bridges=[
  {x:.480384,z:-151.801311,a:-1.30318,half:30.8831,w:5.95676,rail:5.778,anbang:true},
  {x:-47.07762,z:-155.163994,a:-1.339706,half:25.1687,w:5.05,rail:4.876,anbang:false}
];
const levels=[.17,.46138,.90345,1.41137,1.94666,2.47988,2.98595,3.443,3.83227,4.13825,4.34903,4.45647];
const profile=i=>levels[Math.min(i,23-i)];
const section=(b,i)=>b.half*(2*i/23-1);
function top(b,x){
  const t=11.5*(1+x/b.half),i=THREE.MathUtils.clamp(Math.floor(t),0,22);
  return THREE.MathUtils.lerp(profile(i),profile(i+1),t-i);
}

// Retain both road decks, painted arrows, the paving, the stone inscriptions
// and their footlights. Only the old spandrels, flags and the coarse west
// parapet are replaced. Each streamed tile has the same parent name.
const clipped=new WeakSet();
function trimPreview(m,anbang){
  const g=m.geometry;
  if(clipped.has(g))return;
  clipped.add(g);
  // Streaming can restore preview visibility on eviction. Cut the coarse
  // triangles themselves, keeping the east parapet above the deck.
  if(!anbang){g.setIndex([]);return;}
  m.updateWorldMatrix(true,false);
  const b=bridges[0],c=Math.cos(b.a),s=Math.sin(b.a);
  const p=g.attributes.position,q=new THREE.Vector3(),above=new Uint8Array(p.count);
  for(let i=0;i<p.count;i++){
    q.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);
    const t=(q.x-b.x)*c+(q.z-b.z)*s;
    above[i]=Number(q.y>top(b,t)+.02);
  }
  const ix=g.index?.array,kept=[];
  for(let i=0;i<(ix?.length??p.count);i+=3){
    const a=ix?ix[i]:i,d=ix?ix[i+1]:i+1,e=ix?ix[i+2]:i+2;
    if(above[a]+above[d]+above[e]>=2)kept.push(a,d,e);
  }
  g.setIndex(kept);
}
// IMG_20261216_110310, looking west. South: loose pale boulders.
// North: an uneven, low, vegetated edge. The first two coordinates are
// shared vertices of the original grass and water sheets; the third is
// the new top of bank, leaving water through the two outer openings.
const shores=[
  [[-63.22,-141.62,-141.62],[-54.57,-143.73,-136.45],[-42.47,-145.46,-138.2],
   [-33.43,-145.27,-141],[-18.45,-142.96,-139.9],[-8.84,-140.08,-133.5],
   [5,-133.74,-131.1],[13.07,-129.9,-129.9]],
  [[-63.99,-176.78,-176.78],[-51.31,-173.9,-174.5],[-42.08,-172.17,-173.8],
   [-27.09,-169.86,-171],[-16.91,-168.71,-169.7],[-1.35,-167.56,-172.4],
   [6.53,-167.94,-172.6],[14.6,-170.25,-170.25]]
];
function shoreHeight(line,x,col){
  const j=line.findIndex(p=>p[0]>x);
  if(j<=0)return null;
  const a=line[j-1],b=line[j];
  return THREE.MathUtils.lerp(a[col],b[col],(x-a[0])/(b[0]-a[0]));
}
function shapeBank(m,rocks){
  const g=m.geometry;
  if(clipped.has(g))return;
  clipped.add(g);
  m.updateWorldMatrix(true,false);
  const p=g.attributes.position,q=new THREE.Vector3(),inv=m.matrixWorld.clone().invert();
  const mask=rocks?new Uint8Array(p.count):null;
  for(let i=0;i<p.count;i++){
    q.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);
    if(q.x<-64||q.x>15||q.z<-179||q.z>-127)continue;
    const line=shores[q.z<-155?1:0];
    if(rocks){
      const z=shoreHeight(line,q.x,1);
      if(z!==null&&Math.abs(z-q.z)<2.6)mask[i]=1;
      continue;
    }
    const station=line.find(([x,z])=>Math.abs(x-q.x)<.7&&Math.abs(z-q.z)<1.3);
    if(!station)continue;
    q.z+=station[2]-station[1];
    q.applyMatrix4(inv);
    p.setXYZ(i,q.x,q.y,q.z);
  }
  if(rocks){
    const ix=g.index?.array,kept=[];
    for(let i=0;i<(ix?.length??p.count);i+=3){
      const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,c=ix?ix[i+2]:i+2;
      if(!mask[a]&&!mask[b]&&!mask[c])kept.push(a,b,c);
    }
    g.setIndex(kept);
  }else{
    // The north-east edge changes concavity. Retriangulate this patch
    // so the original fan cannot reach back across the water.
    if(m.material.name==='grass_bank'||m.name.endsWith('grass_bank')){
      const ix=g.index.array,kept=[],boundary=new Map();
      for(let i=0;i<ix.length;i+=3){
        const tri=[ix[i],ix[i+1],ix[i+2]];
        const verts=tri.map(j=>{
          q.fromBufferAttribute(p,j).applyMatrix4(m.matrixWorld);
          return new THREE.Vector2(q.x,q.z);
        });
        if(verts.every(v=>v.x>-17.1&&v.x<44&&v.y<-165&&v.y>-183)){
          verts.forEach((v,k)=>boundary.set(v.x,{v,j:tri[k]}));
        }else kept.push(...tri);
      }
      const edge=[...boundary.values()].sort((a,b)=>a.v.x-b.v.x);
      if(edge.length===8){
        for(const tri of THREE.ShapeUtils.triangulateShape(edge.map(e=>e.v),[])){
          kept.push(...tri.reverse().map(i=>edge[i].j));
        }
        g.setIndex(kept);
      }
    }
    p.needsUpdate=true;
    g.computeBoundingSphere();g.computeBoundingBox();
  }
}
function banks(kit){
  const frame=kit.frame(0,0),rock=new THREE.IcosahedronGeometry(1,1);
  let seed=110310;
  function random(){seed=seed*16807%2147483647;return seed/2147483647}
  const pos=[],colors=[],index=[];
  const tones=[0xc5b49f,0xb3a7a0,0x998d80,0xb9ada1,0x827972,0xc9bfaf];
  const grass=[0x516424,0x4e5c2a,0x6f7b37,0x435124,0x667338];
  shores.forEach((line,north)=>{
    const dir=north?1:-1;
    let previous=null;
    for(let x=-63;x<13;x+=.23){
      const z=shoreHeight(line,x,2),k=pos.length/3;
      const ripple=.13*Math.sin(1.08*x)+.064*Math.sin(3.42*x)+.07*random();
      const profile=[[-1.3,-.035,0x819045],[-.73,.04,0x859244],[-.05,.076,0x78833c],
        [.62,-.12,north?0x566529:0x716241],[1.21,-.54,north?0x394626:0x645339],
        [1.94,-1.42,0x4d4637]];
      for(const [j,[d,y,c]] of profile.entries()){
        pos.push(x,y+(j===0?0:random()*.045),z+dir*(d+ripple));
        colors.push(...new THREE.Color(c).multiplyScalar(.83+.27*random()).toArray());
        if(previous!==null&&j>0){
          const a=previous+j,b=k+j;
          if(north)index.push(a-1,a,b,a-1,b,b-1);
          else index.push(a-1,b,a,a-1,b-1,b);
        }
      }
      previous=k;
      if(north){
        for(let r=0;r<3;r++){
          const d=random()*1.53-.05;
          frame.shape(rock,grass[Math.floor(random()*grass.length)],x+random()*.2,z+d+ripple,
            .03-.57*d*d,.22+random()*.23,.27+random()*.22,.23+random()*.24,kit.solid,random()*3);
        }
      }else if(random()>.52){
        for(let r=0;r<3;r++){
          if(random()<.17)continue;
          const d=.32+r*.61+random()*.42,s=.27+random()*.39;
          frame.shape(rock,tones[Math.floor(random()*tones.length)],x+.23*random(),z-d-ripple,
            .035-.353*d*d,s*1.2,s*.83,s*(.52+random()*.39),kit.solid,random()*3,random()*.43,random()*.43);
        }
      }
    }
  });
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setIndex(index);geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,kit.material('twin_bank',{vertexColors:true,side:THREE.DoubleSide}));
  mesh.receiveShadow=true;
  kit.root.add(mesh);
}

export function alignTwinDetail(root){
  root.traverse(m=>{
    if(!m.isMesh||m.isInstancedMesh)return;
    const name=m.material?.name,group=m.parent?.name||'';
    if(group==='env-32'||group==='水面、绿地与自然岸坡')shapeBank(m,false);
    if(group==='env-36'||group==='滨水卵石边')shapeBank(m,true);
    if((group==='B01'||group==='B02')&&name==='facade')trimPreview(m,group==='B01');
    if(group.includes('三孔石拱桥')){
      if(group.includes('安邦桥')&&/^(bridge_stone|stone_dark|stone_light)$/.test(name))m.visible=false;
      if(group.includes('济世桥')&&/^(bridge_stone|stone_dark|stone_light|stone|flag|metal)$/.test(name))m.visible=false;
    }
    if(group.includes('安邦桥')&&group.includes('如意石栏')&&/^qingyun_(silk|vermilion)$/.test(name))m.visible=false;
  });
}

// The four corners and intermediate courses are set relative to the road
// rather than the water, so the side and deck meet at each grade change.
function archBody(kit,f,b,stone){
  const pos=[],uv=[],col=[],index=[];
  function quad(a,c,d,e,color,inside=false){
    const n=pos.length/3,tint=new THREE.Color(color);
    for(const p of [a,c,d,e]){
      pos.push(...f.at(...p).toArray());
      uv.push((inside?p[1]:p[0])/5.12,p[2]/2.56);
      col.push(...tint.toArray());
    }
    index.push(n,n+1,n+2,n,n+2,n+3);
  }
  // 110310: the clear central opening is about 21% of the length between
  // the end posts. The two springings are separated by solid piers.
  const span=b.half;
  const holes=[[-.438,.139,1.75],[0,.216,2.73],[.438,.139,1.75]];
  const stations=Array.from({length:24},(_,i)=>section(b,i));
  const segments=38;
  for(const [offset,r] of holes){
    for(let i=0;i<=segments;i++)stations.push(span*(offset-r*Math.cos(i*Math.PI/segments)));
  }
  stations.sort((a,c)=>a-c);
  function soffit(x){
    for(const [offset,r,h] of holes){
      const t=(x/span-offset)/r;
      if(Math.abs(t)<=1.000001)return -.64+(h+.64)*Math.sqrt(Math.max(0,1-t*t));
    }
    return -.64;
  }
  const w=b.w;
  for(let i=1;i<stations.length;i++){
    const x=stations[i-1],u=stations[i],y=soffit(x),z=soffit(u);
    if(u-x<.0001)continue;
    quad([x,-w,y],[x,w,y],[u,w,z],[u,-w,z],0x666465,true);
    for(const s of [-1,1]){
      const v=w*s,h=top(b,x),k=top(b,u),lip=(w+.062)*s;
      quad([x,v,y],[u,v,z],[u,v,k-.34],[x,v,h-.34],0xe4e3e1);
      quad([x,v,h-.34],[u,v,k-.34],[u,v,k-.28],[x,v,h-.28],0x797875);
      quad([x,lip,h-.28],[u,lip,k-.28],[u,lip,k-.004],[x,lip,h-.004],0xc8c8c7);
      quad([x,v,h-.28],[u,v,k-.28],[u,lip,k-.28],[x,lip,h-.28],0x696762);
      quad([x,v,h-.004],[u,v,k-.004],[u,lip,k-.004],[x,lip,h-.004],0xc3c1bc);
    }
  }
  // Individually jointed voussoirs, following each opening's actual curve.
  for(const [o,r,h] of holes)for(let j=0;j<segments;j++){
    for(const s of [-1,1]){
      const edge=(i,e,depth=.012)=>{
        const a=i/segments*Math.PI;
        return [span*o-(span*r+e)*Math.cos(a),s*(w+depth),-.64+(h+.64+e)*Math.sin(a)];
      };
      quad(edge(j+.026,0),edge(j+1-.026,0),edge(j+1-.026,.245),edge(j+.026,.245),j%3?0xd4d3cf:0xc9c9c6);
      quad(edge(j,0),edge(j+1,0),edge(j+1,0,0),edge(j,0,0),0x95938f);
    }
  }
  const g=new THREE.BufferGeometry();
  for(const [name,values,n] of [['position',pos,3],['color',col,3],['uv',uv,2]])g.setAttribute(name,new THREE.Float32BufferAttribute(values,n));
  g.setIndex(index);g.computeVertexNormals();
  const m=new THREE.Mesh(g,stone);m.castShadow=m.receiveShadow=true;
  kit.root.add(m);
}

// The flags in 110251 and 110325 hang down close to the pole. The
// horizontal cloth is folded back on itself and the free corner hangs
// slightly lower than the bottom tie. Six shared meshes vary the folds.
function silk(k){
  const p=[],ix=[],nx=9,ny=10,phase=k*1.971;
  for(let i=0;i<=ny;i++)for(let j=0;j<=nx;j++){
    const a=j/nx,t=i/ny,fold=phase+t*2.1+a*5;
    const x=.015+a*(.264+t*.15+.06*Math.cos(phase))+.051*a*Math.sin(fold);
    const z=a*(.095*Math.sin(7*a-2*t+phase)+.073*Math.sin(9*t+a+phase));
    const y=-.87*t-a*(.436-.209*t+.073*Math.cos(phase))+.052*a*Math.sin(fold);
    p.push(x,y,z);
    const u=i*(nx+1)+j;
    if(i&&j)ix.push(u-nx-2,u-1,u,u-nx-2,u,u-nx-1);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  g.setIndex(ix);g.computeVertexNormals();
  return g;
}

function bridgeMaterials(kit){
  const joints=kit.texture('twin_ashlar',1024,512,g=>{
    let seed=110310;
    const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    g.fillStyle='#9b9a96';g.fillRect(0,0,1024,512);
    for(let row=0;row<8;row++)for(let i=-1;i<8;i++){
      const x=i*128+(row%2)*64,v=221+Math.floor(rnd()*24);
      g.fillStyle='rgb('+v+','+v+','+(v-3)+')';
      g.fillRect(x+1,row*64+1,126,62);
      g.fillStyle='rgba(255,255,255,.51)';
      g.fillRect(x+1,row*64+1,126,1);
    }
    for(let i=0;i<36000;i++){
      g.fillStyle=i%2?'rgba(85,82,76,.23)':'rgba(255,255,255,.35)';
      g.fillRect(rnd()*1024,rnd()*512,1.5,1.5);
    }
  },{roughness:.84,vertexColors:true,side:THREE.DoubleSide});
  joints.map.wrapS=joints.map.wrapT=THREE.RepeatWrapping;joints.map.anisotropy=8;
  const carvings=kit.texture('twin_cap',512,192,g=>{
    g.fillStyle='#d8d7d3';g.fillRect(0,0,512,192);
    for(let band=0;band<3;band++)for(let i=-1;i<6;i++){
      const x=i*102.4+51*(band%2),y=band*61+35;
      for(const [dy,col,width] of [[3,'#7e7d7b',7],[-1,'#f1efeb',6],[0,'#c1bfb9',2]]){
        g.strokeStyle=col;g.lineWidth=width;g.beginPath();
        g.moveTo(x-51.2,y+dy);
        g.bezierCurveTo(x-31,y+dy-4,x-34,y+dy-25,x-4,y+dy-25);
        g.bezierCurveTo(x+21,y+dy-25,x+30,y+dy-10,x+51.2,y+dy);
        g.bezierCurveTo(x+31,y+dy+9,x+25,y+dy+24,x,y+dy+24);
        g.bezierCurveTo(x-35,y+dy+24,x-41,y+dy-11,x-8,y+dy-10);
        g.bezierCurveTo(x+11,y+dy-10,x+12,y+dy+13,x-5,y+dy+6);
        g.stroke();
      }
    }
  },{roughness:.8});
  carvings.bumpMap=carvings.map;carvings.bumpScale=.007;
  return {
    joints,carvings,
    stone:kit.material('twin_granite',{roughness:.77}),
    fabric:kit.material('twin_fabric',{side:THREE.DoubleSide,roughness:.93,
      emissive:0x6c100f,emissiveIntensity:.28})
  };
}

export function addTwinDetail(scene,materials){
  const kit=parts(scene,materials,'安邦桥与济世桥 · 拱券、如意柱头和布旗');
  const {joints,carvings,stone,fabric}=bridgeMaterials(kit);
  const flutter=Array.from({length:6},(_,i)=>silk(i));
  const stem=new THREE.CylinderGeometry(.155,.155,.298,24);
  const ring=new THREE.CylinderGeometry(.159,.161,.038,24);
  for(const b of bridges){
    const f=kit.frame(b.x,b.z,b.a);
    archBody(kit,f,b,joints);
    for(const side of [-1,1]){
      const z=-side*b.rail;
      for(let i=0;i<24;i++){
        const x=section(b,i),h=profile(i),n=i+(side<0?2:0);
        if(!b.anbang){
          // The west parapet uses the same baluster profile but its
          // shorter stone panels follow the narrower west arch spacing.
          f.box(0xb4b3b1,x,z,h+.18,.391,.378,.296,stone);
          f.box(0xc4c4c1,x,z,h+.777,.319,.325,1.158,stone);
          f.box(0xadaeac,x,z,h+1.333,.356,.366,.078,stone);
          for(const y of [1.39,1.445,1.757])f.shape(ring,0xc4c4c1,x,z,h+y,1,1,1,stone);
          f.tube(0xe3e4e0,[x,z,h+1.76],[x,z,h+2.84],.018,kit.metal);
          if(i>0){
            const prev=section(b,i-1),dy=h-profile(i-1),l=Math.hypot(x-prev,dy),a=Math.atan2(dy,x-prev);
            const band=(y,w,t,col,gap)=>f.box(col,(x+prev)/2,z,h-.5*dy+y,l-gap,w,t,stone,0,0,a);
            band(.081,.375,.152,0x929291,0);
            band(.61,.148,.646,0xc7c6c1,.242);
            band(1.142,.182,.132,0xb7b7b3,.237);
            band(.87,.154,.015,0xe3e2dc,.394);
            band(.35,.154,.015,0x8a8a88,.394);
          }
        }
        // Keep the white pole and stepped collar on the original east rail.
        f.shape(stem,0xffffff,x,z,h+1.597,1,1,1,carvings);
        f.shape(flutter[n%6],n%3?0xe73935:0xed4237,
          x,z,h+2.814,1,1,1,fabric,2.75+.245*Math.sin(n*2.38));
      }
    }
  }
  banks(kit);
  kit.finish();
}
