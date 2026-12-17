import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {identifyPanes} from './survey-light.mjs';

// T11 south colonnade. Local x follows the wall eastward and v faces the pond.
const X=226.58794,Z=-61.38341,angle=.21127,c=Math.cos(angle),s=Math.sin(angle);
const changed=new WeakSet();
// Older full and streamed exports contain eleven bicycles beside the ramp.
// The steel batch also carries the Tianyan Road signpost further down the bank.
function clearRampVerge(mesh){
  const geom=mesh.geometry,points=geom.attributes.position,idx=geom.index;
  const p=new THREE.Vector3(),row=new Uint8Array(points.count);
  for(let i=0;i<points.count;i++){
    p.fromBufferAttribute(points,i).applyMatrix4(mesh.matrixWorld);
    const dx=p.x-X,dz=p.z-Z,u=dx*c+dz*s,v=dz*c-dx*s;
    if(u>9.4 && u<24.6 && v>4 && v<6 && p.y>.1 && p.y<1.35)row[i]=1;
  }
  const keep=[],count=idx?idx.count:points.count;
  for(let i=0;i<count;i+=3){
    const a=idx?idx.getX(i):i,b=idx?idx.getX(i+1):i+1,d=idx?idx.getX(i+2):i+2;
    if(!row[a] || !row[b] || !row[d])keep.push(a,b,d);
  }
  if(keep.length!==count)geom.setIndex(keep);
  changed.add(geom);
}
export function alignRamp(root){
  const p=new THREE.Vector3();
  root.updateWorldMatrix(true,true);
  root.traverse(mesh=>{
    if(mesh.userData.trees){
      const coords=mesh.userData.trees;
      for(let i=0;i<coords.length;i+=2){
        const dx=coords[i]/10-X,dz=coords[i+1]/10-Z;
        if(Math.hypot(c*dx+s*dz-2.41,c*dz-s*dx-1.35)<.5){
          coords[i]-=Math.round(59.9*s);coords[i+1]+=Math.round(59.9*c);
        }
      }
    }
    if(!mesh.isMesh||mesh.isInstancedMesh||changed.has(mesh.geometry))return;
    const name=mesh.material?.name??'';
    if(mesh.name.includes('天演路与池岸') && /^(court_metal|dorm_recess|hy_glass|hy_shade|hy_steel)$/.test(name)){
      clearRampVerge(mesh);
      return;
    }
    const tree=name==='trunk'||/^leaf_[0-6]$/.test(name);
    if(!tree)return;
    // The single small tree in the old lawn lies on the new access lane.
    // Move the complete crown, branches and trunk together, before dress().
    const geom=mesh.geometry,attr=geom.attributes.position;
    if(!geom.boundingBox)geom.computeBoundingBox();
    const bounds=geom.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
    if(bounds.max.x<X-3||bounds.min.x>X+6||bounds.max.z<Z-3||bounds.min.z>Z+6)return;
    const inv=mesh.matrixWorld.clone().invert();
    let moved=false;
    for(let i=0;i<attr.count;i++){
      p.fromBufferAttribute(attr,i).applyMatrix4(mesh.matrixWorld);
      const dx=p.x-X,dz=p.z-Z,x=dx*c+dz*s,v=dz*c-dx*s;
      if(x<-.1||x>4.7||v< -1.18||v>3.94||p.y>3.87)continue;
      p.x-=s*5.99;p.z+=c*5.99;
      p.applyMatrix4(inv);attr.setXYZ(i,p.x,p.y,p.z);moved=true;
    }
    if(moved){
      attr.needsUpdate=true;geom.computeBoundingBox();geom.computeBoundingSphere();changed.add(geom);
    }
  });
}

export function addRamp(scene,materials,trees,heads){
  const kit=parts(scene,materials,'敏学园⑤ · 临水地下通道外口');
  const {solid,metal,texture,material}=kit;
  const {box,tube,face,at}=kit.frame(X,Z,angle);
  const stone=material('minxue_ramp_granite',{roughness:.8});
  const asphalt=material('qs_asphalt_ramp',{roughness:.86});
  const steel=0x999c9b,dark=0x424443,black=0x212123,ivory=0xe0dfd7;
  // Approach joins RD161 at the inner kerb. Grade only the visible mouth,
  // preserving the original terrain below and the rest of the waterfront.
  const laneStart=-5.81,lip=10.28,turn=22.43;
  const grade=x=>.232+(x-laneStart)*.00965;
  const floor=x=>grade(lip)-.023*(x-lip);
  function span(mat,col,left,right,z,w,h,elevation,offset=0){
    const a=elevation(left),b=elevation(right);
    box(col,(left+right)/2,z,(a+b-h)/2+offset,Math.hypot(right-left,b-a),w,h,mat,0,0,
      Math.atan2(b-a,right-left));
  }
  // Short dropped crossing bridges the 0.116 m road and 0.219 m kerb.
  span(asphalt,0x49494f,laneStart-.91,laneStart+.018,1.69,4.42,.108,
    x=>.232+(x-laneStart)*.126);
  span(asphalt,0x49494f,laneStart,lip,1.69,4.42,.224,grade);
  for(const z of [-.253,3.619])span(solid,0xece8db,laneStart+.14,lip,z,.107,.009,grade,.009);
  span(stone,0x84817b,laneStart,lip,3.981,.152,.224,grade,.126);
  span(stone,0xb2aaa2,laneStart,lip,-.742,.568,.246,grade,.012);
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
    box(0x544f46,u,-.849,11.124,.64,.133,14.324);
    for(let k=0;k<87;k++)box(0x9e998c,u,-.761,4.166+k*.161,.62,.067,.044,metal);
    for(const dx of [-.36,.36])box(ivory,u+dx,-.817,11.16,.081,.224,14.42,stone);
    for(let k=0;k<4;k++){
      const y=5.636+3.76*k;
      const px=u-1.82;
      box(0x2d3032,px,-.872,y,1.35,.101,2.76,metal);
      box(0xffffff,px,-.809,y,1.226,.03,2.642,glass);
      box(0x393c3e,px,-.776,y+.557,1.31,.059,.052,metal);
      box(ivory,px,-.841,y-1.407,1.51,.35,.107,stone);
    }
  }
  // The two light crowns in the photos stand back by the water.
  for(const [x,z,h] of [[15.47,12.32,3.86],[21.62,12.644,4.01]]){
    trees.push({base:at(x,z,0),h});
    for(let i=0;i<3;i++){
      const t=i*Math.PI*2/3;
      tube(0x494130,[x+.68*Math.cos(t),z+.68*Math.sin(t),.029],[x,z,1.532],.033,solid);
    }
  }
  kit.finish();
  for(const mesh of kit.root.children)if(mesh.material.name==='minxue_ramp_glass')identifyPanes(mesh);
}
