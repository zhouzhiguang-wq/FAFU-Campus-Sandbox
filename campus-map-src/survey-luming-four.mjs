import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {identifyPanes} from './survey-light.mjs';
import {bowenBush} from './survey-bowen-leaves.mjs';

// Local origin at the SW wall. The two long wings retained their surveyed
// position when the dormitory was shifted during aerial registration.
const X=79.12352,Z=305.08093,yaw=.18599981,c=Math.cos(yaw),s=Math.sin(yaw);
const corrected=new WeakSet();

export function clearLumingFour(root,detail=false){
  const p=new THREE.Vector3();
  root.traverse(mesh=>{
    const g=mesh.geometry;
    if(!mesh.isMesh||!g||corrected.has(g))return;
    if(!detail){
      let parent=mesh;
      while(parent&&parent.userData.campusId!=='R06')parent=parent.parent;
      if(!parent)return;
    }
    corrected.add(g);
    // The mobile preview batches all finishes into one facade mesh. Cut
    // only triangles belonging entirely to a replaced face, in world metres.
    // Leave the roof, interior gallery, east entrance and north rooms intact.
    const pos=g.attributes.position,idx=g.index,flags=new Uint8Array(pos.count);
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
      const u=(p.x-X)*c+(p.z-Z)*s,v=(p.z-Z)*c-(p.x-X)*s;
      if(p.y<29.73){
        if(v>-.43)flags[i]|=1;
        if(u<.50)flags[i]|=2;
      }
      if(u>57.62&&v>-10.69)flags[i]|=4;
      if(p.y>29.42&&p.y<31.03)flags[i]|=8;
    }
    const at=i=>idx?idx.getX(i):i,n=idx?.count??pos.count,keep=[];
    for(let i=0;i<n;i+=3){
      const a=at(i),b=at(i+1),d=at(i+2);
      const mask=flags[a]&flags[b]&flags[d];
      if(!(mask&3)&&!((mask&4)&&!(mask&8)))keep.push(a,b,d);
    }
    if(keep.length!==n)g.setIndex(keep);
  });
}

const tile=0xe2ded6,stone=0xd7d0c7,rim=0xe4ddd2,steel=0x465059;
const pitch=2.93, lowerBand=6.13, upperBand=26.66;
function finishes(kit){
  // Half-height stone courses remain continuous across piers, reveals,
  // and the corner. Upper floors use the campus mosaic shader.
  const ashlar=kit.material('entry_granite_luming');
  ashlar.customProgramCacheKey=()=>'luming4-grouted';
  ashlar.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 lmJoint;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec3 W=(instanceMatrix*vec4(transformed,1.)).xyz;
      vec2 P=mat2(.982752,-.184929,.184929,.982752)*(W.xz-vec2(79.12352,305.08093));
      vec2 N=mat2(.982752,-.184929,.184929,.982752)*(mat3(instanceMatrix)*normal).xz;
      lmJoint=vec2(abs(N.x)>abs(N.y)?P.y:P.x,W.y)/vec2(.89,.612);
    `);
    shader.fragmentShader='varying vec2 lmJoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 fw=max(fwidth(lmJoint),vec2(.0001));
      vec2 edge=abs(fract(lmJoint+.5)-.5);
      vec2 line=(1.-smoothstep(vec2(.001),fw*.64+.008,edge))*min(vec2(1.),.014/fw);
      diffuseColor.rgb*=1.-.55*max(line.x,line.y);
    `);
  };
  const louvers=kit.texture('lm4_vent',128,512,g=>{
    g.fillStyle='#272a2c';g.fillRect(0,0,128,512);
    for(let j=0;j<32;j++){
      g.fillStyle='#636563';g.fillRect(3,16*j+1,122,9);
      g.fillStyle='#939492';g.fillRect(3,16*j+1,122,2);
    }
  });
  const grille=kit.texture('lm4_grille',256,384,g=>{
    g.fillStyle='#b6bab8';
    for(let i=0;i<11;i++)g.fillRect(10+i*23,0,3,384);
    for(const h of [82,175,253])g.fillRect(0,h,256,4);
    g.fillRect(124,82,6,302);
  },{alphaTest:.36,side:THREE.DoubleSide});
  const curtain=kit.texture('lm4_drape',256,384,g=>{
    for(let i=0;i<256;i++){
      const v=Math.floor(165+32*Math.cos(i*.38)+14*Math.sin(i*.22));
      g.fillStyle='rgb('+v+','+v+','+(v+12)+')';
      g.fillRect(i,0,1,381+2*Math.sin(i*.47));
    }
  });
  const rail=kit.texture('lm4_balustrade',256,144,g=>{
    g.fillStyle='#465059';
    for(let i=0;i<6;i++)g.fillRect(0,8+i*25,256,4);
    for(const x of [1,251])g.fillRect(x,0,4,144);
  },{alphaTest:.28,side:THREE.DoubleSide});
  return {
    ceramic:kit.material('dorm_wall'),ashlar,rail,grille,curtain,louvers,
    glass:kit.material('lm4_glass',{opacity:.94}),
    guard:kit.material('lm4_smoke',{transparent:true,opacity:.38,depthWrite:false,roughness:.25,side:THREE.DoubleSide}),
    metal:kit.metal
  };
}

