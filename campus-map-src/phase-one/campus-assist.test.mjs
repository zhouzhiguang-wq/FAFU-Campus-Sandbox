import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('./campus-assist.js',import.meta.url),'utf8');
function setup(roads) {
  class Element {
    constructor(tag){this.tag=tag;this.children=[];this.hidden=false;this.options=this.children;this.value='';this.style={};}
    append(...nodes){this.children.push(...nodes);}
    setAttribute(){}
    addEventListener(){}
    focus(){}
    remove(){this.removed=true;}
  }
  const hud=new Element('div'), document={
    createElement:t=>new Element(t),createTextNode:t=>t,getElementById:()=>hud
  };
  const window={};vm.runInNewContext(source,{window,document,Math,Map,Float64Array,Int32Array,String,Number,Infinity});
  let opened=0;
  const assist=window.CampusAssist({roads,places:new Map([['p',{name:'图书馆',bounds:{min:{x:19,z:0},max:{x:21,z:2}}}]]),onOpen(){opened++;}});
  const root=hud.children[0], [toggle,panel,status]=root.children;
  const [, ,select,go,stop]=panel.children;
  return {assist,toggle,panel,status,select,go,stop,get opened(){return opened;}};
}
test('navigation opens, follows connected roads and stops',()=>{
  const s=setup([[[0,0],[10,0],[20,0]]]);
  s.toggle.onclick();assert.equal(s.opened,1);assert.equal(s.assist.open,true);
  s.assist.update({x:0,z:0},0,200);s.select.value='0';s.go.onclick();
  assert.equal(s.assist.open,false);assert.equal(s.status.hidden,false);
  s.assist.update({x:4,z:0},0,500);
  assert.match(s.status.children[1].textContent,/图书馆/);
  s.stop.onclick();assert.equal(s.status.hidden,true);
});
test('disconnected roads report no route',()=>{
  const s=setup([[[0,0],[2,0]],[[19,0],[21,0]]]);
  s.assist.update({x:0,z:0},0,200);s.select.value='0';s.go.onclick();
  assert.match(s.status.children[1].textContent,/暂无连通道路/);
});
