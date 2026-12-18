import * as THREE from 'three';

const {sin,cos,PI}=Math;

// The close pass at 9–18 s shows closely spaced horizontal scars and a
// flared, damp base. Keep the fine ridges in the map, not in the mesh.
function palmBark(kit){
  const bark=kit.texture('qs_bark',256,1024,g=>{
    const img=g.createImageData(256,1024);
    let seed=4298;
    for(let y=0;y<1024;y++){
      const base=(y/1024)**9;
      for(let x=0;x<256;x++){
        const a=x*PI/128;
        const ring=y*.155+.065*sin(a*2+y*.07)+.034*sin(7*a+y*.21)+.27*sin(y*.039);
        const fleck=sin(a*3+y*.062)*sin(6*a-y*.021);
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const light=21*(seed/4294967296-.5)+10*fleck+9*sin(2*PI*ring)
          -24*(.5+.5*cos(2*PI*ring))**6-40*base;
        const i=(y*256+x)*4;
        img.data[i]=112+light;img.data[i+1]=96+light+6*fleck;
        img.data[i+2]=79+light;img.data[i+3]=255;
      }
    }
    g.putImageData(img,0,0);
  },{roughness:.95});
  bark.bumpMap=bark.map;bark.bumpScale=.012;
  return bark;
}

function radius(t){
  return .157+.067*(1-t)+.146*(1-t)**16+.038*t**11;
}

// In the elevated view the crown has upright young fans, arching outer
// leaves and a narrow skirt of dry, hanging leaves well below the green.
function palmCrown(){
  const pos=[],colors=[],index=[];
  const tint=new THREE.Color();
  for(let i=0;i<49;i++){
    const dry=i>=35,t=dry?(i-35)/13:i/34;
    const a=i*2.39996+.12*sin(i*42);
    const pitch=dry?-.85-.32*t:1.48-2.34*t+.13*sin(12*i);
    const origin=dry?-.43-.41*t:-.37*t;
    const stem=dry?.54:.99+.13*sin(17*i);
    const length=dry?.87+.11*cos(19*i):1.06+.14*cos(47*i);
    const r=stem*cos(pitch)+.092,h=origin+stem*sin(pitch);
    const point=(d,y,side,gain)=>{
      pos.push(d*cos(a)-side*sin(a),y,d*sin(a)+side*cos(a));
      colors.push(tint.r*gain,tint.g*gain,tint.b*gain);
      return pos.length/3-1;
    };
    tint.setHex(dry?0x77644b:0x858438);
    const root=point(0,origin,-.04,.53);
    point(0,origin,.04,.68);
    point(r,h,-.022,.88);point(r,h,.022,.97);
    index.push(root,root+1,root+2,root+2,root+1,root+3);
    tint.setHex(dry?0x937654:t<.23?0x89a13f:t<.66?0x54732a:0x3d5925);
    const hinge=point(r,h,0,.54);
    // Join pleats at the heel; from the fold each blade falls independently.
    const n=dry?8:16,spread=dry?.41:1.17;
    const fold=(k,offset,gain)=>{
      const part=length*(1-.24*k*k),lift=pitch-.14-.19*k*k;
      const reach=.49*part*cos(k*spread);
      return point(r+reach*cos(lift),h+reach*sin(lift)+offset,
        .49*part*sin(k*spread),gain);
    };
    for(let j=0;j<n;j++){
      const k=(j+.5)*2/n-1;
      const part=length*(1-.24*k*k);
      const lift=pitch-.14-.19*k*k;
      const drop=Math.max(-1.52,lift-.64-.51*t+.16*cos(15*j+i));
      const gain=.89+.16*cos(i*13+j*5);
      const b=fold(k-1/n,-.018,.69*gain);
      fold(k,.025,1.29*gain);
      fold(k+1/n,-.018,.88*gain);
      const end=part*(.47+.052*sin(21*j+i));
      const mid=(b+1)*3;
      pos.push(pos[mid]+end*cos(drop)*cos(a+k*spread),
        pos[mid+1]+end*sin(drop),pos[mid+2]+end*cos(drop)*sin(a+k*spread));
      colors.push(tint.r*.87*gain,tint.g*.87*gain,tint.b*.87*gain);
      index.push(hinge,b+1,b,hinge,b+2,b+1,b,b+1,b+3,b+1,b+2,b+3);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setIndex(index);geo.computeVertexNormals();geo.computeBoundingBox();
  return geo;
}

// Base coordinates and brace offsets are in the lane frame.
export function minxuePalms(kit,road,stations){
  if(!stations.length)return;
  const bark=palmBark(kit),crown=palmCrown();
  const leaf=kit.material('minxue_fan_leaf',{side:THREE.DoubleSide,vertexColors:true,roughness:.87});
  const trunk=new THREE.CylinderGeometry(1,1,1,18,20,true).translate(0,.5,0);
  const p=trunk.attributes.position;
  for(let i=0;i<p.count;i++){
    const r=radius(p.getY(i));
    p.setX(i,p.getX(i)*r);p.setZ(i,p.getZ(i)*r);
  }
  trunk.computeVertexNormals();
  stations.forEach(([u,v,height,feet],i)=>{
    const {x,z}=road.at(u,v,0);
    const {shape,tube}=road;
    const scale=.94+.09*sin(x+z),width=(feet?1.15:1.02)+.064*cos(z);
    const top=height-scale*crown.boundingBox.max.y;
    shape(trunk,0xffffff,u,v,.16,width,width,top-.16,bark,i*1.4);
    shape(crown,i%2?0xf7fbec:0xffffff,u,v,top,scale,scale,scale,leaf,i*2.42);
    // At 7.5 and 15.2 seconds the two feet along the kerb and two
    // towards the pond resolve separately. Keep the island braces as seen
    // from upstairs, where the rear feet are obscured.
    const tie=feet?4.36+.07*cos(v):3.83,r=radius((tie-.16)/(top-.16))*width+.02;
    tube(0x493d30,[u,v,tie-.095],[u,v,tie+.075],r,kit.solid);
    for(const h of [tie-.067,tie+.042])
      tube(0x353436,[u,v,h],[u,v,h+.025],r+.009);
    const supports=feet||[[-1.68,.06],[.77,-1.51],[.91,1.45]];
    supports.forEach(([du,dv],j)=>{
      const d=Math.hypot(du,dv);
      const pole=y=>{
        const k=1+(r/d-1)*(y-.22)/(tie-.22);
        return [u+k*du,v+k*dv,y];
      };
      tube(j%2?0x676564:0x878683,pole(.01),pole(tie),.032);
      tube(0x49413a,pole(-.064),pole(.37+.062*cos(i+j)),.033);
      const band=1.13+.107*cos(i+j*3);
      tube(0x8f4b42,pole(band),pole(band+.084),.0335,kit.solid);
    });
  });
}
