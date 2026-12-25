// One self-contained HTML file. Each revision has its own cache so a failed
// download cannot replace the last working campus on a headset.
const revision='5ef427af77b4d987087f149ff3d0d51885824d5672bbbb3afbca97f0e3ff45d3';
const page=self.registration.scope;
const prefix='fafu-vr:'+page+':';
const cacheName=prefix+revision;
if(!new URL(page).pathname.endsWith('/vr/')||page!==new URL('./',self.location.href).href)
  throw Error('Unexpected VR scope');

async function valid(response){
  if(response?.status!==200||!/^text\/html\b/i.test(response.headers.get('content-type')))return false;
  const hash=await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer());
  return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')===revision;
}
async function read(){
  const response=await caches.match(page,{cacheName,ignoreVary:true});
  return await valid(response)?response:null;
}
async function save(){
  if(await read())return;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),45000);
  try{
    const response=await fetch(page,{cache:'no-store',redirect:'error',signal:controller.signal});
    if(!await valid(response))throw Error('VR download does not match this release');
    const cache=await caches.open(cacheName);
    await cache.put(page,response);
    if(!await read())throw Error('VR cache verification failed');
  }finally{clearTimeout(timer);}
}
self.addEventListener('install',event=>{
  event.waitUntil(save().then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    await self.clients.claim();
    // Cleanup is best effort. Never touch the main campus or other sites
    // hosted under the same GitHub Pages origin.
    try{
      for(const key of await caches.keys())
        if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
    }catch{}
  })());
});
self.addEventListener('message',event=>{
  const port=event.ports[0];
  if(!port||!['vr-check','vr-save'].includes(event.data))return;
  event.waitUntil((async()=>{
    try{
      if(event.data==='vr-save')await save();
      port.postMessage({saved:!!await read(),revision});
    }catch(error){port.postMessage({saved:false,error:error.name});}
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||request.mode!=='navigate')return;
  const url=new URL(request.url);
  url.search=url.hash='';
  if(url.href!==page&&url.href!==page+'index.html')return;
  event.respondWith((async()=>{
    const stored=await read().catch(()=>null);
    if(stored)return stored;
    // If storage was cleared, keep the online page usable. Never serve an
    // unchecked cache entry or show a blank screen when the network is down.
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),15000);
    try{return await fetch(request,{signal:controller.signal});}
    catch{
      return new Response('<!doctype html><meta charset="utf-8"><title>离线沙盘</title>'+
        '<h1>离线沙盘不可用</h1><p>请联网后重新打开此页，点击保存到头显。</p><a href="./">重试</a>',
        {status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
    }finally{clearTimeout(timer);}
  })());
});
