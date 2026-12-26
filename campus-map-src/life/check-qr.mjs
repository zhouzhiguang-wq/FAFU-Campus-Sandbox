import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';

const root=process.argv[2];
if(!root)throw Error('Pass the built Pages directory');
const canonical='https://zhouzhiguang-wq.github.io/FAFU-Campus-Sandbox/';
for(const page of ['index.html','life.html']){
  const html=readFileSync(resolve(root,page),'utf8');
  const boot=Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g),m=>m[1]).find(s=>s.includes('window.campusBoot ='));
  function setup(ua,clipboard){
    const els=new Map(),auto={getAttribute:()=> 'auto'};
    function get(id){
      if(!els.has(id))els.set(id,{hidden:true,value:canonical,focus(){},select(){},setSelectionRange(a,b){this.range=[a,b]},
        getAttribute:()=>'',setAttribute(){},addEventListener(k,f){this[k]=f;},
        querySelector(q){return q.includes('data-start')?auto:get(id+q)},querySelectorAll(){return []}});
      return els.get(id);
    }
    const window={};
    vm.runInNewContext(boot,{document:{getElementById:get,body:{classList:{remove(){}}}},
      window,navigator:{userAgent:ua,clipboard},matchMedia:()=>({matches:false}),location:{href:canonical,search:''},
      URLSearchParams,clearTimeout(){},setTimeout(){}});
    return {get,boot:window.campusBoot};
  }
  test(page+' WeChat landing, copy and single launch',async()=>{
    assert.equal(html.split('readonly hidden value="'+canonical+'"').length,3);
    let copied='',calls=0;
    const {get,boot}=setup('iPhone MicroMessenger',{writeText:async s=>{copied=s;}});
    assert.equal(get('qr-help').hidden,false);
    get('qr-helpbutton').click();await Promise.resolve();
    assert.equal(copied,canonical);
    boot.connect(()=>calls++);assert.equal(calls,0);
    get('life-launch').click();get('life-launch').click();
    assert.equal(calls,1);assert.ok(boot.openWalk&&boot.openLife);
    assert.equal(get('loading-mode').textContent,'校园生活 · 北门');
  });
  test(page+' denied clipboard, interruption, retry and WebGL failure',async()=>{
    const {get,boot}=setup('Android',{writeText:async()=>{throw Error('permission denied')}});
    assert.equal(get('qr-help').hidden,true);
    get('walk-launch').click();assert.ok(boot.openWalk&&!boot.openLife);
    let retried=0;boot.interrupted('offline',()=>retried++);
    assert.equal(get('qr-recover').hidden,false);
    get('qr-recoverbutton').click();await Promise.resolve();
    assert.equal(get('qr-recoverinput').hidden,false);
    assert.deepEqual(get('qr-recoverinput').range,[0,canonical.length]);
    get('retry').click({preventDefault(){}});assert.equal(retried,1);
    assert.equal(get('qr-recover').hidden,true);
    boot.fail('WebGL');assert.equal(get('qr-recover').hidden,false);
    const b=setup('MicroMessenger');b.get('qr-helpbutton').click();
    assert.equal(b.get('qr-helpinput').hidden,false);
  });
}
