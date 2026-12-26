// Original walkers, used when an interactive NPC module is not installed.
window.CampusNpcFallback=function({sites,period,dist}){
// Build once from the corrected minimap centerlines. Preserve explicit road junctions.
function network(roads){
  const nodes=new Map(),paths=new Map();
  function node(x,z){
    const k=x.toFixed(2)+','+z.toFixed(2);
    if(!nodes.has(k))nodes.set(k,{x,z,links:[]});
    return nodes.get(k);
  }
  for(const {pts,kind} of roads){
    if(kind==='external')continue;
    let prev;
    for(const [x,z] of pts){
      const n=node(x,z);
      if(prev&&prev!==n){
        const len=Math.hypot(x-prev.x,z-prev.z);
        prev.links.push([n,len]);n.links.push([prev,len]);
      }
      prev=n;
    }
  }
  const all=[...nodes.values()];
  const near=id=>all.reduce((a,n)=>!a||dist(n,id)<dist(a,id)?n:a,null);
  function route(start,end){
    const key=start+end;if(paths.has(key))return paths.get(key);
    const first=near(start),last=near(end);
    if(!first||!last)return null;
    const queue=[first],d=new Map([[first,0]]),parent=new Map();
    while(queue.length){
      queue.sort((a,b)=>d.get(b)-d.get(a));
      const n=queue.pop();if(n===last)break;
      for(const [v,w] of n.links){
        const total=d.get(n)+w;
        if(total<(d.get(v)??Infinity)){d.set(v,total);parent.set(v,n);queue.push(v);}
      }
    }
    let line=[];
    if(d.has(last))for(let n=last;n;n=parent.get(n))line.unshift(n);
    if(line.length<2&&last.links.length)line=[last.links[0][0],last];
    const lengths=[0];
    for(let i=1;i<line.length;i++)lengths.push(lengths[i-1]+Math.hypot(line[i].x-line[i-1].x,line[i].z-line[i-1].z));
    const result=lengths.at(-1)>0?{line,lengths,len:lengths.at(-1)}:null;
    paths.set(key,result);return result;
  }
  return route;
}
function sample(path,d){
  const {line,lengths}=path;
  let i=1;while(i<line.length-1&&lengths[i]<d)i++;
  const a=line[i-1],b=line[i],f=(d-lengths[i-1])/(lengths[i]-lengths[i-1]);
  return {x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f,yaw:Math.atan2(a.x-b.x,a.z-b.z)};
}
function people(ctx){
  let visibleCount=0;
  const route=network(ctx.roads),pool=[],students=[],styles=['teal','orange','purple','blue','red','green'];
  let scene=ctx.scene,phase='',last=-Infinity;
  function reset(){visibleCount=0;for(const a of pool){a.root.removeFromParent();a.dispose();}pool.length=0;}
  function update(t,s,pos,mode){
    if(s.light||mode!=='walk'){if(pool.length)reset();last=t;return;}
    const pressure=ctx.pressure?.()||0;
    if(t-last<(ctx.mobile?100:66)+pressure*20)return;
    const dt=Math.min(.25,(t-last)/1000);last=t;
    const {id,weather}=period(s),wet=weather===2;
    if(phase!==id){
      phase=id;students.length=0;
      for(const start of Object.keys(sites)){
        if(start===id)continue;
        const path=route(start,id);if(!path)continue;
        const count=Math.min(18,Math.max(2,Math.ceil(path.len/36)));
        for(let i=0;i<count;i++)students.push({path,d:path.len*(i+.25)/count,speed:1.06+(i%5)*.105});
      }
    }
    const nearby=[];
    for(const n of students){
      n.d+=dt*n.speed*(wet?1.32:1);
      if(n.d>n.path.len+8)n.d=0;
      if(n.d>=n.path.len)continue;
      const p=sample(n.path,n.d),range=Math.hypot(pos.x-p.x,pos.z-p.z);
      if(range<(ctx.mobile?40:62)&&range>1.1)nearby.push({...p,range,n});
    }
    nearby.sort((a,b)=>a.range-b.range);
    const visible=[];
    for(const p of nearby){
      if(visible.length>=ctx.budget(pressure))break;
      if(visible.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<1.5))continue;
      p.y=ctx.floor(p.x,p.z);
      if(!Number.isFinite(p.y))continue;
      visible.push(p);
    }
    visibleCount=visible.length;
    for(const a of pool){a.root.visible=false;if(!visible.some(p=>p.n===a.student))a.student=null;}
    for(const p of visible){
      let a=pool.find(b=>b.student===p.n)||pool.find(b=>!b.student);
      if(!a){a=ctx.avatar(styles[pool.length]);pool.push(a);scene.add(a.root);}
      a.student=p.n;a.root.visible=true;
      a.root.position.set(p.x,p.y,p.z);a.root.rotation.y=p.yaw;
      a.animate(dt,p.n.speed*(wet?1.32:1),false,'walk');
      a.umbrella.visible=wet;
    }
  }
  return {update,reset,dispose:reset,get count(){return visibleCount;},
    nearby(){return null;},beginTalk(){return false;},endTalk(){},guideTo(){return false;},
    move(next){scene=next;for(const a of pool)scene.add(a.root);}};
}

return {network,sample,people};
};
