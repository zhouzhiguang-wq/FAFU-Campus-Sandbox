import * as THREE from 'three';
import {parkedCars} from './survey-rende-parking.mjs';

// 161359, 00:24–01:19. The fence steps back at the first car, leaving
// a strip of open paving. Keep the gap beside the red car clear.
export function jingyiStreet(kit,f,rect,grid){
  const {box,tube}=f;
  const {car}=parkedCars(kit,(u,v,a)=>kit.frame(u,v,a,.213));
  rect(grid,161.75,196,-10.49,-4.43,.213,3.1,0xd4dbac);
  for(const [u,v,a,c,suv,ev] of [
    [163.53,-7.66,.018,0x526369,false,true],
    [166.66,-7.44,-.015,0x872534],
    [169.87,-7.56,.031,0xeee9e0],
    [173.15,-7.6,.014,0xe6e5df,true],
    [176.43,-7.41,-.026,0x1d2329,true],
    [179.73,-7.71,.022,0xf2f0ee,true,true],
    [183.01,-7.62,-.025,0xebece9],
    [193.71,-7.53,.026,0xb02833]
  ])car(u,v,-Math.PI/2+a,c,suv,ev);
  // The single car on the apron faces the building.
  car(157.83,-30.76,-Math.PI/2+.06,0x584e4d);
  const placard=kit.frame(155.96,-25.62,.48);
  placard.box(0x28777c,0,0,.297,.76,.59,.165);
  placard.box(0x394144,0,0,.818,.067,.072,.996);
  placard.box(0x24363a,0,0,1.349,.672,.058,.847);
  const sign=kit.texture('jingyi_mobile_notice',256,320,c=>{
    c.fillStyle='#377e93';c.fillRect(0,0,256,320);
    c.fillStyle='#eee7da';c.beginPath();c.arc(128,84,63,0,Math.PI*2);c.fill();
    c.fillStyle='#272f32';c.font='bold 77px sans-serif';c.fillText('停',128,85);
    // Lower lines are indistinct on this smaller board. Keep their spacing.
    c.fillStyle='#d3e5e7';
    for(const y of [177,235])for(let i=0;i<4;i++){
      c.fillRect(20+i*55,y,48,12);c.fillRect(24+i*55,y+17,40,8);c.fillRect(20+i*55,y+30,47,9);
    }
    c.fillRect(29,296,198,5);
  });
  placard.face(sign,0,.034,1.35,.613,.782);

  // Opposite the portico are two transverse grates. At the east path the
  // openings lie along the paint line, perpendicular to the path.
  for(const [u,v] of [[114,-10.79],[133.4,-20.23],[159.36,-20.19],
    [162.27,-10.83],[182.84,-10.83],[182.84,-20.19]]){
    box(0x545451,u,v,.219,.932,.495,.012);
    box(0x1d2120,u,v,.229,.897,.451,.012);
    for(let i=-8;i<=8;i++)box(0x424342,u+i*.052,v,.24,.019,.452,.014,kit.metal);
    for(const d of [-.24,0,.24])box(0x4a4d48,u,v+d,.241,.924,.023,.017,kit.metal);
  }
  for(const [u,v,a,w] of [[161.75,-6.48,Math.PI/2,4.1],[178.87,-4.43,0,34.26],[196,-7.46,Math.PI/2,6.06]]){
    const wall=kit.frame(u,v,a);
    wall.box(0x1a4837,0,0,1.122,w,.115,2.245,kit.metal);
    for(let j=-w/2+.08;j<w/2;j+=.158)
      wall.box(0x26503d,j,0,1.12,.059,.241,2.24,kit.metal);
  }
  for(let j=0;j<8;j++)box(0xd3a449,115.39+j*6.4,-8.668,2.109,.137,.025,.086);
  for(const z of [-4.65,1.48,8.1]){
    box(0x2b6784,112.78,z,1.75,.052,.65,.342);
    for(let j=-1;j<=1;j++)box(0xd7e5e4,112.746,z,1.75+j*.061,.012,.51,.017);
  }
  // Narrow bare soil shoulder and the heaviest, dry clump above the return.
  box(0x816447,137.17,-9.51,.143,49.13,1.91,.284);
  box(0x495e29,178.94,-2.82,1.16,34.38,3.15,2.32);
  const pos=[],rgb=[];
  let seed=161359;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<690;i++){
    const shoulder=i<115;
    const x=shoulder?112.8+rand()*48.63:161.88+rand()*34.1;
    const z=shoulder?-10.15+rand()*1.34:-4.27+rand()*2.89;
    const dry=x>193||shoulder;
    const y=shoulder?.277:2.05;
    const h=shoulder?.12+rand()*.34:1.11+rand()*1.62;
    for(let j=0;j<6;j++){
      const a=rand()*Math.PI*2,d=h*(.35+.62*rand()),len=h*(.67+.33*rand());
      const col=new THREE.Color((dry?[0x9d864c,0x766339,0x766731]:[0x677833,0x778c49,0x86a354])[j%3]);
      const point=(t,w)=>[x+Math.cos(a)*d*t+w*len*.026,y+len*t*(2.42-1.68*t),z+Math.sin(a)*d*t];
      pos.push(...point(0,-1),...point(0,1),...point(.55,1),...point(.55,1),...point(.55,-1),...point(0,-1),
        ...point(.55,-1),...point(.55,1),...point(1,0));
      for(let k=0;k<9;k++)rgb.push(col.r,col.g,col.b);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  geo.computeVertexNormals();
  kit.root.add(new THREE.Mesh(geo,kit.material('jingyi_reeds',{vertexColors:true,side:THREE.DoubleSide})));

  // A low rope, sign and an additional line of scooters turn the corner
  // outside the loading lane at 00:15–00:18.
  tube(0x98958b,[112.25,-10.13,.209],[112.25,-10.13,2.48],.04);
  box(0xa3a39c,112.25,-10.13,2.238,.784,.058,.48,kit.metal,1.21);
  tube(0xe5dfcf,[112.25,-10.13,.61],[109.5,-7.12,.469],.019);
  tube(0xe5dfcf,[109.5,-7.12,.469],[108.35,-5.73,.705],.019);
  // White monitor arm projects above the parking entrance (01:00).
  tube(0x858e8e,[162.01,-4.13,0],[162.01,-4.13,4.95],.077);
  tube(0xabb2aa,[162.01,-4.13,4.61],[162.01,-6.31,4.61],.04);
  tube(0xa1ada8,[162.01,-4.13,4.14],[162.01,-5.36,4.61],.029);
  for(const z of [-5.72,-6.21]){
    box(0xc3c6bd,162.01,z,4.76,.314,.134,.121,kit.metal,0,0,.22);
    box(0x242729,161.85,z,4.725,.018,.104,.109);
  }
}
