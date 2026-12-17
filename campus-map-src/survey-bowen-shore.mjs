import * as THREE from 'three';
import {bowenBush} from './survey-bowen-leaves.mjs';
import {trimSurface} from './survey-cut.mjs';
import {libraryFrame} from './survey-library-exit.mjs';

const [X,Z,A]=libraryFrame,C=Math.cos(A),S=Math.sin(A);
const seen=new WeakSet();
function local(x,z){return [(x-X)*C+(z-Z)*S,(x-X)*S-(z-Z)*C]}

// The original access bridge had long straight parapets and two flower
// boxes over the water. Only remove the approach pieces: the roundabout
// bollards and the taller street lamps beyond the landing share materials.
function clearApproach(g,name,world){
  const rail=/^(bowen_aluminum|bowen_handrail|bowen_iron|entry_granite|night_lamp|aerial_trim)$/.test(name);
  const planter=/^leaf_(boxwood|plum)$/.test(name);
  if(!rail&&!planter)return false;
  const p=g.attributes.position,q=new THREE.Vector3(),cut=new Uint8Array(p.count);
  for(let i=0;i<p.count;i++){
    q.fromBufferAttribute(p,i).applyMatrix4(world);
    const [u,d]=local(q.x,q.z);
    if(d<45.55 && q.y<2 && Math.abs(u)<8.4)cut[i]=1;
  }
  if(!cut.some(Boolean))return false;
  if(cut.every(Boolean))return true;
  const ix=g.index?.array,indices=[];
  for(let i=0;i<(ix?.length??p.count);i+=3){
    const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,c=ix?ix[i+2]:i+2;
    if(!(cut[a]&&cut[b]&&cut[c]))indices.push(a,b,c);
  }
  g.setIndex(indices);
  // Leaf spray sampling reads the position attribute even for unindexed
  // points. Park the unused planter vertices below the ground cutoff.
  if(planter) {
    const inv=world.clone().invert();
    for(let i=0;i<p.count;i++)if(cut[i]){
      q.fromBufferAttribute(p,i).applyMatrix4(world);q.y=0;q.applyMatrix4(inv);
      p.setXYZ(i,q.x,q.y,q.z);
    }
    p.needsUpdate=true;
  }
  return false;
}

