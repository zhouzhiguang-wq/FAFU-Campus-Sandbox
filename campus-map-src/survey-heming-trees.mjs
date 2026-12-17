import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {makeFoliage} from './survey-trees.mjs';

const X=-196.946,Z=29.005,yaw=-1.387722,c=Math.cos(yaw),s=Math.sin(yaw);
const seen=new WeakSet();
function oldTree(x,z,r){
  const dx=x-X,dz=z-Z;
  return Math.abs(Math.abs(c*dx+s*dz)-11)<r && Math.abs(c*dz-s*dx-3)<r;
}

// The detailed GLB keeps both trees in their own named meshes. In the
// overview only the trunk records and six stakes baked into facade survive.
export function retireHemingTrees(root){
  const p=new THREE.Vector3();
  root.updateWorldMatrix(true,true);
  root.traverse(node=>{
    const {trees}=node.userData;
    if(trees?.length)for(let i=trees.length-2;i>=0;i-=2){
      if(oldTree(trees[i]*.1,trees[i+1]*.1,.56))trees.splice(i,2);
    }
    if(!node.isMesh||node.isInstancedMesh)return;
    const mat=node.material?.name||'';
    if(/^(leaf_|trunk$|photo_stake$)/.test(mat) &&
       /R01鹤鸣苑东门/.test(node.name+node.parent?.name)){
      node.visible=false;
      return;
    }
    const geo=node.geometry;
    if(mat!=='facade'||node.parent?.userData.campusId!=='R01'||seen.has(geo))return;
    seen.add(geo);
    const pos=geo.attributes.position,idx=geo.index?.array,drop=new Uint8Array(pos.count);
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld);
      if(p.y<2.05 && oldTree(p.x,p.z,.96))drop[i]=1;
    }
    if(!drop.includes(1))return;
    const keep=[];
    for(let i=0;i<(idx?.length??pos.count);i+=3){
      const a=idx?idx[i]:i,b=idx?idx[i+1]:i+1,d=idx?idx[i+2]:i+2;
      if(!(drop[a]&&drop[b]&&drop[d]))keep.push(a,b,d);
    }
    geo.setIndex(keep);
  });
}

function lampHalo(){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(128,128,0,128,128,128);
  for(const [r,a] of [[0,1],[.068,1],[.102,.91],[.145,.47],[.23,.21],[.42,.081],[.7,.026],[1,0]])
    g.addColorStop(r,'rgba(255,255,255,'+a+')');
  ctx.fillStyle=g;ctx.fillRect(0,0,256,256);
  ctx.translate(128,128);ctx.rotate(.83);
  for(const w of [112,84]){
    const band=ctx.createLinearGradient(-w,0,w,0);
    band.addColorStop(0,'#ffffff00');band.addColorStop(.5,'#ffffff82');band.addColorStop(1,'#ffffff00');
    ctx.fillStyle=band;
    ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(0,-3);ctx.lineTo(w,0);ctx.lineTo(0,3);ctx.fill();
    ctx.rotate(Math.PI/2);
  }
  const map=new THREE.CanvasTexture(canvas);
  return new THREE.SpriteMaterial({map,transparent:true,depthWrite:false,toneMapped:false,
    blending:THREE.AdditiveBlending});
}

