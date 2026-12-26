import test from 'node:test';
import assert from 'node:assert/strict';
import {createGroundPass} from './ground-motion.mjs';

function fixture() {
  const sphere = {
    copy(s) {this.radius=s.radius; this.x=s.x; return this;},
    applyMatrix4() {return this;},
    distanceToPoint(p) {return Math.abs(this.x-p.x)-this.radius;}
  };
  const mesh = (x, radius = .2) => ({
    visible:true, isMesh:true, frustumCulled:true, children:[], material:{name:'detail'},
    geometry:{attributes:{position:{}}, boundingSphere:{radius,x}}
  });
  const actor = mesh(200), near = mesh(5), far = mesh(120), building = mesh(250, 35);
  const trees = Object.assign(mesh(0),{isInstancedMesh:true});
  const foliage = mesh(10);
  foliage.material.name = 'summer_sprays';
  const original = trees.geometry, proxy = {};
  const pass = createGroundPass(sphere);
  const scene = {scans:0,traverseVisible(visit){
    this.scans++;
    for(const m of [actor, near, far, building, trees, foliage]) if (m.visible) visit(m);
  }};
  const camera = {position:{x:0,y:1.7,z:0}};
  const player = {actors:new WeakSet([actor]),drivingCar:null};
  function frame(level=0, night=false) {
    const hide=[], swap=[];
    const simplify = m => {swap.push(m,m.geometry);m.geometry=proxy;};
    try {
      pass.apply(scene,camera,player,level,night,hide,swap,simplify);
      assert.ok(actor.visible && building.visible);
      assert.equal(near.visible, camera.position.x < 100);
      assert.equal(trees.geometry,proxy);
      return far.visible;
    } finally {
      for(const m of hide) m.visible=true;
      for(let i=0;i<swap.length;i+=2) swap[i].geometry=swap[i+1];
      assert.ok(far.visible && foliage.visible && trees.geometry===original);
    }
  }
  return {scene,player,camera,frame,pass,foliage};
}

test('reuse scans while walking and driving, restore after every draw',()=>{
  for (const speed of [4.8, 23]) {
    const {scene,player,camera,frame}=fixture();
    if (speed>5) player.drivingCar={};
    for(let i=0;i<120;i++){
      camera.position.x=speed*i/60;
      assert.equal(frame(),false);
    }
    assert.ok(scene.scans <= (speed>5 ? 8 : 4));
  }
});

test('recheck on entering/exiting car, night, pressure, tile replacement and teleport',()=>{
  const {scene,player,camera,frame,pass}=fixture();
  frame();frame();
  assert.equal(scene.scans,1);
  player.drivingCar={};frame();
  player.drivingCar=null;frame();
  frame(0,true);frame(1,true);
  pass.reset();frame(1,true);
  assert.equal(scene.scans,6);
  camera.position.x=120;
  assert.equal(frame(1,true),true);
  assert.equal(scene.scans,7);
});

test('a mesh disabled externally stays disabled after cache reuse',()=>{
  const {foliage}=fixture();
  const pass=createGroundPass({});
  const scene={traverseVisible(visit){if(foliage.visible)visit(foliage);}};
  const camera={position:{x:0,y:0,z:0}},player={actors:new WeakSet()};
  const hidden=[];
  foliage.visible=true;
  pass.apply(scene,camera,player,0,false,hidden,[],()=>{});
  assert.equal(hidden.length,1);
  hidden[0].visible=true;
  hidden.length=0;
  foliage.visible=false;
  pass.apply(scene,camera,player,0,false,hidden,[],()=>{});
  assert.equal(hidden.length,0);
  assert.equal(foliage.visible,false);
});
