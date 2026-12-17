import * as THREE from 'three';

// Red and green encode a continuous gradient, blue the aggregate colour
// and alpha the incidence of mineral inclusions. Use mipmaps so neither
// coarse roof shots nor a grazing view down a long wall shimmer.
export function stoneTexture(renderer){
  const side=512,mask=side-1,heights=new Float32Array(side*side);
  const pixels=new Uint8Array(side*side*4);
  let seed=104131;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const idx=(x,y)=>(y&mask)*side+(x&mask);
  for(let i=0;i<heights.length;i++)heights[i]=rnd()+rnd()-1.;
  for(let i=0;i<heights.length;i++){
    const x=i&mask,y=i>>9;
    const dx=heights[idx(x+1,y)]-heights[idx(x-1,y)];
    const dy=heights[idx(x,y+1)]-heights[idx(x,y-1)];
    const value=.72*heights[i]+.28*heights[idx(x+1,y+1)];
    pixels[4*i]=127+dx*62;
    pixels[4*i+1]=127+dy*62;
    pixels[4*i+2]=127+value*125;
    pixels[4*i+3]=value<-.38 ? 9 : value>.36 ? 234 : 130;
  }
  const tex=new THREE.DataTexture(pixels,side,side);
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy());
  tex.generateMipmaps=true;
  tex.magFilter=THREE.LinearFilter;
  tex.minFilter=THREE.LinearMipmapLinearFilter;
  tex.needsUpdate=true;
  return tex;
}

export function constructionType(name) {
  if(/^(?:minxue_ramp_granite|bowen_apron_granite|qingyun_arch_granite|qingyun_rock)$/.test(name))return 'STONE';
  if(/^(?:hy_wood|survey_wood|minxue_wood|shore_wood|timber|mx1_maple)/.test(name))return 'WOOD';
  if(/^(?:hy_letters|hy_steel|hy_new_steel|survey_bronze|bowen_handrail|bowen_aluminum|roof_sign_steel|qs_steel|ls_steel|entry_sign_gold|mx1_brushed|metal|site_trim)$/.test(name))return 'STEEL';
  if(/^(?:hy_(?:new_)?soffit|hy_rim|roof_blue|shade_roof|roof_band|aerial_roof|dorm_roof|ls_slate)$/.test(name))return 'SHEET';
  if(/^(?:hy_granite|hy_new_granite|hy_walk_granite|entry_granite|bridge_stone|stone_light|stone_dark|mx1_granite|care_ashlar|ls_limestone|bowen_porch|qingyun_granite|photo_flagstone|qs_terrace|qs_slab|qs_band|stadium_wall|care_schist)/.test(name))return 'STONE';
  if(/mosaic|tile_[0-5]|lab_tile$|aerial_wall|dorm_wall|ls_porcelain|mx1_ceramic|mx1_porcelain|lab_brick|care_tile|annex_tile/.test(name))return 'TILE';
  return '';
}

