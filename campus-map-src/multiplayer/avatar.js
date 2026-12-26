// Inserted into the published Three.js viewer by patch-multiplayer.mjs.
var campusNetShapes;
function createCampusNetworkAvatar(style) {
  if(!campusNetShapes)campusNetShapes={box:new zn(1,1,1),sphere:new Hn(1,12,8),cylinder:new Ot(1,1,1,10)};
  const colors={teal:0x258b79,blue:0x326fc0,orange:0xe48138,purple:0x8354b1,green:0x568743,red:0xc94e52};
  const root=new me(),body=new me(),car=new me();root.add(body,car);car.visible=false;
  const materials=[];
  function material(color){const m=new Co({color,roughness:.85,flatShading:true});materials.push(m);return m;}
  const looks={teal:[0xd7a37c,0x29231f],blue:[0xb97f5b,0x242326],orange:[0xe0ad87,0x50372a],
    purple:[0xc98d6d,0x332529],green:[0xc18d69,0x352a23],red:[0xe0ad87,0x25232a]};
  const look=looks[style]||looks.teal;
  const coat=material(colors[style]||colors.teal),skin=material(look[0]),hair=material(look[1]),
    pants=material(0x283b51),shoe=material(0x252a31),bag=material(0x485563),glass=material(0x80b0c1);
  function part(parent,shape,mat,x,y,z,sx,sy,sz){
    const mesh=new Pt(campusNetShapes[shape],mat);mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);parent.add(mesh);return mesh;
  }
  part(body,'box',coat,0,1.13,0,.43,.49,.23);
  part(body,'sphere',skin,0,1.56,-.01,.155,.19,.15);
  part(body,'sphere',hair,0,1.67,.025,.16,.105,.15);
  if(style==='blue'||style==='orange'||style==='green'){
    part(body,'sphere',coat,0,1.70,.02,.17,.09,.16);
    part(body,'box',coat,0,1.68,-.16,.23,.025,.15);
  }
  if(style==='purple')part(body,'sphere',hair,0,1.55,.15,.11,.18,.10);
  part(body,'box',hair,-.056,1.58,-.145,.025,.025,.018);
  part(body,'box',hair,.056,1.58,-.145,.025,.025,.018);
  part(body,'box',bag,0,1.13,.16,.32,.39,.17);
  const legs=[],arms=[];
  for(const side of [-1,1]){
    const leg=new me();leg.position.set(side*.105,.89,0);body.add(leg);legs.push(leg);
    part(leg,'box',pants,0,-.37,0,.17,.72,.19);
    part(leg,'box',shoe,0,-.82,-.055,.18,.13,.31);
    const arm=new me();arm.position.set(side*.265,1.34,0);body.add(arm);arms.push(arm);
    part(arm,'box',coat,0,-.21,0,.135,.42,.16);
    part(arm,'sphere',skin,0,-.45,0,.075,.095,.075);
  }
  part(car,'box',coat,0,.66,0,1.82,.52,4.1);
  part(car,'box',glass,0,1.13,.18,1.55,.55,1.85);
  part(car,'box',coat,0,1.43,.18,1.62,.13,1.92);
  for(const x of [-.91,.91])for(const z of [-1.32,1.32]){
    const wheel=part(car,'cylinder',shoe,x,.38,z,.36,.22,.36);wheel.rotation.z=Math.PI/2;
  }
  let phase=0;
  return {root,animate(dt,speed,wave,mode){
    car.visible=mode==='car';body.visible=!car.visible;
    if(car.visible)return;
    phase+=dt*Math.min(10,Math.max(0,speed)*2.6);
    const swing=Math.sin(phase)*Math.min(1,Math.max(0,speed)*.7)*.7;
    legs[0].rotation.x=swing;legs[1].rotation.x=-swing;
    arms[0].rotation.x=-swing;arms[1].rotation.x=swing;
    arms[1].rotation.z=wave?2.35+.22*Math.sin(phase*2):0;
  },dispose(){for(const m of materials)m.dispose();}};
}
