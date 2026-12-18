const { nodes, roads, buildings, planned, sites, waters, ground, greens, nurseries, libraryGround, westernBank, sports, metresPerPixel, viewBox } =
  JSON.parse(document.getElementById('layout-data').textContent);
const map = document.getElementById('campus');
const search = document.getElementById('search');
const results = document.getElementById('results');
const selection = document.querySelector('.selection');
const scale = document.getElementById('scale');
const plannedToggle = document.getElementById('show-planned');
const areaButtons = [...document.querySelectorAll('[data-area]')];
const svg = 'http://www.w3.org/2000/svg';
const items = new Map();
const modelLink = document.getElementById('model-link');
const baseLink = modelLink.href;
function normalizeName(value) {
  return value.normalize('NFKC').toLowerCase().replace(/\s+/g, '')
    .replace(/[一二三四五六七八九]/g, n => '零一二三四五六七八九'.indexOf(n))
    .replace(/(\d)号?楼/g, '$1');
}
let view = viewBox;
let active = null;
let drag = null;
let dragged = false;

function draw(tag, attrs, parent = map) {
  const element = document.createElementNS(svg, tag);
  for (const [name, value] of Object.entries(attrs)) element.setAttribute(name, value);
  parent.append(element);
  return element;
}
function polygon(points, className, parent = map) {
  return draw('polygon', { points: points.map(pair => pair.join(',')).join(' '), class: className }, parent);
}
function path(points, className, width, parent) {
  return draw('polyline', {
    points: points.map(pair => pair.join(',')).join(' '),
    class: className,
    'stroke-width': width,
  }, parent);
}
function nameAt(value, [x, y], className, size = 10, parent = map) {
  const label = draw('text', { x, y, class: className, 'font-size': size }, parent);
  label.textContent = value;
  return label;
}
function boxOf(points, buffer) {
  const xs = points.map(point => point[0]);
  const ys = points.map(point => point[1]);
  const left = Math.min(...xs) - buffer;
  const top = Math.min(...ys) - buffer;
  return [left, top, Math.max(...xs) + buffer - left, Math.max(...ys) + buffer - top];
}
function mapPoint(x, y) {
  return new DOMPoint(x, y).matrixTransform(map.getScreenCTM().inverse());
}
function updateView(next, area = null) {
  view = next;
  map.setAttribute('viewBox', view.join(' '));
  for (const button of areaButtons) button.setAttribute('aria-pressed', String(button.dataset.area === area));
  const unitsOnScreen = map.getScreenCTM()?.a ?? 0;
  const scaleWidth = map.clientWidth < 440 ? 75 : 115;
  const metres = [500, 200, 100, 50, 25, 10].find(distance => distance / metresPerPixel * unitsOnScreen <= scaleWidth) ?? 10;
  scale.style.width = (metres / metresPerPixel * unitsOnScreen).toFixed(0) + 'px';
  scale.firstChild?.remove();
  scale.prepend(document.createTextNode(metres + ' 米'));
  if (!scale.querySelector('span')) scale.append(document.createElement('span'));
  map.classList.toggle('detail', view[2] < 500);
}
function zoom(factor, [x, y] = [view[0] + view[2] / 2, view[1] + view[3] / 2]) {
  const width = Math.max(95, Math.min(1250, view[2] * factor));
  factor = width / view[2];
  updateView([x - (x - view[0]) * factor, y - (y - view[1]) * factor, width, view[3] * factor]);
}
function register(item, element, points) {
  if (!items.has(item.id)) items.set(item.id, { ...item, shapes: [], points: [] });
  const result = items.get(item.id);
  result.shapes.push(element);
  result.points.push(...points);
  element.dataset.feature = item.id;
  if (element.tagName !== 'text') {
    const title = draw('title', {}, element);
    title.textContent = item.name;
  }
}
function highlight(id, focus = false) {
  if (active) for (const shape of active.shapes) shape.classList.remove('selected');
  active = items.get(id);
  const target = new URL(baseLink);
  if (active && active.zone !== '道路与步道' && !['G03','L08'].includes(id)) target.searchParams.set('place',id);
  if (id === 'G03') {
    target.searchParams.set('place','P12');
    target.searchParams.set('angle','laneView');
  }
  modelLink.href = target.href;
  if (!active) return;
  for (const shape of active.shapes) shape.classList.add('selected');
  for (const button of results.querySelectorAll('.entry')) button.setAttribute('aria-current', String(button.dataset.item === id));
  document.getElementById('selection-name').textContent = active.name;
  document.getElementById('selection-tag').textContent = active.zone;
  document.getElementById('selection-info').textContent = active.note ?? (active.approx ? '位置或接线依据现有图像估绘，现场通行情况待核。' : '');
  selection.hidden = false;
  if (focus) updateView(boxOf(active.points, active.zone === '道路与步道' ? 45 : 65));
}

