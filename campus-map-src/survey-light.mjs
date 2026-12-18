import {footprint} from './survey-east-grid.mjs';
// Daylight materials shared by the full model and the high-resolution mobile tiles.
import { constructionType, normalFinish, relief, specularFinish, stoneTexture } from './survey-surfaces.mjs';
import { hillsideGLSL } from './survey-hills.mjs';
import { facadeReflection } from './survey-reflection.mjs';
import { createOcclusion, occlusionGLSL } from './survey-occlusion.mjs';
import * as THREE from 'three';
import plan from './campus-layout.json';
import { groundPoint } from './campus-landscape.mjs';

// Height and cover in campus metres. Sample along reflected rays instead of
// rendering six extra copies of the entire university on every flight frame.
function heightAtlas(trees) {
  const map = document.createElement('canvas');
  map.width = map.height = 1536;
  const ctx=map.getContext('2d');
  ctx.setTransform(1.5,0,0,1.5,768,768);
  function polygon(outline) {
    ctx.beginPath();
    for(const point of outline) {
      const p=groundPoint(point);
      ctx.lineTo(p.x,p.z);
    }
    ctx.closePath();
  }
  ctx.fillStyle='#000000';
  ctx.fillRect(-512,-512,1024,1024);
  for(const river of plan.waters) {
    polygon(river);ctx.fillStyle='#0000ff';ctx.fill();
  }
  for(const {base,h} of trees) {
    ctx.beginPath();ctx.arc(base.x,base.z,h*.28,0,Math.PI*2);
    ctx.fillStyle='rgb(0,'+Math.round(4*h)+',0)';ctx.fill();
  }
  for(const item of plan.buildings.map(footprint)) {
    const h=({P01:19,P05:20,T01:22,T02:24,T03:24,T11:23})[item.id] ?? item.height;
    polygon(item.outline);
    ctx.fillStyle='rgb('+Math.round(4*h)+',0,0)';ctx.fill();
    for(const court of item.courts??[]) {
      polygon(court);ctx.fillStyle='#000000';ctx.fill();
    }
  }
  const texture=new THREE.CanvasTexture(map);
  texture.flipY=false;
  texture.minFilter=THREE.LinearFilter;
  texture.generateMipmaps=false;
  return texture;
}

const helpers = `
${occlusionGLSL}
varying vec3 surveyPoint;
uniform float qsDay;
float grainHash(vec2 p) {
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
  p3+=dot(p3,p3.yzx+19.19);
  return fract((p3.x+p3.y)*p3.z);
}
float grain(vec2 p) {
  vec2 a=floor(p),b=fract(p);
  b=b*b*(3.-2.*b);
  return mix(mix(grainHash(a),grainHash(a+vec2(1,0)),b.x),
             mix(grainHash(a+vec2(0,1)),grainHash(a+1.),b.x),b.y);
}`;

export const clouds = `
float morningHash(vec2 a) {
  vec3 h=fract(a.xyx*vec3(.123,.157,.103));
  h+=dot(h,h.zxy+13.815);
  return fract((h.x+h.z)*h.y);
}
float cloudNoise(vec2 uv) {
  vec2 p=floor(uv), t=fract(uv);
  t=t*t*(3.-2.*t);
  return mix(mix(morningHash(p),morningHash(p+vec2(1,0)),t.x),
             mix(morningHash(p+vec2(0,1)),morningHash(p+1.),t.x),t.y);
}
float fairClouds(vec3 direction) {
  vec2 v=direction.xz/max(.09,direction.y+.035)*vec2(1.21,2.58)+7.4;
  float cloud=.53*cloudNoise(v)+.25*cloudNoise(2.11*v)+.13*cloudNoise(v*4.46)+.063*cloudNoise(v*9.8)+.027*cloudNoise(v*22.);
  return smoothstep(.506,.733,cloud)*smoothstep(.025,.175,direction.y);
}`;

