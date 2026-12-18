import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {identifyPanes} from './survey-light.mjs';
import {wing,level,deck,upperFloor} from './survey-minxue-shell.mjs';
import {southCourt} from './survey-minxue-court.mjs';
import {middleFront} from './survey-minxue-middle.mjs';

const PI=Math.PI, light=0xe7e3de, cream=0xe0d9cf, dark=0x263032, steel=0xb5baba;

// Fixed physical tile pitch. Project in the building's frame so grout
// continues cleanly across the segmented façade, piers and door reveals.
function ceramic(kit,name,mm,joint,props={}){
  const mat=kit.material(name,props);
  mat.customProgramCacheKey=()=>name;
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 tileUV; varying vec3 mxPoint;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec3 P=(instanceMatrix*vec4(transformed,1.)).xyz;
      vec3 N=normalize(mat3(instanceMatrix)*normal);
      mat2 A=mat2(.977764,-.209705,.209705,.977764);
      vec2 U=A*(P.xz-vec2(229.52961,-76.8322));
      mxPoint=vec3(U,P.y);
      vec2 F=abs(A*N.xz);
      tileUV=(abs(N.y)>.7?U:vec2(F.x>F.y?U.y:U.x,P.y))*${(1000/mm).toFixed(6)};
    `);
    shader.fragmentShader='varying vec2 tileUV; varying vec3 mxPoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 a=max(fwidth(tileUV),vec2(.0001));
      vec2 d=abs(fract(tileUV+.5)-.5);
      vec2 g=(1.-smoothstep(vec2(0.),a*.58+${(joint/mm).toFixed(5)},d))*
        clamp(vec2(${(joint/mm*2).toFixed(5)})/a,0.,1.);
      float m=fract(sin(dot(floor(tileUV),vec2(13.6,7.96)))*332.14);
      diffuseColor.rgb*= (1.-.44*max(g.x,g.y))*(.98+.035*m);
      if(mxPoint.z>7.51&&mxPoint.z<11.29&&mxPoint.y>-2.94&&mxPoint.y<13.6){
        float x=mxPoint.x,z=mxPoint.y;
        float hall=1.-smoothstep(7.7,9.6,x);
        float hallLight=1.04-.42*smoothstep(-2.22,3.6,z);
        float gallery=1.08-.187*smoothstep(-2.57,0.,z);
        float approach=mix(mix(gallery,hallLight,hall),1.12,smoothstep(3.35,11.,z));
        float opening=exp(-2.36*abs(x-5.43))*smoothstep(.01,3.32,z);
        float reflection=exp(-2.4*abs(z+1.44))*hall;
        float bounce=0.52*opening+0.51*reflection;
        float contact=smoothstep(.0,.28,abs(mxPoint.z-7.585));
        diffuseColor.rgb*=mix(approach*(.6+.4*contact),approach+bounce,step(abs(mxPoint.z-7.585),.014));
      }
    `);
  };
  return mat;
}

