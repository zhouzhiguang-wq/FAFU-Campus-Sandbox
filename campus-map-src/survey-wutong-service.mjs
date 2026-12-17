// West service lane and south terrace. The gallery is measured outwards
// from each facade, so a negative offset places a door inside the arcade.
export function addWutongService(kit,f,palette){
  const {glass,frame,stone,slat,ash,panel}=palette;
  const {metal,solid}=kit;
  const silver=0xa7a9a6,soot=0x202328,chalk=0xe1dcd3,red=0xa82e32;
  const seam=0x77716b,cap=0xc4bfb6;
  const step=kit.material('service_granite',{roughness:.74});
  function face(u,v,angle){
    const c=Math.cos(angle),s=Math.sin(angle);
    const p=(x,t,h)=>[u+c*x-s*t,v+s*x+c*t,h];
    const box=(col,x,t,h,w,d,y,mat=solid,pitch=0)=>
      f.box(col,...p(x,t,h),w,d,y,mat,angle,pitch);
    const line=(col,a,b,r,mat=metal)=>f.tube(col,p(...a),p(...b),r,mat);
    const decal=(mat,x,t,h,w,y)=>f.face(mat,...p(x,t,h),w,y,angle);
    // Use the shared panel shader so the joints wrap the reveals and
    // continue round both ends onto the courtyard and north elevations.
    function wall(a,b,lo,hi,t=0,depth=1.12){
      box(stone,(a+b)/2,t-depth/2,(lo+hi)/2,b-a,depth,hi-lo,panel);
    }
    function window(x,t,lo,hi,w,n,rows=2){
      const cy=(lo+hi)/2,dx=w/n;
      const levels=rows===3?[lo,lo+.921,hi-.842,hi]:[lo,hi-lo>2?hi-.736:cy,hi];
      box(soot,x,t+.021,cy,w+.117,.058,hi-lo+.114);
      for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
        const tint=[0x637786,0x728697,0x576872,0x687880,0x4b616f][(i*7+j*3+n)%5];
        const dy=levels[j+1]-levels[j],cx=x-w*.5+dx*(i+.5);
        const tilt=rows===3&&j===1&&i===1?-.094:0;
        box(tint,cx,t+.071-tilt*dy*.5,levels[j]+dy*.5,dx-.051,.032,dy-.064,glass,tilt);
        if(tilt){
          for(const side of [-1,1])box(frame,cx+side*(dx*.5-.04),t+.086-tilt*dy*.5,
            levels[j]+dy*.5,.048,.05,dy-.054,metal,tilt);
          box(frame,cx,t+.088-tilt*dy,levels[j]+.041,dx-.05,.058,.061,metal);
        }
      }
      for(let i=0;i<=n;i++)box(frame,x-w*.5+dx*i,t+.092,cy,.064,.082,hi-lo+.068,metal);
      for(const h of levels)box(frame,x,t+.101,h,w+.059,.062,.077,metal);
      box(ash,x,t+.074,lo-.067,w+.115,.184,.05);
    }
    function grille(x,t,y,w,h){
      box(ash,x,t+.024,y,w+.085,.049,h+.092);
      box(0x181d20,x,t+.055,y,w,.051,h);
      const n=Math.ceil(h/.092);
      for(let j=0;j<n;j++)box(0x52545a,x,t+.103,y-h/2+(j+.5)*h/n,
        w-.052,.073,.027,metal,.43);
      if(w>1.6)box(frame,x,t+.137,y,.049,.064,h,metal);
    }
    function bay(a,b){
      const w=b-a,x=(b+a)/2,n=Math.round(w/.228);
      for(const h of [3.87,5.42])box(chalk,x,-.494,h,w,1.156,.14);
      for(let j=0;j<n;j++)box([slat,0x89573f,slat,0x9a684d,0x83573f][j%5],
        a+(j+.5)*w/n,-.041,4.645,.071,.145,1.41);
      box(ash,x,-.564,7.598,w,1.105,.028);
      box(cap,x,-.569,7.738,w,1.11,.286);
      // Recessed return beam under the top band.
      for(let i=1;i<Math.round(w/1.26);i++){
        const u=a+i*w/Math.round(w/1.26);
        box(seam,u,-.567,7.588,.014,1.05,.02);
      }
    }
    function cornice(a,b){
      const mid=(a+b)/2,w=b-a;
      for(const [h,d,y,col] of [[8.36,.056,.085,ash],[8.55,0,.32,stone],
        [8.775,.131,.115,chalk],[8.895,.072,.077,ash]]){
        box(col,mid,d-.09,h,w,.313,y,panel);
      }
    }
    function condenser(x){
      const t=-.739;
      box(0xc2bdb0,x,t,4.379,1.14,.45,.823);
      box(0xb3aea2,x,t+.227,4.379,1.086,.028,.774);
      line(0x28292c,[x-.107,t+.245,4.38],[x-.107,t+.272,4.38],.328);
      for(let j=-5;j<=5;j++){
        const half=Math.sqrt(.323**2-(j*.056)**2);
        box(0x666866,x-.107,t+.28,4.38+j*.056,2*half,.011,.011,metal);
      }
      box(0x557da3,x+.361,t+.263,4.633,.205,.018,.113);
      line(0xbfb7a4,[x+.563,t,4.46],[x+.729,-1.114,4.255],.028);
    }
    function door(x,t,base,w,h,pair,col=0xa6a5a0){
      const y=base+h/2;
      box(0x666662,x,t+.038,y,w+.115,.084,h+.09);
      const n=pair?2:1;
      for(let j=0;j<n;j++){
        const cx=x+(j-(n-1)*.5)*w/n;
        box(col,cx,t+.091,y,w/n-.018,.047,h,metal);
        const outer=pair&&j===1?1:-1;
        for(const k of [.3,h-.37])box(ash,cx+outer*(w/n*.5-.02),t+.131,base+k,.032,.042,.106,metal);
        box(ash,cx+outer*(w/n*.5-.144),t+.146,base+h-.079,.221,.067,.042,metal);
      }
      const latch=pair?x:x+w*.5-.153;
      line(0x64625b,[latch-.125,t+.189,base+1.08],[latch+.179,t+.189,base+1.08],.018);
      box(0x81765c,latch,t+.149,base+1.047,.058,.075,.131,metal);
      if(pair)box(0x544a37,latch,t+.171,base+.962,.053,.044,.061,metal);
    }
    function stoop(a,b,back,outer,level=.15){
      const cx=(a+b)/2;
      for(let j=0;j<2;j++){
        const edge=outer-j*.322;
        box(j?0xbcb6aa:0xa29e97,cx,(edge+back)/2,level+.055+.111*j,b-a,edge-back,.112,step);
        box(0x8c887f,cx,edge+.003,level+.094+.111*j,b-a,.013,.016);
      }
    }
    function rail(a,b,t,base){
      const w=b-a,n=Math.ceil(w/.137);
      for(const y of [.115,1.047])box(silver,(a+b)/2,t,base+y,w,.05,.052,metal);
      for(let i=0;i<=n;i++){
        const post=i%9===0||i===n;
        box(post?0x7a7c7f:silver,a+w*i/n,t,base+(post?.519:.575),
          post?.048:.022,post?.048:.022,post?1.038:.914,metal);
      }
    }
    return {box,line,decal,wall,window,grille,bay,cornice,condenser,door,stoop,rail};
  }
  const west=face(0,0,Math.PI/2),south=face(0,57,0),east=face(21.44,57,-Math.PI/2);
  // Behind the six upper openings. Leave the two passageways below
  // hollow up to the main interior block, which begins at u=3.6.
  west.wall(1.662,46.5,3.791,8.92,-1.12,2.48);
  west.wall(1.662,31.93,.024,3.791,-1.12,2.48);
  west.wall(45.03,46.5,.024,3.791,-1.12,2.48);
  // Low wing. Its end walls meet the west and east strips at the inside
  // corners of the two reveals. The stone roof itself is the terrace deck.
  f.box(stone,10.72,51.19,4.313,19.2,9.38,8.586);
  f.box(0xa8a69e,10.72,51.19,8.763,19.2,9.38,.314,step);
  west.wall(46.5,55.88,.024,8.48,-1.095,.025);
  south.wall(0,21.44,.024,8.48,-1.095,.025);
  east.wall(1.12,10.5,.024,8.48,-1.095,.025);

  // IMG_104552, from the far utility door towards the fire doors.
  const openings=[[1.69,6.56],[9.16,14.34],[16.81,21.99],[24.46,29.64],
    [31.93,37.47],[39.67,45.03],[47.96,54.52]];
  let last=1.662;
  for(let i=0;i<openings.length;i++){
    const [a,b]=openings[i],x=(a+b)*.5,w=b-a;
    west.wall(last,a,.024,7.88);
    west.bay(a,b);
    if(i===0){
      west.door(x,-1.12,.498,1.31,2.38,false);
      west.stoop(a+.148,b-.148,-1.115,.047,.276);
    }
    if(i>=1&&i<=3)west.window(x,-1.12,.488,3.688,w-.147,5,3);
    if(i<5)west.window(x,-1.12,5.09,7.49,w-.163,5,2);
    if(i===5)west.window(x,-1.12,5.152,7.49,1.95,2,2);
    if(i===6){
      west.window(x,-1.095,6.076,7.469,w-.205,6,2);
      for(const u of [x-.986,x+.986])west.condenser(u);
    }
    last=b;
  }
  west.wall(last,55.88,.024,7.88);
  west.wall(1.662,55.88,7.88,8.92);
  west.cornice(.086,57.162);
  // Narrow intake beside the loading passage and lift call box.
  west.grille(38.55,0,1.356,1.095,1.231);
  const fire=51.24;
  west.stoop(48.078,54.426,-1.089,.076,.276);
  west.door(fire,-1.095,.498,2.176,2.634,true);
  west.box(0xb6ab95,fire-1.93,-.995,1.588,.319,.197,.366,metal);
  west.box(soot,fire-1.93,-.89,1.636,.176,.025,.084);
  west.box(red,fire-2.12,-.965,1.632,.046,.133,.237);
  west.box(0xb8b5a9,fire-1.929,-.941,1.362,.48,.33,.042,metal);
  west.box(red,fire+1.581,-1.033,1.586,.148,.128,.146,metal);
  west.box(0xe5ebe7,fire+.339,-1.067,3.267,.544,.078,.168);
  for(let i=0;i<4;i++)west.box(0x59717a,fire+.189+i*.101,-1.021,3.267,.067,.012,.085);
  west.box(silver,fire+1.963,-1.046,3.583,.418,.115,.404,metal);
  west.line(red,[45.226,.131,.165],[45.226,.131,.98],.057);
  west.line(red,[45.226,.131,.377],[45.226,.401,.377],.046);
  west.line(red,[45.226,.369,.377],[45.226,.425,.377],.078);

  // The blank wall at the back of each deep loading opening faces out
  // towards the west lane, behind the stone-clad front piers.
  for(const [i,a,b] of [[0,31.93,37.47],[1,39.67,45.03]]){
    const mid=(a+b)/2;
    west.box(0x938d85,mid,-3.555,2.035,b-a,.09,3.565);
    west.box(0xb8b5b0,mid,-2.283,3.756,b-a,2.512,.069);
    for(const [x,dir] of [[a,1],[b,-1]]){
      west.box(0xb3ada5,x-dir*.067,-2.32,2.037,.15,2.401,3.556);
      west.box(0x6b6964,x+dir*.015,-2.308,.477,.064,2.48,.184);
    }
    west.stoop(a+.026,b-.026,-3.52,.22,.276);
    west.door(a+1.231,-3.51,.498,i?1.66:1.24,2.421,false,0x676660);
    if(!i){
      west.door(b-.915,-3.51,.498,1.193,2.412,false,0x797873);
      west.box(0x383737,a+1.245,-3.386,1.95,.514,.021,.757);
      west.box(0x8b8d89,a+1.245,-3.365,1.95,.455,.024,.681);
      west.box(0x545656,mid,-3.354,1.747,.354,.349,.256,metal);
      west.box(silver,mid,-3.294,1.586,.498,.458,.04,metal);
      west.line(silver,[mid,-3.396,1.79],[mid,-3.396,3.633],.025);
      west.box(0x855c40,mid,.32,.389,2.09,1.01,.045,solid,.22);
      west.box(0x275d8d,b-.75,-1.671,.771,.921,.638,.771);
      west.box(0x397aba,b-.75,-1.671,1.175,.967,.697,.099);
      for(const offset of [-.267,.267])west.box(frame,b-.75+offset,-1.304,1.12,.062,.051,.188);
    }
    west.box(0x224535,a+1.231,-3.463,2.969,.447,.097,.165);
    west.box(0xcfd9c4,a+1.231,-3.402,2.967,.232,.034,.054);
    for(const v of [-1.465,-2.63]){
      west.line(0x833b34,[a,v,3.524],[b,v,3.524],.063);
      for(let j=0;j<3;j++){
        const x=mid+(j-1)*1.805;
        west.line(ash,[x,v,3.514],[x,v,3.764],.018);
        west.line(ash,[x-.041,v,3.524],[x+.041,v,3.524],.079);
      }
      west.line(0x87362d,[a+.082,v,3.517],[a+.082,v,3.27],.062);
    }
  }
  // Keep the infill behind the centre pier clear of both door recesses.
  west.box(stone,38.57,-2.357,1.906,2.2,2.469,3.765);
  serviceSigns(kit,west);

  // IMG_104531: two paired rows of narrow lights set back from the
  // timber balcony. The hose connections are below the first window.
  for(const [a,b] of [[0,3.49],[10.327,11.167],[18.007,21.44]])
    south.wall(a,b,.024,7.88);
  for(const [a,b] of [[3.49,10.327],[11.167,18.007]]){
    const x=(a+b)/2;
    south.bay(a,b);
    south.window(x,-1.095,1.657,3.022,5.82,6,2);
    south.window(x,-1.095,6.066,7.44,5.82,6,2);
    for(const off of [-1.339,0,1.339])south.condenser(x+off);
  }
  south.wall(0,21.44,7.88,8.92);
  south.cornice(-.221,21.661);
  south.grille(19.224,0,3.072,1.148,1.137);
  for(const x of [6.41,6.944]){
    for(const u of [x-.091,x+.091])south.line(red,[u,-.937,.102],[u,-.937,1.113],.03);
    south.line(red,[x,-1.07,1.113],[x,-.885,1.113],.136);
    south.line(0x696262,[x,-.883,1.113],[x,-.854,1.113],.059);
  }
  south.rail(16.785,21.404,1.07,.156);
  east.rail(-1.061,.85,-.041,.156);
  // Return into the courtyard in IMG_104345 and IMG_104426.
  east.wall(1.12,1.686,.024,7.88);
  east.wall(5.116,6.281,.024,7.88);
  east.wall(9.671,10.5,.024,7.88);
  for(const [a,b] of [[1.686,5.116],[6.281,9.671]]){
    east.bay(a,b);
    east.window((a+b)/2,-1.095,6.088,7.464,b-a-.114,4,2);
  }
  east.stoop(1.729,5.072,-1.099,.083);
  east.door(3.269,-1.095,.372,2.019,2.389,true);
  east.grille(3.269,-1.095,3.309,2.08,.682);
  east.box(0xb18e4f,4.622,-1.043,2.425,.481,.075,.247);
  east.grille(7.96,-1.095,2.827,3.169,1.642);
  east.wall(1.12,10.5,7.88,8.92);
  east.cornice(-.166,10.5);
  // The roof terrace guard is inset from the fascia on all three sides.
  south.rail(1.515,18.452,-1.067,8.92);
  west.rail(46.521,55.933,-1.515,8.92);
  east.rail(1.067,10.479,-2.988,8.92);
}

