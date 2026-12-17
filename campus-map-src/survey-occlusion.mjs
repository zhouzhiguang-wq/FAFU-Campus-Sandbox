import * as THREE from 'three';
import { gunzipSync } from 'three/addons/libs/fflate.module.js';
import { side, span, encoded } from './survey-occlusion-data.mjs';

// Coverage is baked from the final campus coordinates, independently of
// which building tiles have streamed in. The offline and online material
// paths share a single-channel map and no extra render pass.
export function createOcclusion(renderer) {
  const compact=matchMedia('(pointer:coarse),(max-width:700px)').matches;
  const limit=Math.min(renderer.capabilities.maxTextureSize,compact ? 2048 : side);
  const bytes=Uint8Array.fromBase64 ? Uint8Array.fromBase64(encoded) :
    Uint8Array.from(atob(encoded),s=>s.charCodeAt(0));
  const source=gunzipSync(bytes);
  let n=side;
  // Average texels in place before upload on phones. Keep the reduced
  // copy for context restoration and allow the original data to be freed.
  while(n>limit) {
    let j=0;
    for(let z=0;z<n;z+=2)for(let x=0;x<n;x+=2) {
      const i=z*n+x;
      source[j++]=(source[i]+source[i+1]+source[i+n]+source[i+n+1]+2)>>2;
    }
    n/=2;
  }
  const image=n===side ? source : source.slice(0,n*n);
  const map=new THREE.DataTexture(image,n,n,THREE.RedFormat);
  map.name='Daylight · floor contacts and overhangs';
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}

export const occlusionGLSL=`
uniform sampler2D qsOcclusion;
float contactLight(vec3 point,vec3 face,float distanceToEye) {
  // Sample on the visible side of the wall, outside the solid part of
  // the footprint. Recessed corners see substantially less open sky.
  vec2 uv=(point.xz+face.xz*.29)/${span.toFixed(1)}+.5;
  float cover=texture2D(qsOcclusion,uv).r;
  float h=max(0.,point.y-.39);
  float foot=exp2(-h*2.55);
  float low=1.-smoothstep(.1,5.6,h);
  float floorAo=cover*(.37*foot+.21*low);
  float wallAo=(.185+.21*cover)*foot+.29*cover*low;
  float blocked=mix(wallAo,floorAo,abs(face.y));
  float fade=1.-.44*smoothstep(85.,305.,distanceToEye);
  return 1.-fade*blocked;
}
`;
