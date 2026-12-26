// Road guidance for the published walking viewer. Routes are advisory.
window.CampusAssist = function ({ roads, places, onOpen }) {
  const el = (tag, text) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };
  const button = text => { const b = el('button', text); b.type = 'button'; return b; };
  const root = el('div');
  root.className = 'campus-assist';
  const toggle = button('校园导航 · G');
  const panel = el('section'); panel.hidden = true;
  const title = el('strong', '前往校园地点');
  const close = button('关闭');
  const select = el('select'); select.setAttribute('aria-label', '选择目的地');
  select.append(el('option', '选择目的地'));
  const list = [...places.values()].filter(p => p.kind !== 'planned' && p.bounds && p.name)
    .sort((a,b) => a.name.localeCompare(b.name, 'zh-CN'));
  list.forEach((p,i) => { const option = el('option', p.name); option.value = String(i); select.append(option); });
  select.options[0].value = '';
  const go = button('开始导航'), stop = button('停止导航');
  const hint = el('p', '路线依据校园道路估算，请留意桥梁和入口。');
  const rooms = el('p');
  for (const [id, name] of [['library','图书馆室内体验'], ['dining','食堂室内体验']]) {
    const link = el('a', name); link.href = './interior.html?room=' + id;
    link.target = '_blank'; link.rel = 'noopener'; rooms.append(link, document.createTextNode(' '));
  }
  panel.append(title, close, select, go, stop, hint, rooms);
  const status = el('div'); status.className = 'campus-assist-status'; status.hidden = true;
  const arrow = el('span', '↑'), label = el('span'); status.append(arrow,label);
  root.append(toggle,panel,status); document.getElementById('walk-hud').append(root);
  let graph, destination = null, path = [], suffix = [], cursor = 0, last = 0, reroute = 0;
  function show(value) {
    panel.hidden = !value; toggle.setAttribute('aria-expanded', String(value));
    if (value) { onOpen(); select.focus(); } else toggle.focus({preventScroll:true});
  }
  toggle.onclick = () => show(panel.hidden);
  close.onclick = () => show(false);
  root.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); show(false); } });
  function build() {
    const nodes = [], cells = new Map(), cell = 4;
    const key = (x,z) => Math.floor(x/cell) + ',' + Math.floor(z/cell);
    const distance = (a,b) => Math.hypot(a.x-b.x, a.z-b.z);
    function add(x,z,y) {
      const node = {x,z,y, edges:[]}, index = nodes.length; nodes.push(node);
      const cx = Math.floor(x/cell), cz = Math.floor(z/cell);
      for (let dx=-1;dx<=1;dx++) for (let dz=-1;dz<=1;dz++) {
        for (const j of cells.get((cx+dx)+','+(cz+dz)) || []) {
          const other = nodes[j], d = distance(node,other);
          if (d <= 2.7 && Math.abs(y-other.y) <= 1.2) {
            node.edges.push([j,d]); other.edges.push([index,d]);
          }
        }
      }
      const k = key(x,z); if (!cells.has(k)) cells.set(k,[]); cells.get(k).push(index);
      return index;
    }
    for (const road of roads) {
      let prev = -1;
      for (let i=1;i<road.length;i++) {
        const a=road[i-1], b=road[i];
        if (!a || !b || !Number.isFinite(a[0]+a[1]+b[0]+b[1])) { prev=-1; continue; }
        const count=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2));
        if (prev<0) prev=add(a[0],a[1],a[2]||0);
        for (let k=1;k<=count;k++) {
          const t=k/count, next=add(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(a[2]||0)+((b[2]||0)-(a[2]||0))*t);
          const d=distance(nodes[prev],nodes[next]);
          nodes[prev].edges.push([next,d]); nodes[next].edges.push([prev,d]); prev=next;
        }
      }
    }
    function nearest(p) { let best=-1, d=Infinity; nodes.forEach((n,i) => { const q=distance(n,p); if(q<d){d=q;best=i;} }); return best; }
    function route(start, goal) {
      const from=nearest(start), to=nearest(goal); if(from<0||to<0) return [];
      const dist=new Float64Array(nodes.length); dist.fill(Infinity); dist[from]=0;
      const parent=new Int32Array(nodes.length); parent.fill(-1);
      const heap=[];
      function push(v) { let i=heap.length; heap.push(v); while(i>0){const p=(i-1)>>1;if(heap[p][0]<=v[0])break;heap[i]=heap[p];i=p;}heap[i]=v; }
      function pop() { const top=heap[0], v=heap.pop(); if(heap.length){let i=0;while(true){let c=i*2+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[c][0]>=v[0])break;heap[i]=heap[c];i=c;}heap[i]=v;}return top; }
      push([0,from]);
      while(heap.length) { const [d,i]=pop(); if(d!==dist[i])continue; if(i===to)break;
        for(const [j,w] of nodes[i].edges) if(d+w<dist[j]){dist[j]=d+w;parent[j]=i;push([d+w,j]);}
      }
      if(!Number.isFinite(dist[to]))return [];
      const result=[]; for(let i=to;i>=0;i=parent[i]) {result.push(nodes[i]);if(i===from)break;}
      return result.reverse();
    }
    return {route};
  }
  function calculate(pos) {
    if (!graph) graph=build();
    const bounds=destination.bounds;
    const entrance=destination.approachView || destination.streetView || destination.courtyardView;
    const point=entrance && entrance.position;
    const goal=Array.isArray(point) ? {x:point[0],z:point[2]} :
      {x:(bounds.min.x+bounds.max.x)/2,z:(bounds.min.z+bounds.max.z)/2};
    path=graph.route(pos,goal); cursor=0;
    suffix = new Float64Array(path.length);
    for(let i=path.length-2;i>=0;i--) suffix[i]=suffix[i+1]+Math.hypot(path[i+1].x-path[i].x,path[i+1].z-path[i].z);
    status.hidden=false;
    label.textContent=destination.name+' · 正在导航'; arrow.textContent='↑';
    if (!path.length) {label.textContent=destination.name+' · 暂无连通道路';arrow.textContent='·';}
  }
  let current = null;
  go.onclick = () => {
    if (select.value==='') return;
    destination=list[Number(select.value)]; path=[]; reroute=0; last=0;
    if (current) calculate(current);
    show(false);
  };
  stop.onclick = () => { destination=null; path=[]; status.hidden=true; show(false); };
  return {
    get open() { return !panel.hidden; },
    toggle() { show(panel.hidden); },
    update(pos,yaw,time) {
      current={x:pos.x,z:pos.z};
      if (!destination || !panel.hidden || time-last<180) return;
      last=time;
      if (!path.length) { if (!reroute) {calculate(current);reroute=time;} return; }
      let nearest=cursor, best=Infinity;
      for(let i=cursor;i<path.length;i++){const d=Math.hypot(path[i].x-pos.x,path[i].z-pos.z);if(d<best){best=d;nearest=i;}if(i>nearest+12)break;}
      if(best>18 && time-reroute>2500){calculate(current);reroute=time;return;}
      cursor=nearest;
      while(cursor<path.length-1 && Math.hypot(path[cursor].x-pos.x,path[cursor].z-pos.z)<4) cursor++;
      const goal=path[Math.min(cursor+2,path.length-1)], dx=goal.x-pos.x,dz=goal.z-pos.z;
      const angle=Math.atan2(-dx,-dz)-yaw;
      arrow.style.transform='rotate('+(-angle*180/Math.PI)+'deg)';
      let remaining=Math.hypot(path[cursor].x-pos.x,path[cursor].z-pos.z);
      remaining+=suffix[cursor]||0;
      label.textContent=destination.name+' · '+(remaining<5?'已到附近':Math.round(remaining)+' 米');
    },
    dispose() { root.remove(); }
  };
};
