import * as THREE from 'three';
import {schoolSeal} from './survey-seal.mjs';
import wordmark from './fafu-wordmark.json';

function polygon(points,Path=THREE.Shape){
  return new Path(points.map(([x,y])=>new THREE.Vector2(x,y)));
}

function letters(){
  const I=polygon([[.05,0],[.95,0],[.95,.04],[.75,.057],[.67,.093],[.67,.907],[.75,.943],[.95,.96],[.95,1],[.05,1],[.05,.96],[.25,.943],[.33,.907],[.33,.093],[.25,.057],[.05,.04]]);
  const F=polygon([[0,0],[.63,0],[.63,.039],[.48,.047],[.416,.085],[.416,.479],[.66,.479],[.742,.43],[.77,.34],[.82,.34],[.82,.671],[.77,.671],[.742,.587],[.66,.544],[.416,.544],[.416,.942],[.76,.942],[.865,.892],[.95,.74],[1,.74],[.981,1],[0,1],[0,.96],[.119,.947],[.177,.914],[.177,.085],[.119,.052],[0,.039]]);
  const A=polygon([[0,0],[.341,0],[.341,.038],[.226,.056],[.213,.105],[.284,.293],[.615,.293],[.692,.081],[.641,.047],[.569,.038],[.569,0],[1,0],[1,.038],[.941,.055],[.899,.102],[.552,1],[.437,1],[.081,.103],[.04,.047],[0,.037]]);
  A.holes.push(polygon([[.307,.35],[.45,.741],[.596,.35]],THREE.Path));
  const U=new THREE.Shape();
  U.moveTo(0,1);U.lineTo(0,.96);U.lineTo(.126,.927);U.lineTo(.126,.355);
  U.bezierCurveTo(.126,-.127,.876,-.108,.876,.337);
  U.lineTo(.876,.914);U.lineTo(1,.96);U.lineTo(1,1);U.lineTo(.648,1);U.lineTo(.648,.96);
  U.lineTo(.779,.913);U.lineTo(.779,.338);U.bezierCurveTo(.779,-.007,.339,-.013,.339,.335);
  U.lineTo(.339,.927);U.lineTo(.469,.96);U.lineTo(.469,1);U.closePath();
  const heart=new THREE.Shape();
  heart.moveTo(.5,0);
  heart.bezierCurveTo(.333,.195,0,.397,0,.693);
  heart.bezierCurveTo(0,.982,.294,1.134,.5,.852);
  heart.bezierCurveTo(.706,1.134,1,.982,1,.693);
  heart.bezierCurveTo(1,.397,.667,.195,.5,0);
  return [[I,-2.106,.438],[heart,-1.568,1.013],[F,-.49,.583],[A,.098,.66],[F,.796,.587],[U,1.371,.702]];
}

export function addLetterSculpture(kit,f){
  // Local x in the drawn lettering points toward -u. Datum is the centre
  // of the stone flights, not the centre line of the oblique bridge.
  const u=-.15,v=-22.55,y=.277,d=.64,front=v-d/2;
  const red=kit.material('ting_red_enamel',{roughness:.39,metalness:.17});
  const ivory=kit.material('ting_white_enamel',{roughness:.42});
  const base=polygon([[-2.39,0],[2.39,0],[2.245,.49],[-2.245,.49]]);
  const body=new THREE.ExtrudeGeometry(base,{depth:d,bevelThickness:.009,bevelSize:.009,bevelSegments:3});
  f.shape(body,0xb3112b,u,v+d/2,y+.009,1,1,1,red,Math.PI);
  f.box(0x930e23,u,v,y+.024,4.8,.675,.046,red);
  const plate=kit.texture('ting_wordmark',2048,236,c=>{
    c.fillStyle='#fff9f3';c.beginPath();
    for(const ring of wordmark.contours){
      c.moveTo(409+801*ring[0][0],212-801*ring[0][1]);
      for(const [x,y] of ring)c.lineTo(409+801*x,212-801*y);
      c.closePath();
    }
    c.fill('evenodd');
    c.font='bold 104px "KaiTi","STKaiti",serif';c.fillStyle='#ffe3c1';
    ['明德','诚智','博学','创新'].forEach((s,i)=>c.fillText(s,1132+264*i,121));
  },{alphaTest:.23,roughness:.58});
  plate.map.anisotropy=8;
  f.face(plate,u-.226,front-.013,.532,2.87,.331,Math.PI);
  schoolSeal(kit,f.shape,u+1.39,front-.014,.532,.264,Math.PI,true,'ting_reverse_seal');
  const glyphs=new Map();
  for(const [letter,x,w] of letters()){
    const heart=x===-1.568,depth=heart?.321:.264;
    if(!glyphs.has(letter))glyphs.set(letter,[
      new THREE.ExtrudeGeometry(letter,{depth,bevelThickness:.009,bevelSize:.014,bevelSegments:3,curveSegments:30}),
      new THREE.ShapeGeometry(letter,30)
    ]);
    const [back,face]=glyphs.get(letter);
    f.shape(back,heart?0xca102b:0x9d112b,u-x,v+depth/2,.788,w,1,1.02,red,Math.PI);
    if(!heart)f.shape(face,0xfffaf4,u-x,v-depth/2-.01,.788,w,1,1.02,ivory,Math.PI);
  }
}
