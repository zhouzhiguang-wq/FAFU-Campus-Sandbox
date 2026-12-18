import * as THREE from 'three';

// T11, inside of the south teaching bar. Positions are estimates from the
// west end of the 3F gallery. The drive opens under the east cross gallery.
export function southCourt(kit,f){
  const {box,face,tube,shape}=f;
  let seed=145937;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const up=-Math.PI/2;
  const top=.172;
  const ground=kit.texture('mx5_lawn',1024,256,ctx=>{
    ctx.fillStyle='#868448';
    ctx.fillRect(0,0,1024,256);
    for(let j=0;j<1150;j++){
      const x=rand()*1024,z=rand()*256,r=rand()*38+4;
      const color=ctx.createRadialGradient(x,z,0,x,z,r);
      color.addColorStop(0,['#474d1f62','#8f764659','#63843873','#c9b67844'][j%4]);
      color.addColorStop(1,'transparent');
      ctx.fillStyle=color;
      ctx.fillRect(x-r,z-r,2*r,2*r);
    }
    const img=ctx.getImageData(0,0,1024,256);
    for(let k=0;k<img.data.length;k+=4){
      const d=38*(rand()-.5);
      for(let c=0;c<3;c++)img.data[k+c]+=d;
    }
    ctx.putImageData(img,0,0);
  });
  box(0x716742,44.5,-9,.075,68,18,.15);
  face(ground,44.5,-9,top,68,18,0,up);

  // Staggered dark red pavers. Preserve the uninterrupted brick surface
  // through the turning area, including the open throat at the east.
  const pavers=kit.texture('mx5_pavers',512,512,ctx=>{
    ctx.fillStyle='#553a37';
    ctx.fillRect(0,0,512,512);
    for(let i=0;i<64;i++){
      for(let j=0;j<=32;j++){
        const x=16*j-(i%2)*8,y=i*8,d=Math.round(19*rand());
        ctx.fillStyle='rgb('+(132+d)+','+(68+d)+','+(65+d)+')';
        ctx.fillRect(x,y,15.4,7.5);
        ctx.fillStyle='#fad4c027';
        ctx.fillRect(x,y,15.4,.9);
      }
    }
  },{roughness:.66});
  pavers.map.wrapS=pavers.map.wrapT=THREE.RepeatWrapping;
  pavers.map.repeat.set(2.5,1.5);
  const drive=kit.material('mx5_drive_pavers',{map:pavers.map.clone(),roughness:.66});
  drive.map.repeat.set(6,.66);
  drive.map.needsUpdate=true;
  const deck=(x1,x2,z1,z2,mat)=>{
    const x=(x1+x2)/2,z=(z1+z2)/2;
    box(0x553936,x,z,.165,x2-x1,z2-z1,.058);
    face(mat,x,z,.199,x2-x1,z2-z1,0,up);
  };
  deck(28,43,-12.4,-2.7,pavers);
  deck(43,78.5,-8.3,-4.3,drive);
  for(const z of [-8.3,-4.3])box(0x73645c,60.75,z,.184,35.5,.115,.062);
  for(const z of [-12.4,-2.7])box(0x73645c,35.5,z,.184,15,.1,.062);
  for(const [x,z,d] of [[28,-7.55,9.7],[43,-10.35,4.1],[43,-3.5,1.6]])
    box(0x695e55,x,z,.184,.105,d,.062);

  // The two rows of text read from the balcony, with cross hatching on
  // all four sides of the sign. 04.3 s shows four triangles on each end.
  const marking=kit.texture('mx5_fire_lane',512,768,ctx=>{
    ctx.strokeStyle=ctx.fillStyle='#f2c078';
    ctx.lineWidth=10;
    ctx.lineJoin='round';
    ctx.strokeRect(8,8,496,752);
    ctx.strokeRect(56,78,400,612);
    ctx.beginPath();
    for(const flip of [1,-1]){
      for(let j=0;j<=8;j++){
        ctx[j?'lineTo':'moveTo'](8+62*j,384+flip*(j%2?306:376));
      }
      for(let j=0;j<=8;j++){
        ctx[j?'lineTo':'moveTo'](256+flip*(j%2?200:248),8+94*j);
      }
    }
    ctx.stroke();
    ctx.font='bold 66px "Microsoft YaHei", sans-serif';
    for(const [text,y] of [['禁止占用',256],['消防通道',512]]){
      Array.from(text).forEach((t,i)=>ctx.fillText(t,121+90*i,y));
    }
  },{alphaTest:.26,roughness:.74});
  face(marking,35.45,-7.6,.213,4.5,6.86,0,up);

  // Dark continuous drain at the tile eave. Narrow stone lip and the
  // breaks between the successive grates are visible from above.
  box(0x39332e,11.36,-9.0,.175,.32,17.9,.055);
  for(const x of [11.2,11.52])box(0x615b4c,x,-9,.193,.027,17.9,.036);
  for(let j=0;j<30;j++)box(0x676054,11.36,-17.94+j*.6,.206,.31,.035,.016);

  // Sparse crowns made of short sprays. They leave the lower window
  // grilles visible instead of hiding the ground floor behind solid trees.
  const vertices=[];
  const leaves=kit.material('mx5_leaf',{side:THREE.DoubleSide,roughness:.94});
  for(let i=0;i<38;i++){
    const angle=i*2.4,r=.13+.69*rand(),h=rand()-.4;
    const x=Math.cos(angle)*r,z=Math.sin(angle)*r;
    const a=.07*Math.sin(angle),b=.07*Math.cos(angle);
    vertices.push(x-a,h,z+b,x*.71,h-.12,z*.71,x+a,h,z-b,
      x+a,h,z-b,x*1.2,h+.09,z*1.2,x-a,h,z+b);
  }
  const spray=new THREE.BufferGeometry();
  spray.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  spray.computeVertexNormals();

  function tree(x,z,h,staked=false,tall=false,dense=false){
    const twig=0x544131,base=[x,z,top],fork=[x+.085*rand(),z-.048,top+h*.38];
    const tint=tall?[0x614032,0x66493a,0x55362a]:[0x47622e,0x576b31,0x6a7835,0x42522e];
    tube(twig,base,fork,h*.017,kit.solid);
    if(staked){
      const angle=rand()*2;
      for(let j=0;j<3;j++){
        const a=angle+j*2.094;
        tube(0x51432d,[x+.57*Math.cos(a),z+.57*Math.sin(a),top],
          [x-.07*Math.cos(a),z-.07*Math.sin(a),top+.38*h],.028,kit.solid);
      }
    }
    const n=dense?11:7;
    for(let i=0;i<n;i++){
      const a=i*2.399+rand()*.55;
      const size=h*(tall?.083:.258)*(1-i/(1.4*n));
      const dx=Math.cos(a)*size,dz=Math.sin(a)*size;
      const t=h*(.55+i/n*.4)+top;
      const joint=[x+dx*.82,z+dz*.82,t-.46];
      const end=[x+dx,z+dz,t];
      tube(twig,fork,joint,.023,kit.solid);
      tube(twig,joint,end,.014,kit.solid);
      const l=dense?.65:.34;
      for(const k of [-1,1]){
        const px=end[0]+k*.29*Math.sin(a),pz=end[1]-k*.29*Math.cos(a);
        tube(twig,joint,[px,pz,t-.16],.01,kit.solid);
        shape(spray,tint[(i+(k+1)/2)%tint.length],px,pz,t-.09,l,l,l*1.3,leaves,a,k*.27);
      }
    }
  }
  // Rear and middle rows are staggered. Stake only the visible supported
  // stems. The two taller young trees in the west are noticeably slimmer.
  for(const [x,z,h,s] of [
    [13.5,-16.38,2.35],[15.45,-16.46,2.14],[17.5,-16.4,1.92],
    [20.9,-16.04,4.36],[24,-16.39,2.48],[27.9,-16.4,2.72],[34.6,-16.36,2.51],
    [44.5,-16.3,2.89],[55.4,-16.32,2.95],[65.5,-16.4,2.46],
    [15.9,-15.56,3.7,1],[26.1,-15.3,2.87],[33.9,-15.4,2.86],
    [38.1,-15.75,2.67],[21.4,-12.92,2.76,1],[26.6,-13.2,2.9,1],
    [33.3,-13.48,2.95],[40.2,-13.69,3.36,1],[49,-13.7,2.7],
    [48.7,-11.65,3.06],[45,-10.37,2.93,1],[51.9,-9.8,3.13,1],
    [63,-15.35,2.6],[64.1,-12,2.66],[66,-9.53,2.84,1]
  ])tree(x,z,h,s);
  tree(17.9,-14.32,4.27,true,true);
  tree(20.4,-5.18,3.5,false,false,true);
  tree(24.6,-4.93,3.97,false,false,true);
}
