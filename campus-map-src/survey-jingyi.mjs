import * as THREE from 'three';
import {parts} from './survey-parts.mjs';
import wordmark from './fafu-wordmark.json';

// VID_20261218_161359, looking east along the southern road. The front
// elevation of the former "long building" faces local +z.
const X=218.968106,Z=310.086597,A=.201765044,c=Math.cos(A),s=Math.sin(A);
const done=new WeakSet();
export function clearJingyi(root,detail=false){
  const p=new THREE.Vector3(),inv=new THREE.Matrix4();
  root.traverse(mesh=>{
    const g=mesh.geometry;
    if(!mesh.isMesh||!g||done.has(g))return;
    if(!detail){
      let node=mesh;
      while(node&&node.userData.campusId!=='R11')node=node.parent;
      if(!node)return;
    }
    done.add(g);
    const pos=g.attributes.position,ix=g.index?.array,n=ix?.length??pos.count;
    const flags=new Uint8Array(pos.count),keep=[];
    let shifted=false;
    inv.copy(mesh.matrixWorld).invert();
    for(let i=0;i<pos.count;i++){
      p.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);
      const x=(p.x-X)*c+(p.z-Z)*s,z=(p.z-Z)*c-(p.x-X)*s;
      // Keep the north galleries, shared eaves and three rear stair crowns.
      // Only the masks of the south wall and two gable windows are replaced.
      if(z>10.06&&z<10.9&&p.y<22)flags[i]=1;
      if(Math.abs(x)>40.6&&Math.abs(z)<3.2&&p.y<22)flags[i]=2;
      // The open crown in the old tile was 4.3m west of the front axis.
      if(p.y>23.95&&Math.abs(x+4.3)<11.85&&z> -1.65&&z<9.8){
        p.x+=4.3*c;p.z+=4.3*s;
        p.applyMatrix4(inv);pos.setXYZ(i,p.x,p.y,p.z);shifted=true;
      }
    }
    for(let i=0;i<n;i+=3){
      const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,d=ix?ix[i+2]:i+2;
      if(!(flags[a]&flags[b]&flags[d]))keep.push(a,b,d);
    }
    if(keep.length!==n)g.setIndex(keep);
    if(shifted){pos.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();}
  });
}

const signs=[-1,1],dark=0x20282c,ivory=0xede8dd,stone=0xd7d1c9,bronze=0x463229;
const ink={alphaTest:.28,side:THREE.DoubleSide,roughness:.61};
function lettering(ctx,txt,size,x,y,w,color,font='"Microsoft YaHei",sans-serif'){
  ctx.save();
  ctx.font='bold '+size+'px '+font;
  ctx.translate(x,y);
  ctx.scale(w/ctx.measureText(txt).width,1);
  ctx.fillStyle=color;ctx.fillText(txt,0,0);ctx.restore();
}

// Use separate rectangles in a single indexed mesh. Each real pane gets
// its own reflection anchor, also on the two elevated gable slots.
function windows(kit){
  const xyz=[],tints=[],anchors=[],ix=[];
  const palette=[0x43505f,0x3f4b58,0x545767,0x495262,0x3f5158,0x515766];
  function frame(f,x,z,b,w,h,cols=3,rows=3,muted=false){
    f.box(dark,x,z-.062,b+h/2,w+.108,.109,h+.12);
    const dh=h/rows,dw=w/cols;
    for(let col=0;col<cols;col++)for(let row=0;row<rows;row++){
      const u=x+dw*(col+.5-cols/2),y=b+(row+.5)*dh;
      const base=xyz.length/3,cc=f.at(u,z,y);
      const color=new THREE.Color(muted?0x162b29:palette[(Math.round(5*Math.abs(x))+row+col*2)%palette.length]);
      for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        const p=f.at(u+i*(dw-.047)/2,z,y+j*(dh-.047)/2);
        xyz.push(p.x,p.y,p.z);tints.push(color.r,color.g,color.b);
        anchors.push(cc.x,cc.y,cc.z,Math.max(dh,dw));
      }
      ix.push(base,base+1,base+2,base,base+2,base+3);
    }
    for(let i=0;i<=cols;i++)f.box(dark,x+i*dw-w/2,z+.012,b+h/2,.044,.055,h+.043);
    for(let i=0;i<=rows;i++)f.box(dark,x,z+.014,b+i*dh,w+.055,.061,.05);
  }
  function finish(){
    const g=new THREE.BufferGeometry();
    for(const [name,arr,size] of [['position',xyz,3],['color',tints,3],['qsPanel',anchors,4]])
      g.setAttribute(name,new THREE.Float32BufferAttribute(arr,size));
    g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
    kit.root.add(new THREE.Mesh(g,kit.material('jingyi_shade_glass',{vertexColors:true})));
  }
  return {frame,finish};
}

function elevations(kit,f,ceramic,granite){
  const glass=windows(kit),{box,tube}=f;
  const guard=kit.material('jingyi_gallery',{color:0x94b1b3,roughness:.19,transparent:true,opacity:.39,depthWrite:false});
  const fan=kit.texture('jingyi_condenser',128,128,g=>{
    g.fillStyle='#d3cec1';g.fillRect(0,0,128,128);g.translate(64,64);
    g.fillStyle='#48494b';g.beginPath();g.arc(0,0,60,0,Math.PI*2);g.fill();
    g.strokeStyle='#c5c0b3';g.lineWidth=2;
    for(let r=10;r<62;r+=6){g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke();}
    for(let i=0;i<6;i++){g.rotate(Math.PI/6);g.fillStyle='#d9d6cd';g.fillRect(-1,-60,2,120);}
  });
  function ac(x,z,b){
    box(0xdad4c8,x,z,b+.34,.94,.39,.68);
    f.face(fan,x-.095,z+.202,b+.34,.58,.58);
    for(let j=0;j<5;j++)box(0x928d86,x+.326,z+.204,b+.21+j*.057,.16,.019,.022);
  }
  box(stone,0,10.4,2.49,82.31,.42,4.98,granite);
  for(let j=0;j<8;j++)box(0x827c76,0,10.616,.32+j*.66,82.25,.01,.02);
  for(let j=-25;j<=25;j++)box(0x8b857e,j*1.6,10.617,2.45,.019,.011,4.87);
  for(const [h,d,t] of [[4.02,.29,.145],[4.96,.45,.15],[18.1,.255,.18],[19.29,.39,.14]])
    box(ivory,0,10.49,h,82.44,d+.36,t,granite);
  box(0xe0dacf,0,10.3,18.7,82.38,.42,1.1,ceramic);
  // Four tall glazed shafts, a row of short upper windows and projecting piers.
  box(ivory,0,10.36,14.94,17.6,2.64,19.96,ceramic);
  for(let i=0;i<4;i++){
    const x=(i-1.5)*4.25;
    glass.frame(f,x,11.81,5.02,2.52,15.76,3,16);
    glass.frame(f,x,11.81,21.92,2.31,1.59,3,2);
    box(0xb8ada0,x,11.85,21.78,2.62,.32,.19);
  }
  for(let j=-2;j<=2;j++){
    box(ivory,j*4.25,11.84,15.12,.78,.82,20.24,ceramic);
    box(0xddd6ca,j*4.25,11.87,25.47,.85,.81,.63,granite);
  }
  for(const [h,w,d,t] of [[24.73,18.35,1.33,.16],[25,18.64,1.58,.31],[25.25,18.83,1.67,.19]])
    box(ivory,0,11.62,h,w,d,t,granite);

  for(const side of signs){
    const at=x=>x*side;
    // Pairs of square windows on either side of the narrow central mullions.
    box(ivory,at(32.9),10.06,13.35,16.2,.51,16.82,ceramic);
    for(const x of [26.95,30.42,35.39,38.92]){
      for(let j=0;j<4;j++)glass.frame(f,at(x),10.44,5.1+j*3.31,2.44,2.54,4,3);
      glass.frame(f,at(x),10.44,19.56,2.36,1.82,4,2);
    }

    // Two walkable recesses flank each seven-fin sun screen, with glass guards.
    box(0xc1bbae,at(16.82),7.38,13.43,16.91,.46,17.04,ceramic);
    for(const x of [8.96,13.57,20,24.74])box(ivory,at(x),9.05,13.26,.5,2.85,16.93,ceramic);
    for(let j=0;j<4;j++){
      const h=5.02+j*3.31;
      if(j)box(ivory,at(16.86),9.02,h-.24,16.31,2.91,.69,ceramic);
      for(const x of [11.24,16.82,22.37]){
        const width=x===16.82?5.95:4.26;
        for(const u of [-.92,.92])glass.frame(f,at(x+u),7.75,h+.12,1.22,2.31,2,2,true);
        box(0xffffff,at(x),10.15,h+.644,width,.024,1.02,guard);
        box(dark,at(x),10.16,h+1.182,width,.07,.065,kit.metal);
        for(let k=0;k<=4;k++)box(0x45514f,at(x+width*(k/4-.5)),10.17,h+.65,.045,.057,1.05);
        if(j===2&&side<0&&x!==16.82){
          // At 32 s, both west arches have a trailing floral edge under the reveal.
          box(0xd7d2ca,at(x),10.09,h+2.755,4.23,.56,.145,ceramic);
          for(const d of signs)box(0xd7d2ca,at(x+d*1.84),10.09,h+2.418,.557,.56,.656,ceramic);
          for(let k=0;k<13;k++){
            const a=(k+.5)*Math.PI/13;
            box(0x37342f,at(x+1.51*Math.cos(a)),10.1,h+2.09+.61*Math.sin(a),.42,.39,.17,kit.solid,0,0,-side*Math.cos(a)*.76);
            for(let i=0;i<4;i++){
              const u=at(x+1.48*Math.cos(a+.058*i-.09)),y=h+1.96+.574*Math.sin(a)-.078*Math.cos(k*7+4*i);
              box(0x303827,u,10.239,y,.164,.132,.181,kit.solid,k*.51,0,k*.32);
              if(i%2===k%2)box(0xdbc3b3,u,10.321,y-.063,.054,.045,.047,kit.solid,i*.73,0,k*.64);
            }
          }
        }
      }
      if(j===1||j===3)ac(at(12.53),9.26,h+.12);
      if(j===1)ac(at(23.76),9.19,h+.12);
      for(let k=-3;k<=3;k++)box(ivory,at(16.79+k*.789),10.09,h+1.49,.165,.84,3.06,ceramic);
    }
    box(0xe8e1d6,at(16.83),8.93,18.71,16.12,3.06,1.22,ceramic);
    for(let i=0;i<5;i++)glass.frame(f,at(10.46+i*3.12),7.75,19.65,1.96,1.64,3,2);

    const end=kit.frame(X,Z,A-side*Math.PI/2);
    // Gables at 5s and 99s. A single vertical strip above each service portal.
    for(const u of [-1.65,1.65])end.box(ivory,u,41.14,11.54,.52,.32,12.96,ceramic);
    for(let j=0;j<4;j++)glass.frame(end,0,41.14,5.12+j*3.31,2.54,2.72,4,3);
    glass.frame(end,0,41.14,19.6,2.48,1.77,4,2);
    end.box(0x393738,0,41.21,1.69,2.43,.166,3.28);
    glass.frame(end,0,41.35,.14,2.18,2.92,2,2,true);
    for(const sign of signs)end.box(stone,1.47*sign,41.55,1.73,.52,.95,3.47,granite);
    end.box(stone,0,42.04,3.53,4.61,2.12,.55,granite);
    end.box(0xc8bfb4,0,42.08,3.83,4.75,2.18,.12);
    end.box(stone,0,42.24,.09,3.48,2.52,.18,granite);
    if(side<0){
      // West side, 9.4 s. The guardrails turn south from the service landing.
      end.box(0xc6c3b9,4.87,42.29,.085,6.5,1.78,.169,granite);
      end.box(0xc2beb6,7.35,43.28,.094,1.59,1.42,.179,granite);
      for(const v of [41.55,43.035]){
        for(let i=0;i<=5;i++)end.tube(0x898b88,[1.49+i*1.014,v,.165],[1.49+i*1.014,v,1.125],.027);
        for(const h of [.35,.514,.676,.835,1.125])
          end.tube(0xa4a3a1,[1.49,v,h],[6.56,v,h],h>1?.035:.016);
      }
    }

    for(const x of [12.2,20.73,24.87,29,36.8,39.65])
      glass.frame(f,at(x),10.73,.33,x>35?1.63:2.05,3.54,4,3,true);
    for(const x of [16.36,33.04]){
      box(0x633d36,at(x),10.71,2.05,2.25,.17,3.75);
      glass.frame(f,at(x),10.89,2.98,2.13,.88,2,1,true);
      for(const sign of signs)box(0xad6048,at(x)+sign*.55,10.83,1.55,1.081,.1,2.74);
      box(0xb3b0a9,at(x)+.12,10.917,1.65,.061,.07,.29,kit.metal);
      box(0x252932,at(x)+1.29,10.68,1.63,.137,.09,.24);
      box(0xf1eee6,at(x)-1.34,10.64,2.291,.294,.037,.158);
      for(const v of [-.029,.029])box(0x77716f,at(x)-1.34,10.663,2.291+v,.212,.012,.009);
      box(0x435558,at(x),11.28,4.55,3.65,1.38,.087,kit.metal);
      for(const j of [-1.6,-.53,.53,1.6])tube(0x384546,[at(x)+j,10.62,4.16],[at(x)+j,11.86,4.52],.043);
    }
    for(const x of [10.84,14.24,22.77,34.77,40.73])ac(at(x),10.94,x<18?.217:.1);
    if(side===1){
      ac(34.77,10.94,.807);
      for(const x of [22.77,34.77,40.73]){
        for(const d of signs)box(0x797e7c,x+d*.313,10.955,.065,.069,.417,.126,kit.metal);
      }
      for(const x of [19.04,23.78,28.05]){
        box(0xd5d0c6,x,10.644,.993,.44,.051,.338);
        for(let j=0;j<7;j++)box(0x747570,x,10.675,.865+j*.043,.383,.017,.016);
      }
    }
  }
  glass.finish();
}

