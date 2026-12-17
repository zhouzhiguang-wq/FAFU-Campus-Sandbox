import * as THREE from 'three';

// 104256 shows the fire lane at the grass verge. Its centre also passes
// the two numbered court corners and the landing in 104426. Keep the
// pedestrian spur to the gym and the vehicle ramp separate.
export function wutongLane(k,f,palette,heads){
  const slope=.748,bearing=Math.atan(slope),c=Math.cos(bearing),s=Math.sin(bearing);
  const u0=106.5,v0=7.5;
  const surface=palette.asphalt;
  const center=u=>v0+(u0-u)*slope;
  const grade=u=>.14+.151*Math.max(0,Math.min(1,(106.5-u)/31.93))-.165*Math.max(0,Math.min(1,(64-u)/23));
  const section=[];
  function station(u,v,theta,h){
    const prev=section.at(-1);
    const distance=prev?prev.length+Math.hypot(prev.u-u,prev.v-v):0;
    section.push({u,v,theta,h,length:distance});
  }
  for(let u=107.85;u>20;u-=.5)station(u,center(u),bearing,grade(u));
  // Tangent turn onto the service lane. Beyond the bend the photos do
  // not establish the continuation of the road.
  const r=15;
  const turnU=20-r*s,turnV=center(20)-r*c;
  for(let i=0;i<=16;i++){
    const a=bearing*(1-i/16);
    station(turnU+r*Math.sin(a),turnV+r*Math.cos(a),a,.126);
  }
  station(.34,turnV+r,0,.126);
  // Centre of the final fillet at the entrance to the service road.
  const rad=5.32;
  for(let i=1;i<=16;i++){
    const a=i*Math.PI/32;
    station(.34-rad*Math.sin(a),turnV+r-rad*(1-Math.cos(a)),-a,.126);
  }
  function strip(lo,hi,mat,col,offset,accept=()=>true,lip=0){
    const pos=[],tex=[],idx=[];
    let last=0;
    for(const {u,v,theta,h,length} of section){
      const q=pos.length/3;
      // The western arm is 6.34 m wide. Taper the 5.84 m carriageway
      // onto both of its kerbs over the final quarter-turn.
      const widening=Math.max(0,-Math.sin(theta));
      for(const x of [lo,hi]){
        const line=Math.abs(x)>2.4&&Math.abs(x)<2.7;
        const t=x+Math.sign(x)*widening*(line?.459:.25);
        const b=f.at(u+t*Math.sin(theta),v+t*Math.cos(theta),h+offset);
        pos.push(b.x,b.y,b.z);tex.push(length/4.66,t/4.66);
      }
      if(q&&accept(u,length,last))idx.push(q-2,q,q-1,q-1,q,q+1);
      last=length;
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(tex,2));
    g.setIndex(idx);g.computeVertexNormals();
    const m=new THREE.Mesh(g,mat);
    k.root.add(m);m.receiveShadow=true;
    if(!lip)return;
    const side=[],faces=[];
    for(let i=0;i<idx.length;i+=6)for(const j of [0,1]){
      const a=(idx[i]+j)*3,b=(idx[i+1]+j)*3,n=side.length/3;
      for(const t of [a,b])side.push(pos[t],pos[t+1],pos[t+2],pos[t],pos[t+1]-lip,pos[t+2]);
      faces.push(n,n+1,n+2,n+1,n+3,n+2);
    }
    const wall=new THREE.BufferGeometry();
    wall.setAttribute('position',new THREE.Float32BufferAttribute(side,3));
    wall.setIndex(faces);wall.computeVertexNormals();
    const skirt=new THREE.Mesh(wall,k.material('qs_band',{color:col,side:THREE.DoubleSide}));
    k.root.add(skirt);
  }
  const white=k.material('campus_marking',{color:0xeeeae2}),gold=k.material('campus_marking',{color:0xefba3c});
  const kerb=k.material('qs_band',{color:0xe5b039});
  strip(-2.92,2.92,surface,0x504c47,.003,()=>true,.295);
  strip(-2.598,-2.48,white,0,.012,u=>u<102.8);
  strip(2.48,2.598,white,0,.012,u=>u<106.5);
  const outsideApproach=u=>u<=74.8&&!(u>42.3&&u<52.7);
  strip(-3.053,-2.884,kerb,0xd7aa35,.112,outsideApproach,.395);
  strip(2.884,3.053,kerb,0xd7aa35,.112,u=>u<107.26&&!(u>74.5&&u<84),.395);
  strip(-.064,.064,gold,0,.01,(u,d)=>u<105&&u>3.4&&d%5.1<2.36&&![98,74,49,22.5].some(x=>Math.abs(x-u)<1.35));
  // Raise the painted face by the same grade as each section.
  const paint=(map,u,t,width,length)=>{
    const a=Math.atan((grade(u-c*.55)-grade(u+c*.55))/1.1);
    f.face(map,u+s*t,center(u)+c*t,grade(u)+.017,width,length,-Math.PI/2-bearing,-Math.PI/2+a);
  };
  for(const u of [98,74,49,22.5])paint(palette.fireStencil,u,0,4.49,2.12);
  paint(palette.arrow,94.76,-1.39,.816,2.86);
  // Three sparse positions beyond the foreground pole can be distinguished.
  for(const u of [61,54.1,31.85]){
    const v=center(u)-5.04;
    const p=(d,h)=>[u+s*d,v+c*d,h+.12];
    f.tube(0xd4d4d2,p(0,0),p(0,5.29),.063);
    for(let i=0;i<10;i++){
      const bend=t=>p(1.37*(1-Math.cos(t)),5.29+1.279*Math.sin(t));
      f.tube(0xe2e3df,bend(.145*i),bend(.145*i+.145),.043);
    }
    f.box(0x555859,...p(1.52,6.58),.746,.234,.088,k.metal,Math.PI/2-bearing);
    f.box(0xf2fcff,...p(1.52,6.51),.635,.207,.046,k.lamp,Math.PI/2-bearing);
    heads.push(f.at(...p(1.52,6.51)));
  }
}
