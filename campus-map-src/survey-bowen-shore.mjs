import * as THREE from 'three';
import {trimSurface} from './survey-cut.mjs';
import {libraryFrame} from './survey-library-exit.mjs';

const [X,Z,A]=libraryFrame,C=Math.cos(A),S=Math.sin(A);
const seen=new WeakSet();
function local(x,z){return [(x-X)*C+(z-Z)*S,(x-X)*S-(z-Z)*C]}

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
          coords[i]+=Math.round(S*92);coords[i+1]-=Math.round(C*92);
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
    const vegetation=/^(leaf_|trunk|photo_stake)/.test(name);
    let changed=false;
    for(let i=0;i<pos.count;i++){
      pt.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld);
      const [u,d]=local(pt.x,pt.z);
      let du=0,dd=0;
      if(vegetation){
        if(u<7.3||u>17||d<21.1||d>31.6)continue;
        dd=9.2;
      }else if(/grass_bank|zijin_bank|facade/.test(name)&&pt.y<.33&&u>4.7){
        if(Math.abs(d-16.96)<.17) {dd=12.55;if(u>9)du=-2.38;}
        else if(Math.abs(d-24.95)<.19) {dd=7.4;if(u>9)du=-1.45;}
        else if(Math.abs(d-36.91)<.15)dd=2.68;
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
    return [origin-r*Math.cos(a),-mid-r*Math.sin(a),h];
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
      const r=13.18+.46*j,h=.624-j*.079;
      arc(r,h,r+.46,h,[0xaca8a1,0xb8b4af,0xb0aea9][(i+j)%3]);
      arc(r+.46,h,r+.46,h-.079,0x696661);
    }
    const outer=t=>16.02+4.62*Math.pow(Math.sin(t*Math.PI/n),.6);
    panel(edge(i,15.94,.151),edge(i+1,15.94,.151),edge(i+1,outer(i+1),.151),edge(i,outer(i),.151),
      [0xb4b1ab,0xb3ada7,0xc0bab1,0xb2afa8][i%4]);
    panel(edge(i,outer(i),.151),edge(i+1,outer(i+1),.151),edge(i+1,outer(i+1),-.3),edge(i,outer(i),-.3),0x776e5f);
    arc(13.18,.624,12.02,.259,0xa59f96);
  }
  for(const i of [0,n])panel(edge(i,12.02,.23),edge(i,13.18,.624),edge(i,15.94,.15),edge(i,15.94,-.13),0x807d79);
  const geo=new THREE.BufferGeometry();
  for(const [name,data,size] of [['position',pos,3],['color',col,3],['uv',uv,2]])geo.setAttribute(name,new THREE.Float32BufferAttribute(data,size));
  geo.setIndex(index);geo.computeVertexNormals();stone.vertexColors=true;
  const mesh=new THREE.Mesh(geo,stone);mesh.receiveShadow=mesh.castShadow=true;kit.root.add(mesh);
  for(const i of [13,18]){
    const [u,v]=edge(i,18.82,.15);
    f.oval(0x716b60,u,v,.46,.78,.48,.336,.62);
  }
  // Edge planting tapers into the mass of trees behind the low front hedge.
  for(let j=0;j<46;j++){
    const v=-30.09-.369*j,u=8.87+7.36*Math.sin(1.207*j/45);
    f.oval(j%3?0x456028:0x547135,u,v,.644,.497,.557,.376+.051*Math.sin(3.8*j),j*2.1);
  }
  for(const [u,v,h,r] of [[11.16,-42.7,9.66,4.26],[8.96,-34.41,4.25,1.76]]){
    trees.push({base:f.at(u,v,.312),h,crownRadius:r});
  }
}
