import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import {farmPlan,farmWorld} from './survey-farm-grid.mjs';

// Survey coordinates are pixels of the 868 px north-up aerial. Bed direction
// and relative cover are interpreted at block scale, not individual plants.
const fields=[
  // Boundary, angle in degrees, growth, spacing between ridges (pixels).
  [[[26,271],[87,247],[164,222],[146,325],[141,328]],23,.36,5],
  [[[192,211],[244,199],[369,178],[341,375],[169,343]],10,.27,4.3],
  [[[158,376],[329,398],[296,558],[126,526]],10,.38,4.45],
  [[[396,175],[418,169],[569,169],[578,185],[558,251],[387,229]],6,.28,4],
  [[[387,230],[558,252],[548,310],[379,289]],7,.13,4.1],
  [[[379,293],[544,315],[531,353],[371,335]],6,.23,4.25],
  [[[368,359],[420,357],[541,386],[525,422],[498,434],[483,514],[530,538],[513,548],[422,560],[324,593]],101,.86,4.8],
  [[[0,302],[132,363],[128,381],[0,356]],11,.72,4.25],
  [[[0,367],[130,390],[120,439],[0,419]],10,.76,4.5],
  [[[6,446],[111,466],[103,503],[83,496],[4,455]],11,.7,4.25],
  [[[0,622],[60,630],[36,670],[0,643]],33,.65,4.2],
  [[[66,633],[150,670],[117,698],[47,665]],121,.74,4.6],
  [[[156,673],[232,701],[186,720],[124,700]],27,.83,4.35],
  [[[0,655],[72,699],[52,720],[0,691]],31,.58,4.1],
];
// The first edge is the width of the tunnel bank. Heights in metres.
// Low silver strips are row covers, distinct from the taller walk-in houses.
const covers=[
  [[[524,198],[554,201],[549,245],[519,241]],2,1.52,1.03,0xd5e0d5],
  [[[386,287],[394,236],[540,252],[534,304]],9,.22,.83,0xddd9ba],
  [[[273,479],[308,485],[302,518],[266,513]],5,.42,.82,0xe5deb9],
  [[[87,731],[101,703],[174,741],[160,769]],2,1.35,1.19,0xc8dac9],
  [[[222,724],[265,722],[265,794],[222,794]],3,1.56,1.12,0xbcd4c9],
];
// The six-ridge glasshouse is represented separately by the 104919 survey.
const glasshouse=[[301,711],[363,698],[370,762],[309,751]];

export const farmPlots=[...fields,...covers,[glasshouse]].map(([poly],i)=>{
  const shed=i>=fields.length;
  return {name:shed?'试验田覆棚 '+(i-fields.length+1):'试验田 '+(i+1),
    outline:poly.map(([x,y])=>farmPlan(x,y)),type:shed?'shed':'plot'};
});

function batch(){
  const pos=[],rgb=[],indices=[],uv=[];
  function face(color,...points){
    const n=pos.length/3;
    for(const [x,y,h] of points){
      const [wx,wz]=farmWorld(x,y);
      pos.push(wx,h,wz);
      rgb.push(color.r,color.g,color.b);
      uv.push(x/10,y/10);
    }
    indices.push(n,n+2,n+1);
    if(points.length===4)indices.push(n,n+3,n+2);
  }
  function attach(root,material,cast=false){
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    g.setIndex(indices);g.computeVertexNormals();
    const mesh=new THREE.Mesh(g,material);
    mesh.name=material.name;mesh.receiveShadow=true;mesh.castShadow=cast;
    root.add(mesh);
  }
  return {face,attach};
}

const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const tone=(color,light=1)=>new THREE.Color(color).multiplyScalar(light);
function bedTexture(rand){
  const n=128,bytes=new Uint8Array(n*n*4);
  for(let i=0;i<bytes.length;i+=4){
    const value=205+rand()*50;
    bytes[i]=bytes[i+1]=bytes[i+2]=value;bytes[i+3]=255;
  }
  const tex=new THREE.DataTexture(bytes,n,n);
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.generateMipmaps=true;tex.minFilter=THREE.LinearMipmapLinearFilter;
  tex.magFilter=THREE.LinearFilter;tex.needsUpdate=true;
  return tex;
}

