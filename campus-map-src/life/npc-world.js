// Public coordinates are foot positions. Identities live here, never on pooled meshes.
(function (app) {
'use strict';
const cast = [
  ['npc-lin','林同学','teal',39.55,-334.9],
  ['npc-chen','陈学姐','orange',78.3,-7.5],
  ['npc-wang','王同学','purple',5.46,106.85]
];
function attach(ctx) {
  const {distance,facing,turn,clear,libraryPath,step,detour,trace} = window.CampusNpcMotion;
  const {network,sample,period,sites} = ctx;
  const route = network(ctx.roads);
  const capacity = ctx.mobile ? 3 : 6, range = ctx.mobile ? 40 : 62;
  const pool = [], crowd = [];
  let scene = ctx.scene, player, talking, guide, last, disposed = false;
  let phase, wet, waveUntil, now, account, visibleCount = 0;
  const fixed = cast.map(([id,name,style,x,z])=>({
    id,name,style,x,z,home:{x,z},yaw:0,heading:0,speed:0,trail:[]
  }));
  const lin = fixed[0];
  function emit(type,n,extra={}) {
    ctx.events.dispatchEvent(new CustomEvent(type,{detail:{id:n.id,...extra}}));
  }
  function canSee(n,radius) {
    return player && distance(n,player)<=radius && clear(ctx,n,player);
  }
  function nearby() {
    if (!player) return null;
    const n = talking || fixed.find(a=>a.mesh && !(a===lin && guide) && canSee(a,3));
    if (!n || (talking && !canSee(n,4))) return null;
    return {id:n.id,name:n.name,distance:distance(n,player),canTalk:true};
  }
  function beginTalk(id) {
    if (!id || talking || nearby()?.id!==id) return false;
    talking = fixed.find(n=>n.id===id);
    talking.speed = 0;
    waveUntil = now+1100;
    return true;
  }
  function endTalk(id=talking?.id,reason='closed') {
    if (!talking || talking.id!==id) return false;
    const n = talking;
    talking = null;
    emit('talkEnded',n,{reason});
    return true;
  }
  function guideTo(id,siteId) {
    if (guide || id!==lin.id || siteId!=='library' || talking!==lin || !canSee(lin,4)) return false;
    const points = libraryPath(route('gate','library'),sites.library);
    if (!points.length) return false;
    // If re-invited on the return trip, rejoin the route at the last junction.
    const passed = lin.trail.filter(p=>p.junction).length;
    for (const p of points) p.junction = true;
    const remaining = points.slice(passed);
    if (!remaining.length) remaining.push(points.at(-1));
    guide = {points:remaining,status:'walking'};
    if (!lin.trail.length) lin.trail.push(lin.home);
    endTalk(id,'guide');
    return true;
  }
  function cancelGuide(id=lin.id,reason='cancelled') {
    if (!guide || id!==lin.id) return false;
    guide = null;
    emit('cancelled',lin,{siteId:'library',reason});
    return true;
  }
  function retryGuide(id=lin.id) {
    if (id!==lin.id || guide?.status!=='blocked' || !guide.points.length) return false;
    const via = detour(ctx.floor,lin,guide.points[0]);
    if (!via) return false;
    guide.points.unshift(...via);
    guide.status = 'walking';
    return true;
  }
  function lead(dt) {
    const gap = distance(lin,player);
    lin.speed = 0;
    lin.heading = facing(lin,player);
    if (guide.status==='blocked') return;
    if (guide.status==='waiting') {
      if (gap>4) return;
      guide.status = 'walking';
      emit('resumed',lin,{siteId:'library'});
    } else if (gap>=8-1e-6) {
      guide.status = 'waiting';
      emit('waiting',lin,{siteId:'library'});
      return;
    }
    if (guide.points.length) {
      const target = guide.points[0];
      const speed = wet ? 2.6 : 2.35;
      const result = step(ctx.floor,lin,target,Math.min(speed*dt,8-gap));
      if (result==='blocked') {
        guide.status = 'blocked';
        emit('blocked',lin,{siteId:'library',options:['retry','cancel']});
        return;
      }
      lin.speed = speed;
      if (result==='reached') lin.trail.push(guide.points.shift());
    }
    if (guide.points.length) return;
    lin.speed = 0;
    const goal = {x:sites.library[1],z:sites.library[2]};
    if (distance(lin,goal)<=2 && distance(player,goal)<=3 && canSee(lin,3)) {
      guide = null;
      lin.pause = now+5000;
      emit('arrived',lin,{siteId:'library',position:{x:lin.x,y:lin.y,z:lin.z}});
    }
  }
  function idle(n,dt) {
    n.speed = 0;
    if (n.pause>now) return;
    const gap = distance(n,player);
    if (gap<.68) {
      // Yield a small step without dropping the mesh, even if the player stands on us.
      const angle = gap ? facing(n,player) : n.yaw;
      const delta = Math.min(dt*1.3,.7-gap);
      const p = trace(ctx.floor,n,{x:n.x+Math.sin(angle)*delta,z:n.z+Math.cos(angle)*delta});
      if (p) Object.assign(n,p);
      n.heading = angle;
      return;
    }
    const target = n.trail.at(-1) || (n.out ? n.home : {x:n.home.x+.85,z:n.home.z+.25});
    if (gap<.9 && distance(target,player)<gap) return;
    const result = step(ctx.floor,n,target,dt*(n.trail.length ? 1.65 : .48));
    if (result==='moving') n.speed = n.trail.length ? 1.65 : .48;
    else if (result==='reached' && n.trail.length) n.trail.pop();
    else {
      n.out = !n.out;
      n.pause = now+2400;
    }
  }
  // Anonymous walkers finish their segment when the timetable changes.
  function pedestrians(dt,candidates) {
    if (!crowd.length) {
      for (const start of Object.keys(sites)) {
        if (start===phase) continue;
        const path = route(start,phase);
        if (!path) continue;
        const count = Math.min(18,Math.max(2,Math.ceil(path.len/36)));
        for (let i=0;i<count;i++) crowd.push({
          rank:2,path,start,end:phase,d:path.len*(i+.25)/count,pace:1.06+(i%5)*.105
        });
      }
    }
    for (const n of crowd) {
      n.speed = n.pace*(wet ? 1.32 : 1);
      n.d += dt*n.speed;
      if (n.d>=n.path.len) {
        const end = n.end===phase ? n.start : phase;
        const next = route(n.end,end);
        if (next) { n.start=n.end; n.end=end; n.path=next; }
        n.d = 0;
      }
      const p = sample(n.path,n.d);
      n.range = distance(p,player);
      if (n.range>=range) continue;
      Object.assign(n,p);
      candidates.push(n);
    }
  }
  function render(candidates,dt,limit) {
    candidates.sort((a,b)=>a.rank-b.rank || a.range-b.range);
    const visible = [];
    for (const n of candidates) {
      if (visible.length===limit) break;
      if (!n.id) {
        if (visible.some(q=>distance(n,q)<1.5)) continue;
        n.y = ctx.floor(n.x,n.z);
      }
      if (Number.isFinite(n.y)) visible.push(n);
    }
    visibleCount = visible.length;
    for (const a of pool) {
      if (a.owner && !visible.includes(a.owner)) {
        a.owner.mesh = null;
        a.owner = null;
        a.root.visible = false;
      }
    }
    for (const n of visible) {
      if (!n.mesh) {
        let a = pool.find(m=>!m.owner && (!n.id || m.style===n.style));
        if (!a) {
          if (pool.length===capacity) release(pool.find(m=>!m.owner));
          const style = n.style || ['blue','red','green'][pool.length%3];
          a = ctx.avatar(style);
          a.style = style;
          scene.add(a.root);
          pool.push(a);
        }
        n.mesh = a;
        a.owner = n;
      }
      const a = n.mesh;
      a.root.visible = true;
      a.root.position.set(n.x,n.y,n.z);
      a.root.rotation.y = n.yaw;
      a.animate(dt,n.speed,n===talking && now<waveUntil,'walk');
      if (a.umbrella) a.umbrella.visible = wet;
    }
  }
  function release(a) {
    if (a.owner) a.owner.mesh = null;
    a.root.removeFromParent();
    a.dispose();
    pool.splice(pool.indexOf(a),1);
  }
  function reset(reason='reset') {
    player = null;
    endTalk(undefined,reason);
    cancelGuide(undefined,reason);
    while (pool.length) release(pool.at(-1));
    visibleCount = 0;
    crowd.length = 0;
    for (const n of fixed) {
      Object.assign(n,n.home,{speed:0,yaw:0,heading:0,out:false,pause:0,y:undefined});
      n.trail.length = 0;
    }
    last = undefined;
  }
  function update(t,s,pos,mode) {
    if (disposed) return;
    if (s.light || mode!=='walk' || !pos) {
      if (player) reset(s.light ? 'light' : mode);
      return;
    }
    const identity = ctx.multi?.identity || 'solo';
    if (player && account!==identity) reset('account');
    account = identity;
    player = pos;
    now = t;
    if (talking && !canSee(talking,4)) endTalk(talking.id,'lost');
    const pressure = ctx.pressure?.() || 0;
    const interval = (talking || guide ? 32 : ctx.mobile ? 100 : 66) + pressure*20;
    if (last!==undefined && t-last<interval) return;
    const dt = last===undefined ? 0 : Math.max(0,Math.min(.2,(t-last)/1000));
    last = t;
    const clock = period(s);
    phase = clock.id;
    wet = clock.weather===2;
    const candidates = [];
    for (const n of fixed) {
      n.range = distance(n,player);
      if (n.range>=range && !(n===lin && guide) && !n.trail.length) continue;
      n.y = ctx.floor(n.x,n.z);
      if (!Number.isFinite(n.y)) {
        if (guide && n===lin && guide.status!=='blocked') {
          guide.status = 'blocked';
          emit('blocked',lin,{siteId:'library',options:['retry','cancel']});
        }
        continue;
      }
      if (n===talking) {
        n.heading = facing(n,player);
        n.speed = 0;
      } else if (n===lin && guide) lead(dt);
      else idle(n,dt);
      n.yaw = turn(n.yaw,n.heading,dt);
      n.rank = n===talking || (n===lin && guide) ? 0 : 1;
      if (n.range<range) candidates.push(n);
    }
    pedestrians(dt,candidates);
    render(candidates,dt,ctx.budget(pressure));
  }
  return {
    update,reset,nearby,beginTalk,endTalk,guideTo,cancelGuide,retryGuide,
    move(next) { if (scene!==next) { reset('scene'); scene=next; } },
    dispose() { if (!disposed) { disposed=true; reset('dispose'); } },
    get count() { return visibleCount; }
  };
}
app.attach = attach;
})(window.CampusNpcWorld={});