function serviceSigns(kit,west){
  // The left-pointing arrow and lower yellow row are readable in 104552.
  // Do not supply guessed characters for the blurred first two glyphs.
  const arrow=kit.texture('service_direction',160,410,g=>{
    const paint=g.createLinearGradient(0,0,0,410);
    paint.addColorStop(0,'#d5edf1');paint.addColorStop(1,'#369ed2');
    g.fillStyle=paint;g.fillRect(0,0,160,410);
    g.fillStyle='#4d85a3';
    for(let j=0;j<3;j++)for(let i=0;i<5;i++)g.fillRect(14+27*i,129+j*36,18,11);
    g.fillStyle='#d84934';g.beginPath();
    for(const [x,y] of [[7,315],[76,263],[76,288],[151,288],[151,342],[76,342],[76,367]])g.lineTo(x,y);
    g.closePath();g.fill();
  });
  west.decal(arrow,37.727,.027,2.089,.421,1.095);
  const caution=kit.texture('service_notice',472,384,g=>{
    g.fillStyle='#ab3728';g.fillRect(0,0,472,384);
    g.strokeStyle='#efaf52';g.lineWidth=7;g.strokeRect(10,10,452,364);
    g.fillStyle='#ffe483';
    g.font='bold 101px "Microsoft YaHei",sans-serif';
    g.save();g.scale(1,1.38);
    g.fillText('通道',338,81);
    g.fillText('禁止占用',236,196);
    g.restore();
    g.globalAlpha=.72;
    for(const x of [43,144]){
      for(const y of [58,91,126,153])g.fillRect(x,y,78,8);
      for(const dx of [3,27,61])g.fillRect(x+dx,54,7,109);
    }
  });
  const x=35.25,t=2.24;
  west.box(0x98422d,x,t,.835,.931,.044,.759);
  west.decal(caution,x,t+.025,.835,.921,.749);
  for(const u of [x-.433,x+.433]){
    west.line(0x555650,[u,t,.149],[u,t,1.218],.018);
    west.line(0x535650,[u,t-.339,.153],[u,t+.336,.153],.021);
    for(const dir of [-1,1])west.line(0x666964,[u,t,.376],[u,t+.306*dir,.153],.011);
  }
}
