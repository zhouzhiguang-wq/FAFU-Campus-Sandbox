import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {banner} from './survey-lettering.mjs';

export function addZijin(scene,materials,trees,heads){
  const p=parts(scene,materials,'子衿餐厅东门 · 天演路口与临时巡逻车');
  const {solid,metal,lamp}=p;
  const white=0xeae8dc,steel=0xbac1cb,iron=0x343941,black=0x171820;
  // RD40, measured from the rounded kerb next to TD2. Keep the stripes
  // between the two continuous white edge markings of the side street.
  const r=p.frame(167.132,96.618,.092);
  for(let j=-3;j<=3;j++)r.box(white,1.91,.814*j,.136,2.94,.411,.012);
  r.box(white,.14,0,.136,.139,5.638,.014);
  const w=p.frame(0,0);
  const corner=[[167.03,99.68],[166.48,99.69],[165.96,99.85],[165.49,100.12],
    [165.10,100.50],[164.82,100.96],[164.66,101.48]];
  for(let i=1;i<corner.length;i++){
    const [x,z]=corner[i-1], [x2,z2]=corner[i],a=Math.atan2(z2-z,x2-x);
    w.box(0xe6ad2b,(x+x2)/2+.135*Math.sin(a),(z+z2)/2-.135*Math.cos(a),.229,
      Math.hypot(x2-x,z2-z)+.042,.279,.023,solid,a);
  }

  // Portable sign stands on a pair of weighted feet outside the crossing.
  const sign=p.frame(166.89,99.72,-2.151,.147);
  const paint=p.texture('zijin_notice',768,576,g=>{
    const wash=g.createLinearGradient(0,0,728,576);
    wash.addColorStop(0,'#6897b5');wash.addColorStop(1,'#235980');
    g.fillStyle=wash;g.fillRect(0,0,768,576);
    g.strokeStyle='#eeeede';g.lineWidth=6;g.strokeRect(21,21,726,534);
    g.font='bold 224px "Microsoft YaHei",sans-serif';g.fillStyle='#fffffa';
    Array.from('禁止停车').forEach((ch,i)=>g.fillText(ch,219+(i%2)*328,167+Math.floor(i/2)*256));
  });
  sign.box(0x385b73,0,0,1.021,1.133,.028,.791);
  sign.face(paint,0,.019,1.021,1.135,.791);
  for(let s of [-1,1]){
    const x=.552*s;
    sign.tube(steel,[x,0,.043],[x,0,1.419],.018);
    sign.box(iron,x,0,.036,.064,.507,.027,metal);
    for(const b of [-1,1]){
      sign.tube(iron,[x,0,.186],[x,b*.183,.04],.013);
      sign.oval(steel,x,.027,1.021+b*.375,.021,.012,.021);
    }
    sign.oval(s===1?0x8f7e67:0x937a56,x,-.052,.063,.184,.369,.068,.38);
  }
  sign.oval(0x476363,-.488,.23,.085,.52,.169,.151,-.19);
  const barrier=p.frame(151.74,94.6,-1.42,.123);
  for(let j=-2;j<=2;j++){
    const u=j*1.744;
    for(let side of [-1,1]){
      barrier.tube(steel,[u+side*.846,0,.006],[u+side*.846,0,.213],.022);
      barrier.tube(steel,[u+side*.846,0,.213],[u+side*.809,0,.254],.022);
      barrier.box(iron,u+side*.846,0,.013,.105,.099,.022,metal);
    }
    for(let y of [.056,.254])barrier.tube(steel,[u-.825,0,y],[u+.825,0,y],.019);
  }
  // One bent arm, with the two sides of the anniversary banner.
  const f=p.frame(156.81,88.83,.19);
  f.tube(0xe3e6e8,[0,0,.088],[0,0,5.809],.065);
  for(let j=0;j<12;j++){
    const point=i=>[1-Math.cos(i*.124),0,5.81+Math.sin(i*.124)];
    f.tube(0xdedfe3,point(j),point(j+1),.046);
  }
  f.box(0x525965,1.173,0,6.818,.762,.251,.114,metal);
  f.box(white,1.173,0,6.758,.687,.217,.038,lamp);
  heads.push(f.at(1.173,0,6.73));
  f.box(steel,0,0,3.392,1.64,.058,1.204,metal);
  for(let k of [0,1]){
    const map=new THREE.CanvasTexture(banner(k).canvas);map.colorSpace=THREE.SRGBColorSpace;
    const mat=p.material('anniversary_flag',{map});
    for(let s of [-1,1])f.face(mat,s*(k-.5)*.822,s*.037,3.392,.76,1.149,s>0?0:Math.PI);
  }
  // Dark boulders and low ground fixtures on the grass outside the entrance.
  const stone=p.material('zijin_rock',{roughness:.93});
  const boulder=new THREE.DodecahedronGeometry(.5,1);
  for(const [x,z,size] of [[151.22,88.53,2.12],[149.29,87.21,1.61],
    [150.71,86.21,1.42],[149.72,84.54,1.65],[151.58,101.89,1.75],[154.66,102.56,.97]]){
    w.shape(boulder,0x766e68,x,z,.173,size,size*.69,size*.474,stone,x,.211,.109);
  }

  // The small open patrol cart is a snapshot of the vehicle in 104430.
  // Front along -u, curb-facing side on -v. No personal identifiers.
  const car=p.frame(157.88,95.86,-1.402,.135);
  const navy=0x263052,body=0xe9efef,red=0xb42b39;
  const b=(...a)=>car.box(...a);
  b(navy,0,0,.304,2.84,1.304,.154);
  b(body,.068,0,.491,2.667,1.264,.249);
  b(body,1.102,0,1.078,.359,1.26,1.06,solid,0,0,-.13);
  b(body,-1.099,0,.718,.355,1.247,.568,solid,0,0,-.37);
  b(body,.19,0,1.831,2.29,1.34,.109);
  b(black,.16,0,1.765,2.24,1.324,.035);
  b(iron,-.823,0,.969,.393,1.181,.126);
  for(const x of [-.19,.493]){
    b(black,x,0,.737,.445,1.082,.121);
    b(black,x+.157,0,1.024,.119,1.047,.623,solid,0,0,-.153);
  }
  car.tube(iron,[-.975,.31,.793],[-.606,.31,1.105],.032);
  car.oval(black,-.606,.31,1.123,.333,.32,.045,0,0,-.76);
  const glass=p.material('cart_visor',{color:0x8daeb8,opacity:.31,transparent:true,depthWrite:false,roughness:.23});
  b(0xffffff,-.991,0,1.387,.034,1.223,.914,glass,0,0,-.538);
  b(0xffffff,1.274,0,1.544,.076,1.08,.474,glass);
  for(let s of [-1,1]){
    car.tube(body,[-1.245,s*.608,.936],[-.748,s*.608,1.827],.051);
    car.tube(body,[1.19,s*.586,.677],[1.296,s*.586,1.793],.061);
    b(body,1.025,s*.611,1.204,.316,.062,1.21);
    for(let j=0;j<3;j++)b(navy,1.036,s*.646,1.25+j*.084,.234,.021,.046,solid,0,0,.27);
    b(iron,-.953,s*.716,1.184,.071,.119,.178);
    b(red,1.372,s*.481,.534,.047,.129,.123);
    b(0xffe4b7,-1.31,s*.476,.623,.076,.199,.124);
    for(const x of [-.992,.917]){
      const wheel=(z1,z2,r,col)=>car.tube(col,[x,s*z1,.264],[x,s*z2,.264],r,solid);
      wheel(.496,.691,.268,black);
      wheel(.691,.707,.168,steel);
      wheel(.707,.712,.136,iron);
      for(let j=0;j<8;j++)car.tube(steel,[x,s*.72,.264],[x+.148*Math.sin(.7854*j),s*.72,.264+.148*Math.cos(.7854*j)],.01);
      wheel(.712,.728,.048,steel);
    }
  }
  b(steel,-.266,0,1.931,.221,.78,.097,metal);
  b(red,-.266,.226,1.997,.21,.414,.089);
  b(0x265cb4,-.266,-.226,1.997,.21,.414,.089);
  const badge=p.texture('patrol_label',384,168,g=>{
    g.fillStyle='#212f52';g.fillRect(0,0,384,168);
    g.font='bold 103px "Microsoft YaHei",sans-serif';g.fillStyle='#fafafa';g.fillText('巡逻',192,89);
  });
  b(navy,1.338,0,1.082,.106,.725,.3);
  car.face(badge,1.395,0,1.082,.718,.286,-Math.PI*.5);
  p.finish();
}
