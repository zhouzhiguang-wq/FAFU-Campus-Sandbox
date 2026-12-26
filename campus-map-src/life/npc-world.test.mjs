import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync,existsSync} from 'node:fs';

const window={};
for (const file of ['npc-fallback.js','npc-motion.js','npc-world.js','life.js']) {
  const path=new URL(file,import.meta.url);
  if (file==='npc-fallback.js' && !existsSync(path)) continue;
  vm.runInNewContext(readFileSync(path,'utf8'),{window,CustomEvent});
}
const life=window.CampusLife;
const id='npc-lin', x=39.55,z=-334.9;
const pos=(dx=0,dz=-2,y=0)=>({x:x+dx,z:z+dz,y});
function setup({floor=()=>0,mobile=false,pressure=0,player=pos(),roads=[]}={}) {
  const members=new Set(),events=[],state=life.fresh(),multi={};
  let t=0;
  state.weather=0;
  const ctx={
    ...life,roads,mobile,multi,floor,pressure:()=>pressure,
    budget:p=>life.budget ? life.budget(mobile,p) : (mobile?[3,2,1]:[6,4,2])[p],
    scene:{add(a){members.add(a);}},
    events:{dispatchEvent(e){events.push({type:e.type,...e.detail});}},
    avatar(style) {
      const root={style,rotation:{},position:{set(x,y,z){Object.assign(this,{x,y,z});}},
        removeFromParent(){members.delete(this);}};
      return {root,umbrella:root.umbrella={},animate(dt,speed,wave){Object.assign(root,{speed,wave});},
        dispose(){assert.ok(!root.disposed);root.disposed=true;}};
    }
  };
  const w=window.CampusNpcWorld.attach(ctx);
  w.update(t,state,player,'walk');
  const lin=[...members].find(m=>m.style==='teal');
  return {w,lin,events,ctx,state,members,player,
    tick(n=1,mode='walk'){while(n-->0) w.update(t+=150,state,player,mode);}};
}
const roads=[{kind:'road',pts:[[x,z],[x,z+8],[x,z+28]]}];
function guide(options={}) {
  const f=setup({roads,...options});
  assert.ok(f.w.beginTalk(id));
  assert.equal(f.w.guideTo(id,'track'),false);
  assert.ok(f.w.guideTo(id,'library'));
  return f;
}
test('fixed classmates are distinct from background walkers',()=>{
  for (const [x,z,id,name] of [[39.55,-334.9,'npc-lin','林同学'],[78.3,-7.5,'npc-chen','陈学姐'],[5.46,106.85,'npc-wang','王同学']]) {
    const {w}=setup({player:{x,z,y:0}});
    assert.equal(w.nearby().id,id);
    assert.equal(w.nearby().name,name);
    assert.equal(w.beginTalk('passerby'),false);
    w.dispose();
  }
});
test('0.5, 1, 3 m inclusive, 4 m release hysteresis, no culling at contact',()=>{
  for (const d of [.5,1,3,3.01,4.01]) {
    const {w,lin,tick,player}=setup({player:pos(0,-d)});
    assert.ok(lin.visible);
    assert.equal(!!w.nearby(),d<=3);
    if (d<=3) {
      assert.ok(w.beginTalk(id));
      player.z=z-4; tick();
      assert.equal(w.nearby().id,id);
      player.z-=.01; tick();
      assert.equal(w.nearby(),null);
      assert.equal(w.endTalk(),false);
    }
    w.dispose();
  }
  const f=setup({player:pos(0,0)});
  f.tick(5);
  assert.ok(f.lin.visible && Math.hypot(f.lin.position.x-x,f.lin.position.z-z)>.5);
});
test('wall, bridge separation, height mismatch and new obstructions',()=>{
  for (const floor of [(_,v)=>Math.abs(v-z+1)<.09 ? Infinity : 0,(_,v)=>v<z-1 ? 1.8 : 0]) {
    assert.equal(setup({floor}).w.nearby(),null);
  }
  assert.equal(setup({player:pos(0,0,2)}).w.nearby(),null);
  const f=setup();
  assert.ok(f.w.beginTalk(id));
  f.ctx.hasLineOfSight=()=>false;
  f.tick();
  assert.equal(f.events.at(-1).reason,'lost');
});
test('freeze, face, wave, weather and schedule change, resume walking',()=>{
  const {w,lin,tick,state,player}=setup({player:pos(2,0)});
  assert.ok(w.beginTalk(id));
  state.minute=820; state.weather=2;
  tick(3);
  assert.ok(lin.wave && lin.umbrella.visible && lin.visible);
  assert.equal(lin.speed,0);
  assert.equal(lin.position.x,x);
  assert.ok(Math.abs(lin.rotation.y+Math.PI/2)<1e-6);
  tick(6);
  assert.equal(lin.wave,false);
  assert.equal(w.nearby().id,id);
  assert.ok(w.endTalk(id));
  state.weather=0; player.x+=1; tick();
  assert.ok(lin.position.x>x && !lin.umbrella.visible);
});
test('8 m wait, 4 m resume, cancel and retrace without teleport',()=>{
  const {w,lin,tick,events,player}=guide();
  tick(30);
  assert.equal(events.at(-1).type,'waiting');
  const stopped=lin.position.z;
  player.z=stopped-4.01; tick(3);
  assert.equal(lin.position.z,stopped);
  player.z=stopped-4; tick();
  assert.equal(events.at(-1).type,'resumed');
  assert.ok(lin.position.z>stopped);
  assert.ok(w.cancelGuide());
  tick(3);
  assert.ok(lin.position.z<stopped && lin.speed>0);
  assert.equal(w.cancelGuide(),false);
  assert.ok(!events.some(e=>e.type==='arrived'));
});
test('obstacle reports retry and cancel, local bypass rejoins the route',()=>{
  const {w,lin,tick,events,player}=guide({floor:(u,v)=>Math.abs(u-x)<.4 && v>z+1 && v<z+2 ? Infinity : 0});
  tick(10);
  assert.equal(events.at(-1).type,'blocked');
  assert.equal(events.at(-1).options.join(','),'retry,cancel');
  assert.ok(w.retryGuide(id));
  for(let i=0;i<34;i++) {
    player.z=lin.position.z-1;
    tick();
  }
  assert.ok(lin.position.z>z+5 && Math.abs(lin.position.x-x)<.1);
  assert.equal(events.filter(e=>e.type==='blocked').length,1);
});
test('road endpoint alone and guide alone cannot complete a trip',()=>{
  const f=guide();
  let goal={x:78.423,z:-6.154};
  for(let i=0;i<1300;i++) {
    const p=f.lin.position;
    Object.assign(f.player,{x:p.x,z:p.z-4.5});
    f.tick();
  }
  assert.equal(f.lin.position.z,goal.z);
  assert.ok(!f.events.some(e=>e.type==='arrived'));
  Object.assign(f.player,goal); f.tick(10);
  assert.equal(f.events.filter(e=>e.type==='arrived' && e.siteId==='library' && e.id===id).length,1);
});
test('desktop/mobile budgets include conversation and no model survives exit',()=>{
  for (const mobile of [true,false]) for (const pressure of [0,1,2]) {
    const f=setup({mobile,pressure,roads});
    assert.ok(f.w.beginTalk(id));
    f.tick(10);
    assert.ok(f.lin.visible && f.w.count<=f.ctx.budget(pressure));
    f.w.dispose(); f.w.dispose(); f.tick();
    assert.equal(f.members.size,0);
    assert.equal(f.w.nearby(),null);
  }
});
test('car, low power, profile switch, scene and disposal release guide',()=>{
  for (const mode of ['car','light','account','scene','dispose']) {
    const f=guide();
    if (mode==='light') f.state.light=true;
    if (mode==='account') f.ctx.multi.identity='other';
    if (mode==='scene') f.w.move({add(){}});
    else if (mode==='dispose') f.w.dispose();
    else f.tick(1,mode==='car' ? 'car' : 'walk');
    assert.ok(f.lin.disposed);
    assert.equal(f.events.filter(e=>e.type==='cancelled').length,1);
    assert.equal(f.w.cancelGuide(),false);
    f.w.dispose();
    assert.equal(f.members.size,0);
  }
});

test('leaving a conversation restores idle behavior on every lifecycle boundary',()=>{
  for (const reason of ['car','light','account','scene','dispose']) {
    const f=setup();
    assert.ok(f.w.beginTalk(id));
    if (reason==='light') f.state.light=true;
    if (reason==='account') f.ctx.multi.identity='other';
    if (reason==='scene') f.w.move({add(){}});
    else if (reason==='dispose') f.w.dispose();
    else f.tick(1,reason==='car' ? 'car' : 'walk');
    assert.equal(f.events.filter(e=>e.type==='talkEnded' && e.reason===reason).length,1);
    assert.equal(f.w.endTalk(),false);
    f.w.dispose();
  }
});
