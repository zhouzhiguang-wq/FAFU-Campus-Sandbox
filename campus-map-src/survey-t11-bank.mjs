import * as THREE from 'three';

// 112657 looks east down the pond. The lane and flood-board photos show
// the smaller, more open crowns between the water and the ramp. Locations
// in metres are estimated from the ramp corners and the shoreline.
// [along the south wall, out toward the pond, height, crown radius]
const grove=[
  [-.44,13.32,7.48,3.17],[1.62,16.15,6.72,2.46],
  [4.79,17.76,7.03,2.72],[7.32,18.15,6.85,2.38]
];
const yellow=[
  [13.7,15.86,3.1,1.44],[20.2,14.32,3.3,1.51],
  [25.4,13.55,3.1,1.4],[31.9,12.58,3,1.27]
];
const sparse=[[20.9,5.5,4.6,1.39],[24,5.4,4.7,1.33],[26.1,5.2,4.9,1.21]];

// A single monochrome twig texture can carry different leaf colours. Leave
// the centre vein and fork visible in the sparse, dark red trees.
function twigTexture(kit,random){
  return kit.texture('t11_leaf_spray',384,384,g=>{
    function fork(x,y,a,length,level){
      const u=x+length*Math.cos(a),v=y+length*Math.sin(a);
      g.lineWidth=.7+level*.75;
      g.strokeStyle='#817865';
      g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
      if(level){
        for(let k=-1;k<=1;k++){
          fork(u,v,a+k*.68+random()*.46-.23,length*(.58+random()*.16),level-1);
        }
        return;
      }
      for(let k=0;k<19;k++){
        const theta=random()*6.283;
        const r=30*Math.sqrt(random());
        const shade=Math.floor(142+random()*83+(1-v/384)*30);
        const w=7+random()*13;
        g.save();
        g.translate(u+r*Math.cos(theta),v+r*Math.sin(theta));
        g.rotate(theta*.59+random()*.6);
        g.fillStyle='rgb('+shade+','+shade+','+shade+')';
        g.beginPath();
        g.moveTo(-w*.65,0);
        g.quadraticCurveTo(0,-.49*w,w*.65,0);
        g.quadraticCurveTo(.23*w,.46*w,-w*.65,0);
        g.fill();g.restore();
      }
    }
    for(let j=-1;j<=1;j++)fork(192,347,-Math.PI/2+j*.51,80,3);
  },{roughness:.96,alphaTest:.31,side:THREE.DoubleSide});
}

export function rampPlanting(kit,addBanks){
  const {shape,tube}=kit.frame(226.58794,-61.38341,.21127);
  let seed=112657;
  const random=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const leaf=twigTexture(kit,random);
  const sheet=new THREE.PlaneGeometry(1,1,2,2);
  // Cup the sprays towards their attached tips to break up flat highlights.
  const points=sheet.attributes.position;
  for(let i=0;i<points.count;i++){
    const x=points.getX(i),y=points.getY(i);
    points.setZ(i,.48*x*x+.22*y*y);
    points.setY(i,y+.39);
  }
  sheet.computeVertexNormals();
  const limb=new THREE.CylinderGeometry(.56,1,1,6,1,true);
  function branch([x,z,y],[u,v,h],r,col){
    const dx=u-x,dz=v-z,dy=h-y;
    shape(limb,col,x+dx/2,z+dz/2,y+dy/2,r,r,Math.hypot(dx,dz,dy)+r*.6,
      kit.solid,-Math.atan2(dx,dz),Math.atan2(Math.hypot(dx,dz),dy));
  }
  const deep=[0x405e2b,0x567638,0x6b863b,0x345134];
  const lime=[0xd6da5c,0xe5de62,0xb3c037,0xb8bf43];
  const red=[0x643934,0x50282a,0x7c3e38,0x61403e];
  function tree([x,z,h,r],palette,supported=false){
    const open=palette===red;
    const wood=open?0x42312a:palette===lime?0x51422d:0x645240;
    const stem=h*(open ? .014 : .018);
    const phase=6.283*random();
    const crown=h*(open ? .29 : palette===deep ? .195 : .26);
    const start=[x+.13*Math.cos(phase),z+.13*Math.sin(phase),crown];
    const tip=[x+.11*Math.sin(phase),z-.07*Math.cos(phase),h*.78];
    const centre=t=>start.map((v,j)=>v+(tip[j]-v)*t);
    branch([x,z,-.02],start,stem,wood);
    branch(start,tip,stem*.59,wood);
    if(supported){
      const d=Math.min(1,h*.215),y=Math.min(1.77,h*.46);
      const tie=y>crown ? centre((y-crown)/(tip[2]-crown))
        : [x+.13*Math.cos(phase)*y/crown,z+.13*Math.sin(phase)*y/crown,y];
      for(let i=0;i<3;i++){
        const a=phase+i*2.094;
        tube(0x554839,[x+d*Math.cos(a),z+d*Math.sin(a),.01],tie,.028,kit.solid);
      }
    }
    const n=open?10:14;
    for(let i=0;i<n;i++){
      const a=phase+2.4*i,t=i/(n-1);
      const base=centre(t);
      const reach=r*(.63+random()*.29)*Math.sqrt(1-2.39*(t-.38)**2);
      const fork=[base[0]+.57*reach*Math.cos(a),base[1]+.57*reach*Math.sin(a),
        base[2]+h*(.052+.06*random())];
      branch(base,fork,stem*(.43-.24*t),wood);
      for(const side of [-1,1]){
        const b=a+side*(.39+.43*random());
        const end=[fork[0]+reach*.41*Math.cos(b),fork[1]+reach*.41*Math.sin(b),
          fork[2]+h*(open ? .098 : .058)];
        branch(fork,end,stem*(.185-.095*t),wood);
        const size=r*(open ? .41 : palette===deep ? .89 : .76)*(1-.38*t);
        for(let j=0;j<(open?2:4);j++){
          const yaw=b+1.63*j+random()*.5;
          const tilt=(open ? .36 : palette===deep ? .35 : .65)+random()*.98;
          const col=palette[Math.floor(random()*palette.length)];
          shape(sheet,col,...end,size*(1+random()*.38),size,size*(.82+random()*.46),
            leaf,yaw,tilt,random()-.5);
        }
      }
    }
  }
  for(const point of grove)tree(point,deep);
  tree([9.4,17.93,6.7,2.56],deep,true);
  yellow.forEach((point,i)=>tree(point,lime,i<2));
  for(const point of sparse)tree(point,red);
  // The spreading tree at the far end of the pond, in front of the bridge.
  tree([72,10.18,12.8,6.95],deep);
  addBanks(kit,tree,{deep,red});
  // The two low spreading clumps and a supported young tree below 301.
  for(const shrub of [[.06,10.94,1.37,1.21],[3.07,11.39,1.57,1.51]])tree(shrub,[0x456332,0x779143,0x789649,0x5e8031]);
  tree([8.21,9.61,3.75,1.37],deep,true);
}
