import {placements} from './survey-east-grid.mjs';
import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {identifyPanes} from './survey-light.mjs';

import {rampPlanting} from './survey-t11-bank.mjs';
import {eastBanks} from './survey-east-banks.mjs';

// South wall of Minxue 5. The two 13 mm views 112657 and 112707
// look in opposite directions from the same Tianyan Road crossing.
const X=226.58794,Z=-61.38341,angle=.21127,c=Math.cos(angle),s=Math.sin(angle);
const changed=new WeakSet();
export function alignRamp(root){
  const p=new THREE.Vector3();
  root.updateWorldMatrix(true,true);
  root.traverse(mesh=>{
    const {trees,source,campusId}=mesh.userData;
    if(trees?.length && (campusId==='T11'||/天演路街景|岸石与支撑树阵/.test(source))){
      // Drop only the overview stems that are replaced below, leaving the
      // internal courts and both other banks untouched.
      for(let i=trees.length-2;i>=0;i-=2){
        const dx=trees[i]/10-X,dz=trees[i+1]/10-Z;
        const u=dx*c+dz*s,v=dz*c-dx*s;
        if((campusId==='T11'&&u>8&&u<79&&v>16&&v<25)||
            Math.hypot(u-2.4,v-1.35)<1 || Math.hypot(u+2.62,v-8.34)<1)trees.splice(i,2);
      }
    }
    // The old group contained the row of bicycles, eight regularly spaced
    // trees, 52 stones and a sign facing the wrong bank. Replace it as a unit.
    if(mesh.name.includes('天演路与池岸')){
      mesh.visible=false;
      return;
    }
    if(!mesh.isMesh || mesh.isInstancedMesh || changed.has(mesh.geometry))return;
    const geom=mesh.geometry;
    if(mesh.name.includes('题字') && /Tianyan|天_?演_?路|[南北]$/.test(mesh.name)){
      if(!geom.boundingBox)geom.computeBoundingBox();
      geom.boundingBox.getCenter(p).applyMatrix4(mesh.matrixWorld);
      if(Math.hypot(p.x-219.17,p.z+42.67)<3.1)mesh.visible=false;
      return;
    }
    // The original street tree and the one by the driveway are part of
    // shared batches. Suppress those two crowns before the foliage pass.
    const street=mesh.name.includes('天演路街景'),bank=mesh.name.includes('岸石与支撑树阵');
    if(!(street||bank)||!/^(trunk|leaf_)/.test(mesh.material?.name))return;
    const inv=mesh.matrixWorld.clone().invert(),attr=geom.attributes.position;
    let hidden=false;
    for(let i=0;i<attr.count;i++){
      p.fromBufferAttribute(attr,i).applyMatrix4(mesh.matrixWorld);
      const dx=p.x-X,dz=p.z-Z,u=dx*c+dz*s,v=dz*c-dx*s;
      if(street ? Math.hypot(u-2.4,v-1.35)>4.6 : Math.hypot(u+2.62,v-8.34)>6.55)continue;
      p.set(X,-2,Z).applyMatrix4(inv);
      attr.setXYZ(i,p.x,p.y,p.z);
      hidden=true;
    }
    if(hidden){
      attr.needsUpdate=true;geom.computeBoundingBox();geom.computeBoundingSphere();
    }
    changed.add(geom);
  });
}

