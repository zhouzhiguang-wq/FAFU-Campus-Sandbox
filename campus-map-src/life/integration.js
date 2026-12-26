// Small controller shared by both entry points. Life resources are loaded on first use only.
(function(){
'use strict';
const loaded=new Map();
function resource(url){
  if(!loaded.has(url)){
    const css=url.includes('.css?'),el=document.createElement(css?'link':'script');
    const pending=new Promise((resolve,reject)=>{
      const timer=setTimeout(fail,15000);
      function fail(){clearTimeout(timer);loaded.delete(url);el.remove();reject(Error('资源加载失败'));}
      el.onerror=fail;el.onload=()=>{clearTimeout(timer);resolve();};
      if(css){el.rel='stylesheet';el.href=url;}else{el.async=false;el.src=url;}
      document.head.append(el);
    });
    loaded.set(url,pending);
  }
  return loaded.get(url);
}
function summary(samples){
  if(!samples.length)return null;
  const ordered=samples.slice().sort((a,b)=>a-b);
  const n=ordered.length;
  return {frames:n,medianFPS:+(1000/((ordered[(n-1)>>1]+ordered[n>>1])/2)).toFixed(1),
    p95ms:+ordered[Math.ceil(.95*n)-1].toFixed(1),slowFrames:ordered.filter(v=>v>50).length};
}
function meter(){
  let last=null,mode='',next=0,live=[],start=null,records=[],end=null,report=null;
  function gap(){last=null;live=[];next=0;}
  function cancel(){start=null;records=[];end=null;gap();}
  return {
    gap,cancel,
    begin(){cancel();report=null;start=-1;},
    get measuring(){return start!==null;},
    get result(){return report;},
    frame(t,kind,count,pressure){
      if(start===-1){start=t;end=start+60000;}
      if(mode!==kind){mode=kind;gap();}
      if(last!==null&&t>last){
        const dt=t-last;live.push(dt);
        if(start!==null)records.push([kind,dt,count,pressure]);
      }
      last=t;
      if(start!==null&&t>=end){
        const modes=[...new Set(records.map(r=>r[0]))];
        report={elapsedMs:Math.round(t-start),byMode:Object.fromEntries(modes.map(m=>[m,summary(records.filter(r=>r[0]===m).map(r=>r[1]))])),
          maxNPC:records.reduce((n,r)=>Math.max(n,r[2]),0),peakPressure:records.reduce((n,r)=>Math.max(n,r[3]),0)};
        start=null;records=[];next=0;
      }
      if(t<next)return null;
      next=t+500;
      const elapsed=live.reduce((sum,v)=>sum+v,0);
      const stat=elapsed?Math.round(1000*live.length/elapsed)+' FPS · '+(elapsed/live.length).toFixed(1)+' ms':'采样中';
      live=[];
      return kind+'　'+stat+'　NPC '+count+(start===null?'':'　'+Math.ceil((end-t)/1000)+' 秒');
    }
  };
}
function attach(ctx){
  const {hud,multi,assist}=ctx;
  const root=document.createElement('div');root.className='campus-tools';hud.append(root);
  function button(name){
    const b=document.createElement('button');b.type='button';b.textContent=name;root.append(b);return b;
  }
  const entry=button('生活 L'),perf=button('性能 P'),readout=button('采样中'),record=button('测 60 秒'),download=button('导出结果');
  readout.className='frame-summary';readout.title='关闭性能监测';
  const stats=meter();
  let life=null,active=false,busy=false,alive=true,epoch=0,quality=0,session='',lastLight=false;
  const scripts=window.campusLifeFiles;
  function display(on){
    active=on;perf.setAttribute('aria-pressed',String(on));
    readout.hidden=record.hidden=!on;download.hidden=!on||!stats.result;
    if(!on)stats.cancel();
    else stats.gap();
    record.textContent='测 60 秒';
  }
  display(false);
  perf.onclick=()=>display(!active);readout.onclick=()=>display(false);
  function cancel(){
    stats.cancel();record.textContent='测 60 秒';
    if(active)readout.textContent='采样中';
  }
  record.onclick=()=>{
    if(stats.measuring){cancel();return;}
    session=life?(life.light?'省电':'生活'):'漫游';
    stats.begin();record.textContent='取消测量';download.hidden=true;
  };
  download.onclick=()=>{
    if(!stats.result)return;
    const file={mode:session,width:innerWidth,height:innerHeight,pixelRatio:devicePixelRatio,...stats.result};
    const url=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='校园性能-'+session+'-'+Date.now()+'.json';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),5000);
  };
  function stop(){
    ++epoch;busy=false;cancel();
    const old=life;life=null;
    try{old?.dispose();}finally{entry.textContent='生活 L';entry.setAttribute('aria-pressed','false');}
  }
  async function launch(open=true){
    if(!alive||busy||multi?.open||assist?.open)return;
    if(life){life.toggle();return;}
    const ticket=++epoch;busy=true;entry.textContent='载入中';
    try{
      await Promise.all(scripts.map(resource));
      if(!alive||epoch!==ticket)return;
      life=window.CampusLife.attach({...ctx,stop,navOpen:()=>assist?.open,pressure:()=>quality});
      lastLight=life.light;cancel();
      entry.textContent='日程 L';entry.setAttribute('aria-pressed','true');
      if(open&&!multi?.open&&!assist?.open)life.toggle();
      ctx.wake();
    }catch(error){
      if(!alive||epoch!==ticket)return;
      stop();entry.textContent='重试生活';ctx.message('生活模块加载失败，漫游仍可使用');
      console.warn('Campus life',error);
    }finally{if(epoch===ticket)busy=false;}
  }
  entry.onclick=()=>launch();
  document.addEventListener('visibilitychange',cancel);
  if(window.campusBoot.openLife){window.campusBoot.openLife=false;launch(false);}
  return {
    key(e){
      if(e.ctrlKey||e.metaKey||e.altKey||e.target?.matches?.('input,textarea,select,[contenteditable=true]'))return false;
      if(e.code==='KeyP'){if(!e.repeat)perf.onclick();return true;}
      if(e.code==='KeyL'){if(!e.repeat)launch();return true;}
      if(life?.open){if(e.code==='Escape')window.CampusLife.close?.();return true;}
      return e.code==='KeyE'&&!e.repeat&&life?.interact();
    },
    move(next){ctx.scene=next;life?.move(next);},
    update(pos,yaw,t,mode,speed,pressure){
      quality=pressure;
      if(life){
        try{
          life.update(pos,yaw,t,mode,speed);
          if(lastLight!==life.light){lastLight=life.light;cancel();}
        }catch(error){console.warn('Campus life',error);stop();ctx.message('生活模式已暂停，已恢复普通漫游');}
      }
      if(!active||document.hidden)return;
      const kind=mode==='car'?(speed>.05?'驾车':'停车'):speed>.05?'步行':'静止';
      const line=stats.frame(t,kind,life?.count||0,pressure);
      if(line){
        readout.textContent=line;
        if(stats.result){download.hidden=false;record.textContent='再测一次';}
      }
    },
    dispose(){alive=false;stop();root.remove();document.removeEventListener('visibilitychange',cancel);}
  };
}
window.CampusIntegration={attach,meter,summary};
})();
