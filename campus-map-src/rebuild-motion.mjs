import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
function patch(source){
  function edit(a,b){
    if(source.split(a).length!==2) throw Error('Unexpected viewer anchor '+a);
    source=source.replace(a,()=>b);
  }
  edit('let wasMoving = false;', 'let wasMoving = false, stalls = 0;\n  if(typeof document!=="undefined") document.addEventListener("visibilitychange",()=>{wasMoving=false;stalls=0;frames=0});');
  edit('frames = 0;\n    } else {', 'frames = 0;\n      stalls = moving && wasMoving && dt>500 ? stalls+1 : 0;\n      if(stalls>=2){level=Math.min(2,level+1);changed=time;stalls=0;}\n    } else {\n      stalls=0;');
  edit('x=!1,v={ratio:n,pressure:0,moving:!1,flight:null','x=!1,memo=createMotionCell(),v={invalidate:memo.reset,ratio:n,pressure:0,moving:!1,flight:null');
  edit('function yS(o,t,e){',createMotionCell.toString()+'\nfunction yS(o,t,e){');
  edit('68:96;g.traverseVisible(E=>{if(!E.isMesh)return;let y=E.geometry,b=E.material;', '68:96;memo.apply(g,w.position,v.pressure,Qe,ho,f,d,E=>{if(!E.isMesh||!E.material||Array.isArray(E.material)||E.isSkinnedMesh||Qe?.actors.has(E))return;let y=E.geometry,b=E.material;if(memo.protect(b.name)||E.children.length)return;');
  edit('F=document.getElementById("drive-pad");function z(', 'F=document.getElementById("drive-pad");const actors=new WeakSet;for(const root of [A.root,C.root])root.traverse(node=>actors.add(node));function z(');
  edit('{velocity:p,update:ao,resize:Ut','{actors,velocity:p,update:ao,resize:Ut');
  edit('function PG(o,t){var n;', 'function PG(o,t){jr?.invalidate();var n;');
  edit('function gG(){Qe&&(', 'function gG(){jr?.invalidate();Qe&&(');
  edit('D.begin(E,y);try{o.render(E,y)}finally{D.end()}','try{D.begin(E,y);o.render(E,y)}finally{D.end()}');
  edit('Ue.render(Te.scene,Kt),Yn||e?', 'i&&Ue.getPixelRatio()!==Math.min(1,i.ratio)&&Ue.setPixelRatio(Math.min(1,i.ratio)),Ue.render(Te.scene,Kt),Yn||e?');
  return source;
}
function createMotionCell(){
  // Memoize one camera cell, so walking across campus never grows the cache.
  const hidden=[], swaps=[];
  const road=/road|asphalt|lane|pav(?:er|ing|ement)|curb|kerb|slab|sidewalk|marking|bridge|tread|track|qs_|paint|crosswalk|路面|桥面|标线/i;
  let scene,player,night,pressure,x,y,z,car;
  function reset(){scene=player=null;hidden.length=swaps.length=0}
  function apply(world,p,level,actor,dusk,hide,replace,visit){
    const driving=!!actor?.drivingCar, size=driving?6:3;
    const cx=Math.floor(p.x/size),cy=Math.floor(p.y/size),cz=Math.floor(p.z/size);
    if(scene===world&&player===actor&&pressure===level&&night===dusk&&car===driving&&x===cx&&y===cy&&z===cz){
      for(const node of hidden)if(node.visible){hide.push(node);node.visible=false}
      for(let i=0;i<swaps.length;i+=3){
        const node=swaps[i];
        if(node.visible&&node.geometry===swaps[i+1]){
          replace.push(node,node.geometry);node.geometry=swaps[i+2];
        }
      }
      return;
    }
    reset();
    world.traverseVisible(visit);
    for(const node of hide)hidden.push(node);
    for(let i=0;i<replace.length;i+=2)swaps.push(replace[i],replace[i+1],replace[i].geometry);
    scene=world;player=actor;pressure=level;night=dusk;car=driving;x=cx;y=cy;z=cz;
  }
  return {apply,reset,protect:name=>road.test(name)};
}
const hash=b=>createHash('sha256').update(b).digest('hex');
const dir=process.argv[2];
if(!dir)throw Error('Specify clean gh-pages checkout 01a3735');
const js=resolve(dir,'assets/campus.js'),html=resolve(dir,'index.html');
const input=await readFile(js,'utf8');
if(hash(input)!=='c8da636f8a39a27d3a1251b94262504cf1fe859a4a55d63ae2e3ee0ed803e8d3')throw Error('Wrong base');
const output=patch(input);
new Script(output);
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
console.log(verify(output));
const data=Buffer.from(output);
let index=await readFile(html,'utf8');
const raw=index.match(/\{"title":"三维程序"[^\n]*?"sha256":"[a-f0-9]{64}"\}/)[0];
const m=JSON.parse(raw);
if(m.sha256!==hash(input))throw Error('Wrong manifest');
m.size=data.length;m.sha256=hash(data);m.url='./assets/campus.js?v='+m.sha256.slice(0,12);m.chunks=[];
for(let start=0;start<data.length;start+=m.step){
  const chunk=data.subarray(start,start+m.step),name='assets/boot/viewer-'+m.chunks.length+'.bin';
  await writeFile(resolve(dir,name),chunk);
  m.chunks.push('./'+name+'?v='+hash(chunk).slice(0,12));
}
await writeFile(js,data);
await writeFile(html,index.replace(raw,JSON.stringify(m)));
