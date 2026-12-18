import * as THREE from 'three';
import {lane} from './survey-minxue-lane.mjs';

// The water immediately south of the portico drive is separate from the
// much larger channel south of RD31. Distances are estimated from the
// width of the drive in the upper-storey view and the walking sequence.
export function minxuePond(kit,turf,surfaces){
  const {at}=kit.frame(...lane);
  const shore=new THREE.CatmullRomCurve3([
    [-15.2,9.15],[-13.85,9.63],[-13.2,10.91],[-13.61,13.1],
    [-14.68,15.83],[-15.46,18.74],[-16.15,21.34],[-17.38,24.54],
    [-18.87,26.92],[-20.12,27.45],[-21.26,26.5],[-21.51,24.05],
    [-20.37,20.88],[-19.43,17.51],[-19.35,15.62],[-18.48,12.32],[-17.26,10.14]
  ].map(([u,v])=>new THREE.Vector3(u,0,v)),true);
  const bank=kit.material('grass_bank',{map:turf,vertexColors:true,roughness:.98});
  const water=kit.material('mx_pond_water',{color:0x73938a,roughness:.34});
  const rush=kit.material('mx_pond_sedges',{vertexColors:true,side:THREE.DoubleSide,roughness:.85});
  let seed=2287;
  const rand=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const n=128,points=[],verts=[],colors=[],uv=[],indices=[],blades=[],tints=[];
  const rings=[[0,.013,0x463a2a],[.065,.103,0x655335],[.14,.168,0x918058],
    [.24,.211,0x7c9853],[.55,.225,0x99a562],[1.25,.156,0x99ac66],[2.32,-.009,0x9eb374]];
  for(let i=0;i<n;i++){
    const p=shore.getPointAt(i/n),d=shore.getTangentAt(i/n);
    const off=(r,y)=>at(p.x+d.z*r,p.z-d.x*r,y);
    points.push(off(0,.026));
    const bump=rand()*.043+.029*Math.cos(i*.14);
    for(const [j,[r,h,t]] of rings.entries()){
      const q=off(r+(j>0&&j<4 ? .044*(rand()-.5):0),h+(j>0&&j<6?bump:0));
      verts.push(...q);uv.push(q.x/37,q.z/37);
      colors.push(...new THREE.Color(t).multiplyScalar(j<4 ? .75+rand()*.4:1).toArray());
      if(!j)continue;
      const k=i*rings.length+j,l=((i+1)%n)*rings.length+j;
      indices.push(k-1,l-1,k,k,l-1,l);
    }
    // Loose patches of broad leaves, leaving the section by the sign open.
    if((p.x<-18.3 || p.z>17.7) && rand()>.23){
      const high=p.x>-16.6&&p.z>18;
      for(let j=0;j<(high?21:12);j++){
        const a=rand()*6.283,w=.017+rand()*.036,h=(.18+rand()*.31)*(high?1.49:.75);
        const base=off(.08+rand()*.19,.115);
        base.x+=.38*(rand()-.5);base.z+=.38*(rand()-.5);
        const dx=Math.cos(a),dz=Math.sin(a),tip=base.clone().add(new THREE.Vector3(dx*h*.62,h,dz*h*.62));
        const mid=base.clone().lerp(tip,.53);mid.y+=h*.21;
        const edge=new THREE.Vector3(-dz*w,0,dx*w);
        const l=mid.clone().add(edge),r=mid.clone().sub(edge);
        blades.push(...base,...l,...r,...l,...tip,...r);
        const tint=new THREE.Color([0x657d37,0x879746,0x4b713a,0x829b43,0xb0a35e][Math.floor(rand()*5)]);
        for(const m of [.38,.86,1,.86,1.46,1])tints.push(...tint.clone().multiplyScalar(m).toArray());
      }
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
  const loc=at(-12.85,10.33,0);
  const sign=kit.frame(loc.x,loc.z,lane[2]-2.15);
  sign.face(plaque,0,0,.48,.82,.62);
  sign.box(0x35211d,0,-.02,.456,.745,.03,.414);
  for(const u of [-.254,.254])sign.tube(0x3b2920,[u,0,.02],[u,0,.32],.024);

  // The round inspection cover sits flush with the turf on the near side.
  const disk=new THREE.CylinderGeometry(1,1,1,48);
  const iron=kit.material('mx_iron',{roughness:.68,metalness:.28});
  const cover=at(-12.2,12.46,0);
  const lid=kit.frame(cover.x,cover.z,.17);
  for(const [r,y,col] of [[.411,.121,0x52514b],[.37,.168,0x333432],[.348,.178,0x6a6760]])
    lid.shape(disk,col,0,0,y,r,r,r>.4 ? .129 : .042,iron,0,0,-.072);
  for(let i=-5;i<=5;i++){
    const w=2*Math.sqrt(.32**2-(i*.057)**2);
    lid.box(0x484743,0,i*.057,.2,w,.01,.005,iron,0,0,-.072);
  }
}
