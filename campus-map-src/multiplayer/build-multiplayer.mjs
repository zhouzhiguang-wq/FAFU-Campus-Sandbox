import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {patchMultiplayer} from './patch-multiplayer.mjs';
const root=process.argv[2],source=fileURLToPath(new URL('.',import.meta.url));
if(!root)throw Error('Usage: node build-multiplayer.mjs <clean gh-pages directory>');
const hash=b=>createHash('sha256').update(b).digest('hex');
const bundlePath=resolve(root,'assets/campus.js'),original=await readFile(bundlePath);
if(hash(original)!=='7be4a065811be31e44a5095ea42974717ffd65ed234db8b2f056e6db12cc067e')throw Error('Unexpected viewer version');
const bundle=Buffer.from(await patchMultiplayer(original.toString('utf8')));
const indexPath=resolve(root,'index.html');let index=await readFile(indexPath,'utf8');
const match=index.match(/\{"title":"三维程序"[^\n]*?"sha256":"[a-f0-9]{64}"\}/);
if(!match)throw Error('Viewer manifest missing');
const manifest=JSON.parse(match[0]);manifest.sha256=hash(bundle);manifest.size=bundle.length;
manifest.url='./assets/campus.js?v='+manifest.sha256.slice(0,12);
const parts=[];
for(let i=0;i<bundle.length;i+=manifest.step){
  const part=bundle.subarray(i,i+manifest.step),n=parts.length;parts.push(part);
  manifest.chunks[n]='./assets/boot/viewer-'+n+'.bin?v='+hash(part).slice(0,12);
}
manifest.chunks.length=parts.length;index=index.replace(match[0],JSON.stringify(manifest));
const js=await readFile(resolve(source,'client.js')),css=await readFile(resolve(source,'client.css'));
index=index.replace('</head>','<link rel="stylesheet" href="./assets/multi.css?v='+hash(css).slice(0,12)+'"><script src="./assets/multi.js?v='+hash(js).slice(0,12)+'"></script></head>');
await writeFile(bundlePath,bundle);
for(let i=0;i<parts.length;i++)await writeFile(resolve(root,'assets/boot/viewer-'+i+'.bin'),parts[i]);
await writeFile(resolve(root,'assets/multi.js'),js);await writeFile(resolve(root,'assets/multi.css'),css);
await writeFile(indexPath,index);
