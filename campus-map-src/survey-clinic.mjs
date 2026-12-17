import * as THREE from 'three';
import { addClinicTurf } from './survey-clinic-turf.mjs';

// Coordinates from grounds() in refine-community.py, with local z pointing
// towards the road. The ramp and the breaks in the planting stay clear.
// centre x,z, crown radii, top, root level, red-leaved
const bushes=[
  [-16,12.389,1.464,1.066,1.586,.203,false],
  [-14.02,12.6,1.485,1.054,1.634,.203,false],
  [-11.622,12.009,1.411,1.071,1.563,.203,false],
  [2.556,13.135,1.079,.824,1.244,.225,true],
  [5.29,13.135,1.039,.811,1.261,.225,false],
  [8.137,13.135,1.103,.829,1.284,.225,true],
  [12.411,11.67,1.464,1.071,1.604,.154,false],
  [15.12,11.55,1.451,1.029,1.562,.154,false]
];

// These two GLB meshes belong to the shared grounds, not the building.
// Retire them before attaching the campus-wide green branch cutouts.
export function retireClinicShrubs(root){
  root.traverse(mesh=>{
    if(!mesh.isMesh||mesh.isInstancedMesh||
       !['leaf_boxwood','leaf_plum'].includes(mesh.material?.name))return;
    const g=mesh.geometry;
    if(!g.boundingBox)g.computeBoundingBox();
    const {min,max}=g.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
    if(min.x>158.8 && max.x<192.8 && min.z>155.3 && max.z<162.5 && max.y<1.7)
      mesh.visible=false;
  });
}

const tau=Math.PI*2,{sin,cos,sqrt}=Math;
// Draw individual overlapping blades into a neutral cutout. Tint per shoot,
// so even the interior of each burgundy bush keeps its own leaf colour.
function undergrowth(random){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=384;
  const g=canvas.getContext('2d');
  for(let j=0;j<94;j++){
    const angle=j*2.39996+random()*.64,r=sqrt(random())*139;
    const x=192+cos(angle)*r,y=192+sin(angle)*r;
    const l=43+random()*38,w=l*(.185+.084*random());
    g.save();g.translate(x,y);g.rotate(angle+.96*(random()-.5));
    g.beginPath();g.moveTo(-l*.52,0);
    g.bezierCurveTo(-l*.21,-w,l*.28,-1.44*w,l*.5,0);
    g.bezierCurveTo(l*.23,w,-l*.25,w*1.19,-l*.52,0);
    const grey=Math.round(136+random()*86+28*j/94);
    const ramp=g.createLinearGradient(0,-w,0,w);
    const tone=s=>'rgb('+[s,s,s].join(',')+')';
    ramp.addColorStop(0,tone(grey-53));ramp.addColorStop(.51,tone(grey));
    ramp.addColorStop(.52,tone(grey-34));ramp.addColorStop(1,tone(grey-12));
    g.shadowColor='#0008';g.shadowBlur=5;g.shadowOffsetY=4;
    g.fillStyle=ramp;g.fill();g.restore();
  }
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  return map;
}