function notices(kit){
  function label(id,lines,bg,color,opts={}){
    return kit.texture('mx5_'+id,640,222,g=>{
      g.fillStyle=bg;g.fillRect(0,0,640,222);
      g.strokeStyle=color;g.lineWidth=5;g.strokeRect(8,8,624,206);
      g.fillStyle=color;
      lines.forEach((s,i)=>{
        g.font='bold '+(lines.length===1?119:74)+'px "Microsoft YaHei",sans-serif';
        g.fillText(s,320,(i+.5)*222/lines.length,568);
      });
    },opts);
  }
  const exit=label('exit',[''],'#082f1e','#62ff89',{emissive:0x064319});
  // Draw the running-person pictogram independently of installed fonts.
  const ctx=exit.map.image.getContext('2d');
  ctx.fillStyle='#67ff9c';ctx.font='bold 91px Arial';
  ctx.fillText('EXIT',126,116,191);ctx.font='bold 157px Arial';ctx.fillText('→',498,103,172);
  ctx.strokeStyle=ctx.fillStyle='#67ff9c';ctx.lineWidth=12;ctx.strokeRect(259,35,82,150);
  ctx.beginPath();ctx.arc(341,69,16,0,PI*2);ctx.fill();
  ctx.beginPath();ctx.moveTo(271,119);ctx.lineTo(295,88);ctx.lineTo(319,93);ctx.lineTo(347,122);ctx.lineTo(378,119);
  ctx.moveTo(318,94);ctx.lineTo(300,131);ctx.lineTo(340,145);ctx.lineTo(354,184);ctx.moveTo(303,130);ctx.lineTo(268,171);ctx.lineTo(235,172);ctx.stroke();
  const blue=kit.texture('mx5_climb',640,262,g=>{
    g.fillStyle='#eaeef0';g.fillRect(0,0,640,262);
    g.fillStyle='#1e5e99';g.fillRect(0,0,640,211);
    g.fillStyle='#fff';g.beginPath();g.arc(110,105,86,0,2*PI);g.fill();
    g.font='bold 104px "Microsoft YaHei",sans-serif';g.fillText('严禁攀爬',420,108,409);
    g.fillStyle='#182931';g.beginPath();g.arc(105,63,13,0,2*PI);g.fill();
    g.lineWidth=11;g.strokeStyle='#182931';g.beginPath();
    for(let x of [127,155]){g.moveTo(x,51);g.lineTo(x,160);}
    g.moveTo(132,80);g.lineTo(90,92);g.lineTo(85,119);g.lineTo(67,152);g.moveTo(85,119);g.lineTo(124,115);g.lineTo(127,131);g.stroke();
    g.strokeStyle='#dd303d';g.lineWidth=16;g.beginPath();g.arc(110,105,84,0,2*PI);g.moveTo(52,43);g.lineTo(168,167);g.stroke();
  });
  return {blue,exit,smoke:label('smoke',['禁止吸烟'],'#f6f3e9','#bb3638'),
    door:label('door',['常闭式防火门','请保持关闭状态'],'#263033','#f5f4ed')};
}

export function addMinxue301(scene,materials){
  const kit=parts(scene,materials,'敏学园⑤ · 301 外廊、南院与楼梯间');
  const f=kit.frame(...wing);
  const mat={
    tile:ceramic(kit,'mx5_ceramic',51,1.65),
    floor:ceramic(kit,'mx5_polished',800,2.4,{roughness:.27,metalness:.06}),
    stone:ceramic(kit,'mx5_marble',605,1.3,{roughness:.4}),
    glass:kit.material('lab_glass_mx5',{roughness:.21}),
    clear:kit.material('mx5_clear',{transparent:true,opacity:.135,roughness:.15,depthWrite:false}),
    signs:notices(kit)
  };
  upperFloor(kit,f,mat.glass);
  middleFront(kit,f);
  southCourt(kit,f);
  eastGallery(kit,f,mat);
  westRoof(kit,f,mat);
  southRooms(kit,f,mat);
  landing(kit,f,mat);
  stair(kit,f,mat);
  kit.finish();
  for(const mesh of kit.root.children){
    if(mesh.material.transparent)mesh.castShadow=false;
    identifyPanes(mesh);
    mesh.userData.campusFeature='T11';
  }
  return kit.root;
}

function eastGallery(kit,f,{tile}){
  const {box,tube}=f;
  // Four bays, with the ground level clear for the fire access.
  const left=69.29,right=78.12;
  for(const x of [left,right]){
    for(let i=0;i<=4;i++)box(cream,x,-17.6+i*4.34,11.25,.64,.64,22.5,tile);
    for(let storey=1;storey<6;storey++){
      const y=storey*level+.065;
      for(let j=0;j<4;j++){
        const z=-15.43+4.34*j;
        box(cream,x,z,y+.50,.27,1.9,1,tile);
        box(light,x,z,y+1.01,.32,1.98,.061);
        for(const d of [-1,1]){
          for(let i=1;i<=4;i++)tube(dark,[x,z+d*.94,y+.2*i],[x,z+d*1.89,y+.2*i],.016);
          for(const offset of [1.0,1.8])tube(dark,[x,z+d*offset,y],[x,z+d*offset,y+1.09],.026);
        }
        tube(dark,[x,z-1.88,y+1.1],[x,z+1.88,y+1.1],.035);
      }
    }
  }
  for(let i=1;i<=6;i++){
    box(cream,73.72,-10.21,i*level-.23,9.4,14.82,.59,tile);
    if(i===6)box(light,73.72,-10.21,22.65,9.84,15.09,.21);
  }
}

