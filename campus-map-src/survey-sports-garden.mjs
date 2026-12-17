import * as THREE from 'three';

// The two original tree crowns and stakes at the northwest stair are combined
// into material meshes in high detail. In overview only the supports survive,
// merged into the building batch. Retire them before foliage.dress runs.
export function retireWestBed(root,toStreet){
  const point=new THREE.Vector3();
  root.traverse(mesh=>{
    if(!mesh.isMesh || mesh.isInstancedMesh)return;
    const name=mesh.material?.name??'';
    const tree=/^(leaf_|photo_stake$|trunk$)/.test(name);
    if(!tree && !['qs_turf','qs_stone','facade'].includes(name))return;
    const geom=mesh.geometry;
    const matrix=toStreet.clone().multiply(mesh.matrixWorld);
    if(tree){
      if(!geom.boundingBox)geom.computeBoundingBox();
      geom.boundingBox.getCenter(point).applyMatrix4(matrix);
      if(point.x>4.2&&point.x<7.6&&point.z>-8.5&&point.z<.5)mesh.visible=false;
      return;
    }
    // Isolate the old two box meshes from the benches and steps which share
    // qs_stone. The mobile facade uses quantised per-vertex stake colour.
    const {position,color}=geom.attributes;
    const index=geom.index;
    const stake=name==='facade';
    if(!index || (stake&&!color))return;
    const remove=new Uint8Array(position.count);
    for(let i=0;i<position.count;i++){
      if(stake && (Math.abs(color.getX(i)-.105)>.004 || Math.abs(color.getY(i)-.072)>.004 ||
         Math.abs(color.getZ(i)-.048)>.004))continue;
      point.fromBufferAttribute(position,i).applyMatrix4(matrix);
      if(point.x>4.31&&point.x<6.57&&point.z>-8.96&&point.z<4.5&&
         point.y>=.04&&point.y<(stake?2.26:.51))remove[i]=1;
    }
    if(!remove.includes(1))return;
    const keep=[];
    for(let i=0;i<index.count;i+=3){
      const a=index.getX(i),b=index.getX(i+1),c=index.getX(i+2);
      if(!(remove[a]&&remove[b]&&remove[c]))keep.push(a,b,c);
    }
    if(!keep.length)mesh.visible=false;
    else geom.setIndex(keep);
  });
}

const tau=Math.PI*2;
const {sin,cos}=Math;
const soil=.646,front=5.1,back=6.405,start=-9,end=8.91;
const trees=[[5.72,-.18],[5.56,-6.18]];

// Seamless flecked stone. The same mineral pits also perturb highlights.
// Grass darkens around the bases of the two trees, stakes and hydrant.
function surface(w,h,pixel){
  const bytes=new Uint8Array(w*h*4);
  for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++){
    const rgb=pixel((i+.5)/w,(j+.5)/h);
    for(const value of rgb)bytes[k++]=Math.max(0,Math.min(255,value));
    bytes[k++]=255;
  }
  const tex=new THREE.DataTexture(bytes,w,h);
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.generateMipmaps=true;
  tex.minFilter=THREE.LinearMipmapLinearFilter;
  tex.magFilter=THREE.LinearFilter;
  tex.needsUpdate=true;
  return tex;
}

// RD169 curves into the northern plaza. Fit the infill to both surveyed kerb
// edges so the elevated paving ends on stone instead of overhanging the lawn.
function cornerPaving(kit,f,stone){
  const points=[],uv=[];
  function quad(a,b,c,d){
    for(const [x,z,h] of [a,b,c,a,c,d]){
      const p=f.at(x,z,h);
      points.push(p.x,p.y,p.z);
      uv.push(x*.58,z*.93+h);
    }
  }
  const p=[[3.73,-16.54],[3.26,-16.36],[2.87,-16.09],[2.56,-15.73],
    [2.35,-15.31],[2.24,-14.84],[2.26,-14.35],[3.314,-7.49],[3.368,-5.943]];
  const outer=[[3.64,-16.80],[3.13,-16.61],[2.68,-16.3],[2.33,-15.89],
    [2.08,-15.4],[1.96,-14.87],[1.98,-14.32],[3.034,-7.48],[3.083,-5.943]];
  for(let j=1;j<p.length;j++){
    const [x,z]=p[j-1],[u,v]=p[j];
    // Ramp down to the legacy plaza at the back of the return stair.
    const h1=Math.min(.227,.161+(z+16.55)*.023),h2=Math.min(.227,.161+(v+16.55)*.023);
    quad([x-.04,z,h1],[u-.04,v,h2],[6.48,v,h2],[6.48,z,h1]);
    quad([6.48,z,h1],[6.48,v,h2],[6.48,v,.07],[6.48,z,.07]);
    const [a,b]=outer[j-1],[c,d]=outer[j];
    const len=Math.hypot(c-a,d-b),steps=Math.ceil(len/1.11);
    for(let k=0;k<steps;k++){
      const t=(k+.5)/steps,angle=Math.atan2(a-c,d-b);
      const xx=a+(c-a)*t+.098*cos(angle),zz=b+(d-b)*t+.098*sin(angle);
      f.box([0xe9bb54,0xf2c459,0xefbe52][k%3],xx,zz,.175,.238,len/steps-.006,.122,kit.solid,angle);
    }
  }
  quad([3.69,-16.54,.161],[6.48,-16.54,.161],[6.48,-17.3,.1535],[5.67,-17.09,.1535]);
  quad([6.46,-9.113,.227],[22,-9.296,.227],[22,-11.48,.081],[6.46,-11.48,.081]);
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.computeVertexNormals();
  const ramp=new THREE.Mesh(geometry,stone);
  ramp.receiveShadow=true;
  kit.root.add(ramp);
}

