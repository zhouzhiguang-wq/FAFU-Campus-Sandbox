import { createMotionQuality } from './motion-quality.mjs';
import {alignEast,placeBlock} from './survey-east-grid.mjs';
import {addTrainingBay,addEastAprons} from './survey-training-bay.mjs';
import {clearZijinShore} from './survey-zijin-bank.mjs';
import {addZijinShore} from './survey-zijin-shore.mjs';
import {addLibrarySouth} from './survey-library-south.mjs';
import { addRidgeTrees } from './survey-hills.mjs';
import { archQingyun,alignWaterfront } from './survey-qingyun.mjs';
import {clearSouthWing} from './survey-minxue-shell.mjs';
import {addMinxue301} from './survey-minxue-301.mjs';
import {alignMinxueLane} from './survey-minxue-lane.mjs';
import {minxueWalk} from './survey-minxue-walk.mjs';
import { alignRamp } from './survey-minxue-ramp.mjs';
import {alignLumingLane,addLumingLane} from './survey-luming-lane.mjs';
import { alignLumingSigns, addLumingNight } from './survey-luming-night.mjs';
import { addShopPath } from './survey-shop-path.mjs';
import { addClinicGarden,retireClinicShrubs } from './survey-clinic.mjs';
import { addHemingEntrance } from './survey-heming-entrance.mjs';
import { addHemingFacade } from './survey-heming-facade.mjs';
import { addHemingTrees,retireHemingTrees } from './survey-heming-trees.mjs';
import { hemingPlaza } from './survey-heming-plaza.mjs';
import { alignHemingIsland } from './survey-heming-island.mjs';
import {addWutong} from './survey-wutong-building.mjs';
import {clearAuditorium} from './survey-auditorium.mjs';
import {alignTwinDetail} from './survey-twin-detail.mjs';
import {alignLanding} from './survey-bowen-shore.mjs';
import {clearLibraryEntry} from './survey-street.mjs';
import {clearLibraryExit} from './survey-library-exit.mjs';
import {clearFarm} from './survey-farm-clear.mjs';
import {addFarm} from './survey-farm-banks.mjs';
import {cutWutongRamp} from './survey-wutong-ramp.mjs';
import { alignHemingRoad } from './survey-heming-road.mjs';
import { addShopNight } from './survey-shop-night.mjs';
import { alignRende } from './survey-rende-align.mjs';
import { alignMeadow } from './survey-meadow.mjs';
import { pondEdges } from './survey-east-banks.mjs';
import {alignTrack} from './survey-align.mjs';
import { alignHongyi } from './survey-hongyi.mjs';
import { alignWestRoad } from './survey-west-road.mjs';
import {alignSports} from './survey-sports.mjs';
import { surveyMaterials, identifyPanes } from './survey-light.mjs';
import { surveyDetail } from './survey-details.mjs';
import * as THREE from 'three';
import { addLandscape,groundPoint } from './campus-landscape.mjs';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { loadGLB, streamDetails } from './campus-stream.mjs';
import { addDaylight, addFieldActivity, addNightLighting, textureFieldSurfaces } from './campus-environment.mjs';
import { addWaterSurfaces } from './campus-water.mjs';
import {addLingyunFlags,clearLingyunFlags} from './survey-lingyun-flags.mjs';
import {clearSouthStreet} from './survey-south-clear.mjs';
import {clearLumingFour,addLumingFour} from './survey-luming-four.mjs';
import {clearJingyi,addJingyi} from './survey-jingyi.mjs';
import {addSouthStreet} from './survey-south-street.mjs';
import {addEastBike} from './survey-east-bike.mjs';

const byId = (id) => document.getElementById(id);
const map = byId('map');
const viewport = byId('viewport');
const status = byId('status');
const directory = byId('directory');
const label = byId('selected-label');
const results = byId('results');
const planToggle = byId('plan');
const flightToggle = byId('flight-toggle');
const flightHelp = byId('flight-help');
const nightToggle = byId('night-toggle');
const moonView = byId('moon-view');
const groups = [
  ['teaching', '教学楼'], ['residence', '宿舍'], ['public', '公共建筑'],
  ['sports', '体育场馆'], ['landmark', '校门、桥梁与地标'], ['planned', '总图待核轮廓'],
];
const featureIndex = new Map();
const raycaster = new THREE.Raycaster();
const selectedMeshes = [];
const pointer = new THREE.Vector2();
const home = new THREE.Vector3(-25, 3, 4);
const viewDirection = new THREE.Vector3(.25, 1.17, 1).normalize();
const boundsSize = new THREE.Vector3();
const anchor = new THREE.Vector3();
const needle = byId('needle');
const compactScreen = window.matchMedia('(max-width: 700px)');
const touchFlight = window.matchMedia('(pointer: coarse), (max-width: 700px)');
function onMediaChange(query,callback) {
  if (query.addEventListener) query.addEventListener('change',callback);
  else query.addListener(callback);
}
function flightLabel() {
  flightToggle.textContent = flight ? '退出飞行' : touchFlight.matches ? '触屏飞行' : '键盘飞行';
}
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const movementKeys = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ShiftLeft', 'ShiftRight']);
const movement = new THREE.Vector3();
const forward = new THREE.Vector3();
const right = new THREE.Vector3();
const eyeHeight = 1.7;
const maxPitch = Math.PI/2 - .015;
let active = null;
let transition = null;
let flight = null;
let topView = null;
let pending = false;
const sampleQuality = createMotionQuality();
const previousPosition = new THREE.Vector3();
const previousRotation = new THREE.Quaternion();
const drawingSize = new THREE.Vector2();
let maximumRatio = 1, havePose = false, movingUntil = -Infinity, settleTimer;

function adjustResolution(time, animating) {
  const changed = havePose && (previousPosition.distanceToSquared(camera.position) > .001 ||
    1 - Math.abs(previousRotation.dot(camera.quaternion)) > 1e-7);
  previousPosition.copy(camera.position);
  previousRotation.copy(camera.quaternion);
  havePose = true;
  if (animating || changed) {
    movingUntil = time + 420;
    clearTimeout(settleTimer);
    settleTimer = setTimeout(scheduleFrame, 500);
  }
  const inMotion = time < movingUntil;
  renderer.getSize(drawingSize);
  const {ratio} = sampleQuality(time, inMotion, !touchFlight.matches,
    drawingSize.x, drawingSize.y, maximumRatio);
  if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
  return inMotion;
}
let sceneTick = null;
let renderer;
let camera;
let controls;
let scene;
let updateDaylight;
let updateActivity;
let updateWater;
let updateGlazing;
let applyNight;
let night = false;