function westRoof(kit,f,{tile,glass}){
  const {box,tube}=f;
  // The lower hall roof in the 13–19 s pan falls east into a black gutter.
  box(cream,4.48,-10.26,5.55,10.79,14.62,3.13,tile);
  box(light,4.48,-10.26,4.033,11.15,14.9,.24);
  for(let i=0;i<5;i++){
    const z=-4.57-i*2.85;
    box(dark,9.91,z,5.59,.14,1.37,1.66);
    box(0x324c56,9.992,z,5.59,.04,1.25,1.54,glass);
    box(dark,10.02,z,5.85,.043,1.34,.049);
    box(cream,9.47,z,2.06,.59,.6,4,tile);
  }
  box(0x393b3a,10.31,-10.28,7.0,.45,14.86,.19);
  box(0x494a4a,10.54,-10.28,7.07,.088,14.86,.31);
  const pitch=Math.atan2(1.48,5.67);
  for(const d of [1,-1]){
    box(0x2a4558,4.54+d*2.835,-10.36,7.89,5.89,14.43,.11,kit.metal,0,0,-d*pitch);
    for(let j=0;j<18;j++){
      const t=(j+.65)/18;
      box(0x385774,4.54+5.67*d*t,-10.36,8.68-1.48*t,.336,14.46,.051,kit.metal,0,0,-d*(pitch-.079));
    }
    for(let i=0;i<78;i++){
      const z=-3.21-i*.186;
      tube(i%3?0x30495a:0x3d586d,[4.54,z,8.727],[4.54+5.67*d,z,7.24],.029,kit.metal);
    }
  }
  for(let j=0;j<22;j++)box(0xbeb8ae,4.54,-3.28-j*.67,8.96,.166,.11,.69);
  for(const z of [-3.25,-17.29]){
    box(cream,4.54,z,8.99,.7,.6,.93,tile);
    box(light,4.54,z,9.48,.81,.7,.09);
    tube(steel,[4.54,z,9.48],[4.54,z,10.08],.013);
  }
  box(0xccc4b8,4.54,-10.3,9.3,.264,14.2,.13);
  tube(steel,[4.54,-3.25,9.59],[4.54,-17.29,9.59],.014);
}

