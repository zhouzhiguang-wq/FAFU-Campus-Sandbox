import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {identifyPanes} from './survey-light.mjs';

// Local u points south, negative v towards the roundabout. Keep the frame
// shared with the stair, both garage portals and the row of parked scooters.
export function addPlaza(scene,materials,trees,heads){
  const kit=parts(scene,materials,'博文图书馆前 · 车库导向与临水广场');
  const {metal,solid,lamp,texture}=kit;
  const f=kit.frame(36.704,-11.02,1.687);
  const {box,tube,oval,at}=f;
  const steel=0xbec3c5,ink=0x323436,pink=0xf22a63;
  const white=0xf2f2ed;
  const font='px "Microsoft YaHei",sans-serif';

  // Both pairs of vertical lines are legible on the two sides in 104821.
  // The small imprint at the foot of the yellow film is obscured.
  const stripe=texture('plaza_cone_lettering',1024,768,g=>{
    g.fillStyle='#f22c60';g.fillRect(0,0,1024,768);
    g.fillStyle='#ffe718';g.fillRect(0,169,1024,541);
    for(let i=0;i<4;i++){
      const x=256*i;
      const pair=i%2?['平安校园','共建共享']:['规范停车','文明你我'];
      g.lineWidth=8;g.strokeStyle=g.fillStyle='#201e20';
      g.beginPath();g.arc(x+82,232,40,0,2*Math.PI);
      for(const s of [1,-1]){
        g.moveTo(x+52,232-29*s);g.lineTo(x+112,232+29*s);
      }
      g.stroke();g.font='bold 68'+font;
      pair.forEach((line,k)=>[...line].forEach((ch,j)=>g.fillText(ch,x+81+k*85,320+73*j+k*81)));
    }
  });
  const body=new THREE.CylinderGeometry(.065,.196,.595,4,1,false,Math.PI/4);
  const handle=new THREE.TorusGeometry(.043,.014,6,15);
  function cone(u,v,y=.257,a=-.73){
    box(0x232229,u,v,y+.025,.388,.388,.05,solid,a);
    box(pink,u,v,y+.066,.312,.312,.044,solid,a);
    f.shape(body,white,u,v,y+.371,1,1,1,stripe,a);
    f.shape(handle,pink,u,v,y+.696,1,1,1,solid,a);
  }
  const positions=[[10.15,19.32],[12.26,19.56],[14.3,20.03],[16.09,20.64],
    [17.64,21.04],[19.43,21.17],[20.53,20.37]];
  // At the landing the old grass bank rose 6 cm above the apron.
  // Extend the stone paving to the rail before setting the cones on top.
  const stone=kit.material('bowen_apron_granite',{roughness:.65});
  box(0x7f7b75,9.7,-19.72,.254,10.62,6.29,.142,stone);
  for(let i=0;i<10;i++)for(let j=0;j<7;j++){
    const col=j===5||i===8?0x757576:[0xb2aea8,0xbab8b3,0xb6b4ae,0xbebcb6][(i*5+j*7+i*j)%4];
    box(col,4.921+i*1.062,-17.024-j*.898,.329,1.052,.889,.014,stone);
  }
  for(const [x,d] of positions)cone(x,-d,x<15?.336:.257);
  cone(-11.4,-13.25);cone(-20.37,-14.52);
  let prev;
  for(const [x,d] of [[23.62,22.42],[25.96,22.76],[28.7,22.71],[31.3,22.88],
      [34.2,22.91],[37,22.9],[39.89,22.96],[42.81,22.89]]){
    const groundH=x<24?.184:.195;
    cone(x,-d,groundH,-.21);
    if(prev){
      const mid=[(prev[0]+x)*.5,(-d+prev[1])*.5,.76];
      tube(0xc5b193,prev,mid,.014,solid);
      tube(0xc5b193,mid,[x,-d,.878],.014,solid);
    }
    prev=[x,-d,.878];
  }
  // A small strip of masonry supports the south edge of the road at the pond.
  box(0x958e82,39.83,-23.36,-.06,34.52,.59,.527);
  // Extend the narrow planting strip down to the channel rather than
  // leaving the row of staked saplings over the water plane.
  box(0x635b46,39.86,-24.97,-.274,34.44,2.71,.78);
  const lawn=kit.material('bowen_lawn');
  box(0x798b48,39.86,-24.97,.143,34.44,2.71,.12,lawn);
  for(let j=0;j<33;j++)box(j%4===0?0xb2aaa2:0xaba396,23.32+j*1.03,-23.27,.224,1.02,.38,.09);
  // Granite balusters carry dark framed lanterns and a polished wood cap.
  for(let j=0;j<=5;j++){
    const u=6.28+j*3.021,v=-22.72;
    box(0x9c9c99,u,v,.779,.453,.42,1.093);
    box(0x565758,u,v+.213,.73,.215,.027,.6,metal);
    box(0x9e9b94,u,v,1.327,.502,.521,.096);
    box(ink,u,v,1.48,.316,.32,.214,metal);
    box(0xe6efef,u,v+.164,1.48,.24,.012,.152,lamp);
    for(const dx of [-.058,.058])box(ink,u+dx,v+.179,1.48,.018,.018,.154,metal);
    if(j===5)continue;
    box(0x724336,u+1.51,v,1.15,3.03,.115,.109);
    for(let k=0;k<6;k++)tube(steel,[u,v,.42+.12*k],[u+3.02,v,.42+.12*k],.019);
    for(const s of [.89,2.1])tube(steel,[u+s,v,.251],[u+s,v+.132,1.13],.037);
  }
  // Twin waste bin and stone bench at the south end of the waterside rail.
  for(let i=0;i<2;i++){
    const v=-21.8+.49*i;
    box(steel,20.71,v,.677,.342,.47,.805,metal);
    box(ink,20.514,v,.947,.028,.355,.192);
    box(i?0x414d51:0x4176a2,20.515,v,.63,.019,.236,.254);
  }
  box(ink,20.7,-21.566,1.13,.543,1.081,.068);
  box(0xa4a09a,17.91,-22.15,.671,2.21,.43,.127);
  for(const u of [17.14,18.67])box(0x928f87,u,-22.15,.449,.21,.378,.369);

  function barrier(u,v,a,len){
    const at=(x,h)=>[u+x*Math.cos(a),v+x*Math.sin(a),h];
    for(const y of [.292,.571])tube(steel,at(0,y),at(len,y),.023);
    for(const x of [0,len])tube(steel,at(x,.26),at(x,.57),.022);
    const n=Math.ceil(len/.51);
    for(let i=0;i<n;i++)for(const s of [-1,1]){
      tube(steel,at((i+.5)*len/n,.305),at((i+.5+.46*s)*len/n,.551),.014);
    }
  }
  barrier(-11.19,-13.32,0,3.51);barrier(-11.29,-13.22,Math.PI/2,6.8);
  barrier(8.43,-14.74,0,3.54);barrier(18,-15.12,0,3.76);
  // Keep an opening along the vehicle path. These short rails bound the
  // parking area only, separate from the boom at the garage.
  for(let i=0;i<9;i++)oval(0x4c6826,-8.1,-6.9-i*.746,.725,.422,.417,.49);
  box(ink,-7.66,-10.54,.27,.171,7.27,.016);
  for(let i=0;i<83;i++)box(steel,-7.66,-6.96-i*.087,.281,.17,.018,.006,metal);

  // Lamp and exit warning at the stair, slow sign at the opposite corner.
  function pole(u,v,h,side){
    tube(0xe2e4df,[u,v,.253],[u,v,h-1.03],.075);
    tube(steel,[u,v,.26],[u,v,.656],.098);
    function bend(i){
      const a=i*Math.PI/24;
      return [u+side*(1-Math.cos(a)),v,h-1.04+Math.sin(a)];
    }
    for(let j=0;j<12;j++)tube(0xe2e4df,bend(j),bend(j+1),.056);
    box(0x545955,u+side*1.3,v,h,.784,.289,.093,metal);
    box(white,u+side*1.3,v,h-.057,.747,.245,.036,lamp);
    heads.push(at(u+side*1.3,v,h-.09));
  }
  pole(-7.89,-13.49,6.35,-1);
  pole(19.84,-14.82,6.48,1);
  const exit=texture('bowen_exit_sign',400,604,g=>{
    g.fillStyle='#214777';g.fillRect(0,0,400,604);
    g.strokeStyle=g.fillStyle='#f5fbff';g.lineWidth=7;g.strokeRect(9,9,382,586);
    g.font='bold 135'+font;g.fillText('车 库',200,133);g.fillText('出 口',200,324);
    g.font='bold 80'+font;g.fillText('注意安全',200,515);
  });
  f.face(exit,-7.89,-13.593,3.51,.764,1.15,Math.PI);
  f.face(exit,-7.89,-13.387,3.51,.764,1.15);
  oval(0xd3c7b1,-7.89,-13.32,2.38,.396,.058,.396);
  const slow=texture('bowen_slow_sign',512,470,g=>{
    for(const [color,k] of [['#292721',1],['#f8cd80',.827]]){
      g.fillStyle=color;g.beginPath();g.moveTo(256,289-274*k);
      g.lineTo(256-249*k,289+166*k);g.lineTo(256+249*k,289+166*k);g.closePath();g.fill();
    }
    g.fillStyle='#352a25';g.font='bold 183'+font;g.fillText('慢',256,301);
  },{alphaTest:.35,side:THREE.DoubleSide});
  f.face(slow,19.73,-14.87,2.46,.827,.758,1.95);
  box(0xbc3635,19.822,-14.91,1.73,.293,.124,.277);
  const entry=texture('bowen_entry_sign',400,570,g=>{
    g.fillStyle='#154378';g.fillRect(0,0,400,570);
    g.strokeStyle=g.fillStyle='#f5fbff';g.lineWidth=7;g.strokeRect(7,7,386,556);
    g.font='bold 133'+font;g.fillText('车 库',200,113);g.fillText('入 口',200,260);
    g.font='bold 170'+font;g.fillText('↱',200,436);
  });
  tube(steel,[23.01,-22.53,.23],[23.01,-22.53,4.57],.075);
  tube(steel,[23.01,-22.53,4.5],[23.01,-21.35,4.5],.036);
  box(0x484849,23.01,-22.76,3.98,.242,.41,.553,metal);
  for(const t of [21.39,21.99])box(white,23.01,-t,4.61,.309,.166,.141);
  f.face(entry,22.91,-22.53,3.14,.74,1.06,Math.PI/2);
  // Amber roof over the exit, viewed from the upper floor in 130134/130136.
  const pane=kit.material('bowen_canopy_glass',{color:0xa39366,side:THREE.DoubleSide});
  for(let i=0;i<8;i++){
    const y=1.3875+i*1.573-2.58;
    box(0xa89d75,-25.127,-y,3.374,4.94,1.52,.033,pane);
    box(i%3?0x3d413f:steel,-25.127,-y-.78,3.419,5.053,.059,.084,metal);
  }
  for(let j=0;j<=4;j++)box(0x454942,-27.607+1.24*j,-4.35,3.363,.05,13.082,.071,metal);
  for(let j=0;j<46;j++){
    const v=-4.45+5.61*Math.cos(1.71*j);
    oval(j%2?0x8e6430:0xb39241,-25.17+2.27*Math.sin(37.1*j),v,3.401,.028,.071,.008,j*2.5);
  }
  for(const [x,d,h] of [[-28.83,1.81,9.63],[-29.07,6.03,10.42],[-39.21,4.78,9.73],
      [21.76,15.98,9.1],[30.75,14.96,9.61],[29.44,24.86,9.32],[38.11,24.91,9.45]]){
    trees.push({base:at(x,-d,0),h});
    for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3;
      tube(0x605645,[x-.86*Math.cos(a),-d-.86*Math.sin(a),.19],[x,-d,2.241],.039,solid);
    }
  }
  kit.finish();
  for(const mesh of kit.root.children)if(mesh.material===pane)identifyPanes(mesh);
}
