import {placements} from './survey-east-grid.mjs';
import * as THREE from 'three';

// Local origin at the south entrance. u runs out from the building, v south.
// The HD mesh has a translated parent. The overview stores world positions.
const X=190.1505,Z=-74.626,A=.2729;
const aligned=new WeakSet();
export function alignMinxuePorch(root){
  if(!root)return;
  const c=Math.cos(A),s=Math.sin(A),p=new THREE.Vector3(),inv=new THREE.Matrix4();
  root.updateWorldMatrix(true,true);
  root.traverse(mesh=>{
    if(!mesh.isMesh||mesh.isInstancedMesh||aligned.has(mesh.geometry))return;
    const mat=mesh.material?.name;
    if(!['lab_roof_tiles','lab_tile','facade','survey_rock'].includes(mat))return;
    let group=mesh;
    while(group&&group.userData.campusId!=='T04')group=group.parent;
    if(!group)return;
    // The replacement bank is fixed to the water, not the teaching block.
    if(mat==='survey_rock'){mesh.visible=false;return;}
    const geo=mesh.geometry,attr=geo.attributes.position;
    inv.copy(mesh.matrixWorld).invert();
    let edited=false;
    for(let i=0;i<attr.count;i++){
      p.fromBufferAttribute(attr,i).applyMatrix4(mesh.matrixWorld);
      const x=p.x-X,z=p.z-Z,u=c*x+s*z,v=c*z-s*x;
      // Lift just the two low hipped roofs, including the outer north hip.
      // The four eave / ridge levels exclude the adjoining gallery slabs.
      if(mat!=='lab_tile' && u>-16 && u<-2.8 && v>-34.7 && v<7.8 &&
         (Math.abs(p.y-7.05)<.012||Math.abs(p.y-7.12)<.012||
          Math.abs(p.y-8.55)<.012||Math.abs(p.y-8.70)<.012)){
        p.y+=3.5;
      }else if(mat!=='lab_roof_tiles'&&Math.abs(u)<.37&&
               (Math.abs(p.y-.03)<.012||Math.abs(p.y-3.21)<.012)){
        // Keep the old square pier inside the new circular stone casing.
        const axis=[4.803,-4.803,-19.484,-29.09].find(y=>Math.abs(v-y)<.41);
        if(axis===undefined)continue;
        p.x-=.6*(c*u-s*(v-axis));
        p.z-=.6*(s*u+c*(v-axis));
      }else continue;
      p.applyMatrix4(inv);
      attr.setXYZ(i,p.x,p.y,p.z);
      edited=true;
    }
    if(edited){
      attr.needsUpdate=true;
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
    }
    aligned.add(geo);
  });
}

