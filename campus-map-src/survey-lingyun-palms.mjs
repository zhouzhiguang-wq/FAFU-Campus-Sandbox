import * as THREE from 'three';

const {sin,cos,PI}=Math;

// The front row has palmate leaves with a continuous pleated base. Behind
// them, the much smaller palms have paired leaflets on an arched rachis.
// Build each crown once and instance it with different scale and rotation.
function crown(fan){
  const xyz=[],colors=[],index=[],tint=new THREE.Color();
  const count=fan?27:15;
  for(let i=0;i<count;i++){
    const t=i/(count-1),a=2.39996*i+.1*sin(28*i),ca=cos(a),sa=sin(a);
    function point(r,h,w,light){
      xyz.push(r*ca-w*sa,h,r*sa+w*ca);
      colors.push(tint.r*light,tint.g*light,tint.b*light);
      return xyz.length/3-1;
    }
    function strip(start,end){
      index.push(start,start+1,end,end,start+1,end+1);
    }
    if(fan){
      const dry=i===count-1;
      const pitch=1.53-2.14*t+.094*sin(i*13);
      const petiole=.82+.095*cos(19*i);
      const r=.06+petiole*cos(pitch),h=-.36*t+petiole*sin(pitch);
      tint.setHex(dry?0x75503b:0xa3a049);
      const stem=point(0,-.36*t,-.038,.44);
      point(0,-.36*t,.038,.56);
      point(.51*r,.5*(h-.36*t)+.105,-.023,.81);
      point(.51*r,.5*(h-.36*t)+.105,.023,.89);
      point(r,h,-.016,.99);point(r,h,.016,1.13);
      strip(stem,stem+2);strip(stem+2,stem+4);
      tint.setHex(dry?0xa47952:t>.86?0xbbbe45:t>.74?0x8da54a:t<.21?0x708e4a:0x4d7540);
      const heel=point(r,h,0,.45),spread=dry?.42:1.24,n=dry?9:18;
      const length=1.08+.12*cos(i*17);
      for(let k=0;k<n;k++){
        const u=(2*k+1)/n-1,light=.95+.14*sin(i*8+k*9);
        const arc=pitch-.23-.22*u*u;
        const extent=length*(1-.32*u*u);
        const fold=(v,dy,gain)=>{
          const q=.52*length*(1-.32*v*v),direction=pitch-.23-.22*v*v;
          return point(r+q*cos(spread*v)*cos(direction),h+q*cos(spread*v)*sin(direction)+dy,
            q*sin(spread*v),gain*light);
        };
        const b=fold(u-1/n,-.021,.61);
        fold(u,.016,1.45);fold(u+1/n,-.021,.82);
        index.push(heel,b+1,b,heel,b+2,b+1);
        // Each folded segment splits at the bend into a narrow, hanging tip.
        const down=Math.max(-1.51,arc-.86-.54*t+.14*sin(k*7+i));
        const x=(b+1)*3,side=sin(spread*u);
        const reach=xyz[x]*ca+xyz[x+2]*sa+.22*extent*cos(down);
        const lift=xyz[x+1]+.22*extent*sin(down);
        point(reach,lift,side*.62*extent-.019,light);
        point(reach,lift,side*.62*extent+.019,light*.76);
        const tail=.29*extent+.08*sin(i+29*k);
        point(reach+tail*cos(down-.33),lift-tail*(.93+.05*t),
          side*.66*extent+.017*cos(23*k),light*.56);
        index.push(b,b+1,b+3,b+3,b+1,b+4,b+1,b+2,b+4,b+3,b+4,b+5);
      }
    }else{
      const radius=1.14-.37*(1-t)**4+.1*sin(8*i);
      const lift=1.88-1.08*t,fall=.99+.48*t;
      const height=u=>u*(lift-fall*u);
      tint.setHex(0x626e35);
      let previous;
      for(let j=0;j<=6;j++){
        const u=j/6,r=.014-.01*u;
        const start=point(radius*u,height(u),-r,.68);
        point(radius*u,height(u),r,.91);
        if(j)strip(previous,start);
        previous=start;
      }
      tint.setHex(i%3===0?0x47694b:0x365c40);
      for(const s of [-1,1])for(let j=0;j<13;j++){
        const u=.15+.062*j+.012*s,w=.36*sin(PI*(u-.035))+.025;
        const r=radius*u,y=height(u),v=.87+.2*sin(13*j+6*i);
        const b=point(r,y,0,.64*v);
        point(r+.15*w,y-.05,w*s*.52,v);
        point(r+.15*w+.046,y-.066,w*s*.52,1.17*v);
        point(r+.58*w,y-w*.71,w*s,.58*v);
        index.push(b,b+1,b+2,b+2,b+1,b+3);
      }
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.setIndex(index);g.computeVertexNormals();g.computeBoundingBox();
  return g;
}

function trunkGeometry(){
  const profile=[[.185,0],[.145,.063],[.116,.21],[.106,.68],[.118,.86],
    [.165,.89],[.176,.95],[.125,1]].map(p=>new THREE.Vector2(...p));
  const g=new THREE.LatheGeometry(profile,12);
  const colors=[],p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const t=p.getY(i),v=(t<.15?.54:t<.86?1:.48)+.066*sin(i*15);
    colors.push(v,v,v);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  return g;
}

export function addLingyunPalms(kit,survey,bank){
  const frame=kit.frame(0,0);
  const {shape,tube,at}=frame;
  const frond=kit.material('lingyun_palm_leaf',{vertexColors:true,side:THREE.DoubleSide,roughness:.85});
  const wood=kit.material('lingyun_palm_bark',{vertexColors:true,roughness:.98});
  const trunk=trunkGeometry();
  const fans=crown(true),feather=crown(false);
  function palm(fan,x,d,height,scale,angle){
    const [u,v,y]=bank(x,d);
    const g=fan?fans:feather;
    const stem=height-scale*g.boundingBox.max.y;
    const breadth=(fan?1:.57)*scale;
    shape(trunk,fan?0x756355:0x44362b,u,v,y-.055,breadth,breadth,stem+.055,wood,angle);
    shape(g,0xffffff,u,v,y+stem,scale,scale,scale,frond,angle);
  }
  // IMG_091029: four large bright crowns nearest the outlet. 091043
  // separates the small feather palms at the bend from the far fan group.
  for(const p of [[-33.3,2.42,4.75,1.03,.22],[-31.39,.87,4.38,.92,-1.42],
    [-28.26,1.62,4.65,1,2.67],[-26.13,.6,4.72,.96,1.25],
    [-7.3,1.82,5.27,.93,1.9],[-4.86,.69,5,.98,-.8],[.56,2.54,4.93,.94,3.05]])palm(true,...p);
  for(const p of [[-27.43,3.68,3.12,1.03,2.6],[-25.16,2.72,3.01,1.01,1.85],
    [-23.48,.82,2.64,.89,.93],[-19.71,2.06,2.89,1,1.9],[-18.31,.85,3.05,.94,2.92],
    [-17.56,1.88,3.16,.95,-.87],[-16.78,1.08,2.85,1.02,1.55]])palm(false,...p);
  // 091029 shows the upper storeys behind this line of lower crowns.
  // The grove generator also scatters leaf sprays above each stem height.
  for(const [x,d,h,r] of [[-34.46,6.67,4.19,1.61],[-29.62,7.28,4.63,1.88],
    [-26.63,6.94,5.24,1.92],[-22.22,5.34,6.17,2.37],[-17.76,5.15,7.01,2.51],
    [-11.6,4.69,7.23,2.67],[-5.1,4.96,6.99,2.33],[2.46,4.52,7.66,2.87]]){
    survey.trees.push({base:at(...bank(x,d)),h,crownRadius:r,stemRadius:.155});
  }

  // A forked stump at the lip and the close pair of recently pollarded
  // trees on the patch of sparse ground between the palms and the road.
  for(const [x,d,h,angle] of [[-35.45,.27,.96,-.35],[-35.13,3.52,1.08,.13],[-36.16,4.16,1.14,1.46]]){
    const [u,v,y]=bank(x,d);
    const fork=[u+.092*cos(angle),v+.12*sin(angle),y+h];
    tube(0x6a5237,[u,v,y-.041],fork,.052,kit.solid);
    const pruned=d<1;
    for(let i=0;i<(pruned?2:7);i++){
      const a=angle+2.4*i,l=.22+.14*cos(21*i);
      const tip=[fork[0]+l*cos(a),fork[1]+l*sin(a),fork[2]+.32+.13*sin(i*7)];
      tube(0x6d563d,fork,tip,pruned?.025:.016,kit.solid);
      if(!pruned)for(const k of [-.32,.32]){
        tube(0x5a4632,tip,[tip[0]+.24*cos(a+k),tip[1]+.24*sin(a+k),
          tip[2]+.54+.19*sin(i*5+k)],.009,kit.solid);
      }
    }
  }

  // Corrugated outlet at the small notch between palms two and three.
  const [x,z,y]=bank(-30.26,0);
  const axis=new THREE.Vector3(.47,0,-.88).normalize();
  const pipe=s=>[x+s*axis.x,z+s*axis.z,y+.031-s*.026];
  tube(0x42474a,pipe(-.48),pipe(.47),.226,kit.metal);
  for(let j=0;j<11;j++)tube(0x797976,pipe(-.39+j*.08),pipe(-.347+j*.08),.241,kit.metal);
  tube(0x191d1d,pipe(.468),pipe(.473),.205,kit.solid);

  // The flat, pale stones break the surface. The darker blocks are
  // scattered higher up the slope and do not form a retaining wall.
  const rock=new THREE.IcosahedronGeometry(1,1);
  const p=rock.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const f=1+.09*sin(x*6+y*5+z*3);
    p.setXYZ(i,f*x,Math.min(.81,f*y+.09*x),f*z);
  }
  rock.computeVertexNormals();
  for(const [a,d,w,b,h] of [[-36.4,3.45,.61,.45,.37],[-34.3,4.86,.52,.33,.18],
    [-29.78,-.41,.29,.25,.13],[-28.8,3.72,.52,.32,.28],[-26.43,-.18,.48,.31,.14],
    [-26.58,2.81,.44,.36,.25],[-24.68,.08,.46,.38,.46],[-18.07,-.2,.41,.33,.27],
    [-17.73,.24,.37,.31,.37],[-13.63,-.19,.42,.27,.17],[-9.11,2.52,.41,.35,.71],
    [-8.64,2.74,.55,.28,1.02],[-4.16,-.11,.36,.29,.15]]){
    const [x,z,y]=bank(a,d);
    shape(rock,h<.18?0x968979:0x534d4b,x,z,Math.max(0,y)+.23*h,w,b,h,kit.solid,a,.14*sin(a),.24*cos(a));
  }

  // A broken, low groundcover strip along the outer bend.
  const shrub=new THREE.IcosahedronGeometry(1,0);
  const heights=shrub.attributes.position,tones=[];
  for(let i=0;i<heights.count;i++){
    const gain=.91+.53*heights.getY(i)+.12*cos(17*i);
    tones.push(gain,gain,gain);
  }
  shrub.setAttribute('color',new THREE.Float32BufferAttribute(tones,3));
  const cover=kit.material('lingyun_cover_leaf',{vertexColors:true,roughness:.96});
  for(const [start,end] of [[-17.5,-9.4],[-4.07,2.1]]){
    for(let i=0;start+.33*i<end;i++){
      const x=start+.33*i;
      for(let j=0;j<4;j++){
        const d=.28+.34*j+.14*sin(i*14+j),r=.38+.079*sin(i*91+j*14);
        const [u,v,h]=bank(x+.17*cos(j*2+i),d);
        shape(shrub,[0x42552e,0x4f6939,0x455e30,0x567347][(i+j)%4],u,v,h+.084,r,r*1.14,r*.78,cover,j+i);
      }
    }
  }
}
