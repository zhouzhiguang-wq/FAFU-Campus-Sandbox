import * as THREE from 'three';
import {libraryBank,diningBank,bridgeX} from './survey-zijin-lines.mjs';
import {addLingyunPalms} from './survey-lingyun-palms.mjs';
import {leaves} from './survey-trees.mjs';
import {banner} from './survey-lettering.mjs';

const {sin,cos,PI}=Math;
const smooth=THREE.MathUtils.smoothstep;

// Coordinates are in metres. The two photographed banks have different
// profiles. d is measured from the water towards dry ground on either side.
function bankAt(north){
  const path=north?libraryBank:diningBank;
  const stations=[];
  const step=.05;
  for(let i=0;i<=1240;i++){
    const x=bridgeX+i*step;
    let lo=0,hi=1;
    for(let k=0;k<18;k++){
      const t=(lo+hi)/2;
      if((path.getPoint(t).x>x)===north)lo=t;else hi=t;
    }
    stations.push(path.getPoint((lo+hi)*.5).z);
  }
  return (x,d)=>{
    const i=THREE.MathUtils.clamp((x-bridgeX)/step,0,stations.length-1.001),j=Math.floor(i);
    const edge=THREE.MathUtils.lerp(stations[j],stations[j+1],i-j);
    const z=edge+(north?-d:d);
    const pathEdge=Math.min(54.67,Math.max(48.87,49.06-.22*x));
    const apronEdge=47.534+Math.sqrt(Math.max(0,10.66**2-(x+46.89)**2));
    const ground=north?Math.max(.61,Math.min(5.83,edge-Math.max(pathEdge,apronEdge))):9.05;
    const taper=(1-smooth(d,ground*.58,ground+.21))*smooth(x,bridgeX,-46.8)*(1-smooth(x,8.2,11.1));
    const cover=north?1-smooth(x,-9.1,-5.3):1;
    const mound=north?(.238+.064*cover)*smooth(d,0,1.25):.47*smooth(d,.32,4.38);
    const h=.04+.156*smooth(d,0,.626)+mound+.035*sin(x*1.6+d*1.2)*smooth(d,0,1.1);
    const floor=.041-.053*smooth(d,0,.63);
    const y=d<0?.041+d*.52:THREE.MathUtils.lerp(floor,h,taper);
    return [x,z,y];
  };
}

function slopes(kit,mesh,turf,north,bank,rand){
  const {at}=kit.frame(0,0);
  const points=[],colors=[],indices=[],uv=[];
  const rows=north?[-.15,0,.095,.22,.42,.7,1,1.45,1.98,2.65,3.4,4.3,5.1,6.2]:
    [-.15,0,.095,.22,.42,.7,1,1.45,1.98,2.65,3.4,4.3,5.1,6.2,7.4,8.35,9.18];
  const n=rows.length;
  for(let i=0;i<=310;i++){
    const x=bridgeX+60.5*i/310;
    const lip=.027*sin(6.1*x)+.018*sin(16*x);
    for(let j=0;j<n;j++){
      const d=rows[j]+lip;
      const [u,z,y]=bank(x,d);
      points.push(at(u,z,y));
      const green=smooth(d,.06+.081*cos(2*x),.29+.098*sin(x*4.2));
      const color=new THREE.Color(0x765d47).lerp(new THREE.Color(north?0x889c50:0x738747),green);
      const bare=north?smooth(x,-42,-37)*(1-smooth(x,-35,-31)):smooth(x,-39,-34)*(1-smooth(x,-28,-24));
      color.lerp(new THREE.Color(0x947857),bare*smooth(d,.3,1.7)*(.3+.44*rand()));
      const dry=smooth(d,north?3.3:4.8,north?5.84:8.01);
      const shade=.84+.13*sin(x*.79+z*1.7)+.14*rand()-.39*(1-smooth(d,-.01,.32));
      color.lerp(new THREE.Color(0x91ac68),dry);
      colors.push(...color.multiplyScalar(shade*(1-dry)+dry).toArray());
      uv.push(u/3.8,z/3.8);
      if(i&&j){
        const a=i*n+j;
        indices.push(a-n-1,a-1,a,a-n-1,a,a-n);
      }
    }
  }
  if(!north)indices.reverse();
  mesh(kit,north?'凌云桥东北岸 · 临水缓坡':'凌云桥东南岸 · 棕榈土坡',
    kit.material('grass_bank',{vertexColors:true,map:turf,roughness:1,side:THREE.DoubleSide}),
    points,indices,colors,uv);
}

