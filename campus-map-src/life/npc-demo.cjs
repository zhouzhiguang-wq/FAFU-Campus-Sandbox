const {readFileSync}=require('node:fs'),vm=require('node:vm');
// Run from the source checkout with the newly built Pages directory as argument.
// Exercise the actual controller and decoded campus geometry without a WebGL context.
const {resolve}=require('node:path');
const dir=process.argv[2];
if(!dir)throw Error('Pass the built gh-pages directory');
const src=readFileSync(resolve(dir,'assets/campus.js'),'utf8');
const noop=()=>{},mock=new Proxy(function(){return mock},{get(t,k){if(k===Symbol.toPrimitive)return ()=>''; if(k==='length')return 0; if(k===Symbol.iterator)return function*(){};return mock;}});
const env={console,fetch:()=>{throw Error("Unexpected remote fetch")},Response,Request,Headers,TextDecoder,atob,createImageBitmap:async()=>({}),location:{href:'https://example.test/',search:''},navigator:{userAgent:''},window:new Proxy({},{get:(_,k)=>k==="__THREE__"?undefined:mock}),document:mock,matchMedia:()=>({matches:false,addListener:noop,addEventListener:noop}),URL,URLSearchParams,TextDecoder,TextEncoder,Blob,performance,AbortController,clearTimeout,setTimeout,innerWidth:1280,innerHeight:720,Image:mock,self:mock};
// Expose the same corrected minimap lines used by patch-life, in this VM only.
const marker='for(let f of c)f.kind==="bridge"&&a.push(f)';
if (!src.includes(marker) || !src.includes('CG().catch(')) throw Error('Check the viewer test adapter');
const code=src.slice(0,src.lastIndexOf('CG().catch(')).replace(marker,'globalThis.roads=c;'+marker);
const campus=vm.runInNewContext(code+'return {map:LX,makeAvatar:createCampusNetworkAvatar,gate:_8,loader:J6,VD,j,me};})();',env,{timeout:8000,displayErrors:false});
const {VD,j}=campus;
(async()=>{
env.bytes=require('node:zlib').gunzipSync(readFileSync(resolve(dir,'assets/campus-overview.glb.gz')));
const glb=await campus.loader.parseAsync(vm.runInNewContext('new Uint8Array(bytes).buffer',env),'');
const scene=glb.scene; scene.children[0].children.find(n=>n.userData.campusId==='G01')?.removeFromParent();campus.gate(scene,new Set(),{trees:[]},true);
scene.updateMatrixWorld(true);
console.log('nodes',scene.children.length);
console.time('map');
const world=VD(scene,[]);
console.timeEnd('map');
const assert=require('node:assert/strict');

const {garage,spawn}=world;
world.park(new j(garage.x,spawn.y,garage.z),garage.yaw);
campus.map(mock);
env.window={};
env.CustomEvent=CustomEvent;
const files=['life.js','npc-motion.js','npc-world.js'];
if (require('fs').existsSync(resolve(__dirname,'npc-fallback.js'))) files.unshift('npc-fallback.js');
for (const name of files) {
  vm.runInNewContext(readFileSync(resolve(__dirname,name),'utf8'),env);
}
const state=env.window.CampusLife.fresh();
state.weather=0;
const player=new j(spawn.x,spawn.y,spawn.z);
const floor=(x,z)=>world.liquid(x,z) ? Infinity : world.floorAt(x,z);
const actors=new campus.me(), events=[], frames=[], bus=new EventTarget();
const updateState={mode:'walk',position:player,disabled:false};
let lin,t=0;
const npcs=env.window.CampusNpcWorld.attach({
  ...env.window.CampusLife, budget:()=>6,
  scene:actors,roads:env.roads,floor,
  avatar(style) {
    const a=campus.makeAvatar(style);
    a.umbrella=new campus.me(); // Observe the visibility flag without loading the HUD.
    if (style==='teal') lin=a;
    return a;
  },
  events:{dispatchEvent(e) {
    events.push(e.type);
    console.log(t/1000,e.type,e.detail.reason||'');
    assert.notEqual(e.type,'blocked');
    bus.dispatchEvent(e);
  }}
});
// Optional cross-branch check. Drive the real dialogue buttons with an in-memory DOM.
let social,topic,save,xp=0;
if (require('fs').existsSync(resolve(__dirname,'npc-social.js'))) {
  for (const file of ['npc-dialogue.js','npc-social.js']) {
    vm.runInNewContext(readFileSync(resolve(__dirname,file),'utf8'),env);
  }
  const doc={createElement(){
    return {children:[],appendChild(el){this.children.push(el);},focus(){},remove(){},setAttribute(){}};
  }};
  doc.body=doc.createElement();
  social=env.CampusNpcSocial.attach({
    window:{document:doc,addEventListener:noop,removeEventListener:noop},
    profileId:'solo',sites:env.window.CampusLife.sites,events:bus,world:npcs,
    saveSocial(id,data){xp+=env.CampusNpcSocial.reward(save,data);save=data;return true;}
  });
  topic=doc.body.children[0].children[1].children[0].children[4];
}
function tick() {
  npcs.update(t,state,player,'walk');
  social?.update({...updateState,time:t,minute:state.minute,weather:state.weather});
  const p=lin.root.position;
  assert.ok(lin.root.visible && npcs.count<=6);
  assert.equal(p.y,floor(p.x,p.z));
  assert.equal(lin.umbrella.visible,state.weather===2);
  if (t%250===0) frames.push([t,p.x,p.z,player.x,player.z,lin.root.rotation.y,state.weather,events.at(-1)]);
}
tick();
assert.equal(npcs.nearby().id,'npc-lin');
assert.ok(social ? social.interact() : npcs.beginTalk('npc-lin'));
const start=lin.root.position.clone();
for (t=50;t<=1500;t+=50) {
  if (t===500) state.minute=465;
  tick();
  assert.ok(lin.root.position.equals(start));
}
assert.ok(Math.abs(lin.root.rotation.y-Math.atan2(start.x-player.x,start.z-player.z))<.01);
if (social) { topic.onclick(); assert.equal(save.guide,'active'); }
else assert.ok(npcs.guideTo('npc-lin','library'));
const trail=[];
let maxGap=0,walked=0,prior=start;
for (;t<=220000;t+=50) {
  if (t===17000) state.weather=2;
  if (t===80000) state.minute=815;
  tick();
  const p=lin.root.position.clone();
  const step=p.distanceTo(prior);
  if (step>0) {
    assert.ok(step<.5);
    walked+=step;
    trail.push(p);
    prior=p;
  }
  maxGap=Math.max(maxGap,player.distanceTo(p));
  if (events.includes('arrived')) break;
  // Deliberately fall behind, then catch up along the same route with the real controller.
  let budget=t<8500 ? 0 : .28;
  while (budget>1e-6 && trail.length>10) {
    const target=trail[0], dx=target.x-player.x,dz=target.z-player.z;
    const d=Math.hypot(dx,dz);
    if (d<.001) { trail.shift(); continue; }
    const f=Math.min(1,budget/d);
    world.move(player,dx*f,dz*f);
    budget-=d*f;
    assert.ok(Math.hypot(player.x-target.x,player.z-target.z)<d+.0001);
  }
}
console.log({walked,maxGap,t,player,lin:lin.root.position});
assert.deepEqual(events.filter(e=>e!=='talkEnded'),['waiting','resumed','arrived']);
for (const p of [player,lin.root.position]) assert.ok(Math.hypot(p.x-78.423,p.z+6.154)<=3);
if (social) {
  assert.equal(save.guide,'done');
  assert.equal(save.people['npc-lin'].affinity,8);
  assert.equal(xp,20);
  console.log('Social module confirmed arrival and XP',xp);
  social.dispose();
}
frames.push([t,lin.root.position.x,lin.root.position.z,player.x,player.z,lin.root.rotation.y,state.weather,'arrived']);
npcs.dispose();
assert.equal(actors.children.length,0);
if (process.argv[3]) require('node:fs').writeFileSync(process.argv[3],JSON.stringify(frames));
})().catch(e=>{ console.error(e); process.exitCode=1; });
