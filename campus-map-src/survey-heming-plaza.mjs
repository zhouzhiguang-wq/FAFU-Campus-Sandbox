import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { parts } from './survey-parts.mjs';

// The local x axis follows the two tower fronts, z points to the roundabout.
// Traced on the original kerb of RD96. Position the planting and the plaza
// against the inside edge, leaving the driving surface at its original grade.
const frame=[-196.946,29.005,-1.387722];
const edge=[[-30.78,8.92],[-27.304,9.507],[-23.873,10.429],[-20.568,11.667],
  [-17.615,13.074],[-14.567,14.893],[-11.692,17],[-11.184,17.471],[-10.613,18.249],
  [-10.277,18.641],[-9.873,18.922],[-9.411,19.09],[-8.903,19.137],
  [-7.71,19.093],[6.148,18.585],[6.584,18.52],[6.995,18.361],[22.79,10.122],[26.286,8.299]];
const road=[[-30.818,9.194],[-27.35,9.783],[-23.946,10.699],[-20.665,11.929],
  [-17.735,13.326],[-14.71,15.132],[-11.857,17.225],[-11.375,17.675],
  [-10.832,18.422],[-10.466,18.85],[-10.002,19.171],[-9.473,19.364],
  [-8.91,19.416],[6.174,18.864],[6.656,18.792],[7.11,18.616],[26.43,8.538],
  [29.552,13.18],[8.746,24.055],[8.229,24.263],[7.443,24.4],[-1.065,24.712],
  [-1.597,24.797],[-2.092,25.01],[-2.521,25.337],[-2.857,25.758],
  [-3.081,26.247],[-3.179,26.777],[-3.146,27.316],[-2.982,27.829],[.026,34.367],
  [-6.467,36.681],[-9.191,30.764],[-9.605,30.157],[-14.81,24.756],
  [-15.279,24.169],[-16.249,22.685],[-16.785,22.118],[-18.332,20.978],
  [-20.774,19.495],[-23.371,18.245],[-26.258,17.175],[-29.03,16.45],[-31.859,15.992]];
const plaza=[[-7.71,-.22],...edge.slice(13,18),[22.79,-.22]];

function polygon(points){
  return new THREE.ShapeGeometry(new THREE.Shape(points.map(([x,z])=>new THREE.Vector2(x,-z))));
}

