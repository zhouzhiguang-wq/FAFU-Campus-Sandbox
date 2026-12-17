import * as THREE from 'three';

// The stone walk bends round the inside corner, with planting on both
// sides. 104426 looks along its diagonal towards the curved colonnade.
export function addWutongCourt(k,f,heads,palette){
  const {box,tube,shape,at}=f;
  const {solid,metal}=k;
  const {stone,panel,trees}=palette;
  const pi=Math.PI;
  const dest=at(0,0,0),axis=at(1,0,0).sub(dest);
  const angle=Math.atan2(axis.z,axis.x);
  let state=104426;
  const rnd=()=> (state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296;
  const paving=k.texture('wutong_pavers',768,768,g=>{
    g.fillStyle='#857e76';g.fillRect(0,0,768,768);
    const row=[0,31,139,246,354,415,523,630,738,768];
    for(let y=0;y<9;y++)for(let i=0;i<10;i++){
      const dark=y===4||y===0||y===8;
      const base=(dark?143:204)+Math.round(10*rnd());
      g.fillStyle='rgb('+(base+5)+','+base+','+(base-6)+')';
      g.fillRect(i*76.8+.46,row[y]+.48,75.88,row[y+1]-row[y]-.95);
    }
    const d=g.getImageData(0,0,768,768);
    for(let i=0;i<d.data.length;i+=4){
      const v=26*(rnd()+rnd()-1);
      for(let c=0;c<3;c++)d.data[i+c]+=v;
    }
    g.putImageData(d,0,0);
  },{roughness:.84});
  paving.map.wrapS=paving.map.wrapT=THREE.RepeatWrapping;
  function pave(outline,y,dir,end=y){
    const g=new THREE.ShapeGeometry(new THREE.Shape(outline.map(([u,v])=>new THREE.Vector2(u,-v))));
    const {position:p,uv}=g.attributes;
    for(let i=0;i<p.count;i++){
      const u=p.getX(i),v=-p.getY(i);
      uv.setXY(i,(v*Math.cos(dir)-u*Math.sin(dir))/6,(u*Math.cos(dir)+v*Math.sin(dir))/6);
      if(end!==y)p.setZ(i,(end-y)*Math.min(1,Math.max(0,(u-60)/12)));
    }
    g.computeVertexNormals();
    const mesh=new THREE.Mesh(g,paving);
    mesh.rotation.set(-pi/2,-angle,0,'YXZ');mesh.position.copy(at(0,0,y));
    mesh.receiveShadow=true;k.root.add(mesh);
  }
  const rim=(p,h=.18)=>{
    for(let i=1;i<p.length;i++){
      const [x,z]=p[i-1],[u,v]=p[i];
      box(0x736d68,(u+x)/2,(z+v)/2,h/2,Math.hypot(v-z,u-x)+.034,.257,h+.008,solid,Math.atan2(v-z,u-x));
    }
  };
  const outer=[[60,24.5],[46.7,24.5],[44.7,24.9],[43.11,25.95],[41.52,27.39],
    [40.58,29.36],[40.4,31.18],[40.78,33.24],[41.86,34.9],[44.12,37.24]];
  const inner=[[21.44,43.2],[25.47,43.18],[26.99,43.44],[29.27,44.61],[34.64,48.39],[40.5,52.99]];
  pave([[20.9,20.004],[60,20.004],...outer,...inner.slice().reverse(),[20.9,43.2]],.18,pi/4);
  rim(outer);rim(inner);
  // Start at the arcade and follow the centre of the tiled approach.
  const approach=[[40.5,52.99],[41.5,52.31],[48.86,46.79],[43.08,41.63],[42.59,40.11],[42.99,38.65],[44.12,37.24]];
  pave(approach,.18,pi/4);
  rim(approach.slice(0,2));
  const link=[[44.12,37.24],[47.1,35.9],[56.1,32.7],[60.5,31.2],[65.22,30.2],[72.9,29.66]];
  const inside=[[74.61,33.12],[65.7,33.65],[60.88,34.65],[57.87,35.9],[49.35,39.61],[47.93,40.67],[48.03,41.92],[48.5,42.79],[51.04,45.14],[48.86,46.79]];
  pave([...link,...inside,...approach.slice(3,6)],.18,-.18,.279);
  rim(link);rim(inside.slice(0,-1));
  // Concave inner circulation and convex outside beam. The timber
  // trellis overhead is visible through each opening, open to the sky.
  const a=(theta,r)=>[21.44+Math.cos(theta)*r,20.4+Math.sin(theta)*r];
  for(let j=0;j<=5;j++){
    const theta=j*pi/10,[u,v]=a(theta,17.46);
    const rot=theta-pi/2;
    box(stone,u,v,4.413,.99,1.109,8.524,panel,rot);
    box(0xaca497,u,v,.284,1.063,1.158,.244,solid,rot);
    box(0xe1dbd0,u,v,8.322,1.21,1.21,.28,solid,rot);
  }
  for(let j=0;j<48;j++){
    const theta=(j+.5)*pi/96;
    for(const [r,y,d,h,col,mat] of [[17.46,8.735,1.2,.92,stone,panel],
        [17.46,9.251,1.47,.155,0xd5d0c6,solid],[17.46,9.359,1.59,.075,0x9d9690,metal],
        [17.46,8.308,1.32,.097,0xb9b2a9,solid],[16.14,8.45,.28,.29,0x86624d,solid]]){
      box(col,...a(theta,r),y,(r+d/2)*pi/96+.003,d,h,mat,theta-pi/2);
    }
  }
  for(let j=1;j<=24;j++){
    const t=j*.669;
    const length=Math.sqrt(17.44*17.44-t*t);
    box(0x845740,21.44+t,20.4+length/2,8.505,.157,length,.147);
    box(0x91664d,21.44+length/2,20.4+t,8.688,length,.157,.158);
  }
  // Planted margins and the small tiled service enclosures on the walk.
  const leaf=new THREE.IcosahedronGeometry(1,1);
  function hedge(u,v,r,ground=0){
    for(let j=0;j<9;j++){
      const a=2.4*j;
      shape(leaf,[0x406125,0x456427,0x5c792f][j%3],u+.31*r*Math.sin(a),v+.36*r*Math.cos(a),ground+.27+.17*rnd(),r*.37,r*.34,.23+rnd()*.162,solid,a);
    }
  }
  for(let i=0;i<13;i++)hedge(22.93+i*.56,44.7+.081*(i-6)**2,1.06);
  for(const [u,v,h,r] of [[29.54,51.66,9.65,1.83],[35.24,50.87,7.08,1.37],[48.76,28.98,8.12,1.33],[56.63,27.35,6.96,1.35],[45.82,33.54,6.17,1.04],[13.43,60.81,6.71,1.08],[20.07,60.12,5.27,1.28]]){
    trees.push({base:at(u,v,.027),h,crownRadius:r,stemRadius:.098});
    for(let j=0;j<3;j++){
      const t=j*2*pi/3;
      tube(0x574534,[u+1.32*Math.cos(t),v+1.32*Math.sin(t),0],[u,v,2.59],.049,solid);
    }
    for(let i=0;i<14;i++)tube(0x574942,[u,v,.08+i*.093],[u,v,.163+i*.093],.113,solid);
  }
  box(stone,43.11,34.01,1.138,1.5,1.36,2.238,panel);
  for(let i=0;i<10;i++)box(0x454748,43.11,34.7,1.63+.046*i,.88,.03,.025);
  for(const [u,v] of [[34.3,50.6],[44.57,33.84]]){
    tube(0x303837,[u,v,.04],[u,v,.38],.034);
    box(0x363b3a,u,v,.405,.15,.168,.193,metal);
  }
  // North pavement in 104758. One low stone bed with a pair of trees.
  pave([[-1.81,.18],[60,.18],[60,-17.97],[25.54,-17.27],[22.4,-16.85],[20,-16.43],
    [17.9,-15.83],[15.39,-14.67],[12.59,-12.67],[9.52,-10.81],[6.53,-9.3],[2.86,-8.63],[-1.81,-8.01]],.185,pi/2);
  box(0xa29c92,32.4,-5.46,.388,16.48,2.88,.458,panel);
  box(0x554f37,32.4,-5.46,.627,16.2,2.56,.04);
  for(let u=25;u<40.49;u+=.77)hedge(u,-5.4,1.28,.49);
  for(const u of [27.5,37.7])trees.push({base:at(u,-5.46,.62),h:6.67,crownRadius:1.47,stemRadius:.113});
  for(let i=0;i<3;i++)box(0xb3aba0,10.94,-1.82+.328*i,.212+i*.093,19.11,.512,.122);

  scooter(62.37,10.37,.189,.25,0x373637);
  scooter(-.997,42.16,.276,1.41,0x302e32);
  scooter(-1.022,45.12,.276,1.53,0xe1dbce);
  function scooter(u,v,h,dir,colour){
    const c=at(u,v,h),s=k.frame(c.x,c.z,angle+dir,c.y);
    for(const x of [-.597,.597]){
      s.shape(new THREE.TorusGeometry(.182,.052,7,18),0x1e2022,x,0,.234,1,1,1,solid);
      s.tube(0x868584,[x,-.081,.235],[x,.081,.235],.122);
    }
    s.box(0x292929,.006,0,.316,1.21,.353,.079);
    s.oval(colour,-.395,0,.51,.415,.227,.215);
    s.oval(0x262529,-.376,0,.698,.397,.21,.089);
    s.tube(colour,[.613,0,.23],[.44,0,.949],.077,solid);
    s.tube(0x2e2f31,[.44,0,.937],[.375,0,1.07],.039);
    s.tube(0x242528,[.383,-.317,1.058],[.383,.317,1.058],.025);
    s.oval(0xcac3ad,.528,0,.961,.068,.121,.09);
    s.box(0xa72c26,-.787,0,.572,.04,.231,.067);
  }
}