function setDirectory(open) {
  directory.hidden = !open;
  const details = byId('details');
  if (!open && compactScreen.matches) map.append(details);
  else directory.insertBefore(details,directory.querySelector('.directory-foot'));
  byId('buildings').setAttribute('aria-expanded', String(open));
}

function addFeatureEntry(feature, parent) {
  const bounds = new THREE.Box3().setFromObject(parent);
  if (bounds.isEmpty()) return;
  const meshes = [];
  parent.traverse((mesh) => {
    if (!mesh.isMesh) return;
    mesh.userData.campusFeature = feature.id;
    mesh.receiveShadow = true;
    mesh.castShadow = feature.kind !== 'planned' && feature.id !== 'S01'
      && !mesh.material?.transparent;
    meshes.push(mesh);
  });
  const entry = { ...feature, parent, bounds, meshes };
  parent.visible = feature.kind !== 'planned';
  featureIndex.set(feature.id, entry);
}

function normalizeName(value) {
  return value.normalize('NFKC').toLowerCase().replace(/\s+/g, '')
    .replace(/[一二三四五六七八九]/g, n => '零一二三四五六七八九'.indexOf(n))
    .replace(/(\d)号?楼/g, '$1');
}

function listBuildings() {
  const query = normalizeName(byId('query').value);
  const category = byId('category').value;
  const children = [];
  for (const [kind, name] of groups) {
    if (category && category !== kind) continue;
    if (kind === 'planned' && !planToggle.checked) continue;
    const entries = [...featureIndex.values()].filter((feature) => feature.kind === kind
      && [feature.name, ...(feature.aliases ?? [])].some(name =>
        normalizeName(name).includes(query)));
    if (!entries.length) continue;
    const heading = document.createElement('h3');
    heading.className = 'group';
    heading.textContent = name;
    children.push(heading);
    for (const feature of entries) {
      const button = document.createElement('button');
      button.className = 'feature';
      button.type = 'button';
      button.textContent = feature.name;
      button.setAttribute('aria-current', String(feature.id === active?.id));
      button.dataset.id = feature.id;
      children.push(button);
    }
  }
  if (!children.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = '没有符合条件的建筑';
    children.push(empty);
  }
  results.replaceChildren(...children);
}

function scheduleFrame() {
  if (sceneTick !== null) {
    clearTimeout(sceneTick);
    sceneTick = null;
  }
  if (pending || !renderer) return;
  pending = true;
  requestAnimationFrame(frame);
}

const placeLabels = byId('place-labels');
const labelToggle = byId('labels-toggle');
const planLink = byId('plan-link');
const planUrl = planLink.href;
const markers = [];
const overviewNames = new Map([
  ['P01','博文图书馆'],['R01','鹤鸣苑'],['T04','敏学园'],['R04','鹿鸣苑'],
  ['S01','弘毅田径场'],['G01','北门'],['L10','孔子像'],['G02','南门'],
  ['P03','仁德楼'],['P04','子衿餐厅'],['P05','梧桐餐厅'],['P06','弘毅文体馆'],['T05','庄启程楼'],
]);

function addLabels() {
  const order = new Set([...overviewNames.keys(),...featureIndex.keys()]);
  for (const id of order) {
    const feature = featureIndex.get(id);
    if (!feature || feature.kind === 'planned') continue;
    const point = feature.bounds.getCenter(new THREE.Vector3());
    point.y = feature.bounds.max.y + 1;
    const button = document.createElement('button');
    button.type = 'button';
    button.hidden = true;
    button.className = 'place-name';
    button.addEventListener('click', () => {
      if (compactScreen.matches) setDirectory(false);
      selectFeature(feature,true);
    });
    placeLabels.append(button);
    markers.push({id,point,button,name:feature.name.split('（')[0].replaceAll(' ','')});
  }
  labelToggle.addEventListener('click', () => {
    labelToggle.setAttribute('aria-pressed',String(labelToggle.getAttribute('aria-pressed')!=='true'));
    scheduleFrame();
  });
}

// Project from the same bounds as picking. Prioritise district names at campus scale.
function positionLabels() {
  const distance = controls.getDistance();
  placeLabels.hidden = !!flight || topView==='moon' || distance<110 ||
    labelToggle.getAttribute('aria-pressed')!=='true' || controls.getPolarAngle()>1.26;
  if (placeLabels.hidden) return;
  const width=viewport.clientWidth, height=viewport.clientHeight;
  const boxes = [];
  const far = distance>440 && topView!=='east';
  if (active && !label.hidden) boxes.push([parseFloat(label.style.left)*width/100,
    parseFloat(label.style.top)*height/100,active.name.length*8+26]);
  for (const {id,point,button,name} of markers) {
    const title = far ? overviewNames.get(id) : name;
    anchor.copy(point).project(camera);
    const x = Math.round((anchor.x+1)*width/2), y = Math.round((1-anchor.y)*height/2);
    const half = (title?.length ?? 0)*6.2+16;
    const hidden = !title || id===active?.id || Math.abs(anchor.z)>1 ||
      x<half || x>width-half || y<40 || y>height-40 || (x<88 && y<101) ||
      (x>width-86 && y>height-164) ||
      boxes.some(([cx,cy,r])=>Math.abs(y-cy)<37 && Math.abs(x-cx)<half+r);
    button.hidden = hidden;
    if (hidden) continue;
    boxes.push([x,y,half]);
    if (button.textContent!==title) button.textContent=title;
    button.style.left=x+'px';
    button.style.top=y+'px';
  }
}

function renderLabel() {
  const heading = flight ? flight.look.y : controls.getAzimuthalAngle();
  needle.style.transform = `rotate(${heading}rad)`;
  if (!active || flight) {
    label.hidden = true;
    return;
  }
  active.bounds.getCenter(anchor);
  anchor.y = active.bounds.max.y + 1.8;
  anchor.project(camera);
  label.hidden = Math.abs(anchor.x) > .95 || Math.abs(anchor.y) > .93 || anchor.z > 1 || anchor.z < -1;
  if (!label.hidden) {
    label.style.left = `${(anchor.x+1)*50}%`;
    label.style.top = `${(1-anchor.y)*50}%`;
  }
}