function southRooms(kit,f,mat){
  const {tile,glass,clear,signs,floor}=mat,{box,tube,face,shape}=f;
  // South wing. The two first bays contain the lift and stairs. The
  // open strip on the north is outside the rooms, facing the court.
  box(cream,43.51,6.9,11.25,70.14,13.78,22.5,tile);
  box(cream,78.59,6.86,11.25,.31,13.85,22.5,tile);
  box(light,39,5.44,22.52,80.47,17.3,.29);
  for(const d of [-1,1]){
    box(0x2a4661,39.71,5.73+d*4.58,23.57,79.7,9.5,.14,kit.solid,0,.204*d);
  }
  box(0x485e71,39.71,5.73,24.548,79.81,.33,.21);
  // The extension over the former walkway meets the intact west entry.
  box(cream,3.388,5.48,2.834,10.2,16.6,5.648,tile);
  box(cream,3.388,3.58,6.59,10.2,12.8,1.908,tile);
  box(cream,3.388,13.11,6.59,10.2,1.34,1.908,tile);
  box(cream,-1.55,11.21,6.59,.319,2.47,1.908,tile);
  box(cream,3.388,5.48,17.75,10.2,16.6,13.1,tile);
  box(cream,-1.549,5.45,9.38,.328,16.48,3.77,tile);
  box(light,3.4,5.4,24.29,10.8,17.15,.33);
  for(const x of [-1.11,3.37,7.9])for(const z of [-2.22,5.38,13.03])
    if(x!==3.37||z!==5.38)box(cream,x,z,25.09,.46,.46,1.64,tile);
  for(const z of [-2.22,13.03])box(light,3.4,z,25.1,9.57,.37,.36);
  for(const x of [-1.11,7.9])box(light,x,5.4,25.1,.37,15.62,.36);
  box(cream,3.4,5.38,25.9,11.75,17.93,.3);
  for(let i=0;i<6;i++){
    const h=i*level+.065;
    for(const z of [2.99,9.44]){
      box(dark,-1.728,z,h+1.93,.057,1.32,2.09);
      box(0x526972,-1.768,z,h+1.93,.04,1.21,1.98,glass);
      box(dark,-1.794,z,h+2.36,.026,1.27,.046);
    }
    // Preserve the street-side deep window bays and their white fins.
    for(let j=0;j<12;j++){
      const x=3.26+j*6.532;
      if(i===2&&j===0)continue;
      box(dark,x,13.837,h+1.84,5.59,.13,2.94);
      for(let p=-2;p<=2;p++)box((p+j+2*i)%4?0x3e575f:0x677985,x+p*1.106,13.927,h+1.84,
        1.055,.066,2.84,glass);
      box(dark,x,13.982,h+2.44,5.58,.035,.07);
    }
    const start=8.52,span=6.035;
    if(i>0){
      box(cream,43.54,-1.44,h-.211,70.44,3,.39);
      box(0xe0d3bb,43.54,-1.44,h-.02,70.44,3,.04,floor);
    }
    for(let j=0;j<10;j++){
      const x=start+j*span;
      if(i===0)box(cream,x,-2.6,11.22,.52,.48,22.49,tile);
      if(i>0){
        // Alternate tiled parapets with two panels of clear glass.
        box(cream,x+1.57,-2.726,h+.53,2.65,.204,1.06,tile);
        box(0xb7afa6,x+1.57,-2.726,h+1.076,2.7,.262,.06);
        for(let k=0;k<3;k++)tube(steel,[x+2.94+k*1.36,-2.72,h],[x+2.94+k*1.36,-2.72,h+1.08],.037);
        for(let k=0;k<2;k++)box(0x699a9d,x+3.62+k*1.36,-2.72,h+.515,1.307,.018,.85,clear);
        for(const t of [.13,.947,1.075])tube(t===1.075?dark:steel,[x+2.9,-2.72,h+t],[x+5.77,-2.72,h+t],t>1?.045:.014);
      }
      if(i===2){
        box(light,x,-1.42,h+3.20,.31,2.86,.35);
        for(const z of [-.86,-1.955]){
          box(0x55554f,x+3.02,z,h+3.14,5.47,.17,.1,kit.metal);
          box(0x92968b,x+3.02,z,h+3.085,5.35,.113,.012);
          for(const a of [.61,5.4])tube(dark,[x+a,z,h+3.16],[x+a,z,h+3.39],.014);
        }
      }
    }
    // Three classroom groups along this side of the plan.
    for(let j=0;j<3;j++){
      const x=start+j*20.1;
      for(const ofs of [2.96,6.56,10.16,13.76,17.36]){
        const u=x+ofs,y=h+1.92;
        box(0xb2aba1,u,-.028,y,2.44,.113,1.956,tile);
        box(dark,u,-.096,y,2.319,.147,1.855);
        for(const k of [-1,1]){
          box(0x243539,u+.548*k,-.18,y-.185,1.055,.037,1.344,glass);
          box(0x38515b,u+.548*k,-.18,y+.696,1.055,.037,.324,glass);
        }
        box(0x524f4a,u,-.128,h+.973,2.36,.21,.061);
      }
      for(const ofs of [.878,19.31]){
        const u=x+ofs;
        box(0x6a6258,u,-.06,h+1.16,1.2,.13,2.32);
        box(0xe2d8c5,u,-.134,h+1.123,1.112,.055,2.24);
        box(0x45504e,u,-.169,h+1.69,.351,.024,.64);
        tube(steel,[u-.454,-.209,h+.95],[u-.245,-.209,h+.95],.021);
      }
    }
  }
  for(let j=0;j<13;j++)box(cream,j*6.532+(j===1?.44:0),14.16,11.26,.827,1.22,22.52,tile);
  for(let h of [level,3*level,4*level,5*level,6*level])box(light,39.19,14,h,79.56,2.25,.25);
  for(let i=1;i<12;i++)for(let dir of [-1,1])box(light,3.26+i*6.532+dir*1.11,14.18,9.37,.51,.89,11.06,tile);
  for(let j=0;j<9;j++){
    const z=.76+j*1.425;
    for(let i=0;i<6;i++){
      box(dark,78.817,z,i*level+1.84,.14,1.02,2.17);
      box(0x526c78,78.912,z,i*level+1.84,.06,.937,2.08,glass);
    }
  }
  face(signs.blue,8.824,-2.585,deck+1.69,.388,.161,-PI/2);
  for(const x of [13.87,34,54.08])face(signs.exit,x,-.052,deck+.31,.369,.131,PI);
  // 00:00–00:02 and 00:20. Gathered wet fabric, with the short handles
  // pointing up. Leave a continuous walking line and the doors open.
  const xyz=[],indices=[],cols=[];
  const levels=[[0,1],[.22,.94],[.61,.75],[.88,.46],[1,.11]];
  for(let j=0;j<levels.length;j++){
    const [y,r]=levels[j];
    for(let i=0;i<24;i++){
      const fold=i%3,a=i*PI/12+(1-y)*.22;
      const d=r*[1,.52,.8][fold]*(1+.077*Math.cos(4*a));
      const c=[.98,.49,.78][fold];
      xyz.push(d*Math.cos(a),y+(1-y)*(.027+.026*Math.cos(a*8)),d*Math.sin(a));
      cols.push(c,c,c);
      if(j){
        const k=j*24+i,b=j*24+(i+1)%24;
        indices.push(k-24,k,b,b,b-24,k-24);
      }
    }
  }
  const folded=new THREE.BufferGeometry();
  folded.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  folded.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));
  folded.setIndex(indices);folded.computeVertexNormals();
  const cloth=kit.material('mx5_umbrella',{side:THREE.DoubleSide,vertexColors:true,roughness:.49});
  function umbrella(u,v,y,i,loose=false){
    const tint=loose?0x82b1e1:[0x121925,0x25242b,0x1c282b,0x0e1b22,0x93a1c6,0x1c1b20,0x3f2b28,0x2a3134,0xdcdedd][i%9];
    const h=(loose?.14:.229)+.037*Math.cos(i*2.34),r=(loose?.204:.156)+.033*Math.cos(i*1.897);
    const axis=.09*Math.sin(i);
    shape(folded,tint,u,v,y+.002,r,r*.955,h,cloth,i*.73,0,axis);
    const top=u-h*Math.sin(axis);
    tube(steel,[top,v,y+h-.043],[top-.042,v,y+h+.119],.008);
    tube(dark,[top-.042,v,y+h+.088],[top-.064,v,y+h+.177],.019);
    f.oval(dark,top-.064,v,y+h+.174,.024,.025,.016);
    f.oval(0x958c7c,u,v,y+.003,r*.904,r*.895,.003);
  }
  for(const [x,z,count,n] of [[1.57,-2.417,2,1],[5.69,-2.436,5,2],[7.46,-2.412,2,9],
    [10.4,-2.42,3,0],[16.47,-2.41,3,2],[16.94,-.331,4,7],[18.42,-.332,3,1],
    [20.6,-2.41,2,2],[24.18,-.29,3,5],[27.41,-2.39,1,8],[31.29,-.32,2,3],[33.4,-2.41,2,7],[39,-.35,2,0]]){
    for(let i=0;i<count;i++)umbrella(x+i*.334,z+.054*Math.sin(i*2+x),deck,i+n);
  }
  umbrella(16.004,-2.72,deck+1.107,2,true);
  // Metal saddles at both ends of the glass guard panels.
  for(let j=0;j<10;j++)for(let k=0;k<3;k++){
    const u=8.52+j*6.035+2.94+k*1.36;
    box(steel,u,-2.72,deck+.036,.129,.113,.072,kit.metal);
    for(const t of [.219,.838])box(steel,u,-2.72,deck+t,.149,.054,.047,kit.metal);
  }
}