// One uninterrupted bay at the western end, then eight paired loggias
// flanking black ventilation stacks (161006, 161113). The first two floors
// have pale stone slabs and steel safety grilles.
function elevation(f,m,from,to,pairs,single,endSlit){
  const {box,face}=f;
  const modules=[[single,1.83,'single']];
  for(const x of pairs){
    modules.push([x-1.49,1.39,'balcony'],[x,1.148,'vent'],[x+1.49,1.39,'balcony']);
  }
  const centers=[...pairs,single].sort((a,b)=>a-b);
  for(let i=1;i<centers.length;i++){
    const left=centers[i-1]+(centers[i-1]===single ? .915:2.185);
    const right=centers[i]-(centers[i]===single ? .915:2.185);
    for(const u of [.235,.765])modules.push([left+(right-left)*u,.664,'slit']);
  }
  if(endSlit)modules.push([endSlit,.646,'slit']);
  modules.sort(([a],[b])=>a-b);
  for(const [lo,hi,front,col,mat] of [[0,lowerBand,.236,stone,m.ashlar],[lowerBand,29.52,.135,tile,m.ceramic]]){
    const fill=(a,b,y0,y1)=>{
      if(b>a&&y1>y0)box(col,(a+b)/2,(front-1.15)/2,(y0+y1)/2,b-a,1.15+front,y1-y0,mat);
    };
    let start=from;
    for(const [x,w,kind] of modules){
      const a=x-w/2,b=x+w/2;
      fill(start,a,lo,hi);
      start=b;
      let last=lo;
      for(let floor=lo===0?0:2;floor<(lo===0?2:10);floor++){
        const base=.31+floor*pitch, low=floor<2;
        const bottom=kind==='slit'?base+(low?1.67:1.75):floor===0?1.24:base+.14;
        const top=base+(kind==='slit'?2.554:2.683);
        const y=(top+bottom)/2,h=top-bottom;
        fill(a,b,last,bottom);last=top;
        if(kind==='slit'){
          box(0x262631,x,front-.163,y,w,.097,h);
          box(0x454453,x,front-.1,y,w-.075,.032,h-.074,m.glass);
          box(steel,x,front-.062,y,.025,.04,h,m.metal);
        }else if(kind==='vent'){
          box(0x282b2b,x,front-.15,y,w,.161,h);
          face(m.louvers,x,front-.06,y,w-.046,h-.046);
        }else{
          // An actual recess, with a ceiling, side reveals and a glass
          // guard set back from the projecting sill.
          box(0x2b2e34,x,-1.104,y,w,.12,h);
          box(0x303d46,x,-1.032,y,w-.14,.02,h-.166,m.glass);
          box(steel,x,-.995,y,.049,.044,h,m.metal);
          box(rim,x,front+.018,bottom-.024,w+.185,.264,.112,mat);
          if(floor>0){
            box(0x86a4b0,x,front-.104,bottom+.48,w-.036,.022,.885,m.guard);
            face(m.rail,x,front-.074,bottom+.48,w-.028,.929);
            box(steel,x,front-.073,bottom+.963,w,.055,.049,m.metal);
          }
          if(low)face(m.grille,x,front-.035,y,w-.036,h);
          if(kind==='single'&&[5,6,8].includes(floor)){
            face(m.curtain,x,-.129,y,w-.045,h-.018);
          }
        }
      }
      fill(a,b,last,hi);
    }
    fill(start,to,lo,hi);
  }
}

