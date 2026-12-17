import { clouds } from './survey-light.mjs';
import * as THREE from 'three';
import { createNightSky, moonDirection, nightShader } from './campus-sky.mjs';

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
  for (const {x,y,z} of heads) {
    if (y < 1 || y > 10) continue;
    const radius = Math.max(3,y*1.85);
    const falloff = ctx.createRadialGradient(x,z,0,x,z,radius);
    falloff.addColorStop(0,'rgba(255,255,255,.94)');
    falloff.addColorStop(.44,'rgba(255,255,255,.48)');
    falloff.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle = falloff;
    ctx.fillRect(x-radius,z-radius,radius*2,radius*2);
  }
  const pools = new THREE.CanvasTexture(canvas);
  const power = {value:0};
  function register(materials) {
    for (const material of materials) {
      if (!['qs_asphalt','qs_asphalt_lane','qs_slab','qs_curb','qs_gold','qs_white','qs_turf','sidewalk','bowen_pavers','qingyun_tread','aerial_paver'].includes(material.name)) continue;
      material.onBeforeCompile = shader => {
        shader.uniforms.lampPools = {value:pools};
        shader.uniforms.lampPower = power;
        shader.vertexShader = 'varying vec2 lampUV;\n' + shader.vertexShader.replace(
          '#include <project_vertex>',
          '#include <project_vertex>\nvec4 lampPosition=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nlampPosition=instanceMatrix*lampPosition;\n#endif\nlampUV = (modelMatrix*lampPosition).xz/1024. + .5;');
        shader.fragmentShader = `
          varying vec2 lampUV;
          uniform sampler2D lampPools;
          uniform float lampPower;
        ` + shader.fragmentShader.replace('#include <opaque_fragment>',`
          outgoingLight += diffuseColor.rgb * vec3(.92,.95,1.) * lampPower * texture2D(lampPools,lampUV).a;
          #include <opaque_fragment>
        `);
      };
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
      const light = new THREE.PointLight(nightColor, nightPower, nightRange);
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
    const geometry=new THREE.BufferGeometry().setFromPoints(extraHeads.filter(p=>!p.plazaLight));
    const points=new THREE.Points(geometry,new THREE.PointsMaterial({
      map:glowMap, color:0xd3e9ff, size:3.15, transparent:true, opacity:.72,
      blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false
    }));
    fixtures.add(points);
    // Keep a visible lens at the far end of the two walks. Depth testing
    // allows the actual crowns to obscure it from the bridge.
    for(const tone of ['white','amber']){
      const row=extraHeads.filter(p=>p.plazaLight===tone);
      if(!row.length)continue;
      const halo=new THREE.SpriteMaterial({map:glowMap,color:tone==='amber'?0xffbd61:0xd4efff,
        transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
      for(const point of row){
        const bulb=new THREE.Sprite(halo);
        bulb.position.copy(point);
        bulb.scale.set(4.1,4.1,1);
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
