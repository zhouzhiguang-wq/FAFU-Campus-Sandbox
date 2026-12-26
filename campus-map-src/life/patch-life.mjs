// Apply once to f408567. Existing movement, contacts, rendering and multiplayer stay in place.
export function patchLife(source){
  function change(a,b){
    if(source.split(a).length!==2)throw Error('Viewer anchor changed: '+a);
    source=source.replace(a,()=>b);
  }
  change('function LX(o){','let campusPaths=[];function LX(o){');
  change('for(let f of c)f.kind==="bridge"&&a.push(f)','campusPaths=c;for(let f of c)f.kind==="bridge"&&a.push(f)');
  change('function ne(yt){let le=w("message");',`
    const lifeHost=window.CampusIntegration?.attach({
      scene:t,multi,assist,hud:M,roads:campusPaths,mobile:i||To.matches,wake:a,message:ne,
      onOpen(){Xt();a()},
      floor(x,z){return d.liquid(x,z)?Infinity:d.floorAt(x,z)},
      avatar(style){
        const avatar=createCampusNetworkAvatar(style);
        const mat=new Co({color:0xe2ba54});
        const umbrella=new Pt(campusNetShapes.sphere,mat);
        umbrella.scale.set(.61,.16,.61);umbrella.position.set(.04,1.98,0);
        const pole=new Pt(campusNetShapes.cylinder,mat);
        pole.position.set(.24,-2.3,0);pole.scale.set(.025,4.6,.025);
        umbrella.add(pole);avatar.root.add(umbrella);
        avatar.root.traverse(node=>actors.add(node));
        const dispose=avatar.dispose;
        return {...avatar,umbrella,dispose(){dispose();mat.dispose()}};
      }
    });
    function ne(yt){let le=w("message");`);
  change('if(multi?.open)return;if(yt.code==="KeyH"', 'if(multi?.open||(!assist?.open&&lifeHost?.key(yt)))return;if(yt.code==="KeyH"');
  change('function _t(yt,le){currentScene=yt;', 'function _t(yt,le){currentScene=yt;lifeHost?.move(yt);');
  change('assist?.update(h,k,yt);let zs=', 'lifeHost?.update(h,k,yt,C.mode,Un,jr?.pressure||0);assist?.update(h,k,yt);let zs=');
  change('function mr(){multi?.dispose();','function mr(){lifeHost?.dispose();multi?.dispose();');
  change('roads:Li,places:Ti,onOpen(){I.clear();','roads:Li,places:Ti,onOpen(){window.CampusLife?.close?.();I.clear();');
  return source;
}
