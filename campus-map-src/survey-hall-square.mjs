import {bridgeGarden} from './survey-hall-garden.mjs';
import * as THREE from 'three';

function paving(kit,f){
  // Large border stones around small staggered flags. Keep the road curb
  // outside this rectangle. The middle transverse strip passes behind the sign.
  const w=43.6,d=16.88,mid=-17.82;
  const flags=kit.texture('ting_granite_setts',3072,1152,g=>{
    g.scale(3072/w,1152/d);
    g.fillStyle='#a29c94';g.fillRect(0,0,w,d);
    for(let row=0;row<43;row++){
      for(let j=-1;j<55;j++){
        const ch=201+Math.round(3*Math.sin(j*878+row*579)+2*Math.cos(row*525-j*21));
        g.fillStyle='rgb('+ch+','+(ch-4)+','+(ch-9)+')';
        g.fillRect(.81*j+(row%2)*.405,row*.405,.8,.396);
      }
    }
    for(const u of [-18,-9,9,18]){
      g.fillStyle='#837f7b';g.fillRect(w/2+u-.12,0,.24,d);
      g.fillStyle='#726d6d';g.fillRect(w/2+u-.094,0,.188,d);
    }
    for(const v of [-11.1,-18.5,-25.95]){
      g.fillStyle='#837f7b';g.fillRect(0,mid-v-.117,w,.234);
      g.fillStyle='#726d6d';g.fillRect(0,mid-v-.087,w,.174);
    }
  },{roughness:.83});
  flags.map.anisotropy=8;
  f.box(0xffffff,0,mid,.28,w,d,.013,flags);
}

function cycads(kit,f){
  // Short, radial pinnate leaves above the stone edging.
  const foliage=kit.material('ting_cycads',{roughness:.83,side:THREE.DoubleSide});
  const vertices=[],indices=[];
  function arc(t){return .17*t+.37*Math.sin(t*2.71)}
  for(let i=0;i<24;i++){
    const t=.064+i*.038,r=.132*Math.pow(Math.sin(t*Math.PI),.66);
    for(const s of [-1,1]){
      const j=vertices.length/3;
      vertices.push(t,arc(t),0,t+.158,arc(t+.1)+.015,s*r,t+.034,arc(t+.034),0);
      indices.push(j,j+1,j+2);
    }
  }
  const frond=new THREE.BufferGeometry();
  frond.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  frond.setIndex(indices);frond.computeVertexNormals();
  const leaf=new THREE.BufferGeometry();
  leaf.setAttribute('position',new THREE.Float32BufferAttribute([
    0,0,0,.42,.07,.24,.51,.16,0,.42,.07,-.24,1,0,0
  ],3));
  leaf.setIndex([0,1,2,0,2,3,2,1,4,2,4,3]);leaf.computeVertexNormals();
  for(const s of [-1,1]){
    const u=s*18.05,v=-7.15;
    f.box(0xd6cfc5,u,v,.425,2.06,4.52,.303);
    f.box(0x564639,u,v,.581,1.86,4.29,.021);
    f.tube(0x66553e,[u,v,.537],[u,v,1.033],.19,kit.solid);
    for(let i=0;i<32;i++){
      const h=i/32,l=1.358-.33*h;
      f.shape(frond,[0x23482f,0x38532e,0x345537,0x1f4126][i%4],u,v,.94+.12*h,l,l,l,foliage,i*2.4,0,.84*h-.132);
    }
    f.box(0x48442f,s*21.106,-8.34,.329,4.406,1.779,.119);
    f.box(0x979187,s*21.106,-9.231,.351,4.446,.074,.16);
    for(let j=0;j<2;j++){
      for(let i=0;i<19;i++){
        const x=s*(19.28+.204*i);
        const z=-8.71+.783*j,h=.703+.044*Math.sin(i),r=.401+.197*j;
        f.oval(j?0x542a34:0x264424,x,z,h,.34,.414,r,i*.821);
        const colors=j?[0x77323e,0x65323f,0x91354e,0x623438]:[0x3c6329,0x446732,0x294b29,0x586f2b];
        for(let k=0;k<43;k++){
          const t=(k+.5)/43,a=2.4*k+i*8.74,b=Math.sqrt(1-t*t),size=.09+.04*Math.sin(i*23+k);
          const xx=x+.326*b*Math.cos(a),zz=z+.408*b*Math.sin(a);
          f.shape(leaf,colors[k%4],xx,zz,h+r*t-.013,size,size,size,foliage,a,.28*Math.sin(a),.43+.32*t);
        }
      }
    }
  }
}

export function hallSquare(kit,f,heads){
  bridgeGarden(kit,f,heads);
  paving(kit,f);
  cycads(kit,f);
  // Unequal intervals along the curb in the high-angle photograph.
  const coneParts=[[0xa02323,.14,.123,.063],[0xf4bc22,.123,.067,.284],[0xf4efe8,.067,.057,.049],[0xc82a28,.057,.039,.089]]
    .map(([c,r0,r1,h])=>[c,new THREE.CylinderGeometry(r1,r0,h,18),h]);
  for(const u of [19.63,13.33,8.83,5.73,2.43,.63,-1.37,-6.47,-9.87,-12.77,-16.37]){
    const v=-25.84;
    f.box(0x222021,u,v,.308,.331,.331,.046,kit.solid,.035*Math.cos(u));
    let y=.331;
    for(const [c,mesh,h] of coneParts){
      f.shape(mesh,c,u,v,y+h/2,1,1,1,kit.solid);y+=h;
    }
  }
  const arrow=new THREE.Shape();
  arrow.moveTo(-2.2,-.086);arrow.lineTo(.95,-.086);arrow.lineTo(.95,-.397);
  arrow.lineTo(2.26,0);arrow.lineTo(.95,.397);arrow.lineTo(.95,.086);
  arrow.lineTo(-2.2,.086);arrow.closePath();
  const paint=new THREE.ShapeGeometry(arrow);
  for(const [u,v] of [[3.3,-29.5],[2,-35.47]])f.shape(paint,0xf0ece1,u,v,.171,1,1,1,kit.solid,0,-Math.PI/2);
}