function portico(kit,f,granite){
  const {box,face,tube,shape}=f;
  const base=.237;
  box(0xc9c0b1,0,14.19,.193,24.98,7.24,.088,granite);
  for(let i=-12;i<=12;i++)box(0x8b847c,i,14.2,.239,.012,7.18,.006);
  for(let j=0;j<7;j++)box(0x8b847c,0,11+j,.239,24.96,.011,.006);
  const door=kit.material('jingyi_entry',{roughness:.21,metalness:.18});
  const plaquette=kit.texture('jingyi_awards',128,128,g=>{
    g.fillStyle='#afa79b';g.fillRect(0,0,128,128);
    g.strokeStyle='#564a40';g.lineWidth=3;g.strokeRect(4,4,120,120);
    g.beginPath();g.arc(64,83,48,3.52,5.9);g.stroke();
    for(let j=0;j<4;j++)g.fillRect(39+j*2,64+j*8,50-j*4,2);
  });
  box(0x1a2323,0,10.72,2.28,21.08,.19,4.13);
  for(let j=-4;j<=4;j++){
    box(0x1a302a,j*.92,10.89,2.32,.897,.12,4.1,door);
    box(dark,j*.92+.46,10.98,2.32,.046,.076,4.1,kit.metal);
    for(const h of [1.41,3.16])box(dark,j*.92,10.972,h,.94,.058,.055,kit.metal);
  }
  for(const side of signs){
    tube(0x979282,[side*.18,11.06,1.12],[side*.18,11.06,2.05],.023);
    for(const x of [6.3,7.5])box(0x233230,x*side,10.89,2.27,1.172,.15,4.05,door);
    for(const x of [4.7,5.45,8.76,9.51]){
      box(stone,side*x,10.98,2.26,.749,.52,4.04,granite);
      for(let j=0;j<5;j++)face(plaquette,side*x,11.251,1.21+j*.681,.684,.614);
    }
  }
  const barrel=new THREE.CylinderGeometry(1,1,1,28);
  for(const x of [-9.1,-5.86,5.86,9.1]){
    shape(barrel,0xdcd7ce,x,16.16,(4.46+base)/2,.65,.65,4.46-base,granite);
    for(let j=1;j<6;j++)shape(barrel,0x948a83,x,16.16,base+.7*j,.657,.657,.018,kit.solid);
  }

  // Slats conceal the perimeter of the illuminated oval under the awning.
  const oval=new THREE.CylinderGeometry(1,1,1,48);
  box(0xb4a797,0,14.15,4.664,25.21,7.88,.407,granite);
  const warm=kit.material('jingyi_diffuser',{emissive:0xffd29e,emissiveIntensity:1.51,roughness:.65});
  shape(oval,0xffeed4,0,14.6,4.445,4.31,2.16,.034,warm);
  for(let j=-66;j<=66;j++)box(0x4b4038,j*.186,14.39,4.387,.098,7.28,.108);
  box(stone,0,14.29,5.184,25.32,7.84,.72,granite);
  box(0xb1a598,0,14.29,4.801,25.36,7.898,.073);
  for(let i=-10;i<=10;i++)box(0xb4aba0,i*1.2,18.218,5.184,.018,.016,.71);

  // Dark blue glazed tiles over three slopes. The hips converge at both
  // ends of the lettered fascia, with a narrow light stone coping above.
  const blue=kit.material('ls_slate',{roughness:.61});
  const roof=kit.texture('jingyi_eaves',256,128,g=>{
    for(let i=0;i<6;i++)for(let j=0;j<3;j++){
      const x=i*256/6,y=j*128/3;
      const a=g.createLinearGradient(x,0,x+43,0);
      for(const [p,t] of [[0,'#1d2d3e'],[.13,'#617488'],[.36,'#3c536a'],[1,'#2e4158']])a.addColorStop(p,t);
      g.fillStyle=a;g.fillRect(x,y,44,44);g.fillStyle='#1c2b3b';g.fillRect(x,y,44,3);
    }
  },{side:THREE.DoubleSide,roughness:.56});
  roof.map.wrapS=roof.map.wrapT=THREE.RepeatWrapping;
  const xyz=[],uv=[],ix=[];
  function slope(...points){
    const n=xyz.length/3;
    for(const [x,z,h,u,v] of points){xyz.push(x,h,z);uv.push(u/1.12,v/.88);}
    ix.push(n,n+1,n+2,n,n+2,n+3);
  }
  slope([-12.56,18.12,5.52,-12.56,0],[12.56,18.12,5.52,12.56,0],
    [11.55,17.15,6.43,11.55,1.32],[-11.55,17.15,6.43,-11.55,1.32]);
  for(const d of signs){
    slope([12.56*d,18.12,5.52,7.82,0],[12.56*d,10.3,5.52,0,0],
      [11.55*d,10.3,6.43,0,1.32],[11.55*d,17.15,6.43,6.85,1.32]);
    tube(0x3c4d62,[12.56*d,18.12,5.52],[11.55*d,17.15,6.43],.073,blue);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
  shape(g,0xffffff,0,0,0,1,1,1,roof);
  box(0xe2d9cf,0,13.69,6.46,23.43,7.24,.152,granite);
  const title=kit.texture('jingyi_title',1024,384,ctx=>{
    for(const [i,t] of [...'景艺楼'].entries()){
      const x=116+i*394;
      lettering(ctx,t,222,x+6,142,223,'#6e4539');
      lettering(ctx,t,222,x-2,135,223,'#dbc3ae');
      lettering(ctx,t,222,x,137,219,'#bc7964');
    }
    lettering(ctx,'JINGYI    BUILDING',42,512,333,629,'#993e40','"Times New Roman",serif');
  },ink);
  for(let j=-2;j<=2;j++)tube(0x664f46,[j*1.31,16.78,6.51],[j*1.31,17.32,7.55],.024);
  face(title,0,17.41,7.534,6.83,2.527);
  const name=kit.texture('jingyi_college',1536,166,ctx=>{
    for(let j=0;j<6;j++){
      ctx.fillStyle='#736257';ctx.fillRect(3,19+j*14,103,9);
    }
    for(let j=0;j<3;j++)ctx.fillRect(4+j*45,102,10,45);
    for(const [i,t] of [...'风景园林与艺术学院'].entries()){
      lettering(ctx,t,127,209+i*157,86,126,'#594138');
      lettering(ctx,t,127,206+i*157,82,126,'#9d7d66');
    }
  },ink);
  face(name,0,18.254,5.2,6.46,.661);
  // Two planters set beyond the columns and small pots at the plaque walls.
  for(const side of signs){
    box(stone,side*11.51,16.83,.493,2.22,1.96,.51,granite);
    box(0xb6aa98,side*11.51,16.83,.764,2.275,2.02,.064);
    box(0x463426,side*11.51,16.83,.8,2.156,1.91,.041);
    for(const dx of [0,.36,.72,1.08,1.44,1.8]){
      const x=side*(7.84+dx);
      shape(barrel,0x8a4030,x,11.61,.37,.172,.172,.263,kit.solid);
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        box(j%2?0x2c5227:0x476334,x+.112*Math.cos(a),11.61+.112*Math.sin(a),.656,
          .092,.035,.469,kit.solid,a,0,-.65);
      }
    }
  }
}