function frame(time) {
  pending = false;
  if (nightPass?.prepare) {
    // Paint the loader before the first night draw can block on shaders.
    syncNightDetails();
    nightPass.prepare = false;
    reportNight(50);
    scheduleFrame();
    return;
  }
  let fraction = 1;
  if (transition) {
    fraction = THREE.MathUtils.clamp((time-transition.start)/transition.duration,0,1);
    const mix = THREE.MathUtils.smootherstep(fraction,0,1);
    camera.position.lerpVectors(transition.from, transition.to, mix);
    camera.position.y += 4*mix*(1-mix)*transition.clearance;
    controls.target.lerpVectors(transition.oldTarget, transition.newTarget, mix);
    if (fraction === 1) transition = null;
  }
  const moving = flight && updateFlight(time);
  if (!flight) controls.update();
  const inMotion = adjustResolution(time, moving || transition);
  const animateSky = night && !document.hidden && !reducedMotion.matches &&
    camera.getWorldDirection(forward).y > -Math.sin(camera.fov*Math.PI/360);
  updateDaylight(camera, animateSky ? time/1000 : 0);
  const activity = updateActivity?.(camera,time);
  const water = updateWater?.(camera,time,night,inMotion);
  camera.updateMatrixWorld();
  renderLabel();
  if (inMotion) {
    if (!placeLabels.hidden) placeLabels.hidden = true;
  } else positionLabels();
  if (!inMotion) updateDetails?.update(camera,active?.id);
  syncNightDetails();
  updateGlazing?.(scene,camera,night || inMotion,time);
  renderer.render(scene, camera);
  if (nightPass) {
    if (topView === 'moon' && transition) {
      reportNight(75 + Math.floor(25 * fraction), '正在切换赏月视角');
    } else {
      // The next animation frame follows presentation of the night view.
      if (nightBar.value < 75) reportNight(75);
      nightPass = null;
      nightPaint = requestAnimationFrame(() => {
        reportNight(100, '夜景已就绪');
        viewport.setAttribute('aria-busy','false');
        nightDismiss = setTimeout(clearNightProgress, 650);
      });
    }
  }
  if (transition || moving) scheduleFrame();
  else if ((activity || water) && !pending) sceneTick = setTimeout(scheduleFrame,55);
  else if (animateSky && !pending) sceneTick = setTimeout(scheduleFrame,120);
}

function updateFlight(time) {
  const keys = flight.keys;
  const along = Number(keys.has('KeyW')) - Number(keys.has('KeyS'));
  const across = Number(keys.has('KeyD')) - Number(keys.has('KeyA'));
  const up = Number(keys.has('ArrowUp')) - Number(keys.has('ArrowDown'));
  const hasInput = along || across || up;
  const velocity = flight.velocity;
  if (!hasInput && velocity.lengthSq() < .0225) {
    flight.lastFrame = null;
    velocity.set(0,0,0);
    return false;
  }
  const dt = flight.lastFrame === null ? 0 : Math.min(.1,Math.max(0,(time - flight.lastFrame)/1000));
  flight.lastFrame = time;
  // Travel on the horizontal plane even when looking at a roof or down at the ground.
  const yaw = flight.look.y;
  forward.set(-Math.sin(yaw), 0, -Math.cos(yaw));
  right.set(Math.cos(yaw), 0, -Math.sin(yaw));
  movement.set(0, up, 0).addScaledVector(forward, along).addScaledVector(right, across).normalize();
  const boost = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const heightMix = THREE.MathUtils.smoothstep(camera.position.y, 4, 46);
  const indoors = flight.viewpoint?.indoor && camera.position.y<24 &&
    camera.position.x>216 && camera.position.x<315 && camera.position.z>-104 && camera.position.z<-43;
  const horizontal = indoors ? (boost ? 5.6 : 1.8) : boost ? 90 : THREE.MathUtils.lerp(6.2,22,heightMix);
  const vertical = indoors ? (boost ? 3.1 : 1.3) : boost ? 42 : THREE.MathUtils.lerp(6.2,19,heightMix);
  movement.multiplyScalar(horizontal);
  movement.y *= vertical/horizontal;
  const response = reducedMotion.matches ? 1 : 1-Math.exp(-(hasInput ? 11 : 25)*dt);
  velocity.lerp(movement,response);
  camera.position.addScaledVector(velocity,dt);
  if (camera.position.y <= eyeHeight) {
    camera.position.y = eyeHeight;
    velocity.y = Math.max(0,velocity.y);
  }
  return true;
}

function turnFlight(dx, dy) {
  const look = flight.look;
  look.y -= dx * .0025;
  look.x = THREE.MathUtils.clamp(look.x - dy * .0025, -maxPitch, maxPitch);
  camera.quaternion.setFromEuler(look);
  scheduleFrame();
}

function flightFov(viewpoint) {
  const fov = viewpoint?.verticalFov ?? 49;
  // Keep the full width of a reference photograph on narrow screens.
  if (!viewpoint?.frameAspect || camera.aspect >= viewpoint.frameAspect) return fov;
  const slope = Math.tan(THREE.MathUtils.degToRad(fov/2)) * viewpoint.frameAspect / camera.aspect;
  return Math.min(103, THREE.MathUtils.radToDeg(2*Math.atan(slope)));
}