// Three folded leaves share a single instanced rosette. The lower vertices
// are darker where the leaves touch the soil. No individual shadow draws.
function addCrops(kit,plants){
  const vertices=[],colors=[],indices=[];
  for(let k=0;k<3;k++){
    const angle=k*2.094,c=Math.cos(angle),s=Math.sin(angle);
    const vertex=(d,h,w)=>vertices.push(c*d-w*s,h,d*s+w*c);
    vertex(0,-.012,0);
    vertex(.204,.206,-.155);
    vertex(.204,.206,.155);
    vertex(.427,.285+.064*k,0);
    colors.push(.31,.39,.21, .81,.88,.68, .92,.94,.75, 1.16,1.09,.91);
    const i=k*4;
    indices.push(i,i+3,i+1,i,i+2,i+3);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);geometry.computeVertexNormals();
  const material=kit.material('field_crop',{vertexColors:true,side:THREE.DoubleSide,roughness:.9});
  const mesh=new THREE.InstancedMesh(geometry,material,plants.length);
  const tmp=new THREE.Object3D();
  plants.forEach(([[x,y,h],size,angle,tint],i)=>{
    const [wx,wz]=farmWorld(x,y);
    tmp.position.set(wx,h,wz);tmp.rotation.y=angle;
    tmp.scale.set(size*1.1,size,size*1.1);
    tmp.updateMatrix();mesh.setMatrixAt(i,tmp.matrix);mesh.setColorAt(i,tint);
  });
  mesh.name='field_crop';mesh.receiveShadow=true;
  kit.root.add(mesh);
}

