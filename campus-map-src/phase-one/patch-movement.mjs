import {createWalkContacts} from './walk-contacts.mjs';

export function patchMovement(replace, input, renderer) {
  const motion = input.slice(input.indexOf('function createMotionQuality()'),input.indexOf('function MS(o,t){',input.indexOf('function createMotionQuality()')));
  replace(motion,renderer);
  replace('function wX(o){', createWalkContacts.toString()+'\nfunction wX(o){');
  const changes = [
  [
    "function wX(o){let t=new Map,e=new j,n=new j,i=new j;return o==null||o.traverseVisible(s=>{var f,d,A;",
    "function wX(o){let t=new Map,e=new j,n=new j,i=new j;t.contacts=createWalkContacts(j,kt,X3);return o==null||o.traverseVisible(s=>{var f,d,A;t.contacts.add(s);"
  ],
  [
    "v0=.34,Z2=o=>Math.floor(o/10)",
    "v0=.43,Z2=o=>Math.floor(o/5)"
  ],
  [
    "GD(t,{x:e.x,y:e.y,z:e.z,ux:i.z/l",
    "GD(t,{minX:h,maxX:p,minZ:m,maxZ:x,x:e.x,y:e.y,z:e.z,ux:i.z/l"
  ],
  [
    "function T6(o,t,e){var i;let n=0;",
    "function T6(o,t,e,foot=false){var i;let n=0;"
  ],
  [
    "XD(t,e)))!=null?i:QD){let r=t-s.x",
    "XD(t,e)))!=null?i:QD){if(t<s.minX||t>s.maxX||e<s.minZ||e>s.maxZ)continue;let r=t-s.x"
  ],
  [
    "d>n&&d<1.2&&(n=d)",
    "d>n&&d<1.2&&(n=d+(foot?Math.min(.065,.17*Math.hypot(s.ux*s.dy+s.vx*s.ey,s.uz*s.dy+s.vz*s.ey)):0))"
  ],
  [
    "function l(M,E){return Math.abs(M)>460||Math.abs(E)>415||d(Da,M,E,v0,0)||d(n,M,E,v0,0)}",
    "function l(M,E,radius=.34){return Math.abs(M)>460||Math.abs(E)>415||d(Da,M,E,radius,0)||d(n,M,E,radius,0)}"
  ],
  [
    "if(c=f=0,l(M,E)||d(i,M,E,v0,0))return 1/0;",
    "if(c=f=0,l(M,E,v0)||d(i,M,E,v0,0)||d(e.contacts.solids,M,E,v0,0))return 1/0;"
  ],
  [
    "Math.max(b.bottom,b.surface-1.38):T6(e,M,E)",
    "Math.max(b.bottom,b.surface-1.38):e.contacts.height(M,E,T6(e,M,E,true))"
  ],
  [
    "d(i,H,C,v0,0)||u(H,C)",
    "d(i,H,C,v0,0)||d(e.contacts.solids,H,C,v0,0)||u(H,C)"
  ],
  [
    "d(i,H,L,.1,C)||C<",
    "d(i,H,L,.1,C)||d(e.contacts.solids,H,L,.14,C)||C<"
  ],
  [
    "Math.ceil(Math.hypot(E,y)/.14)",
    "Math.ceil(Math.hypot(E,y)/.11)"
  ],
  [
    "im=4.8,sm=.65",
    "im=8.6,sm=.65"
  ],
  [
    "X=3.32,Q,G,W=-1/0,V=!1,Y=!1",
    "X=3.32,Q,G,W=-1/0,V=0,Y=!1"
  ],
  [
    "V=!V,b.setAttribute(\"aria-pressed\",String(V)),b.querySelector(\"span\").textContent=V?\"走路\":\"跑步\",a()",
    "V=(V+1)%3,b.setAttribute(\"aria-pressed\",String(V!==0)),a()"
  ],
  [
    "An=V||I.has(\"ShiftLeft\")||I.has(\"ShiftRight\"),Un=",
    "sprint=V===2||I.has(\"ShiftLeft\")||I.has(\"ShiftRight\"),An=sprint||V===1,Un="
  ],
  [
    "An?4.8:1.65,An?1.75:1.05",
    "sprint?8.6:An?6.2:2.6,An?1.75:1.05"
  ],
  [
    "S0(ai?13:22,6,at)",
    "S0(ai?sprint?21:16:26,6,at)"
  ],
  [
    "let Tt=at>.5?\"快游\":\"跑步\";",
    "let Tt=at>.5?\"快游\":sprint?\"冲刺中\":\"冲刺\";"
  ],
  [
    "let bt=at>.5?V?\"慢游\":\"快游\":V?\"走路\":\"跑步\",wt=b.querySelector(\"span\");return wt.textContent!==bt&&(wt.textContent=bt),",
    "let bt=at>.5?V?\"慢游\":\"快游\":V===2?\"走路\":V===1?\"冲刺\":\"跑步\",wt=b.querySelector(\"span\");return wt.textContent!==bt&&(wt.textContent=bt,b.setAttribute(\"aria-label\",\"切换到\"+bt)),"
  ],
  [
    "let C=Ui(z1(R),0,6);x=de(x,C",
    "let C=Ui(z1(R),0,8.6);x=de(x,C"
  ],
  [
    "F=de(1.43,2.54,L)*(1-.2*H)",
    "F=de(1.43,2.54,L)*(1-.2*H)+.5*eo(x,4.8,8.6)*(1-S)"
  ],
  [
    "Q3(2.14,L1(.81,C/F))",
    "Q3(2.84,L1(.81,C/F))"
  ],
  [
    "function ne(pt){var Mt;let Dt=[];for(let nt of g)",
    "function ne(pt,eye,range){var Mt;let Dt=[];for(let nt of g)"
  ],
  [
    "||pt&&nt.campusId===pt)){nt.detail.visible",
    "||pt&&nt.campusId===pt||eye&&(!nt.preview.length||nt.bounds.distanceToPoint(eye)<range))){nt.detail.visible"
  ],
  [
    "try{D.begin(E,y);o.render(E,y)}finally{D.end()}return",
    "const restore=Qe&&P&&P.useOverview?P.useOverview(T,y.position,(Qe.drivingCar?75:98)-D.pressure*18):null;\ntry{D.begin(E,y);o.render(E,y)}finally{D.end();if(restore)restore()}return"
  ],
  [
    "Qe||(zR(),IR()),Ue.render(Te.scene,Kt)",
    "Qe||(zR(),IR()),Qe&&i&&Math.min(1,i.ratio)!==Ue.getPixelRatio()&&Ue.setPixelRatio(Math.min(1,i.ratio)),Ue.render(Te.scene,Kt)"
  ],
  [
    "V1=setTimeout(on,90)",
    "V1=setTimeout(on,125)"
  ],
  [
    "V=(V+1)%3,b.setAttribute",
    "V=at>.5?(V?0:1):(V+1)%3,b.setAttribute"
  ],
  [
    "const multi=window.CampusMultiplayer?.attach({scene:t,createAvatar:createCampusNetworkAvatar,wake:a,",
    "let currentScene=t;\nconst peers=new Set;\nconst multiplayerScene={\n  add(root){peers.add(root);root.traverse(node=>actors.add(node));currentScene.add(root)},\n  remove(root){peers.delete(root);currentScene.remove(root)}\n};\nconst multi=window.CampusMultiplayer?.attach({scene:multiplayerScene,createAvatar:createCampusNetworkAvatar,wake:a,"
  ],
  [
    "function _t(yt,le){if(u.reset(h),B.dispose(),d.setScene(yt,le)",
    "function _t(yt,le){currentScene=yt;for(const root of peers)yt.add(root);if(u.reset(h),B.dispose(),d.setScene(yt,le)"
  ],
  [
    "phase+=dt*Math.min(10,Math.max(0,speed)*2.6);",
    "phase+=dt*Math.min(16,Math.max(0,speed)*2.6);"
  ],
  [
    "eye&&(!nt.preview.length||nt.bounds.distanceToPoint(eye)<range)",
    "eye&&(!nt.campusId||!nt.preview.length||nt.bounds.distanceToPoint(eye)<range)"
  ],
  [
    "new Co({color,roughness:.85,flatShading:true})",
    "new Co({color,flatShading:true})"
  ],
  [
    "legs[0].rotation.x=swing;legs[1].rotation.x=-swing;",
    "legs[0].rotation.x=swing;legs[1].rotation.x=-swing;\n    body.position.y=Math.max(0,.885*Math.cos(swing)+.21*Math.abs(Math.sin(swing))-.888);"
  ]
];
  for (const [before,after] of changes) replace(before,after);
}