export const relief=`
uniform sampler2D qsMineral;
vec2 materialUV(vec3 point,vec3 normalW){
  if(abs(normalW.y)>.68)return point.xz;
  return vec2(dot(point.xz,normalize(vec2(normalW.z,-normalW.x))),point.y);
}
`;
export const normalFinish=`
if(qsDay>.01){
  vec3 wn=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
  vec2 plane=materialUV(surveyPoint,wn);
  vec3 across=abs(wn.y)>.68?vec3(1.,0.,0.):normalize(vec3(wn.z,0.,-wn.x));
  vec3 along=cross(wn,across);
  vec4 chips=texture2D(qsMineral,plane*.645)-.5;
  float broad=grain(plane*.71)-.5;
  float small=grain(plane*11.5)-.5;
  float footprint=length(fwidth(plane));
  vec2 slope=chips.xy;
  float reliefScale=.0;
  #ifdef QS_STONE
    // Flamed granite: contrasting quartz and mica grains on a neutral base.
    vec4 flecks=texture2D(qsMineral,plane*.249+.16)-.5;
    slope+=.49*flecks.rg;
    reliefScale=.30;
    roughnessFactor=clamp(.746+.28*chips.a+.064*broad,.44,.94);
    float streak=grain(plane*vec2(3.2,.36)+.7*small)-.5;
    float stain=exp2(-max(0.,surveyPoint.y-.38)*2.46);
    float mineral=.51*chips.b+.34*chips.a+.21*flecks.b+.137*flecks.a;
    diffuseColor.rgb*=(1.023+mineral+.123*broad+.065*small+.046*streak);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.852,.882,.813),stain*(.59+.62*streak));
    // Damp, slightly warmer grey in the sheltered part of the gallery.
    if(abs(wn.y)>.78 && surveyPoint.y<1. && surveyPoint.x< -134. && surveyPoint.z>115.){
      diffuseColor.rgb*=vec3(1.14,1.024,.932);
    }
  #elif defined(QS_TILE)
    // Glazed small-format tiles with slightly bevelled mortar edges.
    vec2 unit=plane*vec2(12.3,13.1);
    vec2 cell=fract(unit)-.5;
    float edge=max(abs(cell.x),abs(cell.y));
    float aa=1.-smoothstep(.012,.083,footprint);
    float mortar=smoothstep(.454,.5,edge)*aa;
    float bevel=smoothstep(.398,.48,edge)*aa;
    slope+=smoothstep(.3,.48,abs(cell))*sign(cell)*bevel;
    reliefScale=.156;
    roughnessFactor=clamp(.57+.18*broad+.3*mortar,.33,.98);
    float tone=(grainHash(floor(unit))-.5)*aa;
    diffuseColor.rgb*=1.-.25*mortar+.077*tone+.105*chips.b+.064*broad;
  #elif defined(QS_WOOD)
    vec2 hall=vec2(dot(surveyPoint.xz,vec2(.97815,.20791)),dot(surveyPoint.xz,vec2(-.20791,.97815)));
    vec2 board=vec2(hall.x,abs(wn.y)>.65?hall.y:surveyPoint.y);
    float curl=grain(board*vec2(.97,15.));
    float fibre=grain(board*vec2(2.8,136.)+.85*curl)-.5;
    float bands=sin(board.y*360.+curl*6.)*(1.-smoothstep(.002,.026,footprint));
    float ring=grain(board*vec2(1.26,39.))-.5;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.28,.58,.14))),.39);
    diffuseColor.rgb*=vec3(1.10,1.11,1.13)*(1.+.22*ring+.19*fibre+.055*bands+.18*chips.b);
    roughnessFactor=.615+.14*ring;
    slope.y+=.46*bands;
    reliefScale=.09;
  #elif defined(QS_SHEET)
    roughnessFactor=.48+.12*small+.081*broad;
    diffuseColor.rgb*=1.+.079*broad+.09*chips.b;
    reliefScale=.051;
  #elif defined(QS_STEEL)
    roughnessFactor=.314+.12*small+.11*chips.a;
    reliefScale=.064;
  #endif
  normal=normalize(normal+mat3(viewMatrix)*(across*slope.x+along*slope.y)*reliefScale);
}
`;

export const specularFinish=`
  #if defined(QS_STEEL) || defined(QS_SHEET)
    vec3 dir=reflect(normalize(pt-cameraPosition),inverseTransformDirection(normal,viewMatrix));
    float shimmer=grain(uv*vec2(3.3,69.))-.5;
    vec3 metalSky=mix(vec3(.097,.094,.072),vec3(.75,.84,.97),smoothstep(-.065,.135,dir.y));
    metalSky=mix(metalSky,vec3(.225,.412,.691),smoothstep(.23,.93,dir.y));
    float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    vec3 alloy=mix(vec3(1.),normalize(diffuseColor.rgb+.001)*1.62,.58);
    #ifdef QS_STEEL
      outgoingLight+=alloy*metalSky*(.25+.28*edge+.087*shimmer*detail);
    #else
      outgoingLight+=alloy*metalSky*(.033+.061*edge);
    #endif
  #endif
`;
