import * as THREE from 'three';

// From the upper landing (1CEC5190), the diagonal paving ends at the
// transverse border. The rectangular insets run along the bridge axis,
// which is very slightly skew to the axis of the library.
function paving(kit,f){
  const minX=-21,minD=15,span=32;
  const mat=kit.texture('entry_granite_bowen',1536,1536,g=>{
    let seed=51902;
    const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    g.scale(48,48);g.translate(-minX,-minD);
    function tiles(x,d,w,l,n,m,tone,scatter){
      const a=w/n,b=l/m;
      g.fillStyle='#494746';g.fillRect(x,d,w,l);
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){
        const v=Math.round(tone+scatter*(rnd()+rnd()-1));
        g.fillStyle='rgb('+(v+2)+','+v+','+(v-2)+')';
        g.fillRect(x+i*a+.005,d+j*b+.005,a-.01,b-.01);
      }
    }
    tiles(-21,15,32,32,50,48,167,24);
    g.save();
    g.beginPath();g.rect(-6.41,15.75,12.82,5.9);g.clip();
    g.translate(0,18.1);g.rotate(Math.PI/4);
    tiles(-7,-7,14,14,23,23,151,16);
    g.restore();
    for(const x of [-6.64,6.41])tiles(x,15.75,.23,5.9,1,8,83,9);
    tiles(-20.39,21.48,28.11,.27,40,1,77,11);
    tiles(-20.39,16.32,13.75,.24,20,1,82,10);
    g.save();
    g.translate(-.556,21.75);g.rotate(-.0155);
    for(const x of [-5.36,5.06])tiles(x,0,.30,22.65,1,32,77,13);
    for(let j=0;j<3;j++){
      const d=j*7.55;
      tiles(-5.06,d,10.12,7.55,16,12,157,29);
      tiles(-2.53,d,5.06,7.55,8,12,191,11);
      for(const x of [-2.82,2.53])tiles(x,d,.29,7.55,1,11,78,10);
      if(j)tiles(-5.06,d-.14,10.12,.28,16,1,74,9);
    }
    g.restore();
  },{roughness:.5});
  mat.map.anisotropy=8;
  // Use one continuous skin over the three existing grades. The original
  // slab under the cone line is 8 cm higher than the bridge paving.
  const points=[],uv=[],faces=[];
  function band(left,right){
    const i=points.length;
    for(const [x,d,h] of [left[0],right[0],right[1],left[1]]){
      points.push(f.at(x,-d,h));uv.push((x-minX)/span,1-(d-minD)/span);
    }
    faces.push(i,i+1,i+2,i,i+2,i+3);
  }
  const xs=[[-20.39,.327],[-17.8,.322],[-9,.301],[-6.76,.295],[2.97,.297],[4.37,.35],[5.71,.35],[7.72,.35]];
  for(let i=1;i<xs.length;i++){
    function row([x,h]){
      return [[x,x<-7.5?16.31:15.79,h],[x,21.78,h]];
    }
    band(row(xs[i-1]),row(xs[i]));
  }
  for(let i=1;i<=2;i++){
    const row=([x,h])=>[[x,21.78,h],[x,23.97,.31]];
    band(row(xs[i-1]),row(xs[i]));
  }
  band([[-9,21.78,.301],[-9,23.97,.31]],[[-6.76,21.78,.295],[-6.76,23.97,.302]]);
  for(let i=3;i<=5;i++){
    function run([x,h]){
      return [[x,21.78,h],[x+.344,44.12,.282]];
    }
    band(run(xs[i]),run(xs[i+1]));
  }
  band([[5.71,21.78,.35],[5.73,22.55,.35]],[[7.72,21.78,.35],[7.72,22.55,.35]]);
  // Return the narrow edge of the overlay into the old road and stair
  // deck. Hide the grade difference even from a low pedestrian view.
  for(let i=1;i<xs.length;i++){
    const [x,h]=xs[i-1],[u,k]=xs[i];
    const a=x<-7.5?16.31:15.79,b=u<-7.5?16.31:15.79;
    band([[x,a,.21],[x,a,h]],[[u,b,.21],[u,b,k]]);
  }
  band([[-20.39,16.31,.21],[-20.39,23.97,.21]],[[-20.39,16.31,.327],[-20.39,23.97,.31]]);
  band([[-20.39,23.97,.31],[-20.39,23.97,.21]],[[-6.76,23.97,.302],[-6.76,23.97,.21]]);
  const geo=new THREE.BufferGeometry().setFromPoints(points);
  geo.setIndex(faces);geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,mat);
  mesh.receiveShadow=true;kit.root.add(mesh);
}

