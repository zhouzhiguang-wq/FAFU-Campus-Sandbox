import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
import {patchLife} from './patch-life.mjs';
const root=process.argv[2];
if(!root)throw Error('Usage: node build.mjs <restored gh-pages checkout>');
const hash=data=>createHash('sha256').update(data).digest('hex');
const read=path=>readFile(new URL(path,import.meta.url),'utf8');
const source=await readFile(resolve(root,'assets/campus.js'),'utf8');
let html=await readFile(resolve(root,'index.html'),'utf8');
const viewer=patchLife(source,await read('../multiplayer/avatar.js'));
const multi=await read('../multiplayer/client.js'),multiCss=await read('../multiplayer/client.css');
const life=await read('life.js'),css=await read('life.css');
for(const s of [viewer,multi,life])new Script(s);
const bytes=s=>Buffer.from(s,'utf8');
function generate(){
  const baseline='c8da636f8a39a27d3a1251b94262504cf1fe859a4a55d63ae2e3ee0ed803e8d3';
  const match=html.match(/\{"title":"三维程序".*?"sha256":"\w+"\}/)[0];
  const entry=JSON.parse(match);
  if(hash(source)!==baseline||entry.sha256!==baseline)throw Error('Unexpected release');
  const data=bytes(viewer);
  entry.size=data.length;entry.sha256=hash(data);
  entry.url='./assets/life/viewer.js?v='+entry.sha256.slice(0,12);
  const files={'assets/life/viewer.js':viewer,'assets/life/multi.js':multi,'assets/life/multi.css':multiCss,
    'assets/life/life.js':life,'assets/life/life.css':css};
  entry.chunks=[];
  for(let i=0;i<data.length;i+=entry.step){
    const part=data.slice(i,i+entry.step),path='assets/life/viewer-'+entry.chunks.length+'.bin';
    files[path]=part;entry.chunks.push('./'+path+'?v='+hash(part).slice(0,12));
  }
  const tags=['multi.css','life.css','multi.js','life.js'].map(name=>{
    const path='assets/life/'+name,url='./'+path+'?v='+hash(files[path]).slice(0,12);
    return name.endsWith('css')?'<link rel="stylesheet" href="'+url+'">':'<script src="'+url+'"></script>';
  });
  files['life.html']=html.replace(match,JSON.stringify(entry)).replace('</head>',tags.join('\n')+'\n</head>')
    .replace('<title>福建农林大学 · 福州大学城校区三维沙盘</title>','<title>校园生活体验 · 福建农林大学</title>')
    .replace('<strong>校园漫游</strong><span>从北门出发，跑跳、翻越、驾车或游泳</span>',
      '<strong>校园生活体验</strong><span>从北门出发，按 L 查看日程，按 H 联机</span>');
  return files;
}
const files=generate();
await mkdir(resolve(root,'assets/life'),{recursive:true});
for(const [name,data] of Object.entries(files))await writeFile(resolve(root,name),data);
