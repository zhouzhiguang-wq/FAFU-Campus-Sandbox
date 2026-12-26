function createMotionQuality() {
  const desktopPixels = [1440000, 921600, 576000];
  const mobilePixels = [960000, 640000, 400000];
  let level = 0, previous = 0, frames = 0, average = 0, changed = -Infinity;
  let wasMoving = false, stalls = 0;
  if(typeof document!=="undefined") document.addEventListener("visibilitychange",()=>{wasMoving=false;stalls=0;frames=0});
  const state = {pressure: 0, ratio: 1};
  return function sample(time, moving, desktop, width, height, maximum) {
    const dt = time - previous;
    // Ignore background gaps, the wake-up frame and the final idle redraw.
    if (!moving || !wasMoving || dt <= 0 || dt > 500) {
      frames = 0;
      stalls = moving && wasMoving && dt>500 ? stalls+1 : 0;
      if(stalls>=2){level=Math.min(2,level+1);changed=time;stalls=0;}
    } else {
      stalls=0;
      average += (Math.min(dt, 120) - average) * (frames ? 0.22 : 1);
      frames++;
      if (time - changed > 550) {
        let next = level;
        if (frames >= 5 && average > 32) next = Math.min(2, level + 1);
        if (frames >= 36 && average < 19) next = Math.max(0, level - 1);
        if (next !== level) {
          level = next;
          changed = time;
          frames = 0;
        }
      }
    }
    previous = time;
    wasMoving = moving;
    const pixels = moving ? (desktop ? desktopPixels : mobilePixels)[level]
                          : (desktop ? 3200000 : 1800000);
    const cap = moving ? (level === 2 ? 0.8 : 1) : maximum;
    state.ratio = Math.min(maximum, cap, Math.sqrt(pixels / Math.max(1, width * height)));
    state.pressure = moving ? level : 0;
    return state;
  };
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
function yS(o,t,e){let n=o.getPixelRatio(),i=createMotionQuality(),s=new j,r=new tn,a=new gt,c=new Ro,f=[],d=[],A=new ie(1.18,0),u=new ie(1,0),l=new Ot(1,1,1,5,1,!0),h=/leaf_spray|leaf_tips|grove_detail|garden_blade|field_crop|garden_sprig|summer_sprays|marsh_|grass_blade/,p,m=-1/0,x=!1,memo=createMotionCell(),v={resetGround:memo.reset,invalidate:memo.reset,ratio:n,pressure:0,moving:!1,flight:null,update(g,w,M,E,y=!1){let b=x&&(s.distanceToSquared(g.position)>.001||1-Math.abs(r.dot(g.quaternion))>1e-7);s.copy(g.position),r.copy(g.quaternion),x=!0,(E||b)&&(m=w,clearTimeout(p),p=setTimeout(e,500));let P=w-m<420;o.getSize(a);let D=i(w,P,y,a.x,a.y,n),T=D.pressure;
if(!P&&v.moving)memo.reset();
if(P&&Qe){
  const budget=Qe.drivingCar ? (y?720000:480000) : (y?900000:640000);
  D.ratio=Math.min(D.ratio,Math.sqrt(budget*(T===2?.52:T===1?.74:1)/Math.max(1,a.x*a.y)));
}
return v.ratio=D.ratio,(v.moving!==P||!t.hasAttribute("data-motion"))&&(t.dataset.motion=P?"1":"0"),(v.pressure!==T||!t.hasAttribute("data-pressure"))&&(t.dataset.pressure=String(T)),v.pressure=T,v.moving=P,v.flight=M,v},begin(g,w){let M=v.pressure===2?46:v.pressure===1?68:96;memo.apply(g,w.position,v.pressure,Qe,ho,f,d,E=>{if(!E.isMesh||!E.material||Array.isArray(E.material)||E.isSkinnedMesh||Qe?.actors.has(E))return;let y=E.geometry,b=E.material;if(memo.protect(b.name)||E.children.length)return;if(b.name==="summer_sprays"||Qe&&E.name==="grove_forks"){f.push(E),E.visible=!1;return}if(E.isInstancedMesh&&(b.name==="site_parts"||b.name==="site_trim")){let T=y.parameters;y.type==="SphereGeometry"&&T.radius===1?(d.push(E,y),E.geometry=u):y.type==="CylinderGeometry"&&T.radiusTop===1&&T.radiusBottom===1&&T.height===1&&(d.push(E,y),E.geometry=l);return}if(!(y!=null&&y.attributes.position)||!E.frustumCulled)return;if(E.isInstancedMesh){b.name==="grove_foliage"&&y.type==="IcosahedronGeometry"&&y.attributes.position.count>60&&(d.push(E,y),E.geometry=A);return}if(y.boundingSphere||y.computeBoundingSphere(),c.copy(y.boundingSphere).applyMatrix4(E.matrixWorld),c.radius>8&&!h.test(b.name))return;let P=c.distanceToPoint(w.position);P>M&&(c.radius<P*(.009+.006*v.pressure)||h.test(b.name))&&(f.push(E),E.visible=!1)})},end(){for(;f.length;)f.pop().visible=!0;for(;d.length;){let g=d.pop();d.pop().geometry=g}}};return v}