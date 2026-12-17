// IMG_20261216_103648, 104046, 104049, 104127 and 104131.
// These are the coordinates of the original hall, not the centre of the
// newer map outline. Local x is east, y is north, h is above the ground.
import * as THREE from 'three';
import {parts} from './survey-parts.mjs';

const centre=new THREE.Vector3(-132.58593,0,176.0128);
const angle=Math.PI/15;
const toHall=new THREE.Matrix4().makeRotationY(-angle).setPosition(centre).invert();
const aligned=new WeakSet();

export function alignHongyi(root){
  // Seven short steps built into the north entrance also extended through
  // the soffit down to h=1.605, blocking the return passage in 104127.
  // Recess only their boxes into the existing h=3.84...4.49 landing.
  root.updateWorldMatrix(true,true);
  const p=new THREE.Vector3();
  root.traverse(mesh=>{
    if(!mesh.isMesh)return;
    if(/^HONGYI[ _]CULTURAL/.test(mesh.name)){mesh.visible=false;return;}
    if(!['hy_granite','hy_glass','entry_sign_gold','facade'].includes(mesh.material?.name))return;
    const geo=mesh.geometry;
    if(aligned.has(geo))return;
    const pos=geo.attributes.position;
    const local=toHall.clone().multiply(mesh.matrixWorld);
    const world=local.clone().invert();
    let changed=false;
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(local);
      // The gold name is supported on the canopy. Allow for the overview
      // grid (30 mm lettering, 8 mm walls) so a whole triangle always moves.
      if(p.x> -9.22&&p.x<1.2&&p.y>11.79&&p.y<13.12&&
         Math.abs(Math.abs(p.z+41.675)-.034)<.021){
        p.z-=6.245;
        p.y-=.515;
      }else if(p.x> -30.39&&p.x< -27.26&&p.y>6.46&&p.y<9.89&&
         Math.abs(Math.abs(p.z+40.908)-.055)<.006){
        // Restore the four panes buried behind the new wall.
        p.z-=.089;
      }else{
        if(p.x< -23.97||p.x> -21.031||Math.abs(Math.abs(p.z+42.82)-1.945)>.006)continue;
        const j=Math.round((p.x+23.75)/.416);
        if(Math.abs(Math.abs(p.x+23.75-j*.416)-.208)>.011)continue;
        if(Math.abs(p.y-1.605)>.004 && (p.y<3.559||p.y>4.50))continue;
        p.y=3.91+(p.y-1.605)*.166;
      }
      p.applyMatrix4(world);
      pos.setXYZ(i,p.x,p.y,p.z);
      changed=true;
    }
    if(changed){
      pos.needsUpdate=true;
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
      aligned.add(geo);
    }
  });
}

