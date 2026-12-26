import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const scripts=await Promise.all(['integration.js','npc-fallback.js','life.js'].map(p=>readFile(new URL(p,import.meta.url),'utf8')));
function setup(auto=false,delay=false){
  class El{
    constructor(){this.children=[];this.style={};this.dataset={};this.hidden=false;}
    append(n){this.children.push(n);n.parent=this;}
    appendChild(n){this.append(n);}
    remove(){this.parent.children=this.parent.children.filter(n=>n!==this);}
    addEventListener(){}setAttribute(){}focus(){}
  }
  const hud=new El(),head=new El(),saved=new Map(),events=new Set(),actors=new Set(),messages=[];
  const window={campusBoot:{openLife:auto},campusLifeFiles:['world.js','life.js'],
    addEventListener(type,fn){events.add(fn);},removeEventListener(type,fn){events.delete(fn);}};
  const document={head,getElementById:()=>hud,createElement:()=>new El(),
    addEventListener:window.addEventListener,removeEventListener:window.removeEventListener};
  const localStorage={setItem:(k,v)=>saved.set(k,v),getItem:k=>saved.get(k)};
  const ctx=vm.createContext(Object.assign(window,{window,document,localStorage,performance,EventTarget,CustomEvent,setTimeout,clearTimeout}));
  vm.runInContext(scripts[0],ctx);
  const pending=[];
  const finish=()=>{for(const el of pending.splice(0)){
    vm.runInContext(scripts[el.src==='world.js'?1:2],ctx);el.onload();
  }};
  head.append=el=>{head.children.push(el);el.parent=head;pending.push(el);if(!delay)queueMicrotask(finish);};
  const multi={ready:false,identity:null,subscribe(){}};
  const avatar=()=>({root:{position:{set(){}},rotation:{},removeFromParent(){actors.delete(this);}},umbrella:{},animate(){},dispose(){}});
  const opts={hud,multi,avatar,scene:{add(a){actors.add(a);}},onOpen(){},wake(){},message(m){messages.push(m);},
    floor:()=>0,mobile:true,roads:[{kind:'walk',pts:[[37,-333],[37,-260],[78,-6],[153,98],[173,210]]}]};
  const host=window.CampusIntegration.attach(opts);
  const tick=(t,mode='walk',pressure=0)=>host.update({x:37,y:0,z:-333},0,t,mode,1,pressure);
  return {host,hud,head,tick,events,actors,multi,saved,window,finish,opts,messages,ctx};
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));
test('ordinary walking loads no life code; switching, car, reentry and teardown are isolated',async()=>{
  const {host,hud,head,tick,events,actors,saved,window}=setup();
  tick(20);assert.equal(head.children.length,0);assert.equal(saved.size,0);
  const buttons=hud.children[0].children;
  await buttons[0].onclick();tick(200);
  assert.equal(head.children.length,2);assert.ok(actors.size>0&&actors.size<=3);
  assert.deepEqual([0,1,2].map(p=>window.CampusLife.budget(false,p)),[6,4,2]);
  assert.deepEqual([0,1,2].map(p=>window.CampusLife.budget(true,p)),[3,2,1]);
  tick(600,'car');assert.equal(actors.size,0);
  tick(900,'walk',2);assert.ok([...actors].filter(n=>n.visible).length<=1);
  hud.children.at(-1).children.at(-1).onclick();
  assert.equal(hud.children.length,1);assert.equal(actors.size,0);assert.equal(events.size,1);
  const old=saved.get('fafu:life:v1:solo');tick(5000);assert.equal(saved.get('fafu:life:v1:solo'),old);
  await buttons[0].onclick();tick(5500);assert.equal(head.children.length,2);
  host.dispose();assert.equal(events.size,0);assert.equal(hud.children.length,0);assert.equal(actors.size,0);
});
test('a late completion cannot revive life after exiting the walk',async()=>{
  const {host,hud,head,events,finish,saved}=setup(true,true);
  assert.equal(head.children.length,2);host.dispose();finish();await settle();
  assert.equal(hud.children.length,0);assert.equal(events.size,0);assert.equal(saved.size,0);
});
test('failure stays in ordinary walk and retries just the missing script',async()=>{
  const {host,hud,head,finish,tick,messages}=setup(true,true);
  head.children[1].onerror();finish();await settle();tick(800);
  assert.equal(messages.length,1);assert.equal(hud.children.length,1);
  const pending=hud.children[0].children[0].onclick();finish();await pending;
  assert.equal(head.children.length,2);assert.ok(hud.children.length>1);host.dispose();
});
test('measurement uses walk frames and separates idle; no stale data after cancellation',()=>{
  const {host,window}=setup();const meter=window.CampusIntegration.meter();
  meter.begin();
  for(let i=0;i<=1500;i++)meter.frame(i*20,'步行',3,1);
  for(let i=1;i<=240;i++)meter.frame(30000+i*125,'静止',2,0);
  assert.equal(meter.result.byMode['步行'].medianFPS,50);
  assert.equal(meter.result.byMode['步行'].p95ms,20);
  assert.equal(meter.result.byMode['静止'].medianFPS,8);
  assert.equal(meter.result.maxNPC,3);
  meter.begin();meter.frame(1,'步行',1,0);meter.cancel();meter.frame(99999,'步行',1,0);
  assert.equal(meter.result,null);host.dispose();
});
test('social adapter isolates identities and rejects delayed writes',async()=>{
  const {window,host,hud,tick,multi,saved}=setup();
  const profiles=[];window.CampusNpcSocial={attach(ctx){profiles.push(ctx);return {dispose(){}};}};
  await hud.children[0].children[0].onclick();tick(100);
  const a=profiles[0];assert.equal(a.saveSocial(a.profileId,{favor:9}),true);
  multi.identity='guest2';assert.equal(a.saveSocial(a.profileId,{favor:70}),false);
  tick(400);const b=profiles[1];assert.equal(b.data.favor,undefined);
  assert.equal(b.saveSocial(b.profileId,{favor:1}),true);multi.identity=null;tick(800);
  assert.equal(profiles[2].data.favor,9);host.dispose();
  assert.equal(JSON.parse(saved.get('fafu:life:v1:guest2')).social.favor,1);
});