// Keep the pool open between the transverse handrail and the near tip of
// the island. Coordinates use the stair axis, distance increasing east.
export function alignLanding(root){
  root.updateWorldMatrix(true,true);
  const pt=new THREE.Vector3();
  root.traverse(node=>{
    const source=[node.parent?.userData.source,node.parent?.name,node.userData.source,node.name].join(' ');
    const island=source.includes('环岛与跨水桥面');
    const coords=node.userData.trees;
    if(island&&coords&&!seen.has(coords)){
      seen.add(coords);
      for(let i=0;i<coords.length;i+=2){
        const [u,d]=local(coords[i]*.1,coords[i+1]*.1);
        if(Math.abs(u-12)<2&&Math.abs(d-26)<2){
          coords[i]+=Math.round(S*159.5-C*38.1);coords[i+1]-=Math.round(C*159.5+S*38.1);
        }
      }
    }
    const name=node.material?.name||'',g=node.geometry;
    const lane=/^qs_(asphalt|border|curb)$/.test(name)&&/道路、步道|道路与|路网/.test(source);
    if(!node.isMesh||node.isInstancedMesh||seen.has(g)||!(island||lane))return;
    seen.add(g);
    if(!g.boundingBox)g.computeBoundingBox();
    const b=g.boundingBox.clone().applyMatrix4(node.matrixWorld);
    if(b.min.x>96||b.max.x<50||b.min.z>18||b.max.z<-29)return;
    const pos=g.attributes.position;
    const inv=node.matrixWorld.clone().invert();
    if(lane){
      const points=Array.from({length:pos.count},(_,i)=>{
        pt.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld);
        return local(pt.x,pt.z);
      });
      trimSurface(g,points,[[-20.8,-5.83,24,46.6]]);
      return;
    }
    if(clearApproach(g,name,node.matrixWorld)){node.visible=false;return;}
    const crown=/^leaf_(0|3|5|camphor|laurel)$/.test(name);
    const sign=/^(bowen_blue_sign|white|bowen_iron)$/.test(name);
    const vegetation=/^(leaf_|trunk|photo_stake)/.test(name);
    let changed=false;
    for(let i=0;i<pos.count;i++){
      pt.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld);
      const [u,d]=local(pt.x,pt.z);
      let du=0,dd=0;
      if((crown||name==='trunk')&&Math.abs(u)<8&&d>49&&d<66){
        // The single trunk is rooted at (-.18,57.12). Keep its footing,
        // the circular hedge, supports and both traffic lanes fixed.
        du=(u+.18)*.10;dd=(d-57.12)*.10;
        pt.y=.30+(pt.y-.30)*1.075;
      }else if(sign&&Math.abs(u-2.42)<.62&&(Math.abs(d-53.36)<.12||Math.abs(d-60.73)<.13)){
        // Keep both signs on the road axis and hide the back of the
        // second sign behind the trunk when viewed from the library.
        du=d<57?-2.46:-2.58;dd=d<57?-.61:.61;
      }else if(name==='leaf_1'&&u>11&&u<13.4&&d>28&&d<30){
        du=-2.64;dd=6.63;
      }else if(vegetation){
        if(u<7.3||u>17||d<21.1||d>31.6)continue;
        // Small tree just beyond the return rail, below the far canopy.
        dd=15.95;du=-3.81;
        pt.y=.28+(pt.y-.21)*.71;
      }else if(/grass_bank|zijin_bank|facade/.test(name)&&pt.y<.33&&u>3.5){
        // Move both the upper seam and its submerged toe. The inside toe
        // used to stay behind, cutting a green wedge across the walkway.
        if(Math.abs(d-16.96)<.17) {dd=17.32;du=u>9?-2.38:1.99;}
        else if(Math.abs(d-24.95)<.19) {dd=11.5;du=u>9?-2.58:1.54;}
        else if(Math.abs(d-36.91)<.15){dd=4.35;du=u>9?-2.41:1.09;}
        else continue;
      }else continue;
      pt.x+=du*C+dd*S;pt.z+=du*S-dd*C;
      pt.applyMatrix4(inv);pos.setXYZ(i,pt.x,pt.y,pt.z);changed=true;
    }
    if(changed){pos.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();}
  });
}