// The book spines, raised date, and folded 40 glyph are distinct pieces.
// Only the readable inscription is transcribed (35.2–36.5 s).
function memorial(kit,f,rnd){
  const p=f.at(-22,21,0),m=kit.frame(p.x,p.z,A+.255);
  const {box,face,tube}=m;
  const granite=kit.texture('jingyi_granite',384,224,g=>{
    g.fillStyle='#afa9a5';g.fillRect(0,0,384,224);
    for(let i=0;i<19300;i++){
      g.fillStyle=['#726b64','#3d3738','#fffefc','#ece4d8'][i%4];
      g.fillRect(384*rnd(),224*rnd(),.58+rnd()*1.8,.68+rnd()*1.6);
    }
  },{roughness:.9});
  box(0xeaddca,0,0,.038,5.41,1.84,.074,kit.solid);
  const gravel=kit.texture('jingyi_white_pebbles',768,256,g=>{
    g.fillStyle='#cfc3ab';g.fillRect(0,0,768,256);
    for(let i=0;i<11000;i++){
      const x=rnd()*768,y=rnd()*256,r=1.8+2.02*rnd();
      g.fillStyle=['#f5ede0','#e5dfcf','#f5efde','#e1d9cc'][i%4];
      g.beginPath();g.ellipse(x,y,r,r*.698,i,0,2*Math.PI);g.fill();
    }
  });
  box(0xffffff,0,0,.079,5.36,1.79,.019,gravel);
  for(const d of signs){
    box(0xeee6d8,3.105*d,-.44,.035,.26,3.51,.07);
    tube(0x4b4439,[d*2.63,1,.02],[d*2.57,.94,.195],.056);
    tube(0xeae6cf,[d*2.57,.94,.195],[d*2.55,.92,.213],.051);
  }
  for(let j=0;j<5;j++){
    const y=.192+j*.199;
    box(0xfefefe,0,0,y,3.62,.78,.192,granite);
    for(let i=0;i<6;i++)box(0x878480,0,.392,y-.083+i*.032,3.56,.008,.011);
    tube(0xd9d3ca,[1.79,-.388,y],[1.79,.388,y],.094,granite);
  }
  box(0xffffff,0,0,1.308,3.549,.691,.444,granite);
  box(0xffffff,-.684,0,1.53,2.35,.76,.049,granite);
  box(0xffffff,1.147,0,1.581,1.415,.76,.105,granite);
  const words=kit.texture('jingyi_inscription',1536,440,g=>{
    g.beginPath();
    for(const ring of wordmark.contours){
      g.moveTo(418+481*ring[0][0],143-481*ring[0][1]);
      for(const [x,y] of ring)g.lineTo(418+481*x,143-481*y);
      g.closePath();
    }
    g.fillStyle='#25201e';g.fill('evenodd');
    lettering(g,'扬帆起航',91,1215,98,392,'#524d4b','KaiTi,serif');
    lettering(g,'扬帆起航',91,1211,94,392,'#ddd4c8','KaiTi,serif');
    lettering(g,'风景园林与艺术学院办学40周年',65,508,231,904,'#25211f','SimSun,serif');
    lettering(g,'THE 40TH ANNIVERSARY OF COLLEGE OF LANDSCAPE ARCHITECTURE AND ART',29,539,315,1010,'#262320','"Times New Roman",serif');
  },ink);
  face(words,0,.404,1.002,3.52,1.002);
  // Sculpted date. Three nested incisions on each outline remain visible up close.
  const year=kit.texture('jingyi_year',896,294,g=>{
    g.font='900 286px Arial,sans-serif';
    for(const [i,t] of [...'1984'].entries()){
      g.save();g.translate(107+i*223,157);g.scale(1.23,1.12);
      for(const [w,col] of [[23,'#383435'],[17,'#cfcac7'],[8,'#827c7a'],[4,'#d8d1ce']]){
        g.lineWidth=w;g.strokeStyle=col;g.strokeText(t,0,0);
      }
      g.fillStyle='#aea7a4';g.fillText(t,0,0);g.restore();
    }
  },ink);
  for(let i=0;i<6;i++)face(year,-.826,.148-i*.047,1.832,1.77,.581);
  box(0xffffff,1.117,0,1.908,.891,.571,.56,granite);
  box(0x79746e,1.117,0,2.72,.892,.561,1.143,granite);
  for(let j=0;j<2;j++){
    const h=2.49+.551*j,d=j?1:-1;
    for(const k of signs)box(0xffffff,1.117,0,h+.193*k,.948,.737,.107,granite);
    box(0xffffff,1.117+.418*d,0,h,.111,.751,.321,granite);
    box(0xffffff,1.117-.082*d,0,h,.776,.697,.102,granite);
  }
}

