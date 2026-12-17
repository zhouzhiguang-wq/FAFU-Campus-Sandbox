import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {schoolSeal} from './survey-seal.mjs';
import {identifyPanes} from './survey-light.mjs';
import {addLetterSculpture} from './survey-hall-lettering.mjs';
import {hallWings} from './survey-hall-wings.mjs';
import {hallSquare} from './survey-hall-square.mjs';

// Survey coordinates: u positive to the left facing the entrance, v negative
// out to the two bridges. The front edge of the apron is at v = -26.26.
const X=-48.2543,Z=-78.83555,A=.2017607,C=Math.cos(A),S=Math.sin(A);
const processed=new WeakSet();

// The previous sculpture is in the Anbang environment tile, its lettering
// is separate, and overview façades combine several of these objects.
export function clearAuditorium(root){
  root.updateWorldMatrix(true,true);
  const pt=new THREE.Vector3();
  root.traverse(node=>{
    if(!node.isMesh||node.isInstancedMesh||processed.has(node.geometry))return;
    const label=node.name,name=node.material?.name||'';
    const tag=[label,node.parent?.name,node.parent?.userData.source].join(' ');
    const square=tag.includes('南端广场、校名景观与道路');
    const porch=tag.includes('四柱门廊和分段台阶');
    const hall=tag.includes('丁秀霞报告厅');
    const sign=/^广场(校名|校训|白色字面|红色立体字)|展板-实拍文字/.test(label);
    const oldLink=tag.includes('北门旗台与东侧竖窗')&&/^(entry_awning|pond_shadow|pond_glass|bowen_iron)$/.test(name);
    const oldPole=tag.includes('路灯、入口指示和铺地')&&/^(dark_metal|metal)$/.test(name);
    if(!square&&!hall&&!sign&&!oldLink&&!oldPole)return;
    const g=node.geometry;
    processed.add(g);
    if(hall&&/门廊金字|英文/.test(label)){
      // These share the old medallion's gold material. Bring them out
      // just a little from the replacement stone lintel.
      node.position.x+=S*.155;node.position.z-=C*.155;
      return;
    }
    if(sign||square&&/^(care_merlot|care_red|photo_roof_edge|qingyun_rule|entry_step_red|entry_step_yellow)$/.test(name)
      ||porch&&/^(bowen_porch|bowen_seam|bowen_iron|bowen_aluminum|care_glass|care_green|care_red|care_white|entry_sign_gold|leaf_privet)$/.test(name)
      ||hall&&name==='wall_letter'){
      g.setDrawRange(0,0);node.visible=false;return;
    }
    if(!oldPole&&!oldLink&&!/^(care_ashlar|care_white|stone_light|bowen_iron|facade|campus_marking)$/.test(name))return;
    const p=g.attributes.position,mask=new Uint8Array(p.count);
    for(let i=0;i<p.count;i++){
      pt.fromBufferAttribute(p,i).applyMatrix4(node.matrixWorld);
      const u=(pt.x-X)*C+(pt.z-Z)*S,v=(pt.z-Z)*C-(pt.x-X)*S,h=pt.y,r=Math.abs(u);
      if(oldPole){
        if(u>48.09&&u<50.05&&v> -48.62&&v< -47.91&&h<7.17)mask[i]=1;
      }else if(oldLink){
        if(u< -29.9&&u> -41.05&&v> -14.1&&v< -8.52&&h<3.81)mask[i]=1;
      }else if(square){
        const oldLetters=u>-17.15&&u< -6.75&&v> -25.53&&v< -18.56&&h>.21;
        const cone=v> -26.12&&v< -25.72&&h>.25&&h<1;
        const oldPaint=name==='campus_marking'&&(Math.abs(v+35.47)<.6||Math.abs(v+29.5)<.6);
        if(oldLetters||cone||oldPaint)mask[i]=1;
      }else{
        const roundel=r<.72&&v>-.24&&v<.09&&h>4.94&&h<6.38;
        const column=name!=='stone_light'&&v> -4.81&&v< -3.29&&r>8.7&&r<14.38&&h<8.2;
        const legacyPiers=r>11.9&&r<17.65&&v> -4.02&&v< -2.41&&h<8.31;
        const ramp=h<1.9&&r<17.1&&v< -4.57;
        if(roundel||column||legacyPiers||ramp)mask[i]=1;
      }
    }
    if(!mask.some(Boolean))return;
    const ix=g.index?.array,keep=[];
    for(let i=0;i<(ix?.length??p.count);i+=3){
      const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,c=ix?ix[i+2]:i+2;
      if(!mask[a]||!mask[b]||!mask[c])keep.push(a,b,c);
    }
    g.setIndex(keep);
  });
}

