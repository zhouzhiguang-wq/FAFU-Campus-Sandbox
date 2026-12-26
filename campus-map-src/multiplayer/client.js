window.CampusMultiplayer={
  attach({scene,createAvatar,wake,onOpen,teleport}) {
    const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
    const button=text=>{const n=el('button',text);n.type='button';return n;};
    const root=el('div');root.className='multi-ui';
    const toggle=button('多人校园 · H'),panel=el('section');panel.hidden=true;
    const close=button('关闭'),title=el('strong','多人校园'),status=el('p','尚未连接');
    status.setAttribute('role','status');
    const endpoint=el('input');endpoint.type='url';endpoint.placeholder='联机服务 HTTPS 地址';endpoint.setAttribute('aria-label','联机服务地址');
    const name=el('input');name.maxLength=20;name.placeholder='角色昵称';name.setAttribute('aria-label','角色昵称');
    const style=el('select');style.setAttribute('aria-label','服装风格');
    for(const [value,label] of [['teal','自习生 · 青绿校园装'],['blue','运动生 · 蓝色运动装'],['orange','摄影生 · 橙色休闲装'],['purple','艺术生 · 紫色校园装'],['green','园艺生 · 绿色户外装'],['red','社团生 · 红色运动装']]){
      const o=el('option',label);o.value=value;style.append(o);
    }
    const connect=button('加入校园'),disconnect=button('断开连接'),save=button('保存形象');
    const profile=el('div');profile.append(endpoint,name,style,connect,disconnect,save);
    const social=el('div'),code=el('p'),friendCode=el('input');friendCode.placeholder='输入好友码';friendCode.maxLength=8;friendCode.setAttribute('aria-label','好友码');
    const add=button('申请好友'),friends=el('div');
    social.append(code,friendCode,add,friends);
    const chat=el('form'),message=el('input');message.maxLength=120;message.placeholder='附近聊天';message.setAttribute('aria-label','附近聊天消息');
    const send=button('发送');send.type='submit';chat.append(message,send);
    const wave=button('挥手'),photo=button('合照 / 保存画面'),log=el('div');log.className='multi-log';log.setAttribute('aria-live','polite');
    panel.append(title,close,status,profile,social,chat,wave,photo,log);root.append(toggle,panel);
    document.body.append(root);
    const labels=el('div');labels.className='multi-labels';document.body.append(labels);
    let online=false,connected=false,disposed=false,controller=null,base='',secret='',user=null,me=null,lastSend=0,lastPose=0,
      lastLabel=0,lastState=null,connecting=false,photoPending=false,retryTimer=0,ownWave=0;
    const remote=new Map();let self=null,toastTimer=0;
    const toast=el('div');toast.className='multi-toast';toast.hidden=true;document.body.append(toast);
    function alertUser(text){toast.textContent=text;toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,4000);}
    const storage={
      get(k){try{return localStorage.getItem(k)||'';}catch{return '';}},
      set(k,v){try{localStorage.setItem(k,v);}catch{}}
    };
    endpoint.value=storage.get('fafu-multi-endpoint');
    name.value=storage.get('fafu-multi-name')||'校园访客';
    style.value=storage.get('fafu-multi-style')||'teal';
    function say(s){status.textContent=s;}
    function line(s){const p=el('p',s);log.append(p);while(log.children.length>30)log.firstChild.remove();log.scrollTop=log.scrollHeight;}
    function show(v){if(v)window.CampusLife?.close?.();panel.hidden=!v;toggle.setAttribute('aria-expanded',String(v));if(v){onOpen();endpoint.focus();if(online)refresh();}else toggle.focus();}
    toggle.onclick=()=>show(panel.hidden);close.onclick=()=>show(false);
    root.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();show(false);}});
    root.addEventListener('keyup',e=>e.stopPropagation());
    function normalize(s){
      const u=new URL(s.trim());
      if(u.username||u.password||u.search||u.hash||!(u.protocol==='https:'||(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname))))throw Error('请输入 HTTPS 服务地址');
      return u.href.replace(/\/$/,'');
    }
    async function request(path,data,auth=secret){
      const r=await fetch(base+path,{method:data===undefined?'GET':'POST',
        headers:{...(auth?{Authorization:'Bearer '+auth}:{}),...(data!==undefined?{'Content-Type':'application/json'}:{})},
        ...(data!==undefined?{body:JSON.stringify(data)}:{})});
      const j=await r.json();if(!r.ok)throw Error(j.error||'请求失败');return j;
    }
    function removeActor(a){scene.remove(a.root);a.dispose();a.label?.remove();}
    function clearActors(){for(const a of remote.values())removeActor(a);remote.clear();if(self){removeActor(self);self=null;}}
    function stop(){
      online=false;connected=false;connecting=false;clearTimeout(retryTimer);controller?.abort();controller=null;
      clearActors();lastState=null;photoPending=false;wake();
    }
    disconnect.onclick=()=>{stop();say('已断开连接');};
    async function refresh(){
      if(!online)return;
      try{
        const data=await request('/social');friends.replaceChildren();
        for(const r of data.requests){
          const row=el('p',r.name+' 申请加好友 '),yes=button('接受'),no=button('拒绝');
          yes.onclick=()=>action('/friend/respond',{id:r.id,accept:true});no.onclick=()=>action('/friend/respond',{id:r.id,accept:false});
          row.append(yes,no);friends.append(row);
        }
        for(const r of data.invites){
          const row=el('p',r.from.name+' 邀请你同行 '),yes=button('前往'),no=button('拒绝');
          yes.onclick=async()=>{try{const v=await request('/invite/respond',{id:r.id,accept:true});if(v.position){if(!teleport(v.position))line('目的地暂时无法到达');else show(false);}await refresh();}catch(e){line(e.message);}};
          no.onclick=()=>action('/invite/respond',{id:r.id,accept:false});row.append(yes,no);friends.append(row);
        }
        for(const f of data.friends){
          const row=el('p',f.name+' · '+(f.online?'在线':'离线')+' '),invite=button('邀请同行'),block=button('屏蔽');
          invite.disabled=!f.online;invite.onclick=()=>action('/invite',{id:f.id});block.onclick=()=>action('/block',{id:f.id});
          row.append(invite,block);friends.append(row);
        }
      }catch(e){line(e.message);}
    }
    async function action(path,data){if(!online)return;try{await request(path,data);await refresh();}catch(e){line(e.message);}}
    add.onclick=()=>action('/friend/request',{code:friendCode.value});
    chat.onsubmit=async e=>{e.preventDefault();const text=message.value.trim();if(!text||!online)return;try{await request('/chat',{text});line(user.name+' · '+text);message.value='';}catch(err){line(err.message);}};
    wave.onclick=()=>{ownWave=performance.now()+1800;action('/wave',{});};
    save.onclick=async()=>{if(!online){line('请先连接');return;}try{
      const v=await request('/profile',{name:name.value,style:style.value});user=v.user;storage.set('fafu-multi-name',user.name);storage.set('fafu-multi-style',user.style);
      if(self){removeActor(self);self=null;}say('形象已保存');
    }catch(e){line(e.message);}};
    function actor(style,name){
      const a=createAvatar(style);scene.add(a.root);
      if(name){a.label=el('span',name);labels.append(a.label);}
      a.pos=null;a.target=null;return a;
    }
    let onStamps=null;
    function event(type,data){
      if(type==='stamps'){onStamps?.(data);return;}
      if(type==='snapshot'){
        const ids=new Set();
        for(const p of data){
          ids.add(p.id);let a=remote.get(p.id);
          if(a&&a.style!==p.style){removeActor(a);remote.delete(p.id);a=null;}
          if(!a){a=actor(p.style,p.name);a.style=p.style;remote.set(p.id,a);}
          if(a.label.textContent!==p.name)a.label.textContent=p.name;
          if(!a.pos)a.pos={x:p.x,y:p.y,z:p.z,yaw:p.yaw};
          a.target=p;
        }
        for(const [id,a] of remote)if(!ids.has(id)){removeActor(a);remote.delete(id);}
      }else if(type==='chat'){line(data.from.name+' · '+data.text);if(panel.hidden)alertUser(data.from.name+' · '+data.text);}
      else if(type==='wave'){const a=remote.get(data.id);if(a)a.waveUntil=performance.now()+1800;}
      else if(type==='social'){line('好友或邀请有更新');if(panel.hidden)alertUser('好友或邀请有更新，按 H 查看');else refresh();}
    }
    async function stream(){
      if(!online||disposed)return;
      controller=new AbortController();const own=controller;
      try{
        const r=await fetch(base+'/events',{headers:{Authorization:'Bearer '+secret},signal:own.signal});
        if(!r.ok)throw Error('联机服务暂不可用');
        connected=true;lastState=null;say('已连接 · '+user.name);const reader=r.body.getReader(),decoder=new TextDecoder();let buffer='';
        while(true){const {value,done}=await reader.read();if(done)break;buffer+=decoder.decode(value,{stream:true});
          let at;while((at=buffer.indexOf('\n\n'))>=0){
            const part=buffer.slice(0,at);buffer=buffer.slice(at+2);
            const type=part.match(/^event: (.+)$/m)?.[1],raw=part.match(/^data: (.+)$/m)?.[1];
            if(type&&raw){try{event(type,JSON.parse(raw));}catch{}}
          }
          if(buffer.length>1000000)throw Error('消息过大');
        }
        throw Error('连接已关闭');
      }catch(e){
        connected=false;if(own.signal.aborted||!online||disposed)return;
        say('连接中断，正在重试');for(const a of remote.values())removeActor(a);remote.clear();
        retryTimer=setTimeout(stream,2500);
      }
    }
    connect.onclick=async()=>{
      if(connecting||online)return;connecting=true;
      try{
        base=normalize(endpoint.value);secret=storage.get('fafu-multi-token:'+base);
        let result;
        try{result=await request('/session',{name:name.value,style:style.value},secret);}
        catch(e){if(!secret)throw e;secret='';result=await request('/session',{name:name.value,style:style.value},'');}
        if(result.token)secret=result.token;
        user=result.user;name.value=user.name;style.value=user.style;
        storage.set('fafu-multi-token:'+base,secret);storage.set('fafu-multi-endpoint',base);
        storage.set('fafu-multi-name',user.name);storage.set('fafu-multi-style',user.style);
        code.textContent='我的好友码 '+user.code;
        online=true;lastSend=0;stream();refresh();wake();
      }catch(e){say(e.message||'连接失败');}finally{connecting=false;}
    };
    photo.onclick=()=>{photoPending=true;line('正在保存下一帧校园画面');show(false);wake();};
    function pose(pos,yaw,cameraYaw,speed,time,mode,first,camera){
      if(!online)return;
      const dt=lastPose?Math.min(.1,(time-lastPose)/1000):.016;lastPose=time;
      me={x:pos.x,y:pos.y,z:pos.z,yaw,speed:Math.abs(speed||0),mode:mode==='car'?'car':'walk'};
      if(connected&&time-lastSend>300){
        lastSend=time;const sent={...me};
        if(!lastState||sent.mode!==lastState.mode||Math.hypot(sent.x-lastState.x,sent.z-lastState.z)>.01||Math.abs(sent.yaw-lastState.yaw)>.02||time-(lastState.sent||0)>2000){
          lastState={...sent,sent:time};request('/state',sent).catch(e=>{if(online&&e.message!=='联机尚未连接')say(e.message);});
        }
      }
      if(!self)self=actor(user.style);
      self.root.visible=!first&&mode==='walk';
      self.root.position.set(pos.x,pos.y,pos.z);self.root.rotation.y=yaw;self.animate(dt,Math.abs(speed||0),performance.now()<ownWave,'walk');
      for(const a of remote.values()){
        if(!a.target||!a.pos)continue;
        const p=a.pos,t=a.target,alpha=1-Math.exp(-12*dt);
        if(Math.hypot(p.x-t.x,p.z-t.z)>12){p.x=t.x;p.y=t.y;p.z=t.z;}
        else {p.x+=(t.x-p.x)*alpha;p.y+=(t.y-p.y)*alpha;p.z+=(t.z-p.z)*alpha;}
        p.yaw+=Math.atan2(Math.sin(t.yaw-p.yaw),Math.cos(t.yaw-p.yaw))*alpha;
        a.root.position.set(p.x,p.y,p.z);a.root.rotation.y=p.yaw;
        a.animate(dt,t.speed,performance.now()<a.waveUntil,t.mode);
        if(camera&&time-lastLabel>100&&a.label){
          const v=pos.clone().set(p.x,p.y+2.1,p.z).project(camera);
          a.label.hidden=v.z<0||v.z>1||Math.abs(v.x)>1||Math.abs(v.y)>1;
          a.label.style.left=(v.x*.5+.5)*100+'%';a.label.style.top=(-v.y*.5+.5)*100+'%';
        }
      }
      if(time-lastLabel>100)lastLabel=time;
    }
    function capture(canvas){
      if(!photoPending)return;photoPending=false;
      try{
        const out=el('canvas');out.width=canvas.width;out.height=canvas.height;
        const ctx=out.getContext('2d');ctx.drawImage(canvas,0,0);
        ctx.fillStyle='#123b31cc';ctx.fillRect(12,out.height-48,Math.min(330,out.width-24),36);
        ctx.fillStyle='#fff';ctx.font='16px sans-serif';ctx.fillText('福建农林大学 · 校园合照',22,out.height-24);
        out.toBlob(blob=>{if(!blob){line('画面保存失败');return;}const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='校园合照.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);},'image/png');
      }catch{line('画面保存失败');}
    }
    window.CampusMultiplayer.frame=capture;
    return {
      get identity(){return online?user?.id:null;},
      get ready(){return online&&connected;},
      move(next){scene=next;if(self)scene.add(self.root);for(const a of remote.values())scene.add(a.root);},
      subscribe(fn){onStamps=fn;},
      check(data){if(!online||!connected)throw Error('请先连接多人校园');return request('/life',data);},
      get open(){return !panel.hidden;},get active(){return online;},toggle(){show(panel.hidden);},pose,capture,
      dispose(){disposed=true;stop();clearTimeout(toastTimer);root.remove();labels.remove();toast.remove();if(window.CampusMultiplayer.frame===capture)window.CampusMultiplayer.frame=null;}};
  }
};
