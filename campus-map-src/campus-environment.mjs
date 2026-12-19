import { clouds } from './survey-light.mjs';
import * as THREE from 'three';
import { createNightSky, moonDirection, nightShader } from './campus-sky.mjs';

// Fade into the overcast light in the two bridge photos as the camera
// enters the plaza. Keep the moon and stars from other parts of campus.
function eastPlaza(x,z){
  const dx=x-149,dz=z-3;
  const along=.98481*dx+.17365*dz;
  const across=.98481*dz-.17365*dx;
  const outside=Math.max(-along,along-157,Math.abs(across)-31);
  return 1-THREE.MathUtils.smoothstep(outside,0,22);
}

export function addDaylight(scene, sun, renderer) {
  const { uniforms, stars } = createNightSky(renderer);
  const skyMaterial = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      ...uniforms,
      horizon: { value: new THREE.Color(0xcfe5f8) },
      zenith: { value: new THREE.Color(0x397abe) },
      sunDirection: { value: sun.position.clone().normalize() },
      nightSky: { value: false },
    },
    vertexShader: `
      varying vec3 skyDirection;
      void main() {
        skyDirection = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
        gl_Position.z = gl_Position.w;
      }`,
    fragmentShader: `
      uniform vec3 horizon;
      uniform vec3 zenith;
      uniform vec3 sunDirection;
      uniform bool nightSky;
      varying vec3 skyDirection;
      ${nightShader}
      ${clouds}
      void main() {
        vec3 direction = normalize(skyDirection);
        float altitude = pow(clamp(direction.y, 0.0, 1.0), 0.63);
        float sunAngle = max(dot(direction, sunDirection), 0.0);
        vec3 color = mix(horizon, zenith, altitude);
        color = mix(color, vec3(1.0, 0.91, 0.77), 0.33 * pow(sunAngle, 34.0));
        color += vec3(1.0, 0.94, 0.79) * smoothstep(0.99991, 0.99996, sunAngle);
        color = mix(color,vec3(1.,.992,.978),.79*fairClouds(direction));
        if (nightSky) {
          color = moonlitSky(direction);
        }
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 24, 16), skyMaterial);
  sky.name = '旗山天幕';
  sky.frustumCulled = false;
  sky.renderOrder = -100;
  scene.add(sky, stars);
  scene.fog = new THREE.FogExp2(0xbdd6e9, .00030);

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  sun.castShadow = true;
  const mobile=matchMedia('(pointer:coarse),(max-width:700px)').matches;
  const res=Math.min(renderer.capabilities.maxTextureSize,mobile?2048:4096);
  renderer.shadowMap.type=THREE.PCFShadowMap;
  sun.shadow.mapSize.set(res,res);
  sun.shadow.intensity=.94;
  sun.shadow.radius=1.75;
  sun.shadow.bias=-.000022;
  const offset=sun.position.clone(), focus=new THREE.Vector3();
  scene.add(sun.target);
  let previous='';
  const update = (camera, seconds) => {
    stars.material.uniforms.seconds.value = seconds;
    const overhead = THREE.MathUtils.smoothstep(camera.position.y, 12, 245);
    const night=skyMaterial.uniforms.nightSky.value;
    const eye=camera.position;
    const lowNight=night ? 1-THREE.MathUtils.smoothstep(eye.y,9,44) : 0;
    uniforms.eastCloud.value=lowNight*eastPlaza(eye.x,eye.z);
    const fromDorms=Math.max(Math.abs(eye.x-198)-16,Math.abs(eye.z-124)-28);
    const heming=Math.hypot(eye.x+190,eye.z-30);
    uniforms.dormCloud.value=lowNight*Math.max(1-THREE.MathUtils.smoothstep(fromDorms,0,28),
      1-THREE.MathUtils.smoothstep(heming,47,85));
    scene.fog.density=night ? THREE.MathUtils.lerp(.00038,.00017,overhead)
      : THREE.MathUtils.lerp(.00031,.00009,overhead);
    // Snap the light frustum in chunks. No shadow redraws on stationary frames.
    const radius=night || camera.position.y>106 ? 540 : camera.position.y>28 ? 246 : camera.position.y>12 ? 122 : 80;
    const step=radius*.42;
    camera.getWorldDirection(focus).multiplyScalar(radius*.31).add(camera.position);
    const x=radius===540?0:Math.round(focus.x/step)*step;
    const z=radius===540?0:Math.round(focus.z/step)*step;
    const key=[x,z,radius].join('/');
    if(key===previous)return;
    previous=key;
    sun.target.position.set(x,0,z);
    if(!night)sun.position.copy(offset).add(sun.target.position);
    sun.shadow.normalBias=Math.max(.012,.43*2*radius/res);
    sun.shadow.bias=-.000009-radius*.000000073;
    Object.assign(sun.shadow.camera,{ left:-radius,right:radius,top:radius,bottom:-radius,near:2,far:1560 });
    sun.shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate=true;
  };
  function setNight(enabled) {
    previous='';
    stars.visible = enabled;
    skyMaterial.uniforms.nightSky.value = enabled;
  }
  return { setNight, update };
}

export function textureFieldSurfaces(materials, renderer) {
  const size = 128;
  const data = new Uint8Array(size*size*4);
  let seed = 20261208;
  for (let row=0; row<size; row++) {
    for (let col=0; col<size; col++) {
      seed = (Math.imul(seed,1664525)+1013904223)>>>0;
      const grain = (seed>>>24)/255;
      const shade = Math.round(229 + 17*grain);
      data.set([shade,shade,shade,255],(row*size+col)*4);
    }
  }
  const surface = new THREE.DataTexture(data,size,size);
  surface.wrapS = surface.wrapT = THREE.RepeatWrapping;
  surface.colorSpace = THREE.SRGBColorSpace;
  surface.generateMipmaps = true;
  surface.minFilter = THREE.LinearMipmapLinearFilter;
  surface.magFilter = THREE.LinearFilter;
  surface.anisotropy = Math.min(4,renderer.capabilities.getMaxAnisotropy());
  surface.needsUpdate = true;
  for (const material of materials) {
    if (!['turf_light','turf_dark','turf_runoff','track_surface'].includes(material.name)) continue;
    material.map = surface;
    material.needsUpdate = true;
  }
}

const planScale = .9607677852073636;
const fieldCentre = new THREE.Vector3((622-672)*planScale,.207,(639-437)*planScale);
const fieldTurn = 13*Math.PI/180;
const fieldCos = Math.cos(fieldTurn);
const fieldSin = Math.sin(fieldTurn);
const fieldPoint = (across, north) => new THREE.Vector3(
  fieldCentre.x + across*.795*fieldCos + north*fieldSin,
  fieldCentre.y,
  fieldCentre.z + across*.795*fieldSin - north*fieldCos,
);
const up = new THREE.Vector3(0,1,0);
const tau = Math.PI*2;

function campusRoute(waypoints) {
  return new THREE.CatmullRomCurve3(waypoints.map(([x,z]) => fieldPoint(x,z)), true, 'centripetal');
}

export function addFieldActivity(scene, reducedMotion) {
  const group = new THREE.Group();
  group.name = '田径场人物与活动';
  const west = campusRoute([[-27,-39],[-30,-17],[-29,25],[-24,41],[-23,13],[-24,-22]]);
  const east = campusRoute([[27,36],[30,13],[29,-22],[24,-39],[24,-4],[23,24]]);
  const actors = [
    {route:west, at:.01, speed:1.38, scale:1, shirt:0xf1f3ea, trousers:0x344352, skin:0xc99773, bag:true},
    {route:west, at:.24, speed:1.38, scale:.96, shirt:0x476a85, trousers:0x29303a, skin:0xc39577, bag:false},
    {route:east, at:.03, speed:1.32, scale:1.02, shirt:0x5b7970, trousers:0x4b5464, skin:0xb68162, bag:true},
    {route:east, at:.40, speed:1.32, scale:.94, shirt:0xd6c0a5, trousers:0x36383f, skin:0xc58f6b, bag:false},
    {pos:fieldPoint(-26,-34), yaw:1.04, scale:1.01, shirt:0xebeadf, trousers:0x474857, skin:0xc99170, bag:false},
    {pos:fieldPoint(-24.6,-33.2), yaw:-1.96, scale:.97, shirt:0x913d3c, trousers:0x343943, skin:0xbd8867, bag:true},
    {pos:fieldPoint(26,14), yaw:-.55, scale:1.04, shirt:0xdedfd8, trousers:0x2b3e56, skin:0xcd9e7f, bag:false},
    {pos:fieldPoint(25,15.6), yaw:2.25, scale:.96, shirt:0x2b485e, trousers:0x6b695f, skin:0xb47f60, bag:false},
  ];
  for (const actor of actors) {
    if (actor.route) actor.length = actor.route.getLength();
  }

  const material = new THREE.MeshStandardMaterial({ roughness:.86 });
  const spheres = new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,7),material,actors.length*8);
  const limbs = new THREE.InstancedMesh(new THREE.CylinderGeometry(.82,1,1,9),material,actors.length*10);
  // Contact shadows can follow the walkers independently of the campus shadow map.
  const textureSize = 24;
  const pixels = new Uint8Array(textureSize*textureSize*4);
  for (let index = 0; index < textureSize*textureSize; index++) {
    const x = (index%textureSize+.5)/textureSize*2-1;
    const y = (Math.floor(index/textureSize)+.5)/textureSize*2-1;
    const shade = Math.round(255 * Math.max(0,1-Math.hypot(x,y))**1.45);
    pixels.set([shade,shade,shade,255],index*4);
  }
  const contactTexture = new THREE.DataTexture(pixels,textureSize,textureSize);
  contactTexture.magFilter = THREE.LinearFilter;
  contactTexture.needsUpdate = true;
  const contactGeometry = new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2);
  const shadow = new THREE.InstancedMesh(contactGeometry,
    new THREE.MeshBasicMaterial({color:0x232e24,opacity:.44,alphaMap:contactTexture,transparent:true,depthWrite:false}),
    actors.length);
  for (const batch of [spheres,limbs,shadow]) {
    batch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    batch.frustumCulled = false;
    group.add(batch);
  }
  spheres.receiveShadow = limbs.receiveShadow = true;
  group.visible = false;
  scene.add(group);

  const transform = new THREE.Object3D();
  const pivot = new THREE.Object3D();
  const color = new THREE.Color();
  const heading = new THREE.Vector3();
  const delta = new THREE.Vector3();
  const end = new THREE.Vector3();
  const facing = new THREE.Quaternion();
  const world = new THREE.Matrix4();
  function sphere(x,y,z,sx,sy,sz,tint) {
    transform.position.set(x,y,z);
    transform.quaternion.identity();
    transform.scale.set(sx,sy,sz);
    transform.updateMatrix();
    spheres.setMatrixAt(spheres.count,world.multiplyMatrices(pivot.matrixWorld,transform.matrix));
    spheres.setColorAt(spheres.count++,color.set(tint));
  }
  function joint(x,y,z,tx,ty,tz,radius,tint) {
    transform.position.set(x,y,z).lerp(end.set(tx,ty,tz),.5);
    delta.set(tx-x,ty-y,tz-z);
    transform.scale.set(radius,delta.length(),radius);
    transform.quaternion.setFromUnitVectors(up,delta.normalize());
    transform.updateMatrix();
    limbs.setMatrixAt(limbs.count,world.multiplyMatrices(pivot.matrixWorld,transform.matrix));
    limbs.setColorAt(limbs.count++,color.set(tint));
  }
  function pose(actor, seconds, index) {
    let cycle = 0;
    if (actor.route) {
      const distance = actor.at*actor.length + seconds*actor.speed;
      const progress = distance%actor.length/actor.length;
      actor.route.getPointAt(progress,pivot.position);
      actor.route.getTangentAt(progress,heading);
      pivot.rotation.y = Math.atan2(heading.x,heading.z);
      cycle = seconds*actor.speed*tau/1.5 + index*.78;
    } else {
      pivot.position.copy(actor.pos);
      pivot.rotation.y = actor.yaw;
    }
    pivot.scale.setScalar(actor.scale);
    pivot.updateMatrixWorld();
    const bob = actor.route ? .025*Math.sin(cycle)**2 : 0;
    const shirt = actor.shirt;
    const skin = actor.skin;
    sphere(0,1.17+bob,.005,.198,.228,.114,shirt);
    sphere(0,1.48+bob,.005,.056,.08,.055,skin);
    sphere(0,1.633+bob,.015,.093,.118,.094,skin);
    sphere(0,1.690+bob,.003,.096,.073,.091,0x252729);
    sphere(0,.925+bob,0,.154,.106,.101,actor.trousers);
    if (actor.bag) sphere(0,1.18+bob,-.123,.137,.183,.067,0x39454a);
    for (const side of [-1,1]) {
      const phase = cycle + (side === 1 ? Math.PI : 0);
      const swing = actor.route ? Math.sin(phase) : 0;
      const lift = actor.route ? Math.max(0,Math.cos(phase)) : 0;
      const hipX = side*.077;
      const footX = side*.105;
      const ankle = .102 + lift*.11;
      const stride = .243*swing;
      const knee = .514 + lift*.068;
      joint(hipX,.9+bob,0,footX,knee,stride*.38+.035,.071,actor.trousers);
      joint(footX,knee,stride*.38+.035,footX,ankle,stride,.053,actor.trousers);
      sphere(footX,ankle-.054,stride+.046,.053,.045,.102,0xe4e6e0);
      const z = -swing*.17;
      joint(side*.164,1.368+bob,0,side*.22,1.21+bob,z*.43,.057,shirt);
      joint(side*.22,1.21+bob,z*.43,side*.227,1.035+bob,z,.041,skin);
      joint(side*.227,1.035+bob,z,side*.228,.977+bob,z+.007,.036,skin);
    }

    transform.position.copy(pivot.position);
    transform.position.y += .013;
    transform.scale.set(.26*actor.scale,1,.18*actor.scale);
    transform.quaternion.copy(facing.setFromAxisAngle(up,pivot.rotation.y));
    transform.updateMatrix();
    shadow.setMatrixAt(index,transform.matrix);
  }
  function update(camera,time) {
    const near = camera.position.y < 58 &&
      Math.hypot(camera.position.x-fieldCentre.x,camera.position.z-fieldCentre.z) < 106;
    if (!near) {
      group.visible = false;
      return false;
    }
    const seconds = reducedMotion.matches ? 0 : time/1000;
    spheres.count = 0;
    limbs.count = 0;
    for (let index = 0; index < actors.length; index++) pose(actors[index],seconds,index);
    for (const batch of [spheres,limbs,shadow]) batch.instanceMatrix.needsUpdate = true;
    if (spheres.instanceColor) spheres.instanceColor.needsUpdate = true;
    if (limbs.instanceColor) limbs.instanceColor.needsUpdate = true;
    group.visible = true;
    return !reducedMotion.matches && !document.hidden;
  }
  return update;
}

// A single exported mesh can hold several lamps. Use the centres of the
// luminous panels so that light follows the final positions of the poles.
function lampCentres(model) {
  const heads = [];
  const vertex = new THREE.Vector3();
  model.traverse(mesh => {
    if (mesh.material?.name !== 'night_lamp') return;
    const points = mesh.geometry.attributes.position;
    const groups = [];
    for (let i=0; i<points.count; ++i) {
      vertex.fromBufferAttribute(points,i).applyMatrix4(mesh.matrixWorld);
      let group = groups.find(g => g.first.distanceToSquared(vertex)<4);
      if (!group) {
        group = {first:vertex.clone(), bounds:new THREE.Box3()};
        groups.push(group);
      }
      group.bounds.expandByPoint(vertex);
    }
    for (const group of groups) heads.push(group.bounds.getCenter(new THREE.Vector3()));
  });
  return heads;
}

// Bake pools of light once, in campus coordinates, instead of evaluating a
// point light per pole on every fragment of the entire campus.
function streetLightMap(heads, materials) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  ctx.translate(512,512);
  ctx.scale(1,-1);
  for (const {x,y,z,plazaLight} of heads) {
    if (plazaLight || y < 1 || y > 10) continue;
    const radius = Math.max(3,y*1.85);
    const falloff = ctx.createRadialGradient(x,z,0,x,z,radius);
    falloff.addColorStop(0,'rgba(255,255,255,.94)');
    falloff.addColorStop(.44,'rgba(255,255,255,.48)');
    falloff.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle = falloff;
    ctx.fillRect(x-radius,z-radius,radius*2,radius*2);
  }
  // Preserve the existing campus falloff in alpha. Store the east plaza
  // white and amber pools in red/green and sky bounce in blue. A single
  // sampler also works on phones with a small texture-unit budget.
  const source=ctx.getImageData(0,0,1024,1024).data;
  const texels=new Uint8Array(source.length);
  for(let row=0;row<1024;row++){
    const offset=(1023-row)*4096;
    for(let i=3;i<4096;i+=4)texels[row*4096+i]=source[offset+i];
  }
  const lamps=heads.filter(h=>h.plazaLight).map(h=>({
    x:h.x,z:h.z,c:Math.cos(h.plazaAxis),s:Math.sin(h.plazaAxis),
    range:h.plazaBridge ? 10.7 : h.plazaLight==='amber' ? 10 : 13.8,
    spread:h.plazaBridge ? 8.1 : 7.4,
    amber:h.plazaLight==='amber',power:h.plazaBridge ? .57 : 1
  }));
  if(lamps.length){
    for(let z=-58;z<89;z++)for(let x=115;x<338;x++){
      const u=x+.5,v=z+.5;
      const ambient=eastPlaza(u,v);
      if(!ambient)continue;
      let white=0,amber=0;
      for(const lamp of lamps){
        const dx=u-lamp.x,dz=v-lamp.z;
        const a=(dx*lamp.c+dz*lamp.s)/lamp.range;
        const b=(dz*lamp.c-dx*lamp.s)/lamp.spread;
        const r2=a*a+b*b;
        if(r2>=4)continue;
        const pool=lamp.power*(1-r2*.25)**2/(1+.85*r2);
        if(lamp.amber)amber+=pool;
        else white+=pool;
      }
      const j=4*((z+512)*1024+x+512);
      texels[j]=Math.round(255*Math.min(1,white)*ambient);
      texels[j+1]=Math.round(255*Math.min(1,amber)*ambient);
      texels[j+2]=Math.round(255*ambient);
    }
  }
  // The two lamps in front of Heming have their own lenses. Use the
  // same packed light map for the crowns, grass and posts underneath.
  for(const lamp of heads.filter(h=>h.hemingLight)){
    for(let z=Math.floor(lamp.z)-14;z<=lamp.z+14;z++)for(let x=Math.floor(lamp.x)-14;x<=lamp.x+14;x++){
      const radius=Math.hypot(x+.5-lamp.x,z+.5-lamp.z)/14;
      if(radius>=1)continue;
      const j=4*((z+512)*1024+x+512),power=(1-radius*radius)**2;
      texels[j]=Math.round(102*power);
      texels[j+1]=Math.round(117*power);
      texels[j+2]=Math.round(138*power);
    }
  }
  const pools=new THREE.DataTexture(texels,1024,1024);
  pools.magFilter=THREE.LinearFilter;
  pools.minFilter=THREE.LinearMipmapLinearFilter;
  pools.generateMipmaps=true;
  pools.needsUpdate=true;
  const power = {value:0};
  const registered=new WeakSet();
  function register(materials) {
    for (const material of materials) {
      const name=material.name;
      const road=['qs_asphalt','qs_asphalt_lane','qs_slab','qs_curb','qs_gold','qs_white','qs_turf','sidewalk','bowen_pavers','qingyun_tread','qingyun_paint','luming_pavers','campus_marking','aerial_paver'].includes(name);
      const meadow=/^grass$|^grass_bank$|^qs_turf$|^pond_grass$/.test(name);
      const leaf=/^leaf_|_leaf|^summer_sprays$|^qs_bark$|^trunk$/.test(name);
      const fixture=['site_parts','site_trim','anniversary_flag','qs_band','qs_stone','qs_steel'].includes(name);
      if (!(road||meadow||leaf||fixture)||!material.isMeshStandardMaterial) continue;
      if(registered.has(material))continue;
      registered.add(material);
      const prior=material.onBeforeCompile;
      const key=material.customProgramCacheKey();
      const slab=name==='qs_slab';
      material.customProgramCacheKey=()=>key+(slab?'-slab':'-walkway');
      material.onBeforeCompile = (shader,gl) => {
        prior.call(material,shader,gl);
        shader.uniforms.lampPools = {value:pools};
        shader.uniforms.lampPower = power;
        shader.uniforms.lampRoad = {value:Number(road)};
        shader.uniforms.lampSurface = {value:meadow?1:leaf?2:fixture?3:0};
        shader.vertexShader = 'varying vec3 lampWorld;\n' + shader.vertexShader.replace(
          '#include <project_vertex>',`
          #include <project_vertex>
          vec4 lampPosition=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            lampPosition=instanceMatrix*lampPosition;
          #endif
          lampWorld=(modelMatrix*lampPosition).xyz;`);
        // The circular apron and its path use darker paving than the
        // other, shared qs_slab slabs. Keep the original slab UVs and joins.
        if(slab)shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
          #include <color_fragment>
          float radiusLY=length(lampWorld.xz-vec2(-46.89,47.534));
          float courtLY=1.-smoothstep(10.64,10.73,radiusLY);
          float footLY=smoothstep(-46.,-39.,lampWorld.x)*(1.-smoothstep(-16.,-2.,lampWorld.x))
            *(1.-smoothstep(2.2,2.48,abs(lampWorld.z-min(52.52,46.94-.221*lampWorld.x))));
          float rimLY=smoothstep(10.24,10.3,radiusLY)*(1.-smoothstep(10.51,10.57,radiusLY));
          float stainLY=max(courtLY,footLY)*(1.-smoothstep(.31,.38,lampWorld.y));
          diffuseColor.rgb*=mix(vec3(1.),vec3(.265,.26,.268)*(1.-rimLY*.68),stainLY);
        `);
        shader.fragmentShader = `
          varying vec3 lampWorld;
          uniform sampler2D lampPools;
          uniform float lampPower;
          uniform float lampSurface;
          uniform float lampRoad;
        ` + shader.fragmentShader.replace('#include <opaque_fragment>',`
          if(lampPower>0.){
            vec4 pools=texture2D(lampPools,lampWorld.xz/1024.+.5);
            outgoingLight+=diffuseColor.rgb*vec3(.92,.95,1.)*lampPower*lampRoad*pools.a;
            if(pools.b>.001){
              vec3 beam=pools.r*vec3(.84,1.06,1.21)+pools.g*vec3(1.,.54,.16);
              vec3 bounce=vec3(.136,.145,.151)*pools.b;
              float y=max(lampWorld.y,0.);
              if(lampSurface<.5){
                // The lit path has a soft cool reflection on the stone.
                float facing=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
                float shine=pow(1.-facing,4.);
                outgoingLight+=diffuseColor.rgb*(bounce+beam*1.58)+.079*beam*shine;
              }else if(lampSurface<1.5){
                outgoingLight+=diffuseColor.rgb*(1.43*bounce+.67*beam);
              }else if(lampSurface<2.5){
                // Only the lower crowns catch spill from the luminaire.
                float canopy=(.47+.72*smoothstep(.5,5.,y))*(1.-smoothstep(6.1,9.8,y));
                outgoingLight+=diffuseColor.rgb*(.53*bounce+.51*canopy*beam);
              }else{
                outgoingLight+=diffuseColor.rgb*(.85*bounce+.68*beam)*(1.-smoothstep(7.,11.,y));
              }
            }
          }
          #include <opaque_fragment>
        `);
      };
      material.needsUpdate=true;
    }
  }
  register(materials);
  return { register, set(enabled) { power.value = enabled ? .97 : 0; } };
}

