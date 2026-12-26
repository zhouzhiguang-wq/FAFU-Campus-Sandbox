const {readFileSync}=require('node:fs'),vm=require('node:vm');
// Run from the source checkout with the newly built Pages directory as argument.
// Exercise the actual controller and decoded campus geometry without a WebGL context.
const {resolve}=require('node:path');
const dir=process.argv[2];
if(!dir)throw Error('Pass the built gh-pages directory');
const src=readFileSync(resolve(dir,'assets/campus.js'),'utf8');
const noop=()=>{},mock=new Proxy(function(){return mock},{get(t,k){if(k===Symbol.toPrimitive)return ()=>''; if(k==='length')return 0; if(k===Symbol.iterator)return function*(){};return mock;}});
const env={console,fetch:()=>{throw Error("Unexpected remote fetch")},Response,Request,Headers,TextDecoder,atob,createImageBitmap:async()=>({}),location:{href:'https://example.test/',search:''},navigator:{userAgent:''},window:new Proxy({},{get:(_,k)=>k==="__THREE__"?undefined:mock}),document:mock,matchMedia:()=>({matches:false,addListener:noop,addEventListener:noop}),URL,URLSearchParams,TextDecoder,TextEncoder,Blob,performance,AbortController,clearTimeout,setTimeout,innerWidth:1280,innerHeight:720,Image:mock,self:mock};
const campus=vm.runInNewContext(src.slice(0,src.lastIndexOf('CG().catch('))+'return {Box:zn,makeAvatar:createCampusNetworkAvatar,gate:_8,Camera:_n,loader:J6,VD,j,kt,Z0,ke,me,Pt,ft,it,Co,oe,_e,WD,cr,Ta,T6,wX,yX,nS,Li,pS,xS,getGate:()=>Da,Et};})();',env,{timeout:8000,displayErrors:false});
const {VD,j,Z0,me,Pt,ft,it,Co,oe,_e,kt,WD}=campus;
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
// Isolate geometry at an open point near the north gate.
const x0=world.spawn.x, z0=world.spawn.z;
const probe=new Z0();
function triangle(name,points) {
  const geo=new ft();
  geo.setAttribute('position',new it(new Float32Array(points),3));
  const obj=new Pt(geo,new Co({name}));
  obj.position.set(x0,0,z0);
  probe.add(obj);
}
triangle('minxue_ramp_granite',[-1,.32,-2,-1,.32,2,3,.92,-2]);
triangle('minxue_ramp_granite',[3,.92,2,3,.92,-2,-1,.32,2]);
triangle('ls_fence',[1,0,-2,1,2,-2,1,0,2]);
const pillar=new _e(new campus.Box(1,1,1),new Co({name:'site_parts'}),1);
pillar.setMatrixAt(0,new kt().makeScale(.25,2,.25).setPosition(x0-1.25,1,z0));
probe.add(pillar);probe.updateMatrixWorld(true);
const sim=VD(probe,[]);
const start=sim.floorAt(x0,z0);
assert.ok(start>.47&&start<.54,'ramp foot support');
assert.ok(sim.floorAt(x0+.25,z0)>start,'uphill');
assert.equal(sim.floorAt(x0+1,z0),Infinity,'rail');
assert.equal(sim.floorAt(x0-1.25,z0),Infinity,'post');
const foot=new j(x0,start,z0);
for(let step=0;step<4;step++)sim.move(foot,.86,0);
assert.ok(foot.x-x0>.4 && foot.x-x0<=.571,'sprint into fence at 10 fps');
assert.ok(Math.abs(foot.y-sim.floorAt(foot.x,foot.z))<1e-6);
sim.move(foot,.5,.5);
assert.ok(foot.z-z0>.4 && foot.x-x0<=.571,'slide along fence');
foot.set(x0,start,z0);
sim.move(foot,-2.8,0);
assert.ok(foot.x>x0-.70 && foot.x<x0-.5,'long step must not tunnel through narrow post');
console.log('Ramp, rail, slide, high-speed post collision passed');