const reflectGlass=`
varying vec4 paneCentre;
uniform sampler2D qsMap;
uniform float qsReflect;
uniform vec3 qsTint;
uniform vec3 qsSun;
uniform vec4 qsPlane;
uniform sampler2D qsMirror;
uniform mat4 qsProjection;
vec3 skyAndBuildings(vec3 origin,vec3 dir,float blur){
  vec3 sky=mix(vec3(.66,.81,.94),vec3(.048,.22,.59),pow(clamp(dir.y,0.,1.),.63));
  sky=mix(sky,vec3(1.12,1.11,1.08),.78*fairClouds(dir));
  float cosine=clamp(dot(dir,qsSun),0.,1.);
  sky+=vec3(1.,.91,.73)*(.19*pow(cosine,34.)+3.1*pow(cosine,520.));
  bool clearWall=false;
  float dist=2.;
  for(int i=0;i<20;i++){
    vec3 p=origin+dir*dist;
    vec3 cover=texture2D(qsMap,p.xz/1024.+.5).rgb;
    float rise=63.75*cover.r;
    if(rise<.6)clearWall=true;
    if(p.y<.05) {
      vec3 lawn=mix(vec3(.083,.113,.051),vec3(.165,.182,.128),grain(p.xz*.08));
      return mix(lawn,vec3(.085,.235,.246),cover.b);
    }
    if(p.y>49.)break;
    if(clearWall && rise>p.y && dist>4.){
      vec2 cell=vec2((p.x+p.z)/3.9,p.y/3.58);
      vec2 uv=abs(fract(cell)-.5);
      float win=1.-smoothstep(.228-blur,.267+blur,max(uv.x,uv.y));
      return mix(mix(vec3(.48,.46,.425),vec3(.057,.093,.121),win),sky,.0017*dist);
    }
    if(p.y<cover.g*63.75*(.78+.32*grain(p.xz*1.66)) && p.y>cover.g*16.){
      return mix(vec3(.023,.061,.031),vec3(.123,.191,.089),grain(p.xz*1.32));
    }
    dist=dist*1.18+1.74;
  }
  return sky;
}
`;

const pane=`
if(qsDay>.01){
  vec3 worldNormal=inverseTransformDirection(normal,viewMatrix);
  vec3 incident=normalize(surveyPoint-cameraPosition);
  vec2 tangent=normalize(vec2(worldNormal.z+.00001,-worldNormal.x));
  vec2 wall=vec2(dot(surveyPoint.xz,tangent),surveyPoint.y);
  vec3 centre=paneCentre.xyz;
  vec2 id=vec2(centre.x+1.817*centre.z,centre.y+.372*centre.z);
  if(paneCentre.w>5.75 || paneCentre.w<.0001)
    id+=vec2(floor(wall.x/1.43),floor((wall.y+.03)/3.55));
  float seed=grainHash(id);
  float tint=grainHash(id+43.53);
  float fade=1.-smoothstep(45.,185.,length(vViewPosition));
  float facing=clamp(dot(-incident,worldNormal),0.,1.);
  float fresnel=pow(1.-facing,4.);
  vec3 reflected=reflect(incident,worldNormal);
  reflected.y+=(seed-.5)*.011;
  reflected.xz+=tangent*.009*(tint-.5);
  // Blend the real, clipped campus reflection across coplanar panes.
  // A tiny bow in each glass sheet distorts reflected silhouettes.
  vec3 outside=skyAndBuildings(surveyPoint,reflected,.025+.056*seed);
  float weight=abs(dot(worldNormal,qsPlane.xyz));
  float offset=abs(dot(qsPlane,vec4(surveyPoint,1.)));
  if(weight>.989 && offset<1.48) {
    vec4 projected=qsProjection*vec4(surveyPoint,1.);
    vec2 uv=projected.xy/max(projected.w,.01);
    vec2 bend=sin((wall-vec2(dot(centre.xz,tangent),centre.y))*2.15);
    uv+=.0017*bend+.0046*(vec2(seed,tint)-.5);
    float border=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
    float coverage=smoothstep(.0,.055,border)*(1.-smoothstep(.25,1.48,offset));
    vec3 mirror=texture2D(qsMirror,uv).rgb;
    outside=mix(outside,mirror,.96*coverage);
  }
  vec2 back=wall+vec2(dot(tangent,incident.xz),incident.y)*(1.61/max(.22,facing));
  float transmittance=.24+.57*seed;
  // Vary curtain height per bay and project the recess behind the facade.
  float blinds=smoothstep(.65,.76,tint)*step(fract((wall.y+.05)/3.55),.43+.47*seed);
  float soft=1.-smoothstep(.004,.072,length(fwidth(back)));
  float slats=cos(back.y*71.)*soft;
  float folds=sin(back.x*17.+.7*sin(back.x*6.))*soft;
  float room=grain(floor(back*vec2(.52,.295)));
  vec3 interior=mix(vec3(.021,.035,.044),vec3(.155,.132,.111),tint*tint);
  interior*=.52+.53*room;
  interior+=blinds*mix(vec3(.154,.15,.143),vec3(.227,.198,.152),seed)
      *(.76+(.12*slats+.13*folds)*fade);
  vec3 tone=mix(qsTint,vec3(.97,.955,.925),.26*tint);
  tone*=mix(vec3(.83,1.02,.91),vec3(1.095,.995,1.075),seed);
  float reflectivity=mix(qsReflect*(.76+.46*tint),.91,fresnel);
  diffuseColor.a*=1.-transmittance*(1.-fresnel)*(.24-.18*blinds);
  // Keep glazing darker than the sky even where direct sun hits the facade.
  vec3 filtered=mix(diffuseColor.rgb*.21,interior*transmittance,.68);
  outgoingLight=mix(filtered,outside*tone,reflectivity)+.11*outgoingLight;
}
`;

