import * as THREE from 'three';
import { parts } from './survey-parts.mjs';

// One photographed moment in the rear forecourt, never a permanent car park
// overlay. The numbers on the blue and green plates are deliberately omitted.
const azimuth=Math.PI/15+Math.PI/2;
const ink=0x191c21,alloy=0xb6bdc3,chrome=0xd3d9dc,rubber=0x171719;

// Sweep rounded transverse sections along the wheelbase. Each station gives
// distance, bottom, top, half width at the sill, half width at the shoulder.
function loft(stations){
  const pos=[],tri=[];
  for(const [x,y,h,w,r] of stations){
    const b=Math.min((h-y)*.23,.092);
    const i=pos.length/3;
    for(const [a,z] of [[y,w-.088],[y,-w+.088],[y+b,-w],[h-b,-r],
      [h,-r+.106],[h,r-.106],[h-b,r],[y+b,w]])pos.push(x,a,z);
    if(i)for(let j=0;j<8;j++){
      const u=i+j,v=i+(j+1)%8;
      tri.push(u-8,v-8,u,u,v-8,v);
    }
  }
  const end=pos.length/3-8;
  for(let j=1;j<7;j++)tri.push(0,j+1,j,end,end+j,end+j+1);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setIndex(tri);
  geo.computeVertexNormals();
  return geo;
}

function shell(utility){
  const belt=utility?1.054:.924,top=utility?1.765:1.465;
  const aft=utility?-2.235:-1.738,rear=utility?-2.016:-.93;
  const backlight=utility?-2.31:-2.15;
  return {
    belt,top,aft,rear,
    body:loft([[-2.33,.337,belt-.082,.734,.751],
      [backlight,.243,belt+.036,.833,.847],[-1.73,.223,belt+.046,.893,.869],
      [-.55,.204,belt+.009,.896,.877],[.94,.206,belt,.898,.874],
      [1.43,.207,belt-.015,.892,.866],[2.05,.211,belt-.088,.865,.843],
      [2.29,.25,belt-.18,.762,.765],[2.322,.37,belt-.195,.637,.696]]),
    cabin:loft([[aft,belt+.008,belt+.103,.814,.793],
      [rear,belt,top-.031,.86,.71],[rear+.19,belt,top,.866,.712],
      [.27,belt-.026,top,.86,.697],[.488,belt-.026,top-.038,.85,.696],
      [1.18,belt-.029,belt+.091,.806,.793]]),
    roof:loft([[rear-.051,top-.079,top-.047,.63,.635],
      [rear+.15,top-.031,top+.013,.674,.641],
      [.24,top-.031,top+.018,.67,.64],[.51,top-.084,top-.043,.636,.616]])
  };
}

function snapshot(scene,materials,name,angle,y){
  const p=parts(scene,materials,name);
  const local=p.frame(-108.3046,-71.974,angle);
  const frame=(u,v,a)=>{
    const q=local.at(u,v,y);
    return p.frame(q.x,q.z,angle+a,q.y);
  };
  const {car,contact}=parkedCars(p,frame);
  function finish(){
    p.finish();
    for(const batch of p.root.children)batch.castShadow=false;
    p.root.visible=false;
    return p.root;
  }
  return {car,frame,solid:p.solid,contact,finish};
}