const listeners={}, elements=new Map();
const element=()=>({listeners:{},dataset:{},style:{setProperty:noop},classList:{add:noop,remove:noop,toggle:noop},addEventListener(k,f){this.listeners[k]=f},setAttribute:noop,querySelectorAll:()=>[],querySelector(){return this.child??=(element())},get firstElementChild(){return this.querySelector()},parentElement:{},getContext:()=>mock,focus:noop,width:360,height:360});
env.document={createElement:element,addEventListener:noop,getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id)}};
env.window={addEventListener(k,f){listeners[k]=f}};
env.navigator.userActivation={isActive:false};
const map=element(), camera=new campus.Camera(60,1,.05,3000);
const controls=campus.xS({camera,scene,trees:[],map,mobile:false,rotation:()=>0,onExit:noop,schedule:noop,onLight:noop,onRotate:noop});
let time=0;
const frames=(count,dt=16.66667)=>{for(let k=0;k<count;k++)controls.update(time+=dt,false)};
const key=(code,up=false)=>listeners[up?'keyup':'keydown']({code,preventDefault:noop});
const run=()=>elements.get('walk-run').listeners.click({});
frames(10);
const speedIs=expected=>assert.ok(Math.abs(Number(map.dataset.walkSpeed)-expected)<.03,'speed '+expected);
key('KeyW');frames(35);speedIs(2.6);
run();frames(32);speedIs(6.2);
key('ShiftLeft');frames(22);speedIs(8.6);
key('KeyW',true);key('ShiftLeft',true);frames(30);speedIs(0);
key('KeyR');frames(5);key('Space');frames(18);assert.equal(map.dataset.jump,'jump');frames(60);assert.equal(map.dataset.jump,'ground');
assert.ok(Math.abs(Number(map.dataset.walkPosition.split(',')[1])-world.spawn.y)<.02);
key('KeyW');frames(27);key('KeyW',true);frames(22);assert.equal(elements.get('walk-interact').hidden,false);
key('KeyF');frames(170);assert.ok(controls.drivingCar);
key('KeyF');frames(170);assert.ok(!controls.drivingCar);
controls.dispose();
const av=campus.makeAvatar('blue');av.animate(.016,6.2,false,'walk');assert.equal(av.root.children.length,2);av.dispose();
console.log("Gait speeds, jump landing, car entry and exit, avatar checks passed");

})().catch(err=>{console.error(err.stack?.slice(0,600));process.exitCode=1});
function verify(source){
  const section=source.slice(source.indexOf("function createMotionQuality()"),source.indexOf("function MS(o,t){",source.indexOf("function createMotionQuality()")));
  class Stub{copy(){return this}applyMatrix4(){return this}distanceToPoint(){return 300}}
  const actor={actors:new WeakSet()}, visibility={};
  const {sample,view}=new Function('document','j','tn','gt','Ro','ie','Ot','Qe','ho',section+';return {sample:createMotionQuality(),view:yS({getPixelRatio:()=>1},{},()=>{})}')({addEventListener:(k,f)=>(visibility[k]??=[]).push(f)},Stub,Stub,Stub,Stub,Stub,Stub,actor,false);
  const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
  const run=t=>sample(t,true,true,1920,1080,1).pressure;
  run(0);assert(run(600)===0,'isolated stall');visibility.visibilitychange.forEach(f=>f());assert(run(5000)===0,'background');run(5600);assert(run(6200)===1,'sustained stalls');
  for(let i=1;i<=60;i++)run(6200+16*i);
  assert(run(7200)===0,'recovery');
  const mesh=name=>({isMesh:true,visible:true,frustumCulled:true,geometry:{attributes:{position:{}},boundingSphere:{}},children:[],material:{name}});
  const nodes=['qs_asphalt','bridge_side_paver','campus_marking','sidewalk','summer_sprays','summer_sprays','site_parts'].map(mesh);
  actor.actors.add(nodes[5]);const inst=nodes[6],orig=inst.geometry;inst.isInstancedMesh=true;orig.parameters={radius:1};orig.type='SphereGeometry';
  let scans=0;const scene={traverseVisible(fn){scans++;nodes.forEach(fn)}};
  function draw(x){
    view.begin(scene,{position:{x,y:1,z:1}});
    assert(nodes.every((n,i)=>n.visible===(i!==4))&&inst.geometry!==orig,'road and actor protection');
    view.end();assert(nodes.every(n=>n.visible)&&inst.geometry===orig,'restoration');
  }
  for(let i=0;i<120;i++)draw(i/50);
  assert(scans===1,'reuse');draw(4);actor.drivingCar={};draw(4);view.invalidate();draw(4);view.pressure=1;draw(4);assert(scans===5,'invalidate');
  return '120 frames in one cell, 1 scan. Road, actor, geometry, transition and stall checks passed.';
}

console.log(verify(src));