function grounds(kit,f,rnd){
  const {box,tube,shape}=f;
  const sphere=new THREE.SphereGeometry(1,10,6),fleck=new THREE.OctahedronGeometry(1);
  const oval=(color,x,z,h,w,d,t)=>shape(sphere,color,x,z,h,w,d,t,kit.solid);
  const foliage=kit.material('jingyi_leaf',{roughness:.94});
  const dome=new THREE.SphereGeometry(1,12,6,0,Math.PI*2,0,1.86);
  const greens=[0x465e23,0x668238,0x587329,0x375524,0x53661f];
  function crown(x,z,h,r,dy,count=46){
    shape(dome,0x466028,x,z,h,r,r*.91,dy,foliage);
    oval(0x254019,x,z,h-.062,r*.96,r*.84,dy*.345);
    for(let i=0;i<count;i++){
      const a=i*2.4,b=Math.acos(rnd()*1.11-.11);
      shape(fleck,greens[i%5],x+r*Math.cos(a)*Math.sin(b),z+r*.9*Math.sin(a)*Math.sin(b),
        h+dy*Math.cos(b),r*.17,r*.19,dy*.216,foliage,a);
    }
  }
  function clipped(x,z,b,layers){
    tube(0x604432,[x,z,b],[x+.052,z,layers.at(-1)[0]+b],.066);
    for(const [height,r,offset] of layers){
      tube(0x5d412f,[x,z,b+height-.38],[x+offset,z,b+height+.057],.038);
      crown(x+offset,z,b+height,r,r*.68,97);
    }
  }
  clipped(-11.51,16.83,.80,[[.84,.851,.11],[1.733,.938,-.098]]);
  clipped(11.51,16.83,.80,[[.55,.57,-.199],[1.15,.575,.29],[1.62,.543,-.267],[2.067,.61,.18]]);
  clipped(-26.55,20.44,0,[[.68,.746,-.14],[1.18,.731,.14],[1.735,.638,0]]);
  clipped(-19.64,16.24,0,[[.79,.731,.18],[1.244,.644,-.076]]);
  for(const [x,z] of [[-24.21,17.37],[-19.7,17.91],[-35.66,17.1],[-30.53,19.82],[27.74,14.32]]){
    tube(0x604632,[x,z,0],[x,z,1.08],.062);
    crown(x,z,1.066,.909,.618);
  }
  // The old tree behind the stone and the young, staked trees east of the apron.
  for(const [x,z,h] of [[-24.84,14.77,8.03],[24.45,15.34,6.57],[33.39,16.72,5.63],[39.47,18.52,5.44]]){
    const old=x<0;
    tube(0x4a382b,[x,z,.01],[x+.083,z,h*.81],old?.181:.047);
    for(let j=0;j<3;j++){
      const a=2.094*j+.42;
      tube(0x3b3025,[x+1.11*Math.cos(a),z+1.11*Math.sin(a),0],[x+.05,z,2.48],.052);
    }
    for(let j=0;j<9;j++){
      const a=2.4*j,w=(old?1.75:.562)*(.63+.371*rnd()),y=h*(.57+j*.045);
      tube(0x614835,[x,z,y-h*.29],[x+w*Math.cos(a),z+w*Math.sin(a),y],old?.066:.018);
      crown(x+w*Math.cos(a),z+w*Math.sin(a),y,old?1.16:.439,old?.968:.32,22);
    }
  }
  for(const [x,z] of [[-34.81,13.2],[-32.83,13.12],[37.3,12.62],[40.3,13.14]]){
    tube(0x534031,[x,z,0],[x,z,.551],.181);
    for(let k=0;k<30;k++){
      const a=k*2.4,d=.51+.53*rnd(),rise=.31+.52*rnd();
      const p=t=>[x+d*t*Math.cos(a),z+d*t*Math.sin(a),.46+rise*t*(2.48-1.56*t)];
      tube(0x254622,p(0),p(.56),.052,kit.solid);
      tube(0x31542b,p(.56),p(1),.064,kit.solid);
    }
  }
  for(const [x,z,r] of [[21.42,16.3,.375],[22.37,19.7,.508]]){
    shape(fleck,0x9f9a89,x,z,r*.64,r*.72,r*.68,r*1.26,kit.solid,.15,.04,.12);
    shape(fleck,0x78726a,x+.121,z,r*.26,r*.75,r*.59,r*.664,kit.solid);
  }
  // A narrow path cuts each lawn. Width follows the paver courses (30, 72 s).
  for(const [x,end] of [[-28.63,25.16],[31.12,23.43]]){
    const n=Math.ceil((end-10.7)/.71),d=(end-10.7)/n;
    for(let i=0;i<n;i++)for(let j=-1;j<=1;j++)
      box((i+3*j)%3?0xa7a6a0:0xb4b0a6,x+j*.63,10.7+(i+.5)*d,.075,.621,d-.011,.189);
  }
  const sign=kit.texture('jingyi_fire_route',512,300,g=>{
    g.fillStyle='#1e5586';g.fillRect(0,0,512,300);g.strokeStyle='#f7f7e9';g.lineWidth=8;
    g.strokeRect(10,10,492,280);
    g.fillStyle='#f2f2e9';g.strokeStyle='#bc302b';g.lineWidth=13;
    g.beginPath();g.arc(92,150,64,0,Math.PI*2);g.fill();g.stroke();
    lettering(g,'停',80,92,153,76,'#222323');
    for(const [j,t] of ['消防通道','禁止停车'].entries())lettering(g,t,89,325,90+120*j,305,'#f2f2ed');
  });
  for(const [x,z,w] of [[-30.29,23.19,.65],[41.25,21.04,.96]]){
    const p=f.at(x,z,0),post=kit.frame(p.x,p.z,A+w);
    post.tube(0x8b8c87,[0,0,.018],[0,0,1.73],.035);
    post.box(0x8c8d89,0,.036,1.654,.985,.059,.581,kit.metal);
    post.face(sign,0,.071,1.654,.988,.583);
  }
  for(const [x,z] of [[-18.8,20.6],[20.19,21.85],[20.66,21.85]]){
    tube(0x994334,[x,z,.005],[x,z,.834],.093,kit.solid);
    for(const y of [.52,.793])tube(0xa81813,[x,z,y],[x,z,y+.062],.126,kit.solid);
    tube(0xba2520,[x-.172,z,.684],[x+.172,z,.684],.083,kit.solid);
    tube(0x3c3b39,[x,z,.848],[x,z,.92],.046,kit.solid);
    tube(0x3c3b39,[x,z,.919],[x,z,.953],.151,kit.solid);
    box(0xf1e8d5,x,z+.095,.262,.088,.012,.16);
  }
  // The pale crowned shield on the lawn (36 s) is separate from the
  // two bronze heads immediately flanking the service door.
  const crest=f.at(-26.55,11.59,0),shield=kit.frame(crest.x,crest.z,A);
  const limestone=0xd7c9b7,edge=0xb6a795;
  shield.box(edge,0,0,.106,1.905,.569,.212);
  shield.box(limestone,0,0,.751,.809,.344,.995);
  shield.box(edge,0,.18,.94,.707,.055,.55);
  shield.box(limestone,0,.21,.941,.637,.035,.495);
  shield.oval(limestone,0,0,.577,.387,.189,.405);
  for(let j=0;j<3;j++)shield.box(j===1?edge:limestone,0,0,1.273+j*.047,.61-.054*j,.339,.042);
  shield.oval(limestone,0,0,1.671,.069,.072,.149);
  for(const d of signs){
    shield.oval(limestone,d*.634,0,.78,.176,.154,.367,0,0,d*.248);
    shield.oval(limestone,d*.701,0,1.195,.189,.173,.21);
    shield.oval(limestone,d*.562,.049,1.163,.133,.106,.081);
    shield.tube(limestone,[d*.68,.093,.918],[d*.33,.203,.944],.053,kit.solid);
    shield.tube(limestone,[d*.697,0,.671],[d*.793,0,.253],.069,kit.solid);
    for(const [u,v,h,r,t] of [[.178,0,1.501,.166,.135],[.112,.253,.904,.089,.12],[.829,0,.768,.153,.209]]){
      const point=a=>[d*(u+r*Math.cos(a)),v,h+t*Math.sin(a)];
      for(let i=0;i<12;i++)shield.tube(limestone,point(i*Math.PI/6),point((i+1)*Math.PI/6),.024,kit.solid);
    }
  }
  // Two small lion busts on open stands flank the western terracotta door.
  for(const side of signs){
    const x=-16.36+side*1.82,z=11.673;
    for(const u of signs)for(const v of signs)
      box(dark,x+u*.302,z+v*.24,.565,.034,.039,.71);
    box(dark,x,z,.95,.753,.605,.064);
    oval(bronze,x,z,1.187,.327,.244,.289);
    oval(0x523628,x,z+.01,1.53,.266,.21,.279);
    oval(bronze,x,z+.211,1.456,.173,.138,.118);
    for(const k of signs){
      oval(bronze,x+k*.177,z+.065,1.75,.084,.049,.08);
      oval(0x191511,x+k*.089,z+.205,1.615,.029,.021,.019);
    }
    for(let k=0;k<13;k++)oval(0x39291f,x+.226*Math.cos(k*.481),z-.03,1.45+.269*Math.sin(k*.481),.106,.16,.137);
  }
}

export function addJingyi(scene,materials){
  const kit=parts(scene,materials,'景艺楼 · 学院门廊、南廊与办学四十周年纪念石');
  const f=kit.frame(X,Z,A);
  const mosaic=kit.material('jingyi_mosaic'),granite=kit.material('ls_limestone');
  let seed=1984;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  elevations(kit,f,mosaic,granite);
  portico(kit,f,granite);
  memorial(kit,f,rnd);
  grounds(kit,f,rnd);
  kit.finish();
  return kit.root;
}