// Reuse the same vehicle sections in independent builders and street frames.
export function parkedCars(p,frame){
  const {solid,metal}=p;
  const paint=p.material('vehicle_paint',{roughness:.31,metalness:.24});
  const panes=p.material('vehicle_tint',{roughness:.19,metalness:.35});
  // Soft, local tyre contact on the paving, including in unshadowed LODs.
  const data=new Uint8Array(32*32*4);
  for(let i=0;i<1024;i++){
    const x=((i%32)-15.5)/16,z=((i>>5)-15.5)/16;
    data[4*i+3]=Math.round(165*Math.max(0,1-1.16*(x**4+z**4)));
  }
  const map=new THREE.DataTexture(data,32,32);
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  const contact=new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false});
  const styles=[];
  const tire=new THREE.CylinderGeometry(1,1,1,22);
  function car(u,v,heading,col,suv=false,ev=false,spare=false,blackout=false){
    const f=frame(u,v,heading);
    const {body,cabin,roof,belt,top,aft,rear}=styles[+suv]??=shell(suv);
    f.face(contact,0,0,.009,5.79,2.67,0,-Math.PI/2);
    f.shape(body,col,0,0,0,1,1,1,paint);
    f.shape(cabin,blackout?0x171d29:suv?0x23323e:0x32424f,0,0,0,1,1,1,panes);
    f.shape(roof,col,0,0,0,1,1,1,paint);
    f.box(rubber,-.015,0,.242,4.19,1.56,.135);
    const plate=ev?0x258360:0x194791;
    for(const s of [-1,1]){
      // Window frames and slanted front and rear pillars.
      f.tube(col,[rear,.673*s,top-.041],[.452,.667*s,top-.048],.039,paint);
      f.tube(col,[.44,.681*s,top-.055],[1.174,.786*s,belt+.042],.044,paint);
      f.tube(col,[rear,.661*s,top-.065],[aft,.767*s,belt+.078],suv?.089:.066,paint);
      for(const x of suv?[-1.347,-.277]:[-.25]){
        f.tube(ink,[x,.727*s,top-.076],[x+.055,.851*s,belt+.002],.054,solid);
      }
      f.tube(alloy,[aft,.826*s,belt+.055],[1.116,.842*s,belt+.018],.016);
      f.tube(ink,[-.201,.892*s,belt-.044],[-.199,.896*s,.319],.008,solid);
      f.tube(ink,[.828,.802*s,belt+.101],[.85,.986*s,belt+.12],.033,solid);
      f.oval(col,.87,1.007*s,belt+.139,.105,.115,.066);
      for(const x of [-1.124,-.019])f.box(alloy,x,.891*s,belt-.093,.18,.026,.026,metal);
      const rad=suv?.352:.325;
      for(const x of [-1.44,1.43]){
        // Tyre, inset cast rim and eight bladed spokes.
        const disk=(d,r,width,color,mat)=>f.shape(tire,color,x,d*s,rad,r,r,width,mat,0,Math.PI/2);
        disk(.821,rad,.246,rubber,solid);
        const rimColor=blackout?0x262933:alloy;
        disk(.947,rad*.675,.013,rimColor,metal);
        disk(.955,rad*.586,.007,blackout?0x111217:0x393d43,metal);
        for(let j=0;j<8;j++){
          const a=j*Math.PI/4;
          f.tube(rimColor,[x,s*.961,rad],[x+rad*.59*Math.cos(a),s*.961,rad+rad*.59*Math.sin(a)],.016);
        }
        disk(.967,.064,.019,blackout?0x383c40:chrome,metal);
      }
      // Lamp lenses wrap around each corner.
      f.box(ink,2.292,s*.557,belt-.276,.079,.401,.146,solid,-s*.19);
      f.box(0xe5edf5,2.332,s*.562,belt-.26,.036,.372,ev?.054:.093,metal,-s*.19);
      f.box(0xc32231,-2.315,s*.573,belt-.21,.041,.367,.151,metal,s*.14);
      f.box(0xc32231,-2.221,s*.788,belt-.207,.194,.04,.121,metal,s*.36);
      f.box(0xff8080,-2.338,s*.574,belt-.175,.016,.28,.022,metal);
      if(suv)f.box(blackout?alloy:ink,-.766,.542*s,top+.045,2.18,.055,.057,solid);
    }
    f.box(ink,2.325,0,belt-.307,.038,.86,.212,solid);
    if(!ev)for(let i=-1;i<=1;i++)f.box(alloy,2.347,0,belt-.294+i*.057,.016,.83,.016,metal);
    f.box(ink,2.32,0,.348,.056,1.28,.096,solid);
    f.box(plate,2.362,0,.476,.019,.421,.133);
    f.box(chrome,-2.34,0,belt-.124,.029,.818,.023,metal);
    if(spare){
      f.tube(ink,[-2.265,0,.874],[-2.546,0,.874],.399,solid);
      f.tube(col,[-2.544,0,.874],[-2.589,0,.874],.36,paint);
    }
    f.box(plate,spare?-2.606:-2.343,0,spare?.825:belt-.297,.025,.425,.137);
  }

  return {car,contact};
}

export function addBendCar(scene,materials){
  const {car,finish}=snapshot(scene,materials,'仁德楼 · 105326 和 105345 砖地弯道',Math.PI/15,.175);
  car(31.3,26.98,-.048,0x181d26,true,true,true,true);
  return finish();
}