// A fan of five outward growing leaves. Each blade folds along its midrib,
// arches away from its stem and curls down to a narrow, slightly skew tip.
function shoot(){
  const pos=[],colors=[],indices=[];
  for(let i=0;i<5;i++){
    const a=i*2.4,l=[.102,.093,.076,.084,.067][i],w=l*[.22,.246,.23,.192,.212][i];
    const tilt=.24+.149*i,dx=cos(a),dz=sin(a),k=pos.length/3;
    const emit=(t,b,h,gain)=>{
      const r=t*l*cos(tilt),s=b*w+t*t*.005;
      pos.push(r*dx-s*dz,.009*i+t*l*sin(tilt)+h*w,r*dz+s*dx);
      const tone=gain*(.8+.064*i);
      colors.push(tone*(.91+i*.04),tone,tone*(1.06-i*.035));
    };
    emit(0,0,0,.48);
    emit(.28,-.72,.08,.69);emit(.32,0,.41,.93);emit(.28,.75,.22,.79);
    emit(.66,-1,.14,.94);emit(.67,0,.49,1.16);emit(.66,.98,.06,.88);
    emit(1,0,-.22,1.02);
    for(const n of [0,1,2,0,2,3,1,4,2,4,5,2,2,5,3,5,6,3,4,7,5,5,7,6])indices.push(k+n);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.setIndex(indices);g.computeVertexNormals();
  return g;
}

export function addClinicGarden(scene,materials){
  const group=new THREE.Group();
  group.name='校医务室 · 南门两侧与坡道前绿地';
  group.position.set(178.33,0,147.08);group.rotation.y=-.177;
  scene.add(group);
  let seed=110813;
  const rand=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  const choose=list=>list[Math.floor(rand()*list.length)];
  const range=(a,b)=>a+(b-a)*rand();
  const up=new THREE.Vector3(0,1,0),proxy=new THREE.Object3D();
  const interior=[],stems=[],tips=[];
  function store(batch,tint){
    proxy.updateMatrix();
    batch.push([proxy.matrix.clone(),tint]);
  }
  function branch(a,b,w){
    proxy.position.lerpVectors(a,b,.5);
    proxy.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());
    proxy.scale.set(w,a.distanceTo(b),w);
    store(stems,new THREE.Color(choose([0x443124,0x644d37,0x583e2e,0x6c5a42])));
  }
  // Shade lower shoots and branches which lie inside adjacent crowns.
  for(const bush of bushes){
    const [x,z,rx,rz,top,ground,wine]=bush;
    const root=new THREE.Vector3(x,ground-.018,z);
    const phase=rand()*tau;
    const ht=top-ground;
    const palette=wine?[0x833340,0x722535,0x602135,0x81313e,0x8b3643]:
      [0x466327,0x536e2d,0x5b7a31,0x415e27,0x385a28,0x607633];
    const fresh=wine?[0xac4652,0x9b3442,0xb4473e]:[0x96a942,0x779635,0x849638];
    // A short stool forks into tapering stems. No separate tree trunks.
    for(let j=0;j<12;j++){
      const a=phase+2.4*j;
      const point=(t,h,offset=0)=>new THREE.Vector3(x+rx*t*cos(a+offset),ground+h*ht,z+rz*t*sin(a+offset));
      const p=point(range(.058,.126),range(.13,.19));
      branch(root,p,.032);
      const q=point(range(.28,.49),range(.24,.39),range(-.24,.24));
      branch(p,q,.019);
      for(const side of [-1,1]){
        const s=point(range(.53,.76),range(.34,.64),side*.24);
        branch(q,s,.011);
        branch(s,point(.86,range(.46,.65),side*.36),.005);
      }
    }
    // Sample a broad, trimmed crown from the skirt up. Different spatial
    // wavelengths make small leafy tufts without a uniform scalloped edge.
    const area=rx*rz;
    const n=Math.round(area*325);
    for(let i=0;i<n;i++){
      const u=(i+rand())/n,a=phase+2.399963*i+range(-.04,.04);
      const e=1.5*u-.50,r=sqrt(1-e*e),dx=cos(a)*r,dz=sin(a)*r;
      const ripple=.034*sin(7*dx+10*dz+phase)+.022*sin(13*e+14*dz)+.032*cos(17*dx-7*e);
      const bulge=.942+ripple+range(-.061,.047);
      const ax=x+rx*dx*bulge,az=z+rz*dz*bulge;
      const y=ground+ht*(.384+.562*e+.42*ripple)+range(-.027,.022);
      const p=new THREE.Vector3(ax,y,az);
      const normal=new THREE.Vector3(dx/rx,e/(ht*.602),dz/rz).normalize();
      let light=(.59+.48*u+.14*sin(7*dx+e*5)*sin(8*dz+phase))*range(.84,1.14);
      for(const other of bushes){
        if(other===bush)continue;
        const d=Math.hypot((ax-other[0])/other[2],(az-other[1])/other[3]);
        light*=.54+.46*THREE.MathUtils.smoothstep(d+.37*u,.66,1.27);
      }
      const tint=new THREE.Color(choose(palette)).multiplyScalar(light);
      const size=range(.36,.51)*Math.min(1,ht*.85);
      const dir=normal.clone().add(new THREE.Vector3(range(-.49,.49),range(-.46,.46),range(-.5,.5))).normalize();
      proxy.position.copy(p).addScaledVector(normal,-.085);
      proxy.position.y=Math.max(ground+.199,proxy.position.y);
      proxy.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),dir);
      proxy.rotateZ(rand()*tau);
      proxy.scale.set(size,size*range(.83,1.09),1);
      store(interior,tint.clone().multiplyScalar(.99));
      // Pair terminal shoots, some carrying a flush of lighter new growth.
      for(let k=0;k<2;k++){
        proxy.position.copy(p).addScaledVector(normal,range(-.077,-.016));
        proxy.position.x+=range(-.059,.059);proxy.position.z+=range(-.056,.056);
        proxy.position.y=Math.max(ground+.146,proxy.position.y+range(-.03,.031));
        dir.copy(normal).multiplyScalar(.78);
        dir.x+=range(-.44,.44);dir.z+=range(-.44,.44);dir.y+=range(.12,.79);
        proxy.quaternion.setFromUnitVectors(up,dir.normalize());
        proxy.rotateY(rand()*tau);
        proxy.scale.setScalar(range(.78,1.24)*(wine?.91:1));
        const bud=rand()<.035+.12*u*u;
        store(tips,bud?new THREE.Color(choose(fresh)).multiplyScalar(light):tint);
      }
    }
  }
  function batch(parent,name,geo,options,items){
    const mat=new THREE.MeshStandardMaterial({name,roughness:.86,...options});
    materials.add(mat);
    const mesh=new THREE.InstancedMesh(geo,mat,items.length);
    items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)});
    mesh.name=name;
    mesh.castShadow=mesh.receiveShadow=true;
    parent.add(mesh);
  }
  batch(group,'clinic_leaf_mass',new THREE.PlaneGeometry(),{
    map:undergrowth(rand),alphaTest:.39,side:THREE.DoubleSide},interior);
  const fine=new THREE.Group(),lod=new THREE.LOD();
  lod.addLevel(fine,0);lod.addLevel(new THREE.Group(),61,.12);
  group.add(lod);
  batch(fine,'qs_bark',new THREE.CylinderGeometry(.56,1,1,6,1,true),{},stems);
  batch(fine,'clinic_leaf_tips',shoot(),{
    vertexColors:true,side:THREE.DoubleSide,roughness:.57},tips);
  addClinicTurf(group,materials,bushes);
}
