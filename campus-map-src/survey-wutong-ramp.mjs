import * as THREE from 'three';

const X=-284.072,Z=73.337,A=.18319,C=Math.cos(A),S=Math.sin(A);
const done=new WeakSet();
const low=-17.4,high=-10.6,lip=48,portal=26;
const mid=(low+high)/2;
const west=-8.15,east=-1.81,axis=(east+west)/2;
const end=69.890,apronEnd=64.75;
function local(p){
  const x=p.x-X,z=p.z-Z;
  return [C*x+S*z,C*z-S*x,p.y];
}

// The lawn consists of very long triangles crossing the whole site. Clip
// precisely at the two retaining walls instead of dropping whole triangles.
function excavate(g,vertices){
  const attrs=Object.entries(g.attributes);
  const extra=attrs.map(()=>[]);
  const faces=[];
  const index=g.index?.array,count=index?.length??vertices.length;
  const original=vertices.length;
  const planes=[[0,low-.103,1],[0,high+.103,-1],[1,portal-.15,1],[1,lip,-1]];
  function cut(i,j,t){
    for(let k=0;k<attrs.length;k++){
      const attr=attrs[k][1],list=extra[k],n=attr.itemSize;
      for(let h=0;h<n;h++){
        const value=idx=>idx<original?attr.getComponent(idx,h):list[(idx-original)*n+h];
        list.push(value(i)*(1-t)+value(j)*t);
      }
    }
    return vertices.push(vertices[i].map((v,h)=>v*(1-t)+vertices[j][h]*t))-1;
  }
  for(let i=0;i<count;i+=3){
    let poly=index?[index[i],index[i+1],index[i+2]]:[i,i+1,i+2];
    if(planes.some(([a,b,d])=>poly.every(id=>(vertices[id][a]-b)*d<=0))){
      faces.push(...poly);continue;
    }
    for(const [a,b,d] of planes){
      const kept=[],inside=[];
      for(let k=0;k<poly.length;k++){
        const m=poly[k],n=poly[(k+1)%poly.length];
        const u=(vertices[m][a]-b)*d,v=(vertices[n][a]-b)*d;
        if(u<=0)kept.push(m);
        if(u>=0)inside.push(m);
        if(u*v<0){
          const id=cut(m,n,u/(u-v));
          kept.push(id);inside.push(id);
        }
      }
      for(let k=2;k<kept.length;k++)faces.push(kept[0],kept[k-1],kept[k]);
      poly=inside;
    }
  }
  if(extra[0].length)attrs.forEach(([key,attr],k)=>{
    const n=attr.itemSize,buffer=new Float32Array(n*vertices.length);
    for(let i=0;i<original;i++)for(let j=0;j<n;j++)buffer[i*n+j]=attr.getComponent(i,j);
    buffer.set(extra[k],original*n);
    g.setAttribute(key,new THREE.BufferAttribute(buffer,n));
  });
  g.setIndex(faces);
}

export function cutWutongRamp(root){
  root.updateWorldMatrix(true,true);
  const p=new THREE.Vector3();
  root.traverse(node=>{
    const mat=node.material?.name,g=node.geometry;
    if(!node.isMesh||node.isInstancedMesh||done.has(g)||
       !['qs_slab','qs_curb','grass_bank'].includes(mat))return;
    done.add(g);
    if(!g.boundingBox)g.computeBoundingBox();
    const b=g.boundingBox.clone().applyMatrix4(node.matrixWorld);
    if(b.min.x>-166||b.max.x<-324||b.min.z>157||b.max.z<60)return;
    const pos=g.attributes.position;
    const vertices=Array.from({length:pos.count},(_,i)=>local(p.fromBufferAttribute(pos,i).applyMatrix4(node.matrixWorld)));
    if(mat==='grass_bank'){
      if(Math.abs(b.min.y)<.005&&Math.abs(b.max.y)<.005)excavate(g,vertices);
      return;
    }
    // Remove the old elevated walk up to the fork at WPC. The restaurant's
    // own landings use the same material but have different elevations.
    const ix=g.index?.array,count=ix?.length??pos.count,keep=[];
    const hit=mat==='qs_slab'?
      ([u,v,y])=>u>-12&&u<71.65&&v>-8.75&&v<64&&(Math.abs(y-.274)<.003||Math.abs(y+.02)<.003):
      ([u,v])=>u>-8.9&&u<-2.1&&v>-8.25&&v<-6.9;
    for(let i=0;i<count;i+=3){
      const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,c=ix?ix[i+2]:i+2;
      if(mat==='qs_curb'){
        const [u,v]=vertices[a],[x,y]=vertices[b],[z,w]=vertices[c];
        const mid=(u+x+z)/3,t=(v+y+w)/3;
        if(mid>101.96&&mid<108.63&&t>5.32&&t<10.53)continue;
      }
      if(mat==='qs_slab'?hit(vertices[a])||hit(vertices[b])||hit(vertices[c]):
        hit(vertices[a])&&hit(vertices[b])&&hit(vertices[c]))continue;
      keep.push(a,b,c);
    }
    if(count!==keep.length)g.setIndex(keep);
  });
}