function pavement(kit){
  const mat=kit.texture('heming_pavers',1024,1024,g=>{
    let state=65672;
    const rnd=()=> (state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296;
    g.fillStyle='#605c58';g.fillRect(0,0,1024,1024);
    for(let row=0;row<12;row++)for(let i=0;i<12;i++){
      const x=1024*i/12,y=1024*row/12;
      const grey=Math.floor((i===0||row===0?101:173)+21*rnd());
      g.fillStyle='rgb('+[grey+6,grey+3,grey-4].join(',')+')';
      g.fillRect(x+1,y+1,84,84);
      g.fillStyle='#ffffff4d';g.fillRect(x+1,y+1,84,1.1);
      g.fillStyle='#322b212b';g.fillRect(x+1,y+84,84,1);
    }
    const image=g.getImageData(0,0,1024,1024);
    for(let i=0;i<image.data.length;i+=4){
      const grain=30*(rnd()+rnd()-1);
      for(let j=0;j<3;j++)image.data[i+j]+=grain;
    }
    g.putImageData(image,0,0);
  },{roughness:.69});
  mat.map.wrapS=mat.map.wrapT=THREE.RepeatWrapping;
  mat.map.repeat.set(1/6,1/6);mat.map.offset.x=.041;
  return mat;
}

// One projected reflection for both adjoining grades. The asphalt retains
// a diffuse grain between puddles, with sharper images on the dark stone.
const wetShader={
  uniforms:{...Reflector.ReflectorShader.uniforms},
  vertexShader:Reflector.ReflectorShader.vertexShader
    .replace('varying vec4 vUv;', 'varying vec4 vUv; varying vec3 local;')
    .replace('#include <logdepthbuf_vertex>',`
       local=vec3(position.x,-position.y,position.z);
       #include <logdepthbuf_vertex>`),
  fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec4 vUv;
    varying vec3 local;
    #include <logdepthbuf_pars_fragment>
    float hash(vec2 p){
      vec3 u=fract(p.xyx*vec3(.1031,.103,.0973));
      u+=dot(u,u.yzx+33.33);
      return fract((u.x+u.y)*u.z);
    }
    float n(vec2 p){
      vec2 i=floor(p),t=fract(p);
      t=t*t*(3.-2.*t);
      return mix(mix(hash(i),hash(i+vec2(1,0)),t.x),
        mix(hash(i+vec2(0,1)),hash(i+vec2(1)),t.x),t.y);
    }
    float pool(vec2 p,vec2 bulb,float size){
      vec2 d=(p-bulb)/size;
      return 1./(1.+dot(d,d)*2.);
    }
    void main(){
      #include <logdepthbuf_fragment>
      vec2 p=local.xy;
      float stone=step(.005,local.z);
      vec2 s=p*vec2(.56,.78);
      float puddle=smoothstep(.48,.63,.63*n(s)+.25*n(3.2*s)+.12*n(11.*s));
      float fine=n(p*vec2(130.,89.))-.5;
      float gloss=mix(.16+.82*puddle,.64+.27*puddle,stone);
      vec2 joint=abs(fract((p+vec2(.246,0.))*2.)-.5);
      gloss*=1.-stone*.61*smoothstep(.472,.5,max(joint.x,joint.y));
      vec2 uv=vUv.xy/vUv.w;
      vec2 tilt=vec2(n(p*21.),n(p*34.+.6))-.5;
      float blur=.002+.031*(1.-gloss);
      uv+=blur*(tilt+.4*fine)*vec2(.68,1.62);
      vec3 reflection=texture2D(tDiffuse,uv).rgb*.4;
      for(int k=1;k<=3;k++){
        vec2 d=vec2(.16,.62)*float(k)*blur;
        reflection+=.1*(texture2D(tDiffuse,uv+d).rgb+texture2D(tDiffuse,uv-d).rgb);
      }
      float light=pool(p,vec2(-7.48,20.03),6.1)+pool(p,vec2(16.115,14.865),5.2);
      float door=pool(p,vec2(0.,.74),3.7);
      vec2 side=vec2(abs(p.x),p.y);
      float low=pool(side,vec2(2.65,2.83),.58)+pool(side,vec2(5.4,5.42),.61);
      float glint=1.+1.08*fine+.21*(n(p*69.)-.5);
      vec3 lightTint=vec3(.94,.91,.81);
      vec3 diffuse=lightTint*(.063*light+.055*door+.11*low)*(.79+.21*stone)*glint;
      float edge=stone>.5?1.:smoothstep(-30.,-19.,p.x)*(1.-smoothstep(21.,28.,p.x))*(1.-smoothstep(29.,35.,p.y));
      vec3 lit=reflection*(.141+.75*gloss)+diffuse;
      gl_FragColor=vec4(lit,edge*(.53+.31*gloss));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
};

function puddles(parent){
  const vertices=[];
  for(const [outline,h] of [[plaza,.031],[road,-.017]]){
    const g=polygon(outline),p=g.attributes.position;
    for(const i of g.index.array)vertices.push(p.getX(i),p.getY(i),h);
    g.dispose();
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  const small=matchMedia('(pointer:coarse),(max-width:700px)').matches;
  const water=new Reflector(g,{textureWidth:small?480:960,textureHeight:small?480:640,
    multisample:0,shader:wetShader});
  water.position.y=.15;
  water.rotation.x=-Math.PI/2;
  water.name='鹤鸣苑① · 雨后铺地倒影';
  water.material.transparent=true;
  water.material.depthWrite=false;
  water.visible=false;
  parent.add(water);
  const render=water.onBeforeRender,pose=new THREE.Matrix4(),projection=new THREE.Matrix4();
  let oldCount=-1;
  water.onBeforeRender=function(renderer,scene,camera){
    if(renderer.getRenderTarget())return;
    // Streamed detail can change even while the camera is stationary.
    let count=0;
    const hide=[];
    scene.traverseVisible(obj=>{
      if(obj.isMesh)count++;
      if(obj.isReflector&&obj!==this)hide.push(obj);
    });
    if(oldCount===count && pose.equals(camera.matrixWorld) && projection.equals(camera.projectionMatrix))return;
    try{
      hide.forEach(obj=>obj.visible=false);
      render.call(this,renderer,scene,camera);
    }finally{
      hide.forEach(obj=>obj.visible=true);
    }
    pose.copy(camera.matrixWorld);projection.copy(camera.projectionMatrix);oldCount=count;
  };
  return (camera,night)=>{
    const p=camera.position;
    water.visible=night&&p.y<30&&Math.hypot(p.x+182,p.z-32)<66;
    if(!water.visible)oldCount=-1;
  };
}

export function hemingPlaza(scene,materials,turf){
  const kit=parts(scene,materials,'鹤鸣苑① · 东门广场、树岛与人行横道');
  const f=kit.frame(...frame);
  const local=new THREE.Group();
  local.position.set(frame[0],0,frame[1]);local.rotation.y=-frame[2];kit.root.add(local);
  function surface(points,y,mat,lawn=false){
    const g=polygon(points);
    if(lawn){
      const uv=g.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/37,uv.getY(i)/37);
    }
    const mesh=new THREE.Mesh(g,mat);
    mesh.receiveShadow=true;
    mesh.position.y=y;
    mesh.rotation.x=-Math.PI/2;
    local.add(mesh);
  }
  surface(plaza,.175,pavement(kit));
  const grass=kit.material('grass_bank',{map:turf,color:0x98af6d,roughness:1});
  surface([[-30.78,.03],...edge.slice(0,14),[-7.71,.03]],.195,grass,true);
  // Yellow curb in the four rainy views. Follow the old road radius and
  // retain the joints and the dark lower edge at the asphalt.
  for(let i=1;i<edge.length;i++){
    const [x,z]=edge[i-1],[a,b]=edge[i];
    const yaw=Math.atan2(b-z,a-x),length=Math.hypot(b-z,a-x);
    const count=Math.ceil(length/1.03);
    for(let j=0;j<count;j++){
      const t=(j+.5)/count;
      const u=x+(a-x)*t-.144*Math.sin(yaw),v=z+(b-z)*t+.144*Math.cos(yaw);
      f.box([0xdfb32c,0xd1a325,0xe9bb36,0xe5b530][(j+2*i)%4],u,v,.174,
        length/count-.007,.307,.107,kit.solid,yaw);
    }
  }
  // Local coordinates down the northbound lane of RD96.
  const angle=-.4808,c=Math.cos(angle),s=Math.sin(angle);
  const paint=(x,z,w,d,col=0xecebe6,h=.124)=>{
    f.box(col,7.402+c*x-s*z,21.61+s*x+c*z,h,w,d,.009,kit.solid,angle);
  };
  for(let i=0;i<7;i++)paint(8.37,(i-3)*.769,3.04,.371);
  for(const t of [-1,1]){
    paint(3.64,2.134*t,4.7,.093,0xeac04e);
    paint(3.64+t*2.35,0,.093,4.31,0xeac04e);
    paint(12.37,t*2.579,19.63,.086);
  }
  for(const x of [14.3,20.7])paint(x,0,2.53,.097,0xedd060);
  f.box(0xebc458,2.44,21.79,.128,3.74,.113,.009,kit.solid,-.0366);
  // A rectangular utility cover at the turn. The second is the circular
  // cast-iron manhole seen in the two wide photographs.
  const lid=kit.texture('heming_cast_iron',512,512,g=>{
    g.fillStyle='#372e27';g.fillRect(0,0,512,512);
    for(let r=229;r>=205;r-=14){
      g.beginPath();g.arc(256,256,r,0,Math.PI*2);g.lineWidth=5;g.strokeStyle='#81705a';g.stroke();
    }
    for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++){
      if(i*i+j*j>83||i*i+j*j<7)continue;
      g.fillStyle='#675f51';g.fillRect(256+21*i,256+21*j,11,6);
    }
  },{metalness:.36,roughness:.71});
  f.shape(new THREE.CircleGeometry(.42,48),0xffffff,-9.74,27.48,.134,1,1,1,lid,0,-Math.PI/2);
  kit.finish();
  return puddles(local);
}
