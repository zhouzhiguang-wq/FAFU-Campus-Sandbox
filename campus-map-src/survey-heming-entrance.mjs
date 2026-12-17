import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {identifyPanes} from './survey-light.mjs';

const origin=[-196.946,29.005,-1.387722];
const stone=0xd6cabc,shadow=0x94887a,steel=0xb1aea4,black=0x232426;
const walnut=0x503326,bronze=0x352926;

// The GLB retains the hipped roof, 57 timber blades, glass, and bearing
// piers. The dormitory wings start at u = +/-10.729. The entry faces +v.
export function addHemingEntrance(scene,materials){
  const day=parts(scene,materials,'鹤鸣苑① · 东门双层门厅与通道');
  const night=parts(scene,materials,'鹤鸣苑① · 门厅窗光与庭院矮灯');
  const f=day.frame(...origin),l=night.frame(...origin);
  const {metal,solid}=day;
  const tile=day.material('heming_blue_tile',{roughness:.3,metalness:.11});
  const pane=day.material('heming_foyer_glass',{roughness:.225,metalness:.26});
  const clear=day.material('heming_entry_glass',{transparent:true,opacity:.17,
    roughness:.14,metalness:.16,depthWrite:false});
  const lit=new THREE.MeshBasicMaterial({toneMapped:false});
  const bulb=night.material('night_lamp');
  let seed=20261217;
  function rand(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }

  // Shorten each tile roll to the intersecting hip, keeping the original
  // blue surface visible between them. Highlight the ridge and eave returns.
  for(let i=-70;i<=70;i++){
    const u=i*.16;
    const run=Math.min(1,(11.326-Math.abs(u))/4.127);
    f.tube([0x24384b,0x283e52,0x26394c][(i+72)%3],
      [u,.85,8.83],[u,.84-5.43*run,8.83+1.7*run],.031,tile);
  }
  for(let j=1;j<17;j++){
    const t=j/17;
    f.box(0x1a2d41,0,.84-5.43*t,8.839+1.7*t,22.65-8.254*t,.051,.039,tile);
  }
  for(const sign of [-1,1]){
    f.tube(0x28384a,[sign*11.329,.84,8.847],[sign*7.20,-4.59,10.55],.084,tile);
  }
  f.box(stone,0,.785,8.615,22.51,.14,.32);
  f.box(shadow,0,.815,8.419,22.48,.123,.063);
  f.box(0x24364b,0,.848,8.804,22.69,.125,.056,tile);
  f.box(stone,0,-4.59,10.726,14.56,.394,.206);
  f.box(0x334454,0,-4.59,10.86,14.8,.48,.075,tile);
  for(let j=-9;j<=9;j++)f.box(shadow,j*1.17,.858,8.615,.015,.012,.31);

  // Upper light sits behind the existing timber screen, not over the slats.
  // The vertical boards continue to the soffit above the three glazed bays.
  f.box(walnut,0,-.72,8.107,20.96,.52,.565);
  for(let i=-51;i<=51;i++)f.box(bronze,.201*i,-.449,8.106,.037,.046,.56);
  f.box(walnut,0,-.55,4.854,9.36,.91,.286);
  for(const h of [5.025,5.605,7.22,7.787]){
    f.box(bronze,0,-.543,h,8.95,.12,.097);
  }
  for(let i=-3;i<=3;i++)f.box(walnut,1.024*i,-.536,6.397,
    Math.abs(i)===2?.312:.088,.13,2.79);
  // The existing blades are 410 mm deep. At the oblique corner viewpoint
  // no ray reaches the rear pane. Keep the reflected room light inside
  // each 143 mm opening just behind its leading edge.
  for(let j=-17;j<17;j++){
    const x=(j+.5)*.256;
    const colour=[0xa39883,0x837f75,0x928975,0xb1aa96][Math.floor(rand()*4)];
    l.box(colour,x,-.602,5.988,.132,.015,1.827,lit);
    l.box(j< -7?0x70695e:0x514e4b,x,-.602,7.348,.132,.015,.87,lit);
  }
  // Return walls on either side have two narrow, divided sash windows.
  for(const sign of [-1,1]){
    const wing=sign*7.555;
    f.box(stone,wing,.018,7.769,6.06,.25,.364);
    f.box(stone,wing,.105,7.985,6.19,.38,.106);
    f.box(shadow,wing,.098,7.905,6.14,.29,.049);
    for(const [x,w] of [[4.927,.846],[6.984,1.52],[9.59,1.96]]){
      f.box(stone,sign*x,.058,3.882,w,.14,7.415);
      for(let j=1;j<=9;j++)f.box(shadow,sign*x,.134,.19+.76*j,w,.016,.015);
    }
    for(const x of [5.79,8.18]){
      const u=x*sign;
      f.box(black,u,.076,3.874,.914,.11,7.416,metal);
      f.box(stone,u,.119,4.072,.895,.065,1.24);
      for(const h of [1.912,6.147]){
        const base=h<4?.396:4.738,top=h<4?3.44:7.543;
        const on=sign<0&&h<4;
        f.box(h>4?0x354d45:0x243033,u,.14,(top+base)/2,.813,.02,top-base,pane);
        if(on)l.box(0xcacabe,u,.157,(top+base)/2,.804,.009,top-base,lit);
        for(const y of [base+.58,top-.47])f.box(black,u,.169,y,.843,.041,.078,metal);
        f.box(black,u,.176,(base+top)/2,.041,.046,top-base,metal);
        f.box(shadow,u,.186,base-.053,.966,.21,.074);
      }
    }
  }

  // Stone porch soffit, double drip edge and the two circular downlights.
  f.box(stone,0,.191,4.379,10.41,2.705,.464);
  f.box(shadow,0,.194,4.122,10.46,2.756,.054);
  f.box(stone,0,.194,4.639,10.55,2.81,.083);
  f.box(stone,0,.184,4.055,10.54,2.777,.084);
  for(let j=-4;j<=4;j++)f.box(shadow,j*1.144,1.549,4.38,.017,.018,.429);
  for(const x of [-1.26,1.26]){
    f.tube(steel,[x,1.305,3.995],[x,1.305,4.035],.143);
    f.tube(0xf2ecdb,[x,1.305,3.982],[x,1.305,4.002],.115,solid);
    l.tube(0xffefc9,[x,1.305,3.973],[x,1.305,3.988],.114,bulb);
  }
  // Recessed doorway and full-depth lobby. Loose, illegible labels in the
  // photo are represented only by the blue plaque and its fine white rules.
  for(const [x,w] of [[-4.812,.684],[-2.767,.764],[2.806,.842],[4.735,1.004]]){
    f.box(stone,x,-.244,2.097,w,.968,3.831);
    for(let j=1;j<5;j++)f.box(shadow,x,.246,.213+.762*j,w,.019,.016);
  }
  f.box(0x21283c,2.748,.271,2.65,.402,.049,.218);
  for(let j=0;j<2;j++)f.box(0xa7b6c9,2.748,.297,2.685-.062*j,.27,.008,.01);
  f.box(black,3.73,.104,2.237,1.016,.154,3.56);
  for(let j=-5;j<=5;j++)f.box(0x34312d,3.73+.084*j,.203,2.237,.038,.067,3.5);
  f.box(0x473f35,0,-2.567,.416,10.44,5.68,.086);
  f.box(0xf1f0e5,0,-2.655,3.891,10.44,5.86,.202);
  for(const s of [-1,1])f.box(stone,s*4.193,-3.149,2.17,.128,5.114,3.49);
  // Side light and interior partitions behind the two sliding doors.
  for(const [x,w] of [[-3.81,1.68],[0,4.76]]){
    f.box(0x79939a,x,.102,2.147,w,.028,3.373,clear);
    for(const y of [.48,1.162,3.245,3.847])f.box(black,x,.167,y,w+.055,.072,.074,metal);
    const count=x?2:6;
    for(let j=0;j<=count;j++){
      const u=x+w*(j/count-.5);
      f.box(x?black:steel,u,.161,2.173,.054,.096,3.41,metal);
    }
    for(let j=0;j<count;j++){
      const u=x+w*((j+.5)/count-.5);
      f.box(0x94a5a9,u,.138,.801,w/count-.061,.012,.577,pane);
      l.box(0x83979a,u,.15,.801,w/count-.061,.008,.568,lit);
    }
    f.box(0xc9ceca,x,-2.391,2.151,w,.058,3.45);
    l.box(x?0xb9cccf:0xc6d4d8,x,-2.354,2.161,w,.017,3.4,lit);
  }
  for(const x of [-1.7,-.635,.635,1.75]){
    f.box(0x677e85,x,-2.24,1.684,.842,.098,2.456,pane);
    l.box(x<0?0x96a7a8:0xa8babb,x,-2.176,1.699,.795,.014,2.4,lit);
    f.box(steel,x,-2.161,2.519,.811,.046,.052,metal);
    l.box(0xe6e8dc,x,-1.406,3.606,.503,.43,.045,lit);
  }
  for(const x of [-.117,.117])f.tube(steel,[x,.231,1.31],[x,.231,1.966],.025);
  f.box(0x315c46,0,-.348,3.453,.255,.048,.123);
  l.box(0x72df9e,0,-.316,3.454,.233,.025,.098,lit);
  f.box(0x8d3830,-4.029,-2.213,2.493,.47,.093,.131);
  f.box(0xa23424,1.926,-1.196,.793,.438,.35,.674);

  // Two low risers and the polished rail returning beside the right wall.
  f.box(0xa59f91,.18,.612,.318,6.03,.856,.286);
  f.box(0x928b7e,.18,1.226,.239,6.03,.394,.135);
  for(const [v,h] of [[1.039,.457],[1.423,.309]]){
    f.box(0xd9d1c1,.18,v,h,6.08,.095,.033);
  }
  const rail=(x)=>.46-.059*(x-3.194);
  f.box(0xa49887,5.547,.99,.241,4.72,1.43,.134,solid,0,0,-.059);
  for(const v of [.39,1.632]){
    for(let j=0;j<6;j++){
      const x=3.194+j*.936;
      f.tube(steel,[x,v,rail(x)],[x,v,rail(x)+.91],.027);
    }
    for(const y of [.51,.914])f.tube(steel,[3.19,v,rail(3.19)+y],[7.88,v,rail(7.88)+y],.025);
  }

  plantForecourt(f,l,day,night,materials,bulb,rand);
  day.finish();
  night.finish();
  for(const mesh of day.root.children)if(mesh.material===pane||mesh.material===clear)identifyPanes(mesh);
  for(const mesh of night.root.children)mesh.castShadow=false;
  night.root.visible=false;
  return night.root;
}

