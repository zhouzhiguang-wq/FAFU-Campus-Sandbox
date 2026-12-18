import * as THREE from 'three';

// The original east landing in track-annex.py extends nearly to the downpipe.
// Keep the three matching nosings attached when shortening that end only.
export function alignZijinAnnex(root){
  const c=.98675283,s=.16223083;
  root.traverse(mesh=>{
    if(!mesh.isMesh || mesh.isInstancedMesh) return;
    const name=mesh.material?.name;
    const steps=name==='annex_edge'||name==='qs_stone';
    if(!steps && name!=='annex_sign' && name!=='annex_white')return;
    let parent=mesh;
    while(parent && parent.userData.campusId!=='P09')parent=parent.parent;
    if(!parent)return;
    const g=mesh.geometry,p=g.attributes.position;
    let changed=false;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i)-36.652795,z=p.getZ(i)-97.425327,y=p.getY(i);
      const u=x*c+z*s,v=z*c-x*s;
      if(u<10.48)continue;
      if(steps && y<.46 && Math.abs(v+7.135)<.025){
        p.setX(i,p.getX(i)-.85*s);
        p.setZ(i,p.getZ(i)+.85*c);
        changed=true;
      }else if(!steps && Math.abs(v+3.64)<.16 && Math.abs(y-2.14)<.07){
        // The east door has a plain reveal. Recess its old blue plate into the wall.
        p.setX(i,p.getX(i)-.15*c);
        p.setZ(i,p.getZ(i)-.15*s);
        changed=true;
      }
    }
    if(changed){
      p.needsUpdate=true;
      g.computeBoundingSphere();
      g.computeBoundingBox();
    }
  });
}

export function addZijinAnnex(kit,frame,width,depth){
  const {box,tube,shape}=frame,{metal}=kit;
  const a=width/2,b=depth/2;
  // Trowelled east strip and darker wet pavement around the north stairs.
  const wet=kit.material('annex_wet_concrete',{roughness:.39});
  box(0xc9b595,a+.34,0,.019,.68,depth,.076);
  box(0x575453,.34,-b-.97,.015,width+.68,1.94,.07,wet);
  box(0x403c39,.34,-b-1.92,.05,width+.68,.045,.012,wet);
  for(let i=1;i<9;i++){
    box(0x3e3b39,-a+i*width/9,-b-.97,.051,.009,1.91,.004);
  }
  for(let i=1;i<7;i++){
    box(0x96866f,a+.34,-b+i*depth/7,.057,.67,.009,.005);
  }
  // Darkened risers below the pale stone nosings. Leave the top landing dry.
  for(let i=0;i<3;i++){
    const run=1.55-.326*i,h=.15*i+.058;
    const stain=[0x48413a,0x65574b,0x958779][i];
    box(stain,a+run+.002,-4.295,h,.008,3.96,.113,wet);
    box(stain,-5.09,-b-run-.002,h,10.81,.008,.113,wet);
  }
  // The dark square cover is at the outer corner of the pavement.
  box(0x575450,a+.85,-b-2.17,.035,.72,.69,.106);
  box(0x333536,a+.85,-b-2.17,.09,.63,.61,.025,metal);
  for(let i=-3;i<=3;i++)box(0x202123,a+.85+i*.069,-b-2.17,.103,.024,.45,.005,metal);
  // Small bracket and single dark fitting between the corner and the air intake.
  box(0x868580,8.53,-b-.04,2.43,.115,.082,.17,metal);
  tube(0x747474,[8.53,-b-.07,2.4],[8.53,-b-.22,2.5],.024);
  tube(0x4e4944,[8.53,-b-.18,2.53],[8.53,-b-.31,2.49],.074);
  tube(0xbdb9a9,[8.53,-b-.31,2.49],[8.53,-b-.314,2.489],.059);
  // Condensate drain from the low unit by the landing, turning onto the apron.
  tube(0xe6dfcd,[.92,-b-.29,.27],[.92,-b-.29,.083],.025);
  tube(0xe6dfcd,[.92,-b-.29,.083],[.92,-b-1.94,.079],.022);

  // Weathered steel drums between the east steps and the corner downpipe.
  const drum=new THREE.CylinderGeometry(1,1,1,24);
  const paint=kit.texture('annex_oxidised_metal',256,128,ctx=>{
    ctx.fillStyle='#d9d4cf';ctx.fillRect(0,0,256,128);
    let seed=941;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<1100;i++){
      ctx.fillStyle=i%3?'#87422144':'#39343255';
      ctx.fillRect(rand()*256,rand()*128,1+rand()*6,1+rand()*3);
    }
    ctx.fillStyle='#944821ba';
    for(let i=0;i<29;i++)ctx.fillRect(rand()*256,0,rand()*4,rand()**3*104+3);
  },{roughness:.78,metalness:.17});
  for(const [v,color,edge] of [[-7.24,0xb8b5ac,0x965337],[-6.61,0x735343,0x543628]]){
    shape(drum,color,a+.35,v,.48,.251,.251,.84,paint);
    for(const h of [.083,.34,.613,.897])shape(drum,edge,a+.35,v,h,.261,.261,.024,metal);
    shape(drum,edge,a+.35,v,.912,.235,.235,.01,metal);
  }
  // Conduit at the last east window and the short exposed water line below it.
  tube(0x484444,[a+.095,-1.91,.06],[a+.095,-1.91,3.3],.034);
  for(const y of [.29,1.66,3.25])box(0x615a50,a+.078,-1.91,y,.121,.093,.04,metal);
  box(0x978b79,a+.22,-.18,.157,.39,.68,.2);
  tube(0x333535,[a+.79,-.38,.48],[a+.79,.07,.48],.054);
  for(const v of [-.31,-.012])tube(0x31485b,[a+.79,v-.035,.48],[a+.79,v+.035,.48],.095);
  tube(0x456079,[a+.79,-.16,.48],[a+.79,-.16,.596],.065);
  tube(0x43546b,[a+.79,-.26,.6],[a+.79,-.06,.6],.022);
  for(const v of [.415,.97])box(0xc7bca2,a+.41,v,.167,.72,.525,.041,metal,0,0,-.31);
  box(0xb5a891,a+.404,-1.732,.142,.78,.965,.177);
  box(0xd7c5a5,a+.404,-1.732,.247,.8,.98,.043);
}