export function addRamp(scene,materials,trees,heads){
  const kit=parts(scene,materials,'敏学园⑤ · 临水地下通道外口');
  const {solid,metal,texture,material}=kit;
  const {box,tube,face}=kit.frame(X,Z,angle,0,placements.T11);
  const stone=material('minxue_ramp_granite',{roughness:.8});
  const asphalt=material('qs_asphalt_ramp',{roughness:.86});
  const steel=0x999c9b,dark=0x424443,black=0x212123,ivory=0xe0dfd7;
  // Approach joins RD161 at the inner kerb. Grade only the visible mouth,
  // preserving the original terrain below and the rest of the waterfront.
  const laneStart=-5.81,lip=10.28,turn=22.43;
  const grade=x=>.232+(x-laneStart)*.00965;
  const floor=x=>grade(lip)-.023*(x-lip);
  const fixed=kit.frame(X,Z,angle);
  function span(mat,col,left,right,z,w,h,elevation,offset=0,draw=box){
    const a=elevation(left),b=elevation(right);
    draw(col,(left+right)/2,z,(a+b-h)/2+offset,Math.hypot(right-left,b-a),w,h,mat,0,0,
      Math.atan2(b-a,right-left));
  }
  // Short dropped crossing bridges the 0.116 m road and 0.219 m kerb.
  span(asphalt,0x49494f,laneStart-.91,laneStart+.018,1.69,4.42,.108,
    x=>.232+(x-laneStart)*.126,0,fixed.box);
  // The curved return is on the surveyed road. Continue from its tangent
  // to the relocated garage apron, matching the two kerbs exactly.
  const joint=-1.21;
  for(const [start,end,draw] of [[laneStart,joint,fixed.box],[joint,lip,box]]){
    span(asphalt,0x49494f,start,end,1.69,4.42,.224,grade,0,draw);
    span(solid,0xece8db,start,end,-.253,.107,.009,grade,.009,draw);
    span(stone,0xb2aaa2,start,end,-.742,.568,.246,grade,.012,draw);
  }
  span(solid,0xece8db,joint,lip,3.619,.107,.009,grade,.009);
  span(stone,0x66615b,joint,lip,3.981,.152,.224,grade,.126);
  driveway(kit,grade);
  function join(col,centre,width,top,bottom){
    const vertices=[];
    for(const y of [top,bottom])for(const side of [-1,1]){
      const p=fixed.at(joint,centre+side*width/2,grade(joint)+y);
      vertices.push(...p.toArray(),...p.applyMatrix4(placements.T11).toArray());
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    geo.setIndex([0,2,1,2,3,1,0,1,4,4,1,5,2,6,3,3,6,7]);
    geo.computeVertexNormals();
    const mesh=new THREE.Mesh(geo,material('mx5_apron_joint',{color:col,side:THREE.DoubleSide}));
    mesh.receiveShadow=true;
    kit.root.add(mesh);
  }
  join(0x49494f,1.69,4.42,0,-.224);
  join(0xb2aaa2,-.742,.568,.012,-.234);
  join(0x66615b,3.981,.152,.126,-.098);
  for(const edge of [-.253,3.619])join(0xece8db,edge,.107,.009,0);
  // Long cast iron trench drain and transverse grate before the rubber hump.
  span(metal,black,-.76,lip,-.51,.43,.055,grade,.019);
  for(let j=0;j<194;j++){
    const x=-.734+j*.0565;
    box(0x504f4b,x,-.51,grade(x)+.025,.02,.426,.012,metal);
  }
  for(const v of [-.707,-.51,-.309])span(metal,dark,-.765,lip,v,.021,.022,grade,.035);
  box(black,10.052,1.68,grade(10)+.014,.4,4.46,.037,metal);
  for(let j=0;j<98;j++)box(0x605e5d,10.052,-.51+j*.045,.426,.4,.016,.015,metal);
  box(black,9.704,1.69,.413,.235,4.417,.082);
  for(let j=0;j<15;j++)box(j%4?0x323235:0x9a8760,9.704,-.337+j*.288,.459,.167,.094,.012,solid,.35);

  // Narrow encaustic tiles, concrete ribs, stainless rail and flood board.
  const mosaic=texture('minxue_ramp_ceramic',512,512,g=>{
    g.fillStyle='#756f67';g.fillRect(0,0,512,512);
    for(let i=0;i<128;i++)for(let j=0;j<20;j++){
      g.fillStyle=['#dad6ca','#e4e0d7','#dbd9ce','#e8e2d6'][(i*3+j+i*j)%4];
      g.fillRect(4*i+.22,25.6*j+.74,3.61,24.11);
    }
  },{roughness:.56});
  span(stone,0x74726e,lip,turn,1.68,4.1,.12,floor);
  for(let j=0;j<65;j++){
    const x=lip+.11+j*.152;
    box(j%3?0xafa89c:0x9f998f,x,1.68,floor(x)+.014,.083,3.99,.027,stone);
  }
  for(const v of [-.39,3.76]){
    const stop=v<0?19.87:turn;
    box(0xffffff,(lip+stop)/2,v,.671,stop-lip,.17,1.198,mosaic);
    tube(steel,[lip+.11,v,1.436],[stop,v,1.436],.036);
    for(let x=lip+.13;x<stop;x+=.86){
      tube(dark,[x,v,1.265],[x,v,1.439],.023);
      tube(steel,[x,v,1.259],[x,v,1.287],.046);
    }
    box(steel,lip+.055,v,.676,.102,.226,.52,metal);
  }
  // Shadowed left turn terminates the exterior representation.
  box(0xbab6ad,turn,1.67,.741,.196,4.3,1.4,stone);
  box(0x373838,21.14,-.491,.706,2.65,.126,1.28);
  box(0xd0ceca,21.14,-.43,1.239,2.73,.152,.366,stone);
  const arrow=texture('minxue_left_chevrons',384,106,g=>{
    g.fillStyle='#26324c';g.fillRect(0,0,384,106);
    g.lineWidth=19;g.strokeStyle='white';
    for(let j=0;j<5;j++){
      g.beginPath();g.moveTo(58+j*74,5);g.lineTo(28+j*74,53);g.lineTo(58+j*74,101);g.stroke();
    }
  });
  face(arrow,turn-.104,1.7,.45,.85,.234,Math.PI/2);
  face(arrow,15.26,3.664,.881,.89,.238,Math.PI);
  const plaque=(text,col,bg)=>texture(text,768,168,g=>{
    g.fillStyle=bg;g.fillRect(0,0,768,168);
    g.font='bold 128px "Microsoft YaHei",sans-serif';g.fillStyle=col;g.fillText(text,384,84,736);
  });
  box(dark,11.97,-.197,.687,3.03,.067,.552,metal,0,-.241);
  face(plaque('防汛挡板','#ed4540','#434547'),11.97,-.148,.691,2.43,.456,0,-.241);
  face(plaque('防空地下室','#eee8d9','#26334e'),10.965,3.669,1.066,1.057,.249,Math.PI);
  box(0x244365,10.965,3.678,.823,1.06,.023,.236);
  box(0x4489aa,11.095,-.297,.95,.91,.025,.359);
  tube(0x215c85,[turn-.1,1.69,.891],[turn-.13,1.69,.891],.226,solid);

  // Corner wall cladding, recessed door jambs and the short flight of steps.
  box(0xc8c5be,2.69,-1.57,1.966,7.17,1.518,3.82,stone);
  box(0xd9d5ce,2.69,-2.735,1.968,7.17,1.365,3.815,stone);
  for(const y of [.744,1.327,1.91,2.493,3.076,3.659]){
    box(0x61605d,2.69,-.806,y,7.17,.013,.014);
    box(0x61605d,-.905,-2.12,y,.012,2.61,.014);
  }
  for(let j=0;j<6;j++)box(0x726d65,-.738+j*1.31,-.805,2.47,.017,.014,2.81);
  box(ivory,2.69,-.751,1.086,7.18,.161,.151,stone);
  box(ivory,2.69,-.76,3.717,7.18,.28,.312,stone);
  box(black,2.23,-.72,1.165,.94,.182,1.692);
  box(0x506877,2.24,-.617,1.27,.818,.027,1.32,kit.material('minxue_ramp_glass'));
  box(0xc1bdb4,2.24,-.61,.544,1.04,.24,.14,stone);
  tube(0x316653,[-1,-1.15,.492],[-1.42,-1.15,.141],.089);
  for(let j=0;j<3;j++)box(0xa59b8b,8.181,-1.26-j*.302,.372+j*.068,2.585,.331,.159+j*.137,stone);
  box(black,8.174,-2.21,1.935,2.485,.28,2.64);
  box(0xa6a6a3,9.048,-1.674,1.951,.98,.088,2.488,metal,-.93);
  box(0x6e706e,7.37,-1.609,1.951,1.07,.08,2.488,metal,.881);
  box(0xc6bfb7,8.18,-1.658,3.452,2.979,1.417,.594,stone);
  for(let j=0;j<5;j++){
    const x=9.672+j*2.82;
    box(0xcfcac1,x,-1.48,1.879,.413,1.616,3.753,stone);
    for(let k=1;k<6;k++)box(0x6f6b66,x,-1.48,.162+.607*k,.418,1.62,.012);
  }
  // Continue the tiled threshold into the arcade. The outer faces in the
  // low-detail wall hide the recessed glazing when seen along the access lane.
  span(stone,0xb4aea5,9.41,21.96,-1.38,1.836,.176,floor,-.012);
  for(let j=0;j<6;j++)box(0xa7a497,-1.23-j*.698,-2.17,.127,.69,2.312,.18,stone);
  const glass=kit.material('minxue_ramp_glass',{color:0x384655,roughness:.26});
  for(let j=0;j<5;j++){
    const u=5.08+j*6.558;
    // The first stack is interrupted by the open third-floor casement.
    for(const [a,b] of j===0?[[3.962,7.47],[10.94,18.286]]:[[3.962,18.286]]){
      box(0x544f46,u,-.849,(a+b)/2,.64,.133,b-a);
      for(const dx of [-.36,.36])box(ivory,u+dx,-.817,(a+b)/2,.081,.224,b-a,stone);
      for(let k=0;k<87;k++){
        const h=4.166+k*.161;
        if(h>a&&h<b)box(0x9e998c,u,-.761,h,.62,.067,.044,metal);
      }
    }
    for(let k=0;k<4;k++){
      if(!j&&k===1)continue;
      const y=5.636+3.76*k;
      const px=u-1.82;
      box(0x2d3032,px,-.872,y,1.35,.101,2.76,metal);
      box(0xffffff,px,-.809,y,1.226,.03,2.642,glass);
      box(0x393c3e,px,-.776,y+.557,1.31,.059,.052,metal);
      box(ivory,px,-.841,y-1.407,1.51,.35,.107,stone);
    }
  }
  rampPlanting(kit,eastBanks);
  kit.finish();
  for(const mesh of kit.root.children)if(mesh.material.name==='minxue_ramp_glass')identifyPanes(mesh);
}

// Seen looking down from the stair casement at 36–39 seconds.
// One radius joins the level road to the inclined access lane.
function driveway(kit,grade){
  const {box,shape}=kit.frame(X,Z,angle,0,placements.T11);
  const road=kit.frame(219.80216,-78.11622,.15670738);
  const arrow=kit.texture('mx5_entry_direction',512,160,g=>{
    g.beginPath();g.moveTo(0,62);g.lineTo(322,62);g.lineTo(304,5);g.lineTo(510,80);
    g.lineTo(304,155);g.lineTo(322,98);g.lineTo(0,98);g.closePath();g.fillStyle='#f8f6f1';g.fill();
  },{alphaTest:.46});
  const slope=Math.atan(.00965);
  shape(new THREE.PlaneGeometry().rotateX(-Math.PI/2),0xffffff,.06,1.63,grade(.06)+.012,3.86,1.13,1,arrow,0,0,slope);
  const yellow=kit.texture('mx5_drive_fire',512,680,g=>{
    g.fillStyle=g.strokeStyle='#f1bf49';g.lineWidth=24;g.strokeRect(13,13,486,654);
    g.font='bold 84px "Microsoft YaHei",sans-serif';
    for(const [i,line] of ['消防通道','禁止占用'].entries())g.fillText(line,256,259+i*145,414);
  },{alphaTest:.39,roughness:.83});
  road.face(yellow,.12,22.94,.136,3.36,4.38,0,-Math.PI/2);
  const asphalt=kit.material('qs_asphalt_return',{side:THREE.DoubleSide});
  const curb=kit.material('mx5_kerb',{side:THREE.DoubleSide});
  const paint=kit.material('mx5_stripe',{side:THREE.DoubleSide});
  const corner=(t,d=0)=>{
    const a=t*(Math.PI/2+.05456)-.05456,r=3.79+d;
    return [7.681-r*Math.sin(a),23.161-r*Math.cos(a),.12+.159*(1-t*t*(3-2*t))];
  };
  function strip(mat,col,lo,hi){
    const pos=[],indices=[];
    for(let j=0;j<=28;j++){
      for(const fn of [lo,hi])pos.push(...road.at(...fn(j/28)).toArray());
      const k=j*2;
      if(j)indices.push(k-2,k-1,k,k-1,k+1,k);
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setIndex(indices);geo.computeVertexNormals();
    const mesh=new THREE.Mesh(geo,mat);
    mesh.material.color.setHex(col);
    mesh.receiveShadow=true;kit.root.add(mesh);
  }
  strip(asphalt,0x48484f,t=>[3.48,18.93+4.236*t,.119+.108*(1-t)**4],t=>corner(t,-.019));
  const edge=(t,d,h)=>{
    const [x,z,y]=corner(t,d);return [x,z,y+h];
  };
  strip(curb,0x565755,t=>edge(t,.031,-.11),t=>edge(t,.031,.104));
  strip(curb,0x565755,t=>edge(t,.031,.104),t=>edge(t,-.176,.104));
  strip(curb,0x565755,t=>edge(t,-.176,.104),t=>edge(t,-.176,-.29));
  strip(paint,0xebe8db,t=>edge(t,.304,.012),t=>edge(t,.415,.012));
  road.box(0x565755,3.89,29.68,.114,.276,13.07,.225);
  const sewer=new THREE.CylinderGeometry(1,1,1,32);
  for(const [u,v] of [[3.506,20.767],[3.104,21.57]]){
    const y=u>3.4?.117:.106;
    road.shape(sewer,0x423e3a,u,v,y,.272,.272,.029,kit.solid);
    road.shape(sewer,0x7a6d65,u,v,y+.014,.249,.249,.008,kit.solid);
  }
  const sign=kit.texture('mx5_bend',174,300,g=>{
    g.fillStyle='#1b579a';g.fillRect(0,0,174,300);
    g.lineWidth=6;g.strokeStyle=g.fillStyle='#f5f5eb';g.strokeRect(6,6,162,288);
    g.lineWidth=18;g.beginPath();g.moveTo(109,228);g.lineTo(109,95);g.lineTo(49,95);g.stroke();
    g.beginPath();g.moveTo(24,95);g.lineTo(71,46);g.lineTo(71,144);g.closePath();g.fill();
  });
  road.tube(0x777c78,[4.562,25.59,-.025],[4.562,25.59,1.913],.028);
  road.box(0x575c61,4.562,25.59,1.656,.449,.05,.744,kit.metal,.37);
  road.face(sign,4.577,25.556,1.656,.445,.741,Math.PI+.37);
  // The rectangular cover and round access cover sit in the grass.
  box(0x372e27,.1,6.42,.006,.661,.951,.034,kit.solid);
  for(let i=-2;i<=2;i++)box(0x342e2b,.1+i*.104,6.42,.026,.021,.79,.011);
  shape(sewer,0x62564b,8.22,5.29,.014,.275,.275,.052,kit.metal);
  shape(sewer,0x423936,8.22,5.29,.047,.225,.225,.019,kit.metal);
}
