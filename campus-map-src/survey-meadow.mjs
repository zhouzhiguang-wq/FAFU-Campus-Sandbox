import * as THREE from 'three';
import { parts } from './survey-parts.mjs';
import { eastLights } from './survey-east-lights.mjs';

// Move the screen and its two rows together, from the lawn across RD26
// to the river verge. Offsets use the GLB's world axes, in metres.
const bank = new THREE.Vector3(45.75,0,9.49);
// The small tree at the south end was just in front of the sheet metal.
const endTree = bank.clone().add(new THREE.Vector3(1.53,0,.27));
const aligned = new WeakSet();
const frameX=250.531+bank.x,frameZ=21.913+bank.z,angle=.174533;

export function alignMeadow(root){
  root.updateWorldMatrix(true,true);
  root.traverse(node=>{
    if(aligned.has(node))return;
    const {trees,box,campusId,source}=node.userData;
    // In 112729 both lawns are clear up to the side paths. The banyan
    // behind the statue belongs to a different object and stays in place.
    if(/^滨水广场 · 乔木(?:\.00[1-6])?$/.test(source)){
      if(trees)trees.length=0;
      return;
    }
    if(node.name.includes('孔子像对面的草坪') && node.material?.name==='survey_rock'){
      node.visible=false;
      return;
    }
    if(node.isMesh && /滨水广场.*乔木/.test(node.name) && !node.name.endsWith('007')){
      node.visible=false;
      return;
    }
    if(trees?.length && (campusId==='L06'||source==='滨水广场 · 乔木.007')){
      // Overview stems are in decimetres. L06 also includes the plaza,
      // so its tile must still cover the original paths and the rocks.
      const single=source==='滨水广场 · 乔木.007';
      const d=single?endTree:bank;
      for(let i=0;i<trees.length;i+=2){
        if(trees[i]<2790||trees[i]>2910||trees[i+1]<50||trees[i+1]>470)continue;
        trees[i]+=Math.round(d.x*10);
        trees[i+1]+=Math.round(d.z*10);
      }
      if(box){
        if(single){box[0]+=d.x;box[2]+=d.z;}
        box[3]+=d.x;box[5]+=d.z;
      }
      aligned.add(node);
    }
    if(!node.isMesh || !/^(trunk|leaf_)/.test(node.material?.name))return;
    const single=/滨水广场.*乔木.*007$/.test(node.name);
    if(!single && !node.name.includes('孔子像对面的草坪'))return;
    const local=new THREE.Matrix3().setFromMatrix4(node.parent.matrixWorld).invert();
    node.position.add((single?endTree:bank).clone().applyMatrix3(local));
    node.updateMatrix();
    aligned.add(node);
  });
  // Foliage sampling uses world positions before the first render.
  root.updateWorldMatrix(true,true);
}