// Arched blades overhang the eroded lip. Keep the grass short and broken
// upstream of the braced tree and leave the southern outfall uncovered.
function grasses(kit,mesh,north,south,rand){
  const {at}=kit.frame(0,0);
  const points=[],colors=[],idx=[];
  function tuft(bank,x,d,h,count){
    const [u,v,y]=bank(x,d);
    const tint=new THREE.Color([0x59713d,0x536e3c,0x7a9449,0x435b30,0x506935][Math.floor(rand()*5)]);
    for(let j=0;j<count;j++){
      const a=2*PI*rand(),r=h*(.48+.84*rand()),b=h*(.55+.54*rand());
      const dx=cos(a)*r,dz=sin(a)*r,w=Math.min(.022,.031*b+.0025),k=points.length;
      const X=u+dx*.37,Z=v+dz*.37,Y=y-.026;
      const fx=w*cos(a+1.06),fz=w*sin(a+1.06);
      points.push(at(X-fx,Z-fz,Y),at(X+fx,Z+fz,Y),
        at(X+dx*.35-fx*.6,Z+dz*.35-fz*.6,Y+.75*b),
        at(X+dx*.35+fx*.6,Z+dz*.35+fz*.6,Y+.75*b),at(X+dx,Z+dz,Y+b-.385*r));
      idx.push(k,k+1,k+2,k+1,k+3,k+2,k+2,k+3,k+4);
      const m=.84+.4*rand();
      for(const s of [.29,.35,.85,1.16,1.58])colors.push(tint.r*s*m,tint.g*s*m,tint.b*s*m);
    }
  }
  for(let i=0;i<1770;i++){
    const x=-36.4+rand()*29.8,d=.04+rand()**1.7*(2.39+.46*cos(x));
    const h=(.613+.16*sin(1.63*x+d)+.118*sin(x*3.34-3*d))*(.68+.48*rand())*
      (.22+.78*smooth(x,-36.4,-32.2))*(1-.58*smooth(d,1.93,3.49));
    tuft(north,x,d,h,7);
  }
  for(let i=0;i<860;i++){
    const left=i<518,x=left?-45.98+rand()*10.8:-41.5+rand()*15;
    if(!left&&Math.abs(x+30.26)<.9)continue;
    tuft(left?north:south,x,.07+rand()**1.55*2.5,.068+rand()*.132,5);
  }
  for(let j=0;j<139;j++){
    const x=-6.1+rand()*12.85;
    const d=.06+rand()*.31;
    const [,z]=north(x,d);
    if((x-.53)*sin(.216)+(z-51.924)*cos(.216)>3.4||x< -5.84||x>6.97)
      tuft(north,x,d,.49+rand()*.54,6);
  }
  mesh(kit,'北岸长草与零散水草',kit.material('lingyun_grass',{
    vertexColors:true,side:THREE.DoubleSide,roughness:1}),points,idx,colors);
}

function terrace(kit){
  // The short end seen in the telephoto frame is open on the path side.
  const {box,oval}=kit.frame(.53,51.924,-.216);
  const oak=0xc58357,edge=0xe1a576;
  for(let j=0;j<77;j++)box(j%4===0?0x995c3d:0x774431,-5.7+.15*j,0,.457,.146,6.55,.082);
  for(const s of [-1,1])box(0x77452e,0,s*3.17,.278,11.65,.2,.29);
  for(const x of [-5.7,-3.8,-1.9,0,1.9,3.8,5.7]){
    for(const z of [-3.18,3.18])box(0x714634,x,z,.124,.18,.18,.61);
  }
  function post(x,z){
    box(oak,x,z,1.053,.144,.144,1.137);
    box(0x7f442c,x,z,1.527,.154,.154,.024);
    box(edge,x,z,1.632,.158,.158,.033);
  }
  function rail(x,z,a,runs,len){
    const step=len/runs,c=cos(a),s=sin(a);
    for(const h of [.627,1.306])box(oak,x+c*len/2,z+s*len/2,h,len,.091,.079,kit.solid,a);
    box(edge,x+c*len/2,z+s*len/2,1.356,len,.116,.025,kit.solid,a);
    for(let j=0;j<=runs;j++){
      if(j)post(x+j*c*step,z+j*s*step);
      if(j===runs)break;
      const count=Math.round(step/.18);
      for(let k=1;k<count;k++){
        const t=(j+k/count)*step;
        box(oak,x+c*t,z+s*t,.96,.039,.045,.62);
      }
    }
  }
  post(-5.7,3.18);
  rail(-5.7,3.18,0,7,11.4);
  for(const x of [-5.7,5.7])rail(x,3.18,-PI/2,4,6.36);
  rail(5.7,-3.18,PI,2,3.35);
  rail(-5.7,-3.18,0,2,3.35);
  // The stone landing connects to RD56. The low planting stops on either
  // side of the gap in the handrail, leaving a clear walk onto the deck.
  box(0x938c80,0,-4.19,.15,11.62,1.9,.33);
  for(let j=0;j<3;j++)box(0xaca598,0,-3.435-.335*j,.301-j*.063,4.65,.34,.276);
  for(const sign of [-1,1]){
    box(0x655248,sign*3.99,-3.92,.43,3.11,.89,.26);
    for(let j=0;j<14;j++)oval(j%2?0x543738:0x533c46,
      sign*(2.62+j*.212),-3.96,.726,.32,.434,.376+.041*sin(j*7));
  }
}