export function addMinxuePorch(kit){
  const {metal,solid,lamp}=kit;
  const {box,shape,face,tube}=kit.frame(X,Z,A,0,placements.T04);
  const ashlar=kit.material('hy_granite_minxue',{roughness:.77});
  const tile=kit.material('minxue_mosaic',{roughness:.85});
  const glass=kit.material('lab_glass_porch',{roughness:.16});
  const entrance=kit.material('hy_glass_porch',{roughness:.21,opacity:.52,depthWrite:false,transparent:true});
  const cylinder=new THREE.CylinderGeometry(1,1,1,28);
  const ivory=0xe5dfd6,stone=0xcfc4ba,lip=0xded6ca,seam=0x918981,
        ink=0x2c3034,shade=0x222a30,silver=0xa9aaab;
  const tones=[0x8796a4,0x8b9caa,0x83929f,0x748491,0x94a4af];

  // The window panes sit behind the plaster reveals. A pair of narrow leaves
  // shares the transom, and the ground floor has its own external iron grille.
  function windowBay(u,v,y,w,h,k,bars=false){
    box(shade,u-.038,v,y,.092,w+.079,h+.09,metal);
    const a=u+.026;
    for(const side of [-1,1]){
      const col=tones[(k+(side===1?1:0))%tones.length];
      box(bars?0x344549:col,a,v+side*w*.25,y,.028,w/2-.037,h-.054,glass);
    }
    for(const sign of [-1,1]){
      box(ink,a+.023,v+sign*(w/2+.011),y,.064,.046,h+.073,metal);
      box(ink,a+.017,v,y+sign*h*.484,.054,w,.048,metal);
    }
    box(ink,a+.034,v,y,.052,.044,h,metal);
    for(const h0 of [.178,-.227])box(ink,a+.033,v,y+h*h0,.048,w,.04,metal);
    box(0xc4bcb3,a+.03,v,y-h*.5-.066,.206,w+.14,.086,ashlar);
    if(!bars)return;
    const iron=0x4c4e4b;
    for(let i=-5;i<=5;i++)box(iron,a+.113,v+i*w/11,y,.032,.021,h+.024,metal);
    for(let j=-2;j<=2;j++)box(iron,a+.125,v,y+j*h*.244,.024,w+.082,.024,metal);
  }

  // A continuous facing follows the tower and wraps back onto the sidewall.
  // It covers the dark end panels shared with the original classroom wings.
  function tower(u,v){
    box(ivory,u-.223,v,12.26,.465,8.117,17.74,tile);
    for(const sign of [-1,1]){
      box(ivory,u-1.195,v+sign*3.99,12.26,2.4,.156,17.74,tile);
      for(let j=1;j<=4;j++)windowBay(u+.035,v+2.703*sign,2+j*3.76,1.315,2.306,j);
    }
    // Five stone courses below the stringcourse, distinct from the tiny
    // white ceramic tiles higher up.
    box(seam,u-.046,v,1.797,.25,8.237,3.526);
    for(let i=0;i<7;i++)for(let j=0;j<5;j++){
      box((i+3*j)%4===1?0xcac0b7:stone,u+.097,v+1.177*(i-3),.418+j*.676,
        .055,1.163,.662,ashlar);
    }
    for(const sign of [-1,1])windowBay(u+.169,v+sign*2.703,2.013,1.348,2.135,2,true);
    for(const [y,h,d,col] of [[.235,.36,.41,0xb6aca3],[.544,.113,.49,lip],
      [3.237,.092,.488,0xa69b91],[3.48,.409,.51,stone],[3.736,.113,.684,lip],
      [3.836,.092,.55,stone],[21.008,.152,.354,lip]]){
      box(col,u-.034,v,y,d,8.36,h,ashlar);
    }
  }
  tower(-2.94,12.17);
  tower(-1.27,-11.49);
  tower(-1.29,-42.4);
  // Narrow exposed ends of the upper teaching wings beside the towers.
  // The original backing material reads as an uninterrupted dark stripe.
  for(const [u,v,w] of [[-4.68,16.84,1.88],[-4.68,7.48,1.54],[-1.37,-36.46,4.35],[-1.37,-47.72,3.01]]){
    box(ivory,u,v,9.372,.28,w,18.766,tile);
    box(stone,u+.11,v,1.74,.158,w,3.45,ashlar);
    box(lip,u+.129,v,3.59,.28,w,.22,ashlar);
  }

  // The 4.1 s view places the modern name beyond the north portico.
  const sign=kit.texture('entry_sign_gold',512,1536,ctx=>{
    const gold=ctx.createLinearGradient(165,0,443,42);
    gold.addColorStop(0,'#b08032');gold.addColorStop(.42,'#ffe9a5');
    gold.addColorStop(.71,'#e9b95c');gold.addColorStop(1,'#c48a34');
    for(const [dx,dy,colour] of [[6,8,'#6b4924'],[2,4,'#956426'],[0,0,gold]]){
      ctx.fillStyle=colour;
      ctx.font='bold 290px "KaiTi","STKaiti","Microsoft YaHei",serif';
      for(const [i,char] of [...'敏学园④'].entries())ctx.fillText(char,325+dx,209+i*371+dy,296);
      ctx.save();
      ctx.translate(75+dx,768+dy);ctx.rotate(Math.PI/2);
      ctx.font='bold italic 104px "Times New Roman",serif';
      ctx.fillText('MINXUE BUILDING',0,0,1368);
      ctx.restore();
    }
  },{alphaTest:.31,roughness:.39,metalness:.25,emissive:0x392708});
  face(sign,-1.197,-42.4,13.85,2.49,7.47,-Math.PI/2);

  function column(u,v){
    const ring=(col,y,h,r)=>shape(cylinder,col,u,v,y,r,r,h,ashlar);
    ring(stone,1.951,2.657,.377);
    for(const [y,h,r,col] of [[.74,.204,.446,0xb8aba0],[.874,.068,.473,lip],
      [.954,.097,.419,0xb7aaa0],[2.905,.079,.424,0xb1a59c],[2.977,.059,.442,lip],
      [3.087,.169,.407,stone],[3.209,.085,.47,lip]])ring(col,y,h,r);
    for(const h of [1.443,1.936,2.429])ring(0xac9f95,h,.017,.381);
    box(lip,u,v,3.257,.98,1.01,.104,ashlar);
  }

  function upperWing(v,north){
    const width=north?18.59:13.86;
    box(ivory,-8.872,v,7.089,10.275,width,6.848,tile);
    // Both banks of six lights face east. The outer bays stand in front
    // of the stair towers, with a shallow return and a narrow side light.
    for(let j=0;j<2;j++){
      const y=5.609+3.255*j;
      for(let i=0;i<6;i++)windowBay(-3.7,v+(i-2.5)*1.824,y,1.298,2.175,i+j);
      for(const side of [-1,1]){
        const q=v+side*(width/2+.045);
        box(ink,-5.107,q,y,1.31,.125,2.205,metal);
        box(0x768896,-5.107,q+side*.084,y,1.211,.043,2.121,glass);
        box(ink,-5.107,q+side*.113,y+.357,1.22,.067,.05,metal);
      }
    }
    for(const side of [-1,1]){
      const q=v+side*5.976;
      box(ivory,-3.65,q,7.158,.468,.91,6.64,tile);
      tube(lip,[-3.353,q+side*.317,3.75],[-3.353,q+side*.317,10.331],.052,solid);
      for(let j=0;j<4;j++)box(0xddd4c9,-3.386,q+side*.317,4.26+j*1.933,.156,.13,.047,ashlar);
    }
    box(0xb7afa6,-8.59,v,10.333,11.85,width+1.04,.102,ashlar);
    box(ivory,-8.59,v,10.474,11.914,width+1.16,.239,tile);
    box(lip,-2.641,v,10.585,.152,width+1.196,.107,ashlar);
    // Short pierced parapet just behind the blue roof ridge.
    const length=width-1.92,n=Math.ceil(length/.62);
    for(const h of [12.222,12.743])box(stone,-9.54,v,h,.222,length+.17,.121,ashlar);
    for(let j=0;j<=n;j++)box(ivory,-9.54,v+length*(j/n-.5),12.484,.151,.109,.49,tile);
  }

  function passage(v){
    // The outside stairs are part of the base mesh. Carry the stone floor
    // through the open centre and step down into the inner court.
    box(0xb7ada3,-7.258,v,.398,14.236,10.893,.55,ashlar);
    for(let i=0;i<=13;i++)box(seam,-.477-i*1.039,v,.676,.012,10.87,.008);
    for(let i=-5;i<=5;i++)box(seam,-7.26,v+i*.947,.677,14.217,.012,.008);
    for(let i=0;i<5;i++){
      const top=.674-.108*(i+1);
      box(0xbfb5ab,-14.54-.324*i,v,top/2,.33,10.89,top,ashlar);
      box(0x988d83,1.366-i*.37,v,.114+.135*i,.046,8.964,.04,ashlar);
    }
    box(0xcac0b6,-8.879,v,3.549,11.00,11.762,.37,ashlar);
    for(let i=0;i<5;i++){
      const u=-1.824-i*2.58;
      for(const sign of [-1,1]){
        const q=v+2.89*sign;
        box(0x625d57,u,q,3.229,.924,.261,.074,metal);
        box(0xfff5df,u,q,3.184,.831,.172,.027,lamp);
      }
    }
    for(const sign of [-1,1]){
      const q=v+sign*5.70;
      box(0xb1a89d,-8.925,q,1.99,11.024,.661,3.432,ashlar);
      box(0x8d8177,-8.925,q-sign*.33,.827,11.057,.098,.301,ashlar);
      for(const u of [-13.63,-8.877,-4.20]){
        box(stone,u,q-sign*.31,1.992,.657,.427,2.776,ashlar);
        box(lip,u,q-sign*.33,3.201,.797,.569,.211,ashlar);
      }
    }
    // Glazed sidelights with the open entry framed by dark metal.
    const u=-3.514;
    for(const y of [.711,2.877,3.309])box(ink,u,v,y,.115,9.51,.074,metal);
    for(let i=-5;i<=5;i++){
      const q=v+i*.944,side=Math.abs(i)>=2;
      box(ink,u,q,side?2.014:3.105,.105,.052,side?2.641:.427,metal);
      if(i===5)continue;
      box(0x526872,u,q+.472,3.095,.018,.897,.374,entrance);
      if(i>=-2&&i<2)continue;
      box(0x587174,u,q+.472,1.793,.018,.897,2.103,entrance);
      box(ink,u,q+.472,1.538,.089,.918,.049,metal);
    }
    for(const s of [-1,1]){
      const q=v+s*1.9;
      box(ink,u-.498,q,1.795,1.035,.079,2.141,metal);
      box(0x53626a,u-.488,q-s*.054,1.797,.938,.023,2.048,glass);
      tube(silver,[u-.843,q-s*.093,1.48],[u-.843,q-s*.093,2.027],.018);
    }
  }

  function porch(v){
    const north=v<0;
    upperWing(v+.17,north);
    passage(v);
    for(const s of [-1,1]){
      const q=v+s*4.106;
      column(0,v+s*4.804);
      column(0,v+s*3.415);
      box(0xb7aaa0,-.074,q,.402,1.165,2.39,.659,ashlar);
      box(lip,-.074,q,.707,1.254,2.477,.116,ashlar);
      // Granite cheeks and the handrail at the open ends of the flight.
      const y=v+s*4.624;
      for(let j=0;j<5;j++){
        const height=.301+.123*j;
        box(stone,1.247-.334*j,y,height/2,.339,.236,height,ashlar);
      }
      for(const offset of [0,1])tube(silver,[1.367,y,.447+offset*.328],[.483,y,.931+offset*.328],.021);
      for(const t of [0,1])tube(silver,[1.367-.884*t,y,.25+.402*t],[1.367-.884*t,y,.775+.484*t],.024);
    }
    // Recessed centre between two projecting cornices over the paired shafts.
    for(const s of [-1,0,1]){
      const q=v+s*4.293,width=s===0?5.404:3.295,end=s===0?.975:1.294;
      const mid=(end-5.54)*.5,depth=5.54+end;
      for(const [y,h,extra,col] of [[3.283,.087,.043,0x998d81],[3.384,.107,.093,lip],
        [3.697,.543,0,stone],[3.983,.069,.064,0x9d9085],[4.046,.087,.14,lip],
        [4.145,.124,.206,stone],[4.237,.073,.279,lip]]){
        box(col,mid,q,y,depth+extra,width+extra,h,ashlar);
      }
      const n=s===0?6:4;
      for(let j=1;j<n;j++)box(0xa89c90,end+.009,q+width*(j/n-.5),3.691,.022,.014,.517);
    }
  }
  porch(0);
  porch(-24.286);
}
