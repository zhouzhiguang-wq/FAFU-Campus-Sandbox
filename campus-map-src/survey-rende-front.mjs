import * as THREE from 'three';
import { parts } from './survey-parts.mjs';
import { identifyPanes } from './survey-light.mjs';

// West elevation seen from the rear lawn (105040) and the bend (105109).
// Horizontal x follows the facade towards the south. Depth increases west.
// The new stone returns enclose the old panels, including the upper fins.
// Leave the original roof, lettering, adjacent faces and bridge lighting intact.
function elevation(scene,materials,name,angle){
  const kit=parts(scene,materials,name);
  const f=kit.frame(-108.3046,-71.974,angle);
  const {box,face,tube}=f;
  const granite=kit.material('hy_granite_rende',{roughness:.79});
  const frame=kit.material('rende_trim',{metalness:.31,roughness:.48});
  const pane=kit.material('entry_glass_rende',{color:0xabbecf});
  const darkPane=kit.material('hy_glass_rende',{color:0x8492a3});
  const grout=0x877e79,ink=0x242630,iron=0x373639,shadow=0x191d22;
  const sand=0xd3c9c1,pale=0xded6cb,muted=0xad9f95;
  const cool=[0xbadcf4,0xafcdea,0x9dbedd,0xb7d0df,0xa4c7df];
  const low=[0x5d6973,0x677389,0x516473,0x617f92,0x556575];
  let seed=105109;
  const rand=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;

  // Use narrow recessed joints between panels. Keep the stone grid aligned
  // to window reveals even on the two projecting ends of the tower.
  function stone(x,d,y0,y1,w,n,rows,col=sand,depth=.145){
    const h=y1-y0,dx=w/n,dy=h/rows;
    box(grout,x,d-depth/2-.037,y0+h/2,w,depth,h);
    const tint=new THREE.Color(col);
    for(let j=0;j<rows;j++)for(let k=0;k<n;k++){
      const color=tint.clone().multiplyScalar(.963+.074*rand());
      box(color,x+dx*(k-(n-1)/2),d-.024,y0+dy*(j+.5),dx-.024,.048,dy-.022,granite);
    }
  }

  function band(x,d,y,w,h,depth){
    box(0x857973,x,d-depth/2,y-h/2-.026,w,depth,.064);
    box(0xc4b7ac,x,d-depth/2,y,w,depth,h,granite);
    box(pale,x,d-depth/2+.052,y+h/2-.012,w+.081,depth+.119,.085,granite);
    box(0xb5aaa2,x,d-depth/2+.035,y-h/2+.025,w+.045,depth+.076,.085,granite);
    const n=Math.round(w/1.36);
    for(let i=1;i<n;i++)box(grout,x-w/2+i*w/n,d+.002,y,.026,.012,h-.10);
  }

  // Curtain panels alternate tall panes and shorter spandrels. Each
  // photographed top-hung sash rotates about its upper edge.
  function curtain(x,d,y0,y1,w,n,rows,opens=[],base=false){
    const dx=w/n,h=y1-y0;
    const weights=Array.from({length:rows},(_,j)=>rows>=20?[1.16,.95,.89][j%3]:1);
    const unit=h/weights.reduce((a,b)=>a+b,0);
    box(shadow,x,d-.092,y0+h/2,w+.098,.142,h+.08);
    for(let i=0;i<=n;i++)box(ink,x-w/2+i*dx,d+.012,y0+h/2,
      i===0||i===n ? .062 : .037,.086,h+.045,frame);
    let y=y0;
    for(let j=0;j<rows;j++){
      const dy=unit*weights[j];
      box(iron,x,d+.022,y,w,.071,.045,frame);
      for(let i=0;i<n;i++){
        const u=x+(i-(n-1)/2)*dx;
        const shade=base?low:cool;
        const tint=shade[Math.floor(rand()*shade.length)];
        const mat=base?darkPane:pane;
        if(opens.some(([col,row])=>col===i&&row===j)){
          const a=-.271,c=Math.cos(a),s=Math.sin(a);
          const z=d+.034-dy*s/2;
          box(ink,u,z,y+dy*(1-c/2),dx-.012,.067,dy-.019,frame,0,a);
          box(0xe3f1ff,u,z+.046,y+dy*(1-c/2),dx-.086,.025,dy-.095,pane,0,a);
          for(const sign of [-1,1])tube(iron,[u+sign*dx*.42,d,y+dy*.14],
            [u+sign*dx*.42,z-.44*dy*s,y+dy*.18],.015);
        }else{
          box(tint,u,d+.004,y+.5*dy,dx-.031,.025,dy-.033,mat);
        }
      }
      y+=dy;
    }
    box(iron,x,d+.022,y1,w,.071,.048,frame);
  }

  function grille(x,d,y,w,h,n){
    box(0x14161a,x,d,y,w,.095,h);
    for(let i=0;i<n;i++)box(0x544d48,x,d+.067,y+(i+.5-n/2)*h/n,w-.038,
      .085,h/n*.52,frame,0,-.25);
  }
  function sash(x,d,y,w,h,louver=false){
    const width=w-.15,height=h-.16;
    box(shadow,x,d-.052,y,w+.055,.125,h+.03);
    box(0x303237,x,d+.021,y,w,.051,h,frame);
    const z=d+.065,dy=height*.716;
    if(louver)grille(x,z,y+dy*.5,width,height-dy,6);
    else box(0xa1b6cc,x,z,y+dy*.5,width,.025,height-dy-.027,darkPane);
    for(const sign of [-1,1]){
      const color=low[Math.floor(rand()*low.length)];
      box(color,x+sign*width*.25,z,y-(height-dy)*.5,width/2-.032,.024,dy-.028,darkPane);
    }
    box(0xc3b7a9,x,d+.051,y-h/2-.036,w+.087,.245,.088,granite);
  }

  function finish(){
    kit.finish();
    for(const mesh of kit.root.children)if(mesh.material===pane||mesh.material===darkPane)identifyPanes(mesh);
  }
  return {box,face,tube,stone,band,curtain,grille,sash,granite,frame,
    grout,iron,shadow,sand,pale,muted,finish,kit};
}

