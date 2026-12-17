import * as THREE from 'three';

// 104304 looks back at the dining hall from the ring road. Local u runs
// east along the building, v runs south toward the open court.
export function addWutongEast(kit,f,heads,palette={}){
  const {box,tube,at,shape}=f;
  const {solid,metal,lamp}=kit;
  const clamp=THREE.MathUtils.clamp;
  let seed=104304;
  const noise=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
  function repeat(m){
    m.map.wrapS=m.map.wrapT=THREE.RepeatWrapping;
    m.map.anisotropy=4;
    return m;
  }
  const granite=repeat(kit.texture('qs_slab',480,768,g=>{
    // A 3 m repeat: one grey 48 cm band centred on each station.
    g.fillStyle='#8f8a83';g.fillRect(0,0,480,768);
    const x=[0,38.4,172.8,307.2,441.6,480];
    for(let j=0;j<8;j++)for(let i=0;i<5;i++){
      const v=Math.round(8*noise())+((i===0||i===4)?145:203);
      g.fillStyle='rgb('+(v+6)+','+(v+2)+','+(v-6)+')';
      g.fillRect(x[i]+.36,j*96+.45,x[i+1]-x[i]-.72,95.1);
    }
    for(let j=0;j<45000;j++){
      g.fillStyle=noise()<.48?'#342d272d':'#fff8e829';
      g.fillRect(noise()*480,noise()*768,.8+noise(),.6+noise());
    }
  },{roughness:.74}));
  const sod=repeat(kit.texture('qs_turf',512,512,g=>{
    g.fillStyle='#748b49';g.fillRect(0,0,512,512);
    for(const [r,n] of [[24,640],[5,6700],[1,56000]]){
      for(let i=0;i<n;i++){
        g.fillStyle=noise()<.51?'#354a2440':'#b8b55739';
        const x=noise()*512,y=noise()*512;
        if(r===1)g.fillRect(x,y,1,1+noise()*3);
        else{g.beginPath();g.arc(x,y,r*noise(),0,Math.PI*2);g.fill()}
      }
    }
  },{roughness:1}));
  // Successive cross-sections (u, north edge, south edge). The apron
  // grades up from the door to pass directly over the original RD99 slab.
  function strip(rows,height,material,uv,skirt=false){
    const pos=[],tex=[],index=[];
    function point(x,z,y){
      pos.push(x,y,z);
      tex.push(...uv(x,z));
    }
    for(const [u,a,b] of rows){
      const i=pos.length/3;
      point(u,a,height(u,a));point(u,b,height(u,b));
      if(i)index.push(i-2,i-1,i,i,i-1,i+1);
    }
    if(skirt){
      const n=rows.length*2,edge=[];
      for(let i=0;i<n;i+=2)edge.push(i);
      for(let i=n-1;i>=0;i-=2)edge.push(i);
      for(let j=0;j<edge.length;j++){
        const i=pos.length/3;
        for(const k of [edge[j],edge[(j+1)%n]]){
          point(pos[k*3],pos[k*3+2],pos[k*3+1]);
          point(pos[k*3],pos[k*3+2],-.01);
        }
        index.push(i,i+2,i+1,i+1,i+2,i+3);
      }
    }
    const geom=new THREE.BufferGeometry();
    geom.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geom.setAttribute('uv',new THREE.Float32BufferAttribute(tex,2));
    geom.setIndex(index);geom.computeVertexNormals();
    shape(geom,0xffffff,0,0,0,1,1,1,material);
  }
  const plaza=(u)=>.18+.106*clamp((u-62.1)/10.9,0,1);
  const verge=u=>7.5+(106.5-u)*.748-3.47;
  const roadTop=u=>.14+.151*clamp((106.5-u)/31.93,0,1);
  const opening=81.09;
  // Match the sloping lane at the opening without exposing RD99 below.
  const landing=(u,v)=>u>78 && v>22 ? roadTop(u+1.66)+.005 : plaza(u);
  const outline=[
    [60,0,24.5],[62.1,0,24.5],[68,0,24.5],[69.6,-.45,24.89],
    [71.15,-2.02,25.52],[73,-5.94,26.1],[73.31,-6.2,26.12],
    [76.9,-6.2,26.12],[77.88,-6.2,verge(77.88)],[78.48,-6.2,verge(78.48)],
    [opening,-6.2,verge(opening)],
    [82.84,-6.2,15.83],[84,-6.2,10.28]
  ];
  strip(outline,landing,granite,(u,v)=>[u/3,v/4.8],true);
  // Short transitions to the two ends of RD99, keeping the road markings clear.
  const slabUV=(u,v)=>[u/3,v/4.8];
  strip([[73.31,-17.96,-6.2],[76.67,-17.71,-6.2],[78.48,-6.21,-6.2]],
    (_,v)=>.286-.010*clamp((-v-6.2)/11.6,0,1),granite,slabUV,true);
  strip([[73.31,26.12,28.8],[76.9,26.12,26.125]],()=>.286,granite,slabUV,true);
  const trim=kit.material('qs_band',{color:0x736d68});
  for(const side of [0,1])for(const segment of [outline.slice(0,7),outline.slice(side?10:9)]){
    const edges=segment.map(([u,n,s])=>side?[u,s-.246,s+.006]:[u,n-.006,n+.246]);
    strip(edges,(u,v)=>landing(u,v)+.004,trim,slabUV);
  }
  const ground=(u,v)=>{
    const lawnHeight=(.165+.046*clamp((99-u)/15,0,1))*clamp((u-76.98)/1.15,0,1);
    const shoulder=clamp(1-(verge(u)-v)/1.65,0,1)*clamp((u-opening)/1.32,0,1);
    return THREE.MathUtils.lerp(lawnHeight,roadTop(u)+.057,shoulder);
  };
  const lawnUV=(u,v)=>[u/7.8,v/7.8];
  // Inner face of the kerb along the east approach to RD97 and RD154.
  const rim=[[77.04,-17.927],[84.90,-17.226],[86.104,-16.920],[86.665,-16.692],
    [87.142,-16.319],[87.5,-15.831],[87.71,-15.264],[88.174,-13.169],
    [88.333,-12.639],[90.116,-8.156],[90.359,-7.652],[92.711,-3.541],
    [93.03,-3.065],[96.004,.731],[96.335,1.092],[99.757,4.372],
    [100.189,4.732],[101.83,5.912]];
  // Round the triangular tip of the grass where the diagonal road meets
  // the circle. A single connected return replaces the overlapping kerbs.
  const start=101.83,end=102.36,north=rim.at(-1)[1]+.094,south=verge(start);
  const cap=[];
  for(let i=1;i<=5;i++){
    const t=i/5,m=(north+south)/2;
    cap.push([start+(end-start)*(2*t-t*t),north+(m-north)*t,south+(m-south)*t]);
  }
  function edging(points){
    for(let j=1;j<points.length;j++){
      const [x,z,h]=points[j-1],[a,b,k]=points[j];
      const d=Math.hypot(a-x,b-z),count=Math.ceil(d/.73);
      for(let i=0;i<count;i++){
        const t=(i+.5)/count,y=h+(k-h)*t;
        box(i%3===1?0xe2ae29:0xeaba34,x+(a-x)*t,z+(b-z)*t,y-.117,
          d/count-.005,.293,.234,solid,Math.atan2(b-z,a-x),0,Math.atan2(k-h,d));
      }
    }
  }
  edging([...rim.map(([u,v])=>[u-.066,v+.126,.229]),
    ...cap.map(([u,v])=>[u,v,.229]),
    ...cap.slice(0,-1).reverse().map(([u,,v])=>[u,v,.238]),
    [start,south,.248],[100,verge(100),roadTop(100)+.105],
    [opening,verge(opening),roadTop(opening)+.105]]);
  const lawn=[[76.98,-17.57,verge(76.98)],[78.13,-17.47,verge(78.13)],
    [opening,-17.25,verge(opening)],[82.41,-17.14,verge(82.41)],[84,-17.06,verge(84)]];
  for(const [u,v] of rim.slice(1))lawn.push([u,v+.094,verge(u)]);
  lawn.push(...cap);
  const middle=lawn.map(([u,a,b])=>Math.max(a,b-1.65));
  strip(lawn.map(([u,a],i)=>[u,a,middle[i]]),ground,sod,lawnUV);
  strip(lawn.map(([u,,b],i)=>[u,middle[i],b]),ground,sod,lawnUV);
  // The stepping stones end just inside the yellow kerb. The worn strip
  // beside them is grass giving way to earth, not a second hard path.
  const worn=kit.texture('wutong_worn_grass',768,144,g=>{
    for(let i=0;i<23000;i++){
      const y=(noise()+noise()-1)*72;
      g.globalAlpha=.26*(1-Math.abs(y)/72);
      g.fillStyle=noise()<.37?'#827147':'#a28a60';
      g.fillRect(noise()*768,72+y,3+noise()*8,1+noise()*4);
    }
  },{transparent:true,depthWrite:false});
  strip([[84,6.24,8.48],[96.92,4.13,6.37]],(u,v)=>ground(u,v)+.004,
    worn,(u,v)=>[(u-84)/12.92,(v-6.24+(u-84)*2.11/12.92)/2.24]);
  const stone=kit.texture('qs_stone',256,256,g=>{
    g.fillStyle='#c6baad';g.fillRect(0,0,256,256);
    for(let i=0;i<16200;i++){
      g.fillStyle=noise()<.48?'#59483e40':'#fff6ea73';
      g.fillRect(noise()*256,noise()*256,.8+noise()*1.9,1);
    }
    for(let i=0;i<22;i++){
      g.fillStyle='#55453732';g.fillRect(i*12,0,1,256);
    }
  });
  for(let i=0;i<17;i++){
    const u=84.42+.823*i,v=5.77-.146*i+.016*Math.cos(i*2.6);
    box(i%3===1?0xf3eeeb:0xffffff,u,v,ground(u,v)-.018,.469,1.19,.161,stone,-.166+.018*Math.sin(i*1.67));
  }
  const h=ground(94.44,6.41);
  const cover=new THREE.CylinderGeometry(1,1,1,40);
  shape(cover,0xb8ab91,94.44,6.41,h-.024,.644,.644,.122,solid);
  shape(cover,0x6a625b,94.44,6.41,h+.044,.496,.496,.016,solid);
  shape(cover,0x4d4741,94.44,6.41,h+.055,.445,.445,.008,solid);
  for(let i=-4;i<=4;i++)box(0x675f58,94.44,6.41+i*.082,h+.061,
    2*Math.sqrt(.408**2-(i*.082)**2),.017,.006,metal);

  // The roadside trees in December have grey wrapping and open crowns.
  const sprig=new THREE.PlaneGeometry();
  const leaves=kit.texture('winter_leaf',192,192,g=>{
    for(let j=-2;j<=2;j++){
      const x=96+j*31,z=14+Math.abs(j)*17;
      g.beginPath();g.moveTo(96,169);g.lineTo(x,z);
      g.strokeStyle='#5a5533';g.lineWidth=1.65;g.stroke();
      for(let k=0;k<10;k++){
        const t=.24+.079*k,side=k%2?-1:1;
        g.beginPath();g.ellipse(96+(x-96)*t+side*8,169+(z-169)*t-5,
          11+noise()*4,3.7+noise()*2,-side*(.35+.48*noise()),0,Math.PI*2);
        g.fillStyle=['#50702f','#699039','#607629','#436127'][k%4];g.fill();
      }
    }
  },{side:THREE.DoubleSide,alphaTest:.36,roughness:.98});
  function supportedTree(u,v,y,t,r,foliage){
    const tip=Math.min(2.72,t*.405),bark=0x594735;
    if(foliage===true && palette.trees){
      palette.trees.push({base:at(u,v,y),h:t,crownRadius:r,stemRadius:.096});
    }else{
      tube(bark,[u,v,y],[u,v,y+t*.46],.092,solid);
      tube(bark,[u,v,y+t*.45],[u,v,y+t*.77],.059,solid);
      tube(bark,[u,v,y+t*.76],[u+.066,v-.104,y+t*.956],.031,solid);
      for(let i=0;i<8;i++){
        const a=i*2.4+u;
        const off=(k,d,h)=>[u+Math.cos(k)*r*d,v+Math.sin(k)*r*d,y+t*h];
        const q=.37+i*.054,start=off(a,0,q);
        const mid=off(a-.16,.37,q+.073),end=off(a,.64,q+.17);
        tube(bark,start,mid,.044,solid);tube(bark,mid,end,.029,solid);
        for(const s of [-1,1]){
          const fork=off(a+s*.31,.81,q+.223);
          tube(bark,end,fork,.023,solid);
          for(const k of [-1,1]){
            const point=off(a+s*.31+k*.12,.87+.087*k,q+.286+.021*s);
            tube(0x584a38,fork,point,.012,solid);
            const twig=off(a+s*.31+k*.2,.94+.09*k,q+.336+.014*s);
            tube(0x695644,point,twig,.007,solid);
            if(foliage==='open'){
              shape(sprig,0xffffff,...mid,.56,1,.48,leaves,a+.58*k,.3*s,-.34*k);
              shape(sprig,0xffffff,...twig,.55,1,.66,leaves,a+.33*k,.2*k,-.43*s);
            }
            if(foliage || (i*5+k+Math.floor(u))%4===0)
              shape(sprig,0xffffff,...point,.38,1,.47,leaves,a+.55*s,.1*k,-.42*s);
          }
        }
      }
    }
    for(let i=0;i<9;i++)tube(i%3?0x706365:0x62575a,
      [u,v,y+.11+i*.134],[u,v,y+.236+i*.134],.115,solid);
    for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3+.34;
      tube(0x58412e,[u+1.04*Math.cos(a),v+1.04*Math.sin(a),y-.015],
        [u-.048*Math.cos(a),v-.048*Math.sin(a),y+tip+.1],.041,solid);
    }
    for(const z of [tip-.044,tip+.026])
      tube(0x332920,[u,v,y+z],[u,v,y+z+.049],.157,solid);
  }
  for(const [u,v,t,r,full] of [
    [92.32,8.24,6.82,1.67,false],[94.42,1.72,6.31,1.64,false],
    [91.6,-4.33,6.39,1.72,false],[85.48,3.38,6.08,1.52,false],
    [86.31,-5.48,5.58,1.62,false],[86.38,-9.9,5.36,1.61,true],
    [89.37,13.69,6.49,1.59,false],[87.82,15.94,5.92,1.49,false],
    [84.73,18.49,6.79,1.43,true]
  ])supportedTree(u,v,ground(u,v),t,r,full);
  supportedTree(69.43,27.46,0,6.1,1.48,true);
  // Slender deciduous crown in 104531, with foliage above the ties only.
  supportedTree(.61,66.7,.005,7.46,1.39,'open');
  // The low, clipped bed is south of the stepping stones in 104304.
  const shrub=new THREE.IcosahedronGeometry(1,1);
  // Low planting around the small tree beyond the north end of the ramp.
  strip([[62.36,4.2,5.37],[62.83,3.78,5.86],[65.18,3.78,5.86],[65.86,4.35,5.24]],
    u=>plaza(u)+.113,sod,lawnUV,true);
  supportedTree(64.05,4.82,plaza(64.05)+.112,5.67,1.09,true);
  for(let i=0;i<18;i++){
    const t=i*Math.PI/9;
    shape(shrub,i%2?0x395322:0x4f662e,64.05+1.48*Math.cos(t),4.82+.86*Math.sin(t),
      .482,.452,.361,.238,solid,t);
  }
  for(let i=0;i<19;i++)for(let j=0;j<3;j++){
    const u=84.42+j*.39,v=8.3+i*.405+j*.29;
    shape(shrub,[0x4f6d2c,0x52652a,0x658034,0x445b26][(i+j)%4],u,v,
      ground(u,v)+.245,.414,.438,.283+.038*Math.cos(i*1.74+j),solid,i*1.4);
    shape(sprig,0xe6e9bb,u+.17,v,ground(u,v)+.46,.56,1,.39,leaves,i*2.4,.28,j*.37);
  }
  function streetLamp(u,v,y,angle){
    const arm=(d,h)=>[u+d*Math.cos(angle),v+d*Math.sin(angle),y+h];
    const arc=t=>arm(1.24*(1-Math.cos(t)),5.45+1.24*Math.sin(t));
    tube(0xc3c6c6,arm(0,0),arm(0,.39),.087);
    tube(0xe3e4e3,arm(0,.38),arm(0,5.46),.062);
    for(let j=0;j<9;j++)tube(0xd6dbdb,arc(.15*j),arc(.15*(j+1)),.048);
    tube(0xdde0dd,arc(1.35),arm(1.43,6.74),.043);
    box(0x5a5c60,...arm(1.62,6.74),.68,.235,.083,metal,angle);
    box(0xf8f8eb,...arm(1.62,6.68),.616,.197,.04,lamp,angle);
    heads.push(at(...arm(1.62,6.65)));
  }
  streetLamp(98.3,8.28,ground(98.3,8.28),.93);
  streetLamp(74.01,28.12,0,Math.PI/2);
}