const finish=`
if(qsDay>.01){
  vec3 pt=surveyPoint;
  vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
  vec2 uv=n.y>.69 ? pt.xz : vec2(n.x>n.z?pt.z:pt.x,pt.y);
  float range=length(vViewPosition);
  float detail=1.-smoothstep(25.,112.,range);
  float speck=grain(uv*38.)-.5;
  float wash=grain(uv*.62)-.5;

  #ifdef QS_LEAF
    float cluster=grain(uv*3.78+pt.y)+.57*grain(uv*16.9);
    outgoingLight*=vec3(.98,1.03,.95)*(.35+.73*cluster+.32*detail*speck);
    outgoingLight+=vec3(.026,.043,.006)*smoothstep(.84,1.23,cluster);
  #elif defined(QS_GRASS)
    float patches=grain(uv*.211)+.5*grain(uv*.45+24.1);
    float blades=grain(uv*vec2(27.4,13.7))+.41*speck;
    vec3 meadow=mix(vec3(.73,.89,.7),vec3(1.22,1.064,.886),smoothstep(.25,1.15,patches));
    outgoingLight*=meadow*(.885+.23*grain(uv*3.24)+.46*detail*(blades-.51));
  #elif defined(QS_ROCK)
    float stratum=grain(uv*vec2(2.3,9.2)+1.3*wash);
    float mineral=grain(uv*87.);
    outgoingLight*=(.66+.35*stratum+.37*wash+.21*speck+.31*mineral)
        *mix(vec3(.64,.72,.59),vec3(1.),smoothstep(.07,.48,pt.y));
  #elif defined(QS_HILL)
    ${hillsideGLSL}
  #elif defined(QS_PAVEMENT)
    // Grey binder, warm aggregate and finer stone flecks at pedestrian range.
    vec3 binder=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.23,.63,.14))),.53);
    float wear=grain(uv*.175)+.59*grain(uv*1.87);
    float aggregate=grain(uv*84.1)-.5;
    float closeUp=1.-smoothstep(.002,.049,length(fwidth(uv)));
    outgoingLight=binder*vec3(1.32,1.19,1.115)*(.91+.15*wear+.174*detail*speck+.402*closeUp*aggregate)
        +vec3(.004,.003,.002)*wear;
  #elif defined(QS_GROUND)
    outgoingLight*=(.97+.18*wash+.17*detail*speck);
  #else
    outgoingLight*=(.986+.07*wash+.093*detail*speck);
    ${specularFinish}
  #endif
  #if !defined(QS_LEAF) && !defined(QS_HILL)
    outgoingLight*=contactLight(pt,inverseTransformDirection(normal,viewMatrix),range);
  #endif
}
`;