export function addHongyi(scene,materials){
  const kit=parts(scene,materials,'弘毅文体馆 · 北檐、西路楼梯与石廊');
  const f=kit.frame(centre.x,centre.z,angle);
  const {metal,solid,lamp,material,texture}=kit;
  const stone=material('hy_new_granite',{roughness:.83});
  const sheet=material('hy_new_soffit',{roughness:.56,metalness:.14});
  const rail=material('hy_new_steel',{roughness:.31,metalness:.49});
  const b=(c,x,y,h,w,d,t,m=solid,roll=0)=>f.box(c,x,-y,h,w,d,t,m,0,0,roll);
  const rod=(c,[x,y,h],[u,v,z],r,m=rail)=>f.tube(c,[x,-y,h],[u,-v,z],r,m);
  const joint=0x454244, granite=0xddd6cf, alu=0xc2c2c6, inox=0xdcdad3;

  // The west return of the lower cornice was exposing the generic orange
  // roof block underneath. Fold silver sheets round both ends of the soffit.
  b(0xbbbabe,-34.32,0,12.684,5.03,83.12,.075,sheet);
  for(let j=-34;j<=34;j++){
    b(joint,-34.32,j*1.2,12.644,5.03,.016,.011);
  }
  b(0xaeaeb5,-34.37,0,12.624,.11,81.47,.055,sheet);
  for(const x of [-36.705,-31.883])b(joint,x,0,12.643,.019,83.12,.012);
  for(let j=0;j<13;j++){
    const y=40-j*80/12;
    b(0xe1ddd8,-34.89,y,12.589,1.21,1.235,.12,sheet);
    b(0xa9a9af,-34.89,y,12.53,1.155,1.179,.019);
  }

  // The north roof steps down twice. Clip the second strip to the inside
  // of the first and leave the narrow dark gap between folded edges.
  for(const [x0,x1,y0,y1,h] of [
    [-39.59,28.78,43.19,43.805,16.787],
    [-39.56,28.44,42.65,43.21,16.435],
    [-38.18,27.75,40.76,42.665,16.121],
    [-31.8,26.63,40.76,41.561,12.645]
  ]){
    const x=(x0+x1)/2,y=(y0+y1)/2;
    b(0xadaeb4,x,y,h+.026,x1-x0,y1-y0,.052,sheet);
    b(joint,x,y1,h+.014,x1-x0,.019,.036);
    for(let u=x0+1.2;u<x1;u+=1.2)b(joint,u,y,h-.003,.016,y1-y0,.01);
  }
  for(const [x0,x1,y0,h,t] of [
    [-39.66,28.8,43.805,16.902,.231],
    [-39.59,28.49,43.21,16.616,.338],
    [-38.25,27.76,42.674,16.307,.375],
    [-36.88,26.81,41.561,13.096,.605]
  ]){
    const x=(x0+x1)/2;
    b(alu,x,y0,h,x1-x0,.077,t,sheet);
    b(0x65666c,x,y0+.037,h+t*.49,x1-x0,.053,.034,metal);
    b(0xdedddd,x,y0+.038,h-t*.487,x1-x0,.038,.021,metal);
    for(let u=x0+1.2;u<x1;u+=1.2)b(joint,u,y0+.04,h,.015,.01,t);
  }
  // Repeat a single glazed meander tile round the northern eaves.
  // The western face and first 13 m of the return already have relief work.
  const fret=texture('hy_fret_north',256,160,c=>{
    c.fillStyle='#804429';c.fillRect(0,0,256,160);
    c.strokeStyle='#d9a467';c.lineWidth=12;c.lineJoin='miter';
    c.beginPath();c.moveTo(-2,149);c.lineTo(225,149);c.lineTo(225,12);
    c.lineTo(17,12);c.lineTo(17,115);c.lineTo(186,115);c.lineTo(186,46);
    c.lineTo(57,46);c.lineTo(57,80);c.lineTo(147,80);c.stroke();
    c.fillRect(250,0,6,160);
  });
  fret.map.wrapS=THREE.RepeatWrapping;
  fret.map.repeat.x=153;
  f.face(fret,1.43,-41.614,13.184,50.55,.216,Math.PI);
  // Dark clerestory bars sit proud of the old, broad blue panels.
  for(let i=0;i<14;i++){
    const x=(i-6.5)*3.443;
    for(let v=-2;v<=2;v++)b(0x21242d,x+.65*v,41.042,14.88,.053,.086,1.856,sheet);
    b(0x20212b,x,41.046,14.917,2.65,.099,.061,sheet);
    b(0x5a362a,x-1.717,40.968,14.808,.602,.45,2.71,sheet);
    b(0xa06039,x-1.717,41.17,14.809,.526,.119,2.71,sheet);
  }
  for(let i=0;i<3;i++){
    const x=-33.02+i*2.81;
    for(const u of [-1.134,-.567,0,.567,1.134])b(0x272a32,x+u,41.022,14.814,.044,.074,2.61,sheet);
    b(0x272a32,x,41.032,14.814,2.28,.069,.056,sheet);
  }

  // Brass lettering fixed to rear gantries. The photograph explicitly reads
  // HONGYI GYMNASIUM. Keep the original five raised calligraphic characters.
  const legend=texture('hy_gymnasium',1536,144,c=>{
    c.font='bold 107px "Times New Roman",serif';
    c.fillStyle='#ffdd92';
    c.letterSpacing='12px';
    c.fillText('HONGYI  GYMNASIUM',768,76,1528);
  },{alphaTest:.28,roughness:.37,metalness:.21,emissive:0x452907,emissiveIntensity:.25});
  f.face(legend,-4,-48.016,11.026,5.49,.536,Math.PI);
  b(0x777473,-4,47.77,11.107,5.38,.06,.041,metal);
  for(let j=-2;j<=2;j++)for(const s of [-1,1]){
    const x=-4+2.14*j+s*.182;
    rod(0x666566,[x,47.79,10.588],[x,47.79,12.03],.023);
    rod(0x565451,[x,46.805,10.588],[x,47.79,12.019],.017);
    rod(0x666566,[x,47.79,11.86],[x,47.91,11.86],.02);
  }
  for(let i=0;i<4;i++){
    const y=41.44+i*2.54;
    b(0x585860,-4,y,10.061,31.75,.11,.109,metal);
  }
  for(let i=0;i<8;i++){
    const x=-27.88+i*2.118;
    b(joint,x,44.612,9.191,.014,6.995,.016);
    rod(0x57585a,[x+.883,47.419,9.171],[x+.883,47.419,9.204],.102);
    rod(0xedece6,[x+.883,47.419,9.169],[x+.883,47.419,9.172],.079,lamp);
  }
  for(const x of [-29.94,-27.71])for(const h of [6.84,9.51]){
    for(const dx of [-.438,0,.438])b(0x252630,x+dx,41.029,h,.043,.117,.746,sheet);
    b(0x23262c,x,41.03,h+.371,.909,.112,.048,sheet);
  }
  for(const [x,y,z,w] of [[-4,49.09,10.409,31.956],[-20.45,48.187,9.444,16.118]]){
    b(0x8c8d91,x,y,z-.165,w,.06,.061,sheet);
    b(0xd8d8d7,x,y,z+.152,w,.087,.059,sheet);
    for(let k=1;k<Math.floor(w/1.8);k++)b(joint,x-w*.5+1.8*k,y+.007,z,.02,.03,.333);
  }

  // Stone returns, landing joints and brushed handrails beside the new
  // planting bed. Keep the open triangle under the rising flight.
  b(granite,-35.05,47.94,.341,1.05,5.989,.21,stone);
  for(const h of [.645,.844,1.046,1.25]){
    rod(inox,[-36.08,44.95,h],[-36.08,50.82,h],.016);
    rod(inox,[-36.08,50.82,h],[-34.34,50.82,h],.016);
  }
  rod(inox,[-36.08,50.82,1.45],[-34.34,50.82,1.45],.027);
  for(const x of [-35.21,-34.34]){
    rod(inox,[x,50.82,.23],[x,50.82,1.45],.026);
  }
  for(const y of [45.32,46.41,47.51,48.61,49.7]){
    b(joint,-34.524,y,1.639,.015,.016,2.795);
  }
  // The step slab projects to y=50.15, beyond the original short cheek.
  // Bring the facing to the outer arris so its courses meet at the corner.
  b(granite,-33.242,50.067,1.632,2.562,.233,2.813,stone);
  for(const h of [.797,1.35,1.907,2.462,3.018]){
    b(joint,-34.527,47.632,h,.015,5.119,.014);
    b(joint,-33.24,50.188,h,2.581,.016,.014);
  }
  b(joint,-33.211,50.188,1.637,.016,.014,2.772);
  b(joint,-34.523,50.181,1.637,.016,.014,2.772);
  for(const s of [-1,1]){
    const y=47.51-s*2.318;
    const out=y-s*.112;
    const rise=s*2.132;
    const slope=Math.atan2(rise,4.68);
    const length=Math.hypot(4.68,rise);
    b(0xd9d4cd,-29.626,y,3.067+rise/2,length,.24,.042,stone,slope);
    if(s===1){
      for(const z of [1.891,3.039])b(joint,-29.626,out,z+rise/2,length,.018,.016,stone,slope);
    }
    for(let i=0;i<9;i++){
      const h=.797+.555*i;
      const a=(h-2.366-.68)/rise,d=(h-2.366+.48)/rise;
      const left=Math.max(0,Math.min(a,d)),right=Math.min(1,Math.max(a,d));
      if(right>left)b(joint,-31.966+2.34*(left+right),out,h,4.68*(right-left),.015,.014);
    }
    for(let j=0;j<13;j++){
      const h=2.366+s*(j+(s+1)*.5)*.164;
      b(0xa69f94,-31.966+(j+.5-.422*s)*.36,47.51-s*1.17,h+.003,.033,2.082,.009,metal);
    }
  }
  for(const y of [41.751,43.143,44.577])b(joint,-36.443,y,4.635,.016,.016,1.004);
  b(joint,-36.444,42.828,4.529,.017,4.036,.016);
  b(joint,-31.91,44.926,4.529,8.951,.016,.016);
  b(0xc4beb8,-36.427,0,5.15,.067,81.743,.037,stone);
  b(0xc4beb8,-36.433,42.825,5.15,.082,4.07,.037,stone);
  b(0xc4beb8,-31.91,44.906,5.15,8.964,.065,.037,stone);
  for(const h of [5.128,5.773]){
    rod(inox,[-36.16,44.69,h],[-36.16,40.75,h],.031);
    rod(inox,[-36.16,44.69,h],[-27.47,44.69,h],.031);
  }
  // The corner door is inset between two cheeks. Leave room on the near
  // side for the bench and carry the corridor skirting round this reveal.
  for(const [x,w] of [[-30.414,2.91],[-25.64,2.496]]){
    b(granite,x,41.067,2.33,w,.677,3.457,stone);
    b(0x555457,x,41.072,.644,w+.02,.698,.088,stone);
    for(let j=1;j<6;j++)b(joint,x,41.07,.6+j*.584,w+.016,.697,.016);
    b(joint,x,41.411,2.33,.014,.015,3.447);
  }
  b(granite,-27.92,41.067,3.632,2.076,.677,.853,stone);
  b(joint,-27.92,41.411,3.52,2.075,.015,.016);
  b(0x2f2826,-27.91,41.03,1.858,.018,.037,2.473);
  for(const x of [-28.874,-26.954]){
    b(0x4b3933,x,41.025,1.899,.068,.072,2.604,metal);
    for(const h of [.929,1.906,2.828])rod(0x7f7774,[x,41.073,h],[x,41.073,h+.109],.019);
  }
  b(0x3c312c,-27.915,41.025,3.168,1.948,.092,.087,metal);
  // Complete the tiled return into the north lobby. The stone landing
  // and its outer two nosings meet the original three entrance steps.
  b(0xbfb8b1,-2.502,43.469,.318,37.026,4.689,.546,stone);
  for(let i=0;i<2;i++)b(0xbbb4ab,-2.502,45.983+.331*i,.256-.056*i,37.026,.346,.513-.112*i,stone);
  for(let j=0;j<31;j++)b(0x847e76,-20.98+j*1.19,43.469,.592,.009,4.682,.003);
  for(let j=1;j<8;j++)b(0x847e76,-2.502,41.123+j*.586,.592,37.018,.009,.003);
  // Carry horizontal joints around the end of the west passage.
  for(let j=1;j<6;j++){
    b(joint,-31.858,40.79,.6+j*.584,.017,.254,.016);
  }
  b(joint,-31.87,40.704,2.329,.019,.018,3.446);
  b(0x555457,-31.812,40.69,.655,.16,.033,.114,stone);
  for(let j=1;j<=6;j++)b(joint,-24.235,46.285,.6+j*.584,.016,2.915,.016);

  function drawExit(c){
    c.fillStyle='#294a3e';c.fillRect(0,0,384,146);
    c.strokeStyle=c.fillStyle='#f2f6eb';c.lineWidth=8;
    c.strokeRect(30,17,87,113);
    c.beginPath();c.arc(81,40,11,0,Math.PI*2);c.fill();
    c.lineWidth=12;
    c.beginPath();c.moveTo(41,113);c.lineTo(72,79);c.lineTo(78,57);c.lineTo(111,71);
    c.moveTo(74,80);c.lineTo(107,108);c.moveTo(74,57);c.lineTo(51,64);c.lineTo(46,77);c.stroke();
    c.beginPath();c.moveTo(196,74);c.lineTo(326,74);c.lineTo(292,40);
    c.moveTo(326,74);c.lineTo(292,108);c.stroke();
  }
  // In 104127 the arrow is left of the running figure, in 104131 right.
  const exit=texture('hy_safety',384,146,drawExit);
  const turn=texture('hy_safety_corner',384,146,c=>{
    c.translate(384,0);
    c.scale(-1,1);
    drawExit(c);
  });
  f.face(turn,-26.387,-41.428,1.016,.392,.153,Math.PI);
  for(let j=0;j<12;j+=2){
    const y=40-(j+.5)*80/12-1.99;
    f.face(exit,-31.799,-y,.971,.394,.154,Math.PI/2);
    b(0xe5e2de,-31.774,y+.71,1.493,.056,.099,.137);
    b(0xc7c1b8,-31.806,y+.71,1.491,.014,.065,.081);
  }
  for(const [h,c] of [[1.8,0xb12c26],[2.413,0xe6dfcb]]){
    b(c,-26.273,41.446,h,.103,.081,.136);
    b(0xdccac0,-26.273,41.492,h,.049,.018,.054);
  }
  for(const y of [40.79,42.815,44.827])b(joint,-28.85,y,4.013,15.117,.019,.012);
  for(let j=0;j<5;j++){
    const x=-34.83+j*2.96;
    rod(0xf4efe5,[x,42.01,3.977],[x,42.01,4.024],.137,metal);
    rod(0xfffaed,[x,42.01,3.972],[x,42.01,3.982],.113,lamp);
  }
  for(let j=0;j<19;j++){
    const y=39-j*4.36;
    rod(0xe8e5dd,[-33.32,y,3.839],[-33.32,y,3.929],.116,metal);
  }
  b(0xc5bdb1,-35.997,0,4.051,.778,81.55,.057,sheet);
  for(const x of [-32.35,-33.66,-34.98]){
    b(0x3e3937,x,0,4.048,.061,81.51,.059,metal);
  }

  // Two condensers above the parapet, their isolated feet, intake grille,
  // badge and the curved drain hose crossing the stone face in 104049.
  for(const y of [17.845,16.695]){
    for(const s of [-1,1])b(0x646565,-35.473,y+s*.34,4.783,.404,.082,.582,metal);
    b(0xe5e4d9,-35.474,y,5.49,.426,1.047,.849,sheet);
    rod(0xb4b4ac,[-35.68,y+.108,5.496],[-35.731,y+.108,5.496],.373);
    rod(0x292e36,[-35.731,y+.108,5.496],[-35.746,y+.108,5.496],.34,solid);
    rod(0x747578,[-35.748,y+.108,5.496],[-35.763,y+.108,5.496],.067);
    for(let k=-6;k<=6;k++){
      const h=.049*k;
      b(0x6e7070,-35.765,y+.108,5.496+h,.011,2*Math.sqrt(.34**2-h*h),.012,metal);
    }
    b(0x397ebb,-35.697,y-.371,5.793,.018,.226,.105);
    for(const h of [5.55,5.585,5.62])b(0xb3b1aa,-35.697,y-.371,h,.02,.157,.015);
  }
  const drain=[[-35.651,16.318,5.245],[-36.13,16.127,5.21],[-36.39,16.127,5.21],
    [-36.498,16.127,5.087],[-36.498,16.127,4.117],[-36.401,16.127,3.972],[-35.43,16.127,3.972]];
  for(let j=1;j<drain.length;j++)rod(0xd9d5d1,drain[j-1],drain[j],.032,solid);
  for(const y of [36.667,30.0]){
    b(0x252632,-31.988,y,9.505,.066,.051,.708,sheet);
    b(0x2b2b2e,-32.129,y,9.579,.461,.833,.056,sheet,.338);
  }
  for(let i=0;i<=12;i++){
    const y=40-i*80/12;
    b(0x535253,-36.406,y,1.23,.026,.079,.129,metal);
  }
  // East stand, looking west across the track (2EA8073E). Keep the
  // existing ten / five / ten terraces and their actual stair pitch.
  const eastPane=material('hy_glass_track',{color:0x718898,roughness:.21});
  const frame=0x26262d;
  const tints=[0x8395a5,0x667785,0x8ea4ae,0x526174];
  for(const s of [-1,1]){
    // The old square panes sat in front of the masonry. A shallow outer
    // skin allows the long sashes to have genuine jambs and shadowed sills.
    b(0xddd7cb,25.405,32*s,8.46,.19,17.55,8.53,stone);
    b(0xd6d0c5,25.511,28.35*s,8.46,.056,10.22,8.53,stone);
    for(let i=0;i<5;i++){
      const small=i>=3, y=s*[24.97,28.06,31.21,36.08,38.87][i];
      for(let row=0;row<3;row++){
        const w=small?.753:1.262;
        const h=small?.754:row===0?2.28:1.767;
        const z=[5.639,8.333,10.947][row];
        b(frame,25.557,y,z,.099,w,h);
        b(0x986344,25.633,y,z-h*.5,.212,w+.065,.09,metal);
        if(small){
          b(0x443d36,25.611,y,z,.023,w-.08,h-.1);
          for(let k=-2;k<=2;k++)b(0x776e5f,25.643,y,z+k*.112,.066,w-.096,.045,metal);
        }else{
          const cross=z+(row===0?.093:-.319);
          for(const [lo,hi] of [[z-h/2+.056,cross-.025],[cross+.025,z+h/2-.056]]){
            b(tints[(i+row+(lo>z?1:0))%4],25.611,y,(lo+hi)/2,.021,w-.113,hi-lo,eastPane);
          }
          b(0x343336,25.644,y,cross,.074,w,.049,metal);
          for(const r of [-1,1])b(frame,25.632,y+r*(w-.051)/2,z,.082,.051,h,metal);
        }
      }
    }
    // Gold plaques in the pair of door bays, too small to transcribe.
    b(0xaa925f,25.586,29.615*s,5.613,.091,.77,1.428,metal);
    for(const y of [23.76,26.52,29.6,32.65,34.6,37.51,39.88]){
      rod(0xc2b9aa,[25.498,s*y,7.095],[25.646,s*y,7.095],.095,metal);
      rod(0xf2e9d4,[25.646,s*y,7.095],[25.697,s*y,7.095],.073,lamp);
    }
  }
  // High windows above the announcer's canopy.
  for(let i=0;i<8;i++){
    const y=(i-3.5)*4;
    b(frame,25.488,y,11.31,.093,2.89,1.55);
    for(let j=-1;j<=1;j++){
      b(tints[(i+j+1)%4],25.545,y+j*.937,11.31,.038,.88,1.425,eastPane);
    }
    b(frame,25.575,y,11.31,.05,2.89,.05,metal);
  }
  // The visible copper is confined to the vertical piers, with a dark
  // transom and shadow behind the clerestory, not a broad orange ribbon.
  for(let j=0;j<24;j++){
    const y=(j-11.5)*80/24;
    b(0x242430,26.26,y,13.826,.052,3.35,.694);
    b(0x20222a,26.394,y,14.863,.071,2.835,.078,metal);
    b(0x20222a,26.387,y,15.896,.069,3.354,.218);
  }
  for(let j=-12;j<=12;j++){
    b(0x653a30,26.28,j*80/24,14.797,.532,.593,2.676,sheet);
    b(0x854931,26.542,j*80/24,14.797,.039,.488,2.676,sheet);
  }
  b(0x99999d,26.482,0,16.133,2.536,85.273,.088,sheet);
  b(0xbfbec1,26.015,0,12.667,1.541,83.069,.112,sheet);
  for(const [x,span,z,h] of [[28.8,87.6,16.906,.226],[28.45,86.4,16.629,.337],
    [27.75,85.295,16.297,.377],[26.81,83.093,13.045,.799]]){
    b(alu,x,0,z,.073,span,h,sheet);
    b(0x59585e,x+.028,0,z+h*.47,.061,span,.044,metal);
    b(0xe1e1df,x+.033,0,z-h*.474,.047,span,.028,metal);
    for(let i=-23;i<=23;i++)b(joint,x+.042,i*1.744,z,.017,.022,h);
  }
  f.face(fret,26.863,0,13.171,83.081,.254,-Math.PI/2);
  // Slender fascia, truss grid, floodlights and the two speaker clusters.
  b(0xbbb9b6,30.654,0,9.477,.091,33.642,.37,sheet);
  b(0x52545a,30.675,0,9.296,.096,33.638,.051,metal);
  for(let j=-8;j<=8;j++){
    const y=j*2.067;
    b(joint,30.707,y,9.484,.019,.018,.339);
    b(0x35363c,28.124,y,9.311,4.932,.084,.142,metal);
  }
  for(const y of [-16.21,-9.31,-3.11,3.11,9.31,16.21]){
    b(0x525459,30.725,y,9.533,.236,.347,.28,metal);
    b(0xf6f0da,30.858,y,9.533,.033,.256,.169,lamp);
  }
  for(const s of [-1,1]){
    b(0x282930,26.766,s*15.825,8.8,.47,.651,.971,metal);
    for(const z of [8.559,8.974])rod(0x111319,[26.986,s*15.825,z],[27.036,s*15.825,z],.175,solid);
  }

  // Tile courses continue behind the display. Keep the dark screen blank.
  for(let i=1;i<=4;i++)b(0x716b66,26.393,0,2.392+i*.618,.045,32.757,.021);
  b(0x262529,26.453,0,3.867,.161,6.966,2.885,metal);
  b(0x463d38,26.546,0,3.867,.035,6.74,2.682);
  const welcome=texture('hy_track_welcome',2048,112,c=>{
    c.fillStyle='#ad1724';c.fillRect(0,0,2048,112);
    c.fillStyle='#fff6e8';c.font='bold 77px "Microsoft YaHei","PingFang SC",sans-serif';
    const text='福建农林大学欢迎来自五湖四海的新同学！';
    Array.from(text).forEach((letter,i)=>c.fillText(letter,96+i*1856/(text.length-1),59));
  });
  b(0x9a1b22,26.416,0,5.798,.062,31.649,1.279);
  f.face(welcome,26.475,0,5.798,31.632,1.274,-Math.PI/2);
  for(let i=-8;i<=8;i++)b(inox,26.304,i*1.95,5.977,.06,.06,.964,rail);
  b(inox,26.304,0,6.442,.066,31.561,.057,rail);
  for(const [y,w,rows] of [[-32,17.752,10],[0,34.193,5],[32,17.752,10]]){
    for(let j=0;j<rows;j++){
      const x=34.137-.83*j,z=.586+.443*j;
      b(0x192338,x,y,z-.235,.053,w,.437);
      b([0x934433,0x873b2b,0x994731][j%3],x,y,z+.024,.232,w,.163);
      b(0xb26348,x+.113,y,z+.094,.023,w,.026);
    }
  }
  // Four aisle edges frame the two access tunnels. The existing top
  // rails need balusters and raking stringers at the inside half flight.
  for(const s of [-1,1]){
    for(const [y,n] of [[17.61,10],[22.614,20],[41.381,20]]){
      const length=.415*n,rise=.221*n;
      for(let j=0;j<n;j++){
        const x=34.128-.415*j,h=.309+j*.221;
        b(inox,x,y*s,h+.345,.032,.032,.746,rail);
      }
      if(n===10){
        b(granite,34.191-length/2,y*s,.209+rise/2,Math.hypot(length,rise),.182,.345,stone,-Math.atan2(rise,length));
      }
    }
  }
  kit.finish();
}