// The lawn, verge and bridge views are different camera positions. The geese
// describe the moment in photos 112828–112840, not permanent map features.
export function addMeadow(scene,materials,trees,heads){
  const p=parts(scene,materials,'凌云桥芦苇与东广场草坪');
  let seed=817;
  const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const {frame,texture,metal}=p;
  const pole=frame(frameX,frameZ,angle+Math.PI/2);
  const red=texture('热烈庆祝福建农林大学建校90周年',3072,288,g=>{
    g.fillStyle='#d62035';g.fillRect(0,0,3072,288);
    g.fillStyle='#fff6d9';g.font='bold 179px "Microsoft YaHei",sans-serif';
    g.fillText('热烈庆祝福建农林大学建校90周年',1536,148,2820);
  });
  for(let j=-10;j<=10;j++){
    const u=j*1.89;
    pole.box(0x307460,u,-32.29,1.08,1.893,.066,2.16);
    pole.box(0x1e5042,u-.94,-32.29,1.1,.076,.105,2.24,metal);
    for(let k=-5;k<=5;k++)pole.box(0x448167,u+.16*k,-32.247,1.08,.031,.033,2.09,metal);
  }
  pole.face(red,-6.71,-32.194,1.28,16.21,1.382);
  // The 106 mm view (112733) and the wider 112729 share a station.
  // Measure image abscissas relative to the ends of the banner. Depth
  // and crown height cannot be recovered from a single view.
  const highStems=[
    [132,37.9,19.7],[171,39.7,21.6],[214,36.9,18.9],[266,39.3,22.4],
    [318,37.2,20.4],[352,39.6,23.0],[404,36.7,20.4],[469,38.4,22.3],
    [590,37.6,18.8],[749,39.2,21.2]
  ];
  for(const [pixel,d,h] of highStems){
    const u=-6.71+(pixel-336)*16.21/314;
    trees.push({base:pole.at(u,-d,0),h,stemRadius:.156,crownRadius:3.35});
  }
  // Stones back-projected from the common camera in 112729 and 112733.
  // A long flat stone rests on the central stone, with three small ones around it.
  const rock=frame(250.531,21.913,angle,.217);
  const block=new THREE.DodecahedronGeometry(1,1);
  const vertices=block.attributes.position;
  for(let i=0;i<vertices.count;i++){
    const x=vertices.getX(i),y=vertices.getY(i),z=vertices.getZ(i);
    const k=1+.08*Math.sin(17*x-11*y+27*z);
    vertices.setXYZ(i,x*k,Math.max(-.73,Math.min(.84,y*k)),z*k);
  }
  block.computeVertexNormals();
  for(const [x,z,y,w,d,h,a,col] of [
    [-32.78,-10.47,.17,.49,.76,.22,.08,0x867264],
    [-32.79,-10.49,.455,.48,.95,.245,-.17,0x996952],
    [-32.86,-11.57,.13,.295,.28,.243,.25,0xc4a386],
    [-33.57,-10.71,.11,.33,.46,.192,-.24,0xc7a483],
    [-32.37,-9.09,.145,.296,.287,.215,.31,0xd7b998],
    [8.21,-15.26,.12,.26,.27,.167,.25,0xd8bda1],
    [8.48,-13.79,.14,.32,.706,.221,-.21,0xbfa183],
    [8.91,-12.08,.11,.24,.31,.16,.45,0xd6b393]
  ])rock.shape(block,col,x,z,y,w,d,h,p.solid,a);
  // Preserve the previous reed and grass sampling sequence.
  for(let i=0;i<26;i++)rand();
  // Interleaved, curved blades and two-tone dry seed heads along the bank.
  function tufts(name,count,source,n){
    const points=[],rgb=[],indices=[];
    const colour=new THREE.Color();
    function v(x,y,z,f){
      points.push(x,y,z);rgb.push(colour.r*f,colour.g*f,colour.b*f);
    }
    for(let i=0;i<count;i++){
      const [cx,y,cz,h,shades]=source(i);
      for(let k=0;k<n;k++){
        const a=rand()*6.283,dx=Math.cos(a),dz=Math.sin(a);
        const base=h*(.1+rand()*.148),x=cx+dx*base,z=cz+dz*base;
        const H=(.52+.52*rand())*h;
        const r=H*(.13+.61*rand()),w=.012+.016*H;
        const l=points.length/3;
        colour.set(shades[Math.floor(rand()*shades.length)]);
        for(let j=0;j<3;j++){
          const t=j/2,reach=t*t*r;
          for(const d of [-1,1]){
            const span=w*d*(1-.96*t);
            v(x+reach*dx+span*dz,y+H*(t*1.42-t*t*.42),z+reach*dz-span*dx,.47+.68*t);
          }
        }
        indices.push(l,l+1,l+2,l+1,l+3,l+2,l+2,l+3,l+4,l+3,l+5,l+4);
        if(k===1 && h>.6){
          const u=[x+r*dx,z+r*dz,y+H];
          const tip=[x+r*dx+.083*dx,z+r*dz+.083*dz,y+H+.26];
          world.tube(0xba9970,u,tip,.014,p.solid);
          world.oval(0xb8976f,tip[0],tip[1],tip[2],.028,.029,.122,a,0,-.25);
        }
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const mat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
    const m=new THREE.Mesh(geo,mat);
    m.name=name;m.castShadow=m.receiveShadow=true;
    p.root.add(m);
  }
  const world=frame(0,0);
  const reeds=[0x6c813c,0x80943b,0x576535,0x9c8548,0x98754a,0x6e6d34,0xb9a165];
  const meadow=[0x647b2e,0x789739,0x8f9735,0x4b662b,0x6f9034];
  tufts('凌云桥西望 · 芦苇与蒲草',1120,()=>{
    const x=-68-rand()*30;
    const z=41+(x+95)*1.18-2.4-rand()*6.91+1.09*Math.sin(x);
    return [x,-.072,z,(.74+.56*rand())*(1+.18*Math.sin(x*.84)),reeds];
  },10);
  tufts('草坪近景 · 草叶',3952,()=>{
    const z=17+11*rand(),x=210.33-(z-22)*.162+rand()**1.5*5;
    return [x,.213,z,.026+rand()**3*.137,meadow];
  },6);
  // The close-ups record a passing flock, not a permanent landmark.
  const flock=parts(scene,materials,'东广场 · 鹅群近景');
  const walk=flock.frame(210.147,22,.162);
  // A broken edge to the paving and patches of earth along the grass.
  for(let i=0;i<39;i++){
    const v=(i-19)*.243;
    walk.oval(0x96795d,-.18+rand()*.125,v,.219,.39+.16*rand(),.3,.023,rand()*.3);
    walk.box([0xaea89a,0xbcb29e,0xaea99e][i%3],-.367,v,.245,.598+.15*rand(),.233,.058,p.solid,(rand()-.5)*.086);
  }
  function goose(u,v,a,white,pose,scale){
    const base=walk.at(u,v,u<.13 ? .277 : .218);
    const f=flock.frame(base.x,base.z,a,base.y);
    const belly=white?0xf8f6ed:0xe0c5a1;
    const wing=white?0xe9e7da:0x856955;
    const stripe=white?0xe5d3b7:0x54362a;
    const bill=white?0xff8c0a:0x2c2322;
    const foot=white?0xe3772c:0xb45f35;
    function oval(c,x,z,y,w,d,h,b=0,pitch=0,roll=0){
      f.oval(c,x*scale,z*scale,y*scale,w*scale,d*scale,h*scale,b,pitch,roll);
    }
    function rod(c,x,y,r){f.tube(c,x.map(t=>t*scale),y.map(t=>t*scale),r*scale,p.solid)}
    for(const s of [-1,1]){
      const x=pose==='walk' ? .086*s : 0,z=.078*s;
      rod(foot,[x,z,.022],[0,z,.226],.019);
      oval(foot,x+.036,z,.016,.077,.048,.014);
      for(let k=-1;k<=1;k++)rod(foot,[x,z,.015],[x+.12,z+.052*k,.008],.008);
    }
    oval(0xf0ede2,-.047,0,.288,.326,.19,.194);
    oval(belly,.074,0,.349,.277,.179,.207,0,0,.29);
    oval(0xf0ede3,-.315,0,.399,.148,.096,.041,0,0,-.395);
    for(const s of [-1,1]){
      oval(wing,-.068,s*.113,.385,.265,.089,.127,0,0,-.091);
      for(let k=0;k<11;k++){
        const x=-.302+k*.034,z=s*(.123+.056*Math.sin(.28*k)),y=.385-.025*Math.cos(.42*k);
        oval(white?0xfbfaf3:0xeeceab,x,z,y,.108,.028,.044,0,0,-.23);
        oval(white?0xf2f1e8:k%3?0x71574a:0x533e31,x+.004,z+s*.007,y+.006,.103,.026,.039,0,0,-.23);
      }
    }
    const path=pose==='rest' ? [[.19,0,.394],[.256,.04,.52],[.17,.063,.641],[-.002,.104,.581]]
      : pose==='graze' ? [[.19,0,.401],[.339,0,.446],[.43,0,.26],[.461,.011,.096]]
      : [[.19,0,.402],[.233,0,.573],[.169,0,.783],[.223,.013,.924]];
    const curve=new THREE.CatmullRomCurve3(path.map(v=>new THREE.Vector3(...v)));
    for(let j=0;j<=16;j++){
      const t=j/16,{x,y:z,z:y}=curve.getPoint(t),r=.051+.048*(1-t)**2;
      oval(belly,x,z,y,r,r,r*1.13);
      if(pose==='stand'||pose==='walk')oval(stripe,x-.89*r,z,y,.019,.025,.039);
    }
    const [hx,hz,hy]=path[3],sign=pose==='rest'?-1:1;
    oval(belly,hx,hz,hy,.091,.062,.068);
    oval(stripe,hx-.021*sign,hz,hy+.037,.063,.047,.028);
    oval(bill,hx+.111*sign,hz,hy-.011,.072,.041,.024,0,0,-.092*sign);
    oval(bill,hx+.074*sign,hz,hy+.027,.028,.037,.041);
    for(const s of [-1,1]){
      oval(0x171211,hx+.033*sign,hz+s*.054,hy+.012,.011,.007,.011);
      oval(0xfffaec,hx+.036*sign,hz+s*.06,hy+.016,.0027,.0027,.0027);
    }
  }
  goose(.876,-1.12,-.43,true,'stand',1.04);
  goose(-.19,-.32,-1.35,false,'graze',.84);
  goose(.546,.145,-2,false,'walk',.95);
  goose(.042,.723,-1.54,false,'rest',.83);
  goose(.828,1.48,-1.24,false,'rest',1.03);
  flock.finish();
  flock.root.visible=false;
  eastLights(p,heads);
  p.finish();
  return flock.root;
}
