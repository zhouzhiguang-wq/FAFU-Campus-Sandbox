import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
import {qrEntry} from './qr-entry.mjs';
import {patchLife} from './patch-life.mjs';

const root=process.argv[2];
if(!root)throw Error('Usage: node build.mjs <clean f408567 Pages checkout>');
const hash=data=>createHash('sha256').update(data).digest('hex');
const bytes=s=>Buffer.from(s,'utf8');
const read=path=>readFile(new URL(path,import.meta.url),'utf8');
const source=await readFile(resolve(root,'assets/campus.js'),'utf8');
const html=await readFile(resolve(root,'index.html'),'utf8');
const inputs={'multi.js':await read('../multiplayer/client.js')};
for(const name of ['npc-fallback.js','life.js','life.css','integration.js','integration.css'])inputs[name]=await read(name);
for(const name of ['npc-motion.js','npc-world.js','npc-social.js','npc-dialogue.js','npc-social.css']){
  try{inputs[name]=await read(name);}catch(e){if(e.code!=='ENOENT')throw e;}
}
function generate(){
  const match=html.match(/\{"title":"三维程序".*?"sha256":"\w+"\}/)[0];
  const entry=JSON.parse(match);
  if(hash(source)!==entry.sha256||entry.sha256!=='6d96cb701dfb9923ec9540194f8cbabef54ab7e0b97872f4990c54299c589d19')
    throw Error('Use the f408567 release. Review anchors before changing the baseline.');
  const viewer=patchLife(source),data=bytes(viewer),files={'assets/campus.js':viewer};
  entry.size=data.length;entry.sha256=hash(data);
  entry.url='./assets/campus.js?v='+entry.sha256.slice(0,12);
  entry.chunks=[];
  for(let i=0;i<data.length;i+=entry.step){
    const part=data.slice(i,i+entry.step),path='assets/boot/viewer-'+entry.chunks.length+'.bin';
    files[path]=part;entry.chunks.push('./'+path+'?v='+hash(part).slice(0,12));
  }
  const url=name=>'./assets/life/'+name+'?v='+hash(inputs[name]).slice(0,12);
  const lazy=['life.css','npc-social.css','npc-fallback.js','npc-motion.js','npc-world.js','npc-dialogue.js','npc-social.js','life.js']
    .filter(name=>Object.hasOwn(inputs,name)).map(url);
  for(const [name,value] of Object.entries(inputs))files['assets/life/'+name]=value;
  const tags='<link rel="stylesheet" href="'+url('integration.css')+'">\n'+
    '<script>window.campusLifeFiles='+JSON.stringify(lazy)+'</script>\n'+
    '<script src="'+url('integration.js')+'"></script>\n';
  const button=`<button type="button" id="life-launch">
          <svg class="mode-icon" viewBox="0 0 36 36" aria-hidden="true"><circle cx="13" cy="11" r="5"/><path d="M3 29v-3a10 10 0 0 1 20 0v3M23 7a5 5 0 0 1 0 10m3 3q7 1 7 9"/></svg>
          <span><strong>校园生活</strong><span>从北门出发，体验上课、自习和运动</span></span>
          <svg class="mode-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
        </button>
        `;
  const launch="document.getElementById('walk-launch').addEventListener";
  const output=html.replace(match,JSON.stringify(entry))
    .replace(/\.\/assets\/multi\.js\?v=\w+/,url('multi.js'))
    .replace('</head>',tags+'</head>')
    .replace('<button type="button" id="xr-launch"',button+'<button type="button" id="xr-launch"')
    .replace(launch,`document.getElementById('life-launch').addEventListener('click',function(){
      if(selected)return;
      window.campusBoot.openLife=true;
      document.getElementById('walk-launch').click();
    });
    `+launch)
    .replace("window.campusBoot.openWalk ? '校园漫游 · 北门'", "window.campusBoot.openLife ? '校园生活 · 北门' : window.campusBoot.openWalk ? '校园漫游 · 北门'");
  for(const x of ['id="life-launch"','campusBoot.openLife=true',url('multi.js'),url('integration.js')])
    if(!output.includes(x))throw Error('Missing integration '+x);
  files['index.html']=qrEntry(output);
  files['life.html']=files['index.html'].replace('<title>福建农林大学 · 福州大学城校区三维沙盘</title>',
    '<title>校园生活 · 福建农林大学</title><style>#welcome #life-launch{order:-4}</style>');
  return files;
}
const files=generate();
for(const [name,data] of Object.entries(files))if(name.endsWith('.js'))new Script(data);
await mkdir(resolve(root,'assets/life'),{recursive:true});
for(const [name,data] of Object.entries(files))await writeFile(resolve(root,name),data);