// Soft light across the underside of the canopy and the stone beside each
// low bollard. No extra shadow-casting light sources in this small courtyard.
function lensMap(){
  const data=new Uint8Array(128*128*4);
  for(let y=0,i=0;y<128;y++)for(let x=0;x<128;x++){
    const d=((x-63.5)**2+(y-63.5)**2)/4096;
    const glow=Math.max(0,1-d)**3/(1+8*d);
    data[i++]=255;data[i++]=255;data[i++]=255;data[i++]=Math.round(255*glow);
  }
  const map=new THREE.DataTexture(data,128,128);
  map.magFilter=map.minFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}

function plantForecourt(f,l,day,night,materials,bulb,rand){
  const options={map:lensMap(),transparent:true,blending:THREE.AdditiveBlending,
    depthWrite:false,toneMapped:false};
  const halo=new THREE.SpriteMaterial({...options,color:0xffdd9d,opacity:.72});
  const pool=new THREE.MeshBasicMaterial({...options,color:0xf4cc83,opacity:.45});
  const wash=new THREE.MeshBasicMaterial({...options,color:0xfff2dc,opacity:.28});
  function glow(x,v,y,w){
    const sprite=new THREE.Sprite(halo);
    sprite.position.copy(l.at(x,v,y));
    sprite.scale.set(w,w,1);
    night.root.add(sprite);
  }
  // Low clusters of leaves underneath the two fan-shaped multi-stemmed
  // shrubs. Use the same local axes as the hall so only one draw is needed.
  const xyz=[],rgb=[],normals=[],col=new THREE.Color();
  const tau=Math.PI*2,bark=0x61503c;
  function spray(x,z,h,scale,low=false){
    const count=low?10:17;
    for(let i=0;i<count;i++){
      const a=rand()*tau,s=Math.sin(a),c=Math.cos(a);
      const u=x+(rand()-.5)*scale*.8,v=z+(rand()-.5)*scale*.8;
      const y=h+(rand()-.47)*scale*.84;
      const len=scale*(.42+rand()*.48),w=len*(.14+rand()*.086);
      const slope=(rand()-.27)*len;
      const xx=u+len*.52*c,zz=v+len*.52*s,yy=y+slope*.59;
      const p=[u,y,v],q=[u+len*c,y+slope,v+len*s];
      const left=[xx-s*w,yy-.019,zz+c*w],right=[xx+s*w,yy-.026,zz-c*w];
      xyz.push(...p,...left,...q,...p,...q,...right);
      const shade=low?[0x495425,0x667032,0x667b31,0x505e27]:[0x233923,0x354728,0x4e6032,0x3d5424];
      col.setHex(shade[Math.floor(rand()*4)]).multiplyScalar(.71+.55*rand());
      const {r,g,b}=col;
      rgb.push(r*.51,g*.53,b*.53,r,g,b,r*1.26,g*1.29,b*1.16,
        r*.53,g*.51,b*.51,r*1.26,g*1.29,b*1.16,r*.87,g*.86,b*.83);
      for(let j=0;j<6;j++)normals.push(-c*.48,.875,-s*.48);
    }
  }
  for(const side of [-1,1]){
    const cx=side*4.15,cz=4.16;
    // Bare woody lower branches visible between the clipped heads.
    f.oval(0x453b2b,cx,cz,.179,2.17,1.835,.096);
    for(let i=0;i<126;i++){
      const a=i*2.4,r=Math.sqrt((i+.5)/126);
      const x=cx+2.02*r*Math.cos(a),v=cz+1.72*r*Math.sin(a);
      f.oval(i%3?0x384828:0x46552a,x,v,.308,.245,.195,.12);
      spray(x,v,.384,.19,true);
    }
    for(let j=0;j<16;j++){
      const a=tau*j/16+rand()*.21,r=j%4===0?.42:.8+rand()*.19;
      const dx=Math.cos(a)*r,dz=Math.sin(a)*r;
      const foot=[cx+.45*dx,cz+.29*dz,.243];
      const fork=[cx+.93*dx,cz+.71*dz,1.13+rand()*.35];
      f.tube(bark,foot,fork,.043+rand()*.022,day.solid);
      for(let k=-1;k<=1;k++){
        const x=cx+1.49*dx-k*.231*dz,z=cz+1.13*dz+k*.25*dx;
        const y=2.457-.21*r+rand()*.3;
        f.tube(bark,fork,[x,z,y],.021,day.solid);
        for(let n=0;n<4;n++){
          const t=.47+.161*n;
          const u=x*t+(1-t)*fork[0]+(rand()-.5)*.39;
          const v=z*t+(1-t)*fork[1]+(rand()-.5)*.31;
          const h=y*t+(1-t)*fork[2];
          f.tube(bark,[x*t+(1-t)*fork[0],z*t+(1-t)*fork[1],h-.112],[u,v,h],.009,day.solid);
          spray(u,v,h,.243);
        }
      }
    }
    for(const [x,v] of [[side*2.65,2.83],[side*5.4,5.42]]){
      f.tube(0x393e36,[x,v,.169],[x,v,.641],.079);
      f.tube(0xe2dfbf,[x,v,.638],[x,v,.774],.095,day.solid);
      f.tube(0x414236,[x,v,.777],[x,v,.831],.119);
      l.tube(0xffeda6,[x,v,.648],[x,v,.761],.102,bulb);
      glow(x,v,.715,1.55);
      l.face(pool,x,v,.19,3.11,3.11,0,-Math.PI/2);
    }
    glow(side*1.26,1.315,3.961,1.29);
    l.face(wash,side*1.26,.279,3.556,6.67,5.38);
    l.face(wash,side*1.26,.361,4.004,4.31,2.199,0,Math.PI/2);
    l.face(wash,side*1.26,1.517,.187,4.21,5.073,0,-Math.PI/2);
  }
  // The narrow band under the left-hand picture window stops at the steps.
  for(let i=0;i<32;i++){
    const u=-9.075+i*.18;
    const y=.438+rand()*.185;
    f.oval(0x324226,u,1.123,y,.346,.392,.249);
    for(let j=0;j<4;j++)spray(u,1.14+rand()*.312,y+.2,.203,true);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geo.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  const mat=new THREE.MeshStandardMaterial({name:'heming_leaf',roughness:.71,
    vertexColors:true,side:THREE.DoubleSide});
  materials.add(mat);
  const foliage=new THREE.Mesh(geo,mat);
  foliage.castShadow=foliage.receiveShadow=true;
  foliage.position.set(origin[0],0,origin[1]);
  foliage.rotation.y=-origin[2];
  day.root.add(foliage);
}