// IMG_155832 shows the vertical English line to the left of the name.
// Use a separate number circle so it does not depend on circled-glyph fonts.
function towerMark(kit){
  return kit.texture('lm4_gilt',384,1200,g=>{
    g.shadowColor='#57402b';g.shadowOffsetX=4;g.shadowOffsetY=5;g.shadowBlur=4;
    const dye=g.createLinearGradient(66,0,284,0);
    dye.addColorStop(0,'#a17b45');dye.addColorStop(.54,'#e3c087');dye.addColorStop(1,'#ac864f');
    g.fillStyle=g.strokeStyle=dye;
    g.font='bold 226px "KaiTi","STKaiti","FangSong",serif';
    [...'鹿鸣苑'].forEach((t,i)=>g.fillText(t,228,152+i*297,231));
    g.beginPath();g.arc(210,1051,90,0,Math.PI*2);g.lineWidth=13;g.stroke();
    g.font='bold 143px Georgia,serif';g.fillText('4',210,1050);
    g.translate(50,453);g.rotate(Math.PI/2);
    g.font='bold 48px Georgia,serif';g.fillText('LUMING STUDENT DORMITORY',0,0,830);
  },{alphaTest:.22,roughness:.41,metalness:.37});
}

function wings(kit,f,w,m){
  const {box}=f;
  // Tower on each western corner. Shallow slate hip over a projecting
  // white cap, unlike the open-frame crown next to the eastern entrance.
  const slate=kit.material('dorm_roof');
  const hip=new THREE.CylinderGeometry(.35,.707,1,4,1,true,Math.PI/4);
  for(const z of [-4.93,-39.23]){
    box(tile,1.68,z,16.15,3.63,9.812,32.30,m.ceramic);
    box(rim,1.69,z,32.45,5.83,11.94,.34);
    f.shape(hip,0x4c627a,1.69,z,33.12,5.72,11.78,1.006,slate);
    box(rim,1.69,z,33.64,2.86,5.88,.157);
  }
  const pane=(frame,x,v,y,width,h)=>{
    frame.box(0x25272f,x,v,y,width,.09,h);
    frame.box(0x393647,x,v+.055,y,width-.078,.018,h-.078,m.glass);
    frame.box(steel,x,v+.087,y,.034,.047,h,m.metal);
  };
  for(const [start,end,win] of [[0,9.85,8.12],[34.3,44.17,35.76]]){
    for(const [lo,hi,col,mat,v] of [[0,lowerBand,stone,m.ashlar,.31],[lowerBand,32.28,tile,m.ceramic,.24]]){
      w.box(col,(start+end)/2,v-.28,(lo+hi)/2,end-start,.56,hi-lo,mat);
    }
    for(let floor=0;floor<11;floor++)
      pane(w,win,floor<2 ? .323:.255,1.961+floor*pitch,1.35,1.068);
  }
  w.face(towerMark(kit),40.02,.288,21.786,2.54,7.96);
  // Rebuilt southeast stair core. The lift lobby at the back still uses
  // its independently surveyed original model and ramp.
  box(tile,65.25,-4.9,15.78,3.68,10.016,31.56,m.ceramic);
  box(stone,65.25,-4.9,3.064,3.932,10.18,6.128,m.ashlar);
  box(rim,65.25,-4.9,31.604,4.38,10.65,.22);
  for(const dx of [-1.54,1.54]){
    for(const z of [-9.478,-6.4,-3.4,-.322])box(tile,65.25+dx,z,32.38,.35,.36,1.418);
    for(const y of [31.973,32.413])box(rim,65.25+dx,-4.9,y,.231,9.65,.136);
  }
  for(const z of [-9.478,-.322]){
    for(const y of [31.973,32.413])box(rim,65.25,z,y,3.26,.231,.136);
  }
  box(rim,65.25,-4.9,33.117,5.81,12.104,.276);
  box(0xcccac2,65.25,-4.9,33.292,5.486,11.78,.089);
  const east=f.at(67.09,0,0),e=kit.frame(east.x,east.z,yaw-Math.PI/2);
  for(let i=0;i<2;i++)pane(e,7.382,.14,2.08+i*2.225,2.014,1.354);
  e.box(steel,7.382,.021,18.703,2.092,.102,24.982,m.metal);
  for(let i=0;i<17;i++)for(let j=-1;j<=1;j++){
    e.box(0x516874,7.382+j*.68,.083,6.948+1.466*i,.641,.017,1.427,m.glass);
  }
  // Small half-landing windows run continuously up both south corners.
  for(const [a,b,n,x] of [[0,3.51,18,1.71],[63.47,67.15,17,65.29]]){
    const top=n===18?32.27:31.52;
    box(stone,(a+b)/2,-.307,lowerBand/2,b-a,1.26,lowerBand,m.ashlar);
    box(tile,(a+b)/2,-.374,(lowerBand+top)/2,b-a,1.206,top-lowerBand,m.ceramic);
    for(const h of [1.954,3.674,5.267])pane(f,x,.357,h,1.617,1.01);
    for(let j=0;j<n;j++)pane(f,x,.257,6.907+1.465*j,1.542,.934);
  }
  for(const [h,t,d] of [[.713,.127,.49],[1.14,.128,.49],[lowerBand-.207,.14,.46],[lowerBand+.052,.133,.59],[upperBand-.096,.112,.44],[upperBand+.082,.154,.60]]){
    for(const [side,a,b] of [[f,-.44,67.43],[w,-.38,44.602],[e,-.306,10.069]]){
      side.box(rim,(a+b)/2,.171,h,b-a,d,t,m.ashlar);
    }
  }
}

