// Apply only to a clean checkout of gh-pages at 7317bdb. Keep all other published features.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
import {patchMovement} from './patch-movement.mjs';

const root = process.argv[2];
if(!root) throw Error('Usage: node build-walk-update.mjs <gh-pages checkout>');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const bundlePath = resolve(root,'assets/campus.js');
const indexPath = resolve(root,'index.html');
const original = await readFile(bundlePath);
const html = await readFile(indexPath,'utf8');
const manifest = html.match(/\{"title":"三维程序".*?\}/)?.[0];
const entry = JSON.parse(manifest);
if (entry.sha256 !== 'e9b54311a5709558ca03f3d378ab63f22fd0513b9d6947fd523fe1d34fa7514f' ||
    hash(original)!==entry.sha256 || entry.step!==393216) throw Error('Unexpected viewer version');
let source = original.toString('utf8');
patchMovement((before,after)=>{
  if (!source.includes(before) || source.indexOf(before)!==source.lastIndexOf(before))
    throw Error('Check viewer patch anchor '+before.slice(0,80));
  source = source.replace(before,()=>after);
},source,await readFile(new URL('./walk-renderer.js',import.meta.url),'utf8'));
new Script(source);
const bundle=Buffer.from(source);
entry.size=bundle.length;
entry.sha256=hash(bundle);
entry.url='./assets/campus.js?v='+entry.sha256.slice(0,12);
entry.chunks=[];
await mkdir(resolve(root,'assets/boot'),{recursive:true});
for(let i=0;i<bundle.length;i+=entry.step){
  const part=bundle.subarray(i,i+entry.step);
  const path='./assets/boot/viewer-'+entry.chunks.length+'.bin';
  await writeFile(resolve(root,path),part);
  entry.chunks.push(path+'?v='+hash(part).slice(0,12));
}
const page=html.replace(manifest,()=>JSON.stringify(entry))
  .replace('id="walk-pace">跑步','id="walk-pace">冲刺');
await writeFile(bundlePath,bundle);
await writeFile(indexPath,page);
console.log(JSON.stringify(entry));
