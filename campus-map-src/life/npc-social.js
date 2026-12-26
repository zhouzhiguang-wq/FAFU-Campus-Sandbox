(function(app){
'use strict';
const lin='npc-lin', ids=[lin,'npc-chen','npc-wang'];
const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
function restore(raw){
  const data={v:1,guide:'idle',people:{}};
  if(raw?.v!==1)raw=null;
  if(['active','done'].includes(raw?.guide))data.guide=raw.guide;
  for(const id of ids){
    const r=raw?.people?.[id];
    data.people[id]={meetings:count(r?.meetings),affinity:count(r?.affinity),
      day:Number.isSafeInteger(r?.day)&&r.day>=0?r.day:-1,
      last:typeof r?.last==='string'?r.last.slice(0,48):''};
  }
  return data;
}
// A calls this before replacing relations in the same profile save.
function reward(previous,next){
  return previous?.guide==='active'&&next?.guide==='done'?20:0;
}
function attach(ctx){
  const npc=ctx.world, lines=globalThis.CampusNPCDialogue;
  const win=ctx.window||window, doc=win.document;
  function el(parent,tag,label,cls){
    const e=doc.createElement(tag);
    if(cls)e.className=cls;
    if(label)e.textContent=label;
    parent.appendChild(e);
    return e;
  }
  const root=el(ctx.hud||doc.body,'div','','npc-social'), bar=el(root,'div','','npc-bar');
  const prompt=el(bar,'button'), status=el(bar,'aside'), cancel=el(bar,'button','取消带路');
  const retry=el(bar,'button','重试路线');
  retry.hidden=true;
  retry.onclick=()=>{
    if(following&&npc.retryGuide?.(lin)){retry.hidden=true;tell('已重新规划路线');}
    else tell('暂时无法通过，可取消后再试。');
  };
  const modal=el(root,'section'), card=el(modal,'article');
  const title=el(card,'strong'), detail=el(card,'small'), body=el(card,'p');
  const greet=el(card,'button','打招呼'), topic=el(card,'button'), leave=el(card,'button','结束对话');
  card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');
  status.setAttribute('role','status');body.setAttribute('aria-live','polite');
  root.hidden=modal.hidden=prompt.hidden=status.hidden=cancel.hidden=true;
  let frame,profile=ctx.profileId,data=restore(ctx.data),pending,target='',previous,following=false,dead=false,reply='',notice='',until=0;
  function save(xp=0){
    const ok=ctx.saveSocial(profile,restore(data),xp);
    if(ok===false)tell('保存失败，本次进度可能无法恢复。');
    return ok!==false;
  }
  function tell(s){notice=s;until=Date.now()+4500;refresh();}
  function near(){
    const n=npc.nearby();
    return n&&ids.includes(n.id)&&n.canTalk!==false&&n.talkable!==false&&n.distance<=3?n.id:'';
  }
  function dialogue(){
    const d=lines[target];
    return d.rain&&frame.weather===2?d.rain:d;
  }
  function paint(){
    const r=data.people[target],d=dialogue(),isLin=target===lin;
    title.textContent=lines[target].name;
    card.setAttribute('aria-label','与'+title.textContent+'对话');
    detail.textContent='见面 '+r.meetings+' 次 · 好感 '+r.affinity+(r.last?' · 上次'+r.last:'');
    body.textContent=reply||(isLin&&data.guide==='done'?d.reply:d.greeting);
    topic.hidden=isLin&&data.guide==='done';
    topic.textContent=isLin&&data.guide==='active'?(following?'继续同行':'恢复带路'):d.topic;
    greet.textContent=r.day===frame.day?'再打个招呼':'打招呼 +2';
  }
  function refresh(){
    if(dead||root.hidden)return;
    const id=target?'':near(),active=data.guide==='active';
    prompt.hidden=!id;cancel.hidden=!!target||!active;
    const label=id?'E · 与'+lines[id].name+'交谈':'';
    if(prompt.textContent!==label)prompt.textContent=label;
    const msg=Date.now()<until?notice:active?(following?'跟随林同学到博文图书馆':'找到林同学，恢复带路'):'';
    status.hidden=!!target||!msg;
    if(status.textContent!==msg)status.textContent=msg;
  }
  function close(){
    if(!target)return;
    const id=target;
    target='';modal.hidden=true;
    npc.endTalk(id);
    ctx.setInputLocked?.(false);
    previous?.focus?.({preventScroll:true});previous=null;
    refresh();
  }
  function start(){
    if(dead||root.hidden||target)return;
    const id=near();
    if(!id||!npc.beginTalk(id))return;
    target=id;reply='';previous=doc.activeElement;
    ctx.onOpen?.();ctx.setInputLocked?.(true);
    data.people[id].meetings++;save();
    modal.hidden=false;paint();refresh();greet.focus();
  }
  prompt.onclick=start;leave.onclick=close;
  greet.onclick=()=>{
    if(!target)return;
    const r=data.people[target];
    if(r.day!==frame.day){
      r.day=frame.day;r.affinity+=2;save();
      reply='你好呀！今天第一次打招呼，好感 +2。';
    }else reply='又见面啦！今天已经打过招呼了。';
    paint();
  };
  topic.onclick=()=>{
    if(!target)return;
    const d=dialogue();
    if(target!==lin){
      data.people[target].last=d.activity;reply=d.reply;save();paint();return;
    }
    if(data.guide==='done')return;
    // B requires the conversation to still own Lin when guideTo starts.
    if(!following&&!npc.guideTo(lin,'library')){
      close();return tell('暂时无法带路，请靠近林同学再试。');
    }
    close();
    following=true;data.guide='active';notice='';save();refresh();
  };
  function stop(){
    pending=null;retry.hidden=true;
    if(following){following=false;npc.cancelGuide?.(lin);}
  }
  cancel.onclick=()=>{
    if(data.guide!=='active')return;
    stop();data.guide='idle';if(save())tell('已取消，可以重新邀请。');
  };
  function arrived(id,siteId,pos){
    if(dead||!following||id!==lin||siteId!=='library'||data.guide!=='active')return false;
    const [_,x,z]=ctx.sites?.library??['',78.423,-6.154];
    const at=p=>p&&Math.hypot(p.x-x,p.z-z)<=3&&Math.abs(p.y??0)<=6;
    if(!at(frame.pos)||!(pos===verified||at(pos)))return false;
    retry.hidden=true;
    pending=null;following=false;data.guide='done';
    const r=data.people[lin];r.affinity+=8;r.last=lines[lin].activity;
    const saved=save(20);close();
    if(saved)tell('抵达博文图书馆 · 好感 +8 · 经验 +20');
    return true;
  }
  function update(input){
    const f={...input,profileId:input.profileId??ctx.profileId,pos:input.position??input.pos,
      day:input.day??Math.floor(input.minute/1440)};
    if(dead)return;
    const change=profile!==f.profileId,scene=frame?.scene!==f.scene;
    const blocked=f.mode!=='walk'||f.disabled||f.light||f.blocked||!f.profileId;
    if(change||scene||blocked){close();stop();notice='';}
    // Opening the weather or navigation panel hides prompts without cancelling a walk.
    else if(f.menuOpen)close();
    if(change){profile=f.profileId;data=restore(f.social);}
    const repaint=frame?.weather!==f.weather||frame?.day!==f.day;
    frame=f;root.hidden=blocked||!!f.menuOpen;
    if(blocked)return;
    if(pending){const pos=pending;pending=null;arrived(lin,'library',pos);}
    if(target){
      const n=npc.nearby();
      if(!n||n.id!==target||n.distance>4||n.visible===false)close();
      else if(repaint){reply='';paint();}
    }
    refresh();
  }
  function key(e){
    if(dead||root.hidden)return;
    const down=e.type==='keydown';
    if(!target){
      if(!down||e.repeat||e.code!=='KeyE'||e.altKey||e.ctrlKey||e.metaKey||
          e.target?.isContentEditable||e.target?.closest?.('input,textarea,select,[contenteditable]')||!near())return;
      start();
      if(!target)return;
    }else{
      if(down&&!e.repeat&&(e.code==='Escape'||e.code==='KeyE'))close();
      if(down&&e.code==='Tab'){
        const buttons=[greet,topic,leave].filter(b=>!b.hidden);
        buttons[(buttons.indexOf(doc.activeElement)+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus();
      }
    }
    e.stopImmediatePropagation();
    if(!['Enter','Space'].includes(e.code))e.preventDefault();
  }
  for(const type of ['keydown','keyup'])win.addEventListener(type,key,true);
  // The world ticks first. Validate against the player's position in this same tick.
  const verified=Symbol('world checked both positions');
  function onEvent(d){
    if(dead||!d)return;
    if(d.type==='talkEnded'&&target===d.id){close();return;}
    if(!following||d.id!==lin||d.siteId!=='library')return;
    switch(d.type){
      case 'arrived': pending=d.position??d.npcPosition??d.pos??verified;break;
      case 'blocked': retry.hidden=false;tell('路线受阻，可重试或取消。');break;
      case 'waiting': tell('林同学正在等你，请走近一点。');break;
      case 'resumed': notice='';break;
      case 'cancelled': following=false;stop();refresh();break;
    }
  }
  const types=['arrived','talkEnded','blocked','waiting','resumed','cancelled'];
  const receive=e=>onEvent({...e.detail,type:e.type});
  for(const type of types)ctx.events?.addEventListener(type,receive);
  function dispose(){
    if(dead)return;
    for(const type of types)ctx.events?.removeEventListener(type,receive);
    dead=true;close();stop();root.remove();
    for(const type of ['keydown','keyup'])win.removeEventListener(type,key,true);
  }
  return {update,close,onEvent,interact(){if(target)close();else start();return !!target;},arrived,dispose,get open(){return !!target;}};
}
Object.assign(app,{attach,restore,reward});
})(globalThis.CampusNpcSocial={});
