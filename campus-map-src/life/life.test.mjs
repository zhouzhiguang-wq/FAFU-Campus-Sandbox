import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=(await Promise.all(['npc-fallback.js','life.js'].map(p=>readFile(new URL(p,import.meta.url),'utf8')))).join('\n');
class El{
  constructor(){this.children=[];this.style={};this.dataset={};this.hidden=false;}
  append(n){this.children.push(n);n.parent=this;}
  remove(){this.parent.children=this.parent.children.filter(n=>n!==this);}
  addEventListener(){}setAttribute(){}focus(){}
}
const hud=new El(),saved=new Map();
const window={addEventListener(){},removeEventListener(){}};
const document={getElementById:()=>hud,createElement:()=>new El()};
const localStorage={setItem:(k,v)=>saved.set(k,v),getItem:k=>saved.get(k)};
vm.runInNewContext(source,{window,document,localStorage,performance,EventTarget});
const {fresh,period,restore,advance,action,credit,network,sample,sites,attach}=window.CampusLife;
const pos=id=>({x:sites[id][1],z:sites[id][2],y:.2});
test('daily activities, distance, vehicle, recovery and reload',()=>{
  const s=fresh();
  assert.match(action(s,'lunch',pos('gate'),'walk'),/步行/);
  assert.match(action(s,'lunch',pos('lunch'),'car'),/下车/);
  s.values[0]=25;
  action(s,'lunch',pos('lunch'),'walk');assert.equal(s.money,48);assert.ok(s.values[0]>60);
  const copy=restore(JSON.stringify(s));
  assert.match(action(copy,'lunch',pos('lunch'),'walk'),/已经/);
  advance(copy,1440);assert.equal(copy.money,60);
  action(copy,'lunch',pos('lunch'),'walk');action(copy,'dorm',pos('dorm'),'walk');
  assert.ok(copy.values[1]>=55);
  assert.equal(restore('broken').minute,435);
});
test('rain changes schedule and blocks track activity',()=>{
  const s=fresh();s.minute=1030;s.weather=0;
  assert.equal(period(s).id,'track');s.weather=2;assert.equal(period(s).id,'library');
  assert.match(action(s,'track',pos('track'),'walk'),/雨天/);
  s.weather=0;action(s,'track',pos('track'),'walk');assert.equal(s.xp,20);
  s.weather=-1;const before=period(s).weather;advance(s,180);assert.notEqual(period(s).weather,before);
});
test('replay after reconnect cannot double credit the server stamp',()=>{
  const s=fresh(),data={stamps:[{day:20400,spot:'gate'}]};
  assert.equal(credit(s,data),1);assert.equal(credit(s,data),0);
  assert.equal(credit(restore(JSON.stringify(s)),data),0);
  assert.equal(s.xp,30);assert.equal(s.values[4],12);
});
const roads=[{kind:'walk',pts:[[37,-333],[37,-260],[78,-6],[153,98],[173,210]]}];
test('NPC follows segments, obeys mobile cap, changes weather, and is removed on exit',()=>{
  const route=network(roads)('gate','library');assert.equal(sample(route,40).z,-293);
  const actors=new Set(),scene={add(a){actors.add(a);}};
  const multi={ready:false,subscribe(){},identity:null};
  const avatar=()=>({root:{position:{set(){}},rotation:{},removeFromParent(){actors.delete(this);}},umbrella:{},animate(){},dispose(){}});
  const life=attach({roads,scene,multi,avatar,onOpen(){},floor:()=>0,mobile:true});
  life.update(pos('gate'),0,500,'walk',0);
  assert.ok(actors.size>0&&actors.size<=3);
  life.toggle();assert.equal(life.open,true);
  const panel=hud.children.at(-1),weather=panel.children[3];
  weather.selectedIndex=3;weather.onchange();life.update(pos('gate'),0,1100,'walk',0);
  assert.equal(hud.children[0].hidden,false);
  panel.children[4].onclick();life.update(pos('gate'),0,1400,'walk',0);assert.equal(actors.size,0);
  multi.identity='other';life.update(pos('gate'),0,1700,'walk',0);
  life.dispose();assert.equal(hud.children.length,0);assert.equal(actors.size,0);
  assert.equal(JSON.parse(saved.get('fafu:life:v1:solo')).light,true);
  assert.equal(JSON.parse(saved.get('fafu:life:v1:other')).light,false);
  const again=attach({roads,scene,multi,avatar,onOpen(){},floor:()=>0,mobile:true});
  again.dispose();assert.equal(hud.children.length,0);
});