function bridgehead(kit,survey,north){
  const {tube,box,shape}=kit.frame(0,0);
  const posters=[true,false].map(b=>{
    const map=new THREE.CanvasTexture(banner(b).canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    return kit.material('lingyun_anniversary',{map,side:THREE.DoubleSide});
  });
  for(const [x,z,a] of [[-38.43,54.52,-.61],[-25.61,54.57,-.09]]){
    const {tube,at,box,face}=kit.frame(x,z,a);
    const white=0xdce0e3;
    tube(white,[0,0,.043],[0,0,5.39],.063);
    tube(white,[0,0,.06],[0,0,.53],.091);
    let start=[0,0,5.39];
    for(let j=1;j<=9;j++){
      const t=j*1.23/9,end=[0,.927*(cos(t)-1),5.39+.927*sin(t)];
      tube(white,start,end,.052);
      start=end;
    }
    tube(white,start,[0,-1.43,6.55],.046);
    box(0xbfc3c7,0,-1.77,6.659,.287,.97,.089,kit.metal,0,.304);
    box(0xfffcde,0,-1.783,6.606,.25,.79,.034,kit.lamp,0,.304);
    survey.heads.push(at(0,-1.783,6.58));
    for(const h of [2.56,3.62])tube(0xb7b7af,[0,-.821,h],[0,.821,h],.018);
    for(let j=0;j<2;j++){
      const z=(j*2-1)*.434;
      box(0xb9b6b3,0,z,3.09,.037,.746,1.074);
      face(posters[j],-.026,z,3.09,.712,1.03,PI/2);
      face(posters[j],.026,z,3.09,.712,1.03,-PI/2);
    }
  }
  // Only the plain reverse and the red bands are visible on the near post.
  const [x,z]=north(-39.27,.29);
  tube(0xb0b3b5,[x,z,.003],[x,z,3.29],.025);
  for(let i=0;i<3;i++)tube(0x9d372f,[x,z,.69+i],[x,z,.756+i],.027);
  box(0xb8bbbc,x-.035,z,.492,.64,.046,.419,kit.metal,.17);
  for(const h of [.281,.705])box(0xe5e7e6,x-.035,z,h,.664,.065,.024,kit.metal,.17);
  const [u,v]=north(-33.92,-1.24);
  // Rusted cap and two lines of white lettering, legible in the
  // lower-left corner of 091043 when viewed along the plane of the sign.
  const sign=kit.frame(u,v,.241,-.086);
  const caution=kit.texture('lingyun_water_sign',384,224,g=>{
    g.fillStyle='#f1efe3';g.fillRect(0,0,384,224);
    g.fillStyle='#4184b6';g.fillRect(8,8,368,208);
    g.fillStyle='#f9fcff';g.font='bold 73px "Microsoft YaHei",sans-serif';
    g.fillText('水深危险',192,65);
    g.fillText('请勿靠近',192,157);
  });
  sign.tube(0x48413a,[0,0,-.84],[0,0,1.074],.022);
  sign.box(0x968e7d,0,0,.809,.758,.042,.445,kit.metal);
  sign.face(caution,0,.026,.811,.747,.432);
  for(const h of [.582,1.037])sign.box(0x875c47,0,0,h,.784,.071,.026,kit.metal);

  const cone=new THREE.CylinderGeometry(.036,.129,.49,16);
  for(const [x,z] of [[-36.56,49.55],[-36.11,50.52],[-34.08,53.93],[-33.18,53.92]]){
    box(0x343238,x,z,.307,.305,.305,.055);
    shape(cone,0xffce23,x,z,.568,1,1,1,kit.solid);
    tube(0xd53241,[x,z,.678],[x,z,.785],.063,kit.solid);
  }
  for(const [i,x] of [-31.9,-30.49,-29.2,-26.38,-23.91,-22.72,-21.6].entries()){
    survey.moped(x,53.42-.033*(x+31.9),.274,1.304+.22*sin(i*4),i,kit);
  }
}

function trees(kit,survey,north,rand){
  const {at,shape,tube}=kit.frame(0,0);
  const plane=new THREE.PlaneGeometry();
  const foliage=kit.material('summer_sprays',{map:leaves(rand),alphaTest:.34,
    side:THREE.DoubleSide,roughness:.98});
  // Mature round crowns shade the path. Keep a gap through the younger
  // water-side trees, particularly around the wooden lookout.
  for(const [x,z,h,r] of [[-35.4,46.53,8.67,3.84],[-32.2,47.66,9.66,4.16],
    [-26.1,46.51,9.27,4.04],[-20.34,46.17,10.83,4.17],[-13.77,46.07,9.3,3.75],
    [-29.26,55.04,8.38,2.44],[-24.42,54.81,7.98,2.09],[-14.9,53.84,6.7,1.87],
    [8.6,50.26,6.31,2.16]]){
    survey.trees.push({base:at(x,z,0),h,crownRadius:r,stemRadius:.19});
  }
  function stem(a,b,r,col=0x362a23){
    tube(col,a,b,r,kit.solid);
  }
  function spray(p,r,tint,n){
    const [x,z,y]=p;
    for(let i=0;i<n;i++){
      const a=i*2.4,s=r*(.75+rand()*.53),v=rand()*.98-.42;
      shape(plane,tint,x+.34*r*cos(a),z+.34*r*sin(a),y+v*.54*r,
        s,1,s*1.06,foliage,a,v-.23,rand()*2-1);
    }
  }
  function sapling(x,d,h,r,lean,stakes,bare=0){
    const [u,v,y]=north(x,d);
    const point=(dx,dz,f)=>[u+dx,v+dz,y+f*h];
    const base=point(0,0,-.034),knee=point(.02,-lean*.51,.185);
    const fork=point(.08,lean,.417),top=point(-.07,lean*1.24,.647);
    stem(base,knee,r);stem(knee,fork,r*.84);stem(fork,top,r*.6);
    for(let i=0;i<5;i++){
      const a=i*1.257;
      stem(point(cos(a)*r*.56,sin(a)*r*.56,.135),point(cos(a)*r*1.7,sin(a)*r*1.7,-.012),.29*r);
    }
    for(let j=0;j<stakes;j++){
      const a=j*PI*2/stakes+1.63;
      const foot=north(x+cos(a)*1.49,d-sin(a)*1.34);foot[2]-=.065;
      tube(j===0?0x75797a:0x292524,foot,point(.064,lean,.464),j===0?.034:.043);
    }
    if(stakes)tube(0x181a16,point(.08,lean,.402),point(.08,lean,.435),r*.932);
    for(let j=0;j<9;j++){
      const a=j*2.4,b=h*(.077+.059*rand()),f=.55+.26*rand();
      const arm=point(b*cos(a),lean+b*sin(a),f);
      stem(j<4?fork:top,arm,r*.265);
      for(let k=-1;k<=1;k++){
        const q=a+k*.73,length=b*(1.4+rand()*.48)*(x> -24?.84:1);
        const end=point(length*cos(q),lean+length*sin(q),f+.093*rand()+.071);
        stem(arm,end,.014);
        if(j<bare)continue;
        spray(end,h*(x> -24?.104:.139)+h*.081*rand(),j%3?0xd2e997:0xfff581,7);
      }
    }
  }
  sapling(-37.17,1.08,4.57,.148,.26,3,4);
  sapling(-33.43,2.43,3.19,.059,-.18,2,4);
  sapling(-22.3,5.24,4.68,.115,.071,2,7);
  sapling(-21.17,5.79,3.05,.053,-.052,0,8);
  sapling(-16.47,5.25,4.05,.083,-.21,0,8);
  sapling(-35.93,2.64,4.12,.074,.06,0,8);
  for(const [x,z,h,r] of [[-34.81,54.81,6.07,2.01],[-31.12,55.09,7.47,1.95],
      [-28.36,55.75,7.02,2.54],[-33.68,47.3,8.5,3.84]]){
    const base=[x,z,.09];
    stem(base,[x,z,h*.61],.164);
    for(let j=0;j<14;j++){
      const a=2.4*j;
      const p=[x+r*.65*cos(a),z+r*.65*sin(a),h*(.48+rand()*.43)];
      stem([x,z,h*.41],p,.054);
      spray(p,r*.87,j%3?0x91b295:0xb4c187,11);
    }
  }
}

export function addLingyun(kit,survey,turf,mesh){
  let seed=91029;
  const rand=()=>(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
  const north=bankAt(true),south=bankAt(false);
  slopes(kit,mesh,turf,true,north,rand);
  slopes(kit,mesh,turf,false,south,rand);
  grasses(kit,mesh,north,south,rand);
  terrace(kit);
  bridgehead(kit,survey,north);
  trees(kit,survey,north,rand);
  addLingyunPalms(kit,survey,south);
}