function landing(kit,f,{tile,stone,floor,clear,signs}){
  const {box,tube,face,shape}=f,h=deck;
  // At 20 s the lift is on the left, utility panel in the centre, and
  // the small open room beyond the threshold has a window looking west.
  box(0xe4d8bf,4.4,1,h-.027,8.58,7.66,.054,floor);
  box(cream,8.493,1.67,h+1.72,.17,3.51,3.46,tile);
  for(const [lo,hi] of [[-2.94,-1.93],[-.92,3.41]])box(0xddcfbf,.762,(lo+hi)/2,h+1.74,.232,hi-lo,3.49,stone);
  box(cream,.762,-1.42,h+2.85,.23,1.024,1.31,stone);
  box(0xc9bcaa,-.42,-1.41,h-.02,2.25,3.09,.04,floor);
  for(const z of [-2.76,.2])box(cream,-.37,z,h+1.79,2.41,.123,3.59);
  box(dark,-1.367,-1.38,h+1.59,.11,1.53,2.31);
  box(0x526774,-1.282,-1.38,h+1.59,.09,1.45,2.2);
  for(const k of [-1,0,1])box(dark,-1.218,-1.38+.667*k,h+1.59,.076,.049,2.26);
  for(const t of [1,2.18])box(dark,-1.218,-1.38,h+t,.076,1.43,.051);
  box(0x2a4033,-.747,-.69,h+.253,.477,.495,.506);
  box(0xd5ccbf,-.272,-1.913,h+1.11,1.06,.073,2.22);
  for(const z of [-1.94,-.912])box(light,.859,z,h+1.126,.137,.073,2.252);
  box(light,.859,-1.425,h+2.239,.137,1.11,.073);
  for(const d of [-1,1]){
    box(light,.904,.219+d*.536,h+1.239,.077,.054,2.0);
    box(light,.904,.219,h+1.239+d*.984,.077,1.12,.059);
  }
  box(0xadaea2,.914,.219,h+1.239,.038,1.012,1.88,kit.metal);
  box(0x434544,.949,.643,h+1.156,.038,.044,.042);
  for(const t of [.436,1.169,2.066])tube(steel,[.954,-.281,h+t],[.954,-.281,h+t+.081],.013);
  box(0xf3f0e6,.901,.93,h+.32,.025,.389,.104);
  for(const z of [.816,.924,1.032])box(0xcbc7bd,.917,z,h+.318,.014,.081,.068);
  face(signs.smoke,.899,1.042,h+1.782,.343,.109,-PI/2);
  box(0x393537,.918,2.082,h+1.24,.133,1.635,2.48,kit.metal);
  box(0x1a1e21,.992,2.082,h+1.14,.05,1.33,2.28);
  for(const d of [-1,1])box(0x999996,1.023,2.082+d*.31,h+1.123,.022,.613,2.244,kit.metal);
  box(0x28271c,1.014,2.082,h+2.388,.033,.381,.134);
  box(0xf7da69,1.033,2.082,h+2.39,.008,.108,.04,kit.lamp);
  box(steel,.912,1.107,h+1.156,.058,.136,.369,kit.metal);
  for(const d of [-1,1])box(dark,.956,1.107,h+1.137+d*.054,.027,.065,.061);
  for(const z of [-2.55,-.18,2.24]){
    box(light,4.71,z,h+3.074,7.806,.197,.193);
  }
  box(0x74624d,4.675,.348,h+3.27,7.8,6.26,.141);
  for(let i=0;i<44;i++)box(0xb69e82,1.003+i*.173,.342,h+3.116,.062,6.29,.176);
  const spot=new THREE.CylinderGeometry(1,1,1,22);
  for(const x of [2.05,4.48,6.91])for(const z of [-1.395,1.21]){
    shape(spot,light,x,z,h+3.021,.109,.109,.042,kit.metal);
    shape(spot,0xffefd0,x,z,h+2.999,.082,.082,.013,kit.lamp);
  }
  box(cream,4.687,-2.747,h+.544,2.63,.157,1.088,tile);
  box(0xaca293,4.687,-2.747,h+1.096,2.7,.205,.065);
  for(const x of [1.048,2.234,3.34,6.03,7.143,8.21])tube(steel,[x,-2.745,h],[x,-2.745,h+1.079],.031);
  for(const x of [1.66,2.796,6.593,7.68])box(0x779697,x,-2.733,h+.56,1.057,.021,.863,clear);
  for(const t of [.095,.956,1.088])tube(t>1?dark:steel,[.967,-2.75,h+t],[8.35,-2.75,h+t],t>1?.039:.019);
  face(signs.exit,8.197,-1.345,h+2.86,.498,.177,-PI/2);
}

