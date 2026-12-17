import * as THREE from 'three';
import { parts } from './survey-parts.mjs';

// East elevation of 鹤鸣苑①. The frame's origin is the centre of the
// original eastern gables. Positive u points north, v points to the road.
export function addHemingFacade(scene,materials){
  const day=parts(scene,materials,'鹤鸣苑① · 东山墙、楼冠与回廊');
  const night=parts(scene,materials,'鹤鸣苑① · 楼梯间、廊灯与檐下光');
  const origin=[-196.946,29.005,-1.387722];
  const f=day.frame(...origin), n=night.frame(...origin);
  const ivory=0xe4ded3, ash=0xc4bcb1, seam=0x938a83, iron=0x242327;
  const glass=day.material('heming_stair_glass',{metalness:.29,roughness:.19});
  const clear=day.material('heming_casement',{roughness:.22,metalness:.26,
    transparent:true,opacity:.2,depthWrite:false});
  const {metal}=day;

  // Small, shared light maps on the actual glazing, soffits and back walls.
  // No point lights per storey. The railings and window bars stay in front.
  function lightMap(name,draw,additive=false){
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=256;
    const ctx=canvas.getContext('2d');
    draw(ctx);
    const map=new THREE.CanvasTexture(canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({
      name:'heming_'+name,map,toneMapped:false,transparent:additive,
      depthWrite:!additive,blending:additive?THREE.AdditiveBlending:THREE.NormalBlending
    });
  }
  function grad(ctx,stops,x=128,y=0,r=200){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    for(const [a,c] of stops)g.addColorStop(a,c);
    ctx.fillStyle=g;
    ctx.fillRect(0,0,256,256);
  }
  const stair=lightMap('landing',ctx=>{
    grad(ctx,[[0,'#fffffa'],[.31,'#f4f1dc'],[.66,'#d1cbb6'],[1,'#827f77']],164,111,188);
    ctx.fillStyle='rgba(52,48,41,.28)';
    ctx.fillRect(0,0,256,45);
    ctx.fillRect(0,0,55,256);
    ctx.fillStyle='rgba(68,60,51,.45)';
    for(let k=0;k<256;k+=7)ctx.fillRect(0,k,54,2);
    ctx.fillStyle='#fffef9';
    ctx.fillRect(145,87,44,10);
  });
  const frosted=lightMap('frosted',ctx=>{
    grad(ctx,[[0,'#efefdc'],[.6,'#d4d3c1'],[1,'#8d8986']],156,158,194);
    ctx.fillStyle='rgba(41,42,36,.24)';
    ctx.fillRect(0,0,256,54);
    ctx.fillRect(0,0,37,256);
  });
  const warm=lightMap('gallery_wall',ctx=>{
    grad(ctx,[[0,'#fff3d6'],[.38,'#ded1bb'],[.78,'#a29789'],[1,'#6c655c']],128,17,249);
    // The recessed door and transom behind the exterior guard.
    for(const k of [24,165]){
      ctx.fillStyle='#534f4b';ctx.fillRect(k,58,66,198);
      ctx.fillStyle='#a29b91';ctx.fillRect(k+3,61,60,23);
      ctx.fillStyle='#c3b49e';ctx.fillRect(k+3,88,60,168);
      ctx.fillStyle='#6a635b';ctx.fillRect(k+5,162,8,3);
    }
  });
  const soffit=lightMap('soffit',ctx=>{
    grad(ctx,[[0,'#fff8df'],[.22,'#e9d4b4'],[.62,'#938478'],[1,'#584e46']],128,130,158);
    ctx.fillStyle='rgba(31,27,23,.43)';
    for(let k=0;k<256;k+=8)ctx.fillRect(k,0,2,256);
  });
  const beam=lightMap('haze',ctx=>{
    grad(ctx,[[0,'#fffef8'],[.085,'#fffced'],[.155,'#fff4ccbb'],[.32,'#ffe7b954'],[.65,'#ffd69313'],[1,'#ffc89000']],128,128,128);
  },true);
  const flush=new THREE.MeshBasicMaterial({color:0xfff6df,toneMapped:false});
  const rose=lightMap('east_wash',ctx=>{
    grad(ctx,[[0,'#812e27a0'],[.65,'#621f1c6b'],[1,'#51312c1c']],94,15,242);
  },true);
  const reflected=lightMap('court_wash',ctx=>{
    grad(ctx,[[0,'#dbc098cc'],[.75,'#ba997980'],[1,'#93786636']],31,102,256);
  },true);

  for(const s of [-1,1]){
    const centre=s*17.166;
    const inner=s*10.729;
    // The original raised gold lettering is 52 mm clear of the masonry.
    // Keep the red street spill and the ground-floor stone below that.
    n.face(rose,centre,.322,15,12.87,29.94);
    f.box(ash,centre,.324,3.085,12.87,.018,6.13);
    for(let j=1;j<10;j++)f.box(seam,centre,.336,.613*j,12.87,.009,.017);
    for(let j=-4;j<=4;j++)f.box(seam,centre+j*1.29,.336,3.08,.014,.009,6.1);

    // A narrow window at the inner return, a small dark louvre, then
    // five vertical lights with a transom. The top landing is unlit.
    for(let level=0;level<10;level++){
      const h=level*3+1.57;
      const atDoor=level===0;
      const x=s*16.906;
      const w=atDoor?2.92:2.69;
      const t=atDoor?2.73:1.53;
      const y=atDoor?1.575:h;
      // Step the full-height doorway beyond the former 0.517 m sill.
      const offset=atDoor?.114:0;
      f.box(iron,x,.451+offset,y,w+.125,.052,t+.103,metal);
      f.box(level===9?0x26313c:0x4d6069,x,.486+offset,y,w,.022,t,glass);
      if(level<9)n.face(level===8?frosted:stair,x,.505+offset,y,w,t);
      for(let j=1;j<5;j++){
        const u=x+w*(j/5-.5);
        f.box(iron,u,.526+offset,y,.065,.078,t,metal);
      }
      f.box(iron,x,.527+offset,y+t/2-(atDoor?.51:.347),w,.079,.063,metal);
      // Open leaves visible in the close oblique view of the north gable.
      // Keep the hinge below the transom and the lit interior behind it.
      if(s>0)for(const edge of [-1,1]){
        if(!(edge<0?[3,5,7]:[2,3,4,5,6,7]).includes(level))continue;
        const turn=-edge*(level===5?.93:.69);
        const half=.246,dx=Math.cos(turn)*half,dz=Math.sin(turn)*half;
        const mid=x+edge*w*.5-edge*dx,v=.551-edge*dz;
        f.box(0xabc1c7,mid,v,h-.176,.477,.019,1.095,clear,turn);
        for(const j of [-1,1]){
          f.box(iron,mid+j*dx,v+j*dz,h-.176,.042,.046,1.15,metal,turn);
          f.box(iron,mid,v,h-.176+j*.555,.499,.045,.04,metal,turn);
        }
      }
      if(atDoor){
        f.box(ash,x,.601,.143,3.38,.95,.154);
        f.box(ash,x,.502,3.089,3.24,.48,.13);
        for(const side of [-1,1])f.box(iron,x+side*1.204,.53+offset,1.452,.544,.078,.065,metal);
      }
      const narrow=12.606*s;
      if(level<(s>0?8:9))n.face(frosted,narrow,.415,h,1.143,1.726);
      f.box(iron,narrow,.434,h+.539,1.15,.064,.054,metal);
      if(atDoor)for(let j=-3;j<=3;j++)f.box(iron,narrow+j*.142,.47,h,.019,.04,1.76,metal);
      f.box(iron,14.856*s,.388,h+.68,.817,.039,.37);
      for(let j=-2;j<=2;j++)f.box(0x514a46,14.856*s,.414,h+.68+j*.061,.75,.016,.023,metal);
    }
    // Three slim stair windows in each return, set into the 6 m solid
    // section before the open galleries. Side planes face the courtyard.
    const a=s*Math.PI/2;
    n.face(reflected,inner-s*.012,-2.874,15,6.21,29.89,a);
    for(let level=0;level<10;level++){
      const h=level*3+1.573;
      for(let j=0;j<3;j++){
        const v=-.931-j*1.879;
        if(level>1&&level<9)f.box(ash,inner-s*.028,v,h-1.146,.09,1.02,.696);
        f.box(iron,inner-s*.051,v,h,.101,1.098,1.57,metal);
        f.box(0x4f6167,inner-s*.114,v,h,.043,.951,1.455,glass);
        if(level<9)n.face(frosted,inner-s*.147,v,h,.936,1.44,a);
        f.box(iron,inner-s*.165,v,h,.053,.052,1.49,metal);
        f.box(iron,inner-s*.165,v,h+.452,.053,1,.055,metal);
      }
    }
    for(const h of [6.3,24.41,30.12]){
      f.box(ivory,inner-s*.144,-3.06,h,.474,6.72,.226);
      f.box(seam,inner-s*.165,-3.06,h-.161,.491,6.71,.062);
    }
    // The crown has four shadowed openings beneath a thin projecting slab.
    const c=s*17.166;
    f.box(0x363a3e,c,-.47,33.48,8.11,.225,1.86);
    for(let j=-2;j<=2;j++){
      f.box(ivory,c+2.04*j,.157,33.492,.35,.565,1.879);
      f.box(ash,c+2.04*j,.222,34.243,.448,.652,.17);
    }
    f.box(ivory,c,-3.1,34.814,11.874,10.175,.214);
    f.box(ash,c,-3.1,34.933,11.908,10.229,.088);
    f.box(ivory,c,-3.1,32.313,9.435,7.828,.155);
    f.box(ash,c,-3.1,32.183,9.301,7.651,.129);
    n.face(rose,c,.175,31.225,8.56,1.911);
    n.face(rose,c,-3.1,34.692,11.852,10.139,0,Math.PI/2);
  }

  // The original 3.96 m bays, 3 m floor spacing and window positions
  // determine the light centres. Unlit galleries keep their existing rooms.
  for(let level=0;level<10;level++){
    const base=level*3;
    const high=base+2.829;
    for(const s of [-1,1]){
      const side=s*Math.PI/2;
      const on=level===9||level===8||level===6;
      for(let j=0;j<12;j++){
        const v=-7.98-3.96*j;
        // The last bay meets the back gallery at v=-52.57.
        const span=j===11?3.02:3.95;
        const vc=j===11?v+.47:v;
        f.box(iron,s*10.711,vc,base+1.123,.052,span,.05,metal);
        for(const k of [-1,0,1])f.box(iron,s*10.712,vc+k*.254*span,base+.992,.028,.037,.299,metal);
        f.box(ash,s*11.277,vc,high+.079,.271,.268,.043);
        if(!on)continue;
        n.face(warm,s*11.932,vc,base+1.556,span-.18,2.72,side);
        n.face(soffit,s*11.318,vc,base+2.959,span,1.229,side,Math.PI/2);
        n.box(0xffffff,s*11.265,vc,high,.217,.214,.074,flush);
        n.face(beam,s*11.179,vc,high,1.66,1.66,side);
        n.face(beam,s*11.246,vc+.104,high,1.51,1.51);
      }
    }
    f.box(ivory,0,-51.738,base+.135,21.42,1.688,.238);
    f.box(ash,0,-51.036,base+.532,21.42,.219,.607);
    f.box(iron,0,-50.932,base+1.149,21.42,.057,.058,metal);
    for(let j=0;j<=54;j++)f.box(iron,(j-27)*.39,-50.931,base+.972,.023,.035,.342,metal);
    for(let j=-3;j<=3;j++){
      const u=j*3.04;
      f.box(ash,u,-51.472,high+.079,.27,.27,.044);
      if(level<7)continue;
      n.face(warm,u,-52.303,base+1.54,3.038,2.737);
      n.face(soffit,u,-51.607,base+2.961,3.038,1.39,0,Math.PI/2);
      n.box(0xffffff,u,-51.472,high,.214,.216,.079,flush);
      n.face(beam,u,-51.34,high,1.976,1.976);
    }
  }
  f.box(ivory,0,-51.743,30.08,21.44,1.693,.21);
  day.finish();
  night.finish();
  for(const mesh of night.root.children){
    mesh.castShadow=false;
    mesh.receiveShadow=false;
  }
  night.root.visible=false;
  return night.root;
}