export function addNightLighting(scene, model, materials, { sun, hemi, daylight, renderer, finish, heads: extraHeads }) {
  const fixtures = new THREE.Group();
  fixtures.visible = false;
  scene.add(fixtures);
  const glow = document.createElement('canvas');
  glow.width = glow.height = 128;
  const canvas = glow.getContext('2d');
  const radial = canvas.createRadialGradient(64, 64, 1, 64, 64, 63);
  radial.addColorStop(0, '#ffffffd9');
  radial.addColorStop(.17, '#ffffff83');
  radial.addColorStop(.49, '#ffffff1e');
  radial.addColorStop(1, '#ffffff00');
  canvas.fillStyle = radial;
  canvas.fillRect(0, 0, 128, 128);
  const glowMap = new THREE.CanvasTexture(glow);
  glowMap.colorSpace = THREE.SRGBColorSpace;
  const heads = lampCentres(model).concat(extraHeads);
  const setStreetLights = streetLightMap(heads,materials);
  const floodlights = heads.filter(p => p.y > 16);
  const location = new THREE.Vector3();
  model.traverse(object => {
    const { nightColor, nightPower = 0, nightRange = 0, nightGlow = 0 } = object.userData;
    if (nightColor === undefined) return;
    // The north screen has emissive letters now. The original floodlight
    // would wash out the left half of the text and the stone columns.
    if (object.name.includes('红色入口面板')) return;
    object.getWorldPosition(location);
    if (object.name.startsWith('田径场灯光') && floodlights.length) {
      const nearest = floodlights.reduce((a,b) =>
        location.distanceToSquared(a) < location.distanceToSquared(b) ? a : b);
      location.copy(nearest);
    }
    if (nightPower > 0) {
      const heming=object.name.includes('鹤鸣苑1号楼')&&object.name.includes('楼前环境光');
      const light = new THREE.PointLight(heming?0xffdfce:nightColor, heming?133:nightPower, nightRange);
      light.position.copy(location);
      fixtures.add(light);
    }
    if (nightGlow > 0) {
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        color: nightColor,
        map: glowMap,
        opacity: nightGlow > 8 ? .46 : .85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      }));
      halo.position.copy(location);
      halo.scale.set(nightGlow, nightGlow, 1);
      fixtures.add(halo);
    }
  });
  // A single additive draw call for surveyed lamp lenses.
  if(extraHeads.length){
    const geometry=new THREE.BufferGeometry().setFromPoints(extraHeads.filter(p=>!p.plazaLight&&!p.hemingLight));
    const points=new THREE.Points(geometry,new THREE.PointsMaterial({
      map:glowMap, color:0xd3e9ff, size:3.15, transparent:true, opacity:.72,
      blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false
    }));
    fixtures.add(points);
    // A tight bright centre surrounded by humid air. The bridge fixture
    // is closer to the camera than the two rows and has a narrower halo.
    const lens=document.createElement('canvas');
    lens.width=lens.height=128;
    const lc=lens.getContext('2d');
    const haze=lc.createRadialGradient(64,64,0,64,64,64);
    for(const [r,alpha] of [[0,1],[.061,1],[.108,.81],[.22,.54],[.44,.24],[.72,.062],[1,0]]){
      haze.addColorStop(r,'rgba(255,255,255,'+alpha+')');
    }
    lc.fillStyle=haze;
    lc.fillRect(0,0,128,128);
    const lensMap=new THREE.CanvasTexture(lens);
    lensMap.colorSpace=THREE.SRGBColorSpace;
    for(const tone of ['white','amber']){
      const row=extraHeads.filter(p=>p.plazaLight===tone);
      if(!row.length)continue;
      const halo=new THREE.SpriteMaterial({map:lensMap,color:tone==='amber'?0xffc46e:0xceecff,
        transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
      for(const point of row){
        const bulb=new THREE.Sprite(halo);
        bulb.position.copy(point);
        const size=point.plazaBridge ? 1.84 : tone==='amber' ? 3.84 : 4.68;
        bulb.scale.set(size,size,1);
        fixtures.add(bulb);
      }
    }
  }
  const palette = new Map([
    ['night_red_sign', [0xff2212, 3.5]],
    ['hy_led', [0xff1508, 2.3]],
    ['night_red_panel', [0xb31214, 1.65]],
    ['night_glass_warm', [0xffdaa1, 1.12]],
    ['night_glass_cool', [0xc5f2ff, 1.43]],
    ['night_lamp', [0xe2f4ff, 3.8]],
    ['dorm_green_glass', [0x48da76, 1.4]],
    ['window_lit', [0xffe6b1, 1.02]],
    ['zijin_night_cool', [0xdcf8ff, 1.9]],
    ['zijin_night_ivory', [0xfff1ce, 1.55]],
    ['zijin_night_warm', [0xffd59a, 1.45]],
  ]);
  const paving = [], luminous = [];
  function register(batch) {
    // The emission mask follows the photographed panes and their dark mullions.
    const glazing = [...batch].filter(m => m.name.startsWith('zijin_night_') && m.map);
    if (glazing.length) {
      const source = glazing[0].map;
      const mask = document.createElement('canvas');
      mask.width = source.image.width;
      mask.height = source.image.height;
      const ctx = mask.getContext('2d');
      ctx.drawImage(source.image,0,0);
      const pixels = ctx.getImageData(0,0,mask.width,mask.height);
      const data = pixels.data;
      for (let i=0; i<data.length; i+=4) {
        const luminance = .213*data[i]+.715*data[i+1]+.072*data[i+2];
        data[i]=data[i+1]=data[i+2]=Math.round(250*THREE.MathUtils.smoothstep(luminance,23,78));
      }
      ctx.putImageData(pixels,0,0);
      const texture = new THREE.CanvasTexture(mask);
      texture.flipY = source.flipY;
      for (const pane of glazing) {
        pane.emissiveMap = texture;
        pane.needsUpdate = true;
      }
    }
    paving.push(...[...batch].filter(m=>['bowen_road','bowen_pavers','qs_asphalt','qs_slab','qs_curb'].includes(m.name))
      .map(material=>({material,roughness:material.roughness,metalness:material.metalness,color:material.color.clone()})));
    luminous.push(...[...batch].flatMap(material => {
      const values = palette.get(material.name);
      if (!values || !material.emissive) return [];
      return [{
        material,
        color: material.emissive.clone(),
        intensity: material.emissiveIntensity,
        nightColor: values[0],
        nightIntensity: values[1],
      }];
    }));
  }
  register(materials);
  finish.register(materials);
  const day = {
    sun: sun.intensity,
    sunPosition: sun.position.clone(),
    sunColor: sun.color.clone(),
    shadow: sun.shadow.intensity,
    hemi: hemi.intensity,
    color: hemi.color.clone(),
    ground: hemi.groundColor.clone(),
    exposure: renderer.toneMappingExposure,
    fog: scene.fog.color.clone(),
    background: scene.background,
  };
  const darkSky = new THREE.Color(0x243657);
  const moonPosition = moonDirection.clone().multiplyScalar(day.sunPosition.length());
  function set(enabled) {
    fixtures.visible = enabled;
    setStreetLights.set(enabled);
    finish.night(enabled);
    renderer.toneMapping=enabled ? THREE.ACESFilmicToneMapping : THREE.NeutralToneMapping;
    daylight.setNight(enabled);
    sun.position.copy(enabled ? moonPosition : day.sunPosition);
    sun.color.set(enabled ? 0xadcaff : day.sunColor);
    sun.intensity = enabled ? .30 : day.sun;
    sun.shadow.intensity = enabled ? .54 : day.shadow;
    renderer.shadowMap.needsUpdate = true;
    hemi.intensity = enabled ? .56 : day.hemi;
    hemi.color.set(enabled ? 0x859fdb : day.color);
    hemi.groundColor.set(enabled ? 0x595369 : day.ground);
    renderer.toneMappingExposure = enabled ? 1.22 : day.exposure;
    scene.background = enabled ? darkSky : day.background;
    scene.fog.color.set(enabled ? darkSky : day.fog);
    for (const item of paving) {
      item.material.roughness = enabled ? .395 : item.roughness;
      item.material.metalness = enabled ? .025 : item.metalness;
      item.material.color.copy(item.color).multiplyScalar(enabled ? .85 : 1);
    }
    for (const item of luminous) {
      item.material.emissive.set(enabled ? item.nightColor : item.color);
      item.material.emissiveIntensity = enabled ? item.nightIntensity : item.intensity;
    }
  }
  set.register = batch => {
    if ([...batch].some(m=>m.name==='track_surface' || m.name.startsWith('turf_'))) {
      textureFieldSurfaces(batch,renderer);
    }
    setStreetLights.register(batch);
    register(batch);
    finish.register(batch);
    set(fixtures.visible);
  };
  return set;
}