export function addFarmPlots(scene,materials){
  const kit=parts(scene,materials,'试验田 · 田畦及拱棚');
  const soil=batch(),plants=[],film=batch(),rails=batch();
  let seed=192506;
  const random=()=>(seed=seed*16807%2147483647)/2147483647;
  function field(poly,deg,cover,pitch,block){
    const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    const xy=(u,v,h)=>[u*c-v*s,u*s+v*c,h];
    const points=poly.map(([x,y])=>[c*x+s*y,c*y-s*x]);
    const heights=points.map(p=>p[1]),bottom=Math.min(...heights),top=Math.max(...heights);
    const base=tone(0x8b785a).lerp(tone(0x555736),cover);
    for(const f of THREE.ShapeUtils.triangulateShape(poly.map(p=>new THREE.Vector2(...p)),[])){
      soil.face(base,...f.map(i=>[...poly[i],.046]));
    }
    // Two narrow bands define the dark channel and its raised outer lip.
    const normals=poly.map((p,i)=>{
      const q=poly[(i+1)%poly.length],l=distance(p,q);
      return [(p[1]-q[1])/l,(q[0]-p[0])/l];
    });
    const edges=poly.map(([x,y],i)=>{
      const [ax,ay]=normals[(i+poly.length-1)%poly.length],[bx,by]=normals[i];
      const k=1/Math.max(.25,1+ax*bx+ay*by);
      const inset=(w,h)=>[x+w*k*(ax+bx),y+w*k*(ay+by),h];
      return [inset(0,0),inset(0,.086),inset(.48,.091),inset(1.15,.055)];
    });
    for(let i=0;i<edges.length;i++){
      const p=edges[i],q=edges[(i+1)%edges.length];
      soil.face(tone(0x756045),p[0],q[0],q[1],p[1]);
      soil.face(tone(0x998759),p[1],q[1],q[2],p[2]);
      soil.face(tone(0x504c36),p[2],q[2],q[3],p[3]);
    }
    const span=v=>{
      const hits=[];
      for(let i=0;i<points.length;i++){
        const [u0,v0]=points[i],[u1,v1]=points[(i+1)%points.length];
        if((v0<=v)!==(v1<=v))hits.push(u0+(v-v0)*(u1-u0)/(v1-v0));
      }
      return hits.sort((a,b)=>a-b);
    };
    const side=pitch*.393;
    for(let v=bottom+side+1.3;v<top-side-1;v+=pitch){
      const ends=[span(v-side),span(v),span(v+side)];
      const growth=cover*(.69+random()*.46);
      const crown=tone(0x9e835d).lerp(tone(0x527b31),Math.min(1,growth*1.35));
      const channel=base.clone().multiplyScalar(.85);
      // Intersect all three scanlines to keep rows clear of the paths.
      for(let pair=0;pair+1<Math.min(...ends.map(e=>e.length));pair+=2){
        const lo=Math.max(...ends.map(e=>e[pair]))+1.75;
        const hi=Math.min(...ends.map(e=>e[pair+1]))-1.75;
        for(let u=lo;u<hi-1.5;){
          const end=Math.min(hi,(Math.floor(u/36)+1)*36-.6);
          if(end-u>1.45){
            const green=Math.min(1,growth*(.77+random()*.5));
            const h=.115+.23*green+.035*random(),w=side*.71;
            const rim=crown.clone().multiplyScalar(.76+random()*.52);
            if(block===1){
              // The centre-north parcel has a broad rust-coloured strip.
              const band=(u+end)*.5;
              rim.lerp(tone(0x945e4b),band>290&&band<355?.48:.07);
            }else if(block===2||block===5)rim.multiplyScalar(.76);
            const cross=x=>[xy(x,v-side,.05),xy(x,v-w,h),xy(x,v+w,h),xy(x,v+side,.05)];
            const l=cross(u),r=cross(end);
            for(let k=0;k<3;k++)soil.face(k===1?rim:channel,l[k],r[k],r[k+1],l[k+1]);
            soil.face(channel,...l);soil.face(channel,...r.reverse());
            if(green>.31)for(let x=u+1;x<end-.62;x+=1.9+random()*1.9){
              const y=v+(random()-.5)*w;
              const leaf=tone(0x779549,.64+random()*.6);
              plants.push([xy(x,y,h),green*(.81+.26*random()),random()*6.283,leaf]);
            }
          }
          u=end+1.45;
        }
      }
    }
  }
  fields.forEach((row,i)=>field(...row,i));

  // Loft individual curved bays between the surveyed ends. Thin hoop strips,
  // longitudinal purlins and end frames share one opaque draw call.
  function tunnel(poly,count,knee,rise,color,index){
    const [a,b,c,d]=poly;
    const low=knee<1;
    const bayWidth=(distance(a,b)+distance(d,c))*.5/count;
    const length=(distance(a,d)+distance(b,c))*.5;
    const n=Math.ceil(length/(low?7:5.7));
    if(index>=3)field(poly,Math.atan2(d[1]-a[1],d[0]-a[0])*180/Math.PI,.66,bayWidth/3);
    const trim=tone(low?0xcfceb8:0xbdc9c8);
    for(let bay=0;bay<count;bay++){
      const along=(u,v,h)=>{
        const t=(bay+u)/count;
        return [...mix(mix(a,b,t),mix(d,c,t),v),h];
      };
      const sheet=tone(color,.89+random()*.13);
      const cuts=low?6:10;
      const section=[[0,.066]];
      for(let i=0;i<=cuts;i++){
        const rad=Math.PI*i/cuts;
        section.push([.5-.5*Math.cos(rad),knee+rise*Math.sin(rad)]);
      }
      section.push([1,.066]);
      const outer=section.map(([u,h])=>[u+(u-.5)*.042/bayWidth,h>.1?h+.016:h]);
      const ring=(profile,v)=>profile.map(([u,h])=>along(u,v,h));
      function connect(batch,col,l,r){
        for(let k=0;k<l.length-1;k++)batch.face(col,l[k],l[k+1],r[k+1],r[k]);
      }
      connect(film,sheet,ring(section,0),ring(section,1));
      for(let i=0;i<=n;i++){
        const v=i/n,w=(low?.042:.078)/length;
        connect(rails,trim,ring(outer,v-w),ring(outer,v+w));
      }
      for(const idx of low?[cuts/2+1]:[1,3,6,9,11]){
        const [u,h]=outer[idx],w=(low?.045:.079)/bayWidth;
        rails.face(trim,along(u-w,0,h),along(u+w,0,h),along(u+w,1,h),along(u-w,1,h));
      }
      for(const v of [0,1]){
        const end=ring(section,v),centre=along(.5,v,.066);
        for(let i=0;i<end.length-1;i++)film.face(sheet,centre,end[i],end[i+1]);
        if(low)continue;
        const offset=v===0?-.05/length:1+.05/length;
        for(const u of [.25,.5,.75]){
          const h=knee+rise*Math.sqrt(1-(2*u-1)**2);
          const w=.078/bayWidth;
          rails.face(trim,along(u-w,offset,.07),along(u+w,offset,.07),along(u+w,offset,h),along(u-w,offset,h));
        }
        rails.face(trim,along(0,offset,knee-.035),along(1,offset,knee-.035),
          along(1,offset,knee+.035),along(0,offset,knee+.035));
      }
    }
  }
  covers.forEach((row,i)=>tunnel(...row,i));
  const common={vertexColors:true,side:THREE.DoubleSide};
  soil.attach(kit.root,kit.material('field_earth',{...common,roughness:.96,map:bedTexture(random)}));
  addCrops(kit,plants);
  rails.attach(kit.root,kit.material('field_hoops',{...common,roughness:.47,metalness:.25}),true);
  const plastic=kit.material('field_film',{...common,roughness:.52,transparent:true,depthWrite:false,opacity:.58});
  plastic.forceSinglePass=true;
  film.attach(kit.root,plastic);
  return kit.root;
}
