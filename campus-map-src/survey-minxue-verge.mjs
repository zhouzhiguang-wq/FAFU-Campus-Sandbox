import * as THREE from 'three';
import {minxuePalms} from './survey-minxue-palm.mjs';

// Road frame, metres. Each tuple is (u, v, height, optional brace feet).
// The two upstairs photos look in opposite directions across the island.
// In the walking sequence the grate-to-grate run contains three palms,
// spaced about 2:1. The low mound at 12 s has no trunk.
const northern=[
  [-6.66,-60.07,10.18],[-6.58,-54.13,9.84],[-6.64,-47.87,10.62],[-6.61,-41.86,10.45]
];
const island=[
  [-6.68,-26.54,10.9],[-6.55,-20.11,10.18],[-6.67,-13.59,10.62],[-6.6,-7.44,11.3]
];
const southern=[
  [-6.06,6.61,10.5,[[1.23,-2.08],[-1.18,-2.03],[1.21,2.09],[-1.24,1.99]]],
  [-5.81,20.53,11.73,[[1.16,-1.98],[-1.19,-2.06],[1.27,2.18],[-1.23,2.01]]],
  [-5.68,27.47,11.21,[[1.24,-2.18],[-1.16,-2.04],[1.16,2.01],[-1.21,2.12]]]
];

export function minxueVerge(kit,road,turf){
  minxuePalms(kit,road,[...northern,...island,...southern]);
  const grass=kit.material('grass_bank',{map:turf,vertexColors:true,roughness:1});
  const dry=new THREE.Color(0xb5a366),green=new THREE.Color(0x98ae66);
  const rim=new THREE.Color(0x9eb374),bare=new THREE.Color(0x72573c),tint=new THREE.Color();
  const {sin,cos,exp,min,max}=Math;
  for(const [start,end,group] of [[-61.48,-39.62,northern],[-30.41,-4.08,island],[4.64,30.85,southern]]){
    const pos=[],uv=[],index=[],colors=[];
    const rows=Math.ceil((end-start)/.204),cols=group===island?69:36;
    for(let i=0;i<=rows;i++){
      const t=i/rows;
      for(let j=0;j<=cols;j++){
        const u=(group===northern?-3.99:-4.02)-j*.213;
        // Run the turf to the actual inner arc of the kerb, including
        // the foot of the forward brace on the first palm.
        const arc=Math.sqrt(max(0,1.95**2-max(0,u+5.97)**2));
        const turn=group===southern;
        const from=turn?start-arc+max(0,-6.06-u)*.46:start;
        const to=turn?end+arc:group===island?end+arc*.965:end;
        const v=from+(to-from)*t;
        const across=min(1,j*.32),fade=THREE.MathUtils.smoothstep(cols-j,0,14);
        const edge=THREE.MathUtils.smoothstep(min(i,rows-i),0,8);
        const blend=turn?max(edge,1-THREE.MathUtils.smoothstep(j,8,30)):edge;
        const noise=sin(2.3*v+u)*cos(u*4.1-v)+.54*sin(u*14+v*9);
        let height=.19+.026*sin(.72*v+u)+.012*noise,soil=0;
        for(const [x,z] of group){
          const d=(u-x)**2+.81*(v-z)**2;
          height+=.265*exp(-d*.81);
          soil+=max(0,min(1,1.27-d*.99+.21*noise));
        }
        // At 4 s a shallow hollow runs behind the standing stone.
        // Leave the centre brown and the grass at its sides slightly raised.
        let hollow=0;
        if(group===island){
          const cross=u+14.12+.36*sin(v*.43);
          const run=THREE.MathUtils.smoothstep(v,-24,-20)*(1-THREE.MathUtils.smoothstep(v,-6,-4.25));
          hollow=run*exp(-.45*cross*cross);
          height+=run*.096*exp(-.12*cross*cross)-.253*hollow;
        }
        if(group===southern){
          const d=(u+6.01)**2+(v-13.68)**2;
          height+=.22*exp(-.88*d)-.062*exp(-13*d);
          soil+=max(0,min(.94,1.04-4.6*d+.24*noise));
        }
        const h=THREE.MathUtils.lerp(.207,height,across)*blend*fade;
        const p=road.at(u,v,h-.006*(1-blend*fade));
        pos.push(...p);uv.push(p.x/37,p.z/37);
        const straw=.44+.18*noise+.19*cos(v*1.19-u*.72);
        tint.copy(green).lerp(dry,straw).lerp(bare,min(1,soil+.82*hollow));
        tint.lerp(rim,1-blend*fade);
        colors.push(tint.r,tint.g,tint.b);
        if(i&&j){
          const k=i*(cols+1)+j;
          index.push(k-cols-2,k-cols-1,k-1,k-1,k-cols-1,k);
        }
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geo.setIndex(index);geo.computeVertexNormals();
    const normals=geo.attributes.normal;
    for(let i=0;i<normals.count;i++){
      const k=THREE.MathUtils.smoothstep(pos[i*3+1],0,.118);
      normals.setXYZ(i,normals.getX(i)*k,1+(normals.getY(i)-1)*k,normals.getZ(i)*k);
    }
    const lawn=new THREE.Mesh(geo,grass);lawn.receiveShadow=true;kit.root.add(lawn);
  }
}
