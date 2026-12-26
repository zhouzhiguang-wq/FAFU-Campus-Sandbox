import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

// One set of ripples for ordinary shading and the planar reflection. Work in
// metres along the channel so camera moves, UV islands and tile boundaries
// never reset the phase. Compute each shared lattice corner the same way:
// a precomputed floating dot product plus offsets can change the hash.
const rippleGLSL = `
  float waterCorner(vec2 cell) {
    vec3 p=fract(cell.xyx * vec3(.1031,.11369,.13787));
    p+=dot(p,p.yzx+19.19);
    return fract((p.x+p.y)*p.z);
  }

  float waterNoise(vec2 p) {
    vec2 cell=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(waterCorner(cell),waterCorner(cell+vec2(1.,0.)),f.x),
               mix(waterCorner(cell+vec2(0.,1.)),waterCorner(cell+vec2(1.)),f.x),f.y);
  }

  float rippleVisibility(float phase) {
    return 1.-smoothstep(.8,2.5,fwidth(phase));
  }

  // xy is the world-space slope, z the filtered crest, w a slow colour drift.
  vec4 channelWaves(vec2 world,float t) {
    const vec2 along=vec2(.97776,.20970);
    const vec2 across=vec2(-along.y,along.x);
    vec2 local=vec2(dot(world,along),dot(world,across))-vec2(.18*t,0.);
    vec2 eddies=vec2(waterNoise(local*.26),
                     waterNoise(local*.2+vec2(4.2,7.1)))-.5;
    vec2 p=local+.84*eddies;
    const vec2 longWave=vec2(1.77,.86);
    const vec2 crossWave=vec2(4.85,-2.44);
    const vec2 fineWave=vec2(7.39,4.33);
    float a=dot(p,longWave), b=dot(p,crossWave), c=dot(p,fineWave);
    float crossDetail=rippleVisibility(b), fineDetail=rippleVisibility(c);
    vec2 slope=longWave*(.023*cos(a)*rippleVisibility(a))
      +crossWave*(.0075*cos(b)*crossDetail)
      +fineWave*(.0037*cos(c)*fineDetail);
    float crest=smoothstep(.83,.99,.5+.5*cos(b+.51*sin(c)*fineDetail));
    float patches=smoothstep(.48,.81,waterNoise(p*vec2(1.3,.64)));
    return vec4(along*slope.x+across*slope.y,crest*patches*crossDetail,
                .14*eddies.x+.033*sin(b)*crossDetail);
  }
`;

function waterReflection(banks, waterSurfaces) {
  // The channel and two ponds share a waterline. Clip one reflected
  // pass to their shorelines for all three locations.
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
      vertexShader:Reflector.ReflectorShader.vertexShader
        .replace('varying vec4 vUv;', 'varying vec4 vUv; varying vec2 waterXZ;')
        .replace('#include <logdepthbuf_vertex>', `
          waterXZ=(modelMatrix*vec4(position,1.)).xz;
          #include <logdepthbuf_vertex>
        `),
      fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float rippleTime;
        uniform float nightLevel;
        varying vec4 vUv;
        varying vec2 waterXZ;
        ${rippleGLSL}
        #include <logdepthbuf_pars_fragment>
        void main(){
          #include <logdepthbuf_fragment>
          vec2 uv = vUv.xy/vUv.w;
          vec4 waves=channelWaves(waterXZ,rippleTime);
          float reach=smoothstep(-53.,-46.,waterXZ.x)*(1.-smoothstep(3.,19.,waterXZ.x))
                     *smoothstep(51.,60.,waterXZ.y)*(1.-smoothstep(73.,78.,waterXZ.y));
          waves.xy*=1.-.73*reach;
          vec2 tilt=(mat3(viewMatrix)*vec3(waves.x,0.,waves.y)).xy;
          uv=clamp(uv+tilt*vec2(.023,.036),vec2(.0011),vec2(.9989));
          vec3 reflection = texture2D(tDiffuse,uv).rgb;
          vec3 dark = vec3(.005,.008,.008) + reflection*vec3(.54,.58,.55);
          vec3 day = vec3(.057,.083,.052) + reflection*vec3(.47,.53,.45);
          vec3 still=vec3(.072,.075,.041)+mix(reflection,vec3(dot(reflection,vec3(.3,.57,.13))),.48)*vec3(.48,.47,.424);
          vec3 surface=mix(mix(day,still,reach),dark,nightLevel);
          surface+=vec3(.024,.036,.035)*waves.z*(1.-.8*nightLevel);
          gl_FragColor=vec4(surface,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    },
  });
  // The source meshes are hidden for this pass. Matching their actual
  // waterline prevents the edge from shifting on entering the near view.
  reflected.position.y=level;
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
    return mesh.userData.reflectBank || name.includes('图书馆至子衿餐厅') || name.includes('配楼小池');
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
    material.roughness = .375;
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

          ${rippleGLSL}
        `)
        .replace('#include <normal_fragment_maps>', `
          #include <normal_fragment_maps>
          vec4 waves=channelWaves(waterPosition.xz,waterTime);
          vec3 waveNormal=normalize(vec3(-waves.x,1.,-waves.y));
          normal=normalize(mat3(viewMatrix)*waveNormal);
          roughnessFactor=mix(roughnessFactor,.41,waterNight);
          diffuseColor.rgb *= mix(vec3(.47,.385,.433), vec3(.78, .54, .70), waterNight);
          diffuseColor.rgb *= .99+waves.w;
        `)
        .replace('#include <opaque_fragment>', `
          // A rippled sky reflection supplements the scene lights' specular highlights.
          float grazing = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
          vec3 skyTint=mix(vec3(.52,.79,.76),vec3(.12,.25,.29),waterNight);
          outgoingLight+=skyTint*(.012+.235*grazing+(.035+.07*grazing)*waves.z);
          // Compress only the brightest sun glints. Keep the underlying
          // green shade and the dark reflections of trees and buildings.
          float peak=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b);
          float excess=max(peak-.43,0.);
          outgoingLight*=1.-excess/(peak+.0001)*(excess/(excess+.54));
          #include <opaque_fragment>
        `);
    };
    material.needsUpdate = true;
  }

  return (camera, time, night, moving = false) => {
    waterTime.value = reducedMotion.matches ? 0 : time / 1000;
    waterNight.value = Number(night);
    const nearBank = !moving && camera.position.y < (night ? 65 : 22) &&
      bankBounds.some(box => box.distanceToPoint(camera.position) < (night ? 95 : 42));
    reflect?.(nearBank, waterTime.value, night);
    return !reducedMotion.matches && !document.hidden && camera.position.y < 95
      && bounds.some(box => box.distanceToPoint(camera.position) < 120);
  };
}
