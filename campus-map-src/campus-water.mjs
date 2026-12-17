import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

function waterReflection(banks, waterSurfaces) {
  // Both the channel and pond are at the same elevation. Clip one reflected
  // pass to the two shorelines, whose bounding boxes overlap near the annex.
  const vertices = [], point = new THREE.Vector3();
  for (const surface of banks) {
    const {index, attributes:{position}} = surface.geometry;
    for (let i=0; i<(index?.count ?? position.count); i++) {
      point.fromBufferAttribute(position, index ? index.getX(i) : i).applyMatrix4(surface.matrixWorld);
      vertices.push(point.x, point.y, point.z);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices,3));
  geometry.computeBoundingBox();
  const level = geometry.boundingBox.max.y;
  geometry.translate(0,-level,0).rotateX(Math.PI/2);
  const reflected = new Reflector(geometry, {
    textureWidth:640, textureHeight:480, multisample:0, clipBias:0,
    shader: {
      uniforms:{...Reflector.ReflectorShader.uniforms, rippleTime:{value:0}, nightLevel:{value:0}},
      vertexShader:Reflector.ReflectorShader.vertexShader,
      fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float rippleTime;
        uniform float nightLevel;
        varying vec4 vUv;
        #include <logdepthbuf_pars_fragment>
        void main(){
          #include <logdepthbuf_fragment>
          vec2 uv = vUv.xy/vUv.w;
          vec2 p = gl_FragCoord.xy;
          float wave = sin(p.y*.38 + rippleTime*1.1 + .7*sin(p.x*.029))
                     + .49*sin(p.y*.79 - rippleTime + p.x*.052);
          uv += vec2(.00082,.00136) * wave;
          vec3 reflection = texture2D(tDiffuse,uv).rgb;
          vec3 dark = vec3(.005,.008,.008) + reflection*vec3(.54,.58,.55);
          vec3 day = vec3(.057,.083,.052) + reflection*vec3(.47,.53,.45);
          gl_FragColor = vec4(mix(day,dark,nightLevel),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    },
  });
  reflected.position.y=level+.018;
  reflected.rotation.x=-Math.PI/2;
  reflected.visible=false;
  reflected.name='近岸倒影';
  banks[0].parent.attach(reflected);
  const renderReflection=reflected.onBeforeRender;
  const lastPose=new THREE.Matrix4();
  const lastProjection=new THREE.Matrix4();
  let refresh=true;
  reflected.onBeforeRender=function(renderer,scene,camera){
    if (!refresh && lastPose.equals(camera.matrixWorld) && lastProjection.equals(camera.projectionMatrix)) return;
    const visibility=waterSurfaces.map(mesh=>mesh.visible);
    try {
      for (const mesh of waterSurfaces) mesh.visible=false;
      renderReflection.call(this,renderer,scene,camera);
    } finally {
      waterSurfaces.forEach((mesh,i)=>{mesh.visible=visibility[i];});
    }
    lastPose.copy(camera.matrixWorld);
    lastProjection.copy(camera.projectionMatrix);
    refresh=false;
  };
  return (enabled,time,night)=>{
    if (enabled && (!reflected.visible || reflected.material.uniforms.nightLevel.value !== Number(night))) refresh=true;
    reflected.visible=enabled;
    for (const surface of banks) surface.visible=!enabled;
    reflected.material.uniforms.rippleTime.value=time;
    reflected.material.uniforms.nightLevel.value=Number(night);
  };
}

export function addWaterSurfaces(surfaces, reducedMotion) {
  const waterTime = { value: 0 };
  const waterNight = { value: 0 };
  const bounds = [];
  // The streamed overview retains the original Blender name in source.
  const banks = surfaces.filter(mesh => {
    const name = mesh.parent?.userData.source ?? mesh.parent?.name ?? '';
    return name.includes('图书馆至子衿餐厅') || name.includes('配楼小池');
  });
  const bankBounds = banks.map(mesh=>new THREE.Box3().setFromObject(mesh));
  const reflect = banks.length ? waterReflection(banks, surfaces) : null;
  const materials = new Set();
  for (const surface of surfaces) {
    surface.receiveShadow = true;
    bounds.push(new THREE.Box3().setFromObject(surface));
    materials.add(surface.material);
  }

  for (const material of materials) {
    material.roughness = .22;
    material.metalness = 0;
    material.clearcoat = 0;
    material.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, { waterTime, waterNight });
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 waterPosition;')
        .replace('#include <begin_vertex>', `
          #include <begin_vertex>
          waterPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;
        `);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `
          #include <common>
          varying vec3 waterPosition;
          uniform float waterTime;
          uniform float waterNight;

          float rippleVisibility(float phase) {
            return 1.0 - smoothstep(.8, 2.5, fwidth(phase));
          }

          float waterNoise(vec2 p) {
            vec2 cell = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            vec4 corners = vec4(0.0, 127.1, 311.7, 438.8) + dot(cell, vec2(127.1, 311.7));
            vec4 value = fract(sin(corners) * 43758.5453);
            return mix(mix(value.x, value.y, f.x), mix(value.z, value.w, f.x), f.y);
          }
        `)
        .replace('#include <normal_fragment_maps>', `
          #include <normal_fragment_maps>
          vec2 position = waterPosition.xz;
          vec2 flow = vec2(.24, -.17) * waterTime;
          vec2 eddies = vec2(
            waterNoise(position * .26 - flow * .16),
            waterNoise(position * .20 + vec2(4.2, 7.1) + flow * .18)
          ) - .5;
          vec2 p = position + eddies * 2.6;
          vec2 crossWave = vec2(-2.44, 4.85);
          vec2 fineWave = vec2(4.33, 7.39);
          float longPhase = dot(p, vec2(1.05, 1.65)) - waterTime * 1.35;
          float crossPhase = dot(p, crossWave) - waterTime * 2.2;
          float finePhase = dot(p, fineWave) - waterTime * 3.0;
          float crossDetail = rippleVisibility(crossPhase);
          float fineDetail = rippleVisibility(finePhase);
          vec2 slope = vec2(1.05, 1.65) * cos(longPhase) * .057 * rippleVisibility(longPhase)
            + crossWave * cos(crossPhase) * .021 * crossDetail
            + fineWave * cos(finePhase) * .009 * fineDetail;
          vec3 waveNormal = normalize(vec3(-slope.x, 1.0, -slope.y));
          normal = normalize(mat3(viewMatrix) * waveNormal) * faceDirection;
          roughnessFactor = mix(roughnessFactor, .31, waterNight);
          diffuseColor.rgb *= mix(vec3(.47,.385,.433), vec3(.78, .54, .70), waterNight);
          diffuseColor.rgb *= .99 + .18 * eddies.x + .047 * sin(crossPhase) * crossDetail;
        `)
        .replace('#include <opaque_fragment>', `
          // A rippled sky reflection supplements the scene lights' specular highlights.
          float grazing = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
          float crest = smoothstep(.83, .99, .5 + .5 * cos(crossPhase + .51 * sin(finePhase) * fineDetail));
          float patches = smoothstep(.48, .81, waterNoise(p * vec2(1.3, .64) + flow));
          float glints = crest * patches * crossDetail;
          vec3 skyTint = mix(vec3(.52, .79, .76), vec3(.12, .25, .29), waterNight);
          outgoingLight += skyTint * (.012 + .235 * grazing + (.073 + .16 * grazing) * glints);
          #include <opaque_fragment>
        `);
    };
    material.needsUpdate = true;
  }

  return (camera, time, night) => {
    waterTime.value = reducedMotion.matches ? 0 : time / 1000;
    waterNight.value = Number(night);
    const nearBank = camera.position.y < (night ? 65 : 22) &&
      bankBounds.some(box => box.distanceToPoint(camera.position) < (night ? 95 : 42));
    reflect?.(nearBank, waterTime.value, night);
    return !reducedMotion.matches && !document.hidden && camera.position.y < 95
      && bounds.some(box => box.distanceToPoint(camera.position) < 120);
  };
}
