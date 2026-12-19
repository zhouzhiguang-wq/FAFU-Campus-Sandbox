import {placements} from './survey-east-grid.mjs';
import * as THREE from 'three';
import { parts } from './survey-parts.mjs';

// The long shots show the north side of the three staggered dormitories.
// [world X,Z,azimuth, west wall, wing north face, tower north face,
//  first window centre, wing spacing, tower spacing, original lit panes,
//  east wing north face]
const blocks=[
  [233.30598,81.48245,.14426316,-25.22,-7.03,-13.32,-22.15,3.67,4.97,
    ['1:3','3:2','5:3','6:8','7:2','9:3','11:2'],-12.154],
  [228.8997,135.76779,.1825173,-26.07,-5.81,-11.01,-22.9,3.8,5.13,
    ['0:5','2:4','4:5','6:4','8:5','10:4'],-10.045],
  [228.22247,190.99959,.1501838,-24.76,-5.55,-10.52,-21.75,3.605,4.87,
    ['0:1','1:6','2:0','3:5','4:1','5:6','6:0','7:5','8:1','9:6','10:0','11:5'],-9.593]
];
const corrected=new WeakSet();
const lettering=new THREE.MeshStandardMaterial({color:0x1e2831,roughness:.56,metalness:.12});
const brass=new THREE.MeshStandardMaterial({color:0xb18a56,roughness:.61,metalness:.32});

// Keep the existing raised characters, number circles and lettering. They
// share a material with other buildings, so only replace it on these meshes.
export function alignLumingSigns(root){
  root.updateWorldMatrix(true,true);
  const p=new THREE.Vector3();
  root.traverse(mesh=>{
    // The three old sign washes saturated the entire gable, including the
    // unlit stone at roof level. Keep their locations and scale their power.
    if(mesh.userData.nightPower===670){
      mesh.getWorldPosition(p);
      const id=blocks.findIndex(([x,z])=>Math.abs(p.x-x+38)<1.5&&Math.abs(p.z-z)<2.5);
      if(id!==-1){
        mesh.userData.nightPower=[152,125,78][id];
        mesh.userData.nightColor=0xd6e2ec;
      }
    }
    if(mesh.material?.name!=='entry_sign_gold'||corrected.has(mesh))return;
    const g=mesh.geometry;
    if(!g.boundingBox)g.computeBoundingBox();
    g.boundingBox.getCenter(p).applyMatrix4(mesh.matrixWorld);
    for(const [index,[x,z,a,west]] of blocks.entries()){
      const c=Math.cos(a),s=Math.sin(a);
      const u=(p.x-x)*c+(p.z-z)*s,v=(p.z-z)*c-(p.x-x)*s;
      if(Math.abs(u-west)>.3||v<3||v>7||p.y<13||p.y>17)continue;
      const numeral=p.y<15,english=!numeral&&g.boundingBox.max.x>1;
      // IMG_20261219_091043: 鹿鳴苑⑤ is on the west return of the
      // projecting tower. Leave 0.22 m from the circle to its north edge.
      const fifth=index===0;
      const face=fifth ? -11.631 : west-.11;
      const along=fifth ? -12.24 : (english ? .12 : 1.57);
      const target=new THREE.Vector3(x+face*c-along*s,
        numeral?12.92:17.32,z+face*s+along*c);
      mesh.parent.worldToLocal(target);
      mesh.scale.multiplyScalar(numeral?1.68:1.86);
      mesh.position.copy(target).sub(g.boundingBox.getCenter(p).multiply(mesh.scale).applyQuaternion(mesh.quaternion));
      mesh.material=fifth ? brass : lettering;
      mesh.updateMatrix();corrected.add(mesh);
      break;
    }
  });
  root.updateWorldMatrix(true,true);
}