// Local u points north. v runs out of the entrance toward the road.
export function addHemingTrees(scene,materials,heads){
  const p=parts(scene,materials,'鹤鸣苑① · 东门草坡、消火栓与弯臂灯');
  const f=p.frame(X,Z,yaw);
  const night=new THREE.Group();
  night.name='鹤鸣苑① · 东门灯晕';night.visible=false;
  p.root.add(night);
  const halo=lampHalo();
  function lantern(u,v,h,angle,base,diameter){
    const origin=f.at(u,v,base),a=p.frame(origin.x,origin.z,yaw+angle,base);
    const ivory=0xd9dbd9,trim=0x84888b;
    const top=h-base,neck=top-1.087;
    a.box(trim,0,0,.022,.32,.32,.044,p.metal);
    for(const x of [-.122,.122])for(const z of [-.122,.122])
      a.tube(0xb0b4af,[x,z,.042],[x,z,.074],.02);
    a.tube(ivory,[0,0,.04],[0,0,.47],.104);
    a.tube(ivory,[0,0,.46],[0,0,neck],.066);
    const arc=t=>[0,.945*(1-Math.cos(t)),neck+1.036*Math.sin(t)];
    for(let j=0;j<10;j++)a.tube(ivory,arc(j*.135),arc((j+1)*.135),.052);
    a.tube(ivory,arc(1.35),[0,1.26,top+.082],.049);
    a.box(0x656869,0,1.45,top+.074,.298,.706,.099,p.metal,0,-.10);
    a.box(0xe8eee9,0,1.46,top,.264,.626,.052,p.lamp,0,-.10);
    const flare=new THREE.Sprite(halo);
    flare.position.copy(a.at(0,1.46,top-.03));
    flare.scale.set(diameter,diameter,1);
    night.add(flare);
    heads.push(Object.assign(flare.position.clone(),{hemingLight:true}));
  }
  lantern(-7.48,18.57,7.4,0,.212,7.25);
  lantern(15.44,13.57,6.6,-.4808,.212,5.25);
  // A small sign faces the crossing in 09B4. Its text is illegible.
  const north=f.at(15.44,13.57,1.85),plate=p.frame(north.x,north.z,yaw+1.09,north.y);
  plate.box(0xe1d5b5,0,.082,0,.39,.023,.23,p.metal);
  plate.box(0x862d25,0,.097,0,.366,.01,.21);

  const base=f.at(-10.1,17.68,.195),hydrant=p.frame(base.x,base.z,yaw,base.y);
  const red=0xab2725,edge=0xcb4134;
  const pipe=(r,y,top,color)=>hydrant.tube(color,[0,0,y],[0,0,top],r);
  pipe(.103,0,.735,red);
  pipe(.133,.006,.048,0x593d37);
  pipe(.149,.678,.74,edge);pipe(.126,.736,.799,red);
  hydrant.oval(edge,0,0,.799,.131,.131,.074);
  pipe(.038,.862,.912,0x725046);
  for(const [x,z] of [[1,0],[-1,0],[0,1]]){
    const r=z ? .114 : .084;
    hydrant.tube(red,[0,0,.526],[.193*x,.193*z,.526],r);
    hydrant.tube(edge,[.192*x,.192*z,.526],[.234*x,.234*z,.526],r+.012);
    hydrant.tube(0x882c29,[.233*x,.233*z,.526],[.246*x,.246*z,.526],r-.015);
    hydrant.tube(0x9c4237,[.24*x,.24*z,.526],[.272*x,.272*z,.526],.035);
  }

  // The oblique view 40B5 shows three supported trees on the south lawn.
  // The trunk near the hydrant has a much taller, narrow, irregular crown.
  const crowns=[],clump=new THREE.IcosahedronGeometry(1,1);
  const greens=[0x47642e,0x516e31,0x375729,0x648034,0x365129];
  function tree(u,v,y,h,r,stem,stakes){
    const root=f.at(u,v,y);
    f.tube(0x574437,[u,v,y],[u,v,y+h*.46],stem,p.solid);
    f.tube(0x635344,[u,v,y+h*.45],[u+.09,v-.08,y+h*.887],stem*.57,p.solid);
    if(stakes){
      const t=Math.min(2.21,h*.345);
      for(let i=0;i<3;i++){
        const a=i*2*Math.PI/3+.21;
        f.tube(0x554633,[u+1.04*Math.cos(a),v+1.04*Math.sin(a),y],[u,v,t+y],.054,p.solid);
      }
      for(const k of [0,.085])f.tube(0x292a23,[u,v,t+y-.12+k],[u,v,t+y-.066+k],stem+.04);
    }
    if(!stakes){
      // At the north corner, the light shows through the bare upper forks.
      for(let i=0;i<9;i++){
        const a=i*2.4,t=.28+i*.058;
        const joint=[u+r*.48*Math.cos(a),v+r*.48*Math.sin(a),y+h*(t+.11)];
        f.tube(0x4d402f,[u,v,y+h*t],joint,.054,p.solid);
        for(const j of [-1,1]){
          const end=[joint[0]+r*.46*Math.cos(a+j*.78),joint[1]+r*.46*Math.sin(a+j*.78),
            Math.min(h,joint[2]+1.72+j*.32)];
          f.tube(0x554636,joint,end,.027,p.solid);
          for(let k=-1;k<=1;k++){
            const tip=[end[0]+k*.43,end[1]+.28*j,end[2]+.37-.08*k];
            f.tube(0x514433,end,tip,.014,p.solid);
            if((i+k)%2)f.shape(clump,greens[i%5],...tip,.21,.23,.27,p.solid,a);
          }
        }
      }
      return;
    }
    crowns.push({base:root,h,crownRadius:r,stemRadius:stem});
    if(h>10){
      f.tube(0xb2aa95,[u,v,y],[u,v,y+1.29],stem+.003,p.solid);
      for(let i=0;i<7;i++){
        const a=2.4*i;
        const tip=[u+r*.64*Math.cos(a),v+r*.64*Math.sin(a),y+3.55+i*.39];
        f.tube(0x544534,[u,v,y+2.41+i*.32],tip,.052,p.solid);
        for(let j=-1;j<=1;j++)f.shape(clump,greens[(i+j+1)%5],tip[0]+j*.43,
          tip[1]+.36*Math.sin(i+j),tip[2]+.51*j,.33,.37,.38,p.solid,a);
        crowns.push({base:f.at(tip[0],tip[1],tip[2]-1.44),h:2.58,crownRadius:1.03,stemRadius:.035});
      }
    }
    for(let i=0;i<29;i++){
      const a=i*2.4+u,t=(i+.5)/29;
      const w=r*(.18+.044*Math.sin(4.4*i)),d=r*(.49+.21*Math.cos(1.92*i))*Math.sin(Math.PI*t)**.49;
      const tip=[u+d*Math.cos(a),v+d*Math.sin(a),y+h*(.4+.55*t)];
      f.tube(0x66533f,[u,v,tip[2]-.103*h],tip,.022,p.solid);
      if(i%2===0)crowns.push({base:f.at(tip[0],tip[1],tip[2]-.51*r),h:r*.91,
        crownRadius:r*.43,stemRadius:.028});
      f.shape(clump,greens[i%5],...tip,
        w,w*.96,w*1.15,p.solid,a,.28*Math.sin(i));
    }
  }
  tree(-11.34,14.78,.195,14.02,2.13,.173,true);
  tree(-18.28,10.52,.195,7.15,1.98,.112,true);
  tree(-24.2,7.48,.195,6.49,1.92,.113,true);
  tree(24.36,4.72,0,9.38,1.98,.141,false);
  for(let i=0;i<29;i++){
    const u=-8.61-i*.51,v=4.6+.11*Math.sin(i*2.98);
    f.shape(clump,greens[i%5],u,v,.62,.73,.75,.51+.074*Math.cos(3.2*i),p.solid,i*.83);
  }
  p.finish();
  makeFoliage().grove(p.root,crowns);
  for(const mesh of p.root.children)if(mesh.material?.name==='summer_sprays')materials.add(mesh.material);
  return night;
}
