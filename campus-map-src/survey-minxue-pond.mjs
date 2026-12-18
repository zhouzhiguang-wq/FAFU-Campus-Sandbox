import * as THREE from 'three';
import {lane} from './survey-minxue-lane.mjs';

// The water immediately south of the portico drive is separate from the
// much larger channel south of RD31. Distances are estimated from the
// width of the drive in the upper-storey view and the walking sequence.
export function minxuePond(kit,turf,surfaces){
  const {at}=kit.frame(...lane);
  const shore=new THREE.CatmullRomCurve3([
    [-15.30,10.0],[-13.73,10.31],[-13.02,11.28],[-13.20,13.43],
    [-14.81,16.04],[-16.74,19.36],[-17.38,22.42],[-17.81,25.41],
    [-19.41,27.94],[-20.72,28.55],[-21.86,27.33],[-21.97,24.57],
    [-21.13,21.37],[-19.43,18.01],[-18.51,15.36],[-17.39,12.04],[-16.61,10.63]
  ].map(([u,v])=>new THREE.Vector3(u,0,v)),true);
  const bank=kit.material('grass_bank',{map:turf,vertexColors:true,roughness:.98});
  const water=kit.material('mx_pond_water',{color:0x708880,roughness:.31});
  const rush=kit.material('mx_pond_sedges',{vertexColors:true,side:THREE.DoubleSide,roughness:.85});
  let seed=2287;
  const rand=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const n=192,points=[],verts=[],colors=[],uv=[],indices=[],blades=[],tints=[];
  const rings=[[0,.009,0x4a3e2e],[.08,.082,0x6a5237],[.15,.133,0x938057],
    [.28,.166,0x95a156],[.54,.196,0x9da95f],[.94,.174,0xa5ab64],[1.4,.118,0xa7ae6a],[2.02,-.014,0x9eb374]];
  // Clustered rosettes in the waist and the south lobe. Give the
  // blades a folded midrib and let the outer tips dip towards the water.
  function clump(root,count,size,broad){
    const palette=broad?[0x4d7633,0x7d9239,0x4b812f,0x729942,0x93a63c]:
      [0x78813d,0x9f8a54,0x8d8744,0xb79f68,0x586e36];
    for(let j=0;j<count;j++){
      const a=j*2.4+rand()*.6,dx=Math.cos(a),dz=Math.sin(a);
      const h=size*(.52+.55*rand()),w=(broad?.134:.052)*h;
      const spread=.21+j/count,reach=h*spread;
      const tint=new THREE.Color(palette[Math.floor(rand()*palette.length)]);
      const point=(r,y,s)=>[root.x+dx*reach*r-dz*w*s,root.y+y*h,root.z+dz*reach*r+dx*w*s];
      const base=point(.07,0,0),ridge=point(.43,.69,0);
      const tip=point(1,1.06-.61*spread*spread,0);
      for(const side of [-1,1]){
        const edge=point(.46,.63,side);
        blades.push(...base,...edge,...ridge,...ridge,...edge,...tip);
        for(const k of [.38,.77,1.14,1.14,.77,1.24]){
          const gain=side===1?k:k*.82;
          tints.push(tint.r*gain,tint.g*gain,tint.b*gain);
        }
      }
    }
  }
  for(let i=0;i<n;i++){
    const p=shore.getPointAt(i/n),d=shore.getTangentAt(i/n);
    const ripple=.037*Math.sin(14*Math.PI*i/n)+.026*Math.cos(38*Math.PI*i/n)+.023*(rand()-.5);
    const off=(r,y)=>at(p.x+d.z*(r+ripple),p.z-d.x*(r+ripple),y);
    points.push(off(0,.026));
    const bump=(rand()-.5)*.031+.016*Math.cos(i*Math.PI/8);
    for(const [j,[r,h,t]] of rings.entries()){
      const dist=r+ripple+(j>0&&j<4?.034*(rand()-.5):0);
      const u=p.x+d.z*dist,v=p.z-d.x*dist;
      let y=h+(j>0&&j<7?bump:0);
      // A level seat keeps the iron lid flush across the slight bank slope.
      const lid=Math.hypot(u+12.2,v-12.46);
      y=THREE.MathUtils.lerp(y,.176,1-THREE.MathUtils.smoothstep(lid,.46,.77));
      const q=at(u,v,y);
      verts.push(...q);uv.push(q.x/37,q.z/37);
      colors.push(...new THREE.Color(t).multiplyScalar(j<4?.74+rand()*.52:1).toArray());
      if(!j)continue;
      const k=i*rings.length+j,l=((i+1)%n)*rings.length+j;
      indices.push(k-1,l-1,k,k,l-1,l);
    }
    const east=d.z>0;
    if(east && p.z>16.92 && p.z<20.05){
      clump(off(.09+rand()*.12,.071),17,.49+rand()*.34,true);
      if(rand()<.68)clump(off(.32+rand()*.12,.124),11,.33+rand()*.32,true);
    }else if((east&&p.z>25.3) || p.z>27.92){
      if(rand()<.84)clump(off(.12+rand()*.11,.095),14,.38+rand()*.28,true);
    }else if(!east&&p.z>12.2&&p.z<24.65){
      if(rand()<.82)clump(off(.09+rand()*.13,.073),12,.17+rand()*.22,false);
    }
  }
  function surface(name,pos,idx,mat,col,tex){
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    if(idx)g.setIndex(idx);
    if(tex)g.setAttribute('uv',new THREE.Float32BufferAttribute(tex,2));
    if(col)g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
    g.computeVertexNormals();
    const mesh=new THREE.Mesh(g,mat);mesh.name=name;mesh.receiveShadow=true;
    mesh.castShadow=mat===rush;kit.root.add(mesh);return mesh;
  }
  const outline=points.map(p=>new THREE.Vector2(p.x,p.z));
  const triangles=THREE.ShapeUtils.triangulateShape(outline,[]).flat().reverse();
  const pool=surface('敏学园④ · 门外小池',points.flatMap(p=>p.toArray()),triangles,water);
  pool.userData.reflectBank=true;
  surfaces.push(pool);
  surface('草坡与浅水线',verts,indices,bank,colors,uv);
  surface('池边叶丛',blades,null,rush,tints);
  // Brown arched warning plaque, read from the close-up at 1.65 s.
  const plaque=kit.texture('敏学园 · 水深危险',768,580,g=>{
    function border(p,fill,line){
      g.beginPath();g.moveTo(28+p,116+p);
      g.lineTo(141+p,116+p);g.bezierCurveTo(225,4+p,537,4+p,627-p,116+p);
      g.lineTo(740-p,116+p);g.lineTo(740-p,520-p);g.lineTo(28+p,520-p);g.closePath();
      g.fillStyle=fill;g.fill();g.lineWidth=5;g.strokeStyle=line;g.stroke();
    }
    border(0,'#321e1a','#231c19');border(14,'#422523','#e0ccaa');
    g.font='bold 53px "Microsoft YaHei",sans-serif';g.fillStyle='#dcb578';
    g.fillText('温馨提示',384,112);
    g.font='bold 96px "Microsoft YaHei",sans-serif';g.fillStyle='#f4ebdf';
    g.fillText('水深危险',455,251);g.fillText('请勿靠近',455,386);
    g.beginPath();g.arc(148,308,70,0,Math.PI*2);g.fill();
    g.fillStyle=g.strokeStyle='#251e19';g.beginPath();g.arc(176,298,12,0,Math.PI*2);g.fill();
    g.lineWidth=10;g.beginPath();g.moveTo(107,324);g.lineTo(154,295);g.lineTo(137,276);g.lineTo(116,289);g.stroke();
    for(let h of [327,345]){
      g.beginPath();for(let i=0;i<=94;i++)g.lineTo(101+i,h+4*Math.cos(i*.2));g.stroke();
    }
    g.strokeStyle='#ba4736';g.lineWidth=9;g.beginPath();g.arc(148,308,70,0,Math.PI*2);
    g.moveTo(97,257);g.lineTo(199,359);g.stroke();
  },{alphaTest:.4,roughness:.53});
  const loc=at(-12.72,11.10,0);
  const sign=kit.frame(loc.x,loc.z,lane[2]-2.31);
  sign.face(plaque,0,0,.48,.82,.62);
  sign.box(0x35211d,0,-.02,.456,.745,.03,.414);
  for(const u of [-.254,.254])sign.tube(0x3b2920,[u,0,.02],[u,0,.32],.024);

  // The round inspection cover sits flush with the turf on the near side.
  const disk=new THREE.CylinderGeometry(1,1,1,48);
  const iron=kit.material('mx_iron',{roughness:.68,metalness:.28});
  const cover=at(-12.2,12.46,0);
  const lid=kit.frame(cover.x,cover.z,.17);
  for(const [r,y,col] of [[.411,.126,0x52514b],[.37,.174,0x333432],[.348,.178,0x6a6760]])
    lid.shape(disk,col,0,0,y,r,r,r>.4 ? .129 : .042,iron);
  for(let i=-5;i<=5;i++){
    const w=2*Math.sqrt(.32**2-(i*.057)**2);
    lid.box(0x484743,0,i*.057,.2,w,.01,.005,iron);
  }
}