test('home entry, weather change during guide, one XP award in the real local profile and re-entry',async()=>{
  const {ctx,hud,host,opts,saved,events,actors,messages}=setup();
  for(const file of ['npc-motion.js','npc-world.js','npc-dialogue.js','npc-social.js']){
    vm.runInContext(await readFile(new URL(file,import.meta.url),'utf8'),ctx);
  }
  const avatar=opts.avatar;
  let lin;
  opts.avatar=style=>{
    const a=avatar();
    a.root.position.set=function(x,y,z){Object.assign(this,{x,y,z});};
    if(style==='teal'&&!lin)lin=a.root;
    return a;
  };
  const profile=()=>JSON.parse(saved.get('fafu:life:v1:solo'));
  const panel=()=>hud.children.find(el=>el.className==='life-book');
  const buttons=hud.children[0].children;
  await buttons[0].onclick();
  const frame=(t,pos)=>host.update(pos,0,t,'walk',1,0);
  const gate={x:39,y:0,z:-333};
  panel().children[0].children[1].onclick();
  frame(0,gate);
  assert.ok(host.key({code:'KeyE'}));
  const card=hud.children.find(el=>el.className==='npc-social').children[1].children[0];
  card.children[3].onclick();card.children[4].onclick();
  assert.equal(profile().social.guide,'active');
  await buttons[0].onclick();frame(100,gate);
  const weather=panel().children[3];weather.selectedIndex=3;weather.onchange();
  frame(200,gate);panel().children[0].children[1].onclick();
  for(let t=300;t<400000&&profile().social.guide==='active';t+=100){
    const {x,y,z}=lin.position;frame(t,{x,y,z:z-1});
  }
  assert.deepEqual(messages,[]);
  assert.equal(profile().weather,2);
  assert.equal(profile().social.guide,'done');
  assert.equal(profile().xp,20);assert.equal(profile().social.people['npc-lin'].affinity,10);
  panel().children.at(-1).onclick();
  await buttons[0].onclick();frame(410000,gate);
  assert.equal(profile().social.guide,'done');assert.equal(profile().xp,20);
  host.dispose();assert.equal(actors.size,0);assert.equal(events.size,0);
});