export function addRendeFront(scene,materials){
  const {kit,box,face,tube,stone,band,curtain,grille,sash,granite,frame,
    grout,iron,sand,pale,muted,finish}=elevation(scene,materials,
      '仁德楼 · 西侧幕墙、石材与入口',Math.PI/15+Math.PI/2);
  const gridBase=9.95,gridStep=2.974;
  // Continuous backing hides the generic west curtain. The dark strips next to
  // the two wings sit farther back than the central stone piers.
  box(0x827771,0,15.04,23.76,40.98,1.62,27.78,granite);
  for(const s of [-1,1]){
    // Narrow punched windows and the return of the recessed shaft.
    const stripX=s*5.77;
    box(0x635952,stripX,15.872,23.35,5.78,.088,26.9);
    for(const [center,w] of [[3.38,.95],[5.96,.8],[8.24,.43]]){
      stone(s*center,16.061,gridBase,36.7,w,1,36);
    }
    for(let j=0;j<9;j++){
      const h=gridBase+j*gridStep;
      for(const [center,w] of [[4.71,1.69],[7.201,1.62]]){
        const x=s*center,shade=center>6&&s<0;
        stone(x,15.971,h+1.76,h+gridStep,w,2,2,shade?0xa0928b:muted,.085);
        sash(x,15.989,h+.879,w-.105,1.69,shade);
      }
    }

    // Main corner piers. A band separates the top pair of panes from the
    // long vertical strip below. Stone returns cover the exposed sides.
    const cx=s*14.42;
    box(0xbcb2a9,cx,15.935,23.85,12.18,.688,27.96,granite);
    stone(s*10.69,16.389,gridBase,34.08,4.56,4,33);
    stone(s*18.42,16.389,gridBase,34.08,4.18,4,33);
    curtain(s*14.65,16.35,10.04,33.97,3.31,2,24,
      s<0 ? [[0,19],[1,19],[1,22]] : [[1,22]]);
    band(cx,16.523,34.33,12.26,.49,.95);
    stone(s*10.69,16.389,34.62,37.48,4.56,4,4);
    stone(s*18.42,16.389,34.62,37.48,4.18,4,4);
    stone(s*14.65,16.389,34.62,35.01,3.35,3,1);
    curtain(s*14.65,16.337,35.03,36.98,3.28,2,1);
    stone(s*14.65,16.389,36.99,37.48,3.35,3,1);
    band(cx,16.538,37.665,12.3,.36,1.99);
    box(sand,s*20.545,15.56,23.78,.12,1.62,27.66,granite);
    for(let j=1;j<37;j++){
      const h=gridBase+.745*j;
      box(grout,s*20.612,15.56,h,.015,1.62,.025);
      box(grout,s*8.318,16.094,h,.022,.369,.025);
    }
  }
  curtain(0,16.015,gridBase,33.437,5.79,5,24,
    [[1,10],[3,10],[3,13],[1,16],[3,16]]);
  stone(0,16.069,33.46,34.93,5.8,5,2,muted);
  curtain(0,16.015,34.97,36.48,5.79,5,1);
  band(0,16.18,36.99,16.75,.55,.86);
  band(0,16.255,37.415,16.76,.28,.95);

  // Two-storey stone plinth. The central glazing continues behind the
  // sheltered double doors. Only the southern bay has the metal intake.
  box(0x92877f,0,17.778,4.588,41.07,.634,9.18);
  const columns=[[3.436,1.067],[5.982,.814],[8.17,.574]];
  for(const s of [-1,1]){
    for(const [x,w] of columns)stone(s*x,18.24,.036,9.12,w,1,11,pale,.181);
    for(const [x,w] of [[4.757,1.585],[7.134,1.483]]){
      stone(s*x,18.175,.036,2.01,w,2,3,muted,.075);
      stone(s*x,18.175,4.38,6.698,w,2,3,muted,.075);
      sash(s*x,18.193,3.188,w-.083,2.32,true);
      sash(s*x,18.193,7.895,w-.083,2.325,x>6);
    }
    box(0xad9e93,s*14.5,18.328,4.566,12.15,.602,9.132,granite);
    stone(s*10.69,18.76,.02,9.12,4.56,4,11,pale,.146);
    stone(s*18.42,18.76,.02,9.12,4.18,4,11,pale,.146);
    stone(s*14.65,18.76,.02,.875,3.36,3,1,sand);
    if(s>0){
      grille(14.65,18.742,3.106,3.31,4.427,36);
      box(iron,14.65,18.85,3.11,.064,.074,4.46,frame);
      grille(11.82,18.772,4.88,1.067,.723,7);
      curtain(14.65,18.71,5.35,9.07,3.31,2,4,[],true);
    }else{
      curtain(-14.65,18.71,.88,9.07,3.31,2,8,[[0,6],[1,6]],true);
    }
    box(sand,s*20.561,16.695,4.563,.055,3.862,9.126,granite);
    for(let j=1;j<11;j++)box(grout,s*20.598,16.695,.83*j,.019,3.862,.026);
    box(0xa0978f,s*14.5,18.712,.116,12.21,.199,.221,granite);
  }
  band(0,18.944,9.521,41.28,.76,4.93);
  // The regular horizontal grid at the entrance has a lower central pair
  // of glazed leaves with a red-and-white strip and a round emblem above.
  curtain(0,18.231,3.86,9.073,5.789,5,5,[],true);
  for(const s of [-1,1]){
    curtain(s*2.452,18.232,.895,3.855,.865,1,3,[],true);
    box(iron,s*2,18.31,2.354,.109,.151,3.021,frame);
  }
  curtain(0,18.312,.873,3.855,3.93,4,1,[],true);
  box(iron,0,18.319,3.865,4.09,.124,.113,frame);
  for(const s of [-1,1]){
    tube(0xb6b5ae,[s*.132,18.424,1.638],[s*.132,18.424,2.631],.021);
    for(const h of [1.684,2.584])tube(0x8d928e,[s*.132,18.34,h],[s*.132,18.424,h],.02);
  }
  for(const x of [-1.47,-.49,.49,1.47]){
    box(0x9b2232,x,18.376,2.168,.936,.019,.22);
    for(const h of [2.024,2.31])box(0xe6e3df,x,18.378,h,.936,.019,.041);
  }
  // Ring and central relief only. The small print cannot be read in 105109.
  const medallion=kit.texture('rende_door_relief',256,256,g=>{
    function circle(r,fill){
      g.fillStyle=fill;g.beginPath();g.arc(128,128,r,0,Math.PI*2);g.fill();
    }
    circle(127,'#23403a');circle(119,'#e5e7d5');
    g.strokeStyle='#254f48';g.lineWidth=8;g.beginPath();
    g.arc(128,128,97,-.42,3.74);g.stroke();
    g.lineWidth=17;g.beginPath();g.moveTo(181,69);
    g.bezierCurveTo(196,166,91,193,103,116);
    g.bezierCurveTo(109,76,151,77,138,123);g.stroke();
    g.lineWidth=7;g.strokeStyle='#9a6759';g.beginPath();
    g.arc(128,128,78,-.24,3.31);g.stroke();
    for(let i=0;i<7;i++){
      const a=3.74+i*.304;
      g.fillStyle='#23403a';g.beginPath();
      g.arc(128+96*Math.cos(a),128+96*Math.sin(a),6,0,Math.PI*2);g.fill();
    }
  },{alphaTest:.5});
  face(medallion,0,18.323,4.478,.794,.794);
  box(0xb16f33,6.035,18.272,2.92,.375,.055,.164,frame);

  // Short run of steps, with solid side cheeks continuing into the landing.
  const start=18.41,landing=18.726,end=20.12;
  box(sand,0,(start+landing)/2-.147,.43,6.96,landing-start+.327,.86,granite);
  for(let i=0;i<6;i++){
    const d=landing+(end-landing)*(i+1)/6;
    const h=.824-.116*i;
    box(0xb9a99a,0,(landing+d)/2,h-.058,6.33,d-landing,.116,granite);
    box(0xe0d1c4,0,d,h-.012,6.34,.033,.037,granite);
  }
  box(0xb6a79a,0,(landing+end)/2,.116,6.31,end-landing,.232,granite);
  for(const s of [-1,1]){
    for(let i=0;i<7;i++){
      const d=end-(i+.5)*.259;
      box(sand,s*3.318,d,.265+.063*i,.354,.255,.53+.126*i,granite);
    }
    box(pale,s*3.318,19.21,.978,.377,1.99,.103,granite,0,.446);
    box(0x706757,s*3.318,19.21,1.042,.044,1.983,.035,frame,0,.446);
  }
  finish();
}

