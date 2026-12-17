import * as THREE from 'three';

// The disc, directional light and water glints share one fixed bearing.
export const moonDirection = new THREE.Vector3(-.92, .285, .37).normalize();
const galacticPole = new THREE.Vector3(.68, .65, .29).normalize();

export const nightShader = `
  uniform vec3 moonDirection;
  uniform vec3 galacticPole;
  uniform sampler2D skyNoise;
  uniform float eastCloud;
  uniform float dormCloud;

  // Planar projections of the unit direction stay continuous across the poles.
  float grain(vec2 p) {
    return texture2D(skyNoise, (p + .5) / 256.).r - .5;
  }
  float mist(vec2 p) {
    return grain(p) + .55*grain(p.yx*2.17+21.5) + .28*grain(p*4.86)
         + .15*grain(p.yx*10.71) + .09*grain(p*24.4);
  }
  float mare(vec2 p, vec2 centre, vec2 radii) {
    return 1. - smoothstep(.66, 1.1, length((p-centre)/radii));
  }
  vec3 moonSurface(vec2 p) {
    float edge = sqrt(max(0., 1.-dot(p,p)));
    vec2 q = p + vec2(mist(p*9.), mist(p.yx*11.+13.))*.095;
    float basalt = max(mare(q,vec2(-.38,.34),vec2(.35,.32)),
                       mare(q,vec2(-.64,-.04),vec2(.27,.50)));
    basalt = max(basalt, mare(q,vec2(-.34,-.36),vec2(.27,.19)));
    basalt = max(basalt, mare(q,vec2(.20,.36),vec2(.20,.22)));
    basalt = max(basalt, mare(q,vec2(.39,.095),vec2(.24,.19)));
    basalt = max(basalt, mare(q,vec2(.67,.28),vec2(.12,.11)));
    basalt = max(basalt, mare(q,vec2(.53,-.16),vec2(.13,.12)));
    float relief = .14*mist(p*17.) + .08*grain(p*68.);
    vec2 ray = p-vec2(-.18,-.61);
    float ejecta = pow(abs(cos(9.*atan(ray.y,ray.x)+.6*grain(p*6.))),12.);
    float rays = (.36*exp(-32.*length(ray)) + .12*ejecta*exp(-2.4*length(ray)));
    float light = (.99 - .32*basalt + relief + rays)*(.70+.32*edge+.085*p.x+.045*p.y);
    return vec3(1.05,1.01,.91)*light + vec3(.012,.021,.048);
  }
  vec3 moonlitSky(vec3 d) {
    float h = max(d.y, 0.);
    float city = smoothstep(-.6,.9,dot(d,vec3(.89,0.,.46)));
    float veil = mist(d.xz*4. + vec2(5.,27.)*d.y);
    vec3 horizonGlow = mix(vec3(.064,.096,.177),vec3(.164,.097,.114),city);
    vec3 sky = mix(vec3(.0018,.0035,.015),vec3(.011,.033,.098),exp(-4.1*h));
    sky += horizonGlow*exp(-11.*h)*(.90+.22*veil);
    // A broken, faint band of stardust and a narrow dust lane.
    vec2 uv = vec2(d.x+d.z*.77, d.y+d.z*.54);
    float clouds = mist(uv*12.);
    float latitude = dot(d,galacticPole) + .052*clouds;
    float belt = exp(-54.*latitude*latitude) * smoothstep(.01,.31,h);
    float dust = .48 + .33*clouds + .39*mist(uv*56.) + .17*grain(uv*298.);
    float lane = 1. - .61*exp(-1160.*latitude*latitude);
    sky += mix(vec3(.017,.028,.068),vec3(.054,.032,.061),.5+veil*.45)
         * belt * max(0.,dust) * lane;

    float radius = .029;
    float r = length(d - moonDirection)/radius;
    float aa = max(.002, .58*fwidth(r));
    sky += vec3(.081,.151,.31)*exp(-.29*r)
         + vec3(.22,.238,.29)*exp(-1.4*abs(r-1.))
         + vec3(.11,.116,.136)*exp(-8.*abs(r-1.));
    if (r < 1.+aa) {
      vec3 right = normalize(cross(moonDirection,vec3(0.,1.,0.)));
      vec3 up = cross(right,moonDirection);
      vec2 p = vec2(dot(d,right),dot(d,up))/radius;
      sky = mix(moonSurface(p),sky,smoothstep(1.-aa,1.+aa,r));
    }
    // Low cloud over the east plaza, seen from the end of Qingyun Bridge.
    // Colour values here are linear, since this sky bypasses tone mapping.
    if(eastCloud+dormCloud>0.){
      float low=exp(-8.2*h);
      float haze=mist(d.xz*2.9+vec2(-1.2,7.1)*d.y);
      vec3 overcast=mix(vec3(.155,.127,.123),vec3(.226,.188,.212),exp(-1.8*h));
      overcast+=vec3(.195,.073,.015)*low;
      overcast*=1.+.116*haze+.046*veil;
      sky=mix(sky,overcast,eastCloud);
      // The 1050 and 1053 sightlines face away from the plaza floodlighting.
      vec3 shade=mix(vec3(.014,.011,.019),vec3(.071,.043,.066),exp(-3.7*h));
      sky=mix(sky,shade*(1.+.19*haze+.071*veil),dormCloud);
    }
    return sky;
  }`;

