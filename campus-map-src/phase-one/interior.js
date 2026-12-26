(() => {
  'use strict';
  const canvas=document.querySelector('#scene'), ctx=canvas.getContext('2d');
  const room=document.querySelector('#room'), prompt=document.querySelector('#prompt'), message=document.querySelector('#message');
  const maps={
    library:[
      '####################',
      '#..................#',
      '#..BBBB..BBBB..BB..#',
      '#..................#',
      '#..BBBB..BBBB..BB..#',
      '#..................#',
      '#..SS....SS....SS..#',
      '#..................#',
      '#..SS....SS....SS..#',
      '#..................#',
      '#.....DD...........#',
      '####################'
    ],
    dining:[
      '####################',
      '#..CCCCCCCCCCCCCC..#',
      '#..................#',
      '#..TT....TT....TT..#',
      '#..................#',
      '#..TT....TT....TT..#',
      '#..................#',
      '#..TT....TT....TT..#',
      '#..................#',
      '#..SS....SS....SS..#',
      '#..................#',
      '####################'
    ]
  };
  const styles={
    '#':{color:[192,204,190],height:1.65},
    B:{color:[119,79,48],height:1.38},
    S:{color:[64,128,112],height:.52},
    D:{color:[128,102,70],height:.7},
    C:{color:[172,119,64],height:.95},
    T:{color:[147,101,61],height:.77}
  };
  let map, x,y,angle,active,drag=null,dirty=true,frame=0,used=new Set();
  const keys=new Set(), touchKeys=new Set();
  function reset(){
    map=maps[room.value]; x=9.5;y=9.3;angle=-Math.PI/2;active=null;used.clear();dirty=true;
    message.textContent='使用 WASD 移动，鼠标拖动或方向键转向，E 互动。';
  }
  function cell(a,b){return (map[Math.floor(b)]||'')[Math.floor(a)]||'#';}
  function free(a,b){const r=.18;return [[r,r],[r,-r],[-r,r],[-r,-r]].every(([u,v])=>cell(a+u,b+v)==='.');}
  function interact(){
    if(!active)return;
    const {type,id}=active;
    const texts={B:'查看书架，阅读进度已记录。',S:'坐下休息，精力恢复。',D:'开始自习，学习进度已记录。',C:'领取一份模拟餐食。',T:'在餐桌旁用餐。'};
    used.add(id);message.textContent=texts[type]+' 已体验 '+used.size+' 处设施。';dirty=true;
  }
  function nearby(){
    let best=null, distance=1.7;
    for(let row=Math.max(0,Math.floor(y)-2);row<=Math.min(map.length-1,Math.floor(y)+2);row++)
      for(let col=Math.max(0,Math.floor(x)-2);col<Math.min(map[row].length,Math.floor(x)+3);col++){
        const type=map[row][col];if(!'BSDCT'.includes(type))continue;
        const d=Math.hypot(col+.5-x,row+.5-y);
        if(d<distance){distance=d;best={type,id:col+','+row};}
      }
    return best;
  }
  function render(){
    const ratio=Math.min(devicePixelRatio||1,1.25);
    const w=Math.min(1100,Math.round(canvas.clientWidth*ratio)),h=Math.round(canvas.clientHeight*ratio);
    if(!w||!h)return;
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    const horizon=h*.48, sky=ctx.createLinearGradient(0,0,0,horizon);
    sky.addColorStop(0,'#7e9b91');sky.addColorStop(1,'#d6dfcf');ctx.fillStyle=sky;ctx.fillRect(0,0,w,horizon);
    const floor=ctx.createLinearGradient(0,horizon,0,h);
    floor.addColorStop(0,'#b8b7a5');floor.addColorStop(1,'#746e60');ctx.fillStyle=floor;ctx.fillRect(0,horizon,w,h-horizon);
    const f=w/(2*Math.tan(Math.PI/6)), dirX=Math.cos(angle),dirY=Math.sin(angle);
    const stride=w>700?2:3;
    for(let sx=0;sx<w;sx+=stride){
      const plane=(sx+stride*.5-w*.5)/f, dx=dirX-dirY*plane,dy=dirY+dirX*plane;
      let mx=Math.floor(x),my=Math.floor(y), ddx=Math.abs(1/(dx||1e-12)),ddy=Math.abs(1/(dy||1e-12));
      const stepX=dx<0?-1:1,stepY=dy<0?-1:1;
      let sideX=(dx<0?x-mx:mx+1-x)*ddx,sideY=(dy<0?y-my:my+1-y)*ddy,side=0,type='#',front=null;
      for(let n=0;n<48;n++){
        if(sideX<sideY){sideX+=ddx;mx+=stepX;side=0;}else{sideY+=ddy;my+=stepY;side=1;}
        type=cell(mx,my);
        const distance=Math.max(.05,side===0?sideX-ddx:sideY-ddy);
        if(type==='#')break;
        if(type!=='.'&&!front)front={type,distance,side};
      }
      const wallDist=Math.max(.05,side===0?sideX-ddx:sideY-ddy);
      const wallBottom=horizon+f*.95/wallDist,wallTop=wallBottom-f*styles['#'].height/wallDist;
      const wallShade=Math.max(.35,1-wallDist*.035)*(side?.82:1);
      ctx.fillStyle='rgb('+styles['#'].color.map(v=>Math.round(v*wallShade)).join(',')+')';
      ctx.fillRect(sx,wallTop,stride+1,wallBottom-wallTop);
      if(!front)continue;
      type=front.type;side=front.side;
      const dist=front.distance, style=styles[type]||styles['#'];
      const eye=.95, bottom=horizon+f*eye/dist, top=bottom-f*style.height/dist;
      let hit=side===0?y+dist*dy:x+dist*dx;hit-=Math.floor(hit);
      const stripe=type==='B'&&((hit*9)%1<.12)? .62 : type==='#'&&hit>.94?.82:1;
      const shade=Math.max(.35,1-dist*.035)*(side?.82:1)*stripe;
      const [r,g,b]=style.color.map(v=>Math.round(v*shade));
      ctx.fillStyle='rgb('+r+','+g+','+b+')';ctx.fillRect(sx,top,stride+1,bottom-top);
      if(type==='B'){
        ctx.fillStyle='rgba(55,35,20,.55)';
        for(let k=1;k<=3;k++)ctx.fillRect(sx,bottom-(bottom-top)*k/4,stride+1,Math.max(1,(bottom-top)*.025));
      }
    }
    ctx.fillStyle='#ffffffaa';ctx.fillRect(w/2-5,horizon,10,1);ctx.fillRect(w/2,horizon-5,1,10);
  }
  function down(k){return keys.has(k)||touchKeys.has(k);}
  let previous=0;
  function tick(t){
    const dt=Math.min(.05,(t-previous)/1000||0);previous=t;
    const turn=(Number(down('arrowright')||down('right'))-Number(down('arrowleft')||down('left')))*dt*2;
    if(turn){angle+=turn;dirty=true;}
    const move=Number(down('w')||down('forward')||down('arrowup'))-Number(down('s')||down('back')||down('arrowdown'));
    const strafe=Number(down('d'))-Number(down('a'));
    if(move||strafe){
      const nx=x+(Math.cos(angle)*move-Math.sin(angle)*strafe)*dt*2.6;
      const ny=y+(Math.sin(angle)*move+Math.cos(angle)*strafe)*dt*2.6;
      if(free(nx,y))x=nx;if(free(x,ny))y=ny;dirty=true;
    }
    if(dirty||frame%60===0){
      render();active=nearby();
      const names={B:'书架',S:'座椅',D:'自习桌',C:'取餐窗口',T:'餐桌'};
      const text=active?'E · '+names[active.type]:'靠近设施后互动';
      if(prompt.textContent!==text)prompt.textContent=text;
      dirty=false;
    }
    frame++;requestAnimationFrame(tick);
  }
  addEventListener('keydown',e=>{
    if(e.target===room)return;
    const k=e.key.toLowerCase();if(['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown','e'].includes(k)){
      e.preventDefault();keys.add(k);if(k==='e'&&!e.repeat)interact();
    }
  });
  addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
  addEventListener('blur',()=>{keys.clear();touchKeys.clear();});
  canvas.addEventListener('pointerdown',e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(drag===null)return;angle+=(e.clientX-drag)*.006;drag=e.clientX;dirty=true;});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>{drag=null;});
  document.querySelectorAll('[data-key]').forEach(b=>{
    const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touchKeys.add(k);});
    for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>touchKeys.delete(k));
  });
  document.querySelector('#use').onclick=interact;document.querySelector('#reset').onclick=reset;
  room.onchange=reset;addEventListener('resize',()=>{dirty=true;});
  const requested=new URLSearchParams(location.search).get('room');if(requested in maps)room.value=requested;
  reset();requestAnimationFrame(tick);
})();