function portal(kit,f){
  const {box,face,shape,tube}=f,metal=kit.metal;
  const stone=kit.material('hall_porch_granite',{roughness:.65});
  const pale=0xd4c8bc,trim=0x95877f,iron=0x302c30,white=0xf5ece7;
  // IMG_110251: six upright shafts in the old geometry came from two
  // overlapping porticos. The four round columns have a square plinth.
  box(0x9e928c,0,-2.25,1.021,33.3,5.17,1.562,stone);
  const cylinder=new THREE.CylinderGeometry(1,1,1,48);
  for(const u of [-13.613,-9.556,9.556,13.613]){
    for(const [h,w,y] of [[.093,1.6,1.85],[.286,1.443,2.035],[.069,1.565,2.212],[.119,1.57,7.699]])
      box(pale,u,-4.067,y,w,w,h,stone);
    for(const [y,r,h,c] of [[2.294,.742,.082,trim],[2.36,.691,.081,pale],[7.599,.745,.1,pale],[7.494,.689,.101,trim]])
      shape(cylinder,c,u,-4.067,y,r,r,h,stone);
    for(let j=0;j<8;j++){
      const h=5.05/8,y=2.4+h*j;
      shape(cylinder,0xb3a89e,u,-4.067,y+.006,.654,.654,.014,stone);
      shape(cylinder,0xd8cdc2,u,-4.067,y+.006+h*.5,.655,.655,h-.011,stone);
    }
  }
  // The two light strips run continuously from the pavement to the top.
  // Model separate flights so none of the step noses can intersect them.
  const start=-9.381,end=-4.77,top=1.803,base=.267,n=10;
  const run=(end-start)/n,rise=(top-base)/n;
  for(const [l,r] of [[-16.21,-6.01],[-5.13,5.13],[6.01,16.21]]){
    for(let j=0;j<n;j++){
      const h=rise*(j+1),v=start+j*run,w=r-l;
      box(0x948581,(l+r)/2,v+run/2,base+h/2-.015,w,run,h-.03,stone);
      box([0xbfb3a7,0xbbaea4,0xc1b6ae][j%3],(l+r)/2,v+run/2-.012,base+h-.018,w,run+.023,.036,stone);
      for(const off of [.039,.059])box(0x756b66,(l+r)/2,v+off,base+h+.001,w,.009,.003,stone);
      for(let i=1;i<8;i++)box(trim,l+w*i/8,v+run/2,base+h+.001,.008,run,.002,stone);
    }
  }
  for(const u of [-16.6,-5.57,5.57,16.6]){
    const w=Math.abs(u)<8?.876:.775,a=Math.atan2(top-base,end-start);
    box(0xdad0c4,u,(start+end)/2+.031,(top+base)/2-.072,w,Math.hypot(end-start,top-base)+.12,.18,stone,0,-a);
    for(let j=0;j<n;j++){
      const h=rise*(j+.5);
      box(0xb9ada3,u,start+run*(j+.5),base+h/2-.061,w-.005,run,h+.031,stone);
    }
    for(let i=1;i<4;i++)box(0x897f78,u,start+(end-start)*i/4,base+(top-base)*i/4+.014,w,.013,.007,stone,0,-a);
  }
  // Continuous backing and isolated panes keep the lobby dark in the
  // lower half. Mirror tint and reflections are sampled per pane.
  const pane=kit.material('entry_glass_ting',{color:0x9cb1ba,roughness:.21});
  const gray=0x534e50;
  box(0x242829,0,.397,4.111,32.64,.044,4.61);
  const heights=[1.812,2.65,3.465,4.354,5.098,6.425];
  for(let j=0;j<5;j++){
    const lo=heights[j],hi=heights[j+1];
    for(let i=0;i<29;i++){
      const x=(i-14)*1.12;
      if(j<3&&Math.abs(x)>1.65&&Math.abs(x)<6.27)continue;
      box([0xa3b3ba,0x86959e,0x9ba5a8,0x818d92][(i+3*j)%4],x,.194,(lo+hi)/2,1.099,.049,hi-lo-.019,pane);
    }
  }
  for(let i=0;i<=29;i++){
    const x=(i-14.5)*1.12,lo=Math.abs(x)>1.66&&Math.abs(x)<6.25?4.35:1.806;
    box(iron,x,.144,(lo+6.43)/2,.044,.086,6.43-lo,metal);
  }
  for(const h of heights)box(iron,0,.143,h,32.55,.085,.041,metal);
  for(const s of [-1,1]){
    const x=4.04*s,w=4.75;
    box(0x242327,x,.289,3.13,w,.21,2.634);
    for(const a of [-1,1])box(gray,x+a*(w/2-.085),-.145,3.157,.17,.38,2.70,metal);
    box(gray,x,-.152,4.388,w,.386,.256,metal);
    box(0x262326,x,-.35,4.297,w-.2,.014,.027,metal);
    for(let k=0;k<4;k++){
      const xx=x+(k-1.5)*1.098;
      box(0x66716f,xx,-.13,3.042,1.078,.067,2.423,pane);
      box(iron,xx-.549,-.179,3.036,.032,.055,2.465,metal);
      box(0x87222f,xx,-.186,2.968,1.071,.017,.092);
      for(const y of [2.909,3.024])box(white,xx,-.188,y,1.071,.017,.023);
      box(0x514d4b,xx,-.19,1.837,1.071,.046,.058,metal);
    }
    for(const a of [-1,1]){
      const u=x+a*.131;
      tube(0xbdb6ad,[u,-.246,2.5],[u,-.246,3.537],.018,metal);
      for(const h of [2.568,3.468])tube(0xbbb6ae,[u,-.247,h],[u,-.175,h],.013,metal);
    }
    box(0x9dbccb,s*10.68,.084,3.278,.824,.018,.659);
  }
  schoolSeal(kit,shape,0,-.078,5.702,1.163,Math.PI);
  box(0xcbc1b6,0,-.044,7.084,33.7,.066,1.324,stone);
  for(let i=-11;i<=11;i++)box(0x908579,i*1.402,-.08,7.084,.009,.012,1.319,stone);
  box(0x908579,0,-.08,7.056,33.7,.012,.01,stone);
  // Leave the original extruded gold bilingual lettering between the
  // canopy and the central transom. The red cloth sits on the outer fascia.
  const banner=kit.texture('ting_red_cloth',4096,256,c=>{
    const red=c.createLinearGradient(0,0,0,256);
    red.addColorStop(0,'#cf1b31');red.addColorStop(.54,'#ce122c');red.addColorStop(1,'#b8122b');
    c.fillStyle=red;c.fillRect(0,0,4096,256);
    c.fillStyle='#fffbef';c.font='bold 183px "Microsoft YaHei",sans-serif';
    const text=[...'深入学习贯彻习近平总书记给福建农林大学全体师生重要回信精神'];
    for(const [i,ch] of text.entries())c.fillText(ch,210+3676*i/(text.length-1),128,119);
    for(let i=0;i<4096;i+=3){
      c.fillStyle='rgba(65,0,8,'+(.027+.019*Math.cos(.063*i))+')';c.fillRect(i,0,1,256);
    }
  },{roughness:.96,emissive:0x310006,emissiveIntensity:.24});
  banner.map.anisotropy=8;
  box(0x9d1829,0,-5.672,8.776,30.48,.104,1.686);
  face(banner,0,-5.733,8.776,30.47,1.677,Math.PI);
  for(const h of [7.955,9.591])box(0x9d162a,0,-5.74,h,30.5,.021,.021);
}

export function addAuditorium(scene,materials,heads){
  const kit=parts(scene,materials,'丁秀霞报告厅 · 四柱门廊、校徽与广场');
  const f=kit.frame(X,Z,A);
  portal(kit,f);
  hallWings(kit,f);
  addLetterSculpture(kit,f);
  hallSquare(kit,f,heads);
  kit.finish();
  for(const m of kit.root.children)if(m.material.name==='entry_glass_ting')identifyPanes(m);
}