export function createNightSky(renderer) {
  // One reproducible sky, shared between the viewport, the reflection and the offline build.
  let seed = 0x71a54921;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const pixels = Uint8Array.from({length:256*256}, () => random()*256);
  const noise = new THREE.DataTexture(pixels,256,256,THREE.RedFormat);
  noise.wrapS = noise.wrapT = THREE.RepeatWrapping;
  noise.magFilter = THREE.LinearFilter;
  noise.minFilter = THREE.LinearMipmapLinearFilter;
  noise.generateMipmaps = true;
  noise.needsUpdate = true;
  const uniforms = {
    skyNoise: {value:noise},
    eastCloud: {value:0},
    dormCloud: {value:0},
    moonDirection: {value:moonDirection},
    galacticPole: {value:galacticPole},
  };

  // Draw the stars in one pass immediately after the sky, before any opaque buildings.
  const directions = [];
  const attributes = [];
  const d = new THREE.Vector3();
  for (let i=0; i<19000; ++i) {
    const y = random();
    const angle = 2*Math.PI*random();
    const radius = Math.sqrt(1-y*y);
    d.set(radius*Math.cos(angle),y,radius*Math.sin(angle));
    const latitude = d.dot(galacticPole);
    const band = Math.exp(-70*latitude*latitude);
    if (random() > .42 + .58*band) continue;
    const visibility = THREE.MathUtils.smoothstep(y,.025,.24)
      * THREE.MathUtils.smoothstep(d.distanceTo(moonDirection),.034,.20);
    if (!visibility) continue;
    directions.push(...d.toArray());
    attributes.push(random()**6, random(), random()*Math.PI*2, visibility);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(directions,3));
  geometry.setAttribute('starlight',new THREE.Float32BufferAttribute(attributes,4));
  const material = new THREE.ShaderMaterial({
    depthWrite:false, depthTest:false, toneMapped:false, blending:THREE.AdditiveBlending,
    uniforms:{ seconds:{value:0}, pixelRatio:{value:renderer.getPixelRatio()}, intensity:{value:1} },
    vertexShader:`
      attribute vec4 starlight;
      uniform float seconds;
      uniform float pixelRatio;
      varying vec3 tint;
      varying vec2 strength;
      void main() {
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix)*position*900.,1.);
        gl_Position.z = gl_Position.w;
        float magnitude = starlight.x;
        float phase = starlight.z;
        float pulse = .91+.09*sin(seconds*(1.1+.26*phase)+phase);
        tint = mix(vec3(.61,.79,1.),vec3(1.,.87,.69),starlight.y);
        strength = vec2(magnitude,starlight.w*pulse);
        gl_PointSize = pixelRatio * (4.5+10.*magnitude);
      }`,
    fragmentShader:`
      uniform float intensity;
      varying vec3 tint;
      varying vec2 strength;
      void main() {
        vec2 p = gl_PointCoord-.5;
        float r2 = dot(p,p);
        float b = strength.x;
        float flux = (.24+.76*b)*exp(-r2*(58.+50.*b))
                   + .19*b*exp(-r2*17.);
        gl_FragColor = vec4(tint,flux*strength.y*intensity);
        #include <colorspace_fragment>
      }`,
  });
  const stars = new THREE.Points(geometry,material);
  stars.name = '旗山星空';
  stars.frustumCulled = false;
  stars.renderOrder = -99;
  // The river's smaller linear render target makes point sprites appear much brighter.
  stars.onBeforeRender = renderer => {
    const reflection = renderer.getRenderTarget() !== null;
    material.uniforms.intensity.value = (reflection ? .075 : 1)*(1-Math.max(uniforms.eastCloud.value,uniforms.dormCloud.value));
    material.uniforms.pixelRatio.value = reflection ? .72 : renderer.getPixelRatio();
    material.uniformsNeedUpdate = true;
  };
  stars.visible = false;
  return { uniforms, stars };
}