for (const outline of ground) polygon(outline, 'ground');
for (const outline of waters) polygon(outline, 'water');
for (const {name,outline} of greens) {
  const field = /^西区试验田 (\d+)$/.exec(name);
  const area = polygon(outline,field ? 'cultivation bed-'+(Number(field[1])%4) : 'green');
  if(field) draw('title',{},area).textContent = name;
}
for (const item of nurseries) polygon(item.outline, 'shelter');
polygon(westernBank.marsh,'marsh');
for(const pool of westernBank.pools)polygon(pool,'water');
const cabin=polygon(westernBank.cabin,'cabin');
draw('title',{},cabin).textContent='小木屋（轮廓估计，周边建筑待核）';
for (const item of sports) {
  const site = sites.find(place => place.id==='L09');
  register({...site,zone:'体育区'},polygon(item.outline,'field plot'),item.outline);
}

for(const area of [libraryGround.apron,libraryGround.drive])polygon(area,'library-paving');
const roadOutline = draw('g', {});
const roadMeshes = draw('g', {});
const roadGroups = new Map();
for (const road of roads) {
  const positions = [nodes[road.from], ...road.via, nodes[road.to]];
  const width = road.approx ? Math.min(road.width, 2.4) : road.width;
  if (!road.approx) path(positions, 'road road-outline', width + 1.8, roadOutline);
  const element = path(positions, 'road road-' + road.kind + (road.approx ? ' approx' : ''), width, roadMeshes);
  if (road.roundabout) {
    const {center:[cx,cy], outer, inner} = road.roundabout;
    draw('circle', {cx,cy,r:outer,fill:'#f9f4e3',stroke:'#c0c9b9','pointer-events':'none'}, roadMeshes);
    draw('circle', {cx,cy,r:inner,class:'green','pointer-events':'none'}, roadMeshes);
  }
  const site = road.siteId && sites.find(item => item.id === road.siteId);
  if (site) {
    register({...site,zone:'校门与桥梁'},element,positions);
    continue;
  }
  const group = road.name;
  if (!roadGroups.has(group)) roadGroups.set(group, 'road-' + road.id);
  const id = roadGroups.get(group);
  register({
    ...road, id, zone: '道路与步道',
    note: road.approx ? '部分路段位置或连通关系待核。' : '',
  }, element, positions);
  if (road.approx) items.get(id).note = '部分路段位置或连通关系待核。';
}

polygon(libraryGround.stair,'library-stair');
for(const [key,label] of [['exit','图书馆北侧车库出口'],['entry','图书馆南侧车库入口']]){
  const area=polygon(libraryGround[key],'library-garage');
  draw('title',{},area).textContent=label;
}
const buildingShapes = draw('g', {});
const buildingNames = draw('g', {});
for (const building of buildings) {
  const area = boxOf(building.outline, 0);
  const [x, y] = [area[0] + area[2] / 2, area[1] + area[3] / 2];
  const unit = polygon(building.outline, 'plot', buildingShapes);
  unit.dataset.zone = building.zone;
  unit.dataset.id = building.id;
  for (const court of building.courts ?? []) polygon(court, 'court', buildingShapes);
  if(building.trainingRoof)polygon(building.trainingRoof,'training-roof',buildingShapes);
  register(building, unit, building.outline);
  const service = ['P10', 'P11', 'P12', 'P13', 'P14'].includes(building.id);
  const name = building.name.replace('敏学园 ', '').replace('鹿鸣苑 ', '').replace('鹤鸣苑 ', '');
  const size = service ? 9 : 9.3;
  const label = nameAt(name, [x, y + 3], 'name' + (service ? ' service-name' : ''), size, buildingNames);
  if (building.id === 'T11') label.textContent = '教学实验楼';
  if (building.id === 'P12') label.textContent = '快递驿站';
  if (building.id === 'P13') label.textContent = '车棚';
  if (building.id === 'P14') label.textContent = '分类屋';
  if (building.id === 'P05') label.setAttribute('y', y - 12);
  if (building.id === 'P09') label.textContent = '配套楼';
  if (building.id === 'P08') label.setAttribute('y', y - 15);
  if (building.id === 'P03') label.setAttribute('y', y - 10);
  register(building, label, []);
}
polygon([[863,709],[915,720],[902,807],[851,817],[842,804],[849,726]], 'field', buildingShapes)
  .setAttribute('pointer-events', 'none');