// IMG 130103 shows concentric steps outside the north arc and an open
// stone landing at water level. Match the inner radius to the old kerb.
export function shoreSteps(kit,f,trees){
  const stone=kit.material('bowen_shore_granite',{roughness:.59,side:THREE.DoubleSide});
  const pos=[],index=[],col=[],uv=[],n=54;
  const origin=.026,mid=57.16;
  function edge(i,r,h){
    const a=-1.069+1.876*i/n;
    const lip=Math.max(0,(r-13.18)/7.46);
    // Fan the low platform towards the foot of the north balustrade.
    return [origin-r*Math.cos(a),-mid-r*Math.sin(a)+3.65*lip*Math.max(0,-Math.sin(a)),h];
  }
  function panel(a,b,c,d,tint){
    const k=pos.length/3;
    for(const point of [a,b,c,d]){
      pos.push(...f.at(...point).toArray());col.push(...new THREE.Color(tint).toArray());uv.push(point[0]/3,point[1]/3);
    }
    index.push(k,k+1,k+2,k,k+2,k+3);
  }
  for(let i=0;i<n;i++){
    const arc=(r,h,s,t,color)=>panel(edge(i,r,h),edge(i+1,r,h),edge(i+1,s,t),edge(i,s,t),color);
    for(let j=0;j<6;j++){
      const r=13.18+.46*j,h=.721-j*.095;
      const tile=[0xaca8a1,0xb8b4af,0xb0aea9][(i+j)%3];
      arc(r,h,r+.412,h,tile);
      arc(r+.412,h,r+.431,h,0x736f6a);
      arc(r+.431,h,r+.46,h,0xc3bdb5);
      arc(r+.46,h,r+.46,h-.095,0x5b5754);
    }
    const outer=t=>16.02+5.03*Math.pow(Math.sin(t*Math.PI/n),.6);
    panel(edge(i,15.94,.151),edge(i+1,15.94,.151),edge(i+1,outer(i+1),.151),edge(i,outer(i),.151),
      [0xb4b1ab,0xb3ada7,0xc0bab1,0xb2afa8][i%4]);
    panel(edge(i,outer(i),.151),edge(i+1,outer(i+1),.151),edge(i+1,outer(i+1),-.3),edge(i,outer(i),-.3),0x776e5f);
    arc(13.18,.721,12.02,.259,0xa59f96);
  }
  for(const i of [0,n])panel(edge(i,12.02,.23),edge(i,13.18,.721),edge(i,15.94,.15),edge(i,15.94,-.13),0x807d79);
  const geo=new THREE.BufferGeometry();
  for(const [name,data,size] of [['position',pos,3],['color',col,3],['uv',uv,2]])geo.setAttribute(name,new THREE.Float32BufferAttribute(data,size));
  geo.setIndex(index);geo.computeVertexNormals();stone.vertexColors=true;
  const mesh=new THREE.Mesh(geo,stone);mesh.receiveShadow=mesh.castShadow=true;kit.root.add(mesh);
  for(const i of [13,18]){
    const [u,v]=edge(i,18.82,.15);
    f.oval(0x635d56,u,v,.335,.683,.426,.239,.62);
  }
  const bush=bowenBush(kit,f);
  // North: the pruned tree and its short planted terrace are on the
  // upper level, separated from the open steps by a kerb.
  for(const s of [-1,1]){
    const u=s<0?-7.29:6.67,d=s<0?41.69:41.5;
    f.box(0x92928a,u,-d,.31,5.71,5.45,.165,stone);
    f.box(0x5b693a,u,-d,.393,5.46,5.23,.042);
    for(let i=0;i<11;i++)for(let j=0;j<3;j++){
      const z=-d+1.86-.61*j+.065*Math.sin(i*4);
      bush((i+j)%3?0x3c5125:0x4d6029,u-2.3+.46*i,z,.59,.431,.463,.238+.042*j,i);
    }
  }
  const brown=0x645443;
  f.tube(brown,[-7.82,-42.57,.38],[-7.72,-42.55,2.59],.105,kit.solid);
  for(const [x,z,h,r] of [[-7.37,-42.59,1.18,.86],[-8.11,-42.53,1.86,1.12],[-7.52,-42.56,2.58,.91]]){
    f.tube(brown,[-7.76,-42.56,h-.63],[x,z,h],.055,kit.solid);
    for(let j=0;j<9;j++){
      const a=2*Math.PI*j/9;
      bush(j%2?0x436328:0x56712b,x+r*.51*Math.cos(a),z+r*.47*Math.sin(a),h+.037*Math.cos(a*3),r*.63,r*.55,.333,j);
    }
  }
  // South: dense low ground cover at the water, then individual shrubs
  // with an open gap to the broad, darker tree behind them.
  const rim=[[7.25,34.56],[9.39,34.61],[12.43,36.79],[14.82,41.55],[17.65,47.83]];
  for(let j=0;j<72;j++){
    const i=Math.floor(j/18),t=(j%18)/18,a=j*2.419;
    const u=rim[i][0]*(1-t)+rim[i+1][0]*t,d=rim[i][1]*(1-t)+rim[i+1][1]*t;
    bush(j%4?0x365127:0x45642c,u+.175*Math.cos(a),-d+.121*Math.sin(a),
      .504+.037*Math.sin(2*a),.405+.096*Math.sin(a),.446,.243+.059*Math.cos(3*a),a);
  }
  for(const [x,d,r] of [[5.32,40.52,.72],[10.12,40.68,.86],[11.86,39.6,.65]]){
    f.tube(brown,[x,-d,.28],[x,-d,1.24],.082,kit.solid);
    for(let j=0;j<12;j++){
      const a=j*2.4;
      bush(j%3?0x3d5b25:0x527332,x+r*.43*Math.cos(a),-d+r*.43*Math.sin(a),
        1.17+.15*Math.sin(3*a),r*.68,r*.72,.458,a);
    }
  }
  trees.push({base:f.at(12.09,-49.15,.319),h:7.91,crownRadius:4.58});
}