// Equipment side seen in 105200. The central curtain has seven bays here,
// rather than the five on the entrance elevation. Widths are in local metres.
export function addRendeService(scene,materials){
  const {kit,box,face,tube,stone,band,curtain,grille,sash,granite,frame,
    grout,iron,sand,pale,muted,finish}=elevation(scene,materials,
      '仁德楼 · 南侧竖窗、后勤门及机组',Math.PI/15);
  const base=9.95,step=2.974;
  box(0x8b8079,0,20.849,23.75,29.89,.626,27.57,granite);
  for(const s of [-1,1]){
    for(const [center,w] of [[3.624,.614],[5.481,.513],[7.294,.602]]){
      stone(s*center,21.679,base,36.7,w,1,36,sand,.59);
    }
    for(let j=0;j<9;j++){
      const h=base+j*step;
      for(const center of [4.58,6.364]){
        const x=s*center;
        stone(x,21.263,h+1.76,h+step,1.27,2,2,muted,.11);
        sash(x,21.259,h+.879,1.244,1.69);
      }
    }
    // Join the projecting corner bays to the step in the western plinth.
    const end=s<0?16.39:14.93,w=end-7.59,cx=s*(end-w/2);
    box(0xb3a89e,cx,20.918,23.771,w,1.564,27.81,granite);
    const d=21.808;
    for(const [left,right] of [[7.59,10.234],[12.736,end]]){
      const n=Math.round((right-left)/.995),x=s*(left+right)/2;
      stone(x,d,base,34.08,right-left,n,33);
      stone(x,d,34.62,37.48,right-left,n,4);
    }
    curtain(s*11.485,21.758,10.03,33.985,2.46,2,24,
      s>0 ? [[0,6],[1,10],[0,13],[1,18],[1,22]] : [[0,3],[1,3],[0,6],[1,6],[1,17]]);
    band(cx,21.879,34.33,w+.064,.49,1.392);
    stone(s*11.485,d,34.62,35.01,2.51,3,1);
    curtain(s*11.485,21.757,35.03,36.98,2.46,2,1);
    stone(s*11.485,d,36.99,37.48,2.51,3,1);
    band(cx,21.864,37.665,w+.068,.36,1.368);
    for(let j=1;j<37;j++){
      const h=base+.745*j;
      box(grout,s*(end+.006),21.122,h,.027,1.33,.027);
      box(grout,s*7.584,21.471,h,.024,.407,.023);
    }
  }
  curtain(0,21.267,base,33.437,6.573,7,24,
    [[1,3],[5,3],[3,6],[1,9],[3,9],[1,12],[5,12],[1,18],[3,21],[5,21]]);
  stone(0,21.316,33.46,34.93,6.615,7,2,muted);
  curtain(0,21.267,34.97,36.48,6.573,7,1);
  band(0,21.704,36.99,15.2,.55,1.177);
  band(0,21.723,37.415,15.22,.28,1.31);

  // Plant room and lower window band. Old relief projects as far as
  // 21.88 m. Keep backing panels and the dark glazing reveals in front.
  box(0xa29284,0,21.409,4.553,29.764,.94,9.08,granite);
  for(const s of [-1,1]){
    const end=s<0?18.76:14.93;
    const cx=s*(7.59+end)/2,w=end-7.59;
    box(0xc9bfb4,cx,21.165,4.575,w,1.436,9.14,granite);
    for(const [left,right] of [[7.59,10.234],[12.736,end]]){
      stone(s*(left+right)/2,21.94,.021,9.116,right-left,
        Math.round((right-left)/1.022),11,pale,.078);
    }
    stone(s*11.485,21.94,.021,1.342,2.514,3,2);
    curtain(s*11.485,21.919,1.385,9.086,2.452,2,9,[],true);
    for(let j=1;j<11;j++)box(grout,s*(end+.009),21.24,.83*j,.024,1.313,.027);
    for(const [x,width] of [[3.624,.614],[5.481,.513],[7.294,.602]]){
      stone(s*x,21.957,4.971,9.12,width,1,5,pale);
    }
    for(const x of [4.58,6.364]){
      stone(s*x,21.933,4.971,6.68,1.288,2,2,muted);
      sash(s*x,21.95,7.881,1.244,2.233,true);
    }
    stone(s*5.47,21.939,.02,4.96,4.245,4,6,pale);
  }
  band(-1.895,21.971,9.538,34.119,.76,1.597);
  curtain(0,21.907,5.018,9.067,6.597,7,4,[],true);
  curtain(.621,21.912,.513,4.995,3.11,3,4,[],true);
  stone(0,21.941,.017,.494,6.63,6,1);

  stone(-3.161,21.958,.51,5.018,.308,1,5,pale);
  stone(2.769,21.953,.51,5.018,1.16,1,5,pale);
  function utilityDoor(x,w){
    const split=w>1.85,leaves=split?2:1;
    box(iron,x,21.979,1.97,w+.081,.048,3.264,frame);
    const dx=w/leaves;
    for(let i=0;i<leaves;i++){
      const center=x+(i-(leaves-1)/2)*dx;
      box(0xe2deca,center,22.028,1.968,dx-.035,.056,3.173,frame);
      box(0x9c9586,center,22.06,.471,dx-.036,.021,.177,frame);
      const grip=split ? x+.139*(i?1:-1) : x+w*.306;
      box(0x4c4a42,grip,22.081,1.835,.047,.067,.118,frame);
      box(0x524e4c,grip,22.135,1.9,.216,.072,.047,frame);
    }
    grille(x,22.005,4.223,w+.042,1.206,9);
    box(0xb49a65,x,22.13,3.875,.407,.045,.154,frame);
    box(0xbeb19c,x,22.157,.21,w+.128,.812,.287,granite);
  }
  utilityDoor(-1.967,2.034);
  utilityDoor(-4.533,1.383);
  utilityDoor(6.789,1.226);
  // The small signs are represented by their plates only, as the characters
  // are unresolved in this view.
  for(const x of [-2.86,-2.623,-2.385,-2.147])box(x===-2.623?0x95acad:0xb0a69c,x,22.071,2.71,.159,.014,.203);
  box(0xeeece4,-2.576,22.071,2.502,.295,.014,.122);
  box(0x997947,-3.544,21.981,2.128,.511,.058,.371,frame);
  box(0xb2262a,-3.545,22.109,.44,.429,.298,.736,frame);
  const fire=kit.texture('rende_extinguisher',256,448,g=>{
    g.fillStyle='#af222a';g.fillRect(0,0,256,448);
    g.fillStyle='#fff5ed';g.font='bold 38px "Microsoft YaHei",sans-serif';
    g.fillText('灭火器箱',128,88);g.fillText('火警119',128,306);
    g.fillRect(57,124,142,5);
  });
  face(fire,-3.545,22.265,.44,.414,.72);
  box(0x712324,-3.38,22.263,.48,.028,.016,.091,frame);
  curtain(-6.386,21.99,2.105,4.017,1.436,2,1,[],true);
  for(const x of [-6.386,4.869]){
    grille(x,22.032,4.542,1.447,.949,7);
  }
  grille(4.869,22.007,2.971,1.46,2.092,21);
  grille(-9.211,21.968,3.692,1.928,1.603,11);
  grille(9.189,21.968,3.702,.792,.685,6);
  for(const x of [-9.211,8.118]){
    box(0x524f49,x,22.029,1.65,1.03,.185,1.692,frame);
    box(0xccb783,x,22.13,1.65,.943,.036,1.571,frame);
    box(0x82644d,x+.286,22.151,1.56,.052,.055,.146,frame);
  }
  // Three visible condensers. The western machine is mounted on brackets.
  for(const [x,h] of [[-6.334,1.244],[2.29,.654],[12.389,.634]]){
    const d=22.148;
    box(0xbcb7ac,x,d,h,1.317,.489,.983,frame);
    box(0x3f4240,x,d+.245,h,.937,.036,.869,frame);
    tube(0x212525,[x,d+.263,h],[x,d+.291,h],.401);
    tube(0x838579,[x,d+.275,h],[x,d+.301,h],.092);
    for(let i=-8;i<=8;i++){
      box(0xb3aea6,x,d+.314,h+i*.05,.935,.018,.012,frame);
      box(0xb3aea6,x+i*.053,d+.316,h,.013,.018,.857,frame);
    }
    for(const sign of [-1,1]){
      box(iron,x+sign*.461,d,h-.521,.091,.537,.065,frame);
      if(h>1)tube(iron,[x+sign*.461,21.954,h-1.014],[x+sign*.461,d+.218,h-.552],.025);
    }
  }
  box(sand,-.157,22.143,.049,17.821,.782,.131,granite);
  for(const x of [-5.576,5.592])tube(0xafa58d,[x,21.389,9.081],[x,21.389,9.156],.152);
  finish();
}