for (const site of sites) {
  const zone = site.kind === 'sport' ? '体育区' : site.kind === 'gate' || site.kind === 'bridge' ? '校门与桥梁' : '景观与地标';
  const [x, y] = site.point;
  const symbol = draw('circle', { cx: x, cy: y, r: 3.6, class: 'site ' + (site.kind ?? '') + (site.approx ? ' approx' : '') });
  register({ ...site, zone }, symbol, [site.point]);
  const name = site.name.replace('（大致位置）', '');
  const offset = site.id==='L06' ? [x,y+13] : site.kind === 'gate' || site.id === 'L08' ? [x, y + 12] : [x, y - 8];
  register({ ...site, zone }, nameAt(name, offset, 'name site-name', 9), []);
}
for (const [name, position, rotation] of [
  ['溪源宫路', [784,229], 7], ['里尾路', [807,850], 21], ['至简西路', [885,356], -79],
  ['至简东路', [951,355], -79], ['四洲路', [999,403], 11], ['天演路', [1138,554], -76],
  ['侯官环路', [901,483], 8], ['群己路', [965,714], 11], ['海国环路', [1230,527], -79],
]) {
  const label = nameAt(name, position, 'road-name', 9.5);
  label.setAttribute('transform', 'rotate(' + [rotation, ...position].join(' ') + ')');
}
const planning = draw('g', { display: 'none' });
for (const item of planned) {
  const shape = polygon(item.outline, 'plot plan-shape', planning);
  register({ ...item, zone: '待核建筑', approx: true }, shape, item.outline);
}

const zones = ['公共服务', '图书馆岛', '北门西侧', '敏学园', '鹿鸣苑', '鹤鸣苑', '体育区', '校门与桥梁', '景观与地标', '道路与步道', '待核建筑'];
function updateResults() {
  const key = normalizeName(search.value);
  const entries = [...items.values()].filter(item => {
    if (item.zone === '待核建筑' && !plannedToggle.checked) return false;
    return [item.id, item.name, item.zone, ...(item.aliases ?? [])].some(value => normalizeName(value).includes(key));
  });
  results.replaceChildren();
  for (const zone of zones) {
    const group = entries.filter(item => item.zone === zone);
    if (!group.length) continue;
    const title = document.createElement('h3');
    title.textContent = zone;
    results.append(title);
    for (const item of group) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'entry';
      button.dataset.item = item.id;
      button.textContent = item.name;
      button.setAttribute('aria-current', String(item.id === active?.id));
      results.append(button);
    }
  }
  if (!entries.length) {
    const empty = document.createElement('p');
    empty.textContent = '没有找到匹配的位置。';
    results.append(empty);
  }
}
results.addEventListener('click', event => {
  const item = event.target.closest('.entry');
  if (item) highlight(item.dataset.item, true);
});
search.addEventListener('input', updateResults);
plannedToggle.addEventListener('change', () => {
  planning.setAttribute('display', plannedToggle.checked ? 'inline' : 'none');
  updateResults();
});
const areas = {
  all: viewBox,
  teaching: [762, 235, 524, 351],
  island: [777, 389, 397, 279],
  residence: [905, 621, 310, 302],
  west: [565, 511, 290, 293],
};
for (const button of areaButtons) {
  button.addEventListener('click', () => updateView(areas[button.dataset.area], button.dataset.area));
}
document.getElementById('larger').addEventListener('click', () => zoom(0.75));
document.getElementById('smaller').addEventListener('click', () => zoom(4 / 3));
map.addEventListener('wheel', event => {
  event.preventDefault();
  const point = mapPoint(event.clientX, event.clientY);
  zoom(event.deltaY > 0 ? 1.16 : 0.86, [point.x, point.y]);
}, { passive: false });
map.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  const matrix = map.getScreenCTM().inverse();
  drag = { x: event.clientX, y: event.clientY, matrix, view };
  dragged = false;
});
map.addEventListener('pointermove', event => {
  if (!drag) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!dragged && Math.hypot(dx, dy) < 4) return;
  if (!dragged) map.setPointerCapture(event.pointerId);
  dragged = true;
  map.classList.add('dragging');
  const [x, y, width, height] = drag.view;
  updateView([x - dx * drag.matrix.a, y - dy * drag.matrix.d, width, height]);
});
for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave']) {
  map.addEventListener(eventName, () => {
    drag = null;
    map.classList.remove('dragging');
  });
}
map.addEventListener('click', event => {
  if (dragged) return;
  const item = event.target.closest('[data-feature]');
  if (item) highlight(item.dataset.feature);
});
const query = new URLSearchParams(location.search);
const initial = query.get('place') ?? query.get('building');
if(query.get('area')==='east'&&!initial)updateView([943,305,344,434]);
else updateView(areas.all, 'all');
updateResults();
if (initial && items.has(initial)) {
  if (items.get(initial).zone === '待核建筑') {
    plannedToggle.checked = true;
    plannedToggle.dispatchEvent(new Event('change'));
  }
  highlight(initial,true);
}
new ResizeObserver(() => updateView(view, areaButtons.find(button => button.getAttribute('aria-pressed') === 'true')?.dataset.area)).observe(map);
