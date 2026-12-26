// Reproduce the gameplay release from the gh-pages checkout at ed3ec62.
// Run with a path to a clean checkout, never against the legacy dist/ build.
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';

function tuneViewer(source, quality) {
  // The public gameplay viewer is newer than the legacy source build.
  // Only patch the reviewed release. Abort on missing or ambiguous matches.
  const changes = [
  [
    "function eQ(){let o,t=!1,e=0,n=0,i=0,s=-1/0;return function(a,c){let f=a-o;if(!c||!t||f<=0||f>1200)n=0,i=0;else if(i+=(Math.min(f,120)-i)*(n?.22:1),n++,n>=6&&a-s>550){let d=i>38?Math.min(2,e+1):i<20&&n>28?Math.max(0,e-1):e;e!==d&&(e=d,s=a,n=0)}return o=a,t=c,t?e:0}}",
    null
  ],
  [
    "i=eQ(),s=new j",
    "i=createMotionQuality(),s=new j"
  ],
  [
    "p=setTimeout(e,650));let P=w-m<580,T=i(w,P);o.getSize(a);let D=T===2?.85:T===1?1:1.15,R=y?[2073600,1382400,921600][T]:[116e4,69e4,42e4][T];return v.ratio=P?Math.min(n,D,Math.sqrt(R/(a.x*a.y))):n,",
    "p=setTimeout(e,500));let P=w-m<420;o.getSize(a);let D=i(w,P,y,a.x,a.y,n),T=D.pressure;return v.ratio=D.ratio,"
  ],
  [
    "let n=!!Qe&&!To.matches,i=To.matches||n?jr==null?void 0:jr.update(Kt,o,Qe||pe,!!e||!!Yn,n):null;if(Te)",
    "let n=!To.matches,i=jr==null?void 0:jr.update(Kt,o,Qe||pe,!!e||!!Yn,n);if(n&&!pe&&!Qe&&i&&!Te)xu(i.moving);if(Te)"
  ],
  [
    "Qe||(zR(),IR()),(!Yn||i)&&(Si==null||Si.update",
    "Qe||(zR(),IR()),(!n||!a)&&(!Yn||i)&&(Si==null||Si.update"
  ],
  [
    "function IR(){var s;let o=Re.getDistance();",
    "function IR(){var s;if(jr&&jr.moving){if(!gu.hidden)gu.hidden=true;return}let o=Re.getDistance();"
  ],
  [
    "let R=D&&!T?u?71:83:u?180:210",
    "let R=D&&!T&&(D.moving||To.matches)?u?71:83:u?180:210"
  ],
  [
    "c?2048:4096);e.shadowMap.type=c1",
    "c||n?2048:4096);e.shadowMap.type=c1"
  ],
  [
    "antialias:!o&&!To.matches&&!window.campusBoot.openWalk",
    "antialias:!o&&!To.matches&&!window.campusBoot.openWalk&&(Vi||window.devicePixelRatio<1.5)"
  ],
  [
    "Math.min(2,Math.max(window.devicePixelRatio||1,!To.matches&&innerWidth*innerHeight<19e5?1.25:1))",
    "Math.min(1.5,window.devicePixelRatio||1)"
  ],
  [
    "V1=setTimeout(on,55)",
    "V1=setTimeout(on,90)"
  ],
  [
    "V1=setTimeout(on,30)",
    "V1=setTimeout(on,55)"
  ]
];
  for (const [before, replacement] of changes) {
    if (source.indexOf(before) === -1 || source.indexOf(before) !== source.lastIndexOf(before)) {
      throw new Error('Unexpected viewer code: ' + before.slice(0, 60));
    }
    source = source.replace(before, () => replacement === null ? quality : replacement);
  }
  return source;
}

const root = process.argv[2];
if (!root) throw new Error('Pass the gh-pages checkout directory');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const index = join(root, 'index.html');
const file = join(root, 'assets/campus.js');
const html = await readFile(index, 'utf8');
const original = await readFile(file, 'utf8');
const oldDigest = 'b6fe4cb3294af9f9deb55b58b89a8beb8cc9d49ad715f2748195a73877678e79';
if (hash(original) !== oldDigest) throw new Error('Unexpected published viewer version');
const manifest = html.match(/\{"title":"三维程序","url":.*?\}/)?.[0];
const entry = JSON.parse(manifest);
if (entry.sha256 !== oldDigest || entry.step !== 393216) throw new Error('Wrong manifest');
const quality = await readFile(new URL('./motion-quality.mjs', import.meta.url), 'utf8');
const source = tuneViewer(original, quality.replace('export ', ''));
new Script(source);
const bytes = Buffer.from(source);
entry.size = bytes.length;
entry.sha256 = hash(bytes);
entry.url = './assets/campus.js?v=' + entry.sha256.slice(0, 12);
entry.chunks = [];
for (let start = 0; start < entry.size; start += entry.step) {
  const part = bytes.subarray(start, start + entry.step);
  const path = './assets/boot/viewer-' + entry.chunks.length + '.bin';
  await writeFile(join(root, path), part);
  entry.chunks.push(path + '?v=' + hash(part).slice(0, 12));
}
await writeFile(file, bytes);
await writeFile(index, html.replace(manifest, () => JSON.stringify(entry)));
console.log(JSON.stringify(entry));