// Stone lamp posts have a dark recessed vertical insert under the lantern
// and a white geometric diffuser on each side. Keep the south row centres
// set out in survey-plaza and return to the two existing L06 corner posts.
export function addLanding(kit,f){
  paving(kit,f);
  const {box,tube}=f,{lamp,metal}=kit;
  const granite=kit.material('entry_granite_lantern',{roughness:.69});
  const steel=0xb9baba,ink=0x303034;
  function lantern(u,v,north,turn=0){
    if(north){
      box(0x918e89,u,v,.8,.458,.428,1.098,granite);
      box(0xa19e99,u,v,1.327,.502,.521,.096,granite);
      box(0x424144,u,v,1.48,.314,.314,.222,metal);
    }
    for(const s of [-1,1]){
      box(ink,u-s*.232*Math.sin(turn),v+s*.232*Math.cos(turn),.763,.229,.022,.647,metal,turn);
      box(0x706f6b,u-s*.245*Math.sin(turn),v+s*.245*Math.cos(turn),.763,.189,.014,.599,granite,turn);
    }
    box(ink,u,v,1.596,.382,.378,.048,metal);
    box(ink,u,v,1.389,.369,.37,.041,metal);
    for(let k=0;k<4;k++){
      const a=k*Math.PI/2,cs=Math.cos(a),sn=Math.sin(a);
      function layer(col,x,w,h,depth,mat){
        box(col,u+cs*x-sn*depth,v+sn*x+cs*depth,1.493,w,.008,h,mat,a);
      }
      layer(ink,0,.346,.185,.187,metal);
      layer(0xe8eeeb,0,.304,.141,.193,lamp);
      layer(ink,0,.192,.118,.198,metal);
      layer(0xe8eeeb,0,.151,.08,.204,lamp);
      for(const s of [-1,1])layer(ink,s*.126,.059,.022,.198,metal);
    }
  }
  const wood=kit.material('shore_wood',{roughness:.55});
  function panel(x,z,u,v,braces){
    const l=Math.hypot(u-x,v-z),a=Math.atan2(v-z,u-x);
    box(0x714130,(u+x)/2,(v+z)/2,1.152,l-.285,.118,.108,wood,a);
    for(let k=0;k<6;k++)tube(steel,[x,z,.42+.12*k],[u,v,.42+.12*k],.019);
    if(braces)for(const t of [.30,.70]){
      const p=x+(u-x)*t,q=z+(v-z)*t;
      const dx=(v-z)/l,dz=(x-u)/l;
      const mid=[p+.063*dx,q+.063*dz,.666];
      tube(steel,[p,q,.284],mid,.036);
      tube(steel,mid,[p,q,1.118],.036);
    }
  }
  for(let j=0;j<6;j++)lantern(6.28+3.021*j,-24.41,false);
  panel(5.69,-24.25,6.28,-24.41,false);
  const first=-7.34,depth=-24.69,step=2.965;
  box(0x83817c,-13.15,-24.34,-.18,13.04,1.21,.926,granite);
  for(let j=0;j<18;j++)box(j%2?0xb4b1a9:0xb2ada5,-7.02-.721*j,-24.42,.291,.713,.958,.036,granite);
  panel(-6.68,-24.44,first,depth,false);
  for(let j=0;j<5;j++){
    const x=first-j*step;
    lantern(x,depth,true);
    if(j<4)panel(x,depth,x-step,depth,true);
  }
  // From the stair the near lamp pillars frame an open centre. At the
  // far end the two rails turn *away* from each other across the water.
  // The access strip between the inner posts stays open to the island.
  for(const sign of [-1,1]){
    const start=sign<0?24.44:24.25,x=sign<0?-6.68:5.69;
    const d=sign<0?38.65:38.46;
    const edge=x+.0155*(d-start),outer=edge+sign*3.67,inner=edge-sign*2.03;
    const l=Math.hypot(edge-x,d-start);
    box(0x908f8b,(edge+x)/2,-(d+start)/2,.307,.36,l+.32,.082,granite,.0155);
    for(let i=0;i<=4;i++){
      const a=x+(edge-x)*i/4,b=-start-(d-start)*i/4;
      lantern(a,b,true,Math.PI/2);
      if(i)panel(a-(edge-x)/4,b+(d-start)/4,a,b,true);
    }
    // Coped stone abutments and the low, unlit cross rails, with no
    // planter running alongside the clear span (1CEC5190 and 130103).
    const mid=(inner+outer)/2;
    box(0x87817a,mid,-d-2.84,-.14,6.18,6.11,.761,granite);
    box(0x9f9d95,mid,-d,.265,6.19,.43,.103,granite);
    box(0x878782,inner,-d-1.92,.32,.303,4.16,.161,granite);
    for(const x0 of [inner,outer]){
      box(0x94918c,x0,-d,.776,.307,.317,1.022,granite);
      box(0xb5b2ad,x0,-d,1.308,.351,.355,.064,granite);
    }
    for(let i=0;i<7;i++)
      tube(steel,[inner,-d,.42+.129*i],[outer,-d,.42+.129*i],i===6?.045:.022);
    for(const t of [.215,.64,.835]){
      const a=inner+(outer-inner)*t;
      tube(steel,[a,-d,.31],[a,-d,1.21],.035);
    }
  }
  // Upper edges of the thirty actual granite treads. Retain the existing
  // riser joints and break up the uniform plane with the twin nosing cuts.
  for(let i=0;i<30;i++){
    const v=-15.793+i*.32,h=.37382+i*.11883;
    for(const d of [.033,.056])
      box(0x837569,-.003,v+d,h+.002,13.365,.009,.005,granite);
  }
}
