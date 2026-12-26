import test from 'node:test';
import assert from 'node:assert/strict';
import './npc-dialogue.js';
import './npc-social.js';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const window={};
for (const file of ['npc-fallback.js','life.js']) vm.runInNewContext(readFileSync(new URL(file,import.meta.url),'utf8'),{window});
const life=window.CampusLife, social=globalThis.CampusNpcSocial;
const library={x:78.423,z:-6.154,y:0},lin='npc-lin';
function setup(world,events=new EventTarget()){
  const handlers={},locks=[],ended=[],saves=new Map();
  const document={createElement(tag){
    return {tag,children:[],appendChild(c){this.children.push(c);},setAttribute(){},
      focus(){document.activeElement=this;},remove(){this.removed=true;}};
  }};
  document.body=document.createElement('body');
  const win={document,addEventListener(t,f){handlers[t]=f;},removeEventListener(t){delete handlers[t];}};
  const s={id:lin,canTalk:true,distance:2,accept:true,route:true,stops:0};
  let talking=false;
  const npc={nearby:()=>s,beginTalk:()=>talking=s.accept,endTalk:id=>{talking=false;ended.push(id);},
    guideTo:(id,site)=>talking&&id===lin&&site==='library'&&s.route,cancelGuide(){s.stops++;}};
  const ui=social.attach({events,world:world??npc,profileId:"solo",data:saves.get("solo")?.social,window:win,setInputLocked:b=>locks.push(b),saveSocial(id,data,xp){
    const save=saves.get(id);
    assert.equal(xp,social.reward(save.social,data));
    save.xp+=social.reward(save.social,data);save.social=data;
  }});
  const [root]=document.body.children, [bar,modal]=root.children;
  const [prompt,,cancel]=bar.children,[,,body,greet,topic,leave]=modal.children[0].children;
  let f={day:0,weather:0,mode:'walk',pos:{x:1,z:1},profileId:'solo'};
  function update(patch={}){
    f={...f,...patch};
    if(!saves.has(f.profileId))saves.set(f.profileId,life.fresh());
    ui.update({...f,social:saves.get(f.profileId).social});
  }
  const key=(code='KeyE',target={})=>{
    let caught=false;
    handlers.keydown({type:'keydown',code,target,stopImmediatePropagation(){caught=true;},preventDefault(){}});
    return caught;
  };
  return {events,ui,update,key,s,locks,ended,saves,prompt,cancel,body,greet,topic,leave,handlers,root};
}
test('v1 migration preserves everyday data and real-player badges',()=>{
  const old={...life.fresh(),money:37,xp:55,values:[5,17,23,94,12],badges:['1:gate']};
  const restored=life.restore(JSON.stringify(old));
  restored.social=social.restore(old.social);
  assert.equal(restored.social.guide,'idle');
  for(const k of ['money','xp','values','badges'])assert.equal(JSON.stringify(restored[k]),JSON.stringify(old[k]));
  assert.equal(social.restore({v:1,people:{[lin]:{affinity:-8}}}).people[lin].affinity,0);
});
test('E respects text entry and confirmation, traps movement and releases on target loss, car and dispose',()=>{
  const h=setup();h.update();
  assert.equal(h.key('KeyE',{isContentEditable:true}),false);
  h.s.accept=false;h.key();assert.ok(!h.ui.open);
  h.s.accept=true;h.key();assert.ok(h.key('KeyW'));
  h.s.distance=3.5;h.update();assert.ok(h.ui.open);
  h.s.distance=4.1;h.update();assert.equal(h.key('KeyW'),false);
  h.s.distance=1;h.prompt.onclick();h.update({mode:'car'});assert.ok(!h.ui.open);
  h.update({mode:'walk'});h.key();h.ui.dispose();h.ui.dispose();
  assert.deepEqual(h.ended,[lin,lin,lin]);assert.deepEqual(h.locks,[true,false,true,false,true,false]);
  assert.ok(h.root.removed);assert.deepEqual(h.handlers,{});
});
test('solo and two accounts keep independent daily greetings, meetings and activities',()=>{
  const h=setup();
  for(const profileId of ['solo','a','b']){
    h.update({profileId});h.key();h.greet.onclick();h.greet.onclick();
    assert.equal(h.saves.get(profileId).social.people[lin].affinity,2);
  }
  h.update({profileId:'a',day:1});h.key();h.greet.onclick();h.key('Escape');
  const a=h.saves.get('a').social.people[lin];
  assert.equal(a.affinity,4);assert.equal(a.meetings,2);
  assert.equal(h.saves.get('b').social.people[lin].affinity,2);
  h.s.id='npc-wang';h.prompt.onclick();assert.match(h.topic.textContent,/跑步/);
  h.update({weather:2});h.topic.onclick();assert.match(h.body.textContent,/带伞/);
  h.leave.onclick();h.s.id='npc-chen';h.prompt.onclick();h.topic.onclick();
  assert.match(h.body.textContent,/气生根/);
  assert.equal(h.saves.get('a').social.people['npc-wang'].last,'相约自习');
});
test('route failure, cancellation, scene switch and refresh allow retry without duplicate XP',()=>{
  const h=setup();h.update();h.s.route=false;h.key();h.topic.onclick();
  const save=h.saves.get('solo');assert.equal(save.social.guide,'idle');
  h.s.route=true;h.key();h.topic.onclick();h.cancel.onclick();assert.equal(save.social.guide,'idle');
  h.key();h.topic.onclick();h.update({scene:2});assert.equal(h.s.stops,2);
  h.ui.dispose();
  const k=setup();k.saves.set('solo',JSON.parse(JSON.stringify(save)));k.update({profileId:'a'});k.update({profileId:'solo'});
  assert.ok(!k.cancel.hidden);k.key();k.topic.onclick();
  const arrive=(pos=library)=>k.ui.arrived(lin,'library',pos);
  assert.ok(!arrive());k.update({pos:library});
  assert.ok(!arrive({x:73,z:-6}));assert.ok(!k.ui.arrived('npc-wang','library',library));
  assert.ok(!k.ui.arrived(lin,'gate',library));assert.ok(arrive());assert.ok(!arrive());
  const result=k.saves.get('solo');
  assert.equal(result.xp,20);assert.equal(result.social.people[lin].affinity,8);
  k.update({profileId:'b'});k.update({profileId:'solo'});k.key();assert.ok(k.topic.hidden);
  assert.ok(!arrive());assert.equal(result.xp,20);assert.deepEqual(Array.from(result.badges),[]);
});

