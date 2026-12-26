// Run against a clean gh-pages checkout at the documented baseline.
import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {patchViewer} from './patch-walk-viewer.mjs';
const source=dirname(fileURLToPath(import.meta.url));
const root=process.argv[2];
if(!root)throw Error('Usage: node build-phase-one.mjs <clean gh-pages directory>');
const hash=b=>createHash('sha256').update(b).digest('hex');
const bundlePath=resolve(root,'assets/campus.js');
const original=await readFile(bundlePath);
if(hash(original)!=='aa60fe9959d61e8b29b4b44394488dd58806f1b06a83e8022bde3f6f260aed65')
  throw Error('Unexpected viewer version. Review patch anchors before rebuilding.');
const bundle=Buffer.from(patchViewer(original.toString('utf8')));
const indexPath=resolve(root,'index.html');
let index=await readFile(indexPath,'utf8');
const match=index.match(/\{"title":"三维程序"[^\n]*?"sha256":"[a-f0-9]{64}"\}/);
if(!match)throw Error('Viewer manifest not found');
const manifest=JSON.parse(match[0]), old=manifest.sha256;
manifest.sha256=hash(bundle);manifest.size=bundle.length;
manifest.url='./assets/campus.js?v='+manifest.sha256.slice(0,12);
const parts=[];
for(let i=0;i<bundle.length;i+=manifest.step) {
  const part=bundle.subarray(i,i+manifest.step), n=parts.length;
  parts.push(part);manifest.chunks[n]='./assets/boot/viewer-'+n+'.bin?v='+hash(part).slice(0,12);
}
manifest.chunks.length=parts.length;
index=index.replace(match[0],JSON.stringify(manifest)).replaceAll(old.slice(0,12),manifest.sha256.slice(0,12));
const assist=await readFile(resolve(source,'campus-assist.js'));
const css=await readFile(resolve(source,'campus-assist.css'));
index=index.replace('</head>','  <link rel="stylesheet" href="./assets/campus-assist.css?v='+hash(css).slice(0,12)+'">\n  <script src="./assets/campus-assist.js?v='+hash(assist).slice(0,12)+'"></script>\n</head>');
if(!index.includes('<p id="feature-description"></p>'))throw Error('Directory anchor not found');
index=index.replace('<p id="feature-description"></p>','<p id="feature-description"></p>\n        <a id="interior-link" target="_blank" rel="noopener" hidden>打开室内交互演示 ↗</a>');
await mkdir(resolve(root,'assets/boot'),{recursive:true});
await writeFile(bundlePath,bundle);
for(let i=0;i<parts.length;i++)await writeFile(resolve(root,'assets/boot/viewer-'+i+'.bin'),parts[i]);
await writeFile(resolve(root,'assets/campus-assist.js'),assist);
await writeFile(resolve(root,'assets/campus-assist.css'),css);
for(const file of ['interior.html','interior.js'])await copyFile(resolve(source,file),resolve(root,file));
await writeFile(indexPath,index);
