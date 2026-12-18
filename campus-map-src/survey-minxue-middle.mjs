import * as THREE from 'three';
import { identifyPanes } from './survey-light.mjs';

// T11, south court. The three groups between four service stacks are seen
// together at 06.6 s. At 13.4 s the camera turns back to the western tower.
export function middleFront(kit,f){
  const {at,box,face}=f,{metal,solid}=kit;
  const tile=kit.material('minxue_middle_mosaic',{roughness:.78});
  const cream=0xede7dd,ivory=0xe3ded5,lip=0xd4cdc2,ink=0x22292e,shade=0x141e24;
  const wall=-18.05, pitch=3.76;
  // Keep independent panels in one indexed mesh. The reflection picker
  // can then sample the real 301 gallery across the courtyard.
  const positions=[],colors=[],indices=[];
  const hues=[0x384954,0x465766,0x485664,0x334350,0x4c5e69,0x3f5260];
  function pane(x,z,y,w,h,color,angle=0){
    const n=positions.length/3,tint=new THREE.Color(color);
    for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      const p=at(x+i*w*.5*Math.cos(angle),z+i*w*.5*Math.sin(angle),y+j*h*.5);
      positions.push(p.x,p.y,p.z);colors.push(tint.r,tint.g,tint.b);
    }
    indices.push(n,n+1,n+2,n,n+2,n+3);
  }
  // The high windows have no exposed floor bands between levels 2 and 4.
  // The outer casements are inset inside the main mullion grid.
  function glazing(x,w,base,height,cols,rows,id,open=-1,z=wall+.09){
    const cw=w/cols,ch=height/rows;
    box(ink,x,z-.064,base+height/2,w+.086,.096,height+.086,metal);
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const u=x-w/2+(i+.5)*cw,y=base+(j+.5)*ch;
      const sash=j%4===1&&(i===0||i===cols-1);
      const tone=height<2?0x263332:hues[(id*5+Math.floor(j/4)*3+i*2+(j===rows-1?1:0))%hues.length];
      if(open===j*cols+i){
        const a=i===0?.52:-.52;
        const cx=u+Math.sign(a)*cw*.5*(Math.cos(a)-1),cz=z+cw*.5*Math.abs(Math.sin(a));
        pane(cx,cz,y,cw-.083,ch-.09,tone,a);
        for(const sign of [-1,1]){
          box(ink,cx,cz,y+sign*(ch-.06)*.5,cw,.056,.069,metal,a);
          box(ink,cx+sign*(cw-.06)*.5*Math.cos(a),cz+sign*(cw-.06)*.5*Math.sin(a),y,.056,.063,ch,metal,a);
        }
      }else{
        const gap=sash?.106:.054;
        pane(u,z,y,cw-gap,ch-gap,tone);
      }
    }
    for(let i=0;i<=cols;i++)
      box(ink,x-w/2+i*cw,z+.003,base+height/2,.055,.063,height+.042,metal);
    for(let i=0;i<=rows;i++)
      box(ink,x,z+.012,base+i*ch,w+.064,.069,i%4===0?.071:.047,metal);
  }
  function pier(x,w,b,t,z=wall+.55,color=ivory){
    box(color,x,(wall-.04+z)/2,(b+t)/2,w,z-wall+.04,t-b,tile);
  }
  const fan=kit.texture('minxue_condenser',144,144,g=>{
    g.fillStyle='#d9d5c9';g.fillRect(0,0,144,144);
    g.translate(72,72);
    g.fillStyle='#363b3c';g.beginPath();g.arc(0,0,68,0,2*Math.PI);g.fill();
    g.strokeStyle='#aaa99f';g.lineWidth=2;
    for(let r=9;r<69;r+=6){g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.stroke();}
    for(let i=0;i<6;i++){g.rotate(Math.PI/6);g.fillStyle='#b9baaf';g.fillRect(-1,-67,2,134);}
    g.fillStyle='#dddad3';g.beginPath();g.arc(0,0,11,0,2*Math.PI);g.fill();
  });
  function condenser(x,z,b){
    box(0xd9d5c9,x,z,b+.306,.898,.355,.583,solid);
    face(fan,x-.077,z+.18,b+.306,.551,.551);
    for(let i=0;i<6;i++)box(0xb0aba0,x+.327,z+.181,b+.199+i*.044,.132,.011,.016);
  }

  // Wall core, dressed stone base and the three projecting cornices.
  const left=6.4,right=79,centre=(left+right)/2,span=right-left;
  box(0xd2cdc5,centre,wall-.45,11.28,span,.91,22.56,tile);
  box(0xdcd6ce,centre,wall+.046,1.88,span,.064,3.76,tile);
  for(let i=0;i<7;i++)
    box(0xbcb5ab,centre,wall+.081,.35+i*.5,span,.016,.016);
  for(let i=0;i<46;i++)
    box(0xbeb8ae,left+i*1.6,wall+.081,1.84,.015,.017,3.6);
  function band(y,h,depth){
    box(cream,centre,wall+depth*.5,y,span+.19,depth,h,tile);
    box(lip,centre,wall+depth+.019,y+h/2-.008,span+.31,.099,.074,tile);
    box(0x8c877e,centre,wall+depth-.047,y-h*.5-.018,span,.08,.038);
  }
  band(3.60,.44,.66);
  band(15.04,.19,.68);
  band(18.69,.42,.87);
  band(22.32,.39,1.013);

  const first=7.82,module=19.78;
  for(let k=0;k<4;k++){
    const u=first+k*module;
    box(shade,u,wall+.074,11.13,1.19,.12,14.46);
    for(let level=1;level<=4;level++){
      const y=pitch*level+.167;
      box(lip,u,wall+.282,y-0.07,1.02,.551,.13,tile);
      condenser(u,wall+.293,y);
    }
    for(let j=0;j<95;j++)
      box(0x89887f,u,wall+.564,3.943+j*.153,1.091,.141,.052,metal,0,.28);
    for(const side of [-1,1])pier(u+side*.736,.414,3.78,18.51,wall+.638);
    box(0x736e64,u,wall+.132,2.18,.933,.109,1.87);
    for(let j=0;j<14;j++)box(0x9d9b91,u,wall+.202,1.32+j*.132,.902,.102,.051,metal);
    if(k===3)continue;
    // Narrow, broad, broad, narrow. The top floor spans the service
    // stacks and retains a different rhythm of paired and ribbon windows.
    for(let i=0;i<4;i++){
      const id=4*k+i,narrow=i===0||i===3;
      const x=u+[2.01,7.10,12.68,17.77][i],w=narrow?2.04:3.78;
      glazing(x,w,3.88,11.042,narrow?3:4,12,id,id===6?23:id===9?20:-1);
      glazing(x,w,15.182,3.255,narrow?3:4,3,id+7,[1,2,5,6,8].includes(id)?4:-1);
      glazing(x,w,1.11,2.03,narrow?2:4,2,id,-1,wall+.17);
      const bars=Math.round(w/.158);
      for(let j=0;j<bars;j++)
        box(ink,x-w*.5+(j+.5)*w/bars,wall+.235,2.125,.024,.026,2.017,metal);
      box(lip,x,wall+.205,1.038,w+.22,.393,.119,tile);
      box(ink,x,wall+.229,2.068,w,.039,.031,metal);
    }
    if(k===0)condenser(u+17.924,wall+.351,15.175);
    for(const [offset,width] of [[4.114,2.086],[9.89,1.68],[15.666,2.086]])
      pier(u+offset,width,3.801,18.493);
    const broad=u+(k===0?3.35:1.95);
    glazing(broad,7.12,19.02,3.046,10,3,20+k,k===1?16:-1);
    for(const side of [-1,1])pier(broad+side*4.31,1.382,18.88,22.15,wall+.76,cream);
    const end=u+module-3.113;
    const start=broad+5.046;
    const single=(end-start-1.14)/2;
    for(let j=0;j<2;j++)glazing(start+single*.5+j*(single+1.14),single,19.05,2.984,4,3,25+k+j);
    pier((start+end)/2,1.13,18.92,22.12,wall+.19);
  }
  glazing(66.884,3.448,19.05,2.984,4,3,29);
  for(const x of [64.53,69.282])pier(x,1.21,18.91,22.12,wall+.705);
  // East end behind the return gallery.
  for(let level=1;level<6;level++)
    glazing(73.23,3.14,level*pitch+.61,2.48,4,3,level+17);

  // Western stair tower, six separate landings and the upper skylight.
  box(0xddd8cf,1.7,-21.883,11.908,9.4,7.716,23.816,tile);
  for(const [u,w] of [[-2.338,1.324],[1.963,2.44],[6.03,.74]])
    pier(u,w,0,24.02,wall+.465);
  box(cream,1.7,wall+.189,23.933,9.405,.556,.37,tile);
  box(ivory,.24,wall+.097,11.84,3.812,.209,23.61,tile);
  for(let n=0;n<6;n++)glazing(4.423,2.051,.521+n*pitch,2.89,3,3,32+n,-1,wall+.128);
  glazing(4.423,2.051,22.379,1.128,3,1,38,-1,wall+.128);
  box(ivory,1.7,-21.68,23.921,9.705,8.343,.339,tile);
  for(const v of [-25.023,-18.452]){
    box(ivory,1.7,v,24.905,9.776,.375,.442,tile);
    for(const x of [-2.662,1.7,6.062])box(cream,x,v,24.89,.35,.63,1.80,tile);
  }
  for(const x of [-2.662,6.062])box(ivory,x,-21.738,24.905,.357,6.622,.442,tile);
  box(cream,1.7,-21.658,25.846,11.452,9.824,.296,tile);

  // The blue hip runs parallel to the long wing, not across the courtyard.
  const blue=kit.texture('minxue_middle_roof',256,128,g=>{
    g.fillStyle='#243951';g.fillRect(0,0,256,128);
    const gradient=g.createLinearGradient(0,0,32,0);
    for(const [at,col] of [[0,'#263a4b'],[.3,'#566c81'],[.55,'#3a5870'],[1,'#263a4b']])
      gradient.addColorStop(at,col);
    for(let j=0;j<4;j++)for(let i=0;i<8;i++){
      g.save();g.translate(i*32,j*32);g.fillStyle=gradient;g.fillRect(0,0,32,29);g.restore();
    }
  });
  blue.map.wrapS=blue.map.wrapT=THREE.RepeatWrapping;
  blue.map.repeat.set(46,2.5);
  blue.map.anisotropy=4;
  const slope=-Math.atan2(1.94,1.17);
  box(0x34475d,centre,wall-.006,22.976,span,.097,2.27,solid,0,slope);
  face(blue,centre,wall+.033,23.039,span,2.268,0,slope);
  box(lip,centre,wall-.931,23.644,span+.112,.371,.203,tile);
  box(ivory,centre,wall-.939,23.002,span,.23,1.217,tile);

  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  const glass=kit.material('minxue_middle_glass',{vertexColors:true,roughness:.19});
  const mesh=new THREE.Mesh(geo,glass);
  mesh.name='敏学园⑤ · 三楼外廊对面中翼南窗';
  mesh.receiveShadow=true;
  identifyPanes(mesh);
  kit.root.add(mesh);
}