test('integration tick uses current position, weather and simulation minute',()=>{
  const h=setup();
  h.saves.set('solo',life.fresh());
  const tick=position=>h.ui.update({minute:1500,position,mode:'walk',weather:2,disabled:false});
  tick({x:200,z:200});assert.ok(h.ui.interact());h.greet.onclick();h.topic.onclick();
  h.events.dispatchEvent(new CustomEvent('arrived',{detail:{id:lin,siteId:'library'}}));
  tick(library);
  const s=h.saves.get('solo');assert.equal(s.xp,20);assert.equal(s.social.people[lin].day,1);
});

test('B world and C dialogue complete a walk on a flat fixture',{skip:!process.env.NPC_WORLD_DIR},()=>{
  for(const name of ['npc-motion.js','npc-world.js'])
    vm.runInNewContext(readFileSync(process.env.NPC_WORLD_DIR+'/'+name,'utf8'),{window,CustomEvent});
  const events=new EventTarget();let h,linRoot;
  const world=window.CampusNpcWorld.attach({...life,events,budget:()=>6,
    roads:[{pts:[[37.22,-333.23],[78.423,-6.154]]}],floor:()=>0,
    scene:{add(){}},
    avatar(style){
      const root={position:{set(x,y,z){Object.assign(this,{x,y,z});}},rotation:{},removeFromParent(){}};
      if(style==='teal'&&!linRoot)linRoot=root;
      return {root,animate(){},dispose(){}};
    }
  });
  h=setup(world,events);
  const s=life.fresh();
  function frame(t,pos){
    world.update(t,s,pos,'walk');h.update({pos});
  }
  frame(0,{x:39,y:0,z:-333});assert.ok(h.ui.interact());h.topic.onclick();
  const save=h.saves.get('solo');
  assert.equal(save.social.guide,'active');
  for(let t=100;t<600000&&save.social.guide==='active';t+=100){
    const {x,y,z}=linRoot.position;frame(t,{x,y,z:z-1});
  }
  assert.equal(save.social.guide,'done');assert.equal(save.xp,20);
  h.ui.dispose();world.dispose();
});
