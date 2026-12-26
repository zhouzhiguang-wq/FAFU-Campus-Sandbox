// NPC movement in campus metres. Keep the map's junctions and test the floor between frames.
(function (app) {
'use strict';
const distance = (a,b) => Math.hypot(a.x-b.x,a.z-b.z);
const facing = (a,b) => Math.atan2(a.x-b.x,a.z-b.z);
function turn(yaw,target,dt) {
  const delta = Math.atan2(Math.sin(target-yaw),Math.cos(target-yaw));
  return yaw + Math.max(-7*dt,Math.min(7*dt,delta));
}
function trace(floor,a,b,spacing=.11) {
  const count = Math.max(1,Math.ceil(distance(a,b)/spacing));
  let y = a.y;
  for (let i=1;i<=count;i++) {
    const next = floor(a.x+(b.x-a.x)*i/count,a.z+(b.z-a.z)*i/count);
    if (!Number.isFinite(next) || Math.abs(y-next)>.34) return null;
    y = next;
  }
  return {x:b.x,y,z:b.z};
}
function clear(ctx,a,b) {
  if (!Number.isFinite(a.y) || !Number.isFinite(b.y) || Math.abs(a.y-b.y)>.85) return false;
  if (ctx.hasLineOfSight && !ctx.hasLineOfSight(a,b)) return false;
  const end = trace(ctx.floor,a,b,.14);
  return !!end && Math.abs(end.y-b.y)<.36;
}
function libraryPath(path,site) {
  if (!path?.line?.length) return [];
  const points = path.line.map(({x,z})=>({x,z}));
  // The north gate's median crosses the first centreline. Use its west passage.
  if (distance(points[0],{x:38.4,z:-328.1})<1 &&
      distance(points[1] || points[0],{x:33.6,z:-304.9})<1) {
    points.splice(1,0,{x:33.9,z:-317.7},{x:33.2,z:-311.7});
  }
  const goal = {x:site[1],z:site[2]};
  if (distance(points.at(-1),goal)<3) points.pop();
  points.push(goal);
  return points;
}
// Follow one segment at a time. Don't skip a corner even after a suspended tab.
function step(floor,n,target,amount) {
  const d = distance(n,target);
  if (d<.001) return 'reached';
  const t = Math.min(1,amount/d);
  const next = trace(floor,n,{x:n.x+(target.x-n.x)*t,z:n.z+(target.z-n.z)*t});
  if (!next) return 'blocked';
  n.heading = facing(n,target);
  Object.assign(n,next);
  return t===1 ? 'reached' : 'moving';
}
// Only run on an explicit retry. Test both shoulders before inserting a small bypass.
function detour(floor,a,b) {
  const d = distance(a,b);
  if (!d) return [];
  const x = (b.x-a.x)/d, z = (b.z-a.z)/d;
  const point = (f,s) => ({x:a.x+f*x-s*z,z:a.z+f*z+s*x});
  const end = point(Math.min(7,d),0);
  if (trace(floor,a,end)) return [];
  for (const side of [1,-1,2,-2,3,-3,4,-4]) {
    const p = trace(floor,a,point(0,side));
    const q = p && trace(floor,p,point(Math.min(7,d),side));
    if (q && trace(floor,q,end)) return [p,q,end];
  }
  return null;
}
Object.assign(app,{distance,facing,turn,trace,clear,libraryPath,step,detour});
})(window.CampusNpcMotion={});