export function addWestGarden(kit,f){
  let seed=104046;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const jitter=a=>(rnd()-.5)*a;
  const {box,oval,tube,shape}=f;
  const {material,metal,solid}=kit;
  const granite=surface(384,192,(u,v)=>{
    const pit=rnd(),speck=jitter(54)+jitter(40)+(pit<.08?-48:pit>.9?23:0);
    const m=186+speck+5*cos(6*tau*v+sin(4*tau*u))+5*sin(2*tau*u+cos(5*tau*v));
    return [m+3,m,m-2];
  });
  const stone=material('hy_bed_granite',{map:granite,bumpMap:granite,bumpScale:.0015,roughness:.8});
  const width=back-front,length=end-start,mid=(start+end)/2,x0=(front+back)/2;
  // Grey slab facing, inset joints, shadow at the foot and a narrow top arris.
  box(0x756e66,x0,mid,.394,width-.02,length-.02,.493);
  for(const s of [-1,1]){
    for(let i=0;i<15;i++){
      const x=x0+s*(width/2-.044),v=start+(i+.5)*length/15;
      const tint=[0xf7f6f5,0xffffff,0xeeede9,0xf7f7f7,0xeceae8][i%5];
      box(tint,x,v,.414,.088,length/15-.006,.45,stone);
      box(0xffffff,x,v,.636,.083,length/15-.006,.008,stone);
      box(0xc7c6b9,x,v,.233,.089,length/15-.006,.041,stone);
    }
    const z=mid+s*(length/2-.045);
    box(0xf5f6f8,x0,z,.416,width-.183,.09,.448,stone);
  }
  // Continue the pedestrian paving past the return stair, where the original
  // base slab ends short. Leave the existing street grates and lids exposed.
  cornerPaving(kit,f,stone);
  box(0x897f75,4.94,-5.19,.135,3.054,1.59,.164);
  for(let j=0;j<40;j++){
    const v=-10.14+j*.47;
    const lo=3.478+Math.min(v,0)*.0318+Math.min(v+7.49,0)*.122;
    const hi=v<start?6.49:front+.032;
    const step=(hi-lo)/(v<start?4:2);
    const n=v<start?4:2;
    for(let k=0;k<n;k++){
      box([0xfffaf5,0xfcfbf9,0xf3efeb,0xf9f5f0][Math.floor(4*rnd())],lo+(k+.5)*step,v,
          .222,step-.007,.464,.022,stone);
    }
  }
  // Bleached tips, uneven green clumps, and a dark mulched understorey.
  const turf=surface(128,1536,(u,v)=>{
    const x=front+u*width,z=end-v*length;
    const shadow=trees.reduce((a,[tx,tz])=>a+.49*Math.exp(-3.6*((tx-x)**2+(tz-z)**2)),0);
    const value=(1-shadow)*(1+jitter(.6)+.093*sin(z*4+x*7)+.084*sin(z*11-x*4));
    return [106*value,122*value,49*value];
  });
  const grass=material('hy_bed_grass',{map:turf,roughness:.97});
  box(0xffffff,x0,mid,soil-.036,width-.141,length-.149,.072,grass);

  // Build actual folded leaves and grass blades in one batch. In close-ups
  // their tips break the soil line, while openings between twigs reveal stone.
  const xyz=[],rgb=[],indices=[];
  const tint=new THREE.Color();
  function leaf(x,z,h,a,len,rise,w,colour,gain=1){
    const u=cos(a),v=sin(a),dx=u*len,dz=v*len;
    const base=xyz.length/3;
    const emit=(t,across,dy,shade)=>{
      xyz.push(x+t*dx-v*across,h+t*rise+dy,z+t*dz+u*across);
      rgb.push(tint.r*shade,tint.g*shade,tint.b*shade);
    };
    tint.setHex(colour).multiplyScalar(gain);
    emit(0,0,0,.47);
    emit(.43,w,0,.90);
    emit(.47,0,w*.56,1.04);
    emit(.44,-w,-w*.32,.81);
    emit(1,0,0,1.18);
    indices.push(base,base+1,base+2,base+2,base+1,base+4,
                 base,base+2,base+3,base+3,base+2,base+4);
  }
  for(let i=0;i<1150;i++){
    const x=x0+jitter(width-.16),z=mid+jitter(length-.172);
    const scale=.75+rnd()*.8+.2*sin(2*x+5*z);
    for(let k=0;k<5;k++){
      const c=[0x656f25,0x56682c,0x8a983c,0xabb14f,0x728637][Math.floor(5*rnd())];
      leaf(x+jitter(.052),z+jitter(.052),soil-.006,rnd()*tau,
        (.035+.06*rnd())*scale,(.033+.049*rnd())*scale,.006+rnd()*.01,c);
    }
  }

  // Two low evergreen clumps around the larger trunk, as in the close view.
  for(let i=0;i<90;i++){
    const x=5.78+jitter(.9),z=(i<58?.262:-.51)+jitter(.67);
    const h=.11+rnd()*.16+.075*cos((x-5.8)*5);
    const a=rnd()*tau;
    tube(0x546125,[x,z,soil-.016],[x+.08*cos(a),z+.08*sin(a),soil+h],.006,solid);
    for(let k=0;k<9;k++){
      const t=.39+k*.075;
      leaf(x+.08*t*cos(a),z+.08*t*sin(a),soil+h*t,a+k*2.4,.09+rnd()*.088,jitter(.083),
           .028+rnd()*.024,[0x45692b,0x234e32,0x33542a,0x507f39][k%4],.57+.67*t);
    }
  }

  const trunk=new THREE.CylinderGeometry(.78,1,1,9,1,true);
  const twig=new THREE.CylinderGeometry(.52,1,1,5,1,true);
  const grain=surface(96,192,(u,v)=>{
    const ridge=cos(u*14*tau+.9*sin(v*tau*2));
    const level=204+ridge*17+jitter(53)+15*cos(v*tau*3+sin(u*tau*6));
    return [level,level,level];
  });
  const bark=material('hy_bed_bark',{map:grain,bumpMap:grain,bumpScale:.001,roughness:.96});
  // Coordinates are (east, south, height). Orient the tapered cylinders so
  // the narrower end always points away from the trunk.
  function branch(p,q,r,c){
    const [x,z,h]=p,dx=q[0]-x,dz=q[1]-z,dy=q[2]-h;
    shape(r>.022?trunk:twig,c,x+dx/2,z+dz/2,h+dy/2,r,r,Math.hypot(dx,dz,dy)+.35*r,
      bark,-Math.atan2(dx,dz),Math.atan2(Math.hypot(dx,dz),dy));
  }
  function tree([x,z],scale,leaders){
    const site=([u,v,h])=>[x+u*scale,z+v*scale,h*scale+soil-.019];
    const wood=[0x7a695e,0x81736c,0x928579,0x766c65,0x8c807a];
    const tones=[0x394c28,0x637c34,0x42622e,0x58722d,0x2d4b29,0x4c6836];
    const pick=list=>list[Math.floor(rnd()*list.length)];
    function shoot(p,a,d,r,level){
      const [u,v,h]=p;
      const inc=d*(.44+rnd()*.37);
      const q=[u+inc*cos(a),v+inc*sin(a),h+d*(.15+rnd()*.56)];
      // Retain the air gap between the living crown and the upper columns.
      const wall=h>4.85?7.16:6.35;
      q[0]=Math.min(q[0],wall);
      branch(p,q,r,pick(wood));
      if(level){
        shoot(q,a+jitter(1.43),d*(.67+rnd()*.33),r*.63,level-1);
        shoot(q,a+(rnd()<.5?-1:1)*(.67+.86*rnd()),d*.64,r*.55,level-1);
      }
      if(level<2 && rnd()<(scale<1?.84:.69)){
        const count=5+Math.floor(7*rnd());
        for(let k=0;k<count;k++){
          const t=.13+.87*(k+1)/count;
          const len=(.066+rnd()*.089)*(.68+.32*scale);
          leaf(u+t*(q[0]-u),v+t*(q[1]-v),h+t*(q[2]-h),
               a+(k%2?-1:1)*(.35+1.34*rnd()),len,len*jitter(1.2),len*.19,pick(tones));
        }
      }
    }
    for(const points of leaders){
      for(let j=1;j<points.length;j++){
        const p=site(points[j-1]),q=site(points[j]);
        branch(p,q,points[j-1][3]*scale,pick(wood));
        if(j===1)continue;
        if(j===points.length-1){
          shoot(q,j*2.03,.55*scale,.012*scale,2);
          shoot(q,j*2.03+2.5,.39*scale,.011*scale,2);
        }
        for(let k=0;k<4;k++){
          const t=(k+rnd())/4;
          const start=p.map((v,i)=>v+(q[i]-v)*t);
          const len=(.49+.53*rnd())*(j===points.length-1?.63:1);
          shoot(start,k*2.4+j*1.7+rnd(),len*scale,.015*scale,2);
        }
      }
    }
    // Three timber braces on the large tree, light bamboo on the sapling.
    const height=scale<1?1.14:1.59;
    for(let i=0;i<3;i++){
      const a=i*tau/3+.65;
      const p=[x+.52*cos(a),z+sin(a)*(scale<1?.81:1.39),soil-.02];
      const q=[x+.08*cos(a),z+.043*sin(a),soil+height+.035*i];
      tube(scale<1?0xa28757:0x554132,p,q,scale<1?.022:.039,solid);
      tube(0x373430,p.map((v,k)=>v*.042+q[k]*.958),q,scale<1?.026:.043,solid);
    }
    for(let k=0;k<3;k++){
      const yy=soil+height-.085+k*.057;
      tube(0x393831,[x,z,yy],[x,z,yy+.033],scale<1?.064:.151,solid);
    }
  }
  // The crown is irregular, with a tall central leader and a fork reaching
  // back over the path. Keep the reference's open silhouette above the rail.
  tree(trees[0],1,[
    [[0,0,0,.085],[.06,.02,1.48,.065],[-.03,-.03,2.93,.051],
      [.21,-.13,4.22,.032],[.1,-.27,5.48,.021],[.26,-.2,6.51]],
    [[-.07,.036,0,.059],[-.08,-.037,1.57,.049],[-.11,.34,2.74,.035],
      [-.47,.75,4.03,.024],[-.82,.68,5.45]],
    [[.071,-.039,0,.068],[.054,-.07,1.48,.051],[.23,-.42,2.73,.039],
      [.42,-.77,3.78,.028],[.53,-1.37,4.58]],
    [[-.03,-.03,2.93,.041],[.05,-.59,3.74,.029],
      [-.11,-.89,4.72,.024],[.19,-1.06,5.85]],
    [[-.11,.34,2.74,.034],[-.57,.89,3.13,.027],[-1.11,1.36,3.44]]
  ]);
  tree(trees[1],.46,[
    [[0,0,0,.077],[.04,.01,2.28,.067],[.01,-.13,3.31,.046],
      [.27,-.2,4.64,.026],[.19,-.39,5.91]],
    [[.04,.01,2.28,.055],[-.22,.36,2.78,.039],[-.49,.89,3.35,.028],
      [-.56,1.42,4.38]],
    [[.01,-.13,3.31,.038],[.26,-.63,3.48,.029],[.39,-1.26,4.03]]
  ]);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const leaves=new THREE.Mesh(geo,material('hy_bed_blades',{
    vertexColors:true,roughness:.83,side:THREE.DoubleSide
  }));
  leaves.name='弘毅文体馆西路 · 疏枝、地被与草叶';
  leaves.position.copy(f.at(0,0,0));
  const east=f.at(1,0,0).sub(leaves.position);
  leaves.rotation.y=-Math.atan2(east.z,east.x);
  leaves.castShadow=leaves.receiveShadow=true;
  kit.root.add(leaves);

  // Faded red pillar hydrant on the stair side. Neck, two outlet caps and
  // bolted flange share the existing street furniture draw calls.
  const x=5.67,z=-8.1;
  const red=0xb15149,lip=0x853e34;
  const ring=(a,b,r,c=red)=>tube(c,[x,z,soil+a],[x,z,soil+b],r,metal);
  ring(-.04,.60,.08);
  ring(.01,.06,.127,lip);
  ring(.37,.57,.104);
  ring(.573,.608,.14,lip);
  ring(.607,.625,.139);
  oval(red,x,z,soil+.62,.124,.124,.069);
  ring(.674,.712,.053,lip);
  for(let i=0;i<8;i++){
    const a=i*tau/8,u=x+.119*cos(a),v=z+.119*sin(a);
    tube(0x664439,[u,v,soil+.624],[u,v,soil+.64],.011,metal);
  }
  for(const s of [-1,1]){
    const end=d=>[x+s*d*.59,z+s*d*.81,soil+.483];
    tube(red,end(.055),end(.17),.061,metal);
    tube(lip,end(.146),end(.16),.078,metal);
    tube(red,end(.16),end(.183),.067,metal);
    tube(lip,end(.18),end(.203),.032,metal);
  }
}
