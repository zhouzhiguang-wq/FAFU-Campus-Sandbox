// Outdoor campus life. The game clock advances only while this walk is active.
(function(app){
'use strict';
const sites={
  gate:['北门',37.22,-333.23,'迎新签到',0,0,6,0,8,5],
  class:['敏学园④东门',211.274,-76.234,'上课',-5,-8,2,14,2,45],
  lunch:['子衿餐厅正门',153.338,98.277,'用餐 · 12 元',47,5,6,0,0,20],
  library:['博文图书馆',78.423,-6.154,'自习',-4,-10,3,12,0,35],
  track:['弘毅田径场东北角',5.46,106.85,'慢跑',-6,-12,16,0,4,25],
  dorm:['鹿鸣苑②门厅',173.442,210.147,'休息',-3,55,9,0,0,90]
};
const team=['gate','library','track'], stats=['饱腹','精力','心情','学业','社交'];
const climate=['晴','多云','小雨'];
const schedule=[[0,'dorm','宿舍休息'],[390,'gate','晨间出发'],[460,'class','前往敏学园'],[680,'lunch','午餐时间'],[810,'library','午后自习'],[990,'track','操场慢跑'],[1110,'lunch','晚餐时间'],[1170,'library','晚间自习'],[1290,'dorm','返回宿舍']];
const day=s=>Math.floor(s.minute/1440);
const dist=(p,id)=>Math.hypot(p.x-sites[id][1],p.z-sites[id][2]);
const limit=(v,max=100)=>Math.min(max,Math.max(0,Number.isFinite(v)?v:0));
const hour=n=>String(Math.floor(n/60)%24).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0');
function fresh(){return {v:1,minute:435,values:[76,88,75,0,0],xp:0,money:60,done:{},badges:[],weather:-1,light:false};}
function restore(raw){
  try{
    const s=JSON.parse(raw);
    if(s?.v!==1||!Array.isArray(s.values)||s.values.length!==5||!s.values.every(Number.isFinite)
      ||!Number.isFinite(s.minute)||s.minute<0||!Number.isFinite(s.xp)||!Number.isFinite(s.money))return fresh();
    const done={};
    for(const id of Object.keys(sites))if(Number.isInteger(s.done?.[id]))done[id]=s.done[id];
    return {...fresh(),minute:limit(s.minute,1e9),values:s.values.map(v=>limit(v)),xp:limit(s.xp,1e8),
      money:limit(s.money,1000),done,light:!!s.light,weather:[-1,0,1,2].includes(s.weather)?s.weather:-1,
      badges:Array.isArray(s.badges)?[...new Set(s.badges.filter(b=>typeof b==='string'&&/^\d+:(gate|library|track)$/.test(b)))].slice(-18):[]};
  }catch{return fresh();}
}
function period(s){
  const m=s.minute%1440;
  const weather=s.weather<0?[0,1,2,1,0,2,0,1][(Math.floor(m/180)+day(s))%8]:s.weather;
  let [,id,name]=schedule.filter(row=>m>=row[0]).pop();
  if(weather===2&&id==='track'){id='library';name='雨天改去自习';}
  return {id,name,weather};
}
function advance(s,minutes,run=false){
  const before=day(s),wet=period(s).weather===2;
  s.minute+=minutes;
  if(day(s)>before)s.money=60;
  const v=s.values;
  v[0]=limit(v[0]-minutes*(run?.085:.047));
  v[1]=limit(v[1]-minutes*(run?.108:.035));
  v[2]=limit(v[2]-minutes*((wet?.025:0)+(v[0]<20||v[1]<20?.065:0)));
}
function action(s,id,p,mode){
  if(!Object.hasOwn(sites,id)||!p||![p.x,p.z,p.y].every(Number.isFinite)||dist(p,id)>20||Math.abs(p.y)>6||mode!=='walk')return '请下车并步行到地点 20 米内';
  if(s.done[id]===day(s))return '今天已经完成';
  if(id==='lunch'&&s.money<12)return '余额不足';
  if(id==='track'&&period(s).weather===2)return '雨天暂停慢跑，推荐图书馆自习';
  if(['track','class','library'].includes(id)&&Math.min(...s.values.slice(0,2))<15)return '先吃饭或休息，恢复到 15 以上';
  const a=sites[id];
  s.done[id]=day(s);
  if(id==='lunch')s.money-=12;
  const xp=id==='gate'?10:20;
  s.xp+=xp;advance(s,a[9]);
  s.values=s.values.map((v,i)=>limit(v+a[4+i]));
  return a[0]+' · 完成，经验 +'+xp;
}
function credit(s,data){
  let count=0;
  for(const stamp of data.stamps||[]){
    if(!team.includes(stamp.spot)||!Number.isInteger(stamp.day))continue;
    const key=stamp.day+':'+stamp.spot;
    if(s.badges.includes(key))continue;
    s.badges.push(key);s.xp+=30;s.values[4]=limit(s.values[4]+12);count++;
  }
  s.badges=s.badges.sort().slice(-18);
  return count;
}
// Build once from the corrected minimap centerlines. Preserve explicit road junctions.
function network(roads){
  const nodes=new Map(),paths=new Map();
  function node(x,z){
    const k=x.toFixed(2)+','+z.toFixed(2);
    if(!nodes.has(k))nodes.set(k,{x,z,links:[]});
    return nodes.get(k);
  }
  for(const {pts,kind} of roads){
    if(kind==='external')continue;
    let prev;
    for(const [x,z] of pts){
      const n=node(x,z);
      if(prev&&prev!==n){
        const len=Math.hypot(x-prev.x,z-prev.z);
        prev.links.push([n,len]);n.links.push([prev,len]);
      }
      prev=n;
    }
  }
  const all=[...nodes.values()];
  const near=id=>all.reduce((a,n)=>!a||dist(n,id)<dist(a,id)?n:a,null);
  function route(start,end){
    const key=start+end;if(paths.has(key))return paths.get(key);
    const first=near(start),last=near(end);
    if(!first||!last)return null;
    const queue=[first],d=new Map([[first,0]]),parent=new Map();
    while(queue.length){
      queue.sort((a,b)=>d.get(b)-d.get(a));
      const n=queue.pop();if(n===last)break;
      for(const [v,w] of n.links){
        const total=d.get(n)+w;
        if(total<(d.get(v)??Infinity)){d.set(v,total);parent.set(v,n);queue.push(v);}
      }
    }
    let line=[];
    if(d.has(last))for(let n=last;n;n=parent.get(n))line.unshift(n);
    if(line.length<2&&last.links.length)line=[last.links[0][0],last];
    const lengths=[0];
    for(let i=1;i<line.length;i++)lengths.push(lengths[i-1]+Math.hypot(line[i].x-line[i-1].x,line[i].z-line[i-1].z));
    const result=lengths.at(-1)>0?{line,lengths,len:lengths.at(-1)}:null;
    paths.set(key,result);return result;
  }
  return route;
}
function sample(path,d){
  const {line,lengths}=path;
  let i=1;while(i<line.length-1&&lengths[i]<d)i++;
  const a=line[i-1],b=line[i],f=(d-lengths[i-1])/(lengths[i]-lengths[i-1]);
  return {x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f,yaw:Math.atan2(a.x-b.x,a.z-b.z)};
}
function people(ctx){
  const route=network(ctx.roads),pool=[],students=[],styles=['teal','orange','purple','blue','red','green'];
  let scene=ctx.scene,phase='',last=-Infinity;
  function reset(){for(const a of pool){a.root.removeFromParent();a.dispose();}pool.length=0;}
  function update(t,s,pos,mode){
    if(s.light||mode!=='walk'){if(pool.length)reset();last=t;return;}
    if(t-last<(ctx.mobile?100:66))return;
    const dt=Math.min(.25,(t-last)/1000);last=t;
    const {id,weather}=period(s),wet=weather===2;
    if(phase!==id){
      phase=id;students.length=0;
      for(const start of Object.keys(sites)){
        if(start===id)continue;
        const path=route(start,id);if(!path)continue;
        const count=Math.min(18,Math.max(2,Math.ceil(path.len/36)));
        for(let i=0;i<count;i++)students.push({path,d:path.len*(i+.25)/count,speed:1.06+(i%5)*.105});
      }
    }
    const nearby=[];
    for(const n of students){
      n.d+=dt*n.speed*(wet?1.32:1);
      if(n.d>n.path.len+8)n.d=0;
      if(n.d>=n.path.len)continue;
      const p=sample(n.path,n.d),range=Math.hypot(pos.x-p.x,pos.z-p.z);
      if(range<(ctx.mobile?40:62)&&range>1.1)nearby.push({...p,range,n});
    }
    nearby.sort((a,b)=>a.range-b.range);
    const visible=[];
    for(const p of nearby){
      if(visible.length>=(ctx.mobile?3:6))break;
      if(visible.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<1.5))continue;
      p.y=ctx.floor(p.x,p.z);
      if(!Number.isFinite(p.y))continue;
      visible.push(p);
    }
    for(const a of pool){a.root.visible=false;if(!visible.some(p=>p.n===a.student))a.student=null;}
    for(const p of visible){
      let a=pool.find(b=>b.student===p.n)||pool.find(b=>!b.student);
      if(!a){a=ctx.avatar(styles[pool.length]);pool.push(a);scene.add(a.root);}
      a.student=p.n;a.root.visible=true;
      a.root.position.set(p.x,p.y,p.z);a.root.rotation.y=p.yaw;
      a.animate(dt,p.n.speed*(wet?1.32:1),false,'walk');
      a.umbrella.visible=wet;
    }
  }
  return {update,reset,move(next){scene=next;for(const a of pool)scene.add(a.root);}};
}
function attach(ctx){
  const {multi}=ctx,npcs=people(ctx);
  const node=(tag,text='',parent)=>{const n=document.createElement(tag);n.textContent=text;parent?.append(n);return n;};
  const hud=document.getElementById('walk-hud'),rain=node('div','',hud);
  rain.className='life-sky';rain.hidden=true;
  const toggle=node('button','校园生活 · L',hud);toggle.className='life-entry';
  const compass=node('div','',hud);compass.className='life-compass';compass.hidden=true;
  const arrow=node('b','↑',compass),guide=node('span','',compass);
  const panel=node('section','',hud);panel.className='life-book';panel.hidden=true;
  panel.setAttribute('aria-label','校园生活');
  const header=node('header','',panel),title=node('strong','校园生活',header),close=node('button','关闭',header);
  const level=node('div','',panel),clock=node('p','',panel),weather=node('select','',panel);
  weather.setAttribute('aria-label','模拟天气');
  for(const label of ['自动天气',...climate])node('option',label,weather);
  const low=node('button','',panel);
  const meters=node('div','',panel);meters.className='life-stats';
  const bars=stats.map(label=>{const row=node('label',label,meters);const bar=node('meter','',row);bar.max=100;
    return [bar,node('span','',row)];});
  const note=node('p','',panel);note.setAttribute('role','status');
  node('h3','今天去哪儿',panel);
  const list=Object.keys(sites).map(id=>{
    const row=node('div','',panel);row.className='life-row';
    const name=node('span',sites[id][0],row),distance=node('small','',name),button=node('button','',row);
    button.onclick=()=>{
      if(!pos)return;
      if(dist(pos,id)>20){target=target===id?null:id;show(false);return;}
      note.textContent=action(s,id,pos,mode);save();paint();
    };
    return {id,distance,button};
  });
  node('h3','双人同行 · 每站 +30 经验',panel);
  const teamText=node('p','',panel),teamButton=node('button','',panel);
  const info=node('p','',panel);
  node('small','模拟时间每秒前进 1 分钟。生活活动按模拟日刷新，双人任务按北京时间零点刷新。方向为直线方位，请沿道路通行。',panel);
  const storage=node('small','',panel);
  let key='',s,pos,mode,yaw=0,time=0,lastPaint=-Infinity,lastSave=0,target=null,alive=true,
      stampDay=null,pending='',deadline=0,ready=false,requesting=false,version=0;
  function save(){
    if(!s)return;
    try{localStorage.setItem(key,JSON.stringify(s));storage.textContent='已保存到此浏览器 · '+(key.endsWith(':solo')?'单人':'联机角色');}
    catch{storage.textContent='浏览器存储不可用，进度仅保留到本次退出';}
  }
  function switchSave(){
    const next='fafu:life:v1:'+(multi?.identity||'solo');
    if(next===key)return;
    save();key=next;version++;ready=false;pending='';requesting=false;stampDay=null;
    let raw;try{raw=localStorage.getItem(key);}catch{}
    s=restore(raw);target=null;weather.selectedIndex=s.weather+1;
    note.textContent='靠近地点 20 米内可互动，点击「看方向」可查看方位。';save();
  }
  function show(v){
    panel.hidden=!v;toggle.setAttribute('aria-expanded',String(v));
    if(v){ctx.onOpen();paint();close.focus();}else toggle.focus({preventScroll:true});
  }
  const hide=()=>show(false);
  app.close=hide;toggle.onclick=()=>{if(!multi?.open)show(panel.hidden);};close.onclick=hide;
  panel.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'||(e.code==='KeyL'&&!e.repeat))hide();});
  low.onclick=()=>{s.light=!s.light;save();paint();};
  weather.onchange=()=>{s.weather=weather.selectedIndex-1;save();paint();};
  function receive(data){
    if(!alive||!multi?.ready||!data||!Number.isInteger(data.day)||!Array.isArray(data.stamps))return;
    stampDay=data.day;
    if(credit(s,data)){note.textContent='双人同行完成，已收下纪念章和经验。';save();}
    if(s.badges.includes(stampDay+':'+pending))pending='';
    paint();
  }
  multi?.subscribe?.(receive);
  async function request(data){
    if(requesting||!multi?.ready)return;
    const rev=version;requesting=true;
    try{
      const result=await multi.check(data);
      if(!alive||rev!==version)return;
      if(result.waiting){pending=data.spot;deadline=performance.now()+30000;}
      if(data?.cancel)pending='';
      receive(result);
    }catch(e){if(alive&&rev===version)note.textContent='双人任务 · '+e.message;}
    finally{if(alive&&rev===version){requesting=false;paint();}}
  }
  const here=()=>pos&&team.find(id=>dist(pos,id)<=20);
  teamButton.onclick=()=>{
    if(!multi?.ready){hide();multi?.toggle();return;}
    if(pending){request({cancel:true});return;}
    if(here())request({spot:here()});
  };
  function paint(){
    const {weather:w,name}=period(s);
    const now=hour(s.minute),date='第 '+(day(s)+1)+' 天';
    rain.hidden=s.light||w===0;rain.dataset.sky=String(w);
    toggle.textContent='生活 · L  '+now+' '+climate[w];
    if(target&&pos){
      const a=sites[target],d=dist(pos,target);
      arrow.style.transform='rotate('+(yaw-Math.atan2(pos.x-a[1],pos.z-a[2]))+'rad)';
      guide.textContent=a[0]+' · '+(d<=20?'已到，可打开生活面板':Math.ceil(d)+' 米');
    }
    compass.hidden=!target||!panel.hidden;
    if(panel.hidden)return;
    title.textContent=date+'  '+now+'  '+climate[w];
    level.textContent='Lv.'+(1+Math.floor(s.xp/100))+'　经验 '+s.xp+'　生活费 ¥'+s.money+'　纪念章 '+s.badges.length;
    clock.textContent='同学日程 · '+name+(w===2?'，撑伞快走':'');
    low.textContent=s.light?'恢复行人和天气特效':'省电 · 关闭行人和特效';
    bars.forEach(([bar,label],i)=>{bar.value=Math.round(s.values[i]);label.textContent=String(bar.value);});
    for(const {id,distance,button} of list){
      const d=pos?dist(pos,id):Infinity,done=s.done[id]===day(s);
      distance.textContent=(d===Infinity?'定位中':Math.ceil(d)+' 米')+' · '+sites[id][3];
      button.disabled=done||!pos;
      button.textContent=done?'已完成':d>20?(target===id?'取消指引':'看方向'):sites[id][3];
    }
    if(pending&&performance.now()>=deadline)pending='';
    const spot=here();
    teamText.textContent=team.map(id=>sites[id][0]+(s.badges.includes(stampDay+':'+id)?' ✓':'')).join(' / ');
    info.textContent=multi?.ready?'两人步行到同一站，相距 12 米内，各自点击打卡。等待 30 秒。':'需连接同一个支持任务的联机服务。';
    teamButton.disabled=!!multi?.ready&&(requesting||(!pending&&(!spot||mode!=='walk'||s.badges.includes(stampDay+':'+spot))));
    teamButton.textContent=!multi?.ready?'打开多人校园':pending?'取消等待 · '+Math.ceil((deadline-performance.now())/1000)+' 秒':spot?'在本站打卡':'请先前往任一站点';
  }
  switchSave();
  const flush=()=>save();window.addEventListener('pagehide',flush);
  return {
    get open(){return !panel.hidden;},toggle:toggle.onclick,move:npcs.move,
    update(p,k,t,m,speed){
      switchSave();pos=p;mode=m;yaw=k;
      if(multi?.ready&&!ready){ready=true;request();}
      if(!multi?.ready&&ready){ready=false;pending='';version++;requesting=false;}
      if(time&&!document.hidden)advance(s,limit((t-time)/1000,1),m==='walk'&&speed>3);
      time=t;
      if(!document.hidden)npcs.update(t,s,p,m);
      if(t-lastPaint>330){paint();lastPaint=t;}
      if(t-lastSave>10000){save();lastSave=t;}
    },
    dispose(){
      alive=false;save();window.removeEventListener('pagehide',flush);multi?.subscribe?.(null);
      if(app.close===hide)delete app.close;
      npcs.reset();for(const n of [rain,toggle,compass,panel])n.remove();
    }
  };
}
Object.assign(app,{attach,fresh,restore,advance,action,period,credit,network,sample,people,sites});
})(window.CampusLife={});