export function addRendeParking(scene,materials){
  const {car,frame,solid,contact,finish}=snapshot(scene,materials,'仁德楼 · 105040 和 105109 停车实拍',azimuth,.18);
  // At the grass edge all nine visible rears face the camera. The two cars
  // by the steps face out, leaving access to the central entrance.
  for(const [u,v,c,suv,ev,spare] of [
    [-19.93,28.44,0x242932,true],[-17.36,28.45,0xe5e5e1,true],
    [-14.82,28.63,0xcd5725,true],[-12.42,28.58,0x62686c,false,true],
    [-9.94,28.68,0xeeeeef],[-7.48,28.31,0x786961],
    [-4.95,28.34,0xb3b4b8],[-2.49,28.43,0xd6d2c8,true,true,true],[0,28.39,0x595c62]
  ])car(u,v,-Math.PI/2,c,suv,ev,spare);
  // Keep the rear quarter clear of the 3.5 m stair cheek.
  car(4.59,21.98,Math.PI/2,0x172638,true,true);
  car(6.99,21.98,Math.PI/2,0x232932);
  car(26.55,34.98,Math.PI,0xc6c7ca);
  car(26.3,32.31,Math.PI,0xe9e9e8);
  car(26.37,29.72,Math.PI,0x1f282f,false,true);

  // In the close view both clusters stand against the facade, separate
  // from the driveway. The bicycle sits between the scooters and blue cover.
  const rim=new THREE.TorusGeometry(.204,.05,6,18);
  const bikeRim=new THREE.TorusGeometry(.293,.026,5,19);
  function scooter(u,v,heading,col,cover=false){
    const f=frame(u,v,heading);
    f.face(contact,0,0,.008,1.94,.76,0,-Math.PI/2);
    for(const x of [-.49,.49]){
      f.shape(rim,rubber,x,0,.254,1,1,1,solid);
      f.tube(alloy,[x,-.049,.254],[x,.049,.254],.16);
      f.tube(ink,[x,-.057,.254],[x,.057,.254],.114,solid);
      f.tube(ink,[x,0,.254],[.77*x,0,.67],.063);
    }
    f.box(ink,0,0,.336,.964,.375,.104);
    f.oval(col,-.37,0,.552,.358,.22,.181);
    f.oval(ink,-.3,0,.707,.364,.207,.094);
    f.box(0xbd202a,-.71,0,.544,.048,.184,.082);
    f.box(0x257760,-.727,0,.432,.026,.211,.098);
    f.oval(col,.372,0,.626,.122,.174,.335,0,0,.18);
    f.tube(ink,[.369,0,.622],[.312,0,1.02],.055);
    f.tube(ink,[.312,-.319,1.02],[.312,.319,1.02],.026);
    f.oval(col,.314,0,.991,.118,.145,.091);
    f.oval(0xdedeca,.423,0,.992,.021,.087,.052);
    for(const s of [-1,1]){
      f.tube(ink,[.314,.168*s,1.019],[.327,.313*s,1.22],.013);
      f.oval(chrome,.327,.313*s,1.22,.029,.072,.057);
    }
    if(cover){
      f.oval(0x25458c,-.291,0,.83,.514,.302,.343);
      f.box(0x27498a,-.301,0,.796,.844,.574,.381);
    }
  }
  const toward=-Math.PI/2;
  scooter(-7.89,19.92,toward+.09,0x522832);
  scooter(-7.12,19.96,toward-.13,0x252630);
  scooter(-6.36,20.07,toward+.1,0xe0c3b0);
  scooter(-5.51,20.14,toward-.04,0xead9b4);
  scooter(-4.68,19.92,toward+.14,0x343438);
  scooter(-3.94,19.77,toward-.055,0x292a30);
  scooter(8.48,20.95,toward-.16,0xe6e2dc);
  scooter(9.26,21.06,toward+.12,0xa92e26);
  scooter(10.07,21.23,toward-.21,0xb5b6a3);
  scooter(11.78,20.86,toward+.02,0x262b35,true);
  scooter(12.63,20.33,toward-.1,0x862e28);
  const bike=frame(10.95,21.06,toward+.14);
  bike.face(contact,0,0,.007,1.94,.38,0,-Math.PI/2);
  for(const x of [-.504,.504]){
    bike.shape(bikeRim,rubber,x,0,.319,1,1,1,solid);
    for(let i=0;i<6;i++){
      const a=.293*Math.cos(i*Math.PI/6),b=.293*Math.sin(i*Math.PI/6);
      bike.tube(alloy,[x-a,0,.319-b],[x+a,0,.319+b],.004);
    }
    bike.tube(ink,[x,0,.32],[x<0?-.179:.373,0,.831],.021);
    bike.tube(ink,[x<0?x:.373,0,x<0?.32:.831],[0,0,.322],.023);
  }
  bike.tube(ink,[0,0,.322],[-.204,0,.895],.024);
  bike.tube(ink,[-.179,0,.831],[.373,0,.831],.022);
  bike.tube(ink,[.373,0,.8],[.349,0,1.004],.019);
  bike.tube(ink,[.349,-.268,1.004],[.349,.268,1.004],.017);
  bike.oval(ink,-.204,0,.898,.128,.092,.042);
  return finish();
}
