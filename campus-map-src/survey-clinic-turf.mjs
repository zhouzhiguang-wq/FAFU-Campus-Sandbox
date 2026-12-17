import * as THREE from 'three';

// Bounds measured on the two original care_grass tops in the clinic frame.
// Leave the existing paving, vertical soil edges and the asphalt undisturbed.
const beds=[
  [-17.081,-10.312,8.593,14.100,.2025],
  [1.0991,11.2878,12.1671,14.0923,.2245]
];

function texture(data,width,height){
  const map=new THREE.DataTexture(data,width,height);
  map.colorSpace=THREE.SRGBColorSpace;
  map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}

// Dark earth at the root, broken grass farther out, soft contact under
// the canopy. The larger trunk occupies the original hole in the west bed.
function undergrowth(roots,x,z){
  let cover=0;
  for(const [u,v,w,d] of roots){
    const a=(x-u)/w,b=(z-v)/d;
    const r=a*a+b*b;
    cover=Math.max(cover,Math.max(0,1-.54*r)**2+.72*Math.max(0,1-5*r)**2);
  }
  return cover;
}

export function addClinicTurf(group,materials,bushes){
  let seed=20261217;
  function rand(){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }
  function patch(mat,x,z,h,width,depth){
    materials.add(mat);
    const tile=new THREE.Mesh(new THREE.PlaneGeometry(width,depth),mat);
    tile.rotation.x=-Math.PI/2;
    tile.position.set(x,h,z);
    tile.receiveShadow=true;
    group.add(tile);
  }
  const points=[],colours=[],normals=[],colour=new THREE.Color();
  const palette=[0x7f9346,0x839440,0x6c8034,0x9fa758,0x809439,0x70862e];
  const roots=[...bushes,[-13.585,11.19,1.05,1.02]];
  for(const [left,right,back,front,ground] of beds){
    const local=roots.filter(([x,z])=>x>left&&x<right&&z>back&&z<front);
    const width=right-left,depth=front-back,top=ground+.003;
    const w=Math.ceil(width*104),h=Math.ceil(depth*104);
    const rgba=new Uint8ClampedArray(w*h*4);
    // A single, non-repeating swatch per bed. DataTexture starts at the
    // lower UV edge, i.e. the kerb side of this rotated plane.
    for(let j=0,k=0;j<h;j++){
      const z=front-depth*(j+.5)/h;
      for(let i=0;i<w;i++){
        const x=left+width*(i+.5)/w;
        const shade=undergrowth(local,x,z);
        const edge=Math.min(x-left,right-x,z-back,front-z);
        const rough=(rand()-.5)*24+(rand()-.5)*18;
        const wear=Math.min(1,Math.max(0,1-13*edge)+shade*.68+rough*.006);
        const falloff=1-.29*shade;
        const fleck=rough+4*Math.sin(x*5.75+1.8*Math.sin(3*z))+3.5*Math.sin(8*z-2*x);
        rgba[k++]=(110+fleck-8*wear)*falloff;
        rgba[k++]=(128+fleck-51*wear)*falloff;
        rgba[k++]=(56+.68*fleck-8*wear)*falloff;
        rgba[k++]=255;
      }
    }
    patch(new THREE.MeshStandardMaterial({
      name:'grass_bank',map:texture(new Uint8Array(rgba.buffer),w,h),
      roughness:.98,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
    }),(left+right)/2,(front+back)/2,top,width,depth);

    // One triangle per tapered blade. Keep tufts off the wall returns,
    // the five cone bases along the east kerb, and the central trunk.
    const count=Math.floor(width*depth*66);
    for(let i=0;i<count;i++){
      const x=left+rand()*width,z=back+rand()*depth;
      if(z<9.11&&x> -15.22)continue;
      if(z>14&&x>1 && Math.abs((x-.6634)/2.067-Math.round((x-.6634)/2.067))<.114)continue;
      const shade=undergrowth(local,x,z);
      if(shade>1.13||rand()<.63*shade)continue;
      const size=.043+.059*rand();
      for(let j=0;j<5;j++){
        const a=rand()*Math.PI*2,c=Math.cos(a),s=Math.sin(a);
        const u=x+.052*(rand()-.5),v=z+.052*(rand()-.5);
        const margin=Math.min(u-left,right-u,v-back,front-v);
        if(margin<.011)continue;
        const half=.004+.005*rand(),lean=Math.min(margin,.014+.046*rand());
        const y=top+size*(.56+.6*rand())*Math.min(1,.4+4*margin);
        points.push(u+s*half,top-.004,v-c*half,u-s*half,top-.004,v+c*half,
          u+lean*c,y,v+lean*s);
        colour.setHex(palette[Math.floor(rand()*palette.length)]).multiplyScalar(1-.38*shade);
        const {r,g,b}=colour;
        colours.push(.52*r,.5*g,.47*b,.55*r,.52*g,.48*b,1.19*r,1.14*g,1.12*b);
        for(let n=0;n<3;n++)normals.push(-c*.6,.8,-s*.6);
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));
  geo.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  const mat=new THREE.MeshStandardMaterial({name:'grass_bank',vertexColors:true,
    side:THREE.DoubleSide,roughness:.98});
  materials.add(mat);
  const tufts=new THREE.Mesh(geo,mat);
  tufts.receiveShadow=true;
  group.add(tufts);

  // The two eastern shrubs stand over hard paving. Keep its joints visible
  // through the penumbra, right up to the small dark patch around each stem.
  const n=128,texels=new Uint8Array(n*n*4);
  for(let i=0;i<n*n;i++){
    const u=((i%n)+.5)*2/n-1,v=(Math.floor(i/n)+.5)*2/n-1;
    const r=u*u+v*v;
    const shadow=.45*Math.max(0,1-r)**2;
    const soil=Math.min(1,Math.max(0,1.9+rand()*.55-r*113));
    texels.set([46+soil*20,36+soil*16,26+soil*11,255*Math.max(soil,shadow)],4*i);
  }
  const contact=new THREE.MeshBasicMaterial({name:'clinic_paver_shade',
    map:texture(texels,n,n),transparent:true,depthWrite:false,
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  for(const [x,z,rx,rz] of bushes)if(x>11.288){
    patch(contact,x,z,.1565,2*Math.min(rx*1.18,16.21-x),rz*2.36);
  }
}