// Only the north shopfront is illuminated in the night photograph. The
// clinic also uses care_merlot so this is a location-specific override.
const market=`
if(qsDay<.01 && surveyPoint.x>170.4 && surveyPoint.x<193. && surveyPoint.z>110.4 &&
    surveyPoint.z<115.5 && surveyPoint.z-.179*surveyPoint.x<81.03) {
  #ifdef QS_SIGN
    if(surveyPoint.y>3.17)outgoingLight+=vec3(2.41,.033,.016);
  #else
    float shelf=grain(floor(vec2(surveyPoint.x*5.,surveyPoint.y*2.7)));
    outgoingLight+=mix(vec3(.31,.47,.59),vec3(.73,.86,.86),shelf)*(.42+.58*smoothstep(.6,2.55,surveyPoint.y));
  #endif
}`;

const glazing = /glass|glazing|aerial_window|ls_pane|survey_blue|window_lit|zijin_night_/;

// Keep the whole face of a pane the same colour, including both triangles.
// Continuous curtain walls have their own extra subdivision in the shader.
export function identifyPanes(mesh){
  if(!glazing.test(mesh.material?.name))return;
  const geometry=mesh.geometry, pos=geometry.attributes.position;
  if(geometry.attributes.qsPanel)return;
  const links=new Int32Array(pos.count);
  const anchor=new THREE.BufferAttribute(new Float32Array(pos.count*4),4);
  for(let i=0;i<pos.count;i++)links[i]=i;
  function find(i) {
    while(links[i]!==i) { links[i]=links[links[i]];i=links[i]; }
    return i;
  }
  const same=new Map(), index=geometry.index;
  const p=new THREE.Vector3();
  for(let i=0;i<pos.count;i++){
    p.fromBufferAttribute(pos,i);
    const key=[p.x,p.y,p.z].map(x=>Math.round(x*1000)).join(',');
    if(same.has(key))links[i]=same.get(key);
    else same.set(key,i);
  }
  const at=i=>index?index.getX(i):i;
  for(let i=0;i<(index?.count??pos.count);i+=3){
    const a=find(at(i));
    links[find(at(i+1))]=a;
    links[find(at(i+2))]=a;
  }
  const boxes=new Map();
  for(let i=0;i<pos.count;i++){
    const j=find(i);
    if(!boxes.has(j))boxes.set(j,new THREE.Box3());
    boxes.get(j).expandByPoint(p.fromBufferAttribute(pos,i));
  }
  const size=new THREE.Vector3();
  for(let i=0;i<pos.count;i++){
    const box=boxes.get(find(i));
    box.getCenter(p);
    box.getSize(size);
    anchor.setXYZW(i,p.x,p.y,p.z,Math.max(size.x,size.y,size.z));
  }
  geometry.setAttribute('qsPanel',anchor);
}

