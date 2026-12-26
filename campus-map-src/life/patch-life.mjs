// Build the opt-in outdoor preview directly from the restored viewer.
export function patchLife(source,avatarSource){
  function change(a,b){
    if(source.split(a).length!==2)throw Error('Viewer changed: '+a);
    source=source.replace(a,()=>b);
  }
  change('function LX(o){','let campusPaths=[];function LX(o){');
  change('for(let f of c)f.kind==="bridge"&&a.push(f)', 'campusPaths=c;for(let f of c)f.kind==="bridge"&&a.push(f)');
  change('function xS({camera:o,scene:t,trees:e,map:n',avatarSource+'\nfunction xS({camera:o,scene:t,trees:e,map:n');
  change('function ne(yt){let le=w("message");',`
    const multi=window.CampusMultiplayer?.attach({scene:t,createAvatar:createCampusNetworkAvatar,wake:a,
      onOpen(){I.clear();p.set(0,0,0);Xt();a()},
      teleport(v){if(C.mode!=="walk")return false;let x=v.x,z=v.z,y=d.floorAt(x,z);
        if(!Number.isFinite(y)){outer:for(let r=.5;r<=3;r+=.5)for(let i=0;i<16;i++){
          let xx=v.x+r*Math.cos(i*Math.PI/8),zz=v.z+r*Math.sin(i*Math.PI/8),yy=d.floorAt(xx,zz);
          if(Number.isFinite(yy)){x=xx;z=zz;y=yy;break outer;}}}
        if(!Number.isFinite(y))return false;u.reset(h);h.set(x,y,z);Q=y;p.set(0,0,0);a();return true;}
    });
    const life=window.CampusLife?.attach({
      scene:t,multi,roads:campusPaths,mobile:i,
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
        const dispose=avatar.dispose;
        return {...avatar,umbrella,dispose(){dispose();mat.dispose()}};
      }
    });
    function ne(yt){let le=w("message");`);
  change('z(window,"keydown",yt=>{var le,Ee;',`z(window,"keydown",yt=>{
    if(multi?.open)return;
    if(!yt.repeat&&!yt.ctrlKey&&!yt.metaKey&&!yt.altKey){
      if(yt.code==="KeyL"){life?.toggle();return}
      if(yt.code==="KeyH"){multi?.toggle();return}
    }
    if(life?.open)return;
    var le,Ee;`);
  change('function _t(yt,le){if(u.reset(h),B.dispose()', 'function _t(yt,le){life?.move(yt);multi?.move?.(yt);if(u.reset(h),B.dispose()');
  change('let zs=rt||As;return rt=!1,zs}',`
    if(multi?.active&&(C.mode==="walk"||C.mode==="car")){
      multi.pose(h,_,k,Un,yt,C.mode,At,o);
      if(C.mode==="walk")A.root.visible=!1;
    }
    life?.update(h,k,yt,C.mode,Un);
    let zs=rt||As;return rt=!1,zs}`);
  change('function mr(){N.abort(),','function mr(){life?.dispose();multi?.dispose();N.abort(),');
  change('hx(ae,Kt,!ho&&(!Vi||xf||(i==null?void 0:i.moving)),Si,ce==null?void 0:ce.id,i),L0&&',
    'hx(ae,Kt,!ho&&(!Vi||xf||(i==null?void 0:i.moving)),Si,ce==null?void 0:ce.id,i),window.CampusMultiplayer?.frame?.(Ue.domElement),L0&&');
  return source;
}
