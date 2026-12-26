import {readFile} from 'node:fs/promises';
export async function patchMultiplayer(source) {
  const avatar=await readFile(new URL('./avatar.js',import.meta.url),'utf8');
  function replace(before,after) {
    const at=source.indexOf(before);
    if(at<0||source.indexOf(before,at+before.length)>=0)throw Error('Viewer anchor changed: '+before.slice(0,80));
    source=source.slice(0,at)+after+source.slice(at+before.length);
  }
  replace('function xS({camera:o,scene:t,trees:e,map:n,mobile:i,rotation:s,onExit:r,schedule:a,onLight:c,onRotate:f})',
    avatar+'\nfunction xS({camera:o,scene:t,trees:e,map:n,mobile:i,rotation:s,onExit:r,schedule:a,onLight:c,onRotate:f})');
  replace('const assist=window.CampusAssist?.(',
    `const multi=window.CampusMultiplayer?.attach({scene:t,createAvatar:createCampusNetworkAvatar,wake:a,
      onOpen(){I.clear();p.set(0,0,0);Xt();a()},
      teleport(v){if(C.mode!=="walk")return false;let x=v.x,z=v.z,y=d.floorAt(x,z);
        if(!Number.isFinite(y)){outer:for(let r=.5;r<=3;r+=.5)for(let i=0;i<16;i++){
          let xx=v.x+r*Math.cos(i*Math.PI/8),zz=v.z+r*Math.sin(i*Math.PI/8),yy=d.floorAt(xx,zz);
          if(Number.isFinite(yy)){x=xx;z=zz;y=yy;break outer;}}}
        if(!Number.isFinite(y))return false;u.reset(h);h.set(x,y,z);Q=y;p.set(0,0,0);a();return true;}
    });const assist=window.CampusAssist?.(`);
  replace('if(yt.code==="KeyG"&&!yt.repeat&&!assist?.open)',
    'if(multi?.open)return;if(yt.code==="KeyH"&&!yt.repeat&&!assist?.open){multi?.toggle();return}if(yt.code==="KeyG"&&!yt.repeat&&!assist?.open)');
  replace('assist?.update(h,k,yt);let zs=rt||As;',
    'if(multi?.active&&(C.mode==="walk"||C.mode==="car")){multi.pose(h,_,k,Un,yt,C.mode,At,o);if(C.mode==="walk")A.root.visible=!1;}assist?.update(h,k,yt);let zs=rt||As;');
  replace('function mr(){assist?.dispose();N.abort(),','function mr(){multi?.dispose();assist?.dispose();N.abort(),');
  replace('hx(ae,Kt,!ho&&(!Vi||xf||(i==null?void 0:i.moving)),Si,ce==null?void 0:ce.id,i),L0&&',
    'hx(ae,Kt,!ho&&(!Vi||xf||(i==null?void 0:i.moving)),Si,ce==null?void 0:ce.id,i),window.CampusMultiplayer?.frame?.(Ue.domElement),L0&&');
  return source;
}
