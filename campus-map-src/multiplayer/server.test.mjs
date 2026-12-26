import test from 'node:test';
import assert from 'node:assert/strict';
import {createCampusServer} from './server.mjs';
test('two users connect, become friends, chat and accept an invitation',async()=>{
  const app=createCampusServer();
  await new Promise(resolve=>app.server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+app.server.address().port,controllers=[];
  async function call(path,data,token){
    const r=await fetch(url+path,{method:data===undefined?'GET':'POST',
      headers:{...(token?{Authorization:'Bearer '+token}:{}),...(data!==undefined?{'Content-Type':'application/json'}:{})},
      ...(data!==undefined?{body:JSON.stringify(data)}:{})});
    return {status:r.status,...await r.json()};
  }
  async function stream(token){
    const c=new AbortController();controllers.push(c);
    const r=await fetch(url+'/events',{headers:{Authorization:'Bearer '+token},signal:c.signal});
    assert.equal(r.status,200);
    const events=[],reader=r.body.getReader(),decoder=new TextDecoder();
    (async()=>{let buf='';try{while(true){const {value,done}=await reader.read();if(done)break;
      buf+=decoder.decode(value,{stream:true});let i;while((i=buf.indexOf('\n\n'))>=0){
        const part=buf.slice(0,i);buf=buf.slice(i+2);
        const type=part.match(/^event: (.+)$/m)?.[1],raw=part.match(/^data: (.+)$/m)?.[1];
        if(type&&raw)events.push({type,data:JSON.parse(raw)});
      }}}catch{}})();
    return events;
  }
  async function waitFor(predicate){for(let i=0;i<100;i++){if(predicate())return;await new Promise(r=>setTimeout(r,20));}assert.fail('event timeout');}
  try{
    const a=await call('/session',{name:'林同学',style:'teal'}),b=await call('/session',{name:'陈同学',style:'blue'});
    assert.equal(a.status,201);assert.equal(b.status,201);
    const ae=await stream(a.token),be=await stream(b.token);
    assert.equal((await call('/state',{x:10,y:0,z:10,yaw:0},a.token)).status,200);
    assert.equal((await call('/state',{x:12,y:0,z:10,yaw:0},b.token)).status,200);
    await waitFor(()=>ae.some(e=>e.type==='snapshot'&&e.data.some(p=>p.id===b.user.id)));
    assert.equal((await call('/friend/request',{code:b.user.code},a.token)).status,200);
    assert.equal((await call('/social',undefined,b.token)).requests.length,1);
    assert.equal((await call('/friend/respond',{id:a.user.id,accept:true},b.token)).status,200);
    assert.equal((await call('/social',undefined,a.token)).friends[0].online,true);
    await call('/chat',{text:'图书馆见'},a.token);
    await waitFor(()=>be.some(e=>e.type==='chat'&&e.data.text==='图书馆见'));
    await call('/wave',{},a.token);await waitFor(()=>be.some(e=>e.type==='wave'));
    await call('/invite',{id:b.user.id},a.token);
    const invites=(await call('/social',undefined,b.token)).invites;assert.equal(invites.length,1);
    const accepted=await call('/invite/respond',{id:invites[0].id,accept:true},b.token);
    assert.equal(accepted.position.x,10);
    assert.equal((await call('/state',{x:10,y:0,z:10},b.token)).status,200);
    assert.equal((await call('/state',{x:300,y:0,z:300},b.token)).status,409);
    assert.equal((await call('/social',undefined,'invalid')).status,401);
    assert.equal((await call('/life',{spot:'gate'},a.token)).status,409);
    for(const user of [a,b])assert.equal((await call('/state',{x:37,y:.2,z:-333},user.token)).status,200);
    assert.equal((await call('/life',{spot:'gate'},a.token)).status,202);
    assert.equal((await call('/life',{spot:'gate'},a.token)).stamps.length,0);
    assert.equal((await call('/life',{spot:'library'},b.token)).status,409);
    assert.equal((await call('/life',{spot:'gate'},b.token)).stamps.length,1);
    await waitFor(()=>ae.some(e=>e.type==='stamps'&&e.data.stamps[0].spot==='gate'));
    assert.equal((await call('/life',{spot:'gate'},a.token)).stamps.length,1);
    assert.equal((await call('/life',undefined,b.token)).stamps.length,1);
    assert.equal((await call('/block',{id:a.user.id},b.token)).status,200);
    assert.equal((await call('/social',undefined,a.token)).friends.length,0);
  }finally{for(const c of controllers)c.abort();await app.close();}
});