function stair(kit,f,{floor,signs,stone,clear}){
  const {box,tube,face}=f,h=deck;
  // From the lift lobby turn left. Walk through the left (open) leaf.
  for(const [a,b] of [[.734,4.03],[6.23,8.46]])box(0xe6dace,(a+b)/2,3.417,h+1.803,b-a,.211,3.606,stone);
  box(0xe6dace,5.13,3.417,h+2.916,2.21,.212,1.338,stone);
  for(const x of [4.037,6.223])box(light,x,3.422,h+1.137,.108,.312,2.274);
  box(light,5.13,3.422,h+2.254,2.295,.312,.085);
  box(0xc7c8be,4.605,3.399,h+1.104,1.061,.096,2.21);
  box(0xc7c8be,6.161,4.006,h+1.104,.085,1.057,2.21);
  box(steel,5.048,3.329,h+1.053,.083,.087,.235);
  tube(steel,[4.884,3.255,h+1.1],[5.049,3.255,h+1.1],.018);
  for(const y of [.195,1.039,1.97]){
    tube(steel,[6.174,3.551,h+y],[6.174,3.551,h+y+.12],.019);
    tube(steel,[4.092,3.34,h+y],[4.092,3.34,h+y+.12],.015);
  }
  box(0xaca9a1,6.088,4.368,h+1.036,.035,.088,.221,kit.metal);
  tube(steel,[6.098,4.368,h+1.08],[6.025,4.368,h+1.08],.018);
  tube(steel,[6.025,4.368,h+1.08],[6.025,4.195,h+1.08],.018);
  face(signs.door,4.578,3.342,h+1.762,.42,.158,PI);
  face(signs.smoke,3.718,3.298,h+1.676,.41,.147,PI);
  face(signs.exit,5.144,3.294,h+2.478,.584,.201,PI);
  face(signs.exit,8.396,2.295,h+.344,.371,.137,PI/2);
  box(0xd6d1c3,5.22,6.889,h-.025,3.062,6.748,.05,floor);
  box(light,6.553,8.654,h+1.812,.213,10.283,3.63);
  box(light,4.306,6.052,h+1.81,.2,5.074,3.61);
  box(light,1.676,8.488,h+1.81,5.098,.2,3.61);
  box(0xa19380,6.429,8.6,h+.083,.045,10.245,.166);
  box(0x978675,4.429,6.052,h+.083,.05,5.042,.166);
  box(light,6.422,5.56,h+1.964,.098,.24,.142);
  box(0x8c8a81,6.433,5.329,h+1.311,.11,1.01,1.15,kit.metal);
  box(0x7b8584,6.367,5.329,h+1.316,.055,.914,1.048);
  box(0xe5dacc,5.199,11.69,h-.07,2.61,3.25,.14,floor);
  box(0xded6c7,2.83,13.078,h-.055,7.25,1.386,.11,floor);
  // Adjacent flights share a central balustrade. Keep the stairwell
  // floor open down to the half-landing; no slab across the treads.
  const start=3.96, step=.285, rise=level/24;
  box(0xd3cec2,-.534,10.493,h-1.955,2.08,3.86,.15);
  for(const sign of [-1,1]){
    const z=sign>0?9.286:11.381;
    for(let i=0;i<12;i++){
      const x=start-(i+.5)*step,y=h+(i+(sign>0?1:0))*rise*sign;
      box(0xc4bfb3,x,z,y-.082,.292,1.94,.164);
      box(0x726f65,x+.113*sign,z,y,.026,1.91,.008);
    }
    const incline=Math.atan2(rise,step)*sign;
    box(0xbcb8ad,start-6*step,z,h+sign*.94-.22,3.918,1.936,.2,kit.solid,0,0,-incline);
  }
  const midZ=10.331;
  for(let i=0;i<=24;i++){
    const x=start-i*.5*step,y=h+.5*i*rise;
    tube(steel,[x,midZ,y],[x,midZ,y+1.039],i%6?.015:.032);
  }
  tube(dark,[start,midZ,h+1.039],[start-12*step,midZ,h+2.919],.054);
  // Short return across the end of the flight, its foot plates and
  // the low sloping rail visible at 00:31, distinct from the wall rail.
  for(let j=0;j<=3;j++){
    const z=midZ+j*.124;
    tube(steel,[start,z,h],[start,z,h+1.025],j===3?.029:.014);
    if(j===0||j===3)box(steel,start,z,h+.018,.106,.096,.036,kit.metal);
  }
  box(dark,start,midZ+.193,h+1.047,.108,.511,.088);
  for(const t of [.117,.921]){
    tube(steel,[start,midZ,h+t],[start-12*step,midZ,h+t+12*rise],.016);
    tube(steel,[start,midZ,h+t],[start,midZ+.375,h+t],.016);
  }
  box(0x988c7c,start-6*step,12.347,h-.808,3.919,.079,.153,kit.solid,0,0,Math.atan2(rise,step));
  tube(steel,[start,12.278,h+.866],[start,12.395,h+.866],.051);
  tube(steel,[start,12.278,h+.866],[start-12*step,12.278,h-1.014],.032);
  for(let i=0;i<=4;i++){
    const x=start-3*i*step;
    tube(steel,[x,12.278,h+.866-3*i*rise],[x,12.412,h+.736-3*i*rise],.021);
  }
  box(light,1.585,12.475,h+.537,4.979,.194,5.341);
  box(light,1.984,13.562,h+1.69,4.137,.508,3.553);
  box(light,7.566,13.558,h+1.69,2.196,.508,3.557);
  box(light,5.246,13.552,h+.062,2.419,.57,.152);
  box(light,5.246,13.552,h+3.314,2.419,.57,.449);
  face(signs.exit,3.813,12.36,h+.374,.421,.138,PI);
  // South-facing three-light window, left casement swings outwards.
  for(const t of [.162,1.032,2.391,3.118])box(dark,5.25,13.797,h+t,2.466,.103,.074,kit.metal);
  for(let i=0;i<=3;i++)box(dark,4.05+.8*i,13.797,h+1.64,.069,.106,3.03,kit.metal);
  for(let i=0;i<3;i++){
    const u=4.45+i*.8;
    for(const [v,size] of [[.601,.79],[2.751,.638]])box(0xa5b5bc,u,13.822,h+v,.736,.015,size,clear);
    if(i<2)box(0x98b5c2,u,13.822,h+1.714,.736,.018,1.312,clear);
  }
  const a=-1.074,dx=Math.cos(a),dz=Math.sin(a);
  for(const v of [1.073,2.354])box(dark,6.405-.352*dx,13.827-.352*dz,h+v,.755,.067,.052,kit.metal,a);
  for(const u of [0,.692])box(dark,6.405-u*dx,13.827-u*dz,h+1.71,.061,.068,1.329,kit.metal,a);
  box(0x9db3bc,6.405-.35*dx,13.827-.35*dz,h+1.713,.658,.018,1.239,clear,a);
  const endX=6.405-.692*dx,endZ=13.827-.692*dz;
  box(dark,endX,endZ,h+1.758,.053,.106,.124,kit.metal,a);
  tube(dark,[endX,endZ,h+1.766],[endX-.087,endZ-.043,h+1.766],.019);
  tube(dark,[endX-.087,endZ-.043,h+1.766],[endX-.113,endZ-.054,h+1.589],.019);
  for(const y of [1.19,2.087])tube(steel,[6.417,13.824,h+y],[6.417,13.824,h+y+.147],.014);
  for(const x of [4.058,6.444])tube(steel,[x,13.395,h+.112],[x,13.395,h+1.188],.027);
  box(0xa59886,5.263,13.334,h+.08,2.405,.161,.161);
  box(0xc5bbaa,5.263,13.334,h+.171,2.418,.192,.029);
  for(let i=0;i<=16;i++){
    const x=4.122+i*.142;
    tube(steel,[x,13.395,h+.134],[x,13.395,h+1.182],.013);
  }
  tube(steel,[4.013,13.395,h+1.19],[6.491,13.395,h+1.19],.041);
}
