// Apply to the published viewer only. Fail closed if its expected code changes.
// The main branch's ordinary build does not contain the walking viewer.
import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
export function patchViewer(input) {
  let source=input;
  function replace(before,after) {
    const at=source.indexOf(before);
    if(at<0 || source.indexOf(before,at+before.length)>=0) throw Error('Viewer anchor changed: '+before.slice(0,80));
    source=source.slice(0,at)+after+source.slice(at+before.length);
  }
  // The collision check remains distance-based at approximately 0.3 m.
  replace('N=Math.ceil(h*240)','N=Math.max(1,Math.ceil(h*120))');
  replace('const budget=Qe.drivingCar ? (y?900000:640000) : (y?1080000:780000);',
    'const budget=Qe.drivingCar ? (y?720000:480000) : (y?900000:640000);');
  replace('previousNight === night && distance < (car ? 36 : 9)',
    'previousNight === night && distance < (car ? 49 : 12.25)');
  replace('function ne(yt){let le=w("message");',
    'const assist=window.CampusAssist?.({roads:Li,places:Ti,onOpen(){I.clear();p.set(0,0,0);Xt();a()}});function ne(yt){let le=w("message");');
  replace('z(window,"keydown",yt=>{var le,Ee;',
    'z(window,"keydown",yt=>{if(yt.code==="KeyG"&&!yt.repeat&&!assist?.open){assist?.toggle();return}if(assist?.open)return;var le,Ee;');
  replace('let zs=rt||As;return rt=!1,zs}',
    'assist?.update(h,k,yt);let zs=rt||As;return rt=!1,zs}');
  replace('function mr(){N.abort(),clearTimeout(ot),',
    'function mr(){assist?.dispose();N.abort(),clearTimeout(ot),');
  replace('if(ce){re("feature-name").textContent=ce.name,',
    'const roomLink=re("interior-link");if(roomLink){const room=ce?.id==="P01"?"library":ce?.id==="P04"?"dining":null;roomLink.hidden=!room;if(room)roomLink.href="./interior.html?room="+room;}if(ce){re("feature-name").textContent=ce.name,');
  return source;
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  if(!process.argv[2]||!process.argv[3]) throw Error('Usage: node patch-walk-viewer.mjs input.js output.js');
  await writeFile(process.argv[3],patchViewer(await readFile(process.argv[2],'utf8')));
}