// Sparse young shrubs in the strip between the wall and the yellow kerb.
// Branches and open crowns leave the ground-floor openings visible.
function border(kit,f){
  const bush=bowenBush(kit,f);
  const xPositions=[1.9,4.16,6.24,8.39,10.7,12.85,15,17,19.14,21.35,23.42,25.62,27.74,29.9,
    32.14,34.2,36.26,38.38,40.44,42.35,44.64,46.56,48.63,50.86,52.83,55.04,57.11,59.23,61.54,63.4,65.62];
  xPositions.forEach((x,i)=>{
    const z=1.204+.059*Math.cos(i*3),h=1.19+.209*Math.cos(i*1.937);
    for(let j=0;j<3;j++){
      const a=i+j*2.1,dx=.239*Math.cos(a),dz=.218*Math.sin(a);
      const y=h*(j===1?1:.735+.126*Math.sin(a));
      f.tube(0x695749,[x,z,.08],[x+dx,z+dz,y],.014,kit.solid);
      bush([0x456128,0x405724,0x364e24][j],x+dx,z+dz,y,.188,.175,.256,a);
    }
  });
}

export function addLumingFour(scene,materials){
  const kit=parts(scene,materials,'鹿鸣苑④ · 南门阳台、楼梯塔及沿墙绿带');
  const f=kit.frame(X,Z,yaw),corner=f.at(0,-44.17,0);
  const west=kit.frame(corner.x,corner.z,yaw+Math.PI/2);
  const m=finishes(kit);
  elevation(f,m,3.51,63.47,[10.37,17.411,24.452,31.493,38.534,45.575,52.616,59.657],4.58,62.633);
  elevation(west,m,9.85,34.3,[12.296,19.539,26.782],33.01);
  // Shelving just behind the glass and drying rails deeper inside the
  // western stacks can be distinguished in the two close street shots.
  for(const [x,level] of [[8.88,7],[11.86,7],[15.921,7],[22.962,7],[25.942,7],
    [30.003,7],[32.983,7],[37.044,7],[44.085,7],[47.065,7],[51.126,7],
    [15.921,5],[22.962,5],[25.942,5],[30.003,5],[32.983,5],[44.085,5]]){
    const y=.45+(level-1)*pitch;
    for(const u of [-.318,.318])f.box(0xbcb6a9,x+u,-.17,y+.741,.026,.027,1.482,m.metal);
    for(const h of [.51,.993,1.48])f.box(0xc8c8b9,x,-.345,y+h,.659,.38,.028,m.metal);
  }
  for(const x of [8.88,11.86,15.921,18.901,22.962,25.942,30.003,32.983]){
    for(const level of (x<12?[3,4,5,6,7,8,9]:[3,4,5,6])){
      const y=.45+(level-1)*pitch;
      f.box(steel,x,-.65,y+2.065,1.385,.019,.019,m.metal);
      for(let k=0;k<5;k++){
        const phase=2*x+level*1.82+k*4.23;
        const height=.68+.19*Math.cos(phase);
        const cloth=[0x686276,0x3f4955,0xd3d1c5,0x9e978f,0x394148][(level+k+Math.floor(x))%5];
        f.box(cloth,x-.447+k*.216,-.65,y+2-height/2,.085,.366,height,kit.solid,.21*Math.sin(phase));
      }
    }
  }
  wings(kit,f,west,m);
  border(kit,f);
  kit.finish();
  for(const mesh of kit.root.children){
    if(mesh.material.transparent||mesh.material===m.glass)mesh.castShadow=false;
    identifyPanes(mesh);
    mesh.userData.campusFeature='R06';
  }
  return kit.root;
}