// Looking north in 104531 and north-east into the slope in 104552.
// The covered continuation beyond the dark threshold is not visible.
export function addWutongRamp(kit,f,heads,palette){
  const {box,face,tube,shape}=f,{metal,solid}=kit;
  const gold=0xf3c13f,white=0xe5e4dd,black=0x26262c,steel=0xafaead;
  const tile=0xded9cf,base=.126,roof=1.418;
  const start=-8.42;
  let seed=552;
  const rnd=()=>(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
  // Asphalt aggregate and narrow continuous edge lines at ground scale.
  const asphalt=kit.texture('qs_asphalt_lane',512,512,ctx=>{
    const map=ctx.createImageData(512,512),d=map.data;
    for(let i=0;i<d.length;i+=4){
      const y=68+(rnd()+rnd()-1)*22+(rnd()<.036?22:0);
      d[i]=y;d[i+1]=y;d[i+2]=y+6;d[i+3]=255;
    }
    ctx.putImageData(map,0,0);
  });
  asphalt.map.wrapS=asphalt.map.wrapT=THREE.RepeatWrapping;
  asphalt.map.anisotropy=4;
  const returnEdge=v=>low-.26-3.17*Math.min(1,Math.max(0,(v-lip)/7.7))**1.36;
  function road(l,r,n,s,apron=false){
    const geo=new THREE.PlaneGeometry(1,1,1,apron?32:1);
    const uv=geo.attributes.uv,p=geo.attributes.position;
    for(let i=0;i<uv.count;i++){
      const v=s-(s-n)*uv.getY(i);
      const u=uv.getX(i)===1?r:apron?returnEdge(v):l;
      p.setX(i,(u-(l+r)/2)/(r-l));
      uv.setXY(i,u/4.66,-v/4.66);
    }
    shape(geo,0xffffff,(l+r)/2,(n+s)/2,base,r-l,1,s-n,asphalt,0,-Math.PI/2);
    const side=apron?returnEdge(lip):l;
    box(0x4b4846,(side+r)/2,(n+s)/2,.039,r-side,s-n,.157);
  }
  function run(col,u,v1,v2,w,height=.008,top=.137){
    box(col,u,(v1+v2)/2,top-height*.5,w,v2-v1,height);
  }
  road(west,east,start,end);
  road(low-.26,west,lip,apronEnd,true);
  run(0xcac3b8,-.905,-7.28,57.19,1.81,.292,.276);
  for(let i=0;i<64;i++)box(0x978f85,-.904,-6.95+i,.278,1.801,.014,.005);
  run(gold,east+.061,-7.34,end,.171,.162,.272);
  run(white,east-.169,-6.71,end,.105);
  run(gold,west-.074,-7.2,54.98,.18,.167,.272);
  run(white,west+.175,-6.78,55,.108);
  run(gold,west-.074,apronEnd,end,.18,.167,.272);
  run(white,west+.175,apronEnd+.25,end,.108);
  const labels=[5.55,22.34,47.12,63.49];
  for(let v=1.5;v<end-1.3;v+=3.88){
    if(labels.some(x=>Math.abs(v-x)<2))continue;
    run(gold,axis,v-.825,v+.825,.123);
  }
  const stencil=kit.texture('wutong_fire_lane',768,352,ctx=>{
    ctx.strokeStyle=ctx.fillStyle='#f2c65d';
    ctx.lineWidth=18;ctx.strokeRect(11,11,746,330);
    ctx.font='bold 112px "Microsoft YaHei",sans-serif';
    ['消防车道','禁止占用'].forEach((row,j)=>[...row].forEach((ch,k)=>ctx.fillText(ch,119+k*176,102+j*145,151)));
  },{transparent:true,depthWrite:false});
  for(const v of labels)face(stencil,axis,v,.144,4.57,2.14,0,-Math.PI/2);
  // Directional pair between the two northern stencils.
  const arrow=kit.texture('wutong_arrows',128,256,ctx=>{
    ctx.beginPath();ctx.moveTo(64,1);ctx.lineTo(127,86);ctx.lineTo(84,73);
    ctx.lineTo(84,255);ctx.lineTo(44,255);ctx.lineTo(44,73);ctx.lineTo(1,86);
    ctx.closePath();ctx.fillStyle='#f0efe8';ctx.fill();
  },{transparent:true});
  Object.assign(palette,{asphalt,fireStencil:stencil,arrow});
  for(const s of [-1,1])face(arrow,axis+1.55*s,16,.142,.725,2.67,s>0?0:Math.PI,-Math.PI/2);

  // The support slab underneath the lawn sits at -2.50 m. Keep the entire
  // ramp above it and cut the actual lawn, including the overview geometry.
  const floor=v=>base-(lip-v)*.107;
  const depth=lip-portal;
  const slope=-Math.atan(.107);
  const concrete=kit.material('wutong_grooved_concrete',{roughness:.86});
  box(0x99958e,mid,(portal+lip)/2,floor((portal+lip)/2)-.077,6.95,Math.hypot(depth,.107*depth),.156,concrete,0,slope);
  for(let i=0;i<144;i++){
    const v=lip-.176-i*.149;
    const col=new THREE.Color(0xc2bdb4).multiplyScalar(.17+.83*Math.min(1,(v-portal)/8));
    box(col,mid,v,floor(v)+.004,6.81,.071,.015,concrete,0,slope);
  }
  // A shallow dark return inside the lintel provides occlusion at the ramp foot.
  box(0x211d1b,mid,portal-.087,-.419,7.269,.197,3.711);
  box(0x32302e,mid,portal+.528,.298,6.84,1.227,.14);
  box(tile,mid,portal+.09,.865,7.328,.399,1.095);
  box(0xb3aea2,mid,portal+.275,.354,7.386,.24,.103);
  for(let i=1;i<9;i++)box(0x928e89,mid-3.66+i*.813,portal+.296,.884,.015,.019,1.051);
  box(0x988e7c,mid,portal+.298,.89,7.32,.015,.017);
  // Only the terracotta panel is clear enough to place in the photo.
  box(0xc85e42,low+.8,portal+.319,.905,.91,.028,.418);
  const rib=0x999089;
  for(const side of [-1,1]){
    const u=side<0?low:high;
    box(tile,u+side*.132,(portal+lip)/2,-.404,.266,depth,3.637);
    box(0xc1bbb1,u+side*.12,(portal+lip)/2,roof,.311,depth+.067,.061);
    for(let j=1;j<=30;j++){
      const v=portal+j*depth/31;
      box(rib,u,v,(floor(v)+roof)/2,.012,.017,roof-floor(v));
    }
    for(let j=1;j<=6;j++){
      const h=roof-.548*j;
      const stop=Math.min(lip,lip+(h-base)/.107);
      box(rib,u,(portal+stop)/2,h,.013,stop-portal,.016);
    }
    for(let j=0;j<=27;j++){
      const v=portal+.15+j*(depth-.3)/27;
      tube(steel,[u+side*.128,v,roof],[u+side*.128,v,roof+.208],.021);
    }
    tube(steel,[u+side*.128,portal,roof+.201],[u+side*.128,lip,roof+.201],.035);
    tube(steel,[u+side*.128,lip,roof+.21],[u+side*.128,lip,roof-.17],.034);
    box(steel,u+side*.144,lip+.023,.77,.091,.054,1.28,metal);
    box(0xd79442,u-side*.019,(portal+lip)/2,floor((portal+lip)/2)+.919,.025,Math.hypot(depth-1,.107*(depth-1)),.264,solid,0,slope);
  }
  for(let j=0;j<9;j++){
    const u=low+.24+j*.804;
    tube(steel,[u,portal+.108,roof],[u,portal+.108,roof+.205],.021);
  }
  tube(steel,[low-.13,portal+.108,roof+.205],[high+.13,portal+.108,roof+.205],.034);
  box(black,mid,lip+.58,.161,6.805,.341,.075);
  for(let j=0;j<24;j++){
    const u=low+.142+j*6.8/24;
    box(j%2?gold:0x3b383d,u,lip+.582,.206,.268,.278,.04);
  }
  box(0x726e67,mid,lip+.155,.132,6.83,.32,.016);
  for(let j=0;j<98;j++)box(0xa8a29b,low+j*6.8/98,lip+.155,.143,.032,.308,.015);

  // Kerbed divider between the two lanes. Its rounded tip is below the
  // garage lip, leaving a shared apron to turn into the descent.
  const tip=54.98,r=.943,centre=west-r;
  const barrel=new THREE.CylinderGeometry(1,1,1,36);
  const leaf=new THREE.IcosahedronGeometry(1,1);
  const shrub=kit.material('wutong_shrub',{roughness:.94});
  function bush(u,v,scale){
    const shade=[0x697d35,0x617a3b,0x445d26,0x5c722d,0x82a042][Math.floor(rnd()*5)];
    shape(leaf,shade,u,v,.234+scale*.36,.51*scale,.48*scale,.417*scale,shrub,6*rnd(),.33*rnd());
  }
  shape(barrel,gold,centre,tip,.166,r,r,.206,solid);
  shape(barrel,0x73803b,centre,tip,.23,r-.15,r-.15,.094,solid);
  run(0x77823f,centre,portal-.17,tip,2*r-.17,.279,.241);
  run(gold,west-2*r+.081,lip,tip,.158,.162,.267);
  for(let j=0;j<21;j++){
    const angle=Math.PI*(j+.5)/21;
    box(white,centre+(r+.135)*Math.cos(angle),tip+(r+.135)*Math.sin(angle),.135,.174,.091,.009,solid,angle+Math.PI/2);
  }
  run(white,west-2*r-.13,lip+.83,tip,.094);
  for(let j=0;j<73;j++)for(let k=-1;k<=1;k++){
    const v=portal+.22+.394*j;
    bush(centre+k*.489+.143*rnd(),v,.49+.29*rnd());
  }
  for(let j=-2;j<=2;j++)bush(centre+.23*j,tip+.274,.55);
  for(let j=0;j<32;j++){
    const v1=lip+(apronEnd-lip)*j/32,v2=lip+(apronEnd-lip)*(j+1)/32;
    const l=returnEdge(v1),r=returnEdge(v2);
    const angle=Math.atan2(l-r,v2-v1),length=Math.hypot(l-r,v2-v1)+.009;
    box(gold,(l+r)/2-.067,(v1+v2)/2,.136,.17,length,.271,solid,angle);
    box(0x4b4846,(l+r)/2+.228,(v1+v2)/2,.053,.464,length,.123,solid,angle);
    if(j>0)box(white,(l+r)/2+.17,(v1+v2)/2,.136,.093,length,.009,solid,angle);
  }
  for(let j=0;j<67;j++){
    const v=portal+.16+j*.395;
    bush(returnEdge(v)-.428-.59*rnd(),v,.68+.44*rnd());
  }
  for(let j=0;j<15;j++)bush(-1.2+j*.297,57.72+.303*rnd(),.54+.26*rnd());
  for(let j=0;j<18;j++)bush(-10.21-j*.413,portal-.58-.39*rnd(),.66+.27*rnd());

  // White swan-neck lamps: one on the south verge and the two distant
  // shafts seen beside the north end of the lane. Reuse the night system.
  function lamp(u,v,dir){
    const finish=0xdedfdc;
    tube(finish,[u,v,.09],[u,v,5.34],.068);
    tube(0xc1c2bf,[u,v,.069],[u,v,.421],.106);
    const arc=t=>[u+dir*1.37*(1-Math.cos(t)),v,5.34+1.27*Math.sin(t)];
    for(let j=0;j<7;j++)tube(finish,arc(j*.189),arc((j+1)*.189),.047);
    box(0x474c50,u+dir*1.31,v,6.643,.672,.287,.102,metal,0,0,.159*dir);
    box(0xeae9db,u+dir*1.31,v,6.59,.574,.221,.03,kit.lamp,0,0,.159*dir);
    heads.push(f.at(u+dir*1.31,v,6.565));
  }
  lamp(-1.01,64.72,-1);
  lamp(-8.798,10.29,1);
  lamp(-1.241,7.21,-1);
  function tree(u,v,h,crownRadius){
    palette.trees.push({base:f.at(u,v,0),h,crownRadius,stemRadius:.139});
    for(let k=0;k<3;k++){
      const a=2.0944*k+.71;
      tube(0x544638,[u+.932*Math.cos(a),v+.932*Math.sin(a),.025],[u,v,1.89],.062,solid);
    }
    for(let j=0;j<3;j++){
      const a=.137+j*.13;
      tube(0x999085,[u,v,a],[u,v,a+.087],.157,solid);
    }
    for(const h of [1.695,1.77])tube(0x403832,[u,v,h],[u,v,h+.046],.203,solid);
  }
  tree(low-1.72,44.23,8.17,1.49);
  tree(-.286,59.18,5.79,.978);
  tree(.49,62.35,6.38,1.12);

  // The red standpipe appears just inside the south-west kerb in 104531.
  const hydrant=-1.239;
  tube(0xae2522,[hydrant,57.68,.082],[hydrant,57.68,.688],.102,solid);
  tube(0xdc3930,[hydrant,57.68,.631],[hydrant,57.68,.698],.149,solid);
  f.oval(0xb32622,hydrant,57.68,.705,.122,.122,.067);
  tube(0x9b201e,[hydrant,57.532,.479],[hydrant,57.838,.479],.069,solid);
  tube(0x323335,[hydrant,57.84,.479],[hydrant,57.88,.479],.083);
}