let meadowFlock,rendeCars,shopNight,lumingNight;
let hemingLights=[],wetPaving;
function syncNightDetails(){
  for(const group of hemingLights)group.visible=night;
  wetPaving?.(camera,night);
  if(shopNight)shopNight.visible=night;
  if(lumingNight)lumingNight.visible=night;
}
function showRendeParking(viewpoint){
  if(!rendeCars)return;
  const atRende=active?.id==='P03'&&!!viewpoint;
  rendeCars.forecourt.visible=atRende&&(viewpoint===active.courtyardView||viewpoint===active.southView);
  rendeCars.layby.visible=atRende&&(viewpoint===active.reverseView||viewpoint===active.westView);
}
function startFlight(viewpoint, capture = true) {
  showRendeParking(viewpoint);
  if(meadowFlock)meadowFlock.visible=!!viewpoint && active?.id==='L06' && viewpoint===active.panoramaView;
  transition = null;
  const canvas = renderer.domElement;
  // On portrait screens keep a side-mounted landmark in frame without a very wide lens.
  const aim = camera.aspect < .8 && viewpoint?.portraitTarget || viewpoint?.target;
  const target = aim ? new THREE.Vector3().fromArray(aim) : controls.target.clone();
  const position = viewpoint ? new THREE.Vector3().fromArray(viewpoint.position) : camera.position.clone();
  // Clear orbit inertia before transferring control of the camera.
  controls.enableDamping = false;
  controls.update();
  controls.enableDamping = true;
  controls.enabled = false;
  camera.position.copy(position);
  controls.target.copy(target);
  const distance = position.distanceTo(target);
  if (distance > 190 && !viewpoint?.keepDistance) {
    const approach = topView ? viewDirection : position.sub(target).normalize();
    camera.position.copy(target).addScaledVector(approach, 115);
  }
  camera.position.y = Math.max(eyeHeight, camera.position.y);
  camera.lookAt(target);
  const look = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ');
  flight = { look, viewpoint, keys: new Set(), velocity: new THREE.Vector3(), lastFrame: null, drag: null, locked: false };
  camera.near = viewpoint?.indoor ? .055 : .18;
  camera.fov = flightFov(viewpoint);
  camera.updateProjectionMatrix();
  topView = null;
  updateViewButtons();
  byId('overview').setAttribute('aria-pressed', 'false');
  flightToggle.setAttribute('aria-pressed', 'true');
  flightLabel();
  map.classList.add('flying');
  turnFlight(0, 0);
  canvas.focus({ preventScroll: true });
  if (!capture || touchFlight.matches) return;
  try {
    // Embedded viewers may deny capture. Drag-to-look also works without it.
    canvas.requestPointerLock?.()?.catch(() => {});
  } catch {}
}

function stopFlight(returnFocus = false) {
  showRendeParking(null);
  if(meadowFlock)meadowFlock.visible=false;
  if (!flight) return;
  const canvas = renderer.domElement;
  const { look, drag } = flight;
  flight = null;
  if (drag && canvas.hasPointerCapture(drag.id)) canvas.releasePointerCapture(drag.id);
  if (document.pointerLockElement === canvas) document.exitPointerLock();
  map.classList.remove('flying', 'mouse-locked');
  flightToggle.setAttribute('aria-pressed', 'false');
  flightLabel();
  flightHelp.textContent = '左键拖动转向';
  const pitch = Math.min(look.x, controls.maxPolarAngle - Math.PI/2);
  camera.rotation.set(pitch, look.y, 0, 'YXZ');
  camera.near = .7;
  camera.fov = 49;
  camera.updateProjectionMatrix();
  controls.target.copy(camera.position).addScaledVector(camera.getWorldDirection(forward), 44);
  controls.enabled = true;
  controls.update();
  if (returnFocus) flightToggle.focus({ preventScroll: true });
  scheduleFrame();
}