export function surveyMaterials(renderer,trees,sun) {
  const mirror=facadeReflection(renderer);
  const qsMineral={value:stoneTexture(renderer)};
  const qsOcclusion={value:createOcclusion(renderer)};
  const qsSun={value:sun.position.clone().normalize()};
  const day={value:1};
  const atlas={value:heightAtlas(trees)};
  const done=new WeakSet();
  const af=Math.min(12,renderer.capabilities.getMaxAnisotropy());
  function register(batch) {
    for(const mat of batch) {
      if(!mat.isMeshStandardMaterial||done.has(mat))continue;
      done.add(mat);
      for(const map of [mat.map,mat.normalMap]) if(map)map.anisotropy=af;
      const name=mat.name;
      const glass=glazing.test(name);
      const leaf=/^leaf|_leaf|canopy_leaf|grove_foliage/.test(name)&&!glass;
      const lawn=/^qs_turf|grass|_lawn|^green_[abc]/.test(name);
      const rock=/rock|qs_stone/.test(name);
      const hills=/^hills|^forest|^lawn_far/.test(name);
      const ground=/^qs_(asphalt|slab|turf|curb)|pavers?|grass_bank|^grass$|sidewalk/.test(name);
      const surface=constructionType(name);
      const shop=name==='care_merlot'||name==='care_glass';
      if(!shop&&!glass&&!leaf&&!ground&&!lawn&&!rock&&!surface&&!hills&&!/stone|granite|ashlar|porch|base|wall|trim|roof|survey_brick|qs_band/.test(name))continue;
      const cool=/survey_blue|pond_glass|entry_glass|lab_glass/.test(name);
      const tint=name==='wutong_shade_glass'?0xa5afbb:cool ? 0xcce3ee : /green|dorm|ls_pane/.test(name)?0xb5d7ce:0xcadceb;
      if(glass){
        mat.roughness=cool ? .129 : .213;
        mat.metalness=.18;
        mat.transparent=true;
        if(/canopy_glass/.test(name)){mat.transparent=true;mat.opacity=.68;mat.depthWrite=false;}
      }
      const prior=mat.onBeforeCompile;
      const token=mat.customProgramCacheKey();
      const kind=shop&&!glass?'SIGN':glass?'PANE':leaf?'LEAF':lawn?'GRASS':rock?'ROCK':hills?'HILL':name.startsWith('qs_asphalt')?'PAVEMENT':surface||(ground?'GROUND':'WALL');
      mat.customProgramCacheKey=()=>token+'-survey-'+kind+(shop?'-market':'');
      mat.onBeforeCompile=(shader,gl)=>{
        prior.call(mat,shader,gl);
        Object.assign(shader.uniforms,mirror.uniforms,{qsMap:atlas,qsDay:day,qsOcclusion,qsSun,qsMineral,
          qsReflect:{value:name==='lab_glass_mx5'?.199:name==='minxue_middle_glass'?.264:name==='wutong_shade_glass'?.183:cool ? .56 : /hy_glass|shade/.test(name) ? .315 : .405},
          qsTint:{value:new THREE.Color(tint)}});
        shader.vertexShader='varying vec3 surveyPoint;\n'+shader.vertexShader.replace('#include <project_vertex>',`
          #include <project_vertex>
          vec4 sourcePoint=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            sourcePoint=instanceMatrix*sourcePoint;
          #endif
          surveyPoint=(modelMatrix*sourcePoint).xyz;`);
        if(glass){
          shader.vertexShader='attribute vec4 qsPanel; varying vec4 paneCentre;\n'+shader.vertexShader
            .replace('#include <project_vertex>',`
              #include <project_vertex>
              vec4 centre=vec4(qsPanel.xyz,1.);
              #ifdef USE_INSTANCING
                centre=instanceMatrix*centre;
              #endif
              paneCentre=vec4((modelMatrix*centre).xyz,qsPanel.w);
            `);
        }
        if(surface)shader.fragmentShader=relief+shader.fragmentShader.replace(
          '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n'+normalFinish);
        shader.fragmentShader='#define QS_'+kind+'\n'+helpers+(glass?clouds+reflectGlass:'')+'\n'+
          shader.fragmentShader.replace('#include <opaque_fragment>',(glass?pane:finish)+(shop?market:'')+'\n#include <opaque_fragment>');
      };
      mat.needsUpdate=true;
    }
  }
  return {register,update:mirror.update,night(enabled){day.value=enabled?0:1;}};
}