export function addLumingNight(scene,materials){
  const kit=parts(scene,materials,'鹿鸣苑 · 北侧转角阳台与楼梯间');
  const lights=parts(scene,materials,'鹿鸣苑 · 桥头与双栓夜景亮窗');
  const {metal}=kit;
  const enamel=kit.material('entry_granite_dorm',{roughness:.78});
  const cool=lights.material('luming_fluorescent',{emissive:0x92d5dd,emissiveIntensity:.88});
  const shade=lights.material('luming_frosted',{emissive:0x81aeb5,emissiveIntensity:.46});
  const green=lights.material('luming_indicator',{emissive:0x32c675,emissiveIntensity:1.2});
  const dark=0x222b34,ivory=0xded9cf;
  // Bottom to top. The numbers in each column refer to storeys, not
  // equally spaced random lights. Exclude the panes already lit in the GLB.
  const patterns=[
    ['258','23578','23578','468','','2345678','','','35678','3468','278','2568'],
    ['248','3578','23468','2357','','23457','','','23457','235','458','367'],
    ['2368','34578','23468','34','','3578','','','23467','2357','257','2478']
  ];
  blocks.forEach(([x,z,a,west,wing,tower,start,delta,gap,lit,east],k)=>{
    const block=placements[['R07','R08'][k]];
    const f=kit.frame(x,z,a,0,block),l=lights.frame(x,z,a,0,block);
    const trim=0xafa99f;
    // Thin returns at the transition from the two-storey ashlar base.
    for(const h of [3.03,5.98]){
      f.box(ivory,west,wing+3.34,h,.25,6.91,.159,enamel);
      f.box(trim,west-.03,wing+3.34,h-.124,.24,6.91,.056);
      f.box(ivory,west+6.9,wing-.09,h,13.94,.255,.159,enamel);
      f.box(ivory,0,tower-.099,h,gap*4.7,.251,.159,enamel);
    }
    const end=wing+10.8;
    for(let j=1;j<8;j++)f.box(trim,west-.075,(end+wing)*.5,j*.74,.027,end-wing,.02);
    for(let j=1;j<9;j++)f.box(trim,west-.076,wing+j*1.22,3,.03,.023,5.93);
    for(let i=0;i<8;i++){
      const base=.118+i*2.96,h=1.92+i*2.96;
      const u=start;
      // Complete the existing shallow balcony. The original slab and front
      // guard remain in place. Two short side rails close the open returns.
      const deck=base+.868;
      for(const side of [-1,1]){
        for(const y of [.04,.79])f.box(dark,u+side*.916,wing-.6,deck+y,.046,1.007,.049,metal);
        for(let n=0;n<5;n++)f.box(dark,u+side*.916,wing-.16-.205*n,deck+.42,.028,.023,.755,metal);
      }
      for(let n=-5;n<=5;n++)f.box(dark,u+.167*n,wing-1.103,deck+.4,.021,.038,.756,metal);
      f.box(dark,u,wing-1.108,deck+.786,1.856,.052,.048,metal);
      f.box(ivory,u,wing-.65,deck-.072,2.087,1.35,.192,enamel);
      // Window light is applied only to the inside of the frames. Leave
      // the sill, grille, and the original unlit daytime material visible.
      for(let col=0;col<12;col++){
        const dx=col<4?start+col*delta:col>=8?-start-(11-col)*delta:(col-5.5)*gap;
        const v=col<4?wing:col>=8?east:tower;
        const bright=patterns[k][col].includes(String(i+1));
        // Original pane depth .126–.134 m, frame centre .136–.141 m.
        // Keep the light between glass and frame even from oblique angles.
        if(bright&&!lit.includes(col+':'+i)){
          for(const side of [-1,1]){
            const mat=col>7||i===2&&col===0||i===5&&col===2?shade:cool;
            l.box(0xa2c6ca,dx+side*.348,v-.141,h+.201,.625,.009,1.11,mat);
            l.box(0x8ca1ac,dx+side*.348,v-.141,h-.586,.625,.009,.33,shade);
          }
        }
        if(col===1||col===2){
          if('23578'.includes(String(i+1)))l.box(0xa5c8cb,dx+1.08,v-.141,h+.38,.44,.008,.498,shade);
        }
        if(col===4||col===6){
          if('23456'.includes(String(i+1)))l.box(0x584d41,dx+1.08,v-.143,h+.35,.125,.008,.187,green);
        }
      }
    }
    // The central glazed stair has a dark frame and illuminated landings.
    const stair=-gap*.5;
    f.box(0x333e48,stair,tower-.094,13.64,1.98,.094,26.15);
    for(let i=0;i<9;i++){
      const y=1.92+2.96*i;
      for(let j=-1;j<=1;j++){
        const u=stair+.559*j;
        f.box(0x3a505d,u,tower-.157,y,.527,.044,2.22);
        if('134568'.includes(String(i+1)))l.box(0x8dafb6,u,tower-.187,y,.509,.015,2.19,j===0?cool:shade);
        f.box(dark,u,tower-.203,y+.47,.543,.036,.043,metal);
      }
    }
    for(const side of [-1,1])f.box(ivory,stair+1.042*side,tower-.185,13.69,.123,.28,26.26,enamel);
  });
  kit.finish();
  lights.finish();
  for(const m of lights.root.children)m.castShadow=false;
  // Warm reflected street light across the apron and standpipes. No new
  // post or visible source. The group is disabled together with the panes.
  const spill=new THREE.PointLight(0xffddaa,71,15);
  spill.position.set(198.1,5.4,150.4);
  lights.root.add(spill);
  lights.root.visible=false;
  return lights.root;
}