function bindFlight(canvas) {
  const clearMovement = () => {
    if (!flight) return;
    flight.keys.clear();
    flight.velocity.set(0,0,0);
    flight.lastFrame = null;
  };
  canvas.tabIndex = -1;
  flightLabel();
  onMediaChange(touchFlight,flightLabel);
  for (const button of document.querySelectorAll('#flight-pad button')) {
    const code = button.dataset.key;
    button.addEventListener('pointerdown',event=>{
      if (!flight || event.button!==0) return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      flight.keys.add(code);
      scheduleFrame();
    });
    button.addEventListener('lostpointercapture',()=>{
      if (flight?.keys.delete(code)) scheduleFrame();
    });
    button.addEventListener('contextmenu',event=>event.preventDefault());
  }
  flightToggle.addEventListener('click', () => {
    if (flight) stopFlight(true);
    else startFlight();
  });
  document.addEventListener('keydown', (event) => {
    if (!flight) return;
    if (event.code === 'Escape') {
      event.preventDefault();
      stopFlight(true);
      return;
    }
    if (!movementKeys.has(event.code) || event.altKey || event.metaKey || event.ctrlKey
      || event.target.closest?.('input, select, textarea, [contenteditable]:not([contenteditable="false"])')) return;
    event.preventDefault();
    flight.keys.add(event.code);
    scheduleFrame();
  });
  document.addEventListener('keyup', (event) => {
    if (flight?.keys.delete(event.code)) scheduleFrame();
  });
  window.addEventListener('blur', clearMovement);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearMovement();
    else scheduleFrame();
  });
  document.addEventListener('focusin', (event) => {
    if (event.target !== canvas) clearMovement();
  });
  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === canvas;
    if (!flight) {
      if (locked) document.exitPointerLock();
      return;
    }
    if (!locked && flight.locked) {
      stopFlight(true);
      return;
    }
    flight.locked = locked;
    map.classList.toggle('mouse-locked', locked);
    flightHelp.textContent = locked ? '移动鼠标转向' : '左键拖动转向';
  });
  document.addEventListener('mousemove', (event) => {
    if (flight?.locked) turnFlight(event.movementX, event.movementY);
  });
  canvas.addEventListener('pointerdown', (event) => {
    if (!flight || flight.locked || event.button !== 0) return;
    canvas.focus({ preventScroll: true });
    canvas.setPointerCapture(event.pointerId);
    flight.drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  canvas.addEventListener('pointermove', (event) => {
    const drag = flight?.drag;
    if (!drag || event.pointerId !== drag.id) return;
    turnFlight(event.clientX - drag.x, event.clientY - drag.y);
    drag.x = event.clientX;
    drag.y = event.clientY;
  });
  canvas.addEventListener('lostpointercapture', (event) => {
    if (flight?.drag?.id === event.pointerId) flight.drag = null;
  });
}

function flyTo(fromDirection, target, distance, instant = false) {
  const to = target.clone().addScaledVector(fromDirection, distance);
  if (instant || reducedMotion.matches) {
    transition = null;
    camera.position.copy(to);
    controls.target.copy(target);
    controls.update();
  } else {
    const distanceAcross = Math.hypot(to.x-camera.position.x,to.z-camera.position.z);
    const clearance = THREE.MathUtils.clamp((distanceAcross-120)*.10 - Math.min(to.y,camera.position.y)*.3,0,62);
    transition = {
      from: camera.position.clone(), to, oldTarget: controls.target.clone(), newTarget: target.clone(),
      clearance, start: performance.now(),
      duration: THREE.MathUtils.clamp(430+camera.position.distanceTo(to)*1.05,460,1160),
    };
  }
  scheduleFrame();
}

function updateViewButtons() {
  byId('top').setAttribute('aria-pressed', String(topView === 'north' || topView === 'east'));
  byId('aerial').setAttribute('aria-pressed', String(topView === 'south'));
  moonView.setAttribute('aria-pressed', String(topView === 'moon'));
}

function leaveMoonView() {
  if (topView !== 'moon') return;
  topView = null;
  updateViewButtons();
}

function showMoon(instant = false) {
  stopFlight();
  selectFeature(null,false);
  if (compactScreen.matches) setDirectory(false);
  topView = 'moon';
  updateViewButtons();
  byId('overview').setAttribute('aria-pressed','false');
  frameMoon(instant);
}

function frameMoon(instant) {
  // Look across the twin bridges. Keep the moon inside a narrow phone viewport.
  const position = new THREE.Vector3(20, 13, -194);
  const angle = THREE.MathUtils.degToRad(22 + Math.min(17, 16*camera.aspect));
  const back = new THREE.Vector3(Math.cos(angle), .029, -Math.sin(angle)).normalize();
  const target = position.clone().addScaledVector(back,-105);
  flyTo(back,target,105,instant);
}

function showCampus(view = null, instant = false) {
  stopFlight();
  topView = view;
  updateViewButtons();
  byId('overview').setAttribute('aria-pressed', String(!view));
  if(view==='east'){
    const slope=Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
    const distance=30+Math.max(241,175/camera.aspect)/slope;
    flyTo(new THREE.Vector3(.00002535,1,.0015).normalize(),new THREE.Vector3(197.57,4,-64.11),Math.min(2960,distance),instant);
    return;
  }
  const direction = view ? new THREE.Vector3(0, 1, .0015).normalize() : viewDirection;
  if (view === 'south') direction.set(.000312, 1, -.001467).normalize();
  const target = view === 'south' ? new THREE.Vector3(150, 2, -12) : home;
  const right = new THREE.Vector3(0,1,0).cross(direction).normalize();
  const up = new THREE.Vector3().crossVectors(direction,right);
  const verticalSlope = .93*Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
  const horizontalSlope = .94*camera.aspect*Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
  let dist = 0;
  const eastCampus = view === 'south' ? [-124, 384] : [-396, 370];
  for (const x of eastCampus) {
    for (const z of [-364,359]) {
      const point = new THREE.Vector3(x,8,z).sub(target);
      dist = Math.max(dist,point.dot(direction)+Math.max(
        Math.abs(point.dot(up))/verticalSlope, Math.abs(point.dot(right))/horizontalSlope));
    }
  }
  flyTo(direction,target,Math.min(dist, 2960),instant);
}

function clearFeatureHighlight() {
  for (const state of selectedMeshes) {
    state.mesh.material = state.original;
    state.tinted.dispose();
  }
  selectedMeshes.length = 0;
}

const viewpointButtons = ['courtyard', 'reverse', 'street', 'approach', 'panorama', 'south', 'exit', 'lane', 'night']
  .map(key => [byId(key + '-view'), key + 'View']);

// Register the additional survey viewpoints without creating an empty
// button for every building in the directory.
for(const key of ['forecourt','west','north','canopy','turn','terrace','steps','apron','verge','bend','porch',
    'route','entry','parking','deck','arrows','island','survey']){
  const button=document.createElement('button');
  button.id=key+'-view';button.className='viewpoint';
  button.type='button';button.hidden=true;
  byId('night-view').before(button);
  viewpointButtons.push([button,key+'View']);
}

// Show the walk in filming order, before the older street viewpoints.
const originalOrder=[...byId('details').querySelectorAll('.viewpoint')];
function selectFeature(feature, focus) {
  if(active?.id!==feature?.id && [feature?.id,active?.id].some(id=>id==='T11'||id==='P01')){
    const order=feature?.id==='P01'?['survey','route','entry','parking','deck','arrows','island']
      .map(key=>byId(key+'-view')):feature?.id==='T11'?['porch','verge','north','canopy','west','apron','steps','bend','forecourt']
      .map(key=>byId(key+'-view')):[];
    byId('night-view').before(...order,...originalOrder.filter(b=>b.id!=='night-view'&&!order.includes(b)));
  }
  if (focus) leaveMoonView();
  clearFeatureHighlight();
  active = feature;
  const destination = new URL(planUrl);
  if (feature) destination.searchParams.set('place',feature.id);
  planLink.href = destination.href;
  byId('details').hidden = !feature;
  for (const [button, key] of viewpointButtons) {
    const viewpoint = feature?.[key];
    button.hidden = !viewpoint;
    button.textContent = viewpoint?.label ?? (key === 'courtyardView' ? '进入内院视角' : '查看天演路外景');
  }
  for (const button of results.querySelectorAll('.feature')) {
    button.setAttribute('aria-current', String(button.dataset.id === active?.id));
  }
  if (active) {
    byId('feature-name').textContent = active.name;
    byId('feature-description').textContent = `${active.evidence} · ${active.description}`;
    label.textContent = active.name;
    for (const mesh of active.meshes) {
      if (!mesh.material?.emissive) continue;
      const original = mesh.material;
      // Material.clone() omits shader callbacks, so preserve the glass and
      // masonry shading when selecting a building in orbit mode.
      const tinted = original.clone();
      tinted.onBeforeCompile=original.onBeforeCompile;
      tinted.customProgramCacheKey=original.customProgramCacheKey;
      tinted.emissive.set(0x385a47);
      tinted.emissiveIntensity = .18;
      mesh.material = tinted;
      selectedMeshes.push({mesh, original, tinted});
    }
    if (focus) {
      stopFlight();
      if (compactScreen.matches) setDirectory(false);
      const target = active.bounds.getCenter(new THREE.Vector3());
      const size = active.bounds.getSize(boundsSize);
      const width = Math.max(size.x, size.z, size.y * 1.5);
      const distance = Math.max(31, width*Math.max(1.26,1.15/camera.aspect));
      const current = camera.position.clone().sub(controls.target).normalize();
      if (current.y > .92) current.copy(viewDirection);
      flyTo(current, target, distance);
    }
  }
  scheduleFrame();
}

function fitSize() {
  if (!renderer) return;
  const width = Math.max(1, viewport.clientWidth);
  const height = Math.max(1, viewport.clientHeight);
  renderer.setSize(width,height,false);
  camera.aspect = width/height;
  if (flight) camera.fov = flightFov(flight.viewpoint);
  camera.updateProjectionMatrix();
  if (topView === 'moon') frameMoon(true);
  else if (!active && !flight && controls.getDistance()>500 &&
      controls.target.distanceToSquared(home)<.01 &&
      camera.position.clone().sub(home).normalize().dot(viewDirection)>.99999) showCampus(null,true);
  scheduleFrame();
}

async function fetchChecked(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response;
}

// Use the exact URL selected in the page head so no second model is fetched.
const modelPreload = byId('model-preload');
const full = Boolean(globalThis.qishanCampus) || modelPreload?.dataset.quality==='full';
const quality = byId('quality');
const detailState = byId('detail-state');
let updateDetails;
function progress(fraction) {
  window.campusBoot.progress();
  byId('progress').value=fraction;
  byId('loading-state').textContent=fraction>=1 ? '正在绘制校园…' :
    (full ? '正在加载全校高清模型 ' : '正在加载校园总览 ')+Math.floor(fraction*100)+'%';
}

function exchange(root,detail) {
  const entry = featureIndex.get(root.userData.campusId);
  if (entry) {
    const highlight = active===entry && selectedMeshes.length;
    if (highlight) clearFeatureHighlight();
    entry.meshes=[...(entry.additions??[])];
    (detail ?? root).traverseVisible(mesh=>{
      if(!mesh.isMesh) return;
      mesh.userData.campusFeature=entry.id;
      entry.meshes.push(mesh);
    });
    if (highlight) selectFeature(entry,false);
  }
  renderer.shadowMap.needsUpdate=true;
  scheduleFrame();
}

function showQuality(count,total,failed,subjectReady) {
  const progress = subjectReady ? '主体高清 ' : '高清加载中 ';
  const text = failed ? '部分细节待重试' : count<total ? progress+count+'/'+total :
    total ? '近景高清' : '自动高清';
  if (detailState.textContent!==text) detailState.textContent=text;
  byId('retry-detail').hidden=!failed;
}

function qualityControls() {
  if (globalThis.qishanCampus) return;
  quality.hidden=false;
  if (full) detailState.textContent='全校高清';
  const link = byId('quality-switch');
  link.textContent = full ? '切换到自动高清' : '加载全校高清 · 94.5 MiB';
  byId('quality-info').textContent=full ? '所有区域均使用原模型。' : '拉近或选中地点，自动加载原始模型与贴图。';
  function destination() {
    const url=new URL(location.href);
    url.searchParams.set('quality',full ? 'auto' : 'full');
    url.searchParams.delete('place');
    url.searchParams.delete('view');
    if (topView==='moon'||(!active&&topView==='east')) url.searchParams.set('view',topView);
    else if (active) {
      url.searchParams.set('place',active.id);
      const preset=viewpointButtons.find(([,key])=>flight?.viewpoint && active[key]===flight.viewpoint);
      if (preset) url.searchParams.set('angle',preset[1]);
      else url.searchParams.delete('angle');
    }
    if (night) url.searchParams.set('night','1');
    else url.searchParams.delete('night');
    link.href=url.href;
  }
  destination();
  quality.addEventListener('toggle',destination);
  byId('retry-detail').addEventListener('click',()=>{
    quality.open=false;
    updateDetails?.retry();
  });
  link.addEventListener('click',destination);
  document.addEventListener('pointerdown',event=>{
    if(!quality.contains(event.target)) quality.open=false;
  });
}

function zoom(scale) {
  transition = null;
  leaveMoonView();
  const delta = camera.position.clone().sub(controls.target);
  const distance = THREE.MathUtils.clamp(delta.length()*scale, controls.minDistance, controls.maxDistance);
  camera.position.copy(controls.target).addScaledVector(delta.normalize(),distance);
  scheduleFrame();
}

// Lighting, the visible scene, the first draw and presentation each
// account for a quarter. Nearby HD downloads have their own indicator.
const nightLoading = byId('night-loading');
const nightBar = byId('night-progress');
const nightPercent = byId('night-percent');
const nightMessage = byId('night-message');
let nightPass = null;
let nightPaint, nightDismiss;

function reportNight(value, message = '正在加载夜景') {
  if (nightMessage.textContent !== message) nightMessage.textContent = message;
  if (nightBar.value === value) return;
  nightBar.value = value;
  nightPercent.textContent = value + '%';
}

function clearNightProgress() {
  nightPass = null;
  cancelAnimationFrame(nightPaint);
  clearTimeout(nightDismiss);
  nightLoading.hidden = true;
  viewport.setAttribute('aria-busy','false');
}

function setNight(enabled) {
  if (night === enabled) return;
  night = enabled;
  clearFeatureHighlight();
  applyNight(enabled);
  map.classList.toggle('night', enabled);
  document.body.classList.toggle('night', enabled);
  moonView.hidden = !enabled;
  nightToggle.setAttribute('aria-pressed', String(enabled));
  clearNightProgress();
  // URL presets are rendered as part of the existing startup loader.
  if (enabled && map.classList.contains('ready')) {
    nightPass = {prepare:true};
    viewport.setAttribute('aria-busy','true');
    reportNight(25);
    nightLoading.hidden = false;
  }
  scheduleFrame();
}

let failureMessage = '三维程序无法启动。';
async function init() {
  window.campusBoot.begin();
  flightLabel();
  failureMessage = '当前浏览器无法启动 WebGL 2 三维显示。';
  renderer = new THREE.WebGLRenderer({
    antialias:!touchFlight.matches && (full || window.devicePixelRatio < 1.5), powerPreference:'high-performance', logarithmicDepthBuffer:true,
  });
  failureMessage = '三维场景初始化失败。';
  maximumRatio = Math.min(1.5, window.devicePixelRatio || 1);
  renderer.setPixelRatio(maximumRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.075;
  renderer.domElement.setAttribute('aria-label', '福建农林大学福州大学城校区三维沙盘');
  viewport.append(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost',clearNightProgress);
  scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight(0xe5efff,0xd6c6ae,1.9);
  const sun = new THREE.DirectionalLight(0xfff4e7,2.88);
  // Afternoon light reaches the western galleries and tracks across the paving.
  sun.position.set(-486,641,352);
  scene.add(hemi,sun);
  const daylight = addDaylight(scene,sun,renderer,full);
  updateDaylight = daylight.update;
  camera = new THREE.PerspectiveCamera(49,1,.14,9800);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.minDistance = 4.8;
  controls.maxDistance = 3000;
  controls.maxPolarAngle = Math.PI/2 - .027;
  controls.enableDamping = true;
  controls.dampingFactor = .13;
  controls.zoomToCursor = true;
  controls.addEventListener('change', () => {
    if (!transition) {
      if (topView && topView !== 'moon' && controls.getPolarAngle() >= .01) {
        topView = null;
        updateViewButtons();
      }
    }
    scheduleFrame();
  });
  controls.addEventListener('start', () => {
    transition = null;
    leaveMoonView();
  });
  if (window.ResizeObserver) new ResizeObserver(fitSize).observe(viewport);
  else window.addEventListener('resize',fitSize);
  fitSize();
  showCampus(null,true);

  const local = globalThis.qishanCampus;
  if (!local) {
    failureMessage = '校园模型或目录加载失败。';
    progress(0);
  }
  const [catalog, model] = await Promise.all([
    local?.catalog ?? fetchChecked('./assets/catalog.json').then((response) => response.json()),
    loadGLB(modelPreload?.href,progress,null,local?.asset),
  ]);
  failureMessage = '校园模型已下载，三维画面未能显示。';
  const overview = full ? null : model.scene.children[0];
  for (const root of overview?.children ?? []) {
    if (root.userData.source?.includes('图书馆至子衿餐厅')) root.name=root.userData.source;
  }
  // Both the offline GLB and the streamed preview contain the previous
  // south-facing building and the old placeholder gate. Remove its entire tile, including baked signs
  // and planting, before collecting labels, tree proxies and lighting.
  const retired=[];
  model.scene.traverse(o=>{if(['P05','G02'].includes(o.userData.campusId))retired.push(o);});
  for(const o of retired)o.removeFromParent();
  scene.add(model.scene);
  scene.updateMatrixWorld(true);
  alignRamp(model.scene);
  alignMinxueLane(model.scene);
  clearSouthWing(model.scene);
  clearSouthStreet(model.scene);
  clearLingyunFlags(model.scene);
  clearLumingFour(model.scene);
  clearJingyi(model.scene);
  clearZijinShore(model.scene);
  alignRende(model.scene);
  alignLumingSigns(model.scene);
  alignLumingLane(model.scene);
  alignWaterfront(model.scene);
  retireClinicShrubs(model.scene);
  retireHemingTrees(model.scene);
  alignHemingIsland(model.scene);
  alignHemingRoad(model.scene);
  cutWutongRamp(model.scene);
  clearFarm(model.scene);
  clearLibraryExit(model.scene);
  clearLibraryEntry(model.scene);
  alignLanding(model.scene);
  clearAuditorium(model.scene);
  alignTwinDetail(model.scene);
  alignMeadow(model.scene);
  alignEast(model.scene);
  const records = new Map(catalog.features.map((item) => [item.id,item]));
  const lawns = new Set(['grass','grass_bank']);
  const materials = new Set();
  addRidgeTrees(scene,materials);
  const waterSurfaces = [];
  model.scene.traverse((element) => {
    const record = records.get(element.userData.campusId);
    if (record?.id==='S01') alignTrack(element);
    if (record?.id==='P06') { alignSports(element); alignHongyi(element); }
    if (record?.id==='P06' || record?.id==='L09') alignWestRoad(element,record.id);
    if (record?.id==='B03') archQingyun(element);
    if (record) addFeatureEntry(record,element);
    if (record?.id === 'P04' || record?.id === 'P06' || record?.id === 'P09') {
      element.traverse(part => {
        if (!part.isMesh) return;
        part.castShadow = true;
        part.receiveShadow = true;
        if (part.material?.name === 'zijin_photo_details' && part.material.map) {
          part.material.map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        }
      });
    }
    if (!element.isMesh || !element.material) return;
    if (['mx1_ceramic', 'mx1_porcelain', 'mx1_inset_recess'].includes(element.material.name)) {
      // Keep tile joints readable along the length of the teaching gallery.
      for (const map of [element.material.map, element.material.emissiveMap]) {
        if (map) map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      }
    }
    if (element.material.name.startsWith('qs_')) {
      element.receiveShadow = true;
      for (const map of [element.material.map, element.material.normalMap]) {
        if (map) map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      }
    }
    identifyPanes(element);
    materials.add(element.material);
    if (element.material.name === 'water') waterSurfaces.push(element);
    if (lawns.has(element.material.name) || element.material.name === 'sidewalk') {
      element.receiveShadow = true;
    }
    if (element.material.name.startsWith('leaf')) {
      element.castShadow = true;
      element.receiveShadow = true;
    }
  });
  const {trees,heads,foliage,turf,flock,rende}=addLandscape(overview ?? model.scene,materials,
    turf => {
      const survey=surveyDetail(scene,materials);
      minxueWalk(scene,materials,survey,turf,waterSurfaces);
      addZijinShore(scene,materials,survey,turf,waterSurfaces);
      addLibrarySouth(scene,materials);
      addLingyunFlags(scene,materials);
      addFarm(scene,materials,survey.trees,turf,waterSurfaces);
      const hall=addWutong(scene,materials,survey.trees,survey.heads);
      addFeatureEntry(records.get('P05'),hall);
      const {gate,depot}=addSouthStreet(scene,materials,survey,turf);
      const {shelter,waste}=addEastBike(scene,materials,survey.trees,survey.heads);
      addFeatureEntry(records.get('P13'),shelter);
      addFeatureEntry(records.get('P14'),waste);
      addFeatureEntry(records.get('G02'),gate);
      addFeatureEntry(records.get('P12'),depot);
      return survey;
    });
  for(const [id,root] of [['R06',addLumingFour(scene,materials)],['R11',addJingyi(scene,materials)]]){
    const entry=featureIndex.get(id);
    entry.additions=[];
    root.traverse(o=>{
      if(!o.isMesh)return;
      identifyPanes(o);
      o.userData.campusFeature=id;
      entry.additions.push(o);
    });
    entry.meshes.push(...entry.additions);
    entry.bounds.expandByObject(root);
  }
  addEastAprons(scene,materials,groundPoint);
  // Keep the new east roof and 301 corridor attached when a mobile tile swaps.
  for(const [id,part] of [['T03',addTrainingBay(scene,materials)],['T11',addMinxue301(scene,materials)]]){
    placeBlock(part,id);
    const entry=featureIndex.get(id);
    for(const mesh of part.children)mesh.userData.campusFeature=id;
    entry.additions=part.children;
    entry.meshes.push(...part.children);
    entry.bounds.expandByObject(part);
  }
  meadowFlock=flock;
  rendeCars=rende;
  pondEdges(scene,waterSurfaces,materials,turf);
  addShopPath(scene,materials,turf);
  addLumingLane(scene,materials);
  addClinicGarden(scene,materials);
  hemingLights=[addHemingEntrance(scene,materials),addHemingFacade(scene,materials),addHemingTrees(scene,materials,heads)];
  wetPaving=hemingPlaza(scene,materials,turf);
  shopNight=addShopNight(scene,materials);
  lumingNight=addLumingNight(scene,materials);
  const finish=surveyMaterials(renderer,trees,sun);
  updateGlazing=finish.update;
  addLabels();
  textureFieldSurfaces(materials,renderer);
  updateWater = addWaterSurfaces(waterSurfaces,reducedMotion);
  applyNight = addNightLighting(scene, model.scene, materials, { sun, hemi, daylight, renderer, finish, heads });
  if (overview) updateDetails=await streamDetails(overview,{
    renderer,lighting:applyNight,foliage,swap:exchange,notify:showQuality
  });
  qualityControls();
  nightToggle.addEventListener('click', () => {
    const atHome = !active && !flight && !topView && !transition &&
      controls.target.distanceToSquared(home) < .01 && controls.getDistance() > 500 &&
      camera.position.clone().sub(home).normalize().dot(viewDirection) > .99999;
    setNight(!night);
    if (night && atHome) showMoon();
    else if (!night && topView === 'moon') showCampus();
  });
  moonView.addEventListener('click', () => showMoon());
  renderer.shadowMap.needsUpdate = true;
  updateActivity = addFieldActivity(scene,reducedMotion);
  onMediaChange(reducedMotion,scheduleFrame);

  byId('overview').addEventListener('click',() => { selectFeature(null,false); showCampus(); });
  byId('top').addEventListener('click',() => { selectFeature(null,false); showCampus('north'); });
  byId('aerial').addEventListener('click',() => { selectFeature(null,false); showCampus('south'); });
  byId('zoom-in').addEventListener('click',() => zoom(.77));
  byId('zoom-out').addEventListener('click',() => zoom(1.3));
  byId('clear').addEventListener('click',() => selectFeature(null,false));
  for (const [button, view] of viewpointButtons) {
    button.addEventListener('click', () => {
      const viewpoint = active?.[view];
      if (!viewpoint) return;
      stopFlight();
      clearFeatureHighlight();
      if (viewpoint.daylight === false || view === 'nightView') setNight(true);
      else if (viewpoint.daylight) setNight(false);
      if (compactScreen.matches) setDirectory(false);
      startFlight(viewpoint);
    });
  }
  byId('query').addEventListener('input',listBuildings);
  byId('category').addEventListener('change',listBuildings);
  results.addEventListener('click',(event) => {
    const id = event.target.closest('button')?.dataset.id;
    if (id) selectFeature(featureIndex.get(id),true);
  });
  planToggle.addEventListener('change',() => {
    for (const entry of featureIndex.values()) {
      if (entry.kind === 'planned') entry.parent.visible = planToggle.checked;
    }
    if (!planToggle.checked && active?.kind === 'planned') selectFeature(null,false);
    listBuildings();
    scheduleFrame();
  });
  let down = null;
  const canvas = renderer.domElement;
  bindFlight(canvas);
  canvas.addEventListener('pointerdown',(event) => {
    if (!flight && event.button === 0) down = [event.clientX,event.clientY,event.pointerId];
  });
  canvas.addEventListener('pointercancel',() => { down = null; });
  canvas.addEventListener('pointerup',(event) => {
    const press = down;
    down = null;
    if (flight || !press || press[2] !== event.pointerId || Math.hypot(press[0]-event.clientX,press[1]-event.clientY)>6) return;
    const rect = canvas.getBoundingClientRect();
    pointer.set((event.clientX-rect.left)/rect.width*2-1, 1-(event.clientY-rect.top)/rect.height*2);
    raycaster.setFromCamera(pointer,camera);
    const candidates = [...featureIndex.values()].filter((entry) => entry.parent.visible)
      .flatMap((entry) => entry.meshes);
    const hit = raycaster.intersectObjects(candidates,false)[0];
    selectFeature(hit ? featureIndex.get(hit.object.userData.campusFeature) : null,false);
  });

  listBuildings();
  // The HTML starts closed even if the script is still in flight. Only
  // expose a populated directory, and refit the desktop camera to its width.
  setDirectory(!compactScreen.matches);
  fitSize();
  showCampus(null,true);
  const initialView = new URLSearchParams(location.search).get('view');
  if (initialView === 'moon') {
    setNight(true);
    showMoon(true);
  } else if (initialView === 'east') {
    setDirectory(false);
    fitSize();
    showCampus('east',true);
  } else if (initialView === 'heming' || initialView === 'luming-south') {
    const hall = featureIndex.get(initialView === 'heming' ? 'R02' : 'R11');
    const viewpoint = initialView === 'heming' ? hall?.panoramaView : hall?.approachView;
    if (viewpoint) {
      selectFeature(hall, false);
      clearFeatureHighlight();
      startFlight(viewpoint, false);
    }
  }
  if (!initialView) {
    const place = featureIndex.get(new URLSearchParams(location.search).get('place'));
    if (place?.kind === 'planned') {
      planToggle.checked = true;
      planToggle.dispatchEvent(new Event('change'));
    }
    if (place) {
      const angle=new URLSearchParams(location.search).get('angle');
      const preset=viewpointButtons.some(([,key])=>key===angle) && place[angle];
      selectFeature(place,!preset);
      if (preset) {
        clearFeatureHighlight();
        if (preset.daylight === false && !new URLSearchParams(location.search).has('night')) setNight(true);
        startFlight(preset,false);
      }
    }
  }
  if (new URLSearchParams(location.search).get('night')==='1') setNight(true);
  syncNightDetails();
  adjustResolution(performance.now(), false);
  renderer.render(scene,camera);
  onMediaChange(compactScreen, event => setDirectory(!event.matches));
  byId('buildings').addEventListener('click', () => setDirectory(directory.hidden));
  for (const button of document.querySelectorAll('.views button')) button.disabled = false;
  status.hidden = true;
  map.classList.add('ready');
  window.campusBoot.done();
  scheduleFrame();
}

init().catch((error) => {
  console.error(error);
  directory.hidden=true;
  byId('buildings').setAttribute('aria-expanded','false');
  window.campusBoot.fail(failureMessage);
  if (full && !globalThis.qishanCampus) {
    const fallback = new URL(location.href);
    fallback.searchParams.set('quality','auto');
    byId('retry').textContent='改用自动高清';
    byId('retry').href=fallback.href;
  }
});
