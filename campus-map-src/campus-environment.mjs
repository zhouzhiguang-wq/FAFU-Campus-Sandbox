import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

export function addDaylight(scene, sun, renderer) {
  const sky = new Sky();
  sky.name = '旗山晴间多云';
  sky.scale.setScalar(20000);
  sky.frustumCulled = false;
  sky.renderOrder = -100;
  const uniforms = sky.material.uniforms;
  uniforms.sunPosition.value.copy(sun.position);
  uniforms.turbidity.value = 2.7;
  uniforms.rayleigh.value = 1.75;
  uniforms.mieCoefficient.value = .005;
  uniforms.cloudCoverage.value = .49;
  uniforms.cloudDensity.value = .54;
  uniforms.cloudScale.value = .00048;
  uniforms.cloudElevation.value = .68;
  uniforms.time.value = 73;
  scene.add(sky);
  scene.fog = new THREE.FogExp2(0xb2c8d5, .0004);

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.intensity = .77;
  sun.shadow.normalBias = .17;
  sun.shadow.bias = -.00015;
  Object.assign(sun.shadow.camera,{ left:-440, right:440, top:435, bottom:-435, near:2, far:1560 });
  sun.shadow.camera.updateProjectionMatrix();
  return camera => {
    sky.position.copy(camera.position);
    const overhead = THREE.MathUtils.smoothstep(camera.position.y, 12, 245);
    scene.fog.density = THREE.MathUtils.lerp(.00055, .00023, overhead);
  };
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
  fieldCentre.x + across*fieldCos + north*fieldSin,
  fieldCentre.y,
  fieldCentre.z + across*fieldSin - north*fieldCos,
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
