(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var es={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zd=0,Gh=1,$d=2;var Ts=1,Qd=2,Ar=3,di=0,ln=1,wt=2,As=0,Rr=1,ns=2,Vh=3,Wh=4,ep=5;var Rs=100,tp=101,np=102,ip=103,sp=104,rp=200,ap=201,op=202,cp=203,qh=204,Xh=205,lp=206,hp=207,up=208,fp=209,dp=210,pp=211,mp=212,gp=213,xp=214,ic=0,sc=1,rc=2,lr=3,ac=4,oc=5,cc=6,lc=7,Lc=0,bp=1,vp=2,pi=0,jh=1,Kh=2,Yh=3,Va=4,Jh=5,Zh=6,Cs=7,Th="attached",_p="detached",$h=300,Ps=301,Cr=302,Nc=303,Fc=304,cn=1e3,Gn=1001,hr=1002,Vt=1003,Uc=1004;var Ds=1005;var Dt=1006,Pr=1007;var xn=1008;var In=1009,Qh=1010,eu=1011,Dr=1012,Oc=1013,ei=1014,On=1015,kn=1016,kc=1017,Bc=1018,Is=1020,tu=35902,nu=35899,iu=1021,su=1022,qn=1023,Ri=1026,Oi=1027,Ir=1028,zc=1029,is=1030,Hc=1031;var Gc=1033,Wa=33776,qa=33777,Xa=33778,ja=33779,Vc=35840,Wc=35841,qc=35842,Xc=35843,jc=36196,Kc=37492,Yc=37496,Jc=37488,Zc=37489,Ka=37490,$c=37491,Qc=37808,el=37809,tl=37810,nl=37811,il=37812,sl=37813,rl=37814,al=37815,ol=37816,cl=37817,ll=37818,hl=37819,ul=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,xl=36284,Ya=36285,bl=36286;var ms=2300,gs=2301,tc=2302,Ah=2303,Rh=2400,Ch=2401,Ph=2402,yp=2500;var ru=0,Ja=1,Lr=2,Mp=3200;var Za=0,Sp=1,ki="",et="srgb",Sn="srgb-linear",ca="linear",_t="srgb";var nc=7680;var wp=519,Ep=512,Tp=513,Ap=514,au=515,Rp=516,Cp=517,ou=518,cu=519,lu=35044,hu=35048;var uu="300 es",Vn=2e3,ur=2001;function Jm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pp(){let i=fr("canvas");return i.style.display="block",i}var ed={},dr=null;function la(...i){let e="THREE."+i.shift();dr?dr("log",e,...i):console.log(e,...i)}function Dp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Dp(i);let e="THREE."+i.shift();if(dr)dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=Dp(i);let e="THREE."+i.shift();if(dr)dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ps(...i){let e=i.join(" ");e in ed||(ed[e]=!0,Be(...i))}function Ip(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lp={[ic]:ic,[rc]:cc,[ac]:ac,[lr]:oc,[sc]:sc,[cc]:rc,[lc]:lc,[oc]:lr},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,sa=Math.PI/180,xs=180/Math.PI;function ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function fu(i,e){return(i%e+e)%e}function $m(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qm(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function eg(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function tg(i,e=1){return e-Math.abs(fu(i,e*2)-e)}function ng(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rg(i,e){return i+Math.random()*(e-i)}function ag(i){return i*(.5-Math.random())}function og(i){i!==void 0&&(td=i);let e=td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cg(i){return i*sa}function lg(i){return i*xs}function hg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ug(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*h,o*l);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pu(i,e){if(e.constructor===Float32Array)return i;let t=vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function mu(i,e){if(e.constructor===Float32Array)return i;let t=vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Tt={DEG2RAD:sa,RAD2DEG:xs,generateUUID:ti,clamp:st,euclideanModulo:fu,mapLinear:$m,inverseLerp:Qm,lerp:ra,damp:eg,pingpong:tg,smoothstep:ng,smootherstep:ig,randInt:sg,randFloat:rg,randFloatSpread:ag,seededRandom:og,degToRad:cg,radToDeg:lg,isPowerOfTwo:hg,ceilPowerOfTwo:ug,floorPowerOfTwo:du,setQuaternionFromProperEuler:fg,normalize:mu,denormalize:pu},yu=class yu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yu.prototype.isVector2=!0;var de=yu,Nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(u!==y||c!==f||l!==d||h!==m){let x=c*f+l*d+h*m+u*y;x<0&&(f=-f,d=-d,m=-m,y=-y,x=-x);let g=1-o;if(x<.9995){let _=Math.acos(x),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,c=c*g+f*o,l=l*g+d*o,h=h*g+m*o,u=u*g+y*o}else{c=c*g+f*o,l=l*g+d*o,h=h*g+m*o,u=u*g+y*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-o*d,e[t+2]=l*m+h*d+o*f-c*u,e[t+3]=h*m-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mu=class Mu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mu.prototype.isVector3=!0;var F=Mu,$l=new F,nd=new Nt,Su=class Su{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],y=s[0],x=s[3],g=s[6],_=s[1],S=s[4],b=s[7],v=s[2],M=s[5],p=s[8];return r[0]=a*y+o*_+c*v,r[3]=a*x+o*S+c*M,r[6]=a*g+o*b+c*p,r[1]=l*y+h*_+u*v,r[4]=l*x+h*S+u*M,r[7]=l*g+h*b+u*p,r[2]=f*y+d*_+m*v,r[5]=f*x+d*S+m*M,r[8]=f*g+d*b+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Su.prototype.isMatrix3=!0;var Ze=Su,Ql=new Ze,id=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dg(){let i={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sn]:{primaries:e,whitePoint:n,transfer:ca,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:et},outputColorSpaceConfig:{drawingBufferColorSpace:et}},[et]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:id,fromXYZ:sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:et}}}),i}var ot=dg();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=fr("canvas")),Vs.width=e.width,Vs.height=e.height;let s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pg=0,pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eh(s[a].image)):r.push(eh(s[a]))}else r=eh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function eh(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?hc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var mg=0,th=new F,Jt=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=Dt,a=xn,o=qn,c=In,l=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=ti(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cn:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cn:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=$h;Jt.DEFAULT_ANISOTROPY=1;var wu=class wu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],y=c[2],x=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,b=(d+1)/2,v=(g+1)/2,M=(h+f)/4,p=(u+y)/4,w=(m+x)/4;return S>b&&S>v?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=p/n):b>v?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=w/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=p/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((x-m)*(x-m)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wu.prototype.isVector4=!0;var gt=wu,uc=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fc=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ic=class Ic{constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,m,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,m,y,x)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,m,y,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ic().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,y=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,y=l*u;t[0]=f+y*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=y+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,y=l*u;t[0]=f-y*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,y=o*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+y,t[1]=c*u,t[5]=y*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=y-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-y*u}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,xg)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Vi.crossVectors(n,Nn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Vi.crossVectors(n,Nn)),Vi.normalize(),Eo.crossVectors(Nn,Vi),s[0]=Vi.x,s[4]=Eo.x,s[8]=Nn.x,s[1]=Vi.y,s[5]=Eo.y,s[9]=Nn.y,s[2]=Vi.z,s[6]=Eo.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],y=n[6],x=n[10],g=n[14],_=n[3],S=n[7],b=n[11],v=n[15],M=s[0],p=s[4],w=s[8],T=s[12],E=s[1],I=s[5],R=s[9],N=s[13],A=s[2],U=s[6],B=s[10],P=s[14],G=s[3],z=s[7],D=s[11],k=s[15];return r[0]=a*M+o*E+c*A+l*G,r[4]=a*p+o*I+c*U+l*z,r[8]=a*w+o*R+c*B+l*D,r[12]=a*T+o*N+c*P+l*k,r[1]=h*M+u*E+f*A+d*G,r[5]=h*p+u*I+f*U+d*z,r[9]=h*w+u*R+f*B+d*D,r[13]=h*T+u*N+f*P+d*k,r[2]=m*M+y*E+x*A+g*G,r[6]=m*p+y*I+x*U+g*z,r[10]=m*w+y*R+x*B+g*D,r[14]=m*T+y*N+x*P+g*k,r[3]=_*M+S*E+b*A+v*G,r[7]=_*p+S*I+b*U+v*z,r[11]=_*w+S*R+b*B+v*D,r[15]=_*T+S*N+b*P+v*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],y=e[7],x=e[11],g=e[15],_=c*d-l*f,S=o*d-l*u,b=o*f-c*u,v=a*d-l*h,M=a*f-c*h,p=a*u-o*h;return t*(y*_-x*S+g*b)-n*(m*_-x*v+g*M)+s*(m*S-y*v+g*p)-r*(m*b-y*M+x*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],y=e[13],x=e[14],g=e[15],_=t*o-n*a,S=t*c-s*a,b=t*l-r*a,v=n*c-s*o,M=n*l-r*o,p=s*l-r*c,w=h*y-u*m,T=h*x-f*m,E=h*g-d*m,I=u*x-f*y,R=u*g-d*y,N=f*g-d*x,A=_*N-S*R+b*I+v*E-M*T+p*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/A;return e[0]=(o*N-c*R+l*I)*U,e[1]=(s*R-n*N-r*I)*U,e[2]=(y*p-x*M+g*v)*U,e[3]=(f*M-u*p-d*v)*U,e[4]=(c*E-a*N-l*T)*U,e[5]=(t*N-s*E+r*T)*U,e[6]=(x*b-m*p-g*S)*U,e[7]=(h*p-f*b+d*S)*U,e[8]=(a*R-o*E+l*w)*U,e[9]=(n*E-t*R-r*w)*U,e[10]=(m*M-y*b+g*_)*U,e[11]=(u*b-h*M-d*_)*U,e[12]=(o*T-a*I-c*w)*U,e[13]=(t*I-n*T+s*w)*U,e[14]=(y*S-m*v-x*_)*U,e[15]=(h*v-u*S+f*_)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,y=a*h,x=a*u,g=o*u,_=c*l,S=c*h,b=c*u,v=n.x,M=n.y,p=n.z;return s[0]=(1-(y+g))*v,s[1]=(d+b)*v,s[2]=(m-S)*v,s[3]=0,s[4]=(d-b)*M,s[5]=(1-(f+g))*M,s[6]=(x+_)*M,s[7]=0,s[8]=(m+S)*p,s[9]=(x-_)*p,s[10]=(1-(f+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),c=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let l=1/a,h=1/o,u=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Vn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,y;if(c)m=r/(a-r),y=a*r/(a-r);else if(o===Vn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ur)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,y;if(c)m=1/(a-r),y=a/(a-r);else if(o===Vn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===ur)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ic.prototype.isMatrix4=!0;var Pe=Ic,Ws=new F,Yn=new Pe,gg=new F(0,0,0),xg=new F(1,1,1),Vi=new F,Eo=new F,Nn=new F,rd=new Pe,ad=new Nt,An=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ad.setFromEuler(this),this.setFromQuaternion(ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bg=0,od=new F,qs=new Nt,_i=new Pe,To=new F,qr=new F,vg=new F,_g=new Nt,cd=new F(1,0,0),ld=new F(0,1,0),hd=new F(0,0,1),ud={type:"added"},yg={type:"removed"},Xs={type:"childadded",child:null},nh={type:"childremoved",child:null},dt=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new An,n=new Nt,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ze}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(cd,e)}rotateY(e){return this.rotateOnAxis(ld,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cd,e)}translateY(e){return this.translateOnAxis(ld,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(qr,To,this.up):_i.lookAt(To,qr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(_i),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ud),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yg),nh.child=e,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ud),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,_g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dt.DEFAULT_UP=new F(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mg={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,n),g=this._getHandJoint(l,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function ih(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=fu(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ih(a,r,e+1/3),this.g=ih(a,r,e),this.b=ih(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=et){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=et){let n=Np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=et){return ot.workingToColorSpace(pn.copy(this),e),Math.round(st(pn.r*255,0,255))*65536+Math.round(st(pn.g*255,0,255))*256+Math.round(st(pn.b*255,0,255))}getHexString(e=et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=et){ot.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Ao);let n=ra(Wi.h,Ao.h,t),s=ra(Wi.s,Ao.s,t),r=ra(Wi.l,Ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ve;ve.NAMES=Np;var ua=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fa=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new F,yi=new F,sh=new F,Mi=new F,js=new F,Ks=new F,fd=new F,rh=new F,ah=new F,oh=new F,ch=new gt,lh=new gt,hh=new gt,Ti=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),yi.subVectors(n,t),sh.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(yi),c=Jn.dot(sh),l=yi.dot(yi),h=yi.dot(sh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(a,Mi.y),c.addScaledVector(o,Mi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ch.setScalar(0),lh.setScalar(0),hh.setScalar(0),ch.fromBufferAttribute(e,t),lh.fromBufferAttribute(e,n),hh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ch,r.x),a.addScaledVector(lh,r.y),a.addScaledVector(hh,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),yi.subVectors(e,t),Jn.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Jn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,n),Ks.subVectors(r,n),rh.subVectors(e,n);let c=js.dot(rh),l=Ks.dot(rh);if(c<=0&&l<=0)return t.copy(n);ah.subVectors(e,s);let h=js.dot(ah),u=Ks.dot(ah);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(js,a);oh.subVectors(e,r);let d=js.dot(oh),m=Ks.dot(oh);if(m>=0&&d<=m)return t.copy(r);let y=d*l-c*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Ks,o);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return fd.subVectors(r,s),o=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(fd,o);let g=1/(x+y+f);return a=y*g,o=f*g,t.copy(n).addScaledVector(js,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ft=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),Co.subVectors(this.max,Xr),Ys.subVectors(e.a,Xr),Js.subVectors(e.b,Xr),Zs.subVectors(e.c,Xr),qi.subVectors(Js,Ys),Xi.subVectors(Zs,Js),hs.subVectors(Ys,Zs);let t=[0,-qi.z,qi.y,0,-Xi.z,Xi.y,0,-hs.z,hs.y,qi.z,0,-qi.x,Xi.z,0,-Xi.x,hs.z,0,-hs.x,-qi.y,qi.x,0,-Xi.y,Xi.x,0,-hs.y,hs.x,0];return!uh(t,Ys,Js,Zs,Co)||(t=[1,0,0,0,1,0,0,0,1],!uh(t,Ys,Js,Zs,Co))?!1:(Po.crossVectors(qi,Xi),t=[Po.x,Po.y,Po.z],uh(t,Ys,Js,Zs,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,Ro=new Ft,Ys=new F,Js=new F,Zs=new F,qi=new F,Xi=new F,hs=new F,Xr=new F,Co=new F,Po=new F,us=new F;function uh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),c=e.dot(us),l=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Kt=new F,Do=new de,Sg=0,Gt=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?vl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):mu(e,this.array)}};var da=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pa=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wg=new Ft,jr=new F,fh=new F,Rn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(fh)),this.expandByPoint(jr.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Eg=0,Hn=new Pe,dh=new dt,$s=new F,Fn=new Ft,Kr=new Ft,sn=new F,pt=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jm(e)?pa:da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Fn.min,Kr.min),Fn.expandByPoint(sn),sn.addVectors(Fn.max,Kr.max),Fn.expandByPoint(sn)):(Fn.expandByPoint(Kr.min),Fn.expandByPoint(Kr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)sn.fromBufferAttribute(o,l),c&&($s.fromBufferAttribute(e,l),sn.add($s)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new F,c[T]=new F;let h=new F,u=new F,f=new F,d=new de,m=new de,y=new de,x=new F,g=new F;function _(T,E,I){l[T]=l[E]=l[I]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,E),y.fromBufferAttribute(r,I),u.sub(h),f.sub(h),m.sub(d),y.sub(d);let R=1/(m.x*y.y-y.x*m.y);isFinite(R)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(R),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(R),o[T].add(x),o[E].add(x),o[I].add(x),c[T].add(g),c[E].add(g),c[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,E=S.length;T<E;++T){let I=S[T],R=I.start,N=I.count;for(let A=R,U=R+N;A<U;A+=3)_(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let b=new F,v=new F,M=new F,p=new F;function w(T){M.fromBufferAttribute(s,T),p.copy(M);let E=o[T];b.copy(E),b.sub(M.multiplyScalar(M.dot(E))).normalize(),v.crossVectors(p,E);let R=v.dot(c[T])<0?-1:1;a.setXYZW(T,b.x,b.y,b.z,R)}for(let T=0,E=n.count;T<E;++T)l[T]&&w(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),y=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let y=0,x=c.length;y<x;y++){o.isInterleavedBufferAttribute?d=c[y]*o.data.stride+o.offset:d=c[y]*h;for(let g=0;g<h;g++)f[m++]=l[d++]}return new Gt(f,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lu,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var yn=new F,Yi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?vl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):mu(e,this.data.array)}},ph=new F,Tg=new F,Ag=new Ze,Mn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ph.subVectors(n,t).cross(Tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ag.getNormalMatrix(e),s=this.coplanarPoint(ph).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rg=0,mn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Rr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=Xh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nc,this.stencilZFail=nc,this.stencilZPass=nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xr=class extends mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qs,Yr=new F,er=new F,tr=new F,nr=new de,Jr=new de,Fp=new Pe,Io=new F,Zr=new F,Lo=new F,pd=new de,mh=new de,md=new de,ma=class extends dt{constructor(e=new xr){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bs(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new Yi(n,3,0,!1)),Qs.setAttribute("uv",new Yi(n,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),Fp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;No(Io.set(-.5,-.5,0),tr,a,er,s,r),No(Zr.set(.5,-.5,0),tr,a,er,s,r),No(Lo.set(.5,.5,0),tr,a,er,s,r),pd.set(0,0),mh.set(1,0),md.set(1,1);let o=e.ray.intersectTriangle(Io,Zr,Lo,!1,Yr);if(o===null&&(No(Zr.set(-.5,.5,0),tr,a,er,s,r),mh.set(0,1),o=e.ray.intersectTriangle(Io,Lo,Zr,!1,Yr),o===null))return;let c=e.ray.origin.distanceTo(Yr);c<e.near||c>e.far||t.push({distance:c,point:Yr.clone(),uv:Ti.getInterpolation(Yr,Io,Zr,Lo,pd,mh,md,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function No(i,e,t,n,s,r){nr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Jr.x=r*nr.x-s*nr.y,Jr.y=s*nr.x+r*nr.y):Jr.copy(nr),i.copy(e),i.x+=Jr.x,i.y+=Jr.y,i.applyMatrix4(Fp)}var wi=new F,gh=new F,Fo=new F,Uo=new F,Wn=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gh.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Uo.copy(this.origin).sub(gh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fo),o=Uo.dot(this.direction),c=-Uo.dot(Fo),l=Uo.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gh).addScaledVector(Fo,f),d}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,m=t.x-a.x,y=t.y-a.y,x=t.z-a.z,g=n.x-a.x,_=n.y-a.y,S=n.z-a.z,b=Math.abs(c),v=Math.abs(l),M=Math.abs(h),p,w,T,E,I,R,N,A,U,B,P,G;if(b>=v&&b>=M?(T=c,R=u,U=m,G=g,c>=0?(p=l,w=h,E=f,I=d,N=y,A=x,B=_,P=S):(p=h,w=l,E=d,I=f,N=x,A=y,B=S,P=_)):v>=M?(T=l,R=f,U=y,G=_,l>=0?(p=h,w=c,E=d,I=u,N=x,A=m,B=S,P=g):(p=c,w=h,E=u,I=d,N=m,A=x,B=g,P=S)):(T=h,R=d,U=x,G=S,h>=0?(p=c,w=l,E=u,I=f,N=m,A=y,B=g,P=_):(p=l,w=c,E=f,I=u,N=y,A=m,B=_,P=g)),T===0)return null;let z=p/T,D=w/T,k=1/T,X=E-z*R,W=I-D*R,H=N-z*U,j=A-D*U,Z=B-z*G,ce=P-D*G,re=Z*j-ce*H,he=X*ce-W*Z,Oe=H*W-j*X;if(s){if(re<0||he<0||Oe<0)return null}else if((re<0||he<0||Oe<0)&&(re>0||he>0||Oe>0))return null;let Ae=re+he+Oe;if(Ae===0)return null;let He=k*(re*R+he*U+Oe*G);return(Ae>0?He<0:He>0)?null:this.at(He/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gd=new Pe,fs=new Wn,Oo=new Rn,xd=new F,ko=new F,Bo=new F,zo=new F,xh=new F,Ho=new F,bd=new F,Go=new F,Ct=class extends dt{constructor(e=new pt,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(xh.fromBufferAttribute(u,e),a?Ho.addScaledVector(xh,h):Ho.addScaledVector(xh.sub(t),h))}t.add(Ho)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Oo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Oo,xd)===null||fs.origin.distanceToSquared(xd)>(e.far-e.near)**2))&&(gd.copy(r).invert(),fs.copy(e.ray).applyMatrix4(gd),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let x=f[m],g=a[x.materialIndex],_=Math.max(x.start,d.start),S=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let b=_,v=S;b<v;b+=3){let M=o.getX(b),p=o.getX(b+1),w=o.getX(b+2);s=Vo(this,g,e,n,l,h,u,M,p,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let x=m,g=y;x<g;x+=3){let _=o.getX(x),S=o.getX(x+1),b=o.getX(x+2);s=Vo(this,a,e,n,l,h,u,_,S,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let x=f[m],g=a[x.materialIndex],_=Math.max(x.start,d.start),S=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let b=_,v=S;b<v;b+=3){let M=b,p=b+1,w=b+2;s=Vo(this,g,e,n,l,h,u,M,p,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let x=m,g=y;x<g;x+=3){let _=x,S=x+1,b=x+2;s=Vo(this,a,e,n,l,h,u,_,S,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Cg(i,e,t,n,s,r,a,o){let c;if(e.side===ln?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===di,o),c===null)return null;Go.copy(o),Go.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Go);return l<t.near||l>t.far?null:{distance:l,point:Go.clone(),object:i}}function Vo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ko),i.getVertexPosition(c,Bo),i.getVertexPosition(l,zo);let h=Cg(i,e,t,n,ko,Bo,zo,bd);if(h){let u=new F;Ti.getBarycoord(bd,ko,Bo,zo,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,c,l,u,new de)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,c,l,u,new de)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};Ti.getNormal(ko,Bo,zo,f.normal),h.face=f,h.barycoord=u}return h}var $r=new gt,vd=new gt,_d=new gt,Pg=new gt,yd=new Pe,Wo=new F,bh=new Rn,Md=new Pe,vh=new Wn,ga=class extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Th,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ft),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wo),this.boundingBox.expandByPoint(Wo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wo),this.boundingSphere.expandByPoint(Wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bh.copy(this.boundingSphere),bh.applyMatrix4(s),e.ray.intersectsSphere(bh)!==!1&&(Md.copy(s).invert(),vh.copy(e.ray).applyMatrix4(Md),!(this.boundingBox!==null&&vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_p?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;vd.fromBufferAttribute(s.attributes.skinIndex,e),_d.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($r.copy(t),t.set(0,0,0,0)):($r.set(t.x,t.y,t.z,1),t.set(0,0,0)),$r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=_d.getComponent(r);if(a!==0){let o=vd.getComponent(r);yd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Pg.copy($r).applyMatrix4(yd),a)}}return t.isVector4&&(t.w=$r.w),t.applyMatrix4(this.bindMatrixInverse)}},br=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qn=class extends Jt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Vt,h=Vt,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sd=new Pe,Dg=new Pe,xa=class i{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Dg;Sd.multiplyMatrices(o,t[r]),Sd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qn(t,e,e,qn,On);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Be("Skeleton: No bone found with UUID:",r),a=new br),this.bones.push(a),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ci=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new Pe,wd=new Pe,qo=[],Ed=new Ft,Ig=new Pe,Qr=new Ct,ea=new Rn,It=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ft),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Ed.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(Ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),ea.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),wd.multiplyMatrices(n,ir),Qr.matrixWorld=wd,Qr.raycast(e,qo);for(let a=0,o=qo.length;a<o;a++){let c=qo[a];c.instanceId=r,c.object=this,t.push(c)}qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(s*this.count),s,this.count,Ir,On));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ds=new Rn,Lg=new de(.5,.5),Xo=new F,ci=class{constructor(e=new Mn,t=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],y=r[9],x=r[10],g=r[11],_=r[12],S=r[13],b=r[14],v=r[15];if(s[0].setComponents(l-a,d-h,g-m,v-_).normalize(),s[1].setComponents(l+a,d+h,g+m,v+_).normalize(),s[2].setComponents(l+o,d+u,g+y,v+S).normalize(),s[3].setComponents(l-o,d-u,g-y,v-S).normalize(),n)s[4].setComponents(c,f,x,b).normalize(),s[5].setComponents(l-c,d-f,g-x,v-b).normalize();else if(s[4].setComponents(l-c,d-f,g-x,v-b).normalize(),t===Vn)s[5].setComponents(l+c,d+f,g+x,v+b).normalize();else if(t===ur)s[5].setComponents(c,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=Lg.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new Pe,dc=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ci),n[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vr=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pc=new F,mc=new F,Ad=new Pe,ta=new Wn,jo=new Rn,_h=new F,Rd=new F,vs=class extends dt{constructor(e=new pt,t=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)pc.fromBufferAttribute(t,s-1),mc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pc.distanceTo(mc);e.setAttribute("lineDistance",new Je(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;Ad.copy(s).invert(),ta.copy(e.ray).applyMatrix4(Ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=d,x=m-1;y<x;y+=l){let g=h.getX(y),_=h.getX(y+1),S=Ko(this,e,ta,c,g,_,y);S&&t.push(S)}if(this.isLineLoop){let y=h.getX(m-1),x=h.getX(d),g=Ko(this,e,ta,c,y,x,m-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let y=d,x=m-1;y<x;y+=l){let g=Ko(this,e,ta,c,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Ko(this,e,ta,c,m-1,d,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ko(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(pc.fromBufferAttribute(o,s),mc.fromBufferAttribute(o,r),t.distanceSqToSegment(pc,mc,_h,Rd)>n)return;_h.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_h);if(!(l<e.near||l>e.far))return{distance:l,point:Rd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Cd=new F,Pd=new F,ba=class extends vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cd.fromBufferAttribute(t,s),Pd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cd.distanceTo(Pd);e.setAttribute("lineDistance",new Je(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},va=class extends vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ji=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dd=new Pe,Dh=new Wn,Yo=new Rn,Jo=new F,Pi=class extends dt{constructor(e=new pt,t=new Ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;Dd.copy(s).invert(),Dh.copy(e.ray).applyMatrix4(Dd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,y=d;m<y;m++){let x=l.getX(m);Jo.fromBufferAttribute(u,x),Id(Jo,x,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,y=d;m<y;m++)Jo.fromBufferAttribute(u,m),Id(Jo,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Id(i,e,t,n,s,r,a){let o=Dh.distanceSqToPoint(i);if(o<t){let c=new F;Dh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var _a=class extends Jt{constructor(e=[],t=Ps,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Et=class extends Jt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends Jt{constructor(e,t,n=ei,s,r,a,o=Vt,c=Vt,l,h=Ri,u=1){if(h!==Ri&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ya=class extends Di{constructor(e,t=ei,n=Ps,s,r,a=Vt,o=Vt,c,l=Ri){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ma=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pn=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function m(y,x,g,_,S,b,v,M,p,w,T){let E=b/p,I=v/w,R=b/2,N=v/2,A=M/2,U=p+1,B=w+1,P=0,G=0,z=new F;for(let D=0;D<B;D++){let k=D*I-N;for(let X=0;X<U;X++){let W=X*E-R;z[y]=W*_,z[x]=k*S,z[g]=A,l.push(z.x,z.y,z.z),z[y]=0,z[x]=0,z[g]=M>0?1:-1,h.push(z.x,z.y,z.z),u.push(X/p),u.push(1-D/w),P+=1}}for(let D=0;D<w;D++)for(let k=0;k<p;k++){let X=f+k+U*D,W=f+k+U*(D+1),H=f+(k+1)+U*(D+1),j=f+(k+1)+U*D;c.push(X,W,j),c.push(W,H,j),G+=6}o.addGroup(d,G,T),d+=G,f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rn=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,y=[],x=n/2,g=0;_(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function _(){let b=new F,v=new F,M=0,p=(t-e)/n;for(let w=0;w<=r;w++){let T=[],E=w/r,I=E*(t-e)+e;for(let R=0;R<=s;R++){let N=R/s,A=N*c+o,U=Math.sin(A),B=Math.cos(A);v.x=I*U,v.y=-E*n+x,v.z=I*B,u.push(v.x,v.y,v.z),b.set(U,p,B).normalize(),f.push(b.x,b.y,b.z),d.push(N,1-E),T.push(m++)}y.push(T)}for(let w=0;w<s;w++)for(let T=0;T<r;T++){let E=y[T][w],I=y[T+1][w],R=y[T+1][w+1],N=y[T][w+1];(e>0||T!==0)&&(h.push(E,I,N),M+=3),(t>0||T!==r-1)&&(h.push(I,R,N),M+=3)}l.addGroup(g,M,0),g+=M}function S(b){let v=m,M=new de,p=new F,w=0,T=b===!0?e:t,E=b===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,x*E,0),f.push(0,E,0),d.push(.5,.5),m++;let I=m;for(let R=0;R<=s;R++){let A=R/s*c+o,U=Math.cos(A),B=Math.sin(A);p.x=T*B,p.y=x*E,p.z=T*U,u.push(p.x,p.y,p.z),f.push(0,E,0),M.x=U*.5+.5,M.y=B*.5*E+.5,d.push(M.x,M.y),m++}for(let R=0;R<s;R++){let N=v+R,A=I+R;b===!0?h.push(A,A+1,N):h.push(A+1,A,N),w+=3}l.addGroup(g,w,b===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sa=class i extends pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new F,b=new F,v=new F;for(let M=0;M<t.length;M+=3)d(t[M+0],S),d(t[M+1],b),d(t[M+2],v),c(S,b,v,_)}function c(_,S,b,v){let M=v+1,p=[];for(let w=0;w<=M;w++){p[w]=[];let T=_.clone().lerp(b,w/M),E=S.clone().lerp(b,w/M),I=M-w;for(let R=0;R<=I;R++)R===0&&w===M?p[w][R]=T:p[w][R]=T.clone().lerp(E,R/I)}for(let w=0;w<M;w++)for(let T=0;T<2*(M-w)-1;T++){let E=Math.floor(T/2);T%2===0?(f(p[w][E+1]),f(p[w+1][E]),f(p[w][E])):(f(p[w][E+1]),f(p[w+1][E+1]),f(p[w+1][E]))}}function l(_){let S=new F;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(_),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){let _=new F;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let b=x(_)/2/Math.PI+.5,v=g(_)/Math.PI+.5;a.push(b,1-v)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let S=a[_+0],b=a[_+2],v=a[_+4],M=Math.max(S,b,v),p=Math.min(S,b,v);M>.9&&p<.1&&(S<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),v<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,S){let b=_*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function m(){let _=new F,S=new F,b=new F,v=new F,M=new de,p=new de,w=new de;for(let T=0,E=0;T<r.length;T+=9,E+=6){_.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),b.set(r[T+6],r[T+7],r[T+8]),M.set(a[E+0],a[E+1]),p.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),v.copy(_).add(S).add(b).divideScalar(3);let I=x(v);y(M,E+0,_,I),y(p,E+2,S,I),y(w,E+4,b,I)}}function y(_,S,b,v){v<0&&_.x===1&&(a[S]=_.x-1),b.x===0&&b.z===0&&(a[S]=v/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},_s=class i extends Sa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new de:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,c=new Pe;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(st(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends Un{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gc=class extends _r{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gu(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ld=new F,Nd=new F,yh=new gu,Mh=new gu,Sh=new gu,Zi=class extends Un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Nd.subVectors(s[0],s[1]).add(s[0]),l=Nd);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),x<1e-4&&(x=y),yh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,y,x),Mh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,y,x),Sh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,y,x)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Mh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Sh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(yh.calc(c),Mh.calc(c),Sh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Ng(i,e){let t=1-i;return t*t*e}function Fg(i,e){return 2*(1-i)*i*e}function Ug(i,e){return i*i*e}function aa(i,e,t,n){return Ng(i,e)+Fg(i,t)+Ug(i,n)}function Og(i,e){let t=1-i;return t*t*t*e}function kg(i,e){let t=1-i;return 3*t*t*i*e}function Bg(i,e){return 3*(1-i)*i*i*e}function zg(i,e){return i*i*i*e}function oa(i,e,t,n,s){return Og(i,e)+kg(i,t)+Bg(i,n)+zg(i,s)}var wa=class extends Un{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,s.x,r.x,a.x,o.x),oa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends Un{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,s.x,r.x,a.x,o.x),oa(e,s.y,r.y,a.y,o.y),oa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends Un{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends Un{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends Un{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(e,s.x,r.x,a.x),aa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends Un{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(e,s.x,r.x,a.x),aa(e,s.y,r.y,a.y),aa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Fd(o,c.x,l.x,h.x,u.x),Fd(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Ud=Object.freeze({__proto__:null,ArcCurve:gc,CatmullRomCurve3:Zi,CubicBezierCurve:wa,CubicBezierCurve3:xc,EllipseCurve:_r,LineCurve:Ea,LineCurve3:bc,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:vc,SplineCurve:Aa}),_c=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ud[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ud[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ra=class extends _c{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ea(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ta(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new wa(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new _r(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yr=class extends Ra{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ra().fromJSON(s))}return this}};function Hg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Up(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Xg(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<o&&(o=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Ca(r,a,t,o,c,l,0),a}function Up(i,e,t,n,s){let r;if(s===i1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Od(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Od(a/n|0,i[a],i[a+1],r);return r&&Mr(r,r.next)&&(Da(r),r=r.next),r}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mr(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ca(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Zg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Vg(i,n,s,r):Gg(i)){e.push(c.i,i.i,l.i),Da(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Wg(ys(i),e),Ca(i,e,t,n,s,r,2)):a===2&&qg(i,e,t,n,s,r):Ca(ys(i),e,t,n,s,r,1);break}}}function Gg(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&na(s,o,r,c,a,l,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ot(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),m=Math.min(h,u,f),y=Math.max(o,c,l),x=Math.max(h,u,f),g=Ih(d,m,e,t,n),_=Ih(y,x,e,t,n),S=i.prevZ,b=i.nextZ;for(;S&&S.z>=g&&b&&b.z<=_;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&na(o,h,c,u,l,f,S.x,S.y)&&Ot(S.prev,S,S.next)>=0||(S=S.prevZ,b.x>=d&&b.x<=y&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&na(o,h,c,u,l,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&na(o,h,c,u,l,f,S.x,S.y)&&Ot(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=y&&b.y>=m&&b.y<=x&&b!==s&&b!==a&&na(o,h,c,u,l,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Wg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Mr(n,s)&&kp(n,t,t.next,s)&&Pa(n,s)&&Pa(s,n)&&(e.push(n.i,t.i,s.i),Da(t),Da(t.next),t=i=s),t=t.next}while(t!==i);return ys(t)}function qg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&e1(a,o)){let c=Bp(a,o);a=ys(a,a.next),c=ys(c,c.next),Ca(a,e,t,n,s,r,0),Ca(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Up(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Qg(l))}s.sort(jg);for(let r=0;r<s.length;r++)t=Kg(s[r],t);return t}function jg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Kg(i,e){let t=Yg(i,e);if(!t)return e;let n=Bp(t,i);return ys(n,n.next),ys(t,t.next)}function Yg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Mr(i,t))return t;do{if(Mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Op(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Pa(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Jg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Jg(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function Zg(i,e,t,n){let s=i;do s.z===0&&(s.z=Ih(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$g(s)}function $g(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ih(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Op(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function na(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Op(i,e,t,n,s,r,a,o)}function e1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!t1(i,e)&&(Pa(i,e)&&Pa(e,i)&&n1(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||Mr(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mr(i,e){return i.x===e.x&&i.y===e.y}function kp(i,e,t,n){let s=$o(Ot(i,e,t)),r=$o(Ot(i,e,n)),a=$o(Ot(t,n,i)),o=$o(Ot(t,n,e));return!!(s!==r&&a!==o||s===0&&Zo(i,t,e)||r===0&&Zo(i,n,e)||a===0&&Zo(t,i,n)||o===0&&Zo(t,e,n))}function Zo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $o(i){return i>0?1:i<0?-1:0}function t1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&kp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pa(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function n1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bp(i,e){let t=Lh(i.i,i.x,i.y),n=Lh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Od(i,e,t,n){let s=Lh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nh=class{static triangulate(e,t,n=2){return Hg(e,t,n)}},cr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kd(e),Bd(n,e);let a=e.length;t.forEach(kd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Bd(n,t[c]);let o=Nh.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function kd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var li=class i extends Sa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Wt=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],m=[],y=[],x=[];for(let g=0;g<h;g++){let _=g*f-a;for(let S=0;S<l;S++){let b=S*u-r;m.push(b,-_,0),y.push(0,0,1),x.push(S/o),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let S=_+l*g,b=_+l*(g+1),v=_+1+l*(g+1),M=_+1+l*g;d.push(S,b,M),d.push(b,v,M)}this.setIndex(d),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ia=class i extends pt{constructor(e=new yr([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(r,3)),this.setAttribute("uv",new Je(a,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;cr.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,g=m.length;x<g;x++){let _=m[x];cr.isClockWise(_)===!0&&(m[x]=_.reverse())}let y=cr.triangulateShape(d,m);for(let x=0,g=m.length;x<g;x++){let _=m[x];d=d.concat(_)}for(let x=0,g=d.length;x<g;x++){let _=d[x];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let x=0,g=y.length;x<g;x++){let _=y[x],S=_[0]+u,b=_[1]+u,v=_[2]+u;n.push(S,b,v),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return s1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function s1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var hi=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,f=new F,d=[],m=[],y=[],x=[];for(let g=0;g<=n;g++){let _=[],S=g/n,b=a+S*o,v=e*Math.cos(b),M=Math.sqrt(e*e-v*v),p=0;g===0&&a===0?p=.5/t:g===n&&c===Math.PI&&(p=-.5/t);for(let w=0;w<=t;w++){let T=w/t,E=s+T*r;u.x=-M*Math.cos(E),u.y=v,u.z=M*Math.sin(E),m.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),x.push(T+p,1-S),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let S=h[g][_+1],b=h[g][_],v=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&d.push(S,b,M),(g!==n-1||c<Math.PI)&&d.push(b,v,M)}this.setIndex(d),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $i=class i extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new F,d=new F,m=new F;for(let y=0;y<=n;y++){let x=a+y/n*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(e+t*Math.cos(x))*Math.cos(_),d.y=(e+t*Math.cos(x))*Math.sin(_),d.z=t*Math.sin(x),l.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let g=(s+1)*y+x-1,_=(s+1)*(y-1)+x-1,S=(s+1)*(y-1)+x,b=(s+1)*y+x;c.push(g,_,b),c.push(_,S,b)}this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zd(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function r1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var _l={clone:Ls,merge:bn},a1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a1,this.fragmentShader=o1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=r1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yc=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var La=class extends mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mc=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ki(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function c1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Hd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function l1(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wc=class extends ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ch:r=e,o=2*t-n;break;case Ph:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ch:a=e,c=2*n-t;break;case Ph:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),y=m*m,x=y*m,g=-f*x+2*f*y-f*m,_=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*m+1,S=(-1-d)*x+(1.5+d)*y+.5*m,b=d*x-d*y;for(let v=0;v!==o;++v)r[v]=g*a[h+v]+_*a[l+v]+S*a[c+v]+b*a[u+v];return r}},Ec=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Tc=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ac=class extends ui{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),y=1-m;for(let x=0;x!==o;++x)r[x]=a[l+x]*y+a[c+x]*m;return r}let f=o*2,d=e-1;for(let m=0;m!==o;++m){let y=a[l+m],x=a[c+m],g=d*f+m*2,_=u[g],S=u[g+1],b=e*f+m*2,v=h[b],M=h[b+1],p=u1(n,t,_,v,s);r[m]=zp(p,y,S,M,x)}return r}};function zp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function h1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function u1(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=zp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=h1(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ki(t,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ki(e.times,Array),values:Ki(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ia(e.settings)&&(n.settings={inTangents:Ki(e.settings.inTangents,Array),outTangents:Ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ac(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case gs:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break;case Ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return gs;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ia(this.settings)&&(Gd(this.settings.inTangents,e),Gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ia(this.settings)&&(Vd(this.settings.inTangents,e),Vd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ye("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ye("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Zm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[f+m]||y!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=gs;var Ii=class extends Dn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ms;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="color";var Li=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Li.prototype.ValueTypeName="number";var Rc=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Nt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ni=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ms;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Qi.prototype.ValueTypeName="vector";var Fa=class{constructor(e="",t=-1,n=[],s=yp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(d1(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=c1(c);c=Hd(c,1,h),l=Hd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Li(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function f1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Li;case"vector":case"vector2":case"vector3":case"vector4":return Qi;case"color":return Na;case"quaternion":return Ni;case"bool":case"boolean":return Ii;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function d1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=f1(i.type);if(i.times===void 0){let n=[],s=[];l1(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ia(i.settings)&&(t.settings={inTangents:Ki(i.settings.inTangents,Float32Array),outTangents:Ki(i.settings.outTangents,Float32Array)}),t}var oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Wd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Wd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hp=new Cc,fi=class{constructor(e){this.manager=e!==void 0?e:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},Fh=class extends Error{constructor(e,t){super(e),this.response=t}},Sr=class extends fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:n,onError:s});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ei[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,y=0,x=new ReadableStream({start(g){_();function _(){u.read().then(({done:S,value:b})=>{if(S)g.close();else{y+=b.byteLength;let v=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:d});for(let M=0,p=h.length;M<p;M++){let w=h[M];w.onProgress&&w.onProgress(v)}g.enqueue(b),_()}},S=>{g.error(S)})}}});return new Response(x)}else throw new Fh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{oi.add(`file:${e}`,l);let h=Ei[e];delete Ei[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ei[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ei[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sr=new WeakMap,Pc=class extends fi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=sr.get(a);u===void 0&&(u=[],sr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=fr("img");function c(){h(),t&&t(this);let u=sr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}sr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),oi.remove(`image:${e}`);let f=sr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),oi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ua=class extends fi{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,a=new Pc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ms=class extends dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Oa=class extends Ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wh=new Pe,qd=new F,Xd=new F,wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ci,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(qd),Xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ur||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qo=new F,ec=new Nt,ai=new F,ka=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qo,ec,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,ec,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Qo,ec,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,ec,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new F,jd=new de,Kd=new de,Yt=class extends ka{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Kd),t.subVectors(Kd,jd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uh=class extends wr{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ba=class extends Ms{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Uh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Oh=class extends wr{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends Ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ws=class extends ka{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kh=class extends wr{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new kh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ui=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Eh=new WeakMap,za=class extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Eh.has(a)===!0?(s&&s(Eh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Eh.set(c,l),oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});oi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rr=-90,ar=1,Er=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(rr,ar,e,t);s.layers=this.layers,this.add(s);let r=new Yt(rr,ar,e,t);r.layers=this.layers,this.add(r);let a=new Yt(rr,ar,e,t);a.layers=this.layers,this.add(a);let o=new Yt(rr,ar,e,t);o.layers=this.layers,this.add(o);let c=new Yt(rr,ar,e,t);c.layers=this.layers,this.add(c);let l=new Yt(rr,ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Dc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bu="\\[\\]\\.:\\/",p1=new RegExp("["+bu+"]","g"),vu="[^"+bu+"]",m1="[^"+bu.replace("\\.","")+"]",g1=/((?:WC+[\/:])*)/.source.replace("WC",vu),x1=/(WCOD+)?/.source.replace("WCOD",m1),b1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),v1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),_1=new RegExp("^"+g1+x1+b1+v1+"$"),y1=["material","materials","bones","map"],Bh=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p1,"")}static parseTrackName(e){let t=_1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Bh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D3=new Float32Array(1);var Yd=new Pe,Ha=class{constructor(e,t,n=0,s=1/0){this.ray=new Wn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(e,t=!0,n=[]){return zh(e,this,n,t),n.sort(Jd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zh(e[s],this,n,t);return n.sort(Jd),n}};function Jd(i,e){return i.distance-e.distance}function zh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)zh(r[a],e,t,!0)}}var Tr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Eu=class Eu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Eu.prototype.isMatrix2=!0;var Hh=Eu;var Ga=class extends $n{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function _u(i,e,t,n){let s=M1(n);switch(t){case iu:return i*e;case Ir:return i*e/s.components*s.byteLength;case zc:return i*e/s.components*s.byteLength;case is:return i*e*2/s.components*s.byteLength;case Hc:return i*e*2/s.components*s.byteLength;case su:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case Gc:return i*e*4/s.components*s.byteLength;case Wa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:case Xc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case qc:return Math.max(i,8)*Math.max(e,8)/2;case jc:case Kc:case Jc:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yc:case Ka:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ya:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function M1(i){switch(i){case In:case Qh:return{byteLength:1,components:1};case Dr:case eu:case kn:return{byteLength:2,components:1};case kc:case Bc:return{byteLength:2,components:4};case ei:case Oc:case On:return{byteLength:4,components:1};case tu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function l0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function w1(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],y=u[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let y=u[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var E1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,A1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,I1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,N1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,k1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,B1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,K1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Y1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ux=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,gx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Mx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ib=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ab=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ob=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,lb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ub=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,db=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ab=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Db=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ib=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Lb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ub=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ob=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Bb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Vb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$b=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Qb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:E1,alphahash_pars_fragment:T1,alphamap_fragment:A1,alphamap_pars_fragment:R1,alphatest_fragment:C1,alphatest_pars_fragment:P1,aomap_fragment:D1,aomap_pars_fragment:I1,batching_pars_vertex:L1,batching_vertex:N1,begin_vertex:F1,beginnormal_vertex:U1,bsdfs:O1,iridescence_fragment:k1,bumpmap_pars_fragment:B1,clipping_planes_fragment:z1,clipping_planes_pars_fragment:H1,clipping_planes_pars_vertex:G1,clipping_planes_vertex:V1,color_fragment:W1,color_pars_fragment:q1,color_pars_vertex:X1,color_vertex:j1,common:K1,defaultnormal_vertex:Y1,displacementmap_pars_vertex:J1,displacementmap_vertex:Z1,emissivemap_fragment:$1,emissivemap_pars_fragment:Q1,colorspace_fragment:ex,colorspace_pars_fragment:tx,envmap_fragment:nx,envmap_common_pars_fragment:ix,envmap_pars_fragment:sx,envmap_pars_vertex:rx,envmap_physical_pars_fragment:gx,envmap_vertex:ax,fog_vertex:ox,fog_pars_vertex:cx,fog_fragment:lx,fog_pars_fragment:hx,gradientmap_pars_fragment:ux,lightmap_pars_fragment:fx,lights_lambert_fragment:dx,lights_lambert_pars_fragment:px,lights_pars_begin:mx,lights_toon_fragment:xx,lights_toon_pars_fragment:bx,lights_phong_fragment:vx,lights_phong_pars_fragment:_x,lights_physical_fragment:yx,lights_physical_pars_fragment:Mx,lights_fragment_begin:Sx,lights_fragment_maps:wx,lights_fragment_end:Ex,lightprobes_pars_fragment:Tx,logdepthbuf_fragment:Ax,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:Px,map_fragment:Dx,map_pars_fragment:Ix,map_particle_fragment:Lx,map_particle_pars_fragment:Nx,metalnessmap_fragment:Fx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Ox,morphcolor_vertex:kx,morphnormal_vertex:Bx,morphtarget_pars_vertex:zx,morphtarget_vertex:Hx,normal_fragment_begin:Gx,normal_fragment_maps:Vx,normal_pars_fragment:Wx,normal_pars_vertex:qx,normal_vertex:Xx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Kx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:Jx,iridescence_pars_fragment:Zx,opaque_fragment:$x,packing:Qx,premultiplied_alpha_fragment:eb,project_vertex:tb,dithering_fragment:nb,dithering_pars_fragment:ib,roughnessmap_fragment:sb,roughnessmap_pars_fragment:rb,shadowmap_pars_fragment:ab,shadowmap_pars_vertex:ob,shadowmap_vertex:cb,shadowmask_pars_fragment:lb,skinbase_vertex:hb,skinning_pars_vertex:ub,skinning_vertex:fb,skinnormal_vertex:db,specularmap_fragment:pb,specularmap_pars_fragment:mb,tonemapping_fragment:gb,tonemapping_pars_fragment:xb,transmission_fragment:bb,transmission_pars_fragment:vb,uv_pars_fragment:_b,uv_pars_vertex:yb,uv_vertex:Mb,worldpos_vertex:Sb,background_vert:wb,background_frag:Eb,backgroundCube_vert:Tb,backgroundCube_frag:Ab,cube_vert:Rb,cube_frag:Cb,depth_vert:Pb,depth_frag:Db,distance_vert:Ib,distance_frag:Lb,equirect_vert:Nb,equirect_frag:Fb,linedashed_vert:Ub,linedashed_frag:Ob,meshbasic_vert:kb,meshbasic_frag:Bb,meshlambert_vert:zb,meshlambert_frag:Hb,meshmatcap_vert:Gb,meshmatcap_frag:Vb,meshnormal_vert:Wb,meshnormal_frag:qb,meshphong_vert:Xb,meshphong_frag:jb,meshphysical_vert:Kb,meshphysical_frag:Yb,meshtoon_vert:Jb,meshtoon_frag:Zb,points_vert:$b,points_frag:Qb,shadow_vert:e2,shadow_frag:t2,sprite_vert:n2,sprite_frag:i2},we={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},gi={basic:{uniforms:bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:bn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:bn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:bn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ve(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:bn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:bn([we.points,we.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:bn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:bn([we.common,we.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:bn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:bn([we.sprite,we.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:bn([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:bn([we.lights,we.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};gi.physical={uniforms:bn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var yl={r:0,b:0,g:0},s2=new Pe,h0=new Ze;h0.set(-1,0,0,0,1,0,0,0,1);function r2(i,e,t,n,s,r){let a=new ve(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let b=_.backgroundBlurriness>0;S=e.get(S,b)}return S}function m(_){let S=!1,b=d(_);b===null?x(a,o):b&&b.isColor&&(x(b,1),S=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,S){let b=d(S);b&&b.isCubeTexture?(l===void 0&&(l=new Ct(new Pn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Ls(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,M,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(s2.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(h0),l.material.toneMapped=ot.getTransfer(b.colorSpace)!==_t,(h!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ct(new Wt(2,2),new gn({name:"BackgroundMaterial",uniforms:Ls(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ot.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function x(_,S){_.getRGB(yl,xu(i)),t.buffers.color.setClear(yl.r,yl.g,yl.b,S,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,x(a,o)},render:m,addToRenderList:y,dispose:g}}function a2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,R,N,A,U){let B=!1,P=u(I,A,N,R);r!==P&&(r=P,l(r.object)),B=d(I,A,N,U),B&&m(I,A,N,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(I,R,N,A),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,R,N,A){let U=A.wireframe===!0,B=n[R.id];B===void 0&&(B={},n[R.id]=B);let P=I.isInstancedMesh===!0?I.id:0,G=B[P];G===void 0&&(G={},B[P]=G);let z=G[N.id];z===void 0&&(z={},G[N.id]=z);let D=z[U];return D===void 0&&(D=f(c()),z[U]=D),D}function f(I){let R=[],N=[],A=[];for(let U=0;U<t;U++)R[U]=0,N[U]=0,A[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:A,object:I,attributes:{},index:null}}function d(I,R,N,A){let U=r.attributes,B=R.attributes,P=0,G=N.getAttributes();for(let z in G)if(G[z].location>=0){let k=U[z],X=B[z];if(X===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),k===void 0||k.attribute!==X||X&&k.data!==X.data)return!0;P++}return r.attributesNum!==P||r.index!==A}function m(I,R,N,A){let U={},B=R.attributes,P=0,G=N.getAttributes();for(let z in G)if(G[z].location>=0){let k=B[z];k===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(k=I.instanceColor));let X={};X.attribute=k,k&&k.data&&(X.data=k.data),U[z]=X,P++}r.attributes=U,r.attributesNum=P,r.index=A}function y(){let I=r.newAttributes;for(let R=0,N=I.length;R<N;R++)I[R]=0}function x(I){g(I,0)}function g(I,R){let N=r.newAttributes,A=r.enabledAttributes,U=r.attributeDivisors;N[I]=1,A[I]===0&&(i.enableVertexAttribArray(I),A[I]=1),U[I]!==R&&(i.vertexAttribDivisor(I,R),U[I]=R)}function _(){let I=r.newAttributes,R=r.enabledAttributes;for(let N=0,A=R.length;N<A;N++)R[N]!==I[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function S(I,R,N,A,U,B,P){P===!0?i.vertexAttribIPointer(I,R,N,U,B):i.vertexAttribPointer(I,R,N,A,U,B)}function b(I,R,N,A){y();let U=A.attributes,B=N.getAttributes(),P=R.defaultAttributeValues;for(let G in B){let z=B[G];if(z.location>=0){let D=U[G];if(D===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(D=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(D=I.instanceColor)),D!==void 0){let k=D.normalized,X=D.itemSize,W=e.get(D);if(W===void 0)continue;let H=W.buffer,j=W.type,Z=W.bytesPerElement,ce=j===i.INT||j===i.UNSIGNED_INT||D.gpuType===Oc;if(D.isInterleavedBufferAttribute){let re=D.data,he=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Oe=D.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Ae=0;Ae<z.locationSize;Ae++)g(z.location+Ae,re.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ae=0;Ae<z.locationSize;Ae++)x(z.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Ae=0;Ae<z.locationSize;Ae++)S(z.location+Ae,X/z.locationSize,j,k,he*Z,(Oe+X/z.locationSize*Ae)*Z,ce)}else{if(D.isInstancedBufferAttribute){for(let re=0;re<z.locationSize;re++)g(z.location+re,D.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let re=0;re<z.locationSize;re++)x(z.location+re);i.bindBuffer(i.ARRAY_BUFFER,H);for(let re=0;re<z.locationSize;re++)S(z.location+re,X/z.locationSize,j,k,X*Z,X/z.locationSize*re*Z,ce)}}else if(P!==void 0){let k=P[G];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(z.location,k);break;case 3:i.vertexAttrib3fv(z.location,k);break;case 4:i.vertexAttrib4fv(z.location,k);break;default:i.vertexAttrib1fv(z.location,k)}}}}_()}function v(){T();for(let I in n){let R=n[I];for(let N in R){let A=R[N];for(let U in A){let B=A[U];for(let P in B)h(B[P].object),delete B[P];delete A[U]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let R=n[I.id];for(let N in R){let A=R[N];for(let U in A){let B=A[U];for(let P in B)h(B[P].object),delete B[P];delete A[U]}}delete n[I.id]}function p(I){for(let R in n){let N=n[R];for(let A in N){let U=N[A];if(U[I.id]===void 0)continue;let B=U[I.id];for(let P in B)h(B[P].object),delete B[P];delete U[I.id]}}}function w(I){for(let R in n){let N=n[R],A=I.isInstancedMesh===!0?I.id:0,U=N[A];if(U!==void 0){for(let B in U){let P=U[B];for(let G in P)h(P[G].object),delete P[G];delete U[B]}delete N[A],Object.keys(N).length===0&&delete n[R]}}}function T(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:E,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:x,disableUnusedAttributes:_}}function o2(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function c2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==qn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==In&&p!==On&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Be("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:b,maxSamples:v,samples:M}}function l2(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Mn,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let _=r?0:n,S=_*4,b=g.clippingState||null;c.value=b,b=h(m,f,S,d);for(let v=0;v!==S;++v)b[v]=t[v];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=c.value,m!==!0||x===null){let g=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,b=d;S!==y;++S,b+=4)a.copy(u[S]).applyMatrix4(_,o),a.normal.toArray(x,b),x[b+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var eo=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Pn(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:As});r.uniforms.tEquirect.value=t;let a=new Ct(s,r),o=t.minFilter;return t.minFilter===xn&&(t.minFilter=Dt),new Er(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Gp=256,h2=3,u2=20,u0=256,f0=16,f2=3,d2=new F,p2=new ve,Sl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new Ct(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=d2}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(p2));let x=new Er(n,s,h);return x.position.copy(o),x.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gp,du(e))}_fromTexture(e,t){e.mapping===Ps||e.mapping===Cr?this._setSize(e.image.length===0?Gp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vp(e,!1,!1),n=Math.log2(e)-h2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ps||e.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=m2(),this._integrationMaterial=g2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/f0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-f2)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(u0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=x2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Vp(i,e,t){return new eo(i,{minFilter:xn,generateMipmaps:e,type:kn,colorSpace:Sn,depthBuffer:t})}function to(i,e,t){return new gn({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:ln,blending:As,depthTest:!1,depthWrite:!1})}function m2(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${u0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function g2(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:f0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function x2(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Wp(){return to("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qp(){return to("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function b2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Nc||d===Fc)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new eo(m.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Nc||d===Fc,y=d===Ps||d===Cr;if(m||y){let x=t.get(f),g=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Sl(i)),x=m?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let _=f.image;return m&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new Sl(i)),x=m?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function o(f,d){return d===Nc?f.mapping=Ps:d===Fc&&(f.mapping=Cr),f}function c(f){let d=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function v2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ps("WebGLRenderer: "+n+" extension not supported."),s}}}function _2(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let x in y)e.update(y[x],i.ARRAY_BUFFER)}function u(m){let y=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let _=y!==null?y.array.length:x.array.length/3-1,S=x.count>=65535?pa:da,b=new S(Math.ceil(_/3)*6,1),v=b.array;if(y!==null){let p=y.array;g=y.version;for(let w=0,T=0;w<_;w+=3){let E=p[w+0],I=p[w+1],R=p[w+2];v[T++]=E,v[T++]=I,v[T++]=I,v[T++]=R,v[T++]=R,v[T++]=E}}else{g=x.version;for(let p=0,w=0;p<_;p+=3){let T=p+0,E=p+1,I=p+2;v[w++]=T,v[w++]=E,v[w++]=E,v[w++]=I,v[w++]=I,v[w++]=T}}b.version=g;let M=r.get(m);M&&e.remove(M),r.set(m,b)}function f(m){let y=r.get(m);if(y){let x=m.index;x!==null&&y.version<x.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function y2(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let x=0;x<d;x++)y+=f[x];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function M2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function S2(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let T=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let b=o.attributes.position.count*S,v=1;b>e.maxTextureSize&&(v=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*v*4*u),p=new ha(M,b,v,u);p.type=On,p.needsUpdate=!0;let w=S*4;for(let E=0;E<u;E++){let I=x[E],R=g[E],N=_[E],A=b*v*4*E;for(let U=0;U<I.count;U++){let B=U*w;d===!0&&(s.fromBufferAttribute(I,U),M[A+B+0]=s.x,M[A+B+1]=s.y,M[A+B+2]=s.z,M[A+B+3]=0),m===!0&&(s.fromBufferAttribute(R,U),M[A+B+4]=s.x,M[A+B+5]=s.y,M[A+B+6]=s.z,M[A+B+7]=0),y===!0&&(s.fromBufferAttribute(N,U),M[A+B+8]=s.x,M[A+B+9]=s.y,M[A+B+10]=s.z,M[A+B+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:p,size:new de(b,v)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function w2(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var E2={[jh]:"LINEAR_TONE_MAPPING",[Kh]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Va]:"ACES_FILMIC_TONE_MAPPING",[Zh]:"AGX_TONE_MAPPING",[Cs]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function T2(i,e,t,n,s,r){let a=new wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new pt;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let u=new yc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ct(h,u),d=new ws(-1,1,1,-1,0,1),m=null,y=null,x=!1,g,_=null,S=[],b=!1;this.setSize=function(v,M){a.setSize(v,M),o!==null&&o.setSize(v,M),c!==null&&c.setSize(v,M);for(let p=0;p<S.length;p++){let w=S[p];w.setSize&&w.setSize(v,M)}},this.setEffects=function(v){S=v,b=S.length>0&&S[0].isRenderPass===!0;let M=a.width,p=a.height;S.length>0&&o===null&&(o=new wn(M,p,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new wn(M,p,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(T=>T.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Di(M,p),r===!0&&(l.format=Oi,l.type=Is)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let T=0;T<S.length;T++){let E=S[T];E.setSize&&E.setSize(M,p),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(v,M){if(x||v.toneMapping===pi&&S.length===0)return!1;if(_=M,M!==null){let p=M.width,w=M.height;(a.width!==p||a.height!==w)&&this.setSize(p,w)}return b===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=pi,!0},this.hasRenderPass=function(){return b},this.end=function(v,M){v.toneMapping=g,x=!0;let p=a,w=o;for(let T=0;T<S.length;T++){let E=S[T];E.enabled!==!1&&(E.render(v,w,p,M),E.needsSwap!==!1&&(p=w,w=w===o?c:o))}if(m!==v.outputColorSpace||y!==v.toneMapping){m=v.outputColorSpace,y=v.toneMapping,u.defines={},ot.getTransfer(m)===_t&&(u.defines.SRGB_TRANSFER="");let T=E2[y];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=p.texture,v.setRenderTarget(_),v.render(f,d),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var d0=new Jt,p0=new Di(1,1),m0=new ya(1),g0=new ha,x0=new fc,b0=new _a,Xp=[],jp=[],Kp=new Float32Array(16),Yp=new Float32Array(9),Jp=new Float32Array(4);function Fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xp[s];if(r===void 0&&(r=new Float32Array(s),Xp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function El(i,e){let t=jp[e];t===void 0&&(t=new Int32Array(e),jp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function A2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function R2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function C2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function P2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function D2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Jp.set(n),i.uniformMatrix2fv(this.addr,!1,Jp),$t(t,n)}}function I2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Yp.set(n),i.uniformMatrix3fv(this.addr,!1,Yp),$t(t,n)}}function L2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,n))return;Kp.set(n),i.uniformMatrix4fv(this.addr,!1,Kp),$t(t,n)}}function N2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function F2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function U2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function O2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function k2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function B2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function H2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Tl(i){return i.version===0&&(i.compareFunction=cu,i.needsUpdate=!0),i}function G2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tl(p0):r=d0,t.setTexture2D(e||r,s)}function V2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||x0,s)}function W2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tl(m0):r=b0,t.setTextureCube(e||r,s)}function q2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||g0,s)}function X2(i){switch(i){case 5126:return A2;case 35664:return R2;case 35665:return C2;case 35666:return P2;case 35674:return D2;case 35675:return I2;case 35676:return L2;case 5124:case 35670:return N2;case 35667:case 35671:return F2;case 35668:case 35672:return U2;case 35669:case 35673:return O2;case 5125:return k2;case 36294:return B2;case 36295:return z2;case 36296:return H2;case 35678:case 36198:case 36298:case 36306:case 35682:return G2;case 35679:case 36299:case 36307:return V2;case 35680:case 36300:case 36308:case 36293:return W2;case 36289:case 36303:case 36311:case 36292:return q2}}function j2(i,e){i.uniform1fv(this.addr,e)}function K2(i,e){let t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function Y2(i,e){let t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function J2(i,e){let t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function Z2(i,e){let t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $2(i,e){let t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Q2(i,e){let t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ev(i,e){i.uniform1iv(this.addr,e)}function tv(i,e){i.uniform2iv(this.addr,e)}function nv(i,e){i.uniform3iv(this.addr,e)}function iv(i,e){i.uniform4iv(this.addr,e)}function sv(i,e){i.uniform1uiv(this.addr,e)}function rv(i,e){i.uniform2uiv(this.addr,e)}function av(i,e){i.uniform3uiv(this.addr,e)}function ov(i,e){i.uniform4uiv(this.addr,e)}function cv(i,e,t){let n=this.cache,s=e.length,r=El(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tl(p0):a=d0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function lv(i,e,t){let n=this.cache,s=e.length,r=El(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||x0,r[a])}function hv(i,e,t){let n=this.cache,s=e.length,r=El(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Tl(m0):a=b0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function uv(i,e,t){let n=this.cache,s=e.length,r=El(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||g0,r[a])}function fv(i){switch(i){case 5126:return j2;case 35664:return K2;case 35665:return Y2;case 35666:return J2;case 35674:return Z2;case 35675:return $2;case 35676:return Q2;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return av;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}var Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X2(t.type)}},Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fv(t.type)}},Pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Tu=/(\w+)(\])?(\[|\.)?/g;function Zp(i,e){i.seq.push(e),i.map[e.id]=e}function dv(i,e,t){let n=i.name,s=n.length;for(Tu.lastIndex=0;;){let r=Tu.exec(n),a=Tu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Zp(t,l===void 0?new Ru(o,i,e):new Cu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Pu(o),Zp(t,u)),t=u}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);dv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $p(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var pv=37297,mv=0;function gv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Qp=new Ze;function xv(i){ot._getMatrix(Qp,ot.workingColorSpace,i);let e=`mat3( ${Qp.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case ca:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function e0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gv(i.getShaderSource(e),o)}else return r}function bv(i,e){let t=xv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vv={[jh]:"Linear",[Kh]:"Reinhard",[Yh]:"Cineon",[Va]:"ACESFilmic",[Zh]:"AgX",[Cs]:"Neutral",[Jh]:"Custom"};function _v(i,e){let t=vv[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new F;function yv(){ot.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function Sv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qa(i){return i!==""}function t0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function n0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(i){return i.replace(Ev,Tv)}function Tv(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Du(t)}var Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i0(i){return i.replace(Av,Rv)}function Rv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function s0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Cv={[Ts]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function Pv(i){return Cv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dv={[Cr]:"ENVMAP_MODE_REFRACTION"};function Iv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lv={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[bp]:"ENVMAP_BLENDING_MIX",[vp]:"ENVMAP_BLENDING_ADD"};function Nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lv[i.combine]||"ENVMAP_BLENDING_NONE"}function Fv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Pv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Iv(t),u=Nv(t),f=Mv(t),d=Sv(r),m=s.createProgram(),y,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qa).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qa).join(`
`),x.length>0&&(x+=`
`)):(y=[s0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),x=[s0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?at.tonemapping_pars_fragment:"",t.toneMapping!==pi?_v("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,bv("linearToOutputTexel",t.outputColorSpace),yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),a=Du(a),a=t0(a,t),a=n0(a,t),o=Du(o),o=t0(o,t),o=n0(o,t),a=i0(a),o=i0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=g+y+a,S=g+x+o,b=$p(s,s.VERTEX_SHADER,_),v=$p(s,s.FRAGMENT_SHADER,S);s.attachShader(m,b),s.attachShader(m,v),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",R=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(v)||"",A=I.trim(),U=R.trim(),B=N.trim(),P=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,v);else{let z=e0(s,b,"vertex"),D=e0(s,v,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+A+`
`+z+`
`+D)}else A!==""?Be("WebGLProgram: Program Info Log:",A):(U===""||B==="")&&(G=!1);G&&(E.diagnostics={runnable:P,programLog:A,vertexShader:{log:U,prefix:y},fragmentShader:{log:B,prefix:x}})}s.deleteShader(b),s.deleteShader(v),p=new Nr(s,m),w=wv(s,m)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,pv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=v,this}var Uv=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lu(e),t.set(e,n)),n}},Lu=class{constructor(e){this.id=Uv++,this.code=e,this.usedTimes=0}};function Ov(i){return i===is||i===Ka||i===Ya}function kv(i,e,t,n,s,r){let a=new mr,o=new Iu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return c.add(p),p===0?"uv":`uv${p}`}function m(p,w,T,E,I,R){let N=E.fog,A=I.geometry,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,P=e.get(p.envMap||U,B),G=f[p.type],z=n.precision;p.precision!==null&&(z=n.getMaxPrecision(p.precision),z!==p.precision&&Be("WebGLProgram.getParameters:",p.precision,"not supported, using",z,"instead."));let D=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,k=D!==void 0?D.length:0,X=0;A.morphAttributes.position!==void 0&&(X=1),A.morphAttributes.normal!==void 0&&(X=2),A.morphAttributes.color!==void 0&&(X=3);let W,H,j,Z;if(G){let Se=gi[G];W=Se.vertexShader,H=Se.fragmentShader}else{W=p.vertexShader,H=p.fragmentShader;let Se=o.getVertexShaderStage(p),St=o.getFragmentShaderStage(p);o.update(p,Se,St),j=Se.id,Z=St.id}let ce=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),he=I.isInstancedMesh===!0,Oe=I.isBatchedMesh===!0,Ae=!!p.map,He=!!p.matcap,Ke=!!P,Me=Ke&&P.isPMREMTexture===!0,yt=!!p.aoMap,Qe=!!p.lightMap,zt=!!p.bumpMap&&p.wireframe===!1,Mt=!!p.normalMap,Tn=!!p.displacementMap,Y=!!p.emissiveMap,Le=!!p.metalnessMap,Xe=!!p.roughnessMap,Ne=p.anisotropy>0,q=p.clearcoat>0,We=p.diffuseRoughness>0,Ve=p.dispersion>0,Te=p.retroreflectivity>0,le=p.iridescence>0,nt=p.sheen>0,Re=p.transmission>0,ke=Ne&&!!p.anisotropyMap,O=q&&!!p.clearcoatMap,C=q&&!!p.clearcoatNormalMap,J=q&&!!p.clearcoatRoughnessMap,oe=We&&!!p.diffuseRoughnessMap,te=le&&!!p.iridescenceMap,ue=le&&!!p.iridescenceThicknessMap,fe=nt&&!!p.sheenColorMap,ne=nt&&!!p.sheenRoughnessMap,se=!!p.specularMap,me=!!p.specularColorMap,V=!!p.specularIntensityMap,ae=Re&&!!p.transmissionMap,ie=Re&&!!p.thicknessMap,be=!!p.gradientMap,ge=!!p.alphaMap,xe=p.alphaTest>0,Ge=!!p.alphaHash,rt=!!p.extensions,pe=pi;p.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(pe=i.toneMapping);let qe=Me?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,it={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:W,fragmentShader:H,defines:p.defines,customVertexShaderID:j,customFragmentShaderID:Z,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:z,batching:Oe,batchingColor:Oe&&I._colorsTexture!==null,instancing:he,instancingColor:he&&I.instanceColor!==null,instancingMorph:he&&I.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ae,matcap:He,envMap:Ke,envMapMode:Ke&&P.mapping,envMapPMREM:Me,envMapMaxLod:Me?qe.length-1:null,envMapSize:Me?qe[0].width:null,aoMap:yt,lightMap:Qe,bumpMap:zt,normalMap:Mt,displacementMap:Tn,emissiveMap:Y,normalMapObjectSpace:Mt&&p.normalMapType===Sp,normalMapTangentSpace:Mt&&p.normalMapType===Za,packedNormalMap:Mt&&p.normalMapType===Za&&Ov(p.normalMap.format),metalnessMap:Le,roughnessMap:Xe,anisotropy:Ne,anisotropyMap:ke,clearcoat:q,clearcoatMap:O,clearcoatNormalMap:C,clearcoatRoughnessMap:J,diffuseRoughness:We,diffuseRoughnessMap:oe,dispersion:Ve,retroreflection:Te,iridescence:le,iridescenceMap:te,iridescenceThicknessMap:ue,sheen:nt,sheenColorMap:fe,sheenRoughnessMap:ne,specularMap:se,specularColorMap:me,specularIntensityMap:V,transmission:Re,transmissionMap:ae,thicknessMap:ie,gradientMap:be,opaque:p.transparent===!1&&p.blending===Rr&&p.alphaToCoverage===!1,alphaMap:ge,alphaTest:xe,alphaHash:Ge,combine:p.combine,mapUv:Ae&&d(p.map.channel),aoMapUv:yt&&d(p.aoMap.channel),lightMapUv:Qe&&d(p.lightMap.channel),bumpMapUv:zt&&d(p.bumpMap.channel),normalMapUv:Mt&&d(p.normalMap.channel),displacementMapUv:Tn&&d(p.displacementMap.channel),emissiveMapUv:Y&&d(p.emissiveMap.channel),metalnessMapUv:Le&&d(p.metalnessMap.channel),roughnessMapUv:Xe&&d(p.roughnessMap.channel),anisotropyMapUv:ke&&d(p.anisotropyMap.channel),clearcoatMapUv:O&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(p.sheenRoughnessMap.channel),specularMapUv:se&&d(p.specularMap.channel),specularColorMapUv:me&&d(p.specularColorMap.channel),specularIntensityMapUv:V&&d(p.specularIntensityMap.channel),transmissionMapUv:ae&&d(p.transmissionMap.channel),thicknessMapUv:ie&&d(p.thicknessMap.channel),alphaMapUv:ge&&d(p.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Mt||Ne),vertexNormals:!!A.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!A.attributes.uv&&(Ae||ge),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||A.attributes.normal===void 0&&Mt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:X,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:R.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ae&&p.map.isVideoTexture===!0&&ot.getTransfer(p.map.colorSpace)===_t,decodeVideoTextureEmissive:Y&&p.emissiveMap.isVideoTexture===!0&&ot.getTransfer(p.emissiveMap.colorSpace)===_t,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===wt,flipSided:p.side===ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:rt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&p.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function y(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)w.push(T),w.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(x(w,p),g(w,p),w.push(i.outputColorSpace)),w.push(p.customProgramCacheKey),w.join()}function x(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbes),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function g(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let w=f[p.type],T;if(w){let E=gi[w];T=_l.clone(E.uniforms)}else T=p.uniforms;return T}function S(p,w){let T=h.get(w);return T!==void 0?++T.usedTimes:(T=new Fv(i,w,p,s),l.push(T),h.set(w,T)),T}function b(p){if(--p.usedTimes===0){let w=l.indexOf(p);l[w]=l[l.length-1],l.pop(),h.delete(p.cacheKey),p.destroy()}}function v(p){o.remove(p)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:v,programs:l,dispose:M}}function Bv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function r0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function a0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,y,x,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=x,_.group=g),e++,_}function c(f,d,m,y,x,g,_){_.reversedDepth===!0&&(x=-x);let S=o(f,d,m,y,x,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function l(f,d,m,y,x,g){let _=o(f,d,m,y,x,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||zv),n.length>1&&n.sort(d||r0),s.length>1&&s.sort(d||r0)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Hv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new a0,i.set(n,[a])):s>=r.length?(a=new a0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ve};break;case"SpotLight":t={position:new F,direction:new F,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Vv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wv=0;function qv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xv(i){let e=new Gv,t=Vv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new Pe,a=new Pe;function o(l){let h=0,u=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,m=0,y=0,x=0,g=0,_=0,S=0,b=0,v=0,M=0,p=0,w=0,T=0,E=0;l.sort(qv);for(let R=0,N=l.length;R<N;R++){let A=l[R],U=A.color,B=A.intensity,P=A.distance,G=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===is?G=A.shadow.map.texture:G=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(A.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(A.sh.coefficients[z],B);E++}else if(A.isSunLight){let z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let D=A.shadow,k=t.get(A);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[m]=k,n.sunShadowMap[m]=G;let X=D.getViewportCount();for(let W=0;W<X;W++)n.sunShadowMatrix[y+W]=D.getMatrix(W),n.sunShadowCascade[y+W]=D._cascadeData[W];y+=X,m++}n.sun[d]=z,d++}else if(A.isDirectionalLight){let z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let D=A.shadow,k=t.get(A);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,n.directionalShadow[x]=k,n.directionalShadowMap[x]=G,n.directionalShadowMatrix[x]=A.shadow.matrix,v++}n.directional[x]=z,x++}else if(A.isSpotLight){let z=e.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(U).multiplyScalar(B),z.distance=P,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,n.spot[_]=z;let D=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,D.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[_]=D.matrix,A.castShadow){let k=t.get(A);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=G,p++}_++}else if(A.isRectAreaLight){let z=e.get(A);z.color.copy(U).multiplyScalar(B),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),n.rectArea[S]=z,S++}else if(A.isPointLight){let z=e.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){let D=A.shadow,k=t.get(A);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,k.shadowCameraNear=D.camera.near,k.shadowCameraFar=D.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=z,g++}else if(A.isHemisphereLight){let z=e.get(A);z.skyColor.copy(A.color).multiplyScalar(B),z.groundColor.copy(A.groundColor).multiplyScalar(B),n.hemi[b]=z,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==x||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==S||I.hemiLength!==b||I.numSunShadows!==m||I.numDirectionalShadows!==v||I.numPointShadows!==M||I.numSpotShadows!==p||I.numSpotMaps!==w||I.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=x,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,I.sunLength=d,I.directionalLength=x,I.pointLength=g,I.spotLength=_,I.rectAreaLength=S,I.hemiLength=b,I.numSunShadows=m,I.numDirectionalShadows=v,I.numPointShadows=M,I.numSpotShadows=p,I.numSpotMaps=w,I.numLightProbes=E,n.version=Wv++)}function c(l,h){let u=0,f=0,d=0,m=0,y=0,x=0,g=h.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let b=l[_];if(b.isSunLight){let v=n.sun[u];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(b.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let v=n.rectArea[y];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function o0(i){let e=new Xv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function jv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new o0(i),e.set(s,[o])):r>=a.length?(o=new o0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Zv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],c0=new Pe,$a=new F,Au=new F;function $v(i,e,t){let n=new ci,s=new de,r=new de,a=new gt,o=new Mc,c=new Sc,l={},h=t.maxTextureSize,u={[di]:ln,[ln]:di,[wt]:wt},f=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Kv,fragmentShader:Yv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ct(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(M,p,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===Qd&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let T=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),R=i.state;R.setBlending(As),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=g!==this.type;N&&p.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(U=>U.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,U=M.length;A<U;A++){let B=M[A],P=B.shadow;if(P===void 0){Be("WebGLShadowMap:",B,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let G=P.getFrameExtents();s.multiply(G),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,P.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=z,P.map===null||N===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Ar){if(B.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new wn(s.x,s.y,{format:is,type:kn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),P.map.texture.name=B.name+".shadowMap",P.map.depthTexture=new Di(s.x,s.y,On),P.map.depthTexture.name=B.name+".shadowMapDepth",P.map.depthTexture.format=Ri,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Vt,P.map.depthTexture.magFilter=Vt}else B.isPointLight?(P.map=new eo(s.x),P.map.depthTexture=new ya(s.x,ei)):(P.map=new wn(s.x,s.y),P.map.depthTexture=new Di(s.x,s.y,ei)),P.map.depthTexture.name=B.name+".shadowMap",P.map.depthTexture.format=Ri,this.type===Ts?(P.map.depthTexture.compareFunction=z?ou:au,P.map.depthTexture.minFilter=Dt,P.map.depthTexture.magFilter=Dt):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Vt,P.map.depthTexture.magFilter=Vt);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let D=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();B.isPointLight!==!0&&P.updateMatrices(B,w);let k=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:w.layers;for(let X=0;X<D;X++){let W=P.getCamera(X);if(B.isPointLight){let H=P.camera,j=P.matrix,Z=B.distance||H.far;Z!==H.far&&(H.far=Z,H.updateProjectionMatrix()),$a.setFromMatrixPosition(B.matrixWorld),H.position.copy($a),Au.copy(H.position),Au.add(Jv[X]),H.up.copy(Zv[X]),H.lookAt(Au),H.updateMatrixWorld(),j.makeTranslation(-$a.x,-$a.y,-$a.z),c0.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),P._frustum.setFromProjectionMatrix(c0,H.coordinateSystem,H.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,X),i.clear();else{X===0&&(i.setRenderTarget(P.map),i.clear());let H=P.getViewport(X);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),R.viewport(a)}n=P.getFrustum(X),b(p,w,W,B,k,this.type)}P.isPointLightShadow!==!0&&this.type===Ar&&_(P,w),P.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(T,E,I)};function _(M,p){let w=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new wn(s.x,s.y,{format:is,type:kn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(p,null,w,f,y,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(p,null,w,d,y,null)}function S(M,p,w,T){let E=null,I=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)E=I;else if(E=w.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let R=E.uuid,N=p.uuid,A=l[R];A===void 0&&(A={},l[R]=A);let U=A[N];U===void 0&&(U=E.clone(),A[N]=U,p.addEventListener("dispose",v)),E=U}if(E.visible=p.visible,E.wireframe=p.wireframe,T===Ar?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:u[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=i.properties.get(E);R.light=w}return E}function b(M,p,w,T,E,I){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Ar)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let A=e.update(M),U=M.material;if(Array.isArray(U)){let B=A.groups;for(let P=0,G=B.length;P<G;P++){let z=B[P],D=U[z.materialIndex];if(D&&D.visible){let k=S(M,D,T,I);M.onBeforeShadow(i,M,p,w,A,k,z),i.renderBufferDirect(w,null,A,k,M,z),M.onAfterShadow(i,M,p,w,A,k,z)}}}else if(U.visible){let B=S(M,U,T,I);M.onBeforeShadow(i,M,p,w,A,B,null),i.renderBufferDirect(w,null,A,B,M,null),M.onAfterShadow(i,M,p,w,A,B,null)}}let N=M.children;for(let A=0,U=N.length;A<U;A++)b(N[A],p,w,T,E,I)}function v(M){M.target.removeEventListener("dispose",v);for(let w in l){let T=l[w],E=M.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function Qv(i,e){function t(){let V=!1,ae=new gt,ie=null,be=new gt(0,0,0,0);return{setMask:function(ge){ie!==ge&&!V&&(i.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){V=ge},setClear:function(ge,xe,Ge,rt,pe){pe===!0&&(ge*=rt,xe*=rt,Ge*=rt),ae.set(ge,xe,Ge,rt),be.equals(ae)===!1&&(i.clearColor(ge,xe,Ge,rt),be.copy(ae))},reset:function(){V=!1,ie=null,be.set(-1,0,0,0)}}}function n(){let V=!1,ae=!1,ie=null,be=null,ge=null;return{setReversed:function(xe){if(ae!==xe){let Ge=e.get("EXT_clip_control");xe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ae=xe;let rt=ge;ge=null,this.setClear(rt)}},getReversed:function(){return ae},setTest:function(xe){xe?re(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(xe){ie!==xe&&!V&&(i.depthMask(xe),ie=xe)},setFunc:function(xe){if(ae&&(xe=Lp[xe]),be!==xe){switch(xe){case ic:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case ac:i.depthFunc(i.EQUAL);break;case oc:i.depthFunc(i.GEQUAL);break;case cc:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=xe}},setLocked:function(xe){V=xe},setClear:function(xe){ge!==xe&&(ge=xe,ae&&(xe=1-xe),i.clearDepth(xe))},reset:function(){V=!1,ie=null,be=null,ge=null,ae=!1}}}function s(){let V=!1,ae=null,ie=null,be=null,ge=null,xe=null,Ge=null,rt=null,pe=null;return{setTest:function(qe){V||(qe?re(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(qe){ae!==qe&&!V&&(i.stencilMask(qe),ae=qe)},setFunc:function(qe,it,Se){(ie!==qe||be!==it||ge!==Se)&&(i.stencilFunc(qe,it,Se),ie=qe,be=it,ge=Se)},setOp:function(qe,it,Se){(xe!==qe||Ge!==it||rt!==Se)&&(i.stencilOp(qe,it,Se),xe=qe,Ge=it,rt=Se)},setLocked:function(qe){V=qe},setClear:function(qe){pe!==qe&&(i.clearStencil(qe),pe=qe)},reset:function(){V=!1,ae=null,ie=null,be=null,ge=null,xe=null,Ge=null,rt=null,pe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],y=null,x=!1,g=null,_=null,S=null,b=null,v=null,M=null,p=null,w=new ve(0,0,0),T=0,E=!1,I=null,R=null,N=null,A=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,G=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=G>=2);let D=null,k={},X=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),H=new gt().fromArray(X),j=new gt().fromArray(W);function Z(V,ae,ie,be){let ge=new Uint8Array(4),xe=i.createTexture();i.bindTexture(V,xe),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ie;Ge++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ae+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return xe}let ce={};ce[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(lr),zt(!1),Mt(Gh),re(i.CULL_FACE),yt(As);function re(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function he(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Oe(V,ae){return f[V]!==ae?(i.bindFramebuffer(V,ae),f[V]=ae,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ae(V,ae){let ie=m,be=!1;if(V){ie=d.get(ae),ie===void 0&&(ie=[],d.set(ae,ie));let ge=V.textures;if(ie.length!==ge.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ge=ge.length;xe<Ge;xe++)ie[xe]=i.COLOR_ATTACHMENT0+xe;ie.length=ge.length,be=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,be=!0);be&&i.drawBuffers(ie)}function He(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let Ke={[Rs]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};Ke[ip]=i.MIN,Ke[sp]=i.MAX;let Me={[rp]:i.ZERO,[ap]:i.ONE,[op]:i.SRC_COLOR,[qh]:i.SRC_ALPHA,[dp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[lp]:i.DST_ALPHA,[cp]:i.ONE_MINUS_SRC_COLOR,[Xh]:i.ONE_MINUS_SRC_ALPHA,[fp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(V,ae,ie,be,ge,xe,Ge,rt,pe,qe){if(V===As){x===!0&&(he(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),V!==ep){if(V!==g||qe!==E){if((_!==Rs||v!==Rs)&&(i.blendEquation(i.FUNC_ADD),_=Rs,v=Rs),qe)switch(V){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",V);break}else switch(V){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vh:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",V);break}S=null,b=null,M=null,p=null,w.set(0,0,0),T=0,g=V,E=qe}return}ge=ge||ae,xe=xe||ie,Ge=Ge||be,(ae!==_||ge!==v)&&(i.blendEquationSeparate(Ke[ae],Ke[ge]),_=ae,v=ge),(ie!==S||be!==b||xe!==M||Ge!==p)&&(i.blendFuncSeparate(Me[ie],Me[be],Me[xe],Me[Ge]),S=ie,b=be,M=xe,p=Ge),(rt.equals(w)===!1||pe!==T)&&(i.blendColor(rt.r,rt.g,rt.b,pe),w.copy(rt),T=pe),g=V,E=!1}function Qe(V,ae){V.side===wt?he(i.CULL_FACE):re(i.CULL_FACE);let ie=V.side===ln;ae&&(ie=!ie),zt(ie),V.blending===Rr&&V.transparent===!1?yt(As):yt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let be=V.stencilWrite;o.setTest(be),be&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Y(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(V){I!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),I=V)}function Mt(V){V!==Zd?(re(i.CULL_FACE),V!==R&&(V===Gh?i.cullFace(i.BACK):V===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),R=V}function Tn(V){V!==N&&(P&&i.lineWidth(V),N=V)}function Y(V,ae,ie){V?(re(i.POLYGON_OFFSET_FILL),(A!==ae||U!==ie)&&(A=ae,U=ie,a.getReversed()&&(ae=-ae,ie=-ie),i.polygonOffset(ae,ie))):he(i.POLYGON_OFFSET_FILL)}function Le(V){V?re(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Xe(V){V===void 0&&(V=i.TEXTURE0+B-1),D!==V&&(i.activeTexture(V),D=V)}function Ne(V,ae,ie){ie===void 0&&(D===null?ie=i.TEXTURE0+B-1:ie=D);let be=k[ie];be===void 0&&(be={type:void 0,texture:void 0},k[ie]=be),(be.type!==V||be.texture!==ae)&&(D!==ie&&(i.activeTexture(ie),D=ie),i.bindTexture(V,ae||ce[V]),be.type=V,be.texture=ae)}function q(){let V=k[D];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(V){Ye("WebGLState:",V)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(V){Ye("WebGLState:",V)}}function Te(){try{i.texSubImage2D(...arguments)}catch(V){Ye("WebGLState:",V)}}function le(){try{i.texSubImage3D(...arguments)}catch(V){Ye("WebGLState:",V)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Ye("WebGLState:",V)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Ye("WebGLState:",V)}}function ke(){try{i.texStorage2D(...arguments)}catch(V){Ye("WebGLState:",V)}}function O(){try{i.texStorage3D(...arguments)}catch(V){Ye("WebGLState:",V)}}function C(){try{i.texImage2D(...arguments)}catch(V){Ye("WebGLState:",V)}}function J(){try{i.texImage3D(...arguments)}catch(V){Ye("WebGLState:",V)}}function oe(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function te(V,ae){u[V]!==ae&&(i.pixelStorei(V,ae),u[V]=ae)}function ue(V){H.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),H.copy(V))}function fe(V){j.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),j.copy(V))}function ne(V,ae){let ie=l.get(ae);ie===void 0&&(ie=new WeakMap,l.set(ae,ie));let be=ie.get(V);be===void 0&&(be=i.getUniformBlockIndex(ae,V.name),i.uniformBlockBinding(ae,be,be),ie.set(V,be))}function se(V,ae,ie){let ge=l.get(ae).get(V);c[ge]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ie),c[ge]=ie)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},D=null,k={},f={},c={},d=new WeakMap,m=[],y=null,x=!1,g=null,_=null,S=null,b=null,v=null,M=null,p=null,w=new ve(0,0,0),T=0,E=!1,I=null,R=null,N=null,A=null,U=null,H.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:he,bindFramebuffer:Oe,drawBuffers:Ae,useProgram:He,setBlending:yt,setMaterial:Qe,setFlipSided:zt,setCullFace:Mt,setLineWidth:Tn,setPolygonOffset:Y,setScissorTest:Le,activeTexture:Xe,bindTexture:Ne,unbindTexture:q,compressedTexImage2D:We,compressedTexImage3D:Ve,texImage2D:C,texImage3D:J,pixelStorei:te,getParameter:oe,updateUBOMapping:ne,uniformBlockBinding:se,texStorage2D:ke,texStorage3D:O,texSubImage2D:Te,texSubImage3D:le,compressedTexSubImage2D:nt,compressedTexSubImage3D:Re,scissor:ue,viewport:fe,reset:me}}function e_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,y=new FinalizationRegistry(O=>m.delete(O)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,C){return x?new OffscreenCanvas(O,C):fr("canvas")}function _(O,C,J){let oe=1,te=ke(O);if((te.width>J||te.height>J)&&(oe=J/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement!="undefined"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&O instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&O instanceof ImageBitmap||typeof VideoFrame!="undefined"&&O instanceof VideoFrame){let ue=Math.floor(oe*te.width),fe=Math.floor(oe*te.height);f===void 0&&(f=g(ue,fe));let ne=C?g(ue,fe):f;return ne.width=ue,ne.height=fe,ne.getContext("2d").drawImage(O,0,0,ue,fe),Be("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ue+"x"+fe+")."),ne}else return"data"in O&&Be("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),O;return O}function S(O){return O.generateMipmaps}function b(O){i.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(O,C,J,oe,te,ue=!1){if(O!==null){if(i[O]!==void 0)return i[O];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let fe;oe&&(fe=e.get("EXT_texture_norm16"),fe||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=C;if(C===i.RED&&(J===i.FLOAT&&(ne=i.R32F),J===i.HALF_FLOAT&&(ne=i.R16F),J===i.UNSIGNED_BYTE&&(ne=i.R8),J===i.UNSIGNED_SHORT&&fe&&(ne=fe.R16_EXT),J===i.SHORT&&fe&&(ne=fe.R16_SNORM_EXT)),C===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.R8UI),J===i.UNSIGNED_SHORT&&(ne=i.R16UI),J===i.UNSIGNED_INT&&(ne=i.R32UI),J===i.BYTE&&(ne=i.R8I),J===i.SHORT&&(ne=i.R16I),J===i.INT&&(ne=i.R32I)),C===i.RG&&(J===i.FLOAT&&(ne=i.RG32F),J===i.HALF_FLOAT&&(ne=i.RG16F),J===i.UNSIGNED_BYTE&&(ne=i.RG8),J===i.UNSIGNED_SHORT&&fe&&(ne=fe.RG16_EXT),J===i.SHORT&&fe&&(ne=fe.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RG8UI),J===i.UNSIGNED_SHORT&&(ne=i.RG16UI),J===i.UNSIGNED_INT&&(ne=i.RG32UI),J===i.BYTE&&(ne=i.RG8I),J===i.SHORT&&(ne=i.RG16I),J===i.INT&&(ne=i.RG32I)),C===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),J===i.UNSIGNED_INT&&(ne=i.RGB32UI),J===i.BYTE&&(ne=i.RGB8I),J===i.SHORT&&(ne=i.RGB16I),J===i.INT&&(ne=i.RGB32I)),C===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),J===i.UNSIGNED_INT&&(ne=i.RGBA32UI),J===i.BYTE&&(ne=i.RGBA8I),J===i.SHORT&&(ne=i.RGBA16I),J===i.INT&&(ne=i.RGBA32I)),C===i.RGB&&(J===i.UNSIGNED_SHORT&&fe&&(ne=fe.RGB16_EXT),J===i.SHORT&&fe&&(ne=fe.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),C===i.RGBA){let se=ue?ca:ot.getTransfer(te);J===i.FLOAT&&(ne=i.RGBA32F),J===i.HALF_FLOAT&&(ne=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ne=se===_t?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&fe&&(ne=fe.RGBA16_EXT),J===i.SHORT&&fe&&(ne=fe.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function p(O,C){let J;return O?C===null||C===ei||C===Is?J=i.DEPTH24_STENCIL8:C===On?J=i.DEPTH32F_STENCIL8:C===Dr&&(J=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ei||C===Is?J=i.DEPTH_COMPONENT24:C===On?J=i.DEPTH_COMPONENT32F:C===Dr&&(J=i.DEPTH_COMPONENT16),J}function w(O,C){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==Vt&&O.minFilter!==Dt?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function T(O){let C=new WeakRef(O);n.get(O).__ref=C,m.add(C),y.register(O,C,C)}function E(O){let C=n.get(O).__ref;C!==void 0&&(m.delete(C),y.unregister(C))}function I(O){N(O.target)}function R(O){A(O.target)}function N(O){O.removeEventListener("dispose",I),E(O),B(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&u.delete(O)}function A(O){O.removeEventListener("dispose",R),E(O),G(O)}function U(){for(let O of m){let C=O.deref();C!==void 0&&(C.isRenderTarget===!0?A(C):N(C))}m.clear(),u.clear()}function B(O){let C=n.get(O);if(C.__webglInit===void 0)return;let J=O.source,oe=d.get(J);if(oe){let te=oe[C.__cacheKey];te.usedTimes--,te.usedTimes===0&&P(O),Object.keys(oe).length===0&&d.delete(J)}n.remove(O)}function P(O){let C=n.get(O);i.deleteTexture(C.__webglTexture);let J=O.source,oe=d.get(J);delete oe[C.__cacheKey],a.memory.textures--}function G(O){let C=n.get(O);C.__depthDisposeCallback&&C.__depthDisposeCallback();let J=O.depthTexture;if(J&&J.renderTarget===O&&N(J),O.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(C.__webglFramebuffer[te]))for(let ue=0;ue<C.__webglFramebuffer[te].length;ue++)i.deleteFramebuffer(C.__webglFramebuffer[te][ue]);else i.deleteFramebuffer(C.__webglFramebuffer[te]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[te])}else{if(Array.isArray(C.__webglFramebuffer))for(let te=0;te<C.__webglFramebuffer.length;te++)i.deleteFramebuffer(C.__webglFramebuffer[te]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let te=0;te<C.__webglColorRenderbuffer.length;te++)C.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[te]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let oe=O.textures;for(let te=0,ue=oe.length;te<ue;te++){let fe=n.get(oe[te]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(oe[te])}n.remove(O)}let z=0;function D(){z=0}function k(){return z}function X(O){z=O}function W(){let O=z;return O>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,O}function H(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.mipmapsAutoUpdate),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function j(O,C){let J=n.get(O);if(O.isVideoTexture&&nt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&J.__version!==O.version){let oe=O.image;if(oe===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(J,O,C);return}}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+C)}function Z(O,C){let J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){Qe(J,O,C);return}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+C)}function ce(O,C){let J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){Qe(J,O,C);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+C)}function re(O,C){let J=n.get(O);if(O.version>0&&J.__version!==O.version){zt(J,O,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+C)}let he={[cn]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[hr]:i.MIRRORED_REPEAT},Oe={[Vt]:i.NEAREST,[Uc]:i.NEAREST_MIPMAP_NEAREST,[Ds]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[Pr]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},Ae={[Ep]:i.NEVER,[cu]:i.ALWAYS,[Tp]:i.LESS,[au]:i.LEQUAL,[Ap]:i.EQUAL,[ou]:i.GEQUAL,[Rp]:i.GREATER,[Cp]:i.NOTEQUAL};function He(O,C){if(C.type===On&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Dt||C.magFilter===Pr||C.magFilter===Ds||C.magFilter===xn||C.minFilter===Dt||C.minFilter===Pr||C.minFilter===Ds||C.minFilter===xn)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,he[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,he[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,he[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Oe[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Oe[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Ae[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Vt||C.minFilter!==Ds&&C.minFilter!==xn||C.type===On&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ke(O,C){let J=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",I),T(C));let oe=C.source,te=d.get(oe);te===void 0&&(te={},d.set(oe,te));let ue=H(C);if(ue!==O.__cacheKey){te[ue]===void 0&&(te[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),te[ue].usedTimes++;let fe=te[O.__cacheKey];fe!==void 0&&(te[O.__cacheKey].usedTimes--,fe.usedTimes===0&&P(C)),O.__cacheKey=ue,O.__webglTexture=te[ue].texture}return J}function Me(O,C,J){return Math.floor(Math.floor(O/J)/C)}function yt(O,C,J,oe){let ue=O.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,J,oe,C.data);else{ue.sort((V,ae)=>V.start-ae.start);let fe=0;for(let V=1;V<ue.length;V++){let ae=ue[fe],ie=ue[V],be=ae.start+ae.count,ge=Me(ie.start,C.width,4),xe=Me(ae.start,C.width,4);ie.start<=be+1&&ge===xe&&Me(ie.start+ie.count-1,C.width,4)===ge?ae.count=Math.max(ae.count,ie.start+ie.count-ae.start):(++fe,ue[fe]=ie)}ue.length=fe+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let V=0,ae=ue.length;V<ae;V++){let ie=ue[V],be=Math.floor(ie.start/4),ge=Math.ceil(ie.count/4),xe=be%C.width,Ge=Math.floor(be/C.width),rt=ge,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,xe,Ge,rt,pe,J,oe,C.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function Qe(O,C,J){let oe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(oe=i.TEXTURE_3D);let te=Ke(O,C),ue=C.source;t.bindTexture(oe,O.__webglTexture,i.TEXTURE0+J);let fe=n.get(ue);if(ue.version!==fe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap!="undefined"&&C.image instanceof ImageBitmap)===!1){let pe=ot.getPrimaries(ot.workingColorSpace),qe=C.colorSpace===ki?null:ot.getPrimaries(C.colorSpace),it=C.colorSpace===ki||pe===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let se=_(C.image,!1,s.maxTextureSize);se=Re(C,se);let me=r.convert(C.format,C.colorSpace),V=r.convert(C.type),ae=M(C.internalFormat,me,V,C.normalized,C.colorSpace,C.isVideoTexture);He(oe,C);let ie,be=C.mipmaps,ge=C.isVideoTexture!==!0,xe=fe.__version===void 0||te===!0,Ge=ue.dataReady,rt=w(C,se);if(C.isDepthTexture)ae=p(C.format===Oi,C.type),xe&&(ge?t.texStorage2D(i.TEXTURE_2D,1,ae,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,me,V,null));else if(C.isDataTexture)if(be.length>0){ge&&xe&&t.texStorage2D(i.TEXTURE_2D,rt,ae,be[0].width,be[0].height);for(let pe=0,qe=be.length;pe<qe;pe++)ie=be[pe],ge?Ge&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,me,V,ie.data):t.texImage2D(i.TEXTURE_2D,pe,ae,ie.width,ie.height,0,me,V,ie.data);C.generateMipmaps=!1}else ge?(xe&&t.texStorage2D(i.TEXTURE_2D,rt,ae,se.width,se.height),Ge&&yt(C,se,me,V)):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,me,V,se.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ge&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ae,be[0].width,be[0].height,se.depth);for(let pe=0,qe=be.length;pe<qe;pe++)if(ie=be[pe],C.format!==qn)if(me!==null)if(ge){if(Ge)if(C.layerUpdates.size>0){let it=_u(ie.width,ie.height,C.format,C.type);for(let Se of C.layerUpdates){let St=ie.data.subarray(Se*it/ie.data.BYTES_PER_ELEMENT,(Se+1)*it/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Se,ie.width,ie.height,1,me,St)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,se.depth,me,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,ae,ie.width,ie.height,se.depth,0,ie.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,se.depth,me,V,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,ae,ie.width,ie.height,se.depth,0,me,V,ie.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ge&&xe&&t.texStorage2D(i.TEXTURE_2D,rt,ae,be[0].width,be[0].height);for(let pe=0,qe=be.length;pe<qe;pe++)ie=be[pe],C.format!==qn?me!==null?ge?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,me,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,ae,ie.width,ie.height,0,ie.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ge&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,me,V,ie.data):t.texImage2D(i.TEXTURE_2D,pe,ae,ie.width,ie.height,0,me,V,ie.data)}else if(C.isDataArrayTexture)if(ge){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ae,se.width,se.height,se.depth),Ge)if(C.layerUpdates.size>0){let pe=_u(se.width,se.height,C.format,C.type);for(let qe of C.layerUpdates){let it=se.data.subarray(qe*pe/se.data.BYTES_PER_ELEMENT,(qe+1)*pe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,se.width,se.height,1,me,V,it)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,V,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,se.width,se.height,se.depth,0,me,V,se.data);else if(C.isData3DTexture)ge?(xe&&t.texStorage3D(i.TEXTURE_3D,rt,ae,se.width,se.height,se.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,V,se.data)):t.texImage3D(i.TEXTURE_3D,0,ae,se.width,se.height,se.depth,0,me,V,se.data);else if(C.isFramebufferTexture){if(xe)if(ge)t.texStorage2D(i.TEXTURE_2D,rt,ae,se.width,se.height);else{let pe=se.width,qe=se.height;for(let it=0;it<rt;it++)t.texImage2D(i.TEXTURE_2D,it,ae,pe,qe,0,me,V,null),pe>>=1,qe>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),se.parentNode!==pe){pe.appendChild(se),u.add(C),pe.onpaint=qe=>{let it=qe.changedElements;for(let Se of u)it.includes(Se.image)&&(Se.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let it=i.RGBA,Se=i.RGBA,St=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,Se,St,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(ge&&xe){let pe=ke(be[0]);t.texStorage2D(i.TEXTURE_2D,rt,ae,pe.width,pe.height)}for(let pe=0,qe=be.length;pe<qe;pe++)ie=be[pe],ge?Ge&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,me,V,ie):t.texImage2D(i.TEXTURE_2D,pe,ae,me,V,ie);C.generateMipmaps=!1}else if(ge){if(xe){let pe=ke(se);t.texStorage2D(i.TEXTURE_2D,rt,ae,pe.width,pe.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,V,se)}else t.texImage2D(i.TEXTURE_2D,0,ae,me,V,se);S(C)&&C.mipmapsAutoUpdate===!0&&b(oe),fe.__version=ue.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function zt(O,C,J){if(C.image.length!==6)return;let oe=Ke(O,C),te=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+J);let ue=n.get(te);if(te.version!==ue.__version||oe===!0){t.activeTexture(i.TEXTURE0+J);let fe=ot.getPrimaries(ot.workingColorSpace),ne=C.colorSpace===ki?null:ot.getPrimaries(C.colorSpace),se=C.colorSpace===ki||fe===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let me=C.isCompressedTexture||C.image[0].isCompressedTexture,V=C.image[0]&&C.image[0].isDataTexture,ae=[];for(let Se=0;Se<6;Se++)!me&&!V?ae[Se]=_(C.image[Se],!0,s.maxCubemapSize):ae[Se]=V?C.image[Se].image:C.image[Se],ae[Se]=Re(C,ae[Se]);let ie=ae[0],be=r.convert(C.format,C.colorSpace),ge=r.convert(C.type),xe=M(C.internalFormat,be,ge,C.normalized,C.colorSpace),Ge=C.isVideoTexture!==!0,rt=ue.__version===void 0||oe===!0,pe=te.dataReady,qe=w(C,ie);He(i.TEXTURE_CUBE_MAP,C);let it;if(C.isDepthTexture){if(xe=p(C.format===Oi,C.type),rt)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,ie.width,ie.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,ie.width,ie.height,0,be,ge,null)}else if(me){Ge&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,xe,ie.width,ie.height);for(let Se=0;Se<6;Se++){it=ae[Se].mipmaps;for(let St=0;St<it.length;St++){let tn=it[St];C.format!==qn?be!==null?Ge?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,0,0,tn.width,tn.height,be,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,xe,tn.width,tn.height,0,tn.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,0,0,tn.width,tn.height,be,ge,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,xe,tn.width,tn.height,0,be,ge,tn.data)}}}else{if(it=C.mipmaps,Ge&&rt){it.length>0&&qe++;let Se=ke(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,xe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(V){Ge?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ae[Se].width,ae[Se].height,be,ge,ae[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,ae[Se].width,ae[Se].height,0,be,ge,ae[Se].data);for(let St=0;St<it.length;St++){let Hi=it[St].image[Se].image;Ge?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,0,0,Hi.width,Hi.height,be,ge,Hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,xe,Hi.width,Hi.height,0,be,ge,Hi.data)}}else{Ge?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,be,ge,ae[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,xe,be,ge,ae[Se]);for(let St=0;St<it.length;St++){let tn=it[St];Ge?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,0,0,be,ge,tn.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,xe,be,ge,tn.image[Se])}}}S(C)&&C.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ue.__version=te.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Mt(O,C,J,oe,te,ue){let fe=r.convert(J.format,J.colorSpace),ne=r.convert(J.type),se=M(J.internalFormat,fe,ne,J.normalized,J.colorSpace),me=n.get(C),V=n.get(J);if(V.__renderTarget=C,!me.__hasExternalTextures){let ae=Math.max(1,C.width>>ue),ie=Math.max(1,C.height>>ue);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ue,se,ae,ie,C.depth,0,fe,ne,null):t.texImage2D(te,ue,se,ae,ie,0,fe,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),le(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,te,V.__webglTexture,0,Te(C)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,te,V.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(O,C,J){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){let oe=C.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,ue=p(C.stencilBuffer,te),fe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(C),ue,C.width,C.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(C),ue,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ue,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,O)}else{let oe=C.textures;for(let te=0;te<oe.length;te++){let ue=oe[te],fe=r.convert(ue.format,ue.colorSpace),ne=r.convert(ue.type),se=M(ue.internalFormat,fe,ne,ue.normalized,ue.colorSpace);le(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(C),se,C.width,C.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(C),se,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,se,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(O,C,J){let oe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(C.depthTexture);te.__renderTarget=C;let ue=oe?C.depthTexture.image[0]:C.depthTexture.image;(!te.__webglTexture||ue.width!==C.width||ue.height!==C.height)&&(ue.width=C.width,ue.height=C.height,C.depthTexture.needsUpdate=!0),oe?re(C.depthTexture,0):j(C.depthTexture,0);let fe=te.__webglTexture,ne=Te(C),se=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,me=C.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ri)le(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,se,fe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,me,se,fe,0);else if(C.depthTexture.format===Oi)le(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,se,fe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,me,se,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(O){let C=n.get(O),J=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let oe=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),oe){let te=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),C.__depthDisposeCallback=te}C.__boundDepthTexture=oe}if(O.depthTexture&&!C.__autoAllocateDepthBuffer)if(J)for(let oe=0;oe<6;oe++)Y(C.__webglFramebuffer[oe],O,oe);else O.texture.mipmaps.length>0?Y(C.__webglFramebuffer[0],O,0):Y(C.__webglFramebuffer,O,0);else if(J){C.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[oe]),C.__webglDepthbuffer[oe]===void 0)C.__webglDepthbuffer[oe]=i.createRenderbuffer(),Tn(C.__webglDepthbuffer[oe],O,!1);else{let te=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=C.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Tn(C.__webglDepthbuffer,O,!1);else{let te=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(O,C,J){let oe=n.get(O);C!==void 0&&Mt(oe.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Le(O)}function Ne(O){let C=O.texture,J=n.get(O),oe=n.get(C);O.addEventListener("dispose",R),T(O);let te=O.textures,ue=O.isWebGLCubeRenderTarget===!0,fe=te.length>1;if(fe||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=C.version,a.memory.textures++),ue){J.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0){J.__webglFramebuffer[ne]=[];for(let se=0;se<C.mipmaps.length;se++)J.__webglFramebuffer[ne][se]=i.createFramebuffer()}else J.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(C.mipmaps.length>0){J.__webglFramebuffer=[];for(let ne=0;ne<C.mipmaps.length;ne++)J.__webglFramebuffer[ne]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(fe)for(let ne=0,se=te.length;ne<se;ne++){let me=n.get(te[ne]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&le(O)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ne=0;ne<te.length;ne++){let se=te[ne];J.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ne]);let me=r.convert(se.format,se.colorSpace),V=r.convert(se.type),ae=M(se.internalFormat,me,V,se.normalized,se.colorSpace,O.isXRRenderTarget===!0),ie=Te(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ae,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,J.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Tn(J.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),He(i.TEXTURE_CUBE_MAP,C);for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)Mt(J.__webglFramebuffer[ne][se],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else Mt(J.__webglFramebuffer[ne],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);S(C)?b(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let ne=0,se=te.length;ne<se;ne++){let me=te[ne],V=n.get(me),ae=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ae=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,V.__webglTexture),He(ae,me),Mt(J.__webglFramebuffer,O,me,i.COLOR_ATTACHMENT0+ne,ae,0),S(me)&&b(ae)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ne=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,oe.__webglTexture),He(ne,C),C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)Mt(J.__webglFramebuffer[se],O,C,i.COLOR_ATTACHMENT0,ne,se);else Mt(J.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,ne,0);S(C)?b(ne):C.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&Le(O)}function q(O){let C=O.textures;for(let J=0,oe=C.length;J<oe;J++){let te=C[J];if(S(te)&&te.mipmapsAutoUpdate===!0){let ue=v(O),fe=n.get(te).__webglTexture;t.bindTexture(ue,fe),b(ue),t.unbindTexture()}}}let We=[];function Ve(O){if(O.samples>0){if(le(O)===!1){let C=O.textures,J=O.width,oe=O.height,te=i.COLOR_BUFFER_BIT,ue=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(O),ne=C.length>1;if(ne)for(let me=0;me<C.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let me=0;me<C.length;me++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[me]);let V=n.get(C[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,J,oe,0,0,J,oe,te,i.NEAREST),c===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+me),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&We.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let me=0;me<C.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,fe.__webglColorRenderbuffer[me]);let V=n.get(C[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&c){let C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Te(O){return Math.min(s.maxSamples,O.samples)}function le(O){let C=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function nt(O){let C=a.render.frame;h.get(O)!==C&&(h.set(O,C),O.update())}function Re(O,C){let J=O.colorSpace,oe=O.format,te=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||J!==Sn&&J!==ki&&(ot.getTransfer(J)===_t?(oe!==qn||te!==In)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",J)),C}function ke(O){return typeof HTMLImageElement!="undefined"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame!="undefined"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=D,this.getTextureUnits=k,this.setTextureUnits=X,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=ce,this.setTextureCube=re,this.rebindTextures=Xe,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=le,this.dispose=U}function t_(i,e){function t(n,s=ki){let r,a=ot.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===eu)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===qn)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===Ir)return i.RED;if(n===zc)return i.RED_INTEGER;if(n===is)return i.RG;if(n===Hc)return i.RG_INTEGER;if(n===Gc)return i.RGBA_INTEGER;if(n===Wa||n===qa||n===Xa||n===ja)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Wc||n===qc||n===Xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Kc||n===Yc||n===Jc||n===Zc||n===Ka||n===$c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Kc)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jc)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ka)return r.COMPRESSED_RG11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===pl||n===ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===xl||n===Ya||n===bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,y=typeof XRWebGLBinding!="undefined",x=new Nu,g={},_=t.getContextAttributes(),S=null,b=null,v=[],M=[],p=new de,w=null,T=null,E=new Yt;E.viewport=new gt;let I=new Yt;I.viewport=new gt;let R=[E,I],N=new Dc,A=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=v[H];return j===void 0&&(j=new gr,v[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=v[H];return j===void 0&&(j=new gr,v[H]=j),j.getGripSpace()},this.getHand=function(H){let j=v[H];return j===void 0&&(j=new gr,v[H]=j),j.getHandSpace()};function B(H){let j=M.indexOf(H.inputSource);if(j===-1)return;let Z=v[j];Z!==void 0&&(Z.update(H.inputSource,H.frame,l||a),Z.dispatchEvent({type:H.type,data:H.inputSource}))}function P(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",G);for(let H=0;H<v.length;H++){let j=M[H];j!==null&&(M[H]=null,v[H].disconnect(j))}A=null,U=null,x.reset();for(let H in g)delete g[H];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,b=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),T!==null){let H=T.camera;H.fov=T.fov,H.zoom=T.zoom,H.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",P),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ce=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=_.stencil?Oi:Ri,ce=_.stencil?Is:ei);let he={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(he),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new wn(f.textureWidth,f.textureHeight,{format:qn,type:In,depthTexture:new Di(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new wn(d.framebufferWidth,d.framebufferHeight,{format:qn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(H){for(let j=0;j<H.removed.length;j++){let Z=H.removed[j],ce=M.indexOf(Z);ce>=0&&(M[ce]=null,v[ce].disconnect(Z))}for(let j=0;j<H.added.length;j++){let Z=H.added[j],ce=M.indexOf(Z);if(ce===-1){for(let he=0;he<v.length;he++)if(he>=M.length){M.push(Z),ce=he;break}else if(M[he]===null){M[he]=Z,ce=he;break}if(ce===-1)break}let re=v[ce];re&&re.connect(Z)}}function z(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let j=H.near,Z=H.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(Z=x.depthFar)),N.near=I.near=E.near=j,N.far=I.far=E.far=Z,(A!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),A=N.near,U=N.far),N.layers.mask=H.layers.mask|6,E.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let ce=H.parent,re=N.cameras;z(N,ce);for(let he=0;he<re.length;he++)z(re[he],ce);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&H.isPerspectiveCamera&&(T={camera:H,fov:H.fov,zoom:H.zoom}),D(H,N,ce)};function D(H,j,Z){Z===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(Z.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=xs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(H){return g[H]};let k=null;function X(H,j){if(h=j.getViewerPose(l||a),m=j,h!==null){let Z=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ce=!1;Z.length!==N.cameras.length&&(N.cameras.length=0,ce=!0);for(let Ae=0;Ae<Z.length;Ae++){let He=Z[Ae],Ke=null;if(d!==null)Ke=d.getViewport(He);else{let yt=u.getViewSubImage(f,He);Ke=yt.viewport,Ae===0&&(e.setRenderTargetTextures(b,yt.colorTexture,yt.depthStencilTexture),e.setRenderTarget(b))}let Me=R[Ae];Me===void 0&&(Me=new Yt,Me.layers.enable(Ae),Me.viewport=new gt,R[Ae]=Me),Me.matrix.fromArray(He.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(He.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Ae===0&&(N.matrix.copy(Me.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ce===!0&&N.cameras.push(Me)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Ae=u.getDepthInformation(Z[0]);Ae&&Ae.isValid&&Ae.texture&&x.init(Ae,s.renderState)}if(re&&re.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Ae=0;Ae<Z.length;Ae++){let He=Z[Ae].camera;if(He){let Ke=g[He];Ke||(Ke=new Ma,g[He]=Ke);let Me=u.getCameraImage(He);Ke.sourceTexture=Me}}}}for(let Z=0;Z<v.length;Z++){let ce=M[Z],re=v[Z];ce!==null&&re!==void 0&&re.update(ce,j,l||a)}k&&k(H,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let W=new l0;W.setAnimationLoop(X),this.setAnimationLoop=function(H){k=H},this.dispose=function(){}}},s_=new Pe,v0=new Ze;v0.set(-1,0,0,0,1,0,0,0,1);function r_(i,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,xu(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,_,S,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),u(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),f(x,g),g.isMeshPhysicalMaterial&&d(x,g,b)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?c(x,g,_,S):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===ln&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===ln&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let _=e.get(g),S=_.envMap,b=_.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(v0),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,_,S){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*_,x.scale.value=S*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,_){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ln&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let _=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a_(i,e,t,n){let s={},r={};function a(_,S){let b=S.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,S){let b=s[_.id];b===void 0&&(m(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",x));let v=S.program;n.updateUBOMapping(_,v);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let S=i.createBuffer(),b=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,v),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){let S=s[_.id],b=_.uniforms,v=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,p=b.length;M<p;M++){let w=b[M];if(Array.isArray(w))for(let T=0,E=w.length;T<E;T++)h(w[T],M,T,v);else h(w,M,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,b,v){if(f(_,S,b,v)===!0){let M=_.__offset,p=_.value;if(Array.isArray(p)){let w=0;for(let T=0;T<p.length;T++){let E=p[T],I=y(E,!0);u(E,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function u(_,S,b){typeof _=="number"||typeof _=="boolean"?S[b]=_:_.isMatrix3?(S[b]=_.elements[0],S[b+1]=_.elements[1],S[b+2]=_.elements[2],S[b+3]=0,S[b+4]=_.elements[3],S[b+5]=_.elements[4],S[b+6]=_.elements[5],S[b+7]=0,S[b+8]=_.elements[6],S[b+9]=_.elements[7],S[b+10]=_.elements[8],S[b+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-b),b):_.toArray(S,b)}function f(_,S,b,v){let M=_.value,p=S+"_"+b;if(Array.isArray(M)){v[p]===void 0&&(v[p]=[]);let w=v[p],T=!1;for(let E=0;E<M.length;E++)d(M[E],w,E)===!0&&(T=!0);return T}return d(M,v,p)}function d(_,S,b){if(S[b]===void 0)return typeof _=="number"||typeof _=="boolean"?S[b]=_:ArrayBuffer.isView(_)?S[b]=_.slice():S[b]=_.clone(),!0;{let v=S[b];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return S[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(v.equals(_)===!1)return v.copy(_),!0}}return!1}function m(_){let S=_.uniforms,b=0,v=16;for(let p=0,w=S.length;p<w;p++){let T=Array.isArray(S[p])?S[p]:[S[p]];for(let E=0,I=T.length;E<I;E++){let R=T[E],N=Array.isArray(R.value)?R.value:[R.value],A=Array.isArray(S[p])||Array.isArray(R.value),U=b;for(let P=0,G=N.length;P<G;P++){let z=N[P],D=y(z,A),k=b%v,X=k%D.boundary,W=k+X;b+=X,W!==0&&v-W<D.storage&&(b+=v-W),P===0&&(U=b),b+=D.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((b-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let M=b%v;return M>0&&(b+=v-M),_.__size=b,_.__cache={},this}function y(_,S){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function x(_){let S=_.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function c_(){return mi===null&&(mi=new Qn(o_,16,16,is,kn),mi.name="DFG_LUT",mi.minFilter=Dt,mi.magFilter=Dt,mi.wrapS=Gn,mi.wrapT=Gn,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var wl=class{constructor(e={}){let{canvas:t=Pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=In}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=d,x=new Set([Gc,Hc,zc]),g=new Set([In,ei,Dr,Is,kc,Bc]),_=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},v=null,M=null,p=[],w=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,R=null,N=null,A=null,U=null;this._outputColorSpace=et;let B=0,P=0,G=null,z=-1,D=null,k=new gt,X=new gt,W=null,H=new ve(0),j=0,Z=t.width,ce=t.height,re=1,he=null,Oe=null,Ae=new gt(0,0,Z,ce),He=new gt(0,0,Z,ce),Ke=!1,Me=new ci,yt=new dc,Qe=!1,zt=!1,Mt=new Pe,Tn=new F,Y=new gt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Ne(){return G===null?re:1}let q=n;function We(L,K){return t.getContext(L,K)}let Ve,Te,le,nt,Re,ke,O,C,J,oe,te,ue,fe,ne,se,me,V,ae,ie,be,ge,xe,Ge;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Se,!1),q===null){let K="webgl2";if(q=We(K,L),q===null)throw We(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(L){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ye("WebGLRenderer: "+L.message),L}function rt(){Ve=new v2(q),Ve.init(),ge=new t_(q,Ve),Te=new c2(q,Ve,e,ge),le=new Qv(q,Ve),Te.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),N=q.createFramebuffer(),A=q.createFramebuffer(),U=q.createFramebuffer(),nt=new M2(q),Re=new Bv,ke=new e_(q,Ve,le,Re,Te,ge,nt),O=new b2(E),C=new w1(q),xe=new a2(q,C),J=new _2(q,C,nt,xe),oe=new w2(q,J,C,xe,nt),ae=new S2(q,Te,ke),se=new l2(Re),te=new kv(E,O,Ve,Te,xe,se),ue=new r_(E,Re),fe=new Hv,ne=new jv(Ve),V=new r2(E,O,le,oe,m,c),me=new $v(E,oe,Te),Ge=new a_(q,nt,Te,le),ie=new o2(q,Ve,nt),be=new y2(q,Ve,nt),nt.programs=te.programs,E.capabilities=Te,E.extensions=Ve,E.properties=Re,E.renderLists=fe,E.shadowMap=me,E.state=le,E.info=nt}y!==In&&(T=new T2(y,t.width,t.height,o,s,r));let pe=new Fu(E,q);this.xr=pe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let L=Ve.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ve.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(L){L!==void 0&&(re=L,this.setSize(Z,ce,!1))},this.getSize=function(L){return L.set(Z,ce)},this.setSize=function(L,K,ee=!0){if(pe.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=L,ce=K,t.width=Math.floor(L*re),t.height=Math.floor(K*re),ee===!0&&(t.style.width=L+"px",t.style.height=K+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(Z*re,ce*re).floor()},this.setDrawingBufferSize=function(L,K,ee){Z=L,ce=K,re=ee,t.width=Math.floor(L*ee),t.height=Math.floor(K*ee),this.setViewport(0,0,L,K)},this.setEffects=function(L){if(y===In){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let K=0;K<L.length;K++)if(L[K].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(k)},this.getViewport=function(L){return L.copy(Ae)},this.setViewport=function(L,K,ee,$){L.isVector4?Ae.set(L.x,L.y,L.z,L.w):Ae.set(L,K,ee,$),le.viewport(k.copy(Ae).multiplyScalar(Ne()).round())},this.getScissor=function(L){return L.copy(He)},this.setScissor=function(L,K,ee,$){L.isVector4?He.set(L.x,L.y,L.z,L.w):He.set(L,K,ee,$),le.scissor(X.copy(He).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(L){le.setScissorTest(Ke=L)},this.setOpaqueSort=function(L){he=L},this.setTransparentSort=function(L){Oe=L},this.getClearColor=function(L){return L.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(L=!0,K=!0,ee=!0){let $=0;if(L){let Q=!1;if(G!==null){let ye=G.texture.format;Q=x.has(ye)}if(Q){let ye=G.texture.type,Ce=g.has(ye),_e=V.getClearColor(),Ee=V.getClearAlpha(),Fe=_e.r,$e=_e.g,ut=_e.b;Ce?(_[0]=Fe,_[1]=$e,_[2]=ut,_[3]=Ee,q.clearBufferuiv(q.COLOR,0,_)):(S[0]=Fe,S[1]=$e,S[2]=ut,S[3]=Ee,q.clearBufferiv(q.COLOR,0,S))}else $|=q.COLOR_BUFFER_BIT}K&&($|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&($|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&q.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),V.dispose(),fe.dispose(),ne.dispose(),ke.dispose(),Re.dispose(),O.dispose(),oe.dispose(),J.dispose(),xe.dispose(),Ge.dispose(),te.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Wf),pe.removeEventListener("sessionend",qf),os.stop()};function qe(L){L.preventDefault(),la("WebGLRenderer: Context Lost."),I=!0}function it(){la("WebGLRenderer: Context Restored."),I=!1;let L=nt.autoReset,K=me.enabled,ee=me.autoUpdate,$=me.needsUpdate,Q=me.type;rt(),nt.autoReset=L,me.enabled=K,me.autoUpdate=ee,me.needsUpdate=$,me.type=Q}function Se(L){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function St(L){let K=L.target;K.removeEventListener("dispose",St),tn(K)}function tn(L){Hi(L),Re.remove(L)}function Hi(L){let K=Re.get(L).programs;K!==void 0&&(K.forEach(function(ee){te.releaseProgram(ee)}),L.isShaderMaterial&&te.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,ee,$,Q,ye){K===null&&(K=Le);let Ce=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,_e=jm(L,K,ee,$,Q);le.setMaterial($,Ce);let Ee=ee.index,Fe=1;if($.wireframe===!0){if(Ee=J.getWireframeAttribute(ee),Ee===void 0)return;Fe=2}let $e=ee.drawRange,ut=ee.attributes.position,De=$e.start*Fe,ft=($e.start+$e.count)*Fe;ye!==null&&(De=Math.max(De,ye.start*Fe),ft=Math.min(ft,(ye.start+ye.count)*Fe)),Ee!==null?(De=Math.max(De,0),ft=Math.min(ft,Ee.count)):ut!=null&&(De=Math.max(De,0),ft=Math.min(ft,ut.count));let jt=ft-De;if(jt<0||jt===1/0)return;xe.setup(Q,$,_e,ee,Ee);let Pt,At=ie;if(Ee!==null&&(Pt=C.get(Ee),At=be,At.setIndex(Pt)),Q.isMesh)$.wireframe===!0?(le.setLineWidth($.wireframeLinewidth*Ne()),At.setMode(q.LINES)):At.setMode(q.TRIANGLES);else if(Q.isLine){let un=$.linewidth;un===void 0&&(un=1),le.setLineWidth(un*Ne()),Q.isLineSegments?At.setMode(q.LINES):Q.isLineLoop?At.setMode(q.LINE_LOOP):At.setMode(q.LINE_STRIP)}else Q.isPoints?At.setMode(q.POINTS):Q.isSprite&&At.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))At.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let un=Q._multiDrawStarts,Ie=Q._multiDrawCounts,_n=Q._multiDrawCount,xt=Ee?C.get(Ee).bytesPerElement:1,cs=Re.get($).currentProgram.getUniforms();for(let fn=0;fn<_n;fn++)cs.setValue(q,"_gl_DrawID",fn),At.render(un[fn]/xt,Ie[fn])}else if(Q.isInstancedMesh)At.renderInstances(De,jt,Q.count);else if(ee.isInstancedBufferGeometry){let un=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ie=Math.min(ee.instanceCount,un);At.renderInstances(De,jt,Ie)}else At.render(De,jt)};function Vf(L,K,ee,$){R!==null&&L.isNodeMaterial&&R.setObject($,L),Qe===!0&&se.setState(L,ee,!1),L.transparent===!0&&L.side===wt&&L.forceSinglePass===!1?(L.side=ln,L.needsUpdate=!0,Wr(L,K,$),L.side=di,L.needsUpdate=!0,Wr(L,K,$),L.side=wt):Wr(L,K,$)}this.compile=function(L,K,ee=null){ee===null&&(ee=L),R!==null&&R.renderStart(L,K,ee),M=ne.get(ee),M.init(K),w.push(M),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),L!==ee&&L.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),zt=this.localClippingEnabled,Qe=se.init(this.clippingPlanes,zt),Qe===!0&&se.setGlobalState(this.clippingPlanes,K),R!==null&&me.render(M.state.shadowsArray,ee,K);let $=new Set;return L.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ye=Q.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){let _e=ye[Ce];Vf(_e,ee,K,Q),$.add(_e)}else Vf(ye,ee,K,Q),$.add(ye)}),M=w.pop(),R!==null&&R.renderEnd(),$},this.compileAsync=function(L,K,ee=null){let $=this.compile(L,K,ee);return new Promise(Q=>{function ye(){if($.forEach(function(Ce){let Ee=Re.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&$.delete(Ce)}),$.size===0){Q(L);return}setTimeout(ye,10)}Ve.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Jl=null;function qm(L){Jl&&Jl(L)}function Wf(){os.stop()}function qf(){os.start()}let os=new l0;os.setAnimationLoop(qm),typeof self!="undefined"&&os.setContext(self),this.setAnimationLoop=function(L){Jl=L,pe.setAnimationLoop(L),L===null?os.stop():os.start()},pe.addEventListener("sessionstart",Wf),pe.addEventListener("sessionend",qf),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;R!==null&&R.renderStart(L,K);let ee=pe.enabled===!0&&pe.isPresenting===!0,$=T!==null&&(G===null||ee)&&T.begin(E,G);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(K),K=pe.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,K,G),M=ne.get(L,w.length),M.init(K),M.state.textureUnits=ke.getTextureUnits(),w.push(M),Mt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?yt.setFromArrayCamera(K):Me.setFromProjectionMatrix(Mt,Vn,K.reversedDepth),zt=this.localClippingEnabled,Qe=se.init(this.clippingPlanes,zt),v=fe.get(L,p.length),v.init(),p.push(v),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ce=E.xr.getDepthSensingMesh();Ce!==null&&Zl(Ce,K,-1/0,E.sortObjects)}Zl(L,K,0,E.sortObjects),v.finish(),R!==null&&R.updateLights(M.state.lightsArray),E.sortObjects===!0&&v.sort(he,Oe),Xe=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Xe&&V.addToRenderList(v,L),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&se.beginShadows();let Q=M.state.shadowsArray;if(me.render(Q,L,K),Qe===!0&&se.endShadows(),($&&T.hasRenderPass())===!1){let Ce=v.opaque,_e=v.transmissive;if(M.setupLights(),K.isArrayCamera){let Ee=K.cameras;if(_e.length>0)for(let Fe=0,$e=Ee.length;Fe<$e;Fe++){let ut=Ee[Fe];jf(Ce,_e,L,ut)}Xe&&V.render(L);for(let Fe=0,$e=Ee.length;Fe<$e;Fe++){let ut=Ee[Fe];Xf(v,L,ut,ut.viewport)}}else _e.length>0&&jf(Ce,_e,L,K),Xe&&V.render(L),Xf(v,L,K)}G!==null&&P===0&&(ke.updateMultisampleRenderTarget(G),ke.updateRenderTargetMipmap(G)),$&&T.end(E),L.isScene===!0&&L.onAfterRender(E,L,K),xe.resetDefaultState(),z=-1,D=null,w.pop(),w.length>0?(M=w[w.length-1],ke.setTextureUnits(M.state.textureUnits),Qe===!0&&se.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?v=p[p.length-1]:v=null,R!==null&&R.renderEnd()};function Zl(L,K,ee,$){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)ee=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){let Ce=K.isArrayCamera?yt:Me;if(!L.frustumCulled||L.intersectsFrustum(Ce)){$&&Y.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Mt);let _e=oe.update(L),Ee=L.material;Ee.visible&&v.push(L,_e,Ee,ee,Y.z,null,K)}}else if(L.isMesh||L.isLine||L.isPoints){let Ce=K.isArrayCamera?yt:Me;if(!L.frustumCulled||L.intersectsFrustum(Ce)){let _e=oe.update(L),Ee=L.material;if($&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Y.copy(L.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Y.copy(_e.boundingSphere.center)),Y.applyMatrix4(L.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ee)){let Fe=_e.groups;for(let $e=0,ut=Fe.length;$e<ut;$e++){let De=Fe[$e],ft=Ee[De.materialIndex];ft&&ft.visible&&v.push(L,_e,ft,ee,Y.z,De,K)}}else Ee.visible&&v.push(L,_e,Ee,ee,Y.z,null,K)}}}let ye=L.children;for(let Ce=0,_e=ye.length;Ce<_e;Ce++)Zl(ye[Ce],K,ee,$)}function Xf(L,K,ee,$){let{opaque:Q,transmissive:ye,transparent:Ce}=L;M.setupLightsView(ee),Qe===!0&&se.setGlobalState(E.clippingPlanes,ee),$&&le.viewport(k.copy($)),Q.length>0&&So(Q,K,ee),ye.length>0&&So(ye,K,ee),Ce.length>0&&So(Ce,K,ee),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function jf(L,K,ee,$){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let De=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new wn(1,1,{generateMipmaps:!0,type:De?kn:In,minFilter:xn,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let ye=M.state.transmissionRenderTarget[$.id],Ce=$.viewport||k;ye.setSize(Ce.z*E.transmissionResolutionScale,Ce.w*E.transmissionResolutionScale);let _e=E.getRenderTarget(),Ee=E.getActiveCubeFace(),Fe=E.getActiveMipmapLevel();E.setRenderTarget(ye),E.getClearColor(H),j=E.getClearAlpha(),j<1&&E.setClearColor(16777215,.5),E.clear(),Xe&&V.render(ee);let $e=E.toneMapping;E.toneMapping=pi;let ut=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),Qe===!0&&se.setGlobalState(E.clippingPlanes,$),So(L,ee,$),ke.updateMultisampleRenderTarget(ye),ke.updateRenderTargetMipmap(ye),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ft=0,jt=K.length;ft<jt;ft++){let Pt=K[ft],{object:At,geometry:un,material:Ie,group:_n}=Pt;if(Ie.side===wt&&At.layers.test($.layers)){let xt=Ie.side;Ie.side=ln,Ie.needsUpdate=!0,Kf(At,ee,$,un,Ie,_n),Ie.side=xt,Ie.needsUpdate=!0,De=!0}}De===!0&&(ke.updateMultisampleRenderTarget(ye),ke.updateRenderTargetMipmap(ye))}E.setRenderTarget(_e,Ee,Fe),E.setClearColor(H,j),ut!==void 0&&($.viewport=ut),E.toneMapping=$e}function So(L,K,ee){let $=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,ye=L.length;Q<ye;Q++){let Ce=L[Q],{object:_e,geometry:Ee,group:Fe}=Ce,$e=Ce.material;$e.allowOverride===!0&&$!==null&&($e=$),_e.layers.test(ee.layers)&&Kf(_e,K,ee,Ee,$e,Fe)}}function Kf(L,K,ee,$,Q,ye){R!==null&&Q.isNodeMaterial&&R.setObject(L,Q),L.onBeforeRender(E,K,ee,$,Q,ye),L.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Q.onBeforeRender(E,K,ee,$,L,ye),Q.transparent===!0&&Q.side===wt&&Q.forceSinglePass===!1?(Q.side=ln,Q.needsUpdate=!0,E.renderBufferDirect(ee,K,$,Q,L,ye),Q.side=di,Q.needsUpdate=!0,E.renderBufferDirect(ee,K,$,Q,L,ye),Q.side=wt):E.renderBufferDirect(ee,K,$,Q,L,ye),L.onAfterRender(E,K,ee,$,Q,ye)}function Yf(L){let K=0;for(let ee of L)ee.texture!==null&&K++;return K}function Wr(L,K,ee){K.isScene!==!0&&(K=Le);let $=Re.get(L),Q=M.state.lights,ye=M.state.shadowsArray,Ce=Q.state.version,_e=te.getParameters(L,Q.state,ye,K,ee,M.state.lightProbeGridArray),Ee=te.getProgramCacheKey(_e),Fe=$.programs;$.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?K.environment:null,$.fog=K.fog;let $e=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;$.envMap=O.get(L.envMap||$.environment,$e),$.envMapRotation=$.environment!==null&&L.envMap===null?K.environmentRotation:L.envMapRotation,Fe===void 0&&(L.addEventListener("dispose",St),Fe=new Map,$.programs=Fe,$.programVariants=new Map);let ut=Fe.get(Ee);if(ut!==void 0){if($.currentProgram===ut&&$.lightsStateVersion===Ce)return Zf(L,_e),ut}else _e.uniforms=te.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,ee,_e),L.onBeforeCompile(_e,E),ut=te.acquireProgram(_e,Ee),Fe.set(Ee,ut),$.uniforms=_e.uniforms;let De=$.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(De.clippingPlanes=se.uniform),Zf(L,_e),$.needsLights=Ym(L),$.lightsStateVersion=Ce,$.needsLights&&(De.ambientLightColor.value=Q.state.ambient,De.lightProbe.value=Q.state.probe,De.sunLights.value=Q.state.sun,De.sunLightShadows.value=Q.state.sunShadow,De.directionalLights.value=Q.state.directional,De.directionalLightShadows.value=Q.state.directionalShadow,De.spotLights.value=Q.state.spot,De.spotLightShadows.value=Q.state.spotShadow,De.rectAreaLights.value=Q.state.rectArea,De.ltc_1.value=Q.state.rectAreaLTC1,De.ltc_2.value=Q.state.rectAreaLTC2,De.pointLights.value=Q.state.point,De.pointLightShadows.value=Q.state.pointShadow,De.hemisphereLights.value=Q.state.hemi,De.sunShadowMatrix.value=Q.state.sunShadowMatrix,De.sunShadowCascade.value=Q.state.sunShadowCascade,De.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,De.spotLightMatrix.value=Q.state.spotLightMatrix,De.spotLightMap.value=Q.state.spotLightMap,De.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=Yf(M.state.lightProbeGridArray),$.currentProgram=ut,$.uniformsList=null,ut}function Xm(L,K,ee,$,Q){let ye=Re.get(L),Ce=ye.currentProgram.id+","+$+","+Q,_e=ye.programVariants.get(Ce);return _e===void 0?(_e=Wr(L,K,ee),ye.programVariants.set(Ce,_e)):(ye.currentProgram=_e,ye.uniformsList=null,ye.outputColorSpace=$,ye.toneMapping=Q),_e}function Jf(L){if(L.uniformsList===null){let K=L.currentProgram.getUniforms();L.uniformsList=Nr.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function Zf(L,K){let ee=Re.get(L);ee.outputColorSpace=K.outputColorSpace,ee.batching=K.batching,ee.batchingColor=K.batchingColor,ee.instancing=K.instancing,ee.instancingColor=K.instancingColor,ee.instancingMorph=K.instancingMorph,ee.skinning=K.skinning,ee.morphTargets=K.morphTargets,ee.morphNormals=K.morphNormals,ee.morphColors=K.morphColors,ee.morphTargetsCount=K.morphTargetsCount,ee.numClippingPlanes=K.numClippingPlanes,ee.numIntersection=K.numClipIntersection,ee.vertexAlphas=K.vertexAlphas,ee.vertexTangents=K.vertexTangents,ee.toneMapping=K.toneMapping}function jm(L,K,ee,$,Q){K.isScene!==!0&&(K=Le),ke.resetTextureUnits();let ye=K.fog,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?K.environment:null,_e=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ot.workingColorSpace,Ee=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Fe=O.get($.envMap||Ce,Ee),$e=$.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ut=!!ee.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),De=!!ee.morphAttributes.position,ft=!!ee.morphAttributes.normal,jt=!!ee.morphAttributes.color,Pt=pi;$.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Pt=E.toneMapping);let At=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,un=At!==void 0?At.length:0,Ie=Re.get($),_n=M.state.lights;if(Qe===!0&&(zt===!0||L!==D)){let Ut=L===D&&$.id===z;se.setState($,L,Ut)}let xt=!1,cs=!1;$.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==_n.state.version||Q.isBatchedMesh&&Ie.batching===!1||!Q.isBatchedMesh&&Ie.batching===!0||Q.isBatchedMesh&&Ie.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ie.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ie.instancing===!1||!Q.isInstancedMesh&&Ie.instancing===!0||Q.isSkinnedMesh&&Ie.skinning===!1||!Q.isSkinnedMesh&&Ie.skinning===!0||Q.isInstancedMesh&&Ie.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ie.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ie.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ie.instancingMorph===!1&&Q.morphTexture!==null||Ie.envMap!==Fe||$.fog===!0&&Ie.fog!==ye||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==se.numPlanes||Ie.numIntersection!==se.numIntersection)||Ie.vertexAlphas!==$e||Ie.vertexTangents!==ut||Ie.morphTargets!==De||Ie.morphNormals!==ft||Ie.morphColors!==jt||Ie.morphTargetsCount!==un||Ie.numLightProbeGrids!==Yf(M.state.lightProbeGridArray)?xt=!0:(Ie.outputColorSpace!==_e||Ie.toneMapping!==Pt)&&(cs=!0):(xt=!0,Ie.__version=$.version);let fn=Ie.currentProgram;(xt===!0||cs===!0)&&(fn=cs===!0?Xm($,K,Q,_e,Pt):Wr($,K,Q),R&&$.isNodeMaterial&&R.onUpdateProgram($,fn,Ie));let wo=!1,Gi=!1,ls=!1,mt=fn.getUniforms(),on=Ie.uniforms;if(le.useProgram(fn.program)&&(wo=!0,Gi=!0,ls=!0),$.id!==z&&(z=$.id,Gi=!0),wo||D!==L){le.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),mt.setValue(q,"projectionMatrix",L.projectionMatrix),mt.setValue(q,"viewMatrix",L.matrixWorldInverse);let nn=mt.map.cameraPosition;nn!==void 0&&nn.setValue(q,Tn.setFromMatrixPosition(L.matrixWorld)),Te.logarithmicDepthBuffer&&mt.setValue(q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&mt.setValue(q,"isOrthographic",L.isOrthographicCamera===!0),D!==L&&(D=L,Gi=!0,ls=!0)}if(Ie.needsLights&&(_n.state.sunShadowMap.length>0&&mt.setValue(q,"sunShadowMap",_n.state.sunShadowMap,ke),_n.state.directionalShadowMap.length>0&&mt.setValue(q,"directionalShadowMap",_n.state.directionalShadowMap,ke),_n.state.spotShadowMap.length>0&&mt.setValue(q,"spotShadowMap",_n.state.spotShadowMap,ke),_n.state.pointShadowMap.length>0&&mt.setValue(q,"pointShadowMap",_n.state.pointShadowMap,ke)),Q.isSkinnedMesh){mt.setOptional(q,Q,"bindMatrix"),mt.setOptional(q,Q,"bindMatrixInverse");let Ut=Q.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),mt.setValue(q,"boneTexture",Ut.boneTexture,ke))}Q.isBatchedMesh&&(mt.setOptional(q,Q,"batchingTexture"),mt.setValue(q,"batchingTexture",Q._matricesTexture,ke),mt.setOptional(q,Q,"batchingIdTexture"),mt.setValue(q,"batchingIdTexture",Q._indirectTexture,ke),mt.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&mt.setValue(q,"batchingColorTexture",Q._colorsTexture,ke));let Kn=ee.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&ae.update(Q,ee,fn),(Gi||Ie.receiveShadow!==Q.receiveShadow)&&(Ie.receiveShadow=Q.receiveShadow,mt.setValue(q,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&K.environment!==null&&(on.envMapIntensity.value=K.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=c_()),Gi){if(mt.setValue(q,"toneMappingExposure",E.toneMappingExposure),Ie.needsLights&&Km(on,ls),ye&&$.fog===!0&&ue.refreshFogUniforms(on,ye),ue.refreshMaterialUniforms(on,$,re,ce,M.state.transmissionRenderTarget[L.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Ut=b,nn=0;for(let vi of M.state.lightProbeGridArray)vi.texture!==null&&(Ut.textures[nn]=vi.texture,Ut.min[nn]=vi.boundingBox.min,Ut.max[nn]=vi.boundingBox.max,Ut.resolution[nn]=vi.resolution,nn++);for(let vi in Ut)Ut[vi].length=nn;on.probesSH.value=Ut.textures,on.probesMin.value=Ut.min,on.probesMax.value=Ut.max,on.probesResolution.value=Ut.resolution}Nr.upload(q,Jf(Ie),on,ke)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Nr.upload(q,Jf(Ie),on,ke),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&mt.setValue(q,"center",Q.center),mt.setValue(q,"modelViewMatrix",Q.modelViewMatrix),mt.setValue(q,"normalMatrix",Q.normalMatrix),mt.setValue(q,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let Ut=$.uniformsGroups;for(let nn=0,vi=Ut.length;nn<vi;nn++){let Qf=Ut[nn];Ge.update(Qf,fn),Ge.bind(Qf,fn)}}return fn}function Km(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.sunLights.needsUpdate=K,L.sunLightShadows.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function Ym(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(L,K,ee){let $=Re.get(L);$.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Re.get(L.texture).__webglTexture=K,Re.get(L.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ee,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,K){let ee=Re.get(L);ee.__webglFramebuffer=K,ee.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(L,K=0,ee=0){G=L,B=K,P=ee;let $=null,Q=!1,ye=!1;if(L){let _e=Re.get(L);if(_e.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(q.FRAMEBUFFER,_e.__webglFramebuffer),k.copy(L.viewport),X.copy(L.scissor),W=L.scissorTest,le.viewport(k),le.scissor(X),le.setScissorTest(W),z=-1;return}else if(_e.__webglFramebuffer===void 0)ke.setupRenderTarget(L);else if(_e.__hasExternalTextures)ke.rebindTextures(L,Re.get(L.texture).__webglTexture,Re.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let $e=L.depthTexture;if(_e.__boundDepthTexture!==$e){if($e!==null&&Re.has($e)&&(L.width!==$e.image.width||L.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(L)}}let Ee=L.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let Fe=Re.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Fe[K])?$=Fe[K][ee]:$=Fe[K],Q=!0):L.samples>0&&ke.useMultisampledRTT(L)===!1?$=Re.get(L).__webglMultisampledFramebuffer:Array.isArray(Fe)?$=Fe[ee]:$=Fe,k.copy(L.viewport),X.copy(L.scissor),W=L.scissorTest}else k.copy(Ae).multiplyScalar(re).floor(),X.copy(He).multiplyScalar(re).floor(),W=Ke;if(ee!==0&&($=N),le.bindFramebuffer(q.FRAMEBUFFER,$)&&le.drawBuffers(L,$),le.viewport(k),le.scissor(X),le.setScissorTest(W),Q){let _e=Re.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+K,_e.__webglTexture,ee)}else if(ye){let _e=K;for(let Ee=0;Ee<L.textures.length;Ee++){let Fe=Re.get(L.textures[Ee]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ee,Fe.__webglTexture,ee,_e)}}else if(L!==null&&ee!==0){let _e=Re.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,_e.__webglTexture,ee)}z=-1};function $f(L){let K=Re.get(L);return(K.__readFormat!==L.format||K.__readType!==L.type)&&(K.__readFormat=L.format,K.__readType=L.type,K.__formatReadable=Te.textureFormatReadable(L.format),K.__typeReadable=Te.textureTypeReadable(L.type)),K}this.readRenderTargetPixels=function(L,K,ee,$,Q,ye,Ce,_e=0){if(!(L&&L.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Re.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){le.bindFramebuffer(q.FRAMEBUFFER,Ee);try{let Fe=L.textures[_e],$e=Fe.format,ut=Fe.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+_e);let De=$f(Fe);if(De.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-$&&ee>=0&&ee<=L.height-Q&&q.readPixels(K,ee,$,Q,ge.convert($e),ge.convert(ut),ye)}finally{let Fe=G!==null?Re.get(G).__webglFramebuffer:null;le.bindFramebuffer(q.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(L,K,ee,$,Q,ye,Ce,_e=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Re.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(K>=0&&K<=L.width-$&&ee>=0&&ee<=L.height-Q){le.bindFramebuffer(q.FRAMEBUFFER,Ee);let Fe=L.textures[_e],$e=Fe.format,ut=Fe.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+_e);let De=$f(Fe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ft),q.bufferData(q.PIXEL_PACK_BUFFER,ye.byteLength,q.STREAM_READ),q.readPixels(K,ee,$,Q,ge.convert($e),ge.convert(ut),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let jt=G!==null?Re.get(G).__webglFramebuffer:null;le.bindFramebuffer(q.FRAMEBUFFER,jt);let Pt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Ip(q,Pt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ft),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ye),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(ft),q.deleteSync(Pt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,K=null,ee=0){let $=Math.pow(2,-ee),Q=Math.floor(L.image.width*$),ye=Math.floor(L.image.height*$),Ce=K!==null?K.x:0,_e=K!==null?K.y:0;ke.setTexture2D(L,0),q.copyTexSubImage2D(q.TEXTURE_2D,ee,0,0,Ce,_e,Q,ye),le.unbindTexture()},this.copyTextureToTexture=function(L,K,ee=null,$=null,Q=0,ye=0){let Ce,_e,Ee,Fe,$e,ut,De,ft,jt,Pt=L.isCompressedTexture?L.mipmaps[ye]:L.image;if(ee!==null)Ce=ee.max.x-ee.min.x,_e=ee.max.y-ee.min.y,Ee=ee.isBox3?ee.max.z-ee.min.z:1,Fe=ee.min.x,$e=ee.min.y,ut=ee.isBox3?ee.min.z:0;else{let mt=Math.pow(2,-Q);Ce=Math.floor(Pt.width*mt),_e=Math.floor(Pt.height*mt),L.isDataArrayTexture?Ee=Pt.depth:L.isData3DTexture?Ee=Math.floor(Pt.depth*mt):Ee=1,Fe=0,$e=0,ut=0}$!==null?(De=$.x,ft=$.y,jt=$.z):(De=0,ft=0,jt=0);let At=ge.convert(K.format),un=ge.convert(K.type),Ie;K.isData3DTexture?(ke.setTexture3D(K,0),Ie=q.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ke.setTexture2DArray(K,0),Ie=q.TEXTURE_2D_ARRAY):(ke.setTexture2D(K,0),Ie=q.TEXTURE_2D),le.activeTexture(q.TEXTURE0),le.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,K.flipY),le.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),le.pixelStorei(q.UNPACK_ALIGNMENT,K.unpackAlignment);let _n=le.getParameter(q.UNPACK_ROW_LENGTH),xt=le.getParameter(q.UNPACK_IMAGE_HEIGHT),cs=le.getParameter(q.UNPACK_SKIP_PIXELS),fn=le.getParameter(q.UNPACK_SKIP_ROWS),wo=le.getParameter(q.UNPACK_SKIP_IMAGES);le.pixelStorei(q.UNPACK_ROW_LENGTH,Pt.width),le.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Pt.height),le.pixelStorei(q.UNPACK_SKIP_PIXELS,Fe),le.pixelStorei(q.UNPACK_SKIP_ROWS,$e),le.pixelStorei(q.UNPACK_SKIP_IMAGES,ut);let Gi=L.isDataArrayTexture||L.isData3DTexture,ls=K.isDataArrayTexture||K.isData3DTexture;if(L.isDepthTexture){let mt=Re.get(L),on=Re.get(K),Kn=Re.get(mt.__renderTarget),Ut=Re.get(on.__renderTarget);le.bindFramebuffer(q.READ_FRAMEBUFFER,Kn.__webglFramebuffer),le.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let nn=0;nn<Ee;nn++)Gi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Re.get(L).__webglTexture,Q,ut+nn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Re.get(K).__webglTexture,ye,jt+nn)),q.blitFramebuffer(Fe,$e,Fe+Ce,$e+_e,De,ft,De+Ce,ft+_e,q.DEPTH_BUFFER_BIT,q.NEAREST);le.bindFramebuffer(q.READ_FRAMEBUFFER,null),le.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||L.isRenderTargetTexture||Re.has(L)){let mt=Re.get(L),on=Re.get(K);le.bindFramebuffer(q.READ_FRAMEBUFFER,A),le.bindFramebuffer(q.DRAW_FRAMEBUFFER,U);for(let Kn=0;Kn<Ee;Kn++)Gi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,mt.__webglTexture,Q,ut+Kn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,mt.__webglTexture,Q),ls?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,on.__webglTexture,ye,jt+Kn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,on.__webglTexture,ye),Q!==0?q.blitFramebuffer(Fe,$e,Fe+Ce,$e+_e,De,ft,De+Ce,ft+_e,q.COLOR_BUFFER_BIT,q.NEAREST):ls?q.copyTexSubImage3D(Ie,ye,De,ft,jt+Kn,Fe,$e,Ce,_e):q.copyTexSubImage2D(Ie,ye,De,ft,Fe,$e,Ce,_e);le.bindFramebuffer(q.READ_FRAMEBUFFER,null),le.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ls?L.isDataTexture||L.isData3DTexture?q.texSubImage3D(Ie,ye,De,ft,jt,Ce,_e,Ee,At,un,Pt.data):K.isCompressedArrayTexture?q.compressedTexSubImage3D(Ie,ye,De,ft,jt,Ce,_e,Ee,At,Pt.data):q.texSubImage3D(Ie,ye,De,ft,jt,Ce,_e,Ee,At,un,Pt):L.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ye,De,ft,Ce,_e,At,un,Pt.data):L.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ye,De,ft,Pt.width,Pt.height,At,Pt.data):q.texSubImage2D(q.TEXTURE_2D,ye,De,ft,Ce,_e,At,un,Pt);le.pixelStorei(q.UNPACK_ROW_LENGTH,_n),le.pixelStorei(q.UNPACK_IMAGE_HEIGHT,xt),le.pixelStorei(q.UNPACK_SKIP_PIXELS,cs),le.pixelStorei(q.UNPACK_SKIP_ROWS,fn),le.pixelStorei(q.UNPACK_SKIP_IMAGES,wo),ye===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&q.generateMipmap(Ie),le.unbindTexture()},this.initRenderTarget=function(L){Re.get(L).__webglFramebuffer===void 0&&ke.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ke.setTextureCube(L,0):L.isData3DTexture?ke.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ke.setTexture2DArray(L,0):ke.setTexture2D(L,0),le.unbindTexture()},this.resetState=function(){B=0,P=0,G=null,le.reset(),xe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function vn(i,e,t){let n=new Ht;i.add(n),n.name=t;let s=new Pn,r=new rn(1,1,1,10),a=new hi(1,16,12),o=new Wt,c=new F(0,1,0),l=new dt;function h(S,b={}){let v=new kt({name:S,roughness:.79,...b});return e.add(v),v}let u=h("site_parts"),f=h("night_lamp"),d=h("site_trim",{roughness:.44,metalness:.38}),m=new Map;function y(S,b,v){let M=S.uuid+b.uuid;m.has(M)||m.set(M,{shape:S,mat:b,items:[]}),l.updateMatrix(),m.get(M).items.push([l.matrix.clone(),new ve(v)])}function x(S,b,v=0,M=0){let p=Math.cos(v),w=Math.sin(v);function T(U,B,P){return new F(S+p*U-w*B,M+P,b+p*B+w*U)}function E(U,B,P,G,z,D,k,X,W,H=0,j=0,Z=0){l.position.copy(T(P,G,z)),l.rotation.set(j,-v-H,Z,"YXZ"),l.scale.set(D,X,k),y(U,W,B)}function I(U,B,P,G,z,D,k,X=u,W=0,H=0,j=0){E(s,U,B,P,G,z,D,k,X,W,H,j)}function R(U,B,P,G,z,D,k,X=0,W=0,H=0){E(a,U,B,P,G,z,D,k,u,X,W,H)}function N(U,B,P,G,z=d){let D=T(...B),k=T(...P),X=k.clone().sub(D);l.position.lerpVectors(D,k,.5),l.scale.set(G,X.length(),G),l.quaternion.setFromUnitVectors(c,X.normalize()),y(r,z,U)}function A(U,B,P,G,z,D,k=0,X=0){E(o,16777215,B,P,G,z,1,D,U,k,X)}return{at:T,box:I,tube:N,oval:R,face:A,shape:E}}function g(S,b,v,M,p={}){let w=document.createElement("canvas");w.width=b,w.height=v;let T=w.getContext("2d");T.textAlign="center",T.textBaseline="middle",M(T);let E=new Et(w);return E.colorSpace=et,h(S,{map:E,...p})}function _(){for(let{shape:S,mat:b,items:v}of m.values()){let M=new It(S,b,v.length);v.forEach(([p,w],T)=>{M.setMatrixAt(T,p),M.setColorAt(T,w)}),M.castShadow=S!==o&&b!==f,M.receiveShadow=!0,n.add(M)}}return{root:n,metal:d,solid:u,lamp:f,frame:x,finish:_,material:h,texture:g}}var Uu=131.633,Ou=.653,Al=.13105,_0=Math.cos(Al),y0=Math.sin(Al),no=28.565,w0=i=>1.73*Math.pow(Math.max(0,1-(i/no)**2),2),M0=i=>.27+.96*Math.cos(Math.PI*.5*i/no)**2+w0(i),S0=new WeakSet;function Rl(i){i.updateWorldMatrix(!0,!0),i.traverse(e=>{var o;if(!e.isMesh||S0.has(e.geometry))return;let t=e.geometry,n=t.attributes.position,s=new F,r=e.matrixWorld.clone().invert(),a=((o=e.material)==null?void 0:o.name)==="bridge_stone";for(let c=0;c<n.count;c++){s.fromBufferAttribute(n,c).applyMatrix4(e.matrixWorld);let l=(s.x-Uu)*_0+(s.z-Ou)*y0;if(Math.abs(l)>=no)continue;let h=0;a&&l>-9&&(h=(l<0?-1.16:10.8)-(l<0?-3.72:13.65),s.x+=h*_0,s.z+=h*y0),(!a||s.y>-.9)&&(s.y+=w0(l+h)),s.applyMatrix4(r),n.setXYZ(c,s.x,s.y,s.z)}n.needsUpdate=!0,t.computeBoundingBox(),t.computeBoundingSphere(),S0.add(t)})}function E0(i,e){let t=vn(i,e,"青云桥 · 三孔石拱与西岸护石"),n=t.frame(Uu,Ou,Al),s=[],r=[];function a(b,v,M,p,w){let T=new ve(w);for(let E of[b,v,M,b,M,p])s.push(...E),r.push(T.r,T.g,T.b)}let o=[[-5.95,3.74,1.53],[4.85,5.02,1.79],[15.49,3.65,.91]];function c(b,v,M,p){let w=M0(b)-.083,T=M0(v)-.083;for(let E of[-1,1]){let I=E*9.014;a([b,M,I],[v,p,I],[v,T,I],[b,w,I],12170665);let R=E*9.126;a([b,w-.078,R],[v,T-.078,R],[v,T+.166,R],[b,w+.166,R],14341830);for(let N of[-.078,.166])a([b,w+N,R],[v,T+N,R],[v,T+N,E*8.92],[b,w+N,E*8.92],10854800)}a([b,M,-9.014],[v,p,-9.014],[v,p,9.014],[b,M,9.014],6776932)}function l(b,v){let M=Math.ceil((v-b)*2);for(let p=0;p<M;p++)c(b+(v-b)*p/M,b+(v-b)*(p+1)/M,-1.47,-1.47)}let h=-no;for(let[b,v,M]of o){l(h,b-v);let p=(w,T,E)=>{let I=w*Math.PI/31;return[b-(v+T)*Math.cos(I),-.24+(M+.24+T)*Math.sin(I),E]};for(let w=0;w<31;w++){let[T,E]=p(w,0,0),[I,R]=p(w+1,0,0);c(T,I,E,R);for(let N of[-1,1]){let A=9.043*N,U=w===15?.351:.232;a(p(w+.017,0,A),p(w+.983,0,A),p(w+.983,U,A),p(w+.017,U,A),[14736587,13946303,13420991,14473679][w%4])}}h=b+v}l(h,no);let u=new pt;u.setAttribute("position",new Je(s,3)),u.setAttribute("color",new Je(r,3)),u.computeVertexNormals();let f=t.material("qingyun_arch_granite",{roughness:.87,vertexColors:!0,side:wt}),d=new Ct(u,f);d.castShadow=d.receiveShadow=!0,d.position.set(Uu,0,Ou),d.rotation.y=-Al,t.root.add(d);let m=110310,y=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,x=new _s(.5,0),g=t.material("qingyun_rock",{roughness:.95}),_=[[95,17.55],[104.8,16.64],[114,15.56],[120.23,13.91],[123.4,13.31],[123.72,10.65]],S=t.frame(0,0);for(let b=1;b<_.length;b++){let[v,M]=_[b-1],p=_[b][0]-v,w=_[b][1]-M,T=Math.ceil(Math.hypot(p,w)*3.1);for(let E=0;E<T;E++){let I=E/T,R=.38+y()*.64,N=[11969426,9404791,11906721,7563100,10853004][Math.floor(y()*5)];S.shape(x,N,v+I*p+.53*y(),M+I*w+.76*y(),.089,R,R*.84,R*.67,g,6*y(),y(),y())}}t.finish()}function Cl(i){if(!i)return;let e=new F,t=new Pe;i.updateWorldMatrix(!0,!0),i.traverse(n=>{var o;if(!n.isMesh||n.isInstancedMesh||!["court_metal","dorm_frame","dorm_glass_light","night_lamp","facade"].includes((o=n.material)==null?void 0:o.name))return;let s=n.geometry,r=s.attributes.position;t.copy(n.matrixWorld).invert();let a=!1;for(let c=0;c<r.count;c++)e.fromBufferAttribute(r,c).applyMatrix4(n.matrixWorld),!(Math.hypot(e.x-9.45,e.z-150.9)>(e.y>18?1.8:.27))&&(e.x-=4.18,e.z-=.62,e.applyMatrix4(t),r.setXYZ(c,e.x,e.y,e.z),a=!0);a&&(r.needsUpdate=!0,s.computeBoundingBox(),s.computeBoundingSphere())})}var tt={coordinateReference:"高德 z17 像素坐标，图层与 z18 公开瓦片同源。约 1.073 米/像素。",metresPerPixel:1.0729,viewBox:[462,204,847,760],transform:{origin:[334.83172146671905,182.20415138123434],matrix:[.8953282031156687,-.015134710870715096,.015134710870715096,.8953282031156687],metresPerUnit:.9607677852073636,worldOrigin:[672,437]},nodes:{NXW:[480,279],NX1:[911.5,232.7],NX2:[978,245.8],NXE:[1300,299.7],N1:[903,273],N2:[970.8,278.5],NW:[893,315],NE:[958.6,326.2],QW:[876,399],QE:[943.4,395.6],Q1:[1057.5,417],Q2:[1150.1,434],Q3:[1243.8,449.3],WE:[803,291.5],WI:[782.5,376.8],RN:[1256,381.1],EXN:[1237.7,481.2],PL:[1217.45,589.1],EXS:[1198.8,689],EX7:[1186.7,743.3],EX8:[1184.5,790.6],EXEND:[1177,910.1],WTN:[700.2,388.2],WTW:[623.3,376],WTG:[553,338],WT1:[685,461.6],WK1:[724.5,534.5],WK2:[749,565.5],WK3:[736.4,640.7],WK4:[598,627.5],JN:[894.18,415.59],JS:[882.73,461.04],AN:[940.8,414.54],AS:[924.64,469.81],Gov:[880.9,477.2],Lib:[984.2,568.15],LS:[885,630],CW:[1026,582.4],CE:[1079,590.3],CT:[1083.7,604.7],TN:[1130.1,547.6],TQ:[1125.1,578],TD:[1081.65,614.1],TD2:[1078.6,675.7],TD3:[1110.4,744.9],TD4:[1104.4,775.6],TD5:[1095.4,827.2],LumingTurn:[1088.864,852.698],LumingApron:[1072.94,849.26],TD6:[1078.2,894.3],Canteen:[1056.25,671.28],Shop:[1074.8,695],Clinic:[1069.6,721.5],WP:[812,656],GN:[878.7,670.8],GE:[927,670.4],TRN:[940.4,711.6],TRM:[924.8,787.5],TRS:[911.5,862.5],GB:[1023,728],DM:[1007.8,806.4],DS:[992.65,878],SG:[988.8,902],SX:[984,918],SE:[1080,952],S1:[1090.5,918.5],SXW:[460,709],SXE:[1255,1012],SP:[805,828.5],SWP:[752.5,799.8],WPC:[726.3,690],HYW:[773.5,697.6],HYS:[752.9,782.6],SE7:[1128.8,735.3],SE8:[1130,780.4],SE10:[1117,826.3],SC:[1066.65,736.3],ShopDoor:[1083,695],ClinicDoor:[1078,721],NE0:[966,300],NTeach:[1162.2,366.6],NEEXT:[1249,295.6],JX:[896.84,407.1],AX:[931.7,414.2],ASX:[918.35,485.4],LibW:[806.5,525.9],T12N:[1070,347.6],NErow:[1183.8,336.7],NEspur:[1187.6,310.5],TW:[1041.8,414.1],T4W:[1037.8,433.5],T4E:[1146.67,453.4],EXM:[1228.1,531.8],PX:[1208.2,640.4],EX10:[1198.6,838.2],EH:[1094.7,901.6],E5N:[1233.72,480.45],E5S:[1221.6,530.4],CP:[1089.7,574.3],PE:[1117.8,620.36],WRN:[764,623],WRW:[750.1,647.3],WRS:[775.8,679.9],WH:[668.3,637.8],WHN:[684.6,562],WHW:[647,559],F1:[635,313.6],F2:[712.5,296.5],F3:[533,401],F4:[614,416.4],F5:[606.8,445.7],F6:[480,327.4],CWlane:[967,645],CSlane:[973.5,698.4],CSX:[987.9,721],CSY:[990.8,703.1],CSend:[1021,709.4],CN:[1022.7,622.6],CNW:[1009.7,619.6],CNE:[1020.3,637.6],CNR:[1055.5,658.1],CNend:[996.2,643],F7:[704.4,369.1],WHJ:[727,559],westEntrance:[977.65,675.7],T4N:[1141.65,481.9],T4S:[1135.94,514.3],WFar:[788,489.5],WestLawn:[1086.1,591.36],PD:[1091.9,615.88]},roads:[{id:"RD1",name:"溪源宫路",kind:"external",width:21,from:"NXW",to:"NX1",via:[[560,252],[640,225.5],[681,216],[708,212],[733,210.4],[759,210.6],[787,212.7],[815,216.2]],approx:!1},{id:"RD2",name:"溪源宫路",kind:"external",width:22,from:"NX1",to:"NX2",via:[],approx:!1},{id:"RD3",name:"溪源宫路",kind:"external",width:22,from:"NX2",to:"NEEXT",via:[[1076,264.6],[1185,284.1]],approx:!1},{id:"RD4",name:"里尾路（截图标作西侧路）",kind:"external",width:16,from:"SXW",to:"SX",via:[[512,740.5],[548,755.7],[602,772.2],[662,789],[695,800],[743,821.5],[836,862.4],[904,888.8]],approx:!1},{id:"RD5",name:"里尾路（截图标作西侧路）",kind:"external",width:17,from:"SX",to:"SE",via:[],approx:!1},{id:"RD6",name:"里尾路（截图标作西侧路）",kind:"external",width:17,from:"SE",to:"SXE",via:[[1130,970.2],[1205,991]],approx:!1},{id:"RD7",name:"至简西路",kind:"main",width:8,from:"NX1",to:"N1",via:[],approx:!1},{id:"RD8",name:"至简西路",kind:"main",width:8,from:"N1",to:"NW",via:[],approx:!1},{id:"RD9",name:"至简西路",kind:"main",width:8,from:"NW",to:"QW",via:[[887.8,351.7]],approx:!1},{id:"RD10",name:"至简东路",kind:"main",width:8,from:"NX2",to:"N2",via:[],approx:!1},{id:"RD11",name:"至简东路",kind:"main",width:8,from:"N2",to:"NE0",via:[],approx:!1},{id:"RD12",name:"至简东路",kind:"main",width:8,from:"NE",to:"QE",via:[],approx:!1},{id:"RD13",name:"庄启程楼北侧支路",kind:"local",width:6,from:"NW",to:"WE",via:[[886.4,307.1],[846.3,298.7]],approx:!1},{id:"RD14",name:"庄启程楼西侧路",kind:"local",width:5,from:"WE",to:"WI",via:[[797.6,293.4],[796,298]],approx:!1},{id:"RD15",name:"庄启程楼南侧路",kind:"local",width:5,from:"WI",to:"QW",via:[[784.2,379.3],[795,384]],approx:!1},{id:"RD16",name:"北门中轴北侧横路",kind:"local",width:6,from:"NW",to:"NE",via:[],approx:!1},{id:"RD17",name:"敏学园北侧横路",kind:"local",width:6,from:"NE0",to:"NErow",via:[[982,305.8],[996,312.7],[1009,315.4],[1024.5,314.4],[1044,311],[1076,314.1],[1102.2,319.6],[1109.1,322.8],[1126.1,335.9],[1135,339.1],[1147,338.6],[1165,336]],approx:!1},{id:"RD18",name:"四洲路",kind:"main",width:8,from:"QW",to:"JX",via:[],approx:!1},{id:"RD19",name:"四洲路",kind:"main",width:8,from:"QE",to:"TW",via:[],approx:!1},{id:"RD20",name:"四洲路",kind:"main",width:8,from:"Q1",to:"Q2",via:[],approx:!1},{id:"RD21",name:"四洲路",kind:"main",width:8,from:"Q2",to:"Q3",via:[],approx:!1},{id:"RD22",name:"敏学园 1、2 号楼间通道",kind:"local",width:6.1,from:"Q1",to:"T12N",via:[[1062.72,388],[1069.57,350]],approx:!1},{id:"RD23",name:"敏学园东段环路",kind:"main",width:8,from:"RN",to:"Q3",via:[],approx:!1},{id:"RD24",name:"海国环路东段",kind:"main",width:7,from:"Q3",to:"EXN",via:[],approx:!1},{id:"RD25",name:"海国环路东段",kind:"main",width:7,from:"EXN",to:"EXM",via:[],approx:!1},{id:"RD26",name:"海国环路东段",kind:"main",width:7,from:"PL",to:"PX",via:[],approx:!1},{id:"RD27",name:"海国环路东段",kind:"main",width:7,from:"EXS",to:"EX7",via:[],approx:!1},{id:"RD28",name:"东岸支路",kind:"local",width:5,from:"EX7",to:"EX8",via:[],approx:!1},{id:"RD29",name:"东岸支路",kind:"local",width:5,from:"EX8",to:"EX10",via:[[1198.3,809.3],[1199.4,820]],approx:!1},{id:"RD30",name:"东岸支路",kind:"local",width:5,from:"EXEND",to:"EH",via:[[1166,912.8]],approx:!0},{id:"RD31",name:"敏学园南侧支路",kind:"local",width:5.5,from:"T4W",to:"TN",via:[[1022.4,510.4],[1022.1,516.6],[1024.3,521.6],[1028,524.8]],approx:!1},{id:"RD32",name:"敏学园 4、5 号楼间车道",kind:"main",width:7,from:"T4E",to:"T4N",via:[],approx:!1},{id:"RD33",name:"天演路",kind:"main",width:7,from:"TN",to:"TQ",via:[],approx:!1},{id:"RD34",name:"草坪东侧石板路",kind:"walk",width:9.4,from:"TQ",to:"PE",via:[],approx:!1},{id:"RD35",name:"天演路",kind:"main",width:7.8,from:"PD",to:"TD2",via:[[1088,629.4],[1085,644.5]],approx:!1},{id:"RD36",name:"医务室与超市西侧通道",kind:"local",width:8.1,from:"TD2",to:"Shop",via:[],approx:!1},{id:"RD37",name:"鹿鸣苑东侧机动车道",kind:"local",width:6,from:"TD3",to:"TD4",via:[],approx:!1},{id:"RD38",name:"鹿鸣苑东侧机动车道",kind:"local",width:6,from:"TD4",to:"TD5",via:[],approx:!1},{id:"RD39",name:"鹿鸣苑东侧机动车道",kind:"local",width:6,from:"TD5",to:"LumingTurn",via:[],approx:!1},{id:"RD164",name:"鹿鸣苑东侧机动车道南段",kind:"local",width:6,from:"LumingTurn",to:"TD6",via:[],approx:!1},{id:"RD165",name:"南侧长楼西侧支路（九楼实拍估位）",kind:"local",width:5,from:"LumingTurn",to:"LumingApron",via:[],approx:!0},{id:"RD166",name:"梧桐餐厅外侧步道",kind:"walk",width:3.2,from:"WH",to:"WPC",via:[[658,644],[645,700],[674,707],[681,682]],approx:!0},{id:"RD40",name:"鹿鸣苑东区横向道路",kind:"local",width:5.7,from:"TD2",to:"EXS",via:[[1133.5,681.7]],approx:!1},{id:"RD41",name:"鹿鸣苑东区横向道路",kind:"local",width:5,from:"TD3",to:"SE7",via:[[1117.2,737.7],[1122.5,735.3]],approx:!1},{id:"RD42",name:"鹿鸣苑东区横向道路",kind:"local",width:5,from:"SE7",to:"EX7",via:[[1178,744.7]],approx:!1},{id:"RD43",name:"鹿鸣苑东区横向道路",kind:"local",width:6.6,from:"TD4",to:"SE8",via:[],approx:!1},{id:"RD44",name:"鹿鸣苑东区横向道路",kind:"local",width:6.6,from:"SE8",to:"EX8",via:[],approx:!1},{id:"RD45",name:"鹿鸣苑东区横向道路",kind:"local",width:5,from:"TD5",to:"SE10",via:[],approx:!1},{id:"RD46",name:"末端支路",kind:"local",width:5,from:"SE10",to:"EX10",via:[],approx:!1},{id:"RD47",name:"滨水广场北侧石板路",kind:"walk",width:10.2,from:"TQ",to:"PL",via:[],approx:!1},{id:"RD48",name:"滨水广场南缘步道",kind:"walk",width:5.8,from:"PE",to:"PX",via:[[1188,633.4]],approx:!0},{id:"RD49",name:"济世桥北接线",kind:"main",width:6.6,from:"JX",to:"JN",via:[],approx:!1},{id:"RD50",name:"济世桥",kind:"bridge",width:6.6,from:"JN",to:"JS",via:[],approx:!1,siteId:"B02"},{id:"RD51",name:"侯官环路",kind:"main",width:7,from:"JS",to:"Gov",via:[],approx:!1},{id:"RD52",name:"安邦桥北接线",kind:"main",width:8.2,from:"QE",to:"AN",via:[],approx:!1},{id:"RD53",name:"安邦桥",kind:"bridge",width:8.2,from:"AN",to:"AS",via:[],approx:!1,siteId:"B01"},{id:"RD54",name:"图书馆北侧接线",kind:"main",width:8.2,from:"AS",to:"ASX",via:[[919.45,478.7],[918.5,481.3]],approx:!1},{id:"RD55",name:"图书馆东侧弯道",kind:"local",width:7,from:"ASX",to:"Lib",via:[[944,502],[950,509.6],[953.7,511.9],[961.8,517.15],[967.9,522.6],[972.99,529.03],[977.36,535.26],[980.7,541.35],[983.34,547.34],[985.18,553.23],[985.37,559.84]],approx:!1},{id:"RD56",name:"图书馆南侧路",kind:"walk",width:4,from:"Lib",to:"LS",via:[[981.4,582.4],[972.1,593.5],[962,605.5],[949,616.7],[930,627.2],[907.7,631.8],[895,632]],approx:!1},{id:"RD57",name:"仁德楼北侧路",kind:"local",width:6.5,from:"Gov",to:"LibW",via:[[855.4,471.7],[843.5,470.6],[835,471.7],[827.1,474.6],[820.5,479.1],[814.6,489.4],[809.3,509]],approx:!1},{id:"RD58",name:"馆前环岛西接线",kind:"main",width:11.4,from:"Lib",to:"CW",via:[[1001.5,574.2],[1011.4,578]],roundabout:{center:[1017,581],outer:12.4,inner:4.2},approx:!1},{id:"RD59",name:"青云桥",kind:"bridge",siteId:"B03",width:16.7,from:"CW",to:"CE",via:[],approx:!1},{id:"RD60",name:"滨水广场东侧步道",kind:"walk",width:8.3,from:"WestLawn",to:"CP",via:[],approx:!1},{id:"RD61",name:"滨水广场西侧步道",kind:"walk",width:8.3,from:"WestLawn",to:"CT",via:[],approx:!1},{id:"RD62",name:"滨水广场南侧步道",kind:"walk",width:8.3,from:"CT",to:"TD",via:[],approx:!1},{id:"RD63",name:"凌云桥",siteId:"L07",kind:"bridge",width:6.2,from:"LS",to:"GN",via:[],approx:!1},{id:"RD64",name:"群己路",kind:"main",width:7,from:"WP",to:"GN",via:[[816.5,658.5],[825.1,661.1],[852,667.6],[872,668.3]],approx:!1},{id:"RD65",name:"群己路",kind:"main",width:7,from:"GN",to:"GE",via:[[891.3,671.5],[913.2,671.25]],approx:!1},{id:"RD66",name:"群己路",kind:"main",width:7,from:"TRN",to:"CSX",via:[],approx:!1},{id:"RD67",name:"群己路至鹿鸣苑",kind:"main",width:8.6,from:"GB",to:"SC",via:[],approx:!1},{id:"RD68",name:"田径场东侧道路",kind:"local",width:6,from:"GE",to:"TRN",via:[],approx:!1},{id:"RD69",name:"田径场东侧道路",kind:"local",width:6,from:"TRN",to:"TRM",via:[],approx:!1},{id:"RD70",name:"田径场东侧道路",kind:"local",width:6,from:"TRM",to:"TRS",via:[],approx:!1},{id:"RD71",name:"场馆南侧路",kind:"local",width:5,from:"TRS",to:"SP",via:[[861,851.75],[830.1,839.6]],approx:!0},{id:"RD72",name:"南侧环路",kind:"main",width:7,from:"SP",to:"SWP",via:[[782.5,818.7],[761.8,807.6]],approx:!0},{id:"RD73",name:"南侧环路",kind:"main",width:7,from:"TRS",to:"DS",via:[],approx:!1},{id:"RD74",name:"南侧环路",kind:"main",width:7,from:"DS",to:"TD6",via:[],approx:!1},{id:"RD75",name:"南门进校路",kind:"main",width:8,from:"SX",to:"SG",via:[],approx:!1},{id:"RD76",name:"南门进校路",kind:"main",width:8,from:"SG",to:"DS",via:[],approx:!1},{id:"RD77",name:"鹿鸣苑 1、2 号楼间通道",kind:"local",width:6,from:"GB",to:"DM",via:[],approx:!1},{id:"RD78",name:"鹿鸣苑 3、4 号楼间通道",kind:"local",width:5.4,from:"DM",to:"DS",via:[],approx:!1},{id:"RD79",name:"鹿鸣苑宿舍横向路",kind:"local",width:5.4,from:"TRM",to:"DM",via:[[955,794.36],[983,800.72]],approx:!1},{id:"RD80",name:"鹿鸣苑宿舍横向路",kind:"local",width:5,from:"DM",to:"TD5",via:[],approx:!1},{id:"RD81",name:"南1门接线（位置待核）",kind:"local",width:4,from:"EH",to:"S1",via:[],approx:!0},{id:"RD82",name:"南1门接线（位置待核）",kind:"local",width:4,from:"S1",to:"SE",via:[],approx:!0},{id:"RD83",name:"子衿餐厅前步道",kind:"walk",width:3.6,from:"GE",to:"CWlane",via:[],approx:!1},{id:"RD84",name:"子衿餐厅东侧车道",kind:"local",width:8.3,from:"Canteen",to:"TD2",via:[[1066.5,673.65]],approx:!1},{id:"RD85",name:"超市西侧步道入口",kind:"walk",width:2,from:"Shop",to:"ShopDoor",via:[],approx:!1},{id:"RD86",name:"医务室与超市西侧通道",kind:"local",width:8.1,from:"Shop",to:"Clinic",via:[],approx:!1},{id:"RD87",name:"医务室与超市西侧通道",kind:"local",width:8.1,from:"Clinic",to:"SC",via:[],approx:!1},{id:"RD88",name:"医务室西侧步道入口",kind:"walk",width:2,from:"Clinic",to:"ClinicDoor",via:[],approx:!1},{id:"RD89",name:"鹿鸣苑 2 号楼北侧横路",kind:"local",width:8.6,from:"SC",to:"TD3",via:[],approx:!1},{id:"RD90",name:"西区园路",kind:"walk",width:2.6,from:"WTG",to:"WTW",via:[[562,345.8]],approx:!0},{id:"RD91",name:"西区园路",kind:"walk",width:2.6,from:"WTW",to:"WTN",via:[],approx:!0},{id:"RD92",name:"西区园路",kind:"walk",width:2.6,from:"F7",to:"WI",via:[[747.8,375.4]],approx:!0},{id:"RD93",name:"西区园路",kind:"walk",width:2.6,from:"WTW",to:"WT1",via:[],approx:!0},{id:"RD94",name:"西区南岸园路（位置待核）",kind:"walk",width:2.6,from:"WFar",to:"WK1",via:[[773,492],[749,501.4],[736,512],[731,526]],approx:!0},{id:"RD95",name:"西区步行接线",kind:"walk",width:3.6,from:"WK1",to:"WHJ",via:[],approx:!0},{id:"RD96",name:"鹤鸣苑东侧通道",kind:"local",width:5.2,from:"WK2",to:"WRN",via:[[755,570],[761,584],[767,604.8]],approx:!0},{id:"RD97",name:"鹤鸣苑环岛西接线",kind:"local",width:5,from:"WRW",to:"WK3",via:[],approx:!0},{id:"RD98",name:"鹤鸣苑宿舍前步道",kind:"local",width:4.7,from:"WK3",to:"WH",via:[[685.7,640.3]],approx:!0},{id:"RD99",name:"体育区西侧通道",kind:"walk",width:3,from:"WK3",to:"WPC",via:[[730,679.5]],approx:!0},{id:"RD167",name:"体育区西侧通道",kind:"walk",width:3,from:"WPC",to:"HYW",via:[[747.3,692.3]],approx:!0},{id:"RD169",name:"弘毅文体馆西侧通道",kind:"local",width:6.1,from:"WRS",to:"HYW",via:[[774.9,690.9]],approx:!0},{id:"RD100",name:"弘毅文体馆西侧通道",kind:"local",width:6.1,from:"HYW",to:"HYS",via:[],approx:!0},{id:"RD168",name:"体育区西侧通道",kind:"walk",width:3,from:"HYS",to:"SWP",via:[],approx:!0},{id:"RD101",name:"至简东路",kind:"main",width:7,from:"NE0",to:"NE",via:[],approx:!1},{id:"RD102",name:"敏学园北侧横路",kind:"local",width:4.6,from:"NE",to:"T12N",via:[],approx:!1},{id:"RD103",name:"敏学园北侧横路",kind:"local",width:4.6,from:"NTeach",to:"RN",via:[[1204.2,373.1]],approx:!1},{id:"RD104",name:"敏学园东侧接线",kind:"main",width:5.2,from:"NEEXT",to:"RN",via:[[1249.7,329.6],[1256.3,344.3]],approx:!1},{id:"RD105",name:"溪源宫路",kind:"external",width:22,from:"NEEXT",to:"NXE",via:[],approx:!1},{id:"RD106",name:"四洲路",kind:"main",width:8,approx:!1,from:"JX",to:"AX",via:[[916.5,414.7],[924.4,415.8]]},{id:"RD107",name:"四洲路",kind:"main",width:8,approx:!1,from:"AX",to:"QE",via:[]},{id:"RD108",name:"四洲路",kind:"main",width:8,approx:!1,from:"TW",to:"Q1",via:[]},{id:"RD109",name:"敏学园④西侧路",kind:"local",width:5.5,approx:!1,from:"TW",to:"T4W",via:[]},{id:"RD110",name:"敏学园④北侧路",kind:"local",width:5,approx:!1,from:"T4W",to:"T4E",via:[]},{id:"RD111",name:"敏学园楼间车道",kind:"main",width:7,approx:!1,from:"Q2",to:"T4E",via:[]},{id:"RD170",name:"敏学园②③楼间车道",kind:"local",width:6,from:"NTeach",to:"Q2",via:[[1156,388],[1152,414]],approx:!0},{id:"RD112",name:"敏学园北侧横路",kind:"local",width:4.6,approx:!1,from:"T12N",to:"NTeach",via:[]},{id:"RD113",name:"敏学园北侧横路",kind:"local",width:6,approx:!1,from:"NErow",to:"NTeach",via:[[1184.6,352],[1181.9,358.8],[1175,362.8]]},{id:"RD114",name:"工程训练中心北支路",kind:"local",width:4.6,approx:!1,from:"NErow",to:"NEspur",via:[[1183.7,320.2]]},{id:"RD115",name:"海国环路东段",kind:"main",width:7,approx:!1,from:"EXM",to:"PL",via:[]},{id:"RD116",name:"海国环路东段",kind:"main",width:7,approx:!1,from:"PX",to:"EXS",via:[]},{id:"RD117",name:"敏学园⑤东侧北支路",kind:"local",width:4.45,approx:!1,from:"EXN",to:"E5N",via:[]},{id:"RD118",name:"敏学园⑤东侧南支路",kind:"local",width:4.45,approx:!1,from:"EXM",to:"E5S",via:[]},{id:"RD119",name:"滨水广场北缘",kind:"walk",width:10.2,approx:!1,from:"CP",to:"TQ",via:[]},{id:"RD120",name:"草坪南侧步道",kind:"walk",width:8.2,approx:!1,from:"TD",to:"PD",via:[]},{id:"RD121",name:"安邦桥南广场",kind:"main",width:10.2,approx:!1,from:"Gov",to:"ASX",via:[]},{id:"RD122",name:"仁德楼后小路",kind:"local",width:3.5,approx:!1,from:"LibW",to:"LS",via:[[808,534.5],[814,542],[854.5,549],[871,557.3],[880,568.1],[888.4,587.5]]},{id:"RD123",name:"群己路",kind:"main",width:7,approx:!1,from:"CSX",to:"GB",via:[]},{id:"RD124",name:"东岸支路",kind:"local",width:5,approx:!0,from:"EX10",to:"EXEND",via:[[1179.7,907.6]]},{id:"RD125",name:"东岸新建路",kind:"local",width:5,approx:!0,from:"TD6",to:"EH",via:[[1087.2,900.3]]},{id:"RD126",name:"鹤鸣苑南侧路",kind:"local",width:4.4,approx:!0,from:"WH",to:"WK4",via:[[658.2,637],[608.5,627]]},{id:"RD127",name:"鹤鸣苑楼间路",kind:"local",width:4.8,approx:!0,from:"WH",to:"WHN",via:[[671.3,612]]},{id:"RD128",name:"鹤鸣苑北侧路",kind:"walk",width:4,approx:!0,from:"WHN",to:"WHJ",via:[[710,561.9]]},{id:"RD129",name:"西区园路",kind:"walk",width:3.3,approx:!0,from:"WHW",to:"WHN",via:[]},{id:"RD130",name:"仁德楼西侧园路",kind:"walk",width:3.6,approx:!1,from:"WK1",to:"LibW",via:[[739.6,528.7],[759,529],[790,531.9]]},{id:"RD131",name:"西区园路",kind:"walk",width:4,approx:!0,from:"F1",to:"WTG",via:[]},{id:"RD132",name:"西区园路",kind:"walk",width:4,approx:!0,from:"WTG",to:"F3",via:[]},{id:"RD133",name:"西区园路",kind:"walk",width:4,approx:!0,from:"F3",to:"F4",via:[]},{id:"RD134",name:"西区园路",kind:"walk",width:4,approx:!0,from:"F1",to:"WTW",via:[]},{id:"RD135",name:"西区园路",kind:"walk",width:4,approx:!0,from:"WTW",to:"F4",via:[]},{id:"RD136",name:"西区园路",kind:"walk",width:4,approx:!0,from:"F4",to:"F5",via:[]},{id:"RD137",name:"西区园路",kind:"walk",width:4,approx:!0,from:"F5",to:"WT1",via:[]},{id:"RD138",name:"西区园路",kind:"walk",width:3,approx:!0,from:"F3",to:"F5",via:[]},{id:"RD139",name:"西区园路",kind:"walk",width:4,approx:!0,from:"F6",to:"WTG",via:[]},{id:"RD140",name:"西区园路",kind:"walk",width:4.4,approx:!0,from:"F1",to:"F2",via:[[653.2,305.7],[678.3,302.3]]},{id:"RD141",name:"西区园路",kind:"walk",width:4.4,approx:!0,from:"F2",to:"WE",via:[[732.8,291.6],[788,291.8]]},{id:"RD142",name:"餐厅南侧路",kind:"local",width:4,approx:!1,from:"CSlane",to:"CSY",via:[]},{id:"RD143",name:"群己路北接线",kind:"local",width:4,approx:!1,from:"CSY",to:"CSX",via:[]},{id:"RD144",name:"餐厅南侧路",kind:"local",width:4,approx:!1,from:"CSY",to:"CSend",via:[]},{id:"RD145",name:"餐厅北侧园路",kind:"walk",width:3,approx:!1,from:"CNW",to:"CN",via:[]},{id:"RD146",name:"餐厅东侧园路",kind:"walk",width:3,approx:!1,from:"CN",to:"CNR",via:[[1043.4,626.3],[1054.4,631.1]]},{id:"RD147",name:"餐厅北侧园路",kind:"walk",width:3,approx:!1,from:"CN",to:"CNE",via:[]},{id:"RD148",name:"餐厅北侧园路",kind:"walk",width:3,approx:!1,from:"CNE",to:"CNR",via:[[1041.3,642.4],[1048.1,648.4]]},{id:"RD149",name:"餐厅北侧园路",kind:"walk",width:3,approx:!1,from:"CNE",to:"CNend",via:[[1003,633.1],[998.1,635.5]]},{id:"RD150",name:"餐厅东侧园路",kind:"walk",width:3,approx:!1,from:"CNR",to:"Canteen",via:[]},{id:"RD151",name:"敏学园④东侧回车道",kind:"local",width:4,approx:!1,from:"T4N",to:"T4S",via:[[1128.1,479.6],[1122,481.4],[1116.6,510.9],[1120,512.3]]},{id:"RD152",name:"鹤鸣苑东侧环岛",kind:"local",width:6.4,approx:!1,from:"WRN",to:"WP",via:[[770.69,618.74],[778.08,617],[785.67,617.06],[793.03,618.94],[799.73,622.51],[805.38,627.59],[809.65,633.86],[812.31,640.97],[813.2,648.51]]},{id:"RD153",name:"鹤鸣苑东侧环岛",kind:"local",width:6.4,approx:!1,from:"WP",to:"WRS",via:[[810.76,660.57],[808.6,664.82],[805.82,668.69],[802.5,672.1],[798.69,674.98],[794.5,677.25],[790.02,678.86],[785.34,679.78],[780.58,679.98]]},{id:"RD154",name:"鹤鸣苑东侧环岛",kind:"local",width:6.4,approx:!1,from:"WRS",to:"WRW",via:[[771.49,678.34],[767.35,676.61],[763.5,674.3],[760.01,671.47],[756.96,668.18],[754.4,664.49],[752.39,660.47],[750.98,656.21],[750.18,651.79]]},{id:"RD155",name:"鹤鸣苑东侧环岛",kind:"local",width:6.4,approx:!1,from:"WRW",to:"WRN",via:[[750.26,644.33],[750.79,641.4],[751.58,638.53],[752.64,635.75],[753.96,633.08],[755.53,630.55],[757.32,628.17],[759.33,625.98],[761.54,623.98]]},{id:"RD156",name:"西区园路",kind:"walk",width:4,approx:!0,from:"WTN",to:"F7",via:[]},{id:"RD157",name:"西区园路",kind:"walk",width:4,approx:!0,from:"F7",to:"F2",via:[]},{id:"RD158",name:"鹤鸣苑北侧路",kind:"walk",width:4,approx:!0,from:"WHJ",to:"WK2",via:[[741.3,562]]},{id:"RD159",name:"配套楼东侧通道",kind:"local",width:4,approx:!1,from:"CSlane",to:"westEntrance",via:[]},{id:"RD160",name:"敏学园 4、5 号楼间车道",kind:"main",width:7,from:"T4N",to:"T4S",via:[],approx:!1},{id:"RD161",name:"敏学园 4、5 号楼间车道",kind:"main",width:7,from:"T4S",to:"TN",via:[],approx:!1},{id:"RD162",name:"草坪南侧步道",kind:"walk",width:8.2,from:"PD",to:"PE",via:[],approx:!1},{id:"RD163",name:"广场西接线",kind:"main",width:15.4,from:"CE",to:"WestLawn",via:[],approx:!1}],buildings:[{id:"T01",name:"敏学园 1 号楼",aliases:["旗山教学楼","敏学园①","旗山教学楼电梯厅"],note:"旗山教学楼东门与敏学园②相对。一层电梯厅和教室外廊可在三维沙盘中查看。",zone:"敏学园",height:19,outline:[[984,346],[1054,358],[1048,393],[976,381]],courts:[[[993,357],[1041,365],[1037,382],[990,374]]]},{id:"T02",name:"敏学园 2 号楼",aliases:["敏学园②","敏学园二号楼"],zone:"敏学园",height:19,outline:[[1082,363],[1147,375],[1139,418],[1074,404]],courts:[[[1091,373],[1135,381],[1130,406],[1086,399]]]},{id:"T03",name:"敏学园 3 号楼",aliases:["敏学园③","敏学园三号楼"],zone:"敏学园",height:19,outline:[[1170,374],[1237,386],[1230,432],[1162,417]],courts:[[[1176,390],[1210,396],[1207,410],[1173,404]]]},{id:"T04",name:"敏学园 4 号楼",zone:"敏学园",height:19,outline:[[1040,451],[1119,464],[1110,534],[1030,517]],courts:[[[1050,463],[1101,472],[1099,488],[1047,480]],[[1045,490],[1098,499],[1095,518],[1042,508]]]},{id:"T11",name:"敏学园⑤（教学实验楼）",zone:"敏学园",height:19,outline:[[1153,453],[1224,468],[1218,545],[1142,530]],courts:[[[1161,467],[1206,476],[1204,494],[1159,485]],[[1157,496],[1202,505],[1200,530],[1153,519]]],aliases:["敏学园5号楼","敏学园五号楼","敏学园 5 号楼"]},{id:"T05",name:"庄启程楼",zone:"北门西侧",height:18,outline:[[804,319],[866,331],[856,380],[795,367]],courts:[[[816,333],[852,340],[846,367],[811,359]]],note:"北门中轴西侧，在庄启程楼东侧可接至简西路。名称与位置依据高德及校方报道核对。"},{id:"P01",name:"博文图书馆",aliases:["江一真","林景润","江一真像","林景润像","图书馆南侧车库入口","图书馆地下车库出口"],zone:"图书馆岛",height:15,outline:[[919,511],[944,514],[959,520],[968,537],[967,554],[956,577],[944,600],[930,611],[914,614],[900,608]],courts:[]},{id:"P02",name:"丁秀霞报告厅",aliases:["观澜报告厅","Ting Sau Hap Auditorium"],note:"安邦桥南端广场旁。门廊题字为「丁秀霞报告厅」，可用原沙盘中的「观澜报告厅」搜索。",zone:"图书馆岛",height:15,outline:[[868,506],[906,514],[900,546],[859,535]],courts:[]},{id:"P03",name:"仁德楼",aliases:["仁德楼后小路","图书馆西侧步道"],zone:"图书馆岛",height:41,outline:[[822,493],[861,503],[851,540],[812,530]],courts:[]},{id:"P08",name:"汇智报告厅",zone:"图书馆岛",height:15,outline:[[904,508],[920,512],[917,529],[902,525]],courts:[],approx:!0},{id:"P04",name:"子衿餐厅",aliases:["第一食堂","第二食堂","第三食堂","Zijin Canteen","子衿餐厅北面"],note:"东面有四柱门廊，西面第一食堂玻璃门两侧是农行自助区和楼梯。",zone:"鹿鸣苑",height:16,outline:[[998,645],[1049,656],[1044,684],[992,673]],courts:[]},{id:"P05",name:"梧桐餐厅",aliases:["第四食堂","四食堂","鹤鸣餐厅","梧桐食堂","梧桐楼","人工智能学院"],zone:"鹤鸣苑",height:15,outline:[[664,647.5],[718.88,658.63],[715.11,677.25],[679.83,670.09],[673.07,703.42],[653.47,699.44]],courts:[],approx:!0,note:"第四食堂。折角轮廓参照竣工航拍和卫星底图估建。"},{id:"P06",name:"弘毅文体馆",note:"北广场正对金色馆名和双侧楼梯，西侧石柱长廊与弘毅篮排球场隔路相望。",zone:"体育区",height:19,outline:[[779.4,700.8],[827,707],[840,725],[828,784],[762.3,775.3]],courts:[]},{id:"P09",name:"田径场东北侧配套楼",zone:"体育区",height:5.6,outline:[[954.19,666.01],[973.44,669.51],[970.81,683.99],[951.56,680.49]],courts:[],approx:!0,aliases:["田径场东北侧配楼","子衿餐厅西侧配楼","第一食堂西侧配楼"],note:"子衿餐厅西侧的单层蓝瓦配楼。临水一面有百叶窗和两组白色双开门，尺寸和池岸按实拍估算。"},{id:"R01",name:"鹤鸣苑 1 号楼",aliases:["鹤鸣苑一号楼","鹤鸣苑①"],zone:"鹤鸣苑",height:30,outline:[[690.48,573.88],[750.26,586],[747.88,597.76],[699.86,588.02],[695.88,607.63],[743.91,617.36],[741.52,629.12],[681.74,617]],courts:[],approx:!0,note:"按竣工航拍还原朝东敞开的内院，楼高及进深估算。"},{id:"R02",name:"鹤鸣苑 2 号楼",aliases:["鹤鸣苑二号楼","鹤鸣苑②"],zone:"鹤鸣苑",height:30,outline:[[602.76,574.58],[665.48,587.3],[663.1,599.06],[612.14,588.73],[608.16,608.33],[659.13,618.66],[656.74,630.42],[594.02,617.7]],courts:[],approx:!0,note:"按竣工航拍还原朝东敞开的内院，楼高及进深估算。"},{id:"R03",name:"鹿鸣苑 1 号楼",zone:"鹿鸣苑",height:27,outline:[[947,725],[1007,738],[1e3,775],[937,763]],courts:[[[962,737],[992,744],[989,766],[958,759]]]},{id:"R04",name:"鹿鸣苑 2 号楼",zone:"鹿鸣苑",height:27,outline:[[1029,746],[1082,758],[1074,800],[1017,790]],courts:[[[1036,759],[1070,766],[1066,789],[1032,781]]]},{id:"R05",name:"鹿鸣苑 3 号楼",zone:"鹿鸣苑",height:30,outline:[[930,802],[989,815],[982,856],[919,843]],courts:[[[940,816],[977,823],[973,843],[936,836]]]},{id:"R06",name:"鹿鸣苑 4 号楼",zone:"鹿鸣苑",height:30,outline:[[1009,828],[1067,841],[1060,882],[998,869]],courts:[[[1021,843],[1055,850],[1051,870],[1017,863]]]},{id:"R07",name:"鹿鸣苑 5 号楼",zone:"鹿鸣苑",height:17,outline:[[1125,646],[1171,656],[1167,678],[1121,673]],courts:[]},{id:"R08",name:"鹿鸣苑 6 号楼",zone:"鹿鸣苑",height:17,outline:[[1120,698],[1167,708],[1162,729],[1115,720]],courts:[]},{id:"R09",name:"鹿鸣苑 7 号楼",zone:"鹿鸣苑",height:17,outline:[[1120,751],[1164,759],[1160,779],[1115,772]],courts:[]},{id:"R10",name:"鹿鸣苑 8 号楼",zone:"鹿鸣苑",height:17,outline:[[1115,799],[1157,807],[1154,827],[1111,821]],courts:[]},{id:"R11",name:"鹿鸣苑南侧长楼",zone:"鹿鸣苑",height:22,outline:[[1093.817,858.433],[1168.423,875.012],[1164.278,893.664],[1089.672,877.085]],courts:[],note:"鹿鸣苑2号楼九楼实拍可见六层、两组玻璃阳台和三处蓝灰坡顶。轮廓、标高及背面按总平面与照片估算。",approx:!0},{id:"P10",name:"兴福兴超市",aliases:["校内超市","学校超市"],zone:"鹿鸣苑",height:4,outline:[[1088,690],[1108,694],[1105,708],[1085,704]],courts:[],note:"兴福兴超市位于医务室北侧，靠近鹿鸣苑⑥。两楼之间有一排树，超市外机沿树带一侧排列。"},{id:"P11",name:"校医务室",aliases:["旗山校区医务室","学校医务室","校医院"],zone:"鹿鸣苑",height:4,outline:[[1082,713],[1109,718],[1106,734],[1078,729]],courts:[],note:"位于兴福兴超市南侧、鹿鸣苑 2 号楼北侧。正门朝南，西侧设侧门。"},{id:"S01",name:"弘毅田径场",zone:"体育区",height:0,outline:[[858,679],[919,691],[931,714],[915,811],[899,839],[863,849],[832,835],[822,815],[834,712]],courts:[]}],planned:[{id:"T06",name:"西北规划轮廓一",outline:[[636,305],[687,315],[685,363],[633,354]]},{id:"T07",name:"西北规划轮廓二",outline:[[730,291],[784,302],[777,352],[724,341]]},{id:"T08",name:"西区规划轮廓三",outline:[[634,393],[681,400],[677,445],[623,435]]},{id:"T09",name:"西区规划轮廓四",outline:[[724,395],[771,406],[758,445],[717,437]]},{id:"T10",name:"西侧规划轮廓",outline:[[603,492],[650,502],[648,539],[598,526]]}],sites:[{id:"G01",name:"北门",kind:"gate",point:[934,281],node:"N1"},{id:"G02",name:"南门",kind:"gate",point:[991.5,889],node:"SG"},{id:"G03",name:"南1门",kind:"gate",point:[1090.5,918.5],node:"S1",approx:!0,note:"依据高德截图估放，门岗和开放状态待核。"},{id:"B01",name:"安邦桥",kind:"bridge",point:[932.72,442.2],note:"三维沙盘中设有桥上北望和南端望向报告厅、仁德楼的两个独立机位。",node:"AN"},{id:"B02",name:"济世桥",kind:"bridge",point:[888.46,438.32],node:"JN"},{id:"B03",name:"青云桥",kind:"bridge",point:[1052.5,586.35],node:"CW",note:"青云桥东端接孔子像草坪，南北两侧为石板步道。"},{id:"L04",name:"北门中轴草坪",point:[915,359],node:"QW"},{id:"L03",name:"水岸草亭",point:[982.8,475.3],kind:"landmark"},{id:"L05",name:"双桥东侧园路",point:[973,447],node:"Q1"},{id:"L06",name:"东广场",aliases:["孔子像对面广场"],point:[1163,608],node:"PL",note:"青云桥以东，西侧草坪上有孔子像。"},{id:"L07",name:"凌云桥",aliases:["图书馆南侧亲水步道","图书馆南侧跨水步道"],kind:"bridge",note:"南端石阶接群己路，北端是图书馆南侧的圆形树池广场。",point:[882.8,644.6],node:"LS"},{id:"L08",name:"景艺楼（大致位置）",point:[1121,829],node:"SE10",approx:!0,note:"依据高德截图标注、位于鹿鸣苑7号楼南侧。具体楼栋边界待现场确认。"},{id:"L09",name:"弘毅篮排球场",point:[721,745],kind:"sport",note:"弘毅文体馆西侧，路边有金属立体场名和菱形围网。场地分区与数量按卫星影像估建。"},{id:"L10",name:"孔子像",kind:"landmark",point:[1104.2,594.5],node:"PE",note:"青云桥东端草坪，位置按高德卫星截图与现场照片估算。"}],waters:[[[957.75,661.29],[958.38,662.47],[959.51,663.16],[961.73,663.75],[964.03,664.2],[967.64,664.75],[970.16,665.43],[972.97,666.6],[974.5,667.57],[975.56,668.85],[976.21,669.76],[976.79,670.79],[977.33,671.32],[978.13,671.62],[978.98,671.61],[980.37,671.28],[981.14,670.69],[981.73,669.52],[981.96,668.15],[981.96,665.81],[981.74,664.25],[981.19,662.61],[980.44,661.44],[979.1,660.08],[977.2,659.05],[973.72,657.78],[970.96,657.13],[967.42,656.96],[964.95,657.17],[962.19,657.82],[960.54,658.31],[959.11,658.83],[958.32,659.33],[957.73,660.25]],[[894.5,659.8],[867,653.8],[840.5,620.2],[825,620.2],[811,625.8],[783,652.2],[763.8,647.5],[762.2,625],[774.5,611.2],[787,602.8],[806.5,595.8],[813.2,584.5],[814.2,573.5],[819.5,569.8],[826.8,573],[829.8,597],[850.5,611.8],[880.5,646.8],[930.5,639.2],[957.5,622.8],[988.8,572.5],[992.8,556],[974.2,496],[964.8,478.5],[945.5,456.8],[886,441.2],[838,446.8],[805.5,451.8],[772.5,468.2],[735,477.2],[676.5,500.8],[664,501.8],[632,495.2],[592,466.2],[554.5,448.2],[510,417.2],[491.8,408.5],[485.8,393],[485.8,366.5],[497.8,343],[507,342.2],[511.8,349],[510.2,359],[504.8,365],[506,388.2],[647,477.8],[678.5,478.2],[722.5,459.8],[755.5,455.2],[769.5,450.2],[782.5,443.8],[790.8,432.5],[793.8,421.5],[791.8,400.5],[795.5,397.8],[811.5,399.2],[831.5,404.8],[839.5,411.2],[860.5,416.2],[947,423.2],[956.8,431.5],[956.8,447.5],[961.8,458.5],[1028,540.2],[1077.5,550.2],[1176.5,562.8],[1259.8,577.5],[1257.2,590],[1255,590.2],[1080,557.2],[1061.2,607.5],[1051,617.8],[985,611.2],[958.5,638.2]],[[1299.5,927.2],[1252.8,875.5],[1239.8,834],[1240.2,776],[1268.2,597.5],[1268.2,593],[1260.8,589.5],[1264,578.2],[1273.2,579],[1299.5,463.8]],[[1299.5,251.2],[1266,216.2],[1261.8,215],[1299.5,214.8]]],ground:[[[1062.5,928.8],[736.5,799.8],[502,724.8],[479,709.2],[478.5,701.2],[470.2,700.5],[470.5,294.2],[672.5,230.2],[724,219.2],[765,218.8],[1299.8,318],[1299.8,927],[1252.2,875],[1239.8,834],[1242.2,754],[1231,753.8],[1223.2,785.5],[1134.5,864.8],[1107.5,862.2],[1105.8,879],[1115.8,881.5]]],nurseries:[{name:"鹤鸣苑北侧棚架（估建）",outline:[[591,529],[627,532],[626,547],[590,544]]},{name:"鹤鸣苑北侧棚架（估建）",outline:[[637,527],[666,533],[662,552],[633,546]]}],greens:[{name:"北门中轴草坪",outline:[[908,315],[952,325],[936,391],[891,394]]},{name:"敏学园西侧滨水绿地",outline:[[961,417],[993,422],[1017,441],[1013,491],[1018,521],[995,533],[976,503],[956,476],[948,445]]},{name:"图书馆南侧亲水绿地",outline:[[838,574],[859,559],[879,579],[883,613],[870,628],[853,605],[840,601]]},{name:"滨水广场草坪",outline:[[1129.2,584.1],[1210.8,594.2],[1203.8,633.2],[1123.6,617.3]]},{name:"孔子像草坪",outline:[[1093.5,579.9],[1119.48,582.44],[1112.73,615.04],[1086.6,610.4]]},{name:"西侧园地",outline:[[550,311],[753,328],[736,449],[642,466],[513,426]],approx:!0},{name:"鹤鸣苑环岛",outline:[[813.2,648.4],[812.93,652.52],[812.12,656.58],[810.79,660.49],[808.97,664.2],[806.67,667.64],[803.94,670.74],[800.84,673.47],[797.4,675.77],[793.69,677.59],[789.78,678.92],[785.72,679.73],[781.6,680],[777.48,679.73],[773.42,678.92],[769.51,677.59],[765.8,675.77],[762.36,673.47],[759.26,670.74],[756.53,667.64],[754.23,664.2],[752.41,660.49],[751.08,656.58],[750.27,652.52],[750,648.4],[750.27,644.28],[751.08,640.22],[752.41,636.31],[754.23,632.6],[756.53,629.16],[759.26,626.06],[762.36,623.33],[765.8,621.03],[769.51,619.21],[773.42,617.88],[777.48,617.07],[781.6,616.8],[785.72,617.07],[789.78,617.88],[793.69,619.21],[797.4,621.03],[800.84,623.33],[803.94,626.06],[806.67,629.16],[808.97,632.6],[810.79,636.31],[812.12,640.22],[812.93,644.28]]}],sports:[{name:"弘毅篮排球场",outline:[[732.7,694],[766.21,702.16],[747.23,780.04],[681.12,763.93],[694.58,708.7],[727.18,716.64]]}]};function h_(i){let e=document.createElement("canvas");e.width=e.height=384;let t=e.getContext("2d"),n=[];function s(a,o,c,l,h){let u=a+Math.cos(c)*l,f=o+Math.sin(c)*l;if(t.lineWidth=.85+h*.55,t.strokeStyle=h>2?"#705438":"#5a6327",t.beginPath(),t.moveTo(a,o),t.lineTo(u,f),t.stroke(),h)for(let d=-1;d<=1;d++)s(u,f,c+.65*d+i()*.57-.285,l*(.59+i()*.22),h-1);else for(let d=0;d<14;d++){let m=c+(i()-.5)*4.7,y=i()*30;n.push([u+Math.cos(m)*y,f+Math.sin(m)*y,m,7+i()*12])}}for(let a=-1;a<=1;a++)s(189,327,-1.56+.7*a,67,3);for(let[a,o,c,l]of n){let h=Math.round(43*i()+31*(1-o/384));t.save(),t.translate(a,o),t.rotate(c),t.beginPath(),t.moveTo(-l*.63,0),t.quadraticCurveTo(l*.15,-l*.48,l*.63,0),t.quadraticCurveTo(l*.11,l*.44,-l*.63,0),t.fillStyle="rgb("+(43+h)+","+(74+h)+","+(29+.41*h)+")",t.fill(),t.restore()}let r=new Et(e);return r.colorSpace=et,r}function T0(){let i=19092,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=new kt({map:h_(e),side:wt,alphaTest:.39,roughness:.91,emissive:593926,emissiveIntensity:.36});t.name="summer_sprays";let n=new dt,s=new ve,r=[12115374,16774320,12633995,16515040,13104335],a=new Wt;function o(h,u){if(!u.length)return;let f=new It(a,t,u.length);f.name="枝梢与透光树叶",f.castShadow=f.receiveShadow=!0;let d=h.matrixWorld.clone().invert();u.forEach(([m,y,x,g,_,S],b)=>{n.position.set(m,y,x),n.rotation.set(S,_,e()*.94-.47,"YXZ"),n.scale.set(g,g*(.75+e()*.45),1),n.updateMatrix(),f.setMatrixAt(b,n.matrix.premultiply(d)),f.setColorAt(b,s.set(r[Math.floor(e()*5)]).multiplyScalar(.82+e()*.33))}),h.add(f)}function c(h,u){let f=[],d=new It(new rn(.28,1,1,6),new kt({color:5457206,roughness:1}),u.length*5),m=new F(0,1,0);u.forEach(({base:y,h:x},g)=>{let _=x*(x>10?.205:.29),S=y.clone();S.y+=.32*x;let b=e()*6;for(let v=0;v<5;v++){let M=v*2.4+b,p=_*(.42+.24*e()),w=y.clone().add(new F(p*Math.cos(M),(.54+e()*.22)*x,p*Math.sin(M)));n.position.lerpVectors(S,w,.5),n.scale.set(.014*x,S.distanceTo(w),.014*x),n.quaternion.setFromUnitVectors(m,w.sub(S).normalize()),n.updateMatrix(),d.setMatrixAt(5*g+v,n.matrix)}for(let v=0;v<30;v++){let M=v*2.4+b,p=(v+e())/30,w=_*(.86+e()*.32)*Math.sqrt(1-(2*p-1)**2);f.push([y.x+w*Math.sin(M),y.y+x*(.43+p*.55),y.z+w*Math.cos(M),_*(1.12+e()*.61),M+e()*.84-.42,e()*1.5-.97])}}),d.castShadow=d.receiveShadow=!0,h.add(d),o(h,f)}function l(h){let u=[],f=new Set,d=new F;h.traverseVisible(m=>{var x;if(!m.isMesh||m.isInstancedMesh||!/^leaf_/.test((x=m.material)==null?void 0:x.name))return;let y=m.geometry.attributes.position;for(let g=0;g<y.count;g+=2){if(d.fromBufferAttribute(y,g).applyMatrix4(m.matrixWorld),d.y<.47||d.y<5&&d.x>38.4&&d.x<43.2&&(Math.abs(d.z+1.58)<1.1||Math.abs(d.z+19.5)<1.1))continue;let _=d.y<1.68?.47:1.27,S=Math.round(d.x/_)+Math.round(d.z/_)*4096+Math.round(d.y/_)*16777216;f.has(S)||(f.add(S),u.push([d.x,d.y,d.z,(1.16+e()*.57)*_,e()*6.28,e()*2.6-1.3]))}}),o(h,u)}return{grove:c,dress:l}}var{origin:Pl,matrix:[ku,Bu,zu,Hu],metresPerUnit:Dl,worldOrigin:[R0,C0]}=tt.transform,A0=ku*Hu-Bu*zu;function Qt([i,e],t=0){let n=i-Pl[0],s=e-Pl[1];return new F(((Hu*n-Bu*s)/A0-R0)*Dl,t,((ku*s-zu*n)/A0-C0)*Dl)}function io(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}function u_(i){let e=io(1360,1e3);e.lineJoin=e.lineCap="round";function t(r,a,o=!0){e.beginPath();for(let[c,l]of r)e.lineTo(c,l);o&&(e.closePath(),e.fill()),e.lineWidth=a*2,e.stroke()}e.fillStyle=e.strokeStyle="#fff";for(let r of tt.ground)t(r,1);e.fillStyle=e.strokeStyle="#000";for(let r of tt.waters)t(r,3);let n=new F;i.traverse(r=>{var h;if(!r.isMesh||r.material.name!=="water")return;let{index:a,attributes:{position:o}}=r.geometry,c=Array.from({length:o.count},(u,f)=>{n.fromBufferAttribute(o,f).applyMatrix4(r.matrixWorld);let d=n.x/Dl+R0,m=n.z/Dl+C0;return[Pl[0]+ku*d+Bu*m,Pl[1]+zu*d+Hu*m]}),l=u=>c[a?a.getX(u):u];for(let u=0;u<((h=a==null?void 0:a.count)!=null?h:c.length);u+=3)t([l(u),l(u+1),l(u+2)],3)});for(let r of[...tt.buildings,...tt.sports,...tt.planned,...tt.nurseries])t(r.outline,4);for(let{from:r,to:a,via:o,width:c}of tt.roads)t([tt.nodes[r],...o,tt.nodes[a]],c/(2*tt.metresPerPixel)+3,!1);for(let{name:r,outline:a}of tt.greens)(r.includes("草坪")||r==="鹤鸣苑环岛")&&t(a,2);for(let[r,a,o,c]of[[685,532,36,26],[881,380,73,81],[839,474,192,100],[969,563,257,78],[1060,806,133,102],[1080,359,158,202],[590,569,164,62],[681,654,46,38]])e.fillRect(r,a,o,c);t([[765,690],[799,686],[792,709],[764,784],[746,784]],2),t([[779,701],[785,674],[815,649],[849,662],[838,718]],2),t([[871,610],[902,617],[887,662],[871,661]],1);let s=e.getImageData(0,0,1360,1e3).data;return(r,a)=>s[4*(Math.floor(a)*1360+Math.floor(r))]===255}function f_(i){let e=io(512);e.fillStyle="#d2d2c9",e.fillRect(0,0,512,512);for(let[n,s]of[[5,.22],[19,.17],[92,.18],[512,.25]]){let r=io(n+2),a=r.createImageData(n+2,n+2),o=Array.from({length:n*n},()=>i()*113+139);for(let c=0;c<n+2;c++)for(let l=0;l<n+2;l++){let h=o[c%n*n+l%n];a.data.set([h,h,Math.min(255,h*1.06),255],4*(c*(n+2)+l))}r.putImageData(a,0,0),e.globalAlpha=s,e.drawImage(r.canvas,1,1,n,n,0,0,512,512)}let t=new Et(e.canvas);return t.wrapS=t.wrapT=cn,t.colorSpace=et,t}function d_(i){let e=6201,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,n=io(256),s=n.createImageData(256,256);for(let a=0;a<s.data.length;a+=4){let o=Math.round(49+t()*29+t()*11);s.data.set([o,o+1,o+6,255],a)}n.putImageData(s,0,0);let r=new Et(n.canvas);r.wrapS=r.wrapT=cn,r.colorSpace=et,i.material.map=r}function Gu(i,e){let t=i.geometry.attributes.position,n=new F,s=new Gt(new Float32Array(t.count*2),2);for(let r=0;r<t.count;r++)n.fromBufferAttribute(t,r).applyMatrix4(i.matrixWorld),s.setXY(r,n.x/e,n.z/e);i.geometry.setAttribute("uv",s)}function P0(i,e,t){let n=71851,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=f_(s);i.traverse(T=>{if(!T.isMesh)return;let E=T.material.name==="qs_asphalt"&&!T.geometry.attributes.uv;if(!(!E&&!["grass","grass_bank"].includes(T.material.name))){if(Gu(T,E?3.8:37),E){T.material.map||d_(T);return}T.material.map=r,T.material.color.set(T.material.name==="grass"?9546856:10400628),T.material.needsUpdate=!0}});let a=u_(i),o=[],c=new Set;function l(T,E,I){let R=Math.round(T/4),N=Math.round(E/4);if(!(!a(T,E)||c.has(R+400*N))){for(let A=-1;A<=1;A++)for(let U=-1;U<=1;U++)c.add(R+A+400*(N+U));o.push({base:Qt([T,E]),h:(5.3+s()*4.6)*I})}}for(let T of tt.roads){if(T.id==="RD170"||T.kind==="walk"||T.width<4)continue;let E=[tt.nodes[T.from],...T.via,tt.nodes[T.to]];for(let I=1;I<E.length;I++){let[R,N]=E[I-1],A=E[I][0]-R,U=E[I][1]-N,B=Math.hypot(A,U);for(let P of[-1,1])for(let G=7;G<B-5;G+=11.8){let z=P*(T.width/(2*tt.metresPerPixel)+5.6);l(R+(A*G-U*z)/B,N+(U*G+A*z)/B,.79)}}}for(let[T,E,I,R,N,A]of[[1238,327,56,490,520,1.62],[1213,489,28,258,96,.62],[492,249,292,460,340,1],[508,670,165,80,106,.9],[710,275,286,297,145,.91],[758,560,330,261,114,.78],[994,309,220,280,90,.72],[900,615,321,253,112,.67]])for(let U=0;U<N;U++)l(T+s()*I,E+s()*R,A);for(let T=o.length-1;T>=0;T--){let{x:E,z:I}=o[T].base,R=.98585*(E-190.705)+.16761*(I-202.774),N=.98585*(I-202.774)-.16761*(E-190.705);(R>7.6&&R<16.7&&N>4.6&&N<14.2||I<-166&&I>-237&&Math.abs(E-245.3+.162*(I+237))<5.9||E>69&&E<97&&I>-207&&I<-179||E>-205&&E<-161&&I>22&&I<48)&&o.splice(T,1)}let{trees:h,heads:u}=t();for(let T=o.length-1;T>=0;T--)h.some(E=>E.base.distanceToSquared(o[T].base)<25)&&o.splice(T,1);o.push(...h);let f=new It(new rn(.68,1,1,6),new kt({color:6377792,roughness:1}),o.length),d=new li(1,1),m=d.attributes.position,y=new F;for(let T=0;T<m.count;T++)y.fromBufferAttribute(m,T),y.multiplyScalar(1+.13*Math.sin(14*y.x+7*y.y-12*y.z)),m.setXYZ(T,y.x,y.y,y.z);d.computeVertexNormals();let x=new It(d,new kt({roughness:1}),o.length*4),g=io(64),_=g.createRadialGradient(32,32,0,32,32,32);_.addColorStop(0,"rgba(18,33,13,.68)"),_.addColorStop(.65,"rgba(18,33,13,.2)"),_.addColorStop(1,"rgba(18,33,13,0)"),g.fillStyle=_,g.fillRect(0,0,64,64);let S=new It(new Wt(1,1).rotateX(-Math.PI/2),new Cn({map:new Et(g.canvas),transparent:!0,depthWrite:!1}),o.length),b=new dt,v=new ve,M=[4285233,6653762,3627577,7244093,4548406,5860914,3166e3];o.forEach(({base:T,h:E},I)=>{let R=E*(E>10?.185:.292);b.position.copy(T).y=E*.31,b.scale.set(E*.022,E*.62,E*.022),b.updateMatrix(),f.setMatrixAt(I,b.matrix),b.position.y=.055,b.scale.set(R*3.1,1,R*3.1),b.updateMatrix(),S.setMatrixAt(I,b.matrix);let N=M[Math.floor(s()*M.length)];for(let A=0;A<4;A++){let U=A*2.094+s()*.55,B=A===3?.85:.64+s()*.25;b.position.copy(T),b.position.y=E*(A===3?.82:.55+s()*.16),A!==3&&(b.position.x+=R*.57*Math.sin(U),b.position.z+=R*.57*Math.cos(U)),b.rotation.y=U,b.scale.set(B*R*.65,E*(E>10?.182:.158),B*R*.65),b.updateMatrix(),x.setMatrixAt(I*4+A,b.matrix),x.setColorAt(I*4+A,v.set(N).multiplyScalar(A===3?1.17:.78+.25*s()))}}),x.castShadow=x.receiveShadow=!0;let p=new li(1,0);for(let T of i.children){let E=T.userData.trees;if(!(E!=null&&E.length))continue;let I=E.length/2,R=new It(p,x.material,I),N=new It(f.geometry,f.material,I);for(let A=0;A<I;A++){let U=4.2+s()*3.6;b.position.set(E[A*2]/10,U*.34,E[A*2+1]/10),b.scale.set(.14,U*.68,.14),b.updateMatrix(),N.setMatrixAt(A,b.matrix),b.position.y=U*.76,b.scale.set(U*.37,U*.39,U*.35),b.updateMatrix(),R.setMatrixAt(A,b.matrix),R.setColorAt(A,v.set(M[A%M.length]))}R.castShadow=!0,T.add(N,R)}f.castShadow=f.receiveShadow=!0,x.material.name="grove_foliage",e.add(x.material),i.add(f,x,S);let w=T0();return w.grove(i,o),w.dress(i),{trees:o,heads:u,foliage:w}}var Il=Qt(tt.nodes.HYW),D0=Qt(tt.nodes.HYS).sub(Il),L0=Math.atan2(-D0.x,D0.z),I0=new WeakSet;function Ll(i){i.updateWorldMatrix(!0,!0);let e=new F,t=new Pe().makeRotationY(-L0).setPosition(Il);i.traverse(n=>{var l;if(!n.isMesh||((l=n.material)==null?void 0:l.name)!=="hy_stencil")return;let s=n.geometry;if(I0.has(s))return;let r=t.clone().invert().multiply(n.matrixWorld),a=r.clone().invert(),o=s.attributes.position,c=!1;for(let h=0;h<o.count;h++){if(e.fromBufferAttribute(o,h).applyMatrix4(r),Math.abs(e.x)>1.65||e.y<.13||e.y>.145)continue;let u=e.z<39,f=.128+(u?2.5:7.5)*93.57/12;Math.abs(e.z-f)>.81||(e.x*=u?-.845:.845,u&&(e.z=2*f-e.z),e.applyMatrix4(a),o.setXYZ(h,e.x,e.y,e.z),c=!0)}c&&(o.needsUpdate=!0,s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),I0.add(s))})}function N0(i,e){let t=vn(i,e,"弘毅文体馆西路 · 边线与排水"),{metal:n,frame:s}=t,{box:r,tube:a}=s(Il.x,Il.z,L0),o=tt.metresPerPixel*3.05,c=h=>Math.min(0,h)*.0318;function l(h,u,f,d,m,y,x){let g=c(d)-c(f),_=d-f;r(h,u+(c(d)+c(f))/2,(f+d)/2,m,y,Math.hypot(g,_),x,t.solid,Math.atan2(-g,_))}for(let h of[-1,1]){let f=h*(o-.21*tt.metresPerPixel);l(15328985,f,h===1?-4.925:-4.73,0,.122,.129,.009),l(15328985,f,0,4.83,.122,.129,.009),l(15975509,h*(o+.091),-5.95,h===1?0:-1.76,.174,.231,.123),h===1&&l(15975509,o+.091,0,.604,.174,.231,.123);for(let d=-5;d<93;d++){if(h<0&&d>=-2&&d<2)continue;let m=d+.27,y=h*(o+.093)+c(m),x=[16041045,15844438,16173406,15186259,15909209][(d+5)%5];r(x,y,m+.49,.237,.224,.973,.006,t.solid,d<0?-.0318:0),r(9991743,y,m,.18,.246,.012,.121)}for(let d=0;d<10;d++){let m=h*(o-.29),y=5+9.16*d;r(1513242,m,y,.149,.381,.676,.007);for(let x=-6;x<=6;x++)r(6181710,m+x*.0308,y,.158,.012,.661,.014,n);for(let x of[-1,0,1])r(6510931,m,y+x*.326,.159,.384,.026,.016,n)}}l(15777609,0,-.77,0,.122,.148,.01),l(15777609,0,0,2.82,.122,.148,.01);for(let h=0;h<5;h++){let u=4.09+h*18.38,f=4.58;a(7563107,[f,u,.228],[f,u,.242],.328),a(4340538,[f,u,.242],[f,u,.247],.302);for(let d of[-1,1])r(2104606,f+d*.19,u,.249,.027,.069,.006);for(let[d,m,y]of[[4.18,u+4.16,7425593],[4.48,u+9.22,5722705],[-4.83,u+6.9,6572860]]){r(2301471,d,m,.233,.559,.43,.014);for(let x=-8;x<=8;x++)r(y,d+x*.033,m,.242,.018,.414,.009,n);for(let x of[-1,1])r(y,d,m+x*.204,.243,.57,.025,.011,n)}}t.finish()}function p_(i){var r,a;let e=document.createElement("canvas");e.width=e.height=1536;let t=e.getContext("2d");t.setTransform(1.5,0,0,1.5,768,768);function n(o){t.beginPath();for(let c of o){let l=Qt(c);t.lineTo(l.x,l.z)}t.closePath()}t.fillStyle="#000000",t.fillRect(-512,-512,1024,1024);for(let o of tt.waters)n(o),t.fillStyle="#0000ff",t.fill();for(let{base:o,h:c}of i)t.beginPath(),t.arc(o.x,o.z,c*.28,0,Math.PI*2),t.fillStyle="rgb(0,"+Math.round(4*c)+",0)",t.fill();for(let o of tt.buildings){let c=(r={P01:19,P05:20,T01:22,T02:24,T03:24}[o.id])!=null?r:o.height;n(o.outline),t.fillStyle="rgb("+Math.round(4*c)+",0,0)",t.fill();for(let l of(a=o.courts)!=null?a:[])n(l),t.fillStyle="#000000",t.fill()}let s=new Et(e);return s.flipY=!1,s.minFilter=Dt,s.generateMipmaps=!1,s}var m_=`
varying vec3 surveyPoint;
uniform float qsDay;
float grainHash(vec2 p) {
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
  p3+=dot(p3,p3.yzx+19.19);
  return fract((p3.x+p3.y)*p3.z);
}
float grain(vec2 p) {
  vec2 a=floor(p),b=fract(p);
  b=b*b*(3.-2.*b);
  return mix(mix(grainHash(a),grainHash(a+vec2(1,0)),b.x),
             mix(grainHash(a+vec2(0,1)),grainHash(a+1.),b.x),b.y);
}`,Vu=`
float morningHash(vec2 a) {
  vec3 h=fract(a.xyx*vec3(.123,.157,.103));
  h+=dot(h,h.zxy+13.815);
  return fract((h.x+h.z)*h.y);
}
float cloudNoise(vec2 uv) {
  vec2 p=floor(uv), t=fract(uv);
  t=t*t*(3.-2.*t);
  return mix(mix(morningHash(p),morningHash(p+vec2(1,0)),t.x),
             mix(morningHash(p+vec2(0,1)),morningHash(p+1.),t.x),t.y);
}
float fairClouds(vec3 direction) {
  vec2 v=direction.xz/max(.09,direction.y+.035)*vec2(1.21,2.58)+7.4;
  float cloud=.53*cloudNoise(v)+.25*cloudNoise(2.11*v)+.13*cloudNoise(v*4.46)+.063*cloudNoise(v*9.8)+.027*cloudNoise(v*22.);
  return smoothstep(.506,.733,cloud)*smoothstep(.025,.175,direction.y);
}`,g_=`
varying vec4 paneCentre;
uniform sampler2D qsMap;
uniform float qsReflect;
uniform vec3 qsTint;
vec3 skyAndBuildings(vec3 origin,vec3 dir,float blur){
  vec3 sky=mix(vec3(.68,.827,.96),vec3(.084,.325,.742),sqrt(clamp(dir.y*1.63,0.,1.)));
  sky=mix(sky,vec3(1.02,1.04,1.1),.65*fairClouds(dir));
  sky+=vec3(1.,.91,.73)*4.*pow(clamp(dot(dir,normalize(vec3(.68,.91,.54))),0.,1.),165.);
  bool clearWall=false;
  float dist=2.;
  for(int i=0;i<20;i++){
    vec3 p=origin+dir*dist;
    vec3 cover=texture2D(qsMap,p.xz/1024.+.5).rgb;
    float rise=63.75*cover.r;
    if(rise<.6)clearWall=true;
    if(p.y<.05) {
      vec3 lawn=mix(vec3(.083,.113,.051),vec3(.165,.182,.128),grain(p.xz*.08));
      return mix(lawn,vec3(.085,.235,.246),cover.b);
    }
    if(p.y>49.)break;
    if(clearWall && rise>p.y && dist>4.){
      vec2 cell=vec2((p.x+p.z)/3.9,p.y/3.58);
      vec2 uv=abs(fract(cell)-.5);
      float win=1.-smoothstep(.228-blur,.267+blur,max(uv.x,uv.y));
      return mix(mix(vec3(.368,.349,.315),vec3(.057,.093,.121),win),sky,.0017*dist);
    }
    if(p.y<cover.g*63.75*(.78+.32*grain(p.xz*1.66)) && p.y>cover.g*16.){
      return mix(vec3(.023,.061,.031),vec3(.123,.191,.089),grain(p.xz*1.32));
    }
    dist=dist*1.18+1.74;
  }
  return sky;
}
`,x_=`
if(qsDay>.01){
  vec3 worldNormal=inverseTransformDirection(normal,viewMatrix);
  vec3 incident=normalize(surveyPoint-cameraPosition);
  vec2 tangent=normalize(vec2(worldNormal.z+.00001,-worldNormal.x));
  vec2 wall=vec2(dot(surveyPoint.xz,tangent),surveyPoint.y);
  vec3 centre=paneCentre.xyz;
  vec2 id=vec2(centre.x+1.817*centre.z,centre.y+.372*centre.z);
  if(paneCentre.w>5.75 || paneCentre.w<.0001)
    id+=vec2(floor(wall.x/1.43),floor((wall.y+.03)/3.55));
  float seed=grainHash(id);
  float tint=grainHash(id+43.53);
  float fade=1.-smoothstep(45.,185.,length(vViewPosition));
  float facing=clamp(dot(-incident,worldNormal),0.,1.);
  float fresnel=pow(1.-facing,4.);
  vec3 reflected=reflect(incident,worldNormal);
  reflected.y+=(seed-.5)*.011;
  reflected.xz+=tangent*.009*(tint-.5);
  vec3 outside=skyAndBuildings(surveyPoint,reflected,.025+.056*seed);
  vec2 back=wall+vec2(dot(tangent,incident.xz),incident.y)*(1.61/max(.22,facing));
  float transmittance=.12+.75*seed;
  float blinds=smoothstep(.683,.76,tint)*step(fract(wall.y/3.55),.79);
  vec3 interior=mix(vec3(.019,.035,.049),vec3(.17,.142,.102),tint*tint);
  interior*=.58+.44*grain(floor(back*vec2(.61,.33)));
  interior+=blinds*vec3(.111,.097,.071)*(.73+.27*cos(back.y*61.)*fade);
  vec3 tone=mix(qsTint,vec3(.98,.924,.851),.34*tint);
  tone*=mix(vec3(.87,1.01,.95),vec3(1.11,1.,1.05),seed);
  float reflectivity=mix(qsReflect*(.52+.64*tint),.88,fresnel);
  // Allow a small amount of real background to show through glazed openings.
  // Backed window inserts also have a recessed, parallax-shifted interior.
  diffuseColor.a*=1.-transmittance*(1.-fresnel)*(.20-.13*blinds);
  vec3 filtered=mix(outgoingLight*.44,interior*transmittance,.68);
  outgoingLight=mix(filtered,outside*tone,reflectivity)+.22*outgoingLight;
}
`,b_=`
if(qsDay>.01){
  vec3 pt=surveyPoint;
  vec3 n=abs(inverseTransformDirection(normal,viewMatrix));
  vec2 uv=n.y>.69 ? pt.xz : vec2(n.x>n.z?pt.z:pt.x,pt.y);
  float range=length(vViewPosition);
  float detail=1.-smoothstep(25.,112.,range);
  float speck=grain(uv*38.)-.5;
  float wash=grain(uv*.62)-.5;
  float contact=smoothstep(.01,1.85,pt.y);
  #ifdef QS_LEAF
    float cluster=grain(uv*3.78+pt.y)+.57*grain(uv*16.9);
    outgoingLight*=vec3(.98,1.03,.95)*(.35+.73*cluster+.32*detail*speck);
    outgoingLight+=vec3(.026,.043,.006)*smoothstep(.84,1.23,cluster);
  #elif defined(QS_GRASS)
    float patches=grain(uv*.211)+.5*grain(uv*.45+24.1);
    float blades=grain(uv*vec2(27.4,13.7))+.41*speck;
    vec3 meadow=mix(vec3(.73,.89,.7),vec3(1.22,1.064,.886),smoothstep(.25,1.15,patches));
    outgoingLight*=meadow*(.885+.23*grain(uv*3.24)+.46*detail*(blades-.51));
  #elif defined(QS_ROCK)
    float stratum=grain(uv*vec2(2.3,9.2)+1.3*wash);
    float mineral=grain(uv*87.);
    outgoingLight*=(.66+.35*stratum+.37*wash+.21*speck+.31*mineral)
        *mix(vec3(.64,.72,.59),vec3(1.),smoothstep(.07,.48,pt.y));
  #elif defined(QS_HILL)
    float forest=grain(uv*.086)*.73+grain(uv*.42)*.31+.24*grain(uv*.92);
    float ridges=grain((pt.xz+pt.y*.63)*.018);
    vec3 canopy=outgoingLight*(.45+.98*forest+.26*ridges);
    // Retain intermediate ridges under a blue aerial perspective.
    float aerial=.19+.39*smoothstep(270.,1580.,range);
    outgoingLight=mix(canopy,vec3(.19,.315,.454),aerial)*(.86+.23*forest+.065*ridges);
  #elif defined(QS_PAVEMENT)
    // Grey binder, warm aggregate and finer stone flecks at pedestrian range.
    vec3 binder=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.23,.63,.14))),.53);
    float wear=grain(uv*.175)+.59*grain(uv*1.87);
    float aggregate=grain(uv*84.1)-.5;
    float closeUp=1.-smoothstep(.002,.049,length(fwidth(uv)));
    outgoingLight=binder*vec3(1.27,1.13,1.04)*(.91+.15*wear+.25*detail*speck+.49*closeUp*aggregate)
        +vec3(.004,.003,.002)*wear;
  #elif defined(QS_GROUND)
    outgoingLight*=(.97+.18*wash+.17*detail*speck);
  #else
    outgoingLight*=(.986+.07*wash+.093*detail*speck)*(.764+.236*contact);
    #ifdef QS_TILE
      vec2 grid=abs(fract(uv*vec2(11.8,13.5))-.5);
      float mortar=smoothstep(.434,.498,max(grid.x,grid.y));
      outgoingLight*=1.-.173*mortar*(1.-smoothstep(.011,.083,length(fwidth(uv))));
    #endif
  #endif
}
`,v_=`
if(qsDay<.01 && surveyPoint.x>170.4 && surveyPoint.x<193. && surveyPoint.z>110.4 &&
    surveyPoint.z<115.5 && surveyPoint.z-.179*surveyPoint.x<81.03) {
  #ifdef QS_SIGN
    if(surveyPoint.y>3.17)outgoingLight+=vec3(2.41,.033,.016);
  #else
    float shelf=grain(floor(vec2(surveyPoint.x*5.,surveyPoint.y*2.7)));
    outgoingLight+=mix(vec3(.31,.47,.59),vec3(.73,.86,.86),shelf)*(.42+.58*smoothstep(.6,2.55,surveyPoint.y));
  #endif
}`,F0=/glass|glazing|aerial_window|ls_pane|survey_blue|window_lit|zijin_night_/;function ss(i){var f,d;if(!F0.test((f=i.material)==null?void 0:f.name))return;let e=i.geometry,t=e.attributes.position;if(e.attributes.qsPanel)return;let n=new Int32Array(t.count),s=new Gt(new Float32Array(t.count*4),4);for(let m=0;m<t.count;m++)n[m]=m;function r(m){for(;n[m]!==m;)n[m]=n[n[m]],m=n[m];return m}let a=new Map,o=e.index,c=new F;for(let m=0;m<t.count;m++){c.fromBufferAttribute(t,m);let y=[c.x,c.y,c.z].map(x=>Math.round(x*1e3)).join(",");a.has(y)?n[m]=a.get(y):a.set(y,m)}let l=m=>o?o.getX(m):m;for(let m=0;m<((d=o==null?void 0:o.count)!=null?d:t.count);m+=3){let y=r(l(m));n[r(l(m+1))]=y,n[r(l(m+2))]=y}let h=new Map;for(let m=0;m<t.count;m++){let y=r(m);h.has(y)||h.set(y,new Ft),h.get(y).expandByPoint(c.fromBufferAttribute(t,m))}let u=new F;for(let m=0;m<t.count;m++){let y=h.get(r(m));y.getCenter(c),y.getSize(u),s.setXYZW(m,c.x,c.y,c.z,Math.max(u.x,u.y,u.z))}e.setAttribute("qsPanel",s)}function U0(i,e){let t={value:1},n={value:p_(e)},s=new WeakSet,r=Math.min(12,i.capabilities.getMaxAnisotropy());function a(o){for(let c of o){if(!c.isMeshStandardMaterial||s.has(c))continue;s.add(c);for(let p of[c.map,c.normalMap])p&&(p.anisotropy=r);let l=c.name,h=F0.test(l),u=/^leaf|_leaf|canopy_leaf|grove_foliage/.test(l)&&!h,f=/^qs_turf|grass|_lawn|lawn_far|^green_[abc]/.test(l),d=/rock|qs_stone/.test(l),m=/^hills|^forest/.test(l),y=/^qs_(asphalt|slab|turf|curb)|pavers?|grass_bank|^grass$|sidewalk/.test(l),x=/mosaic|tile_[0-5]|lab_tile|aerial_wall|dorm_wall/.test(l),g=l==="care_merlot"||l==="care_glass";if(!g&&!h&&!u&&!y&&!f&&!d&&!x&&!m&&!/stone|granite|ashlar|porch|base|wall|trim|roof|survey_brick|qs_band/.test(l))continue;let _=/survey_blue|pond_glass|entry_glass|lab_glass/.test(l),S=_?12115706:/green|dorm|ls_pane/.test(l)?11262677:12703469;h&&(c.roughness=_?.129:.213,c.metalness=.18,c.transparent=!0,/canopy_glass/.test(l)&&(c.transparent=!0,c.opacity=.68,c.depthWrite=!1));let b=c.onBeforeCompile,v=c.customProgramCacheKey(),M=g&&!h?"SIGN":h?"PANE":u?"LEAF":f?"GRASS":d?"ROCK":m?"HILL":l.startsWith("qs_asphalt")?"PAVEMENT":y?"GROUND":x?"TILE":"WALL";c.customProgramCacheKey=()=>v+"-survey-"+M+(g?"-market":""),c.onBeforeCompile=(p,w)=>{b.call(c,p,w),Object.assign(p.uniforms,{qsMap:n,qsDay:t,qsReflect:{value:_?.465:/hy_glass|shade/.test(l)?.245:.303},qsTint:{value:new ve(S)}}),p.vertexShader=`varying vec3 surveyPoint;
`+p.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vec4 sourcePoint=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            sourcePoint=instanceMatrix*sourcePoint;
          #endif
          surveyPoint=(modelMatrix*sourcePoint).xyz;`),h&&(p.vertexShader=`attribute vec4 qsPanel; varying vec4 paneCentre;
`+p.vertexShader.replace("#include <project_vertex>",`
              #include <project_vertex>
              vec4 centre=vec4(qsPanel.xyz,1.);
              #ifdef USE_INSTANCING
                centre=instanceMatrix*centre;
              #endif
              paneCentre=vec4((modelMatrix*centre).xyz,qsPanel.w);
            `)),p.fragmentShader="#define QS_"+M+`
`+m_+(h?Vu+g_:"")+`
`+p.fragmentShader.replace("#include <opaque_fragment>",(h?x_:b_)+(g?v_:"")+`
#include <opaque_fragment>`)},c.needsUpdate=!0}}return{register:a,night(o){t.value=o?0:1}}}function O0(i,e,t,n){let s=vn(i,e,"博文图书馆前 · 车库导向与临水广场"),{metal:r,solid:a,lamp:o,texture:c}=s,l=s.frame(36.704,-11.02,1.687),{box:h,tube:u,oval:f,at:d}=l,m=12501957,y=3290166,x=15870563,g=15921901,_='px "Microsoft YaHei",sans-serif',S=c("plaza_cone_lettering",1024,768,P=>{P.fillStyle="#f22c60",P.fillRect(0,0,1024,768),P.fillStyle="#ffe718",P.fillRect(0,169,1024,541);for(let G=0;G<4;G++){let z=256*G,D=G%2?["平安校园","共建共享"]:["规范停车","文明你我"];P.lineWidth=8,P.strokeStyle=P.fillStyle="#201e20",P.beginPath(),P.arc(z+82,232,40,0,2*Math.PI);for(let k of[1,-1])P.moveTo(z+52,232-29*k),P.lineTo(z+112,232+29*k);P.stroke(),P.font="bold 68"+_,D.forEach((k,X)=>[...k].forEach((W,H)=>P.fillText(W,z+81+X*85,320+73*H+X*81)))}}),b=new rn(.065,.196,.595,4,1,!1,Math.PI/4),v=new $i(.043,.014,6,15);function M(P,G,z=.257,D=-.73){h(2302505,P,G,z+.025,.388,.388,.05,a,D),h(x,P,G,z+.066,.312,.312,.044,a,D),l.shape(b,g,P,G,z+.371,1,1,1,S,D),l.shape(v,x,P,G,z+.696,1,1,1,a,D)}let p=[[10.15,19.32],[12.26,19.56],[14.3,20.03],[16.09,20.64],[17.64,21.04],[19.43,21.17],[20.53,20.37]],w=s.material("bowen_apron_granite",{roughness:.65});h(8354677,9.7,-19.72,.254,10.62,6.29,.142,w);for(let P=0;P<10;P++)for(let G=0;G<7;G++){let z=G===5||P===8?7697782:[11710120,12236979,11973806,12500150][(P*5+G*7+P*G)%4];h(z,4.921+P*1.062,-17.024-G*.898,.329,1.052,.889,.014,w)}for(let[P,G]of p)M(P,-G,P<15?.336:.257);M(-11.4,-13.25),M(-20.37,-14.52);let T;for(let[P,G]of[[23.62,22.42],[25.96,22.76],[28.7,22.71],[31.3,22.88],[34.2,22.91],[37,22.9],[39.89,22.96],[42.81,22.89]]){let z=P<24?.184:.195;if(M(P,-G,z,-.21),T){let D=[(T[0]+P)*.5,(-G+T[1])*.5,.76];u(12956051,T,D,.014,a),u(12956051,D,[P,-G,.878],.014,a)}T=[P,-G,.878]}h(9801346,39.83,-23.36,-.06,34.52,.59,.527),h(6511430,39.86,-24.97,-.274,34.44,2.71,.78);let E=s.material("bowen_lawn");h(7965512,39.86,-24.97,.143,34.44,2.71,.12,E);for(let P=0;P<33;P++)h(P%4===0?11709090:11248534,23.32+P*1.03,-23.27,.224,1.02,.38,.09);for(let P=0;P<=5;P++){let G=6.28+P*3.021,z=-22.72;h(10263705,G,z,.779,.453,.42,1.093),h(5658456,G,z+.213,.73,.215,.027,.6,r),h(10394516,G,z,1.327,.502,.521,.096),h(y,G,z,1.48,.316,.32,.214,r),h(15134703,G,z+.164,1.48,.24,.012,.152,o);for(let D of[-.058,.058])h(y,G+D,z+.179,1.48,.018,.018,.154,r);if(P!==5){h(7488310,G+1.51,z,1.15,3.03,.115,.109);for(let D=0;D<6;D++)u(m,[G,z,.42+.12*D],[G+3.02,z,.42+.12*D],.019);for(let D of[.89,2.1])u(m,[G+D,z,.251],[G+D,z+.132,1.13],.037)}}for(let P=0;P<2;P++){let G=-21.8+.49*P;h(m,20.71,G,.677,.342,.47,.805,r),h(y,20.514,G,.947,.028,.355,.192),h(P?4279633:4290210,20.515,G,.63,.019,.236,.254)}h(y,20.7,-21.566,1.13,.543,1.081,.068),h(10789018,17.91,-22.15,.671,2.21,.43,.127);for(let P of[17.14,18.67])h(9604999,P,-22.15,.449,.21,.378,.369);function I(P,G,z,D){let k=(W,H)=>[P+W*Math.cos(z),G+W*Math.sin(z),H];for(let W of[.292,.571])u(m,k(0,W),k(D,W),.023);for(let W of[0,D])u(m,k(W,.26),k(W,.57),.022);let X=Math.ceil(D/.51);for(let W=0;W<X;W++)for(let H of[-1,1])u(m,k((W+.5)*D/X,.305),k((W+.5+.46*H)*D/X,.551),.014)}I(-11.19,-13.32,0,3.51),I(-11.29,-13.22,Math.PI/2,6.8),I(8.43,-14.74,0,3.54),I(18,-15.12,0,3.76);for(let P=0;P<9;P++)f(5007398,-8.1,-6.9-P*.746,.725,.422,.417,.49);h(y,-7.66,-10.54,.27,.171,7.27,.016);for(let P=0;P<83;P++)h(m,-7.66,-6.96-P*.087,.281,.17,.018,.006,r);function R(P,G,z,D){u(14869727,[P,G,.253],[P,G,z-1.03],.075),u(m,[P,G,.26],[P,G,.656],.098);function k(X){let W=X*Math.PI/24;return[P+D*(1-Math.cos(W)),G,z-1.04+Math.sin(W)]}for(let X=0;X<12;X++)u(14869727,k(X),k(X+1),.056);h(5527893,P+D*1.3,G,z,.784,.289,.093,r),h(g,P+D*1.3,G,z-.057,.747,.245,.036,o),n.push(d(P+D*1.3,G,z-.09))}R(-7.89,-13.49,6.35,-1),R(19.84,-14.82,6.48,1);let N=c("bowen_exit_sign",400,604,P=>{P.fillStyle="#214777",P.fillRect(0,0,400,604),P.strokeStyle=P.fillStyle="#f5fbff",P.lineWidth=7,P.strokeRect(9,9,382,586),P.font="bold 135"+_,P.fillText("车 库",200,133),P.fillText("出 口",200,324),P.font="bold 80"+_,P.fillText("注意安全",200,515)});l.face(N,-7.89,-13.593,3.51,.764,1.15,Math.PI),l.face(N,-7.89,-13.387,3.51,.764,1.15),f(13879217,-7.89,-13.32,2.38,.396,.058,.396);let A=c("bowen_slow_sign",512,470,P=>{for(let[G,z]of[["#292721",1],["#f8cd80",.827]])P.fillStyle=G,P.beginPath(),P.moveTo(256,289-274*z),P.lineTo(256-249*z,289+166*z),P.lineTo(256+249*z,289+166*z),P.closePath(),P.fill();P.fillStyle="#352a25",P.font="bold 183"+_,P.fillText("慢",256,301)},{alphaTest:.35,side:wt});l.face(A,19.73,-14.87,2.46,.827,.758,1.95),h(12334645,19.822,-14.91,1.73,.293,.124,.277);let U=c("bowen_entry_sign",400,570,P=>{P.fillStyle="#154378",P.fillRect(0,0,400,570),P.strokeStyle=P.fillStyle="#f5fbff",P.lineWidth=7,P.strokeRect(7,7,386,556),P.font="bold 133"+_,P.fillText("车 库",200,113),P.fillText("入 口",200,260),P.font="bold 170"+_,P.fillText("↱",200,436)});u(m,[23.01,-22.53,.23],[23.01,-22.53,4.57],.075),u(m,[23.01,-22.53,4.5],[23.01,-21.35,4.5],.036),h(4737097,23.01,-22.76,3.98,.242,.41,.553,r);for(let P of[21.39,21.99])h(g,23.01,-P,4.61,.309,.166,.141);l.face(U,22.91,-22.53,3.14,.74,1.06,Math.PI/2);let B=s.material("bowen_canopy_glass",{color:10720102,side:wt});for(let P=0;P<8;P++){let G=1.3875+P*1.573-2.58;h(11050357,-25.127,-G,3.374,4.94,1.52,.033,B),h(P%3?4014399:m,-25.127,-G-.78,3.419,5.053,.059,.084,r)}for(let P=0;P<=4;P++)h(4540738,-27.607+1.24*P,-4.35,3.363,.05,13.082,.071,r);for(let P=0;P<46;P++){let G=-4.45+5.61*Math.cos(1.71*P);f(P%2?9331760:11768385,-25.17+2.27*Math.sin(37.1*P),G,3.401,.028,.071,.008,P*2.5)}for(let[P,G,z]of[[-28.83,1.81,9.63],[-29.07,6.03,10.42],[-39.21,4.78,9.73],[21.76,15.98,9.1],[30.75,14.96,9.61],[29.44,24.86,9.32],[38.11,24.91,9.45]]){t.push({base:d(P,-G,0),h:z});for(let D=0;D<3;D++){let k=D*Math.PI*2/3;u(6313541,[P-.86*Math.cos(k),-G-.86*Math.sin(k),.19],[P,-G,2.241],.039,a)}}s.finish();for(let P of s.root.children)P.material===B&&ss(P)}var k0={source:"https://www.fafu.edu.cn/_t22/5254/listm.htm",reference:"FAFU VIS Manual (2014), B-001 bilingual wordmark",contours:[[[.434577,.052857],[.437089,.055791],[.438501,.061095],[.438075,.080318],[.43623,.099541],[.436839,.105033],[.439835,.106884],[.461804,.109479],[.467296,.112898],[.468822,.116018],[.467296,.119707],[.461804,.122484],[.459058,.122533],[.448073,.117746],[.439835,.115901],[.437089,.116533],[.434953,.118764],[.436806,.12151],[.44674,.129748],[.446158,.132494],[.443963,.135241],[.444178,.137987],[.445327,.139016],[.453566,.140087],[.461804,.142964],[.486519,.153203],[.497504,.159132],[.5,.162702],[.499691,.165448],[.497702,.168194],[.494757,.169687],[.481027,.169778],[.461804,.166582],[.459058,.166572],[.45781,.168194],[.463448,.181924],[.487591,.20664],[.493135,.217624],[.493287,.22037],[.492011,.223286],[.475535,.22357],[.45082,.215839],[.434343,.208633],[.43313,.209386],[.432951,.212132],[.439835,.215524],[.442581,.220104],[.451408,.228608],[.452308,.231355],[.452219,.236847],[.445327,.242482],[.439835,.241302],[.438718,.239593],[.432804,.223116],[.429752,.217624],[.41512,.210707],[.411001,.20664],[.411026,.203893],[.416022,.198401],[.416712,.195655],[.41682,.190163],[.41512,.187272],[.409628,.186783],[.406403,.190163],[.402584,.201147],[.398643,.206809],[.393151,.208156],[.390405,.20784],[.389325,.20664],[.392098,.190163],[.395897,.179178],[.398643,.177552],[.406593,.176432],[.404905,.17094],[.399693,.165448],[.398614,.162702],[.401389,.161262],[.409628,.169109],[.412374,.170146],[.417866,.169601],[.420612,.168024],[.423633,.162702],[.423503,.157209],[.404136,.149734],[.387659,.141668],[.382597,.137987],[.376674,.131465],[.373928,.130942],[.372376,.132494],[.372292,.135241],[.37543,.140733],[.380408,.146225],[.380756,.148971],[.379421,.149982],[.376674,.148672],[.361571,.132494],[.359064,.127002],[.357336,.113272],[.357701,.110525],[.360198,.108833],[.368436,.11157],[.371182,.114248],[.375409,.12151],[.387659,.133034],[.395897,.139031],[.423358,.151834],[.426105,.15271],[.431597,.151202],[.442581,.151574],[.448073,.155079],[.456312,.157978],[.472788,.158543],[.474266,.157209],[.472788,.154049],[.46455,.150775],[.434343,.144033],[.433789,.143479],[.435878,.137987],[.434343,.134607],[.409628,.130359],[.404136,.127322],[.403312,.124256],[.404655,.12151],[.406882,.120073],[.41512,.120081],[.418842,.118764],[.419418,.116018],[.417866,.113503],[.412374,.109319],[.404136,.106726],[.390405,.106208],[.387516,.102287],[.389419,.096795],[.393151,.09562],[.412374,.102846],[.420612,.10328],[.422397,.099541],[.421606,.077572],[.417866,.070048],[.412374,.068292],[.406882,.068432],[.393151,.073365],[.382167,.073399],[.380735,.07208],[.390405,.066221],[.395897,.064493],[.420612,.052265],[.431597,.051683]],[[-.099964,.055603],[-.095657,.057815],[-.081927,.070327],[-.076435,.073262],[-.070942,.073522],[-.057212,.065679],[-.046227,.065294],[-.043481,.066418],[-.041765,.069334],[-.041923,.074826],[-.046227,.078919],[-.05172,.081718],[-.052968,.083064],[-.053077,.08581],[-.052871,.088557],[-.05172,.089771],[-.040021,.096795],[-.040054,.102287],[-.046227,.10874],[-.057212,.108652],[-.058442,.110525],[-.055695,.116018],[-.043481,.127732],[-.042412,.129748],[-.042424,.135241],[-.043828,.137987],[-.048973,.140903],[-.068196,.137737],[-.069444,.140733],[-.067667,.143479],[-.055903,.151717],[-.055169,.154463],[-.0573,.162702],[-.037122,.184671],[-.02907,.201147],[-.025792,.214878],[-.027005,.217177],[-.029751,.218448],[-.035243,.218418],[-.046227,.213949],[-.054466,.212906],[-.055855,.214878],[-.050685,.225862],[-.050673,.231355],[-.053277,.236847],[-.057212,.240274],[-.059958,.240926],[-.063585,.236847],[-.065036,.225862],[-.070142,.212132],[-.07489,.20664],[-.081927,.202324],[-.087419,.201263],[-.092911,.202296],[-.098404,.207252],[-.10115,.208276],[-.103896,.205864],[-.114076,.190163],[-.113161,.187417],[-.110667,.184671],[-.106642,.171801],[-.103896,.167587],[-.10115,.166897],[-.097146,.173686],[-.096327,.179178],[-.090869,.190163],[-.087419,.192085],[-.081927,.19218],[-.080594,.190163],[-.081897,.187417],[-.089682,.181924],[-.089056,.173686],[-.092053,.165448],[-.102139,.154463],[-.103337,.148971],[-.102873,.146225],[-.10115,.144408],[-.098404,.143729],[-.092911,.144558],[-.081927,.148941],[-.078834,.146225],[-.087419,.133735],[-.092911,.12896],[-.11488,.114338],[-.127238,.102287],[-.137917,.088557],[-.145203,.074826],[-.14941,.063842],[-.147834,.061126],[-.142341,.061635],[-.139595,.062819],[-.131357,.070134],[-.125865,.071669],[-.120912,.080318],[-.105903,.096795],[-.101534,.105033],[-.098404,.10629],[-.096858,.105033],[-.097155,.094049],[-.110283,.063842],[-.110542,.061095],[-.110562,.055603],[-.109388,.053551],[-.103896,.053731]],[[.10627,.052857],[.108903,.058349],[.109978,.077572],[.107384,.143479],[.109081,.165448],[.113047,.169231],[.135016,.179008],[.137674,.181924],[.130433,.203893],[.126778,.209179],[.124032,.21123],[.121972,.209386],[.125085,.192909],[.124355,.190163],[.11854,.183339],[.113047,.182588],[.111095,.184671],[.114978,.225862],[.114222,.239593],[.113047,.240987],[.110301,.240665],[.109587,.239593],[.108887,.225862],[.100698,.198401],[.099229,.176432],[.097204,.17094],[.090529,.162702],[.08284,.158442],[.074602,.157889],[.073372,.159956],[.074404,.165448],[.085586,.17339],[.087072,.176432],[.08212,.181924],[.079374,.190163],[.078157,.20664],[.074602,.213273],[.071856,.212711],[.070248,.209386],[.067761,.201147],[.064742,.181924],[.060871,.177112],[.052633,.173294],[.03796,.17094],[.037016,.168194],[.038256,.165448],[.044394,.159759],[.054231,.154463],[.058955,.148971],[.056116,.137987],[.053402,.132494],[.033163,.110525],[.027802,.102287],[.024876,.091303],[.026248,.080318],[.027918,.078838],[.03341,.079726],[.044394,.097915],[.049887,.102171],[.052633,.102511],[.056253,.096795],[.056826,.094049],[.057444,.074826],[.061263,.069334],[.063617,.067936],[.066363,.067871],[.06874,.069334],[.069824,.07208],[.069738,.099541],[.071856,.101991],[.077348,.101991],[.080094,.103596],[.091078,.120704],[.093825,.119832],[.095447,.116018],[.097576,.102287],[.095942,.088557],[.095792,.063842],[.102063,.054148],[.104809,.051883]],[[-.467767,.052857],[-.462843,.061095],[-.461115,.069334],[-.46028,.077572],[-.461283,.094049],[-.459046,.105033],[-.451643,.113272],[-.445048,.127002],[-.438922,.134848],[-.43343,.128513],[-.430683,.12884],[-.419699,.137987],[-.411461,.150204],[-.403222,.156523],[-.401804,.154463],[-.410259,.143479],[-.411491,.137987],[-.408715,.13647],[-.39773,.13647],[-.394984,.137113],[-.390229,.140733],[-.39046,.154463],[-.387654,.159956],[-.380051,.168194],[-.3748,.176432],[-.3748,.179178],[-.378364,.184671],[-.381253,.186235],[-.386746,.18327],[-.403222,.167356],[-.403943,.17094],[-.401535,.176432],[-.39773,.18093],[-.384,.191596],[-.380249,.195655],[-.370269,.210164],[-.359284,.215972],[-.350365,.223116],[-.350124,.228608],[-.353792,.232193],[-.359284,.232365],[-.370269,.224853],[-.381253,.218962],[-.39773,.210955],[-.408715,.206959],[-.411461,.204846],[-.413055,.198401],[-.419012,.187417],[-.42434,.179178],[-.431376,.17094],[-.441496,.151717],[-.44716,.145135],[-.449906,.144504],[-.45078,.146225],[-.448236,.157209],[-.446111,.159956],[-.445764,.17094],[-.44716,.172494],[-.455399,.171435],[-.463637,.168605],[-.471875,.163312],[-.487143,.148971],[-.491551,.143479],[-.492562,.140733],[-.491487,.137987],[-.488352,.136357],[-.477367,.135357],[-.474621,.135856],[-.469129,.139599],[-.466383,.13915],[-.465663,.135241],[-.468392,.127002],[-.474591,.116018],[-.491098,.098243],[-.499506,.08581],[-.5,.07208],[-.497651,.066588],[-.493844,.063754],[-.488352,.064967],[-.480114,.07307],[-.477367,.07453],[-.474621,.072956],[-.475723,.055603],[-.471875,.051962],[-.469129,.051766]],[[-.245926,.055603],[-.243948,.05668],[-.238455,.06432],[-.21374,.065423],[-.20001,.071365],[-.196533,.074826],[-.20001,.077868],[-.208248,.078481],[-.224725,.07421],[-.230217,.07439],[-.235709,.076358],[-.239938,.080318],[-.239565,.08581],[-.236581,.091303],[-.223559,.105033],[-.220845,.110525],[-.220866,.12151],[-.226708,.137987],[-.225244,.148971],[-.221979,.153734],[-.205875,.17094],[-.204838,.173686],[-.206332,.184671],[-.199495,.201147],[-.199535,.209386],[-.201279,.212132],[-.202756,.213335],[-.219233,.21362],[-.222538,.217624],[-.227275,.228608],[-.230217,.231743],[-.232963,.232712],[-.238455,.232377],[-.242069,.228608],[-.241498,.209386],[-.240465,.203893],[-.24272,.198401],[-.243948,.197306],[-.252186,.196109],[-.258359,.192909],[-.257678,.189643],[-.243948,.18254],[-.241676,.179178],[-.242124,.17094],[-.243227,.168194],[-.252186,.15715],[-.260424,.153985],[-.268663,.153301],[-.26984,.154463],[-.273288,.17094],[-.27602,.179178],[-.277938,.181924],[-.282393,.186459],[-.285139,.187417],[-.293378,.186994],[-.29486,.184671],[-.294894,.165448],[-.292436,.154463],[-.290632,.151806],[-.285646,.148971],[-.283253,.146225],[-.281478,.143479],[-.279677,.135241],[-.282393,.128918],[-.287885,.142024],[-.290775,.137987],[-.289115,.127002],[-.28464,.116018],[-.282908,.107779],[-.282868,.102287],[-.28894,.099541],[-.289179,.094049],[-.287915,.091303],[-.285139,.089277],[-.276901,.086531],[-.271409,.083339],[-.270688,.080318],[-.274155,.07884],[-.285139,.078396],[-.304362,.079088],[-.307108,.084142],[-.309854,.084723],[-.318093,.083453],[-.324316,.080318],[-.322807,.077572],[-.315347,.07083],[-.301616,.0665],[-.257678,.067718],[-.254932,.066144],[-.24944,.056082]],[[-.432793,.212132],[-.429486,.214878],[-.429333,.22037],[-.42989,.223116],[-.43343,.226933],[-.441668,.229323],[-.44716,.228751],[-.454712,.225862],[-.456113,.223116],[-.455399,.221024],[-.453775,.217624],[-.449906,.214232],[-.441668,.211338]],[[.221071,.077572],[.228384,.084216],[.240543,.099541],[.251533,.116018],[.252069,.118764],[.258591,.129446],[.310768,.144248],[.313514,.145504],[.315573,.148971],[.313514,.151833],[.294291,.166002],[.291659,.165448],[.293305,.157209],[.292179,.151717],[.286053,.145456],[.272322,.142297],[.264084,.142168],[.262806,.143479],[.265551,.154463],[.270385,.165448],[.278801,.190163],[.278905,.195655],[.269576,.212098],[.26683,.215447],[.261338,.219152],[.258692,.217624],[.260607,.201147],[.257739,.190163],[.251241,.148971],[.248276,.140733],[.243908,.135241],[.236623,.131552],[.211908,.123503],[.195431,.12168],[.19447,.118764],[.194652,.116018],[.19625,.113272],[.200923,.109779],[.225638,.113992],[.228384,.113729],[.23072,.110525],[.228582,.105033],[.222892,.09697],[.220146,.09375],[.211908,.087756],[.206415,.085195],[.189939,.084644],[.188225,.083064],[.192685,.079057],[.198177,.076858],[.2174,.076734]],[[.439835,.161933],[.437089,.161842],[.433823,.165448],[.433255,.17094],[.437089,.17497],[.453566,.184351],[.45614,.187417],[.452291,.195655],[.452241,.198401],[.453449,.203893],[.456871,.209386],[.461804,.213416],[.467296,.215512],[.472788,.215723],[.475419,.212132],[.473868,.20664],[.451189,.173686],[.442581,.163266]],[[-.068196,.176315],[-.070942,.175308],[-.073688,.175499],[-.074125,.176432],[-.066787,.192909],[-.062704,.197791],[-.057212,.202141],[-.05172,.202177],[-.049742,.201147],[-.051161,.192909],[-.054466,.187756],[-.059958,.181598]],[[-.216486,.185891],[-.219233,.186059],[-.220148,.187417],[-.219936,.190163],[-.217065,.195655],[-.21374,.198518],[-.210671,.195655],[-.210745,.192909],[-.21374,.188016]],[[.437089,.184092],[.434343,.183797],[.433032,.184671],[.432837,.187417],[.434343,.19535],[.437089,.196623],[.442149,.192909],[.443426,.190163],[.441871,.187417]],[[-.113538,.159956],[-.112358,.162702],[-.112457,.173686],[-.114234,.179178],[-.120372,.185703],[-.123119,.186136],[-.12711,.181924],[-.127247,.165448],[-.123119,.159461],[-.117626,.158493]],[[.384624,.168194],[.390725,.176432],[.384913,.185921],[.379421,.186224],[.378056,.184671],[.376559,.179178],[.37869,.17094],[.382167,.167019]],[[.426105,.176798],[.422282,.179178],[.423358,.180873],[.426105,.181072],[.427657,.179178]],[[-.419699,.162735],[-.422069,.165448],[-.419699,.168311],[-.416953,.168283]],[[-.425191,.155499],[-.427142,.157209],[-.422445,.165087],[-.419731,.162702]],[[-.073688,.155769],[-.084673,.155881],[-.08576,.157209],[-.085232,.159956],[-.081927,.162248],[-.070942,.162038],[-.06899,.159956]],[[-.427937,.151031],[-.428974,.154463],[-.427937,.156208],[-.426454,.154463]],[[.074602,.112752],[.069673,.113272],[.068294,.116018],[.068194,.124256],[.072931,.135241],[.077348,.140792],[.085586,.147508],[.093825,.152437],[.09734,.148971],[.098237,.146225],[.095092,.137987],[.086796,.129748],[.081384,.118764]],[[-.252186,.0798],[-.254932,.079025],[-.260424,.082741],[-.263939,.088557],[-.26738,.102287],[-.267884,.132494],[-.26719,.137987],[-.265917,.13953],[-.254932,.143893],[-.24944,.144763],[-.248364,.143479],[-.248309,.140733],[-.250681,.129748],[-.251589,.116018],[-.254117,.105033],[-.258573,.094049],[-.251534,.08581],[-.251024,.083064]],[[-.395141,.055603],[-.381575,.063842],[-.37721,.069334],[-.373494,.083064],[-.363312,.107779],[-.362628,.129748],[-.364777,.134914],[-.367523,.135832],[-.381253,.133333],[-.403222,.127517],[-.419699,.120128],[-.43343,.10961],[-.438922,.114167],[-.444414,.109386],[-.448027,.102287],[-.450401,.091303],[-.450929,.077572],[-.448273,.069334],[-.444112,.063842],[-.438922,.060415],[-.436176,.060415],[-.43343,.061996],[-.431837,.074826],[-.429547,.080318],[-.427937,.081951],[-.425191,.081605],[-.424055,.080318],[-.423791,.074826],[-.427137,.069334],[-.425191,.066704],[-.419699,.064879],[-.405968,.054469],[-.39773,.054449]],[[-.073688,.115581],[-.079181,.115719],[-.084673,.118764],[-.082584,.124256],[-.070942,.130824],[-.062704,.13094],[-.060108,.129748],[-.061365,.124256],[-.064246,.118764]],[[.143083,.113272],[.151218,.124256],[.15233,.127002],[.151493,.127933],[.148747,.126316],[.143255,.125379],[.121286,.128586],[.117859,.127002],[.124032,.12079],[.137762,.11171],[.140509,.11067]],[[-.389492,.088348],[-.389906,.110525],[-.392537,.118764],[-.392061,.12151],[-.384,.124735],[-.375761,.125171],[-.374486,.12151],[-.374916,.116018],[-.380884,.099541],[-.386746,.090052]],[[-.235709,.104889],[-.239107,.107779],[-.239142,.110525],[-.235709,.115165],[-.231958,.113272],[-.231812,.110525],[-.231995,.107779]],[[.304718,.069334],[.310563,.07208],[.326268,.08581],[.328448,.088557],[.327244,.090181],[.310768,.089091],[.305275,.090001],[.298175,.094049],[.283307,.106547],[.277814,.108903],[.275068,.109152],[.273141,.107779],[.278645,.096795],[.282832,.083064],[.286773,.074826],[.294291,.06851],[.299783,.067897]],[[-.416953,.09815],[-.419699,.097349],[-.42259,.099541],[-.422505,.102287],[-.420676,.105033],[-.416953,.106252],[-.415599,.105033],[-.415341,.102287],[-.415606,.099541]],[[-.087419,.073728],[-.090165,.073376],[-.091538,.074826],[-.090282,.088557],[-.087694,.099541],[-.084673,.103393],[-.081927,.104737],[-.079524,.102287],[-.080706,.094049],[-.077808,.083064],[-.081927,.07675]],[[-.405968,.09091],[-.40956,.094049],[-.409866,.096795],[-.408715,.098756],[-.405968,.09913],[-.402973,.096795],[-.402876,.094049]],[[-.125865,.088497],[-.128611,.087168],[-.130608,.088557],[-.129774,.091303],[-.127315,.094049],[-.125865,.09529],[-.123119,.095289],[-.122467,.094049],[-.123288,.091303]],[[-.400476,.066499],[-.403222,.066557],[-.40506,.069334],[-.403222,.074826],[-.39773,.077822],[-.394984,.076778],[-.393318,.074826],[-.393611,.07208],[-.395639,.069334]],[[-.285897,681e-6],[-.282393,.002081],[-.278534,.006173],[-.277621,.011665],[-.27909,.014411],[-.285975,.014411],[-.28739,.011665],[-.281656,.008919],[-.285139,.004923],[-.290632,.004401],[-.295657,.006173],[-.297921,.008919],[-.299369,.011665],[-.299284,.017158],[-.296124,.021778],[-.293378,.023791],[-.287885,.024023],[-.282393,.021604],[-.281056,.02265],[-.281633,.025396],[-.290632,.02823],[-.296124,.026832],[-.302955,.019904],[-.303843,.014411],[-.303057,.008919],[-.299323,.003427],[-.296124,.001656],[-.290632,35e-6]],[[-.216929,681e-6],[-.212415,.003427],[-.212959,.006173],[-.21374,.006936],[-.216486,.005011],[-.219233,.004621],[-.224725,.004902],[-.22899,.008919],[-.230609,.014411],[-.228844,.019904],[-.224725,.023668],[-.216486,.023737],[-.21374,.021856],[-.212499,.025396],[-.219233,.028172],[-.227471,.026696],[-.234032,.019904],[-.234767,.014411],[-.234147,.008919],[-.230217,.003726],[-.227471,.001897],[-.221979,108e-6]],[[.088075,681e-6],[.093825,.003284],[.096571,.006295],[.0992,.014411],[.097997,.019904],[.093825,.024981],[.091078,.02684],[.085586,.028258],[.077348,.026174],[.074602,.023884],[.071856,.019739],[.070606,.014411],[.071659,.008919],[.077348,.002363],[.08284,361e-6]],[[.162691,681e-6],[.166652,.003427],[.168464,.008919],[.165224,.013691],[.156897,.019904],[.156985,.022709],[.159731,.024221],[.165224,.022792],[.166597,.025396],[.165224,.026741],[.159731,.028312],[.153148,.025396],[.15209,.019904],[.154239,.015925],[.162477,.010368],[.163649,.008919],[.163293,.006173],[.159731,.004507],[.156985,.004877],[.154239,.00735],[.152002,.006173],[.15249,.003427],[.156985,249e-6]],[[-.476605,.003427],[-.476605,.011665],[-.474621,.013309],[-.469129,.013309],[-.466427,.014411],[-.46841,.017158],[-.474621,.017454],[-.476605,.019904],[-.476605,.02265],[-.474621,.02403],[-.469129,.02403],[-.465994,.025396],[-.469129,.027527],[-.480114,.027289],[-.481317,.025396],[-.481317,.003427],[-.480114,.001211],[-.477367,.002014]],[[-.444253,681e-6],[-.439763,.003427],[-.437798,.006173],[-.437274,.025396],[-.438922,.027527],[-.441298,.025396],[-.441369,.011665],[-.443159,.006173],[-.444414,.004994],[-.449906,.004518],[-.453373,.006173],[-.454652,.011665],[-.454684,.025396],[-.458145,.027289],[-.459348,.025396],[-.458555,.006173],[-.455399,.002126],[-.452652,879e-6],[-.44716,17e-6]],[[-.423438,681e-6],[-.420529,.003427],[-.419611,.008919],[-.419611,.025396],[-.422445,.027527],[-.423916,.025396],[-.424138,.006173],[-.425191,.005008],[-.431116,.003427],[-.427937,385e-6]],[[-.407243,.003427],[-.407243,.025396],[-.408715,.027527],[-.411604,.025396],[-.411604,.003427],[-.408715,931e-6]],[[-.377265,.003427],[-.386082,.02265],[-.389492,.02715],[-.401239,.003427],[-.400476,.001291],[-.39773,.001596],[-.395398,.006173],[-.392238,.007669],[-.384,.007319],[-.381253,.00225],[-.378507,99e-5]],[[-.347078,.003427],[-.347078,.025396],[-.3483,.027305],[-.351389,.025396],[-.351393,.014411],[-.353792,.01208],[-.370269,.027165],[-.371433,.025396],[-.371443,.02265],[-.371443,.003427],[-.370269,.001281],[-.367112,.003427],[-.3671,.014411],[-.364777,.016477],[-.3483,.001339]],[[-.308429,.003427],[-.317119,.02265],[-.320839,.027002],[-.332189,.003427],[-.331823,.002145],[-.329077,.001373],[-.326161,.006173],[-.323585,.007669],[-.315347,.007493],[-.312601,.00274],[-.309854,952e-6]],[[-.253761,.003427],[-.25989,.011665],[-.255834,.017158],[-.255207,.019904],[-.256791,.025396],[-.260424,.027149],[-.268663,.027527],[-.270247,.025396],[-.270247,.003427],[-.268663,931e-6],[-.266532,.003427],[-.265917,.011083],[-.262651,.008919],[-.257678,.002043],[-.254932,.001034]],[[-.242559,.003427],[-.242559,.025396],[-.243948,.027527],[-.24706,.025396],[-.24706,.003427],[-.243948,931e-6]],[[-.189969,681e-6],[-.186279,.002182],[-.183311,.006173],[-.182399,.025396],[-.183533,.027171],[-.186279,.026769],[-.187146,.025396],[-.187174,.011665],[-.188466,.006173],[-.194518,.004413],[-.197264,.004926],[-.20001,.008919],[-.200569,.025396],[-.202756,.027527],[-.204472,.025396],[-.203967,.006173],[-.202034,.003427],[-.197264,511e-6]],[[-.160166,.003427],[-.161564,.004745],[-.167056,.004745],[-.169891,.006173],[-.169891,.025396],[-.172549,.027527],[-.174084,.025396],[-.174084,.003427],[-.172549,931e-6],[-.161564,947e-6]],[[-.147359,.003427],[-.147359,.02265],[-.140625,.025396],[-.142341,.027527],[-.156072,.027527],[-.159292,.025396],[-.153326,.02403],[-.15193,.02265],[-.15193,.003427],[-.15058,936e-6]],[[-.120102,681e-6],[-.115409,.003427],[-.113566,.006173],[-.112979,.025396],[-.11488,.027527],[-.11689,.025396],[-.116923,.011665],[-.118909,.006173],[-.120372,.00488],[-.125865,.004561],[-.128957,.006173],[-.130109,.008919],[-.130358,.025396],[-.131357,.026965],[-.134103,.026952],[-.135089,.025396],[-.135077,.011665],[-.132539,.003427],[-.125865,166e-6]],[[-.088088,.003427],[-.09417,.011665],[-.089387,.017158],[-.089243,.02265],[-.092911,.026812],[-.10115,.027527],[-.103896,.026563],[-.104643,.025396],[-.104643,.003427],[-.103896,.002054],[-.10115,.00155],[-.100127,.003427],[-.100026,.008919],[-.098404,.010849],[-.090165,.001117]],[[-.066258,.003427],[-.068196,.004745],[-.073688,.004745],[-.076781,.006173],[-.076435,.012066],[-.073688,.013278],[-.068196,.013278],[-.066522,.014411],[-.068196,.017379],[-.073688,.017379],[-.076435,.019266],[-.076781,.02265],[-.073688,.02403],[-.068196,.02403],[-.066187,.025396],[-.068196,.027527],[-.079181,.027527],[-.080817,.025396],[-.080817,.003427],[-.079181,931e-6],[-.068196,947e-6]],[[-.028343,.003427],[-.037054,.02265],[-.040735,.027013],[-.05213,.003427],[-.05172,.00201],[-.048973,.001397],[-.046112,.006173],[-.043481,.007669],[-.035243,.007483],[-.032497,.002686],[-.029751,955e-6]],[[.00183,.003427],[.001845,.025396],[457e-6,.027527],[-.002118,.025396],[-.002289,.011524],[-.005036,.012404],[-.018766,.025512],[-.021512,.026943],[-.022473,.025396],[-.022473,.003427],[-.021512,.001679],[-.018766,.002014],[-.018003,.003427],[-.017997,.014411],[-.01602,.016834],[457e-6,.001307]],[[.028415,.003427],[.031179,.006173],[.03289,.014411],[.030911,.02265],[.025172,.026777],[.011441,.027305],[.010219,.025396],[.010219,.003427],[.011441,.001175],[.022426,.00145]],[[.054021,.003427],[.054021,.011665],[.055379,.013276],[.063617,.013489],[.064539,.014411],[.063617,.017187],[.055379,.017487],[.054021,.019904],[.054021,.02265],[.055379,.024007],[.063617,.024192],[.064821,.025396],[.063617,.027289],[.052633,.027527],[.049498,.025396],[.049498,.003427],[.052633,931e-6]],[[.123055,.003427],[.117073,.011665],[.121652,.017158],[.121878,.02265],[.11854,.026717],[.107555,.02702],[.106521,.025396],[.106521,.003427],[.107555,.001515],[.110301,.002094],[.111199,.008919],[.113047,.010488],[.118196,.003427],[.121286,989e-6]],[[.144902,.003427],[.143255,.004745],[.137762,.004745],[.134263,.006173],[.135016,.012546],[.143255,.013278],[.144684,.014411],[.143255,.017379],[.137762,.017379],[.135016,.018531],[.134263,.02265],[.137762,.02403],[.143255,.02403],[.144971,.025396],[.143255,.027527],[.13227,.027527],[.130354,.025396],[.130354,.003427],[.13227,931e-6],[.143255,947e-6]],[[.183989,.003427],[.183989,.02265],[.189939,.02403],[.191312,.025396],[.189939,.027527],[.173462,.027008],[.172439,.025396],[.173462,.024373],[.178954,.023703],[.180007,.02265],[.180007,.003427],[.1817,931e-6]],[[.213414,.003427],[.207438,.011665],[.211608,.017158],[.212481,.019904],[.210417,.025396],[.206415,.027227],[.198177,.027411],[.196892,.025396],[.196892,.003427],[.198177,.00109],[.20117,.003427],[.201335,.008919],[.203669,.010106],[.209161,.002528],[.211908,962e-6]],[[.229805,.003427],[.230444,.014411],[.237762,.025396],[.236623,.027321],[.233876,.026385],[.228384,.018113],[.220146,.027455],[.21812,.025396],[.224559,.014411],[.225416,.003427],[.228384,931e-6]],[[.268035,681e-6],[.273231,.003427],[.275315,.008919],[.275714,.025396],[.272322,.027379],[.271055,.025396],[.270851,.008919],[.26925,.006173],[.264084,.004388],[.261338,.004774],[.257807,.008919],[.257504,.025396],[.255845,.027527],[.253557,.025396],[.254331,.006173],[.255845,.003397],[.261338,434e-6]],[[.307807,.003427],[.307877,.025396],[.305275,.027527],[.303902,.025396],[.303902,.014411],[.302529,.010545],[.286053,.026708],[.284268,.025396],[.284075,.003427],[.286053,931e-6],[.287689,.003427],[.287689,.014411],[.288799,.017906],[.305275,.002227]],[[.320676,.003427],[.320676,.025396],[.319006,.027527],[.316674,.025396],[.316674,.003427],[.319006,931e-6]],[[.339593,.003427],[.348914,.025396],[.346467,.027438],[.344751,.025396],[.338229,.011203],[.331467,.025396],[.32999,.02727],[.327244,.026237],[.335117,.006173],[.338229,.001517]],[[.369924,.003427],[.368436,.004745],[.362944,.004745],[.35923,.006173],[.35923,.011665],[.360198,.012796],[.368436,.013278],[.369719,.014411],[.368436,.017379],[.360198,.018133],[.35923,.02265],[.362944,.02403],[.368436,.02403],[.369981,.025396],[.368436,.027527],[.357452,.027527],[.355284,.025396],[.355284,.003427],[.357452,931e-6],[.368436,947e-6]],[[.394153,.003427],[.387829,.011665],[.392045,.017158],[.392536,.019904],[.391057,.025396],[.387659,.0271],[.379421,.027527],[.377655,.025396],[.377655,.003427],[.379421,931e-6],[.381293,.003427],[.382167,.011482],[.390405,.001858],[.393151,.0011]],[[.410676,681e-6],[.415003,.003427],[.416421,.006173],[.416106,.011665],[.406882,.018313],[.405394,.019904],[.405402,.02265],[.406882,.02404],[.409628,.024158],[.412374,.022767],[.41487,.025396],[.412374,.027136],[.406882,.028142],[.40183,.025396],[.400225,.02265],[.40014,.019904],[.40142,.017158],[.411643,.008919],[.411268,.006173],[.409628,.004733],[.406882,.004581],[.401389,.007311],[.400117,.006173],[.400447,.003427],[.406882,0]],[[.428051,.003427],[.428051,.025396],[.426105,.027527],[.424143,.025396],[.424143,.003427],[.426105,931e-6]],[[.44576,.003427],[.44576,.02265],[.452512,.025396],[.45082,.027527],[.437089,.027527],[.433848,.025396],[.439835,.02403],[.441216,.02265],[.441216,.003427],[.442581,931e-6]],[[.468572,.003427],[.469107,.014411],[.47651,.025396],[.475535,.02719],[.472788,.026655],[.467296,.018281],[.464519,.019904],[.459058,.027351],[.45673,.025396],[.463295,.014411],[.46394,.003427],[.467296,.001094]],[[-.26317,.016389],[-.26526,.017158],[-.266115,.019904],[-.266033,.02265],[-.26317,.023759],[-.260907,.02265],[-.259371,.019904]],[[-.095657,.016704],[-.098404,.016189],[-.09948,.017158],[-.099804,.02265],[-.098404,.023907],[-.094742,.02265],[-.093806,.019904]],[[.022426,.004991],[.016933,.004769],[.014934,.006173],[.015063,.02265],[.016933,.023933],[.024087,.02265],[.028375,.017158],[.028417,.011665],[.025172,.006588]],[[.088332,.00485],[.080094,.00542],[.076563,.008919],[.075756,.011665],[.076828,.019904],[.080094,.022949],[.08284,.023966],[.088332,.023759],[.094476,.017158],[.094561,.011665],[.091078,.006751]],[[.115793,.016889],[.113047,.016229],[.111833,.017158],[.11144,.02265],[.113047,.02387],[.116486,.02265],[.117385,.019904]],[[.203669,.016298],[.202226,.017158],[.201551,.019904],[.201724,.02265],[.203669,.023832],[.206415,.023019],[.207788,.019904],[.206415,.017333]],[[.384913,.016437],[.382107,.017158],[.381608,.019904],[.381667,.02265],[.384913,.023726],[.386855,.02265],[.388504,.019904]],[[-.386746,.011561],[-.390577,.011665],[-.391316,.014411],[-.389492,.018403],[-.386682,.014411]],[[-.318093,.011264],[-.321688,.011665],[-.322418,.014411],[-.320839,.018123],[-.317529,.014411]],[[-.037989,.011291],[-.0416,.011665],[-.042343,.014411],[-.040735,.01818],[-.037465,.014411]]]};var{PI:ni,sin:Xu,cos:ju,atan2:Wu}=Math,y_=[{name:"林景润",english:"Lin Jingrun",side:-1,chinese:["林景润（1898-1947），福建莆田人，哈佛大学硕","士，著名教育家，于1927-1946年担任福建协和大学","校长，确立了“博爱、服务、牺牲”的校训，创办农科，","奠定了福建农林大学办学根基。抗战期间带领师生迁","校邵武，抗战胜利后又回迁福州魁岐，为学校发展呕","心沥血，为我国教育事业发展作出了不可磨灭的贡献。"],latin:["Lin Jingrun (1898 - 1947), a native of Putian, Fujian, was a","distinguished educator. After earning a master’s degree from","Harvard University, he served as President of Fukien Christian","University from 1927 to 1946. He established the university","motto, “Love, Service, and Sacrifice”, and founded its agricultural","programmes, laying the foundation for the subsequent","development of Fujian Agriculture and Forestry University."]},{name:"江一真",english:"Jiang Yizhen",side:1,chinese:["江一真（1915—1994），福建连城人，我国农业战线","和医疗卫生界的优秀高级领导干部和著名专家。1952","年8月至1956年10月，他兼任福建农学院首任院长。","曾先后任福建省副省长、省长、省委副书记、省委书记、","省政协主席，国家农垦部副部长、农业部代部长兼党委","书记、卫生部部长兼党组书记，河北省委第二书记、省","人大常委会主任，并当选中央顾问委员会委员。习近平","同志评价他“始终是一位勇于战胜困难的铁汉子，敢于","坚持真理的硬骨头，忠心耿耿为人民服务的好干部。”"],latin:["Jiang Yizhen (1915-1994), a native of Liancheng County,","Fujian Province, was an outstanding official and expert in","China’s agriculture and public health sectors. From 1952 to","1956, he concurrently served as the founding President of Fujian","Agricultural College. He later served in Fujian as Governor, Party","Secretary, and Chairman of the Provincial Committee of the","Chinese People’s Political Consultative Conference."]}];function so(i,e,t,n,s){return new F(i.x+t*ju(e)-n*Xu(e),s,i.z-t*Xu(e)-n*ju(e))}function B0(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}function M_(i,e){let t=B0(1024,1440),n=t.createImageData(1024,1440),s=n.data;for(let c=0;c<s.length;c+=4){let l=177+63*e()-39*e()-(e()<.092?83:0);s[c]=l+3,s[c+1]=l+1,s[c+2]=l+2,s[c+3]=255}t.putImageData(n,0,0);let r=i.side>0;function a(c,l,h,u,f){t.font=l,t.save(),t.translate(h,u),t.scale(f/t.measureText(c).width,1),t.fillStyle="#f6f2ec",t.fillText(c,0,1.6),t.fillStyle="#082421",t.fillText(c,0,-.8),t.fillStyle=r?"#18382f":"#104234",t.fillText(c,0,0),t.restore()}a(i.name,'bold 77px "SimSun","Songti SC",serif',402,144,220),i.chinese.forEach((c,l)=>{let h=l===0?74:0;a(c,r?'600 36px "Microsoft YaHei",sans-serif':'600 39px "Microsoft YaHei",sans-serif',70+h,218+l*(r?53:64),884-h)});let o=r?724:615;return a(i.english,"bold 45px Arial,sans-serif",367,o,290),i.latin.forEach((c,l)=>{let h=l===0?68:0;a(c,'600 32px "Segoe UI",Arial,sans-serif',70+h,o+63+l*41,(r&&l===6?719:884)-h)}),t}var qu=new Map;function Ns(i){let e=!!i;if(qu.has(e))return qu.get(e);let t=B0(512,768);qu.set(e,t);let n=t.createLinearGradient(0,0,0,768);n.addColorStop(0,"#8b2075"),n.addColorStop(.13,"#ad388a"),n.addColorStop(.65,"#982978"),n.addColorStop(1,"#ee93d6"),t.fillStyle=n,t.fillRect(0,0,512,768),t.strokeStyle="#70276435",t.lineWidth=4;for(let a=0;a<9;a++)t.beginPath(),t.ellipse(128,782,46+13*a,33+9*a,0,ni,ni*2),t.stroke();t.fillStyle=t.strokeStyle="#fff9ff",t.textAlign="center";let s=i?166:72;for(let a of[22,17,7])t.beginPath(),t.arc(s,64,a,0,2*ni),t.stroke();if(!i)return t.font='bold 64px "Microsoft YaHei",sans-serif',[..."九秩弦歌传薪火"].forEach((a,o)=>t.fillText(a,322,101+o*84)),[..."深耕﹃三农﹄谱华章"].forEach((a,o)=>t.fillText(a,196,[101,174,247,291,360,427,469,544,619][o])),t;t.beginPath();for(let a of k0.contours){t.moveTo(282+177*a[0][0],84-177*a[0][1]);for(let[o,c]of a)t.lineTo(282+177*o,84-177*c);t.closePath()}t.fill("evenodd");let r=t.createLinearGradient(90,190,421,190);for(let[a,o]of[[0,"#fff"],[.27,"#e2c6e4"],[.48,"#fff"],[.56,"#fff"],[.71,"#e2c6e4"],[1,"#fff"]])r.addColorStop(a,o);return t.lineWidth=80,t.strokeStyle=r,t.beginPath(),t.arc(176,261,80,ni/2,2*ni),t.arc(336,261,80,ni,-ni/2,!0),t.stroke(),t.fillStyle=r,t.fill(new Path2D("M140 367 L178 313 L226 390 L154 455 L50 455 Z")),t.fillStyle="#fff",t.font="italic bold 32px Arial",t.fillText("FAFU",256,476),t.font="bold 58px Consolas,monospace",t.fillText("1936",256,533),t.fillRect(219,549,74,3),t.fillText("2026",256,612),t}function z0(i,e){let t=new Ht;t.name="图书馆碑文与校庆灯旗",i.add(t);let n=121611,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(g,_,S,b){let v=new kt({roughness:.8});b?(v.map=new Et(b.canvas),v.map.colorSpace=et):v.side=wt,v.name=g,e.add(v);let M=new It(_,v,S.length);M.name=g;let p=new dt;S.forEach(({center:w,angle:T,w:E,h:I,tilt:R=0,color:N},A)=>{p.position.copy(w),p.rotation.set(0,T,R,"YXZ"),p.scale.set(E,I,1),p.updateMatrix(),M.setMatrixAt(A,p.matrix),N&&M.setColorAt(A,new ve(N))}),M.receiveShadow=!0,t.add(M)}let a=[],o=new F(78.423,2.16,-6.154),c=o.clone().sub(new F(39.895,6.59,-10.65)).setY(0).normalize(),l=Wu(-c.z,c.x);for(let g of y_){let _=so(o,l,-37.81,-9.38*g.side,0),S=l-ni/2-g.side*ni/2;r(g.name+" · 石座生平",new Pn(1,1,.016),[{center:so(_,S,0,-.366,4.534),angle:S,w:.907,h:1.269}],M_(g,s));for(let b=-2;b<=2;b++)for(let v=0;v<3;v++)for(let M=0;M<11;M++){let p=M*2.4+v+b*1.2,w=.07+.033*s(),T=[2703651,4808745,12059962,14553158,11405615,14753621];a.push({center:so(_,S,b*.217+w*ju(p),-.511+w*Xu(p),4.048+v*.064+s()*.024),angle:S+p,w:.17+.037*s(),h:.062+s()*.033,tilt:.45*s()-(v===0?.89:.19),color:T[v===0?M%2:2+Math.floor(s()*4)]})}}let h=new pt;h.setAttribute("position",new Je([-.42,0,0,-.07,.5,0,.24,.3,-.003,.59,-.29,0,.24,-.26,-.003,-.07,-.49,0,-.05,0,.015,.25,0,.007],3)),h.setIndex([0,6,1,1,6,7,1,7,2,2,7,3,3,7,4,4,7,5,5,7,6,5,6,0]),h.computeVertexNormals(),r("一品红 · 苞片",h,a);let u=[[],[]],f=Qt(tt.nodes.HYW),d=Qt(tt.nodes.HYS).sub(f),m=Wu(d.x,d.z);for(let g of[0,2,4])for(let _ of[-1,1])for(let S of[-1,1])u[_===-1?1:0].push({center:so(f,m,3.94+_*.435,-16.2-g*18.38+S*.059,3.62),angle:m+(S===1?ni:0),w:.739,h:1.079});let y=tt.roads.find(g=>g.id==="RD122"),x=[tt.nodes[y.from],...y.via,tt.nodes[y.to]].map(g=>Qt(g));for(let g=2;g<x.length-1;g++){let _=x[g+1].clone().sub(x[g]),S=Wu(-_.z,_.x),b=.32*_.length()/Math.max(1,Math.floor(_.length()/17)),v=g%2?2.43:-2.43;for(let M of[-1,1])for(let p of[-1,1])u[M===1?1:0].push({center:so(x[g],S,b+p*.035,v+M*.391,3.68),angle:S+p*ni/2,w:.646,h:1.11})}u.forEach((g,_)=>r(_?"校庆 · 1936—2026":"校庆 · 九秩弦歌传薪火",new Wt(1,1),g,Ns(_)))}function H0(i,e,t,n){let s=vn(i,e,"子衿餐厅东门 · 天演路口与临时巡逻车"),{solid:r,metal:a,lamp:o}=s,c=15395036,l=12239307,h=3422529,u=1513504,f=s.frame(167.132,96.618,.092);for(let R=-3;R<=3;R++)f.box(c,1.91,.814*R,.136,2.94,.411,.012);f.box(c,.14,0,.136,.139,5.638,.014);let d=s.frame(0,0),m=[[167.03,99.68],[166.48,99.69],[165.96,99.85],[165.49,100.12],[165.1,100.5],[164.82,100.96],[164.66,101.48]];for(let R=1;R<m.length;R++){let[N,A]=m[R-1],[U,B]=m[R],P=Math.atan2(B-A,U-N);d.box(15117611,(N+U)/2+.135*Math.sin(P),(A+B)/2-.135*Math.cos(P),.229,Math.hypot(U-N,B-A)+.042,.279,.023,r,P)}let y=s.frame(166.89,99.72,-2.151,.147),x=s.texture("zijin_notice",768,576,R=>{let N=R.createLinearGradient(0,0,728,576);N.addColorStop(0,"#6897b5"),N.addColorStop(1,"#235980"),R.fillStyle=N,R.fillRect(0,0,768,576),R.strokeStyle="#eeeede",R.lineWidth=6,R.strokeRect(21,21,726,534),R.font='bold 224px "Microsoft YaHei",sans-serif',R.fillStyle="#fffffa",Array.from("禁止停车").forEach((A,U)=>R.fillText(A,219+U%2*328,167+Math.floor(U/2)*256))});y.box(3693427,0,0,1.021,1.133,.028,.791),y.face(x,0,.019,1.021,1.135,.791);for(let R of[-1,1]){let N=.552*R;y.tube(l,[N,0,.043],[N,0,1.419],.018),y.box(h,N,0,.036,.064,.507,.027,a);for(let A of[-1,1])y.tube(h,[N,0,.186],[N,A*.183,.04],.013),y.oval(l,N,.027,1.021+A*.375,.021,.012,.021);y.oval(R===1?9404007:9665110,N,-.052,.063,.184,.369,.068,.38)}y.oval(4678499,-.488,.23,.085,.52,.169,.151,-.19);let g=s.frame(151.74,94.6,-1.42,.123);for(let R=-2;R<=2;R++){let N=R*1.744;for(let A of[-1,1])g.tube(l,[N+A*.846,0,.006],[N+A*.846,0,.213],.022),g.tube(l,[N+A*.846,0,.213],[N+A*.809,0,.254],.022),g.box(h,N+A*.846,0,.013,.105,.099,.022,a);for(let A of[.056,.254])g.tube(l,[N-.825,0,A],[N+.825,0,A],.019)}let _=s.frame(156.81,88.83,.19);_.tube(14935784,[0,0,.088],[0,0,5.809],.065);for(let R=0;R<12;R++){let N=A=>[1-Math.cos(A*.124),0,5.81+Math.sin(A*.124)];_.tube(14606307,N(R),N(R+1),.046)}_.box(5396837,1.173,0,6.818,.762,.251,.114,a),_.box(c,1.173,0,6.758,.687,.217,.038,o),n.push(_.at(1.173,0,6.73)),_.box(l,0,0,3.392,1.64,.058,1.204,a);for(let R of[0,1]){let N=new Et(Ns(R).canvas);N.colorSpace=et;let A=s.material("anniversary_flag",{map:N});for(let U of[-1,1])_.face(A,U*(R-.5)*.822,U*.037,3.392,.76,1.149,U>0?0:Math.PI)}let S=s.material("zijin_rock",{roughness:.93}),b=new _s(.5,1);for(let[R,N,A]of[[151.22,88.53,2.12],[149.29,87.21,1.61],[150.71,86.21,1.42],[149.72,84.54,1.65],[151.58,101.89,1.75],[154.66,102.56,.97]])d.shape(b,7761512,R,N,.173,A,A*.69,A*.474,S,R,.211,.109);let v=s.frame(157.88,95.86,-1.402,.135),M=2502738,p=15331311,w=11807545,T=(...R)=>v.box(...R);T(M,0,0,.304,2.84,1.304,.154),T(p,.068,0,.491,2.667,1.264,.249),T(p,1.102,0,1.078,.359,1.26,1.06,r,0,0,-.13),T(p,-1.099,0,.718,.355,1.247,.568,r,0,0,-.37),T(p,.19,0,1.831,2.29,1.34,.109),T(u,.16,0,1.765,2.24,1.324,.035),T(h,-.823,0,.969,.393,1.181,.126);for(let R of[-.19,.493])T(u,R,0,.737,.445,1.082,.121),T(u,R+.157,0,1.024,.119,1.047,.623,r,0,0,-.153);v.tube(h,[-.975,.31,.793],[-.606,.31,1.105],.032),v.oval(u,-.606,.31,1.123,.333,.32,.045,0,0,-.76);let E=s.material("cart_visor",{color:9285304,opacity:.31,transparent:!0,depthWrite:!1,roughness:.23});T(16777215,-.991,0,1.387,.034,1.223,.914,E,0,0,-.538),T(16777215,1.274,0,1.544,.076,1.08,.474,E);for(let R of[-1,1]){v.tube(p,[-1.245,R*.608,.936],[-.748,R*.608,1.827],.051),v.tube(p,[1.19,R*.586,.677],[1.296,R*.586,1.793],.061),T(p,1.025,R*.611,1.204,.316,.062,1.21);for(let N=0;N<3;N++)T(M,1.036,R*.646,1.25+N*.084,.234,.021,.046,r,0,0,.27);T(h,-.953,R*.716,1.184,.071,.119,.178),T(w,1.372,R*.481,.534,.047,.129,.123),T(16770231,-1.31,R*.476,.623,.076,.199,.124);for(let N of[-.992,.917]){let A=(U,B,P,G)=>v.tube(G,[N,R*U,.264],[N,R*B,.264],P,r);A(.496,.691,.268,u),A(.691,.707,.168,l),A(.707,.712,.136,h);for(let U=0;U<8;U++)v.tube(l,[N,R*.72,.264],[N+.148*Math.sin(.7854*U),R*.72,.264+.148*Math.cos(.7854*U)],.01);A(.712,.728,.048,l)}}T(l,-.266,0,1.931,.221,.78,.097,a),T(w,-.266,.226,1.997,.21,.414,.089),T(2514100,-.266,-.226,1.997,.21,.414,.089);let I=s.texture("patrol_label",384,168,R=>{R.fillStyle="#212f52",R.fillRect(0,0,384,168),R.font='bold 103px "Microsoft YaHei",sans-serif',R.fillStyle="#fafafa",R.fillText("巡逻",192,89)});T(M,1.338,0,1.082,.106,.725,.3),v.face(I,1.395,0,1.082,.718,.286,-Math.PI*.5),s.finish()}function G0(i,e,t=[]){let n=vn(i,e,"仁德楼西侧 · 修剪带、苏铁和小乔木"),{solid:s,metal:r}=n,a=n.frame(-108.3046,-71.974,Math.PI/15),o=105334,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=N=>N[Math.floor(c()*N.length)],h=9924682,u=n.material("rende_leaf",{roughness:.86,side:wt}),f=new li(1,1),d=n.texture("rende_leaf_sprays",384,384,N=>{for(let A=0;A<460;A++){let U=c()*6.283,B=Math.sqrt(c())*160,P=192+Math.sin(U)*B,G=192+Math.cos(U)*B;N.save(),N.translate(P,G),N.rotate(U+c()*2);let z=7+c()*18;N.fillStyle=l(["#949280","#e3ecd7","#9aab8d","#fbffdc","#b8c4a2"]),N.beginPath(),N.moveTo(-z,0),N.quadraticCurveTo(0,-z*.89,z,0),N.quadraticCurveTo(0,z*.79,-z,0),N.fill(),N.restore()}},{alphaTest:.37,side:wt,roughness:.85}),m=new Wt,y=[11913847,13161873,13820566,13229710],x=[8406352,7354184,7417153,9785955],g=[7310911,5797686,7247173,8694085];function _(N,A,U,B,P,G=0){let z=Math.ceil((U-A)/.32);for(let D=0;D<z;D++){let k=A+(D+.5)*(U-A)/z,X=N+(k-A)*G,W=B+.015*Math.cos(D*.46)+c()*.03,H=l(P),j=new ve(H).multiplyScalar(.25);a.shape(f,j,X,k,W*.51,.416,.388,W*.49,u,c()*.78);for(let Z of[-1,1]){for(let ce=0;ce<2;ce++){let re=k+(c()-.5)*.108;a.shape(m,ce?H:j,X+Z*(.315+c()*.05),re,W*(.38+.33*ce),.65,.01,.64,d,1.57-G+c()*.5-.25,.3*Z,c()-.5)}a.shape(m,l(P),X+Z*.146,k,W,.67,.01,.64,d,c()*6.28,1.57+c()*.24-.12)}}}_(-27.53,-12.45,5.23,.73,x,-.03),_(-28.59,-10.78,6.21,.68,y,-.031),_(-28.58,6.23,11.46,.66,g,.062),_(-18.89,-12.42,-6.6,.72,g),_(-19.03,-3.93,-.74,.79,g),_(-19.04,2.29,6.95,.69,g,.05);for(let[N,A,U]of[[-28.98,-11.77,.67],[-28.5,-13.59,.56],[-27.48,-13.86,.48],[-28.36,5.69,.61]]){a.shape(f,4282668,N,A,.69,U,U,U,u);for(let B=0;B<31;B++){let P=B*2.4,G=(B+.5)/31*2-1,z=U*Math.sqrt(1-G*G);a.shape(m,l(g),N+z*Math.sin(P),A+z*Math.cos(P),.69+U*G,.51,.01,.54,d,-P,-Math.asin(G),c()*2)}}for(let[N,A,U,B]of[[-28.04,-8.18,5.48,!0],[-28.3,-4.37,5.2,!0],[-28.63,4.71,3.97,!1],[-30.08,8.74,4.35,!1],[-28.29,12.8,4.58,!1],[-18.85,-8.46,3.31,!1],[-18.94,-3.64,2.65,!1],[-18.64,5.71,3.53,!1]])if(t.push({base:a.at(N,A,0),h:U}),a.oval(6572593,N,A,.014,.46,.413,.046),!!B){for(let P=0;P<3;P++){let G=P*2.094+.3,z=(D,k)=>[N+D*Math.sin(G),A+D*Math.cos(G),k];a.tube(h,z(.72,.03),z(.069,1.915),.037,s),a.tube(4670256,z(.146,1.67),z(.101,1.8),.042,s)}a.tube(5850419,[N,A,1.68],[N,A,1.78],.156,s)}for(let[N,A]of[[-30.69,-8.37],[-30.6,-6.94],[-30.83,2.92],[-31.6,6.53]]){let U=.29+c()*.19;a.oval(7754546,N,A,.012,.155,.161,.025),a.tube(h,[N,A,0],[N,A,U],.007,s);for(let B=0;B<9;B++){let P=B*2.4;a.shape(f,l(g),N+.049*Math.cos(P),A+.049*Math.sin(P),U*(.41+.076*B),.069,.024,.008,u,P,0,.49)}}let S=[],b=[],v=new ve;function M(N,A,U,B){S.push(N,A,U),b.push(v.r*B,v.g*B,v.b*B)}function p(N,A,U){a.tube(6047019,[N,A,.01],[N,A,.45*U],.14*U,s);for(let B=0;B<29;B++){let P=B*2.4,G=Math.cos(P),z=Math.sin(P),D=B/29,k=U*(1.13-.64*D)*(.88+c()*.23),X=U*(.36+.81*D),W=U*(.73-.4*D);v.set(l([2379831,2840626,3694913,1458995,3498553]));let H=(j,Z,ce,re)=>M(N+G*k*j+z*Z,U*.405+(X+W)*j-W*j*j+ce,A+z*k*j-G*Z,re);for(let j=0;j<28;j++){let Z=j/28,ce=(j+1)/28;if(H(Z,-.009,0,.84),H(Z,.009,0,.84),H(ce,.009,0,.95),H(Z,-.009,0,.84),H(ce,.009,0,.95),H(ce,-.009,0,.95),!(j<3))for(let re of[-1,1]){let he=U*re*(.021+.136*Math.sin(Z*3.14)**.7),Oe=.8+.38*c();H(Z,0,0,.62*Oe),H(Z+.024,0,0,Oe),H(Z+.081,he,Math.abs(he)*.26,Oe*1.3)}}}}p(-29.32,-4.98,1.06),p(-29.39,.11,.86);let w=new pt;w.setAttribute("position",new Je(S,3)),w.setAttribute("color",new Je(b,3)),w.computeVertexNormals();let T=new Ct(w,n.material("rende_cycad",{vertexColors:!0,side:wt}));T.position.copy(a.at(0,0,0)),T.rotation.y=-Math.PI/15,T.castShadow=T.receiveShadow=!0,n.root.add(T);let E=14998722,I=3619384;a.box(I,-18.093,0,1.59,.111,1.88,3.17);for(let N of[-1,1])a.box(E,-18.159,.449*N,1.39,.063,.886,2.61,r),a.box(I,-18.201,.072*N,1.25,.033,.081,.14,r),a.box(12960178,-18.235,.117*N,1.28,.041,.156,.033,r);a.box(14275781,-18.39,0,.072,.77,2.26,.14);for(let[N,A,U]of[[0,2.92,1.81],[-6.58,2.22,1.81],[4.06,2.1,1.28]]){a.box(I,-18.118,N,A,.12,U,.51,r);for(let B=-4;B<=4;B++)a.box(6973019,-18.197,N,A+B*.054,.061,U-.05,.024,r)}for(let N of[-5.34,7.04]){a.box(11840664,-18.268,N,.48,.421,.96,.68,r),a.tube(I,[-18.465,N,.48],[-18.501,N,.48],.273,r);for(let A=-6;A<=6;A++)a.box(11840928,-18.51,N,.48+A*.041,.015,.61,.014);for(let A of[-1,1])a.box(8420203,-18.261,N+.334*A,.084,.432,.116,.168)}for(let N=0;N<3;N++){let A=.06+N*.66;a.box(11775646,-19.327,A,.049,.59,.65,.096),a.tube(5196870,[-19.493,A-.056,.091],[-19.493,A+.056,.104],.012,r)}let R=n.material("rende_glass",{color:6325666});for(let[N,A]of[[1,3],[5,3],[3,7],[1,9],[5,9],[2,13],[4,13],[5,16]]){let U=(N-3.5)*.815,B=9.69+(A+.5)*1.3465;a.box(I,-14.987,U,B,.079,.8,1.31,r,0,0,-.165),a.box(8560814,-15.043,U,B,.022,.735,1.23,R,0,0,-.165)}n.finish();for(let N of n.root.children)N.material===R&&ss(N)}function V0(i,e,t,n){let s=vn(i,e,"图书馆车库、球场边及鹿鸣苑路口"),{frame:r,solid:a,lamp:o,metal:c}=s,l=1974305,h=11647415,u=10367537,f=new $i(.226,.041,7,21),d=new $i(.174,.013,6,21);function m(v,M,p,w,T){let E=r(v,M,w,p),I=[3360080,14670802,9514301,2895921,6979720,12499642][T%6];for(let R of[-.533,.533]){E.shape(f,l,R,0,.267,1,1,1,a),E.shape(d,h,R,0,.267,1,1,1,c),E.tube(4736838,[R,-.065,.267],[R,.065,.267],.103);for(let N=0;N<6;N++)E.tube(h,[R,0,.267],[R+.164*Math.cos(N*1.047),0,.267+.164*Math.sin(N*1.047)],.013);for(let N of[-1,1])E.tube(6579302,[R,.073*N,.267],[R*.763,.089*N,.635],.029)}E.box(l,-.06,0,.347,.862,.365,.082),E.oval(I,-.38,0,.556,.383,.189,.167),E.oval(2368293,-.339,0,.735,.366,.194,.088),E.box(10295069,-.71,0,.597,.056,.226,.084),E.box(2389355,-.731,0,.465,.029,.24,.139,a,0,0,.14),E.oval(I,.339,0,.667,.107,.193,.365,0,0,-.28),E.tube(l,[.382,0,.726],[.31,0,1.075],.036),E.tube(l,[.316,-.36,1.043],[.316,.36,1.043],.026),E.oval(I,.345,0,1.013,.141,.157,.106),E.oval(14539191,.461,0,1.011,.057,.117,.074);for(let R of[1,-1])E.tube(5657686,[.32,R*.136,1.036],[.365,R*.304,1.247],.01),E.oval(l,.35,R*.304,1.25,.023,.075,.054),E.oval(h,.334,R*.304,1.25,.009,.061,.042);E.tube(l,[-.241,0,.34],[-.326,-.175,.014],.019),T%3!==1&&(E.box(l,-.698,0,.781,.387,.328,.036),E.oval(I,-.727,0,.905,.202,.212,.163),E.box(11940905,-.91,0,.938,.026,.277,.034))}let y=r(36.704,-11.02,1.687);for(let v=0;v<10;v++){let M=y.at(34.26+1.39*v,-16.18,0);m(M.x,M.z,.195,Math.PI+.21+.138*Math.sin(v*2.74),v)}let x=r(44.209,16.213,.1162);for(let v of[-1,1])for(let M=0;M<34;M++)x.oval([3559716,5205039,3364388][M%3],3.48*v,-.34-M*.381,1.043+.051*Math.sin(M),.534,.423,.307+.052*Math.sin(2.55*M),.83*M);for(let v=0;v<4;v++)x.box(14475746,0,-1.43-3.4*v,3.361,1.06,.296,.064,o),x.box(4606290,0,-1.43-3.4*v,3.415,1.16,.332,.071,c);x.tube(14014682,[3.85,5.41,4.45],[3.85,5.41,5.632],.061);for(let v=0;v<9;v++){let M=p=>[3.85+.92*(1-Math.cos(.15*p)),5.41,5.63+.99*Math.sin(.15*p)];x.tube(h,M(v),M(v+1),.049)}x.box(l,4.946,5.41,6.602,.81,.251,.108),x.box(15857404,4.946,5.41,6.545,.773,.215,.046,o),n.push(x.at(4.946,5.41,6.54));let _=r(-165.693,125.098,.22086).at(-2.04,39.91,0);m(_.x,_.z,.116,.27,3);let S=r(190.705,202.774,.1684);for(let v of[8.06,8.77]){S.tube(5326921,[v,13.75,.035],[v,13.75,.304],.134),S.tube(u,[v,13.75,.255],[v,13.75,.953],.107);for(let p of[.333,.86,.957])S.tube(10498866,[v,13.75,p],[v,13.75,p+.045],.137);S.oval(10106160,v,13.75,1.001,.127,.127,.079),S.tube(7808802,[v,13.75,1.062],[v,13.75,1.122],.048),S.tube(8527140,[v,13.75-.191,.743],[v,13.75+.196,.743],.08);for(let p of[-1,1])S.tube(u,[v,13.75+p*.188,.743],[v,13.75+p*.222,.743],.099)}let b=s.texture("porphyry_pavers",1024,1024,v=>{v.fillStyle="#766654",v.fillRect(0,0,1024,1024);for(let M=0;M<32;M++)for(let p=-1;p<16;p++)v.fillStyle=["#9b6c57","#9e725e","#a07b6b","#af806a","#8b6252"][(M*29+p*3+32+M*p)%5],v.fillRect(p*64+M%2*32,32*M,62,30);v.strokeStyle="#eabc54",v.lineWidth=14,v.strokeRect(7,7,1010,1010),v.beginPath();for(let M=-4;M<5;M++)for(let p of[-1,1])v.moveTo(0,256*M+512-512*p),v.lineTo(1024,256*M+512+512*p);v.lineWidth=6,v.stroke()});S.box(9007203,12.14,9.14,.081,8.39,8.37,.19),S.face(b,12.14,9.14,.181,8.387,8.371,0,-Math.PI/2);for(let v of[8.44,15.97])S.box(14001700,v,5.44,.222,.328,.328,.093),S.tube(15119166,[v,5.44,.242],[v,5.44,.59],.086),S.tube(15789282,[v,5.44,.443],[v,5.44,.543],.091);s.finish()}function W0(i,e,t,n){let s=vn(i,e,"凌云桥芦苇与东广场草坪"),r=817,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,{frame:o,texture:c,metal:l}=s,h=o(250.531,21.913,.174533+Math.PI/2),u=c("热烈庆祝福建农林大学建校90周年",3072,288,b=>{b.fillStyle="#d62035",b.fillRect(0,0,3072,288),b.fillStyle="#fff6d9",b.font='bold 179px "Microsoft YaHei",sans-serif',b.fillText("热烈庆祝福建农林大学建校90周年",1536,148,2820)});for(let b=-10;b<=10;b++){let v=b*1.89;h.box(3175520,v,-32.29,1.08,1.893,.066,2.16),h.box(1986626,v-.94,-32.29,1.1,.076,.105,2.24,l);for(let M=-5;M<=5;M++)h.box(4489575,v+.16*M,-32.247,1.08,.031,.033,2.09,l)}h.face(u,-6.71,-32.194,1.28,16.21,1.382);for(let b=-9;b<=9;b+=2){let v=h.at(b*1.87,-36.65,0);t.push({base:v,h:12.74+a()*4})}let f=o(250.53,21.91,.17453);for(let b=0;b<8;b++)f.oval([10056546,11769986,7624010][b%3],-6+.87*b,-7.37+Math.sin(b)*.71,.365,1.12,.69,.31+a()*.41,.12+.37*a());function d(b,v,M,p){let w=[],T=[],E=[],I=new ve;function R(B,P,G,z){w.push(B,P,G),T.push(I.r*z,I.g*z,I.b*z)}for(let B=0;B<v;B++){let[P,G,z,D,k]=M(B);for(let X=0;X<p;X++){let W=a()*6.283,H=Math.cos(W),j=Math.sin(W),Z=D*(.1+a()*.148),ce=P+H*Z,re=z+j*Z,he=(.52+.52*a())*D,Oe=he*(.13+.61*a()),Ae=.012+.016*he,He=w.length/3;I.set(k[Math.floor(a()*k.length)]);for(let Ke=0;Ke<3;Ke++){let Me=Ke/2,yt=Me*Me*Oe;for(let Qe of[-1,1]){let zt=Ae*Qe*(1-.96*Me);R(ce+yt*H+zt*j,G+he*(Me*1.42-Me*Me*.42),re+yt*j-zt*H,.47+.68*Me)}}if(E.push(He,He+1,He+2,He+1,He+3,He+2,He+2,He+3,He+4,He+3,He+5,He+4),X===1&&D>.6){let Ke=[ce+Oe*H,re+Oe*j,G+he],Me=[ce+Oe*H+.083*H,re+Oe*j+.083*j,G+he+.26];m.tube(12228976,Ke,Me,.014,s.solid),m.oval(12097391,Me[0],Me[1],Me[2],.028,.029,.122,W,0,-.25)}}}let N=new pt;N.setAttribute("position",new Je(w,3)),N.setAttribute("color",new Je(T,3)),N.setIndex(E),N.computeVertexNormals(),N.computeBoundingSphere();let A=new La({vertexColors:!0,side:wt}),U=new Ct(N,A);U.name=b,U.castShadow=U.receiveShadow=!0,s.root.add(U)}let m=o(0,0),y=[7110972,8426555,5727541,10257736,9991498,7236916,12165477],x=[6585134,7903033,9410357,4941355,7311412];d("凌云桥西望 · 芦苇与蒲草",1120,()=>{let b=-68-a()*30,v=41+(b+95)*1.18-2.4-a()*6.91+1.09*Math.sin(b);return[b,-.072,v,(.74+.56*a())*(1+.18*Math.sin(b*.84)),y]},10),d("草坪近景 · 草叶",3952,()=>{let b=17+11*a();return[210.33-(b-22)*.162+a()**1.5*5,.213,b,.026+a()**3*.137,x]},6);let g=o(210.147,22,.162);for(let b=0;b<39;b++){let v=(b-19)*.243;g.oval(9861469,-.18+a()*.125,v,.219,.39+.16*a(),.3,.023,a()*.3),g.box([11446426,12366494,11446686][b%3],-.367,v,.245,.598+.15*a(),.233,.058,s.solid,(a()-.5)*.086)}function _(b,v,M,p,w,T){let E=g.at(b,v,b<.13?.277:.218),I=o(E.x,E.z,M,E.y),R=p?16316141:14730657,N=p?15329242:8743253,A=p?15061943:5518890,U=p?16747530:2892578,B=p?14907180:11820853;function P(j,Z,ce,re,he,Oe,Ae,He=0,Ke=0,Me=0){I.oval(j,Z*T,ce*T,re*T,he*T,Oe*T,Ae*T,He,Ke,Me)}function G(j,Z,ce,re){I.tube(j,Z.map(he=>he*T),ce.map(he=>he*T),re*T,s.solid)}for(let j of[-1,1]){let Z=w==="walk"?.086*j:0,ce=.078*j;G(B,[Z,ce,.022],[0,ce,.226],.019),P(B,Z+.036,ce,.016,.077,.048,.014);for(let re=-1;re<=1;re++)G(B,[Z,ce,.015],[Z+.12,ce+.052*re,.008],.008)}P(15789538,-.047,0,.288,.326,.19,.194),P(R,.074,0,.349,.277,.179,.207,0,0,.29),P(15789539,-.315,0,.399,.148,.096,.041,0,0,-.395);for(let j of[-1,1]){P(N,-.068,j*.113,.385,.265,.089,.127,0,0,-.091);for(let Z=0;Z<11;Z++){let ce=-.302+Z*.034,re=j*(.123+.056*Math.sin(.28*Z)),he=.385-.025*Math.cos(.42*Z);P(p?16513779:15650475,ce,re,he,.108,.028,.044,0,0,-.23),P(p?15921640:Z%3?7427914:5455409,ce+.004,re+j*.007,he+.006,.103,.026,.039,0,0,-.23)}}let z=w==="rest"?[[.19,0,.394],[.256,.04,.52],[.17,.063,.641],[-.002,.104,.581]]:w==="graze"?[[.19,0,.401],[.339,0,.446],[.43,0,.26],[.461,.011,.096]]:[[.19,0,.402],[.233,0,.573],[.169,0,.783],[.223,.013,.924]],D=new Zi(z.map(j=>new F(...j)));for(let j=0;j<=16;j++){let Z=j/16,{x:ce,y:re,z:he}=D.getPoint(Z),Oe=.051+.048*(1-Z)**2;P(R,ce,re,he,Oe,Oe,Oe*1.13),(w==="stand"||w==="walk")&&P(A,ce-.89*Oe,re,he,.019,.025,.039)}let[k,X,W]=z[3],H=w==="rest"?-1:1;P(R,k,X,W,.091,.062,.068),P(A,k-.021*H,X,W+.037,.063,.047,.028),P(U,k+.111*H,X,W-.011,.072,.041,.024,0,0,-.092*H),P(U,k+.074*H,X,W+.027,.028,.037,.041);for(let j of[-1,1])P(1511953,k+.033*H,X+j*.054,W+.012,.011,.007,.011),P(16775916,k+.036*H,X+j*.06,W+.016,.0027,.0027,.0027)}_(.876,-1.12,-.43,!0,"stand",1.04),_(-.19,-.32,-1.35,!1,"graze",.84),_(.546,.145,-2,!1,"walk",.95),_(.042,.723,-1.54,!1,"rest",.83),_(.828,1.48,-1.24,!1,"rest",1.03);function S(b,v,M){let p=o(b,v,M);p.tube(6843763,[0,0,.04],[0,0,.42],.125),p.tube(13225939,[0,0,.28],[0,0,5.61],.075);function w(T){return[0,.97*(1-Math.cos(T*.18)),5.6+Math.sin(T*.18)]}for(let T=0;T<8;T++)p.tube(13225939,w(T),w(T+1),.061);p.box(8094606,0,1.15,6.601,.26,.746,.106,l),p.box(15596543,0,1.15,6.537,.218,.681,.046,s.lamp),n.push(p.at(0,1.15,6.499))}for(let[b,v]of[[180,-17.9],[198.86,-16.28],[219.92,-14.35],[239.2,-12.22],[259.43,-10.4],[278.35,-8.26],[296.13,-6.29]])S(b,v,.099);for(let[b,v]of[[180.22,37.61],[198.52,40.53],[217.83,42.53],[236.64,45.73],[255.82,48.87],[274.83,52.12]])S(b,v,Math.PI+.163);s.finish()}function q0(i,e,t){let n=vn(i,e,"敏学园 · 楼间路与外廊"),{frame:s,metal:r,lamp:a,solid:o,texture:c}=n,l=Math.PI/2,h=3749946,u=11383213,f=c("MINXUE BUILDING",192,2048,p=>{p.translate(96,1024),p.rotate(l),p.font='bold italic 169px "Times New Roman",serif',p.fillStyle="#67451b",p.fillText("MINXUE BUILDING",6,7,1980),p.fillStyle="#fddd96",p.fillText("MINXUE BUILDING",0,0,1980)},{alphaTest:.28,metalness:.18,roughness:.38,emissive:4469007}),d=[0,1].map(p=>{let w=new Et(Ns(p).canvas);return w.colorSpace=et,n.material("anniversary_flag",{map:w})}),m=(p,w,T,E)=>{p.tube(14804456,[w,T,0],[w,T,5.74],.064);for(let I=0;I<10;I++){let R=N=>[w-E*.88*(1-Math.cos(.146*N)),T,5.74+.94*Math.sin(.146*N)];p.tube(14212322,R(I),R(I+1),.05)}p.box(h,w-1.06*E,T,6.68,.74,.25,.13,r),p.box(16777215,w-1.06*E,T,6.62,.64,.21,.05,a),t.push(p.at(w-1.06*E,T,6.62)),p.box(u,w,T,3.41,1.64,.046,1.18,r);for(let I of[-1,1])for(let R=0;R<2;R++)p.face(d[R],w+I*(R-.5)*.846,T+I*.031,3.41,.765,1.126,I===1?0:Math.PI)},y=c("消防通道 禁止占用",1024,768,p=>{p.strokeStyle=p.fillStyle="#f5c343",p.lineWidth=29,p.strokeRect(16,16,992,736),p.font='bold 147px "Microsoft YaHei",sans-serif';for(let[w,T]of["消防通道","禁止占用"].entries())[...T].forEach((E,I)=>p.fillText(E,221+I*194,254+w*254))},{alphaTest:.33}),x=c("分向箭头",384,960,p=>{p.fillStyle="#ece8df",p.beginPath();for(let[w,T]of[[173,950],[173,337],[55,188],[9,233],[3,0],[158,134],[101,140],[192,251],[283,140],[226,134],[381,0],[375,233],[329,188],[211,337],[211,950]])p.lineTo(w,T);p.closePath(),p.fill()},{alphaTest:.33}),g=tt.roads.find(p=>p.id==="RD170"),_=[tt.nodes[g.from],...g.via,tt.nodes[g.to]].map(p=>Qt(p)),S=n.material("qs_asphalt_lane",{roughness:.91}),b=n.material("qs_slab_lane");for(let p=1;p<_.length;p++){let w=_[p-1],T=_[p].clone().sub(w),E=T.length(),I=s(w.x,w.z,Math.atan2(-T.x,T.z)),R=p===1?2.13:-.33,N=E-(p===3?3.85:-.33),A=(R+N)/2;I.box(4802896,0,A,.051+p*.001,6,N-R,.136,S);for(let U of[-1,1]){I.box(15394783,U*2.79,A,.13+p*.001,.105,N-R,.009),I.box(12236204,U*3.88,A,.092+p*.001,1.74,N-R,.227,b),I.box(13617075,U*3.04,A,.175+p*.001,.15,N-R,.11);for(let B=R+1.16;B<N;B+=1.16)I.box(8880764,U*3.91,B,.211,1.65,.015,.009)}for(let U=R+2;U<N-1;U+=6)(p!==2||Math.abs(U-7.69)>3.6)&&I.box(15252560,0,U,.14,.122,2.69,.012);if(p===2){I.face(y,0,7.67,.157,4.82,3.88,0,-l),I.face(x,1.21,12.56,.168,1.83,4.1,0,-l),I.face(x,-1.21,3,.168,1.83,4.1,Math.PI,-l),m(I,4.33,-3.16,1),m(I,-4.39,16.82,-1);for(let U of[-1,1]){I.box(u,4.82,7.65+9.96*U,.187,3.65,1.91,.1,b);for(let B=0;B<4;B++)I.tube(u,[3.58+B*.75,7.65+9.42*U,.22],[3.58+B*.75,7.65+9.42*U,1.11],.026);for(let B=0;B<3;B++)I.tube(u,[3.58,7.65+9.42*U,1.11-.21*B],[5.83,7.65+9.42*U,1.11-.21*B],.029)}}else{m(I,p===1?-4.42:4.42,E*.51,p===1?-1:1);for(let U=0;U<7;U++)I.box(14276811,-2.34+.78*U,p===1?4.35:E-6.5,.147,.4,2.41,.011)}}for(let p of["T02","T03"]){let w=tt.buildings.find(z=>z.id===p).outline.map(z=>Qt(z)),T=w[1].clone().sub(w[0]).normalize(),E=new F(-T.z,0,T.x),I=w.map(z=>z.dot(T)),R=w.map(z=>z.dot(E)),N=(Math.max(...I)-Math.min(...I))/2,A=(Math.max(...R)-Math.min(...R))/2,U=T.clone().multiplyScalar(N+Math.min(...I)).addScaledVector(E,A+Math.min(...R)),B=Math.atan2(T.z,T.x),P=U.clone().addScaledVector(T,-N),G=s(P.x,P.z,B+l);G.face(f,(p==="T02"?-1:1)*(A-5.36)-1.68,.213,18.12,.466,6.64);for(let z of[-6.05,6.05]){G.box(11577760,z,6.285,4.49,4.93,.075,.86),G.box(14736077,z,6.352,4.92,5.22,.18,.084);for(let D=0;D<5;D++)G.box(6511185,z-2.44+1.22*D,6.33,4.49,.014,.025,.84)}for(let z=0;z<=6;z++)G.box(1844521,(z-3)*1.16,p==="T02"?2.09:1.59,2.31,.089,.1,3.09,r);for(let z of[-1,1]){let D=U.clone().addScaledVector(E,-z*(A-10.7)),k=s(D.x,D.z,B+(z<0?Math.PI:0));for(let X=1;X<=5;X++){let W=3.57*X;k.box(5854025,0,-1.76,W+3.252,2*N,.199,.087,r);for(let H of[-1.65,-1.87])k.box(3946030,0,H,W+3.276,2*N,.022,.117,r);for(let H=0;H<11;H++){let j=(H-5)*2*N/11;for(let Z of[-1,1])k.tube(3749169,[j+1.7*Z,-1.66,W+3.18],[j+1.7*Z,-1.66,W+3.45],.011),k.box(5326647,j+1.7*Z,-1.95,W+3.193,.04,.98,.04,r);if(k.box(1524818,j-.528,-2.371,W+2.032,.528,.031,.221),k.box(14537664,j-.524,-2.36,W+2.122,.52,.04,.032),k.box(3814703,j-1.56,-2.313,W+2.648,.291,.029,.129),X===5){k.box(8681314,j-.71,-2.35,W+2.72,.243,.112,.145,r);for(let Z of[-1,1])k.oval(14868431,j-.71+Z*.067,-2.275,W+2.798,.053,.063,.052);k.box(3420459,j-1.07,-2.242,W+1.31,.069,.099,.276,r),k.tube(13681836,[j-1.08,-2.14,W+1.32],[j-1.27,-2.14,W+1.32],.021)}}}}}let v=c("porcelain_floor",512,512,p=>{p.fillStyle="#d6ccba",p.fillRect(0,0,512,512),p.lineWidth=3,p.strokeStyle="#776e62",p.strokeRect(0,0,512,512),p.strokeStyle="#a19885",p.lineWidth=1,p.strokeRect(0,0,256,256),p.strokeRect(256,256,256,256)},{roughness:.33,metalness:.067});v.map.wrapS=v.map.wrapT=cn,v.map.repeat.set(44,1.5),s(190.0734,-210.4976,.16565737).face(v,0,-13.92,18.016,71.287,2.396,0,-l),n.finish()}function X0(i,e,t,n){let s=new Ht;s.name="田径场东路 · 分类屋、林荫路与弯臂灯",i.add(s);let r=new Map;function a(D,k){let X=new kt({name:D,roughness:.83,...k});return e.add(X),X}let o=a("avenue_metal"),c=a("night_lamp"),l=a("avenue_leaf"),h=a("avenue_ink"),u=new F(0,1,0),f=new Pn,d=new rn(1,1,1,10),m=new hi(1,8,6),y=new Wt,x=D=>new Nt().setFromAxisAngle(u,D),g=(...D)=>new F(...D);function _(D,k,X,W,H,j){let Z=D.uuid+k.uuid;r.has(Z)||r.set(Z,{shape:D,mat:k,list:[]}),r.get(Z).list.push([new Pe().compose(W,H,j),new ve(X)])}function S(D,k){let X=x(k),W=(re,he,Oe)=>g(re,he,Oe).applyQuaternion(X).add(D),H=(re,he,Oe,Ae,He,Ke,Me,yt=o,Qe=0)=>_(f,yt,re,W(he,Oe,Ae),x(k+Qe),g(He,Ke,Me)),j=(re,he,Oe,Ae,He,Ke,Me=0)=>_(m,l,[3364136,5206830,4087850][Me%3],W(re,he,Oe),X,g(Ae,He,Ke));function Z(re,he,Oe,Ae){let He=W(...Oe),Ke=W(...Ae),Me=Ke.clone().sub(He);_(d,o,re,He.lerp(Ke,.5),new Nt().setFromUnitVectors(u,Me.clone().normalize()),g(he,Me.length(),he))}function ce(re,he,Oe,Ae,He,Ke){_(y,re,16777215,W(he,Oe,Ae),X,g(He,Ke,1))}return{angle:k,at:W,box:H,shrub:j,pole:Z,face:ce}}function b(D,k){let X=Qt(tt.nodes[D]),W=Qt(tt.nodes[k]);return S(X,Math.atan2(W.x-X.x,W.z-X.z))}let v=b("GE","TRN"),M=b("TRN","TRM"),p=b("TRM","TRS");function w(D,k,X,W){let H=document.createElement("canvas");H.width=k,H.height=X,W(H.getContext("2d"));let j=new Et(H);return j.colorSpace=et,a(D,{map:j})}let T=12831176,E=3753548,I=15461606,R=S(v.at(-3.62,0,19.4),v.angle+Math.PI/2);{let{box:D,shrub:k}=R;D(8291454,0,.117,-1.34,6.34,.238,3.05),D(2110003,0,1.43,-2.72,6.04,2.51,.1);for(let W of[-2.96,.24,2.96])D(5269354,W,1.45,-1.37,.09,2.5,2.72);D(3770232,0,2.795,-1.34,6.29,.106,3.08),D(12593475,0,2.558,.018,6.095,.415,.096);let X=w("avenue_sign",2048,160,W=>{W.fillStyle="#d40734",W.fillRect(0,0,2048,160),W.fillStyle="#fffaf4",W.font='bold 100px "Microsoft YaHei",sans-serif',W.fillText("福州大学城校区5#垃圾分类屋",24,116,927),W.fillText("福州大学城校区厨余垃圾",1038,116,789)});R.face(X,0,2.56,.073,6.06,.407),D(3230535,-1.067,1.285,-.94,.051,2.11,1.79),D(12509658,-2.64,1.29,0,.68,2.12,.062);for(let W of[-2.998,-2.267,.264,2.986])D(T,W,1.298,.025,.083,2.102,.11);for(let W of[-2.77,-2.48]){D(1400902,W,1.547,.035,.215,.064,.008);for(let H=0;H<13;H++)D(5662561,W,1.426-H*.047,.036,.17+.041*Math.sin(H),.009,.009)}D(2253387,-2.627,2.112,.034,.552,.125,.009);for(let W of[-2.269,.26])D(14063720,W,1.614,.09,.123,.18,.013);D(7833483,1.63,1.288,-.022,2.68,2.14,.032);for(let W=0;W<24;W++)D(W%2?13620433:14014934,1.631,2.296-W*.088,.005,2.625,.083,.047);for(let W=0;W<3;W++)D(T,-1,2.31-W*.047,.008,2.46,.042,.048);for(let W=0;W<3;W++){let H=-1.73+W*.765;D(2706756,H,.662,-1.24,.646,.781,.63),D(4944483,H,1.052,-1.24,.672,.051,.661);for(let j of[-.24,.24])R.pole(E,.069,[H+j,.292,-1.48],[H+j+.04,.292,-1.48])}for(let W of[-1,1])for(let H=0;H<10;H++)k(W*(3.41+H*.49),.49,-.63,.55,.59+H%4*.095,.61,H),k(W*(3.63+H*.47),.43,-1.3,.6,.74,.65,H+1);for(let W=0;W<6;W++)k(3.3+.4*Math.sin(W),1.2+W*.26,-.39,.51,.638,.55,W)}function N(D,k,X){let H=[[.116,1.97],[.116,.51],[.836,-.413],[1.086,-.025],[1.056,-1.73],[.35,-.864],[.676,-.765],[0,.026],[-.676,-.765],[-.35,-.864],[-1.056,-1.73],[-1.086,-.025],[-.836,-.413],[-.116,.51],[-.116,1.97]].map(([ce,re])=>new de(ce,-re)),j=new Ia(new yr(H)).rotateX(-Math.PI/2),Z=new Ct(j,a("avenue_arrow",{color:15788769}));Z.position.copy(D.at(k,.131,X)),Z.rotation.y=D.angle,Z.receiveShadow=!0,s.add(Z)}N(v,1.54,12.4),N(b("GE","GN"),1.76,11.8);function A(D,k,X){D.box(4800833,k,.122,X,.413,.012,.662,h);for(let W=-4;W<=4;W++)for(let H of[-1,1])D.box(1513755,k+H*.093,.131,X+W*.066,.148,.006,.035,h)}A(v,2.92,15.62),A(v,-2.91,33.62);for(let D of[10.55,37.65,61.1])A(M,-2.91,D);for(let D of[1.82,4.25])M.pole(9579809,.096,[-7.46,0,D],[-7.46,.53,D]),M.pole(9579809,.13,[-7.46,.501,D],[-7.46,.564,D]),M.pole(9579809,.076,[-7.46-.164,.39,D],[-7.46+.164,.39,D]),M.pole(7746599,.062,[-7.46+.164,.39,D],[-7.46+.2,.39,D]),M.pole(6434594,.052,[-7.46,.555,D],[-7.46,.595,D]);for(let[D,k,X]of[[M,-6.25,-.68],[M,-6.85,5.55],[v,14.8,34.7]])D.pole(7565416,.347,[k,0,X],[k,.124,X]),D.pole(4408896,.296,[k,.123,X],[k,.134,X]);for(let[D,k,X]of[[M,-6.26,-3.4],[v,12.1,34.8]])for(let W=0;W<5;W++){D.box([9013373,10855834,9868425][W%3],k,.059,X+.46*W,1.41,.124,.446);for(let H of[-1,1])D.box(E,k+H*.55,.124,X+.46*W,.036,.009,.059)}let U=w("avenue_bark",256,768,D=>{let k=12394,X=()=>(k=Math.imul(k,1664525)+1013904223>>>0)/4294967296;D.fillStyle="#958576",D.fillRect(0,0,256,768);for(let W=0;W<1700;W++){let H=X()*256,j=X()*960-170,Z=15+X()*157;D.strokeStyle=["#d8cbbb","#674e41","#a59c8b","#54463b","#ab7854","#dcd2c1"][W%6],D.lineWidth=X()*X()*11+.47,D.globalAlpha=.64*X()+.2,D.beginPath(),D.moveTo(H,j),D.bezierCurveTo(H+X()*14-7,j+.27*Z,H+X()*23-11,j+.6*Z,H+X()*12-6,j+Z),D.stroke()}}),B=new rn(.666,1,1,11,1,!0);function P(D,k,X,W,H=!1){let j=D.at(k,0,X);if(t.push({base:j,h:W}),W>10&&_(B,U,16777215,D.at(k,W*.31,X),x(X),g(W*.027,W*.62,W*.027)),H){D.box(5589554,k,.209,X,1.225,.043,1.46);for(let Z of[-1,1])D.box(11248531,k+Z*.604,.221,X,.052,.055,1.48),D.box(11248531,k,.221,X+Z*.715,1.19,.055,.047)}}for(let[D,k,X]of[[-5.21,8.32,13.4],[-5.11,14.6,11.6],[-5.06,25.9,12.88],[-4.89,32.34,14.22],[-4.7,39.9,12.9],[5.77,9.26,13.7],[6.04,17.36,12.93],[5.64,24.97,14.01],[5.94,31.96,12.62],[6.02,38.34,11.77],[14.9,38.5,6.4]])P(v,D,k,X);P(b("GE","GN"),-5.81,10.44,11.67),P(b("GE","GN"),-5.72,18.9,12.61),P(M,-5.57,2.4,14.34);for(let[D,k]of[9.9,17.7,24.8,32.06,39.88,47.22,54.03,61.5,68.84,76.5].entries())P(M,k<17?-4.62:-4.05,k,12.79+1.32*Math.cos(D*4.6),!0);for(let[D,k]of[9.5,17.9,25.88,34.21,42.59,50.69,59.1,67.26,75.63].entries())P(M,5.65+.19*Math.sin(k),k,12.69+1.7*Math.sin(D*3.85));for(let D of[2.81,11.38,19.4])P(p,-4.74,D,12.88+.93*Math.sin(D),!0);for(let D of[11,19,27.1,35.3,43.7,51.56,59.9,67.55])P(p,5.68,D,12.3+.87*Math.sin(D));for(let D=0;D<74;D++){let k=9+.83*D;M.shrub(7.15,.38,k,.63,.48+.043*Math.cos(k),.71,D)}let G=[!1,!0].map(D=>{let k=new Et(Ns(D).canvas);return k.colorSpace=et,a("avenue_flag",{map:k})});function z(D,k,X,W=!1){D.pole(I,.094,[k,0,X],[k,.61,X]),D.pole(I,.061,[k,.59,X],[k,5.71,X]);let H=[k,5.71,X];for(let j=1;j<=9;j++){let Z=j/9*1.31,ce=[k-.76*(1-Math.cos(Z)),5.71+.76*Math.sin(Z),X];D.pole(I,.044,H,ce),H=ce}if(D.pole(I,.043,H,[k-1.43,6.68,X]),D.box(E,k-1.62,6.699,X,.68,.097,.206),D.box(15725823,k-1.62,6.642,X,.588,.033,.18,c),n.push(D.at(k-1.62,6.62,X)),W){for(let j of[2.697,3.773])D.box(T,k,j,X,1.62,.038,.038);for(let j of[-1,1])D.box(T,k+j*.781,3.237,X,.032,1.08,.039),D.box(11350891,k+j*.427,3.237,X,.69,1.051,.035);for(let j of[0,Math.PI]){let Z=S(D.at(k,3.237,X),D.angle+j);G.forEach((ce,re)=>Z.face(ce,re===0?-.427:.427,0,.022,.69,1.053))}}}z(v,4.13,18.09),z(M,4.74,14.11),z(M,4.72,38.33,!0),z(M,4.73,63.12,!0),z(p,4.8,5.73,!0),z(p,4.7,30.58,!0),z(p,4.71,55.82,!0);for(let{shape:D,mat:k,list:X}of r.values()){let W=new It(D,k,X.length);X.forEach(([H,j],Z)=>{W.setMatrixAt(Z,H),W.setColorAt(Z,j)}),W.castShadow=k!==h&&k!==c&&D!==y,W.receiveShadow=!0,s.add(W)}}function j0(i,e,t,n){let s=new Ht;s.name="梧桐楼与鹤鸣苑 · 十二月补景",i.add(s);let r=F,a=new r(0,1,0),o=new Nt,c=new Map,l=new Pn,h=new rn(1,1,1,9),u=new li(1,1),f=new Wt;function d(Y,Le,Xe={}){let Ne=new kt({color:Le,roughness:.79,...Xe});return Ne.name=Y,e.add(Ne),Ne}let m=d("courts_base",16777215),y=d("courts_leaf",16777215),x=d("courts_trim",16777215,{metalness:.32,roughness:.45}),g=d("greenhouse_clear",16777215,{side:wt,opacity:.31,transparent:!0,depthWrite:!1,roughness:.15,metalness:.1}),_=d("night_lamp",15069686),S=15383111,b=3421750,v=12564399,M=15000281,p=12174277;function w(Y,Le,Xe,Ne,q,We){c.has(Le)||c.set(Le,new Map);let Ve=c.get(Le);Ve.has(Y)||Ve.set(Y,[]),Ve.get(Y).push([new Pe().compose(Ne,We,new r(...q)),new ve(Xe)])}function T(Y,Le){let Xe=Qt(Y),Ne=Qt(Le).sub(Xe),q=Ne.length();Ne.normalize();let We=new r(-Ne.z,0,Ne.x),Ve=-Math.atan2(Ne.z,Ne.x),Te=(J,oe,te=0)=>Xe.clone().addScaledVector(Ne,J).addScaledVector(We,oe).setY(te),le=(J,oe,te,ue,fe,ne,se,me=m,V=0,ae=l)=>w(ae,me,J,Te(oe,te,ue),[fe,se,ne],o.setFromAxisAngle(a,Ve+V));function nt(J,oe,te,ue,fe=x){let ne=Te(...oe),se=Te(...te),me=se.clone().sub(ne);w(h,fe,J,ne.lerp(se,.5),[ue,me.length(),ue],o.setFromUnitVectors(a,me.normalize()))}function Re(J,oe,te,ue,fe,ne=.102,se=.132){le(J,(oe+ue)/2,(te+fe)/2,se,Math.hypot(ue-oe,fe-te),ne,.005,m,Math.atan2(te-fe,ue-oe))}function ke(J,oe,te,ue=0,fe=0){le([6258744,3561511,4745516,7111995][ue%4],J,oe,fe+te*.58,te,.8*te,.88*te,y,ue,u)}function O(J,oe,te){t.push({base:Te(J,oe),h:te});for(let ue of[0,2.094,4.189])nt(5455408,[J+.95*Math.cos(ue),oe+.95*Math.sin(ue),0],[J,oe,te*.38],.043,m);for(let ue of[.22,.36,.5,.64,.78,.92,1.06])nt(7431777,[J,oe,ue],[J,oe,ue+.067],te*.026,m)}function C(J,oe,te){nt(14738147,[J,oe,0],[J,oe,5.25],.069),nt(16053487,[J,oe,0],[J,oe,.36],.098);let ue=fe=>[J,oe+te*1.28*(1-Math.cos(fe)),5.25+1.31*Math.sin(fe)];for(let fe=0;fe<7;fe++)nt(15593458,ue(fe*.19),ue((fe+1)*.19),.055);le(b,J,oe+te*1.36,6.56,.28,.76,.1,x),le(16777215,J,oe+te*1.36,6.502,.23,.66,.031,_),n.push(Te(J,oe+te*1.36,6.5))}return{at:Te,rect:le,beam:nt,line:Re,bush:ke,sapling:O,lamp:C,len:q,yaw:Ve}}let E=Y=>T(...tt.buildings.find(Le=>Le.id===Y).outline.slice(0,2)),I=E("P05");function R(Y,Le,Xe){let Ne=document.createElement("canvas");Ne.width=Le,Ne.height=Xe;let q=Ne.getContext("2d");q.textAlign="center",q.textBaseline="middle",Y(q);let We=new Et(Ne);return We.colorSpace=et,d("courts_sign",16777215,{map:We,emissiveMap:We,emissive:16777215,emissiveIntensity:.24})}function N(Y,Le,Xe,Ne,q,We,Ve){w(f,Y,16777215,I.at(Le,Xe,Ne),[q,We,1],o.setFromAxisAngle(a,I.yaw+(Ve?Math.PI:0)))}let A=R(Y=>{Y.fillStyle="#005942",Y.fillRect(0,0,1536,320),Y.fillStyle="#bd4527",Y.beginPath(),Y.moveTo(0,0),Y.lineTo(452,0),Y.lineTo(338,320),Y.lineTo(0,320),Y.fill(),Y.fillStyle="#fff",Y.beginPath(),Y.arc(177,160,102,0,Math.PI*2),Y.fill(),Y.strokeStyle="#4c8784",Y.lineWidth=5,Y.stroke(),Y.strokeStyle="#9cba55",Y.lineWidth=15,Y.beginPath(),Y.arc(177,160,68,-.8,4.44),Y.stroke(),Y.strokeStyle="#399677",Y.beginPath(),Y.arc(153,137,32,-.9,1.88),Y.stroke(),Y.fillRect(431,71,1105,3),Y.font='bold 39px "Microsoft YaHei",sans-serif',Y.fillText("Fuzhou  University  Town  Campus     福州大学城校区",979,38,1023),Y.font='900 163px "Microsoft YaHei",sans-serif',[..."第四食堂"].forEach((Le,Xe)=>Y.fillText(Le,566+253*Xe,166)),Y.font="bold 72px Arial,sans-serif",Y.fillText("NO.4      Dining      HALL",961,280)},1536,320);for(let Y of[11.25,41.25])N(A,Y,-1.482,4.83,6.46,1.37,!0);N(A,10.72,58.482,4.83,6.46,1.37,!1);let U=R(Y=>{Y.fillStyle="#231b16",Y.fillRect(0,0,512,180),Y.strokeStyle="#ffbe60",Y.lineWidth=7,Y.strokeRect(4,4,504,172),Y.fillStyle="#fffce9",Y.font='bold 99px "Microsoft YaHei",sans-serif',Y.fillText("淘小橙",256,95)},512,180);N(U,4.65,-.36,2.78,2.06,.74,!0);let{rect:B,beam:P,bush:G,sapling:z,lamp:D}=I;for(let Y=0;Y<2;Y++)B(13937493,2.25-Y*1.27,-.36,3.3,1.19,.18,.59,x);B(9775897,1.61,-.46,3.58,2.31,.06,.068);for(let Y=0;Y<3;Y++)B(v,7.54,-1.42+.27*Y,.26+.065*Y,14.74,1.18,.071),B(9011578,7.54,-2.01+.27*Y,.26+.065*Y,14.74,.026,.071);for(let Y of[4.44,4.91,10.96,11.46,41,41.5])P(p,[Y,-.26,.94],[Y,-.26,1.76],.023);B(9122346,11.24,-1.04,.431,2.84,.68,.012);for(let Y of[10.47,10.95])P(p,[Y,57.28,.78],[Y,57.28,1.58],.021);B(v,9.4,62.09,.126,14.72,5.3,.24);for(let Y=0;Y<4;Y++)B(7828849,9.4,60.04+Y*1.39,.251,14.72,.19,.012);for(let Y=0;Y<13;Y++)B(Y%2?12432812:13091506,11.28,65.05+.679*Y,.079,1.36,.45,.177,m,.017*Math.sin(Y*1.38));P(11775895,[7.09,69.4,.01],[7.09,69.4,.104],.71,m),P(5130309,[7.09,69.4,.105],[7.09,69.4,.12],.54);for(let[Y,Le,Xe]of[[5.6,66.7,5.77],[14.2,68.8,5.22],[18.8,64,5.87],[24.4,62.4,4.67],[29,61.2,4.78],[36.1,58.7,5.74],[58,45,5.74],[57,36,5.8]])z(Y,Le,Xe);for(let Y=0;Y<12;Y++)G(2.05+Y*.66,58.63,.51+.077*Math.cos(Y*1.7),Y);for(let Y=0;Y<18;Y++)G(18.5+Y*.64,-5.42,.59+.13*Math.sin(Y*1.6),Y,.21);B(v,24,-5.45,.289,12.92,1.58,.399),D(3.5,70.75,1),D(55.8,51.4,1);for(let Y=0;Y<10;Y++)B(9078918,24+Y*3.4,38,.201,.04,35,.007);for(let Y of[-1,1])B(8947326,11.28+Y*1.66,61.96,.251,.091,4.96,.011);B(v,11.28,74.02,.082,3.19,1.44,.176);for(let Y=0;Y<21;Y++)B(7829368,1.97+Y*1.09,-3.65,.228,.023,6.9,.006);function k(Y,Le,Xe,Ne=!1,q=!1){let We=Ne?-1:1,Ve=(Te,le,nt,Re,ke)=>Y.line(M,Le+We*Te,Xe+We*le,Le+We*nt,Xe+We*Re,ke,.146);if(q){Ve(-1.34,0,.49,0,.13);for(let Te of[-1,1])Ve(-.22,0,.63,Te*.643,.164),Ve(.24,Te*.62,.68,Te*.68,.12),Ve(.61,Te*.31,.66,Te*.68,.135)}else{Ve(-1.37,0,1.26,0,.136);for(let Te of[-1,1])Ve(.31,Te*.325,1.37,0,.19)}}function X(Y,Le,Xe,Ne,q){let We=T(Y,Le),Ve=Xe*tt.metresPerPixel/2-.16;for(let Te of[-1,1])We.line(M,2,Ve*Te,We.len-2,Ve*Te,.091),We.rect(S,We.len/2,(Ve+.264)*Te,.183,We.len-5,.197,.107);if(Ne!=null){let Te=Ve-.118;for(let le of[-1,1])We.line(S,Ne,le*Te,q,le*Te,.107,.139);for(let le of[Ne,q])We.line(S,le,-Te,le,Te,.107,.139);for(let le=Ne-2*Te;le<=q;le+=3.17){let nt=Math.max(le,Ne),Re=Math.min(le+2*Te,q);if(!(Re-nt<.21))for(let ke of[-1,1])We.line(S,nt,ke*(nt-le-Te),Re,ke*(Re-le-Te),.086,ke===1?.134:.14)}}return We}let W=X([671.3,612],[684.6,562],4.8,1.6,22.4);k(W,10,1.16),k(W,15,-1.13,!0);for(let Y of[27,34,41,48])W.line(S,Y-1,0,Y+1,0,.121);W.lamp(9,-3.39,1),W.lamp(29,-3.46,1),W.lamp(48,3.47,-1),W.sapling(35,-5.62,5.8),W.sapling(45,-5.31,5.2);let H=X([668.3,637.8],[671.3,612],4.8,3.44,23.8);k(H,11,1.08),k(H,17,-1.04,!0),H.lamp(8,-3.23,1);let j=X([658.2,637],[608.5,627],4.4);for(let Y=4;Y<54;Y+=6.55)j.line(S,Y-.97,0,Y+.97,0,.106);j.lamp(10,3.44,-1),j.lamp(30,3.49,-1),j.lamp(48,3.48,-1);let Z=X([685.7,640.3],[736.4,640.7],4.7,1.25,16.2);k(Z,6.5,1.23),k(Z,9,-1.22,!0);for(let Y=20;Y<52;Y+=7)Z.line(S,Y-1,0,Y+1,0,.104);let ce=X([668.3,637.8],[685.7,640.3],4.7,2.45,17.85);k(ce,6.78,1.18),k(ce,9.5,-1.12,!0,!0);for(let Y of[19,39,50])Z.lamp(Y,-3.67,1);Z.lamp(4,-3.74,1);for(let Y=0;Y<8;Y++)Z.sapling(4.29+6.4*Y,-6.11,4.9+.73*Math.sin(Y));for(let Y of["R01","R02"]){let Le=E(Y),Xe=Le.len,Ne=47.18,q=[5794421,13288632,9739165,6965577,3686482,7959910];for(let We of[1,-1]){let Ve=We>0?Ne:0;for(let Te=0;Te<14;Te++){let le=4+(Te+.5)*(Xe-10)/14,nt=(Xe-10)/14-.24;for(let Re=0;Re<10;Re++){let ke=Re*3;Le.rect(4672849,le,Ve+We*.023,ke+.659,nt,.051,.91,x);for(let O=-2;O<=2;O++)Le.rect(2764079,le+O*nt/5,Ve+We*.075,ke+.67,.041,.062,.94,x);if(Le.rect(2435628,le,Ve+We*.067,ke+1.131,nt,.064,.052,x),Re>0&&(Re*7+Te*3+We)%5<2){Le.rect(p,le,Ve-We*.52,ke+2.46,nt-.42,.031,.038,x);for(let O=0;O<2;O++){let C=.62+.17*((Re+O+Te)%4);Le.rect(q[(Te+Re*5+O)%6],le-.82+1.11*O,Ve-We*.49,ke+2.46-C*.5,.67,.047,C,m,.14*O)}}}}for(let Te=2;Te<10;Te++){let le=Ve-We*6.43;if(Te%3!==0)for(let nt of[-1,1])Le.rect(3887451,Xe+.69,le+nt*1.3,Te*3+1.57,.71,.079,1.43,x,nt*.56),Le.rect(2106921,Xe+.99,le+nt*1.115,Te*3+1.57,.07,.07,1.51,x)}}}let re=T([689,533],[717,534]),{rect:he,beam:Oe,bush:Ae,at:He,yaw:Ke}=re,Me=28.5,yt=19.2,Qe=5.7,zt=3.2,Mt=8885140;he(8552048,Me/2,yt/2,.18,Me+.38,yt+.38,.42);function Tn(Y,Le,Xe,Ne,q,We,Ve=0){w(f,g,12182248,He(Y,Le,Xe),[Ne,q,1],o.setFromEuler(new An(Ve,Ke+We,0,"YXZ")))}for(let Y of[0,yt]){Tn(Me/2,Y,Qe/2,Me,Qe,0);for(let Le=0;Le<=20;Le++)he(p,Me*Le/20,Y,Qe/2,.061,.073,Qe,x);for(let Le=0;Le<=4;Le++)he(Mt,Me/2,Y,Qe*Le/4,Me,.084,.057,x)}for(let Y=0;Y<=6;Y++){let Le=Y*zt;he(Mt,Me/2,Le,Qe,Me,.127,.141,x),he(Mt,Me/2,Le,Qe+1.26,Me,.062,.089,x);for(let Ne=0;Ne<=5;Ne++)he(p,Ne*Me/5,Le,Qe/2+.59,.087,.093,Qe+1.34,x);if(Y===6)break;let Xe=Le+zt/2;he(Mt,Me/2,Xe,Qe+.83,Me,.079,.091,x);for(let Ne of[-1,1]){let q=Xe+Ne*1.6;Tn(Me/2,Xe+Ne*.8,Qe+.411,Me,1.797,0,-Math.PI/2+Ne*.475);for(let We=0;We<=10;We++)Oe(p,[We*Me/10,q,Qe],[We*Me/10,Xe,Qe+.82],.036)}for(let Ne of[0,Me]){Tn(Ne,Xe,Qe/2,zt,Qe,Math.PI/2),he(p,Ne,Xe,Qe/2,.068,.067,Qe,x);for(let q=1;q<4;q++)he(p,Ne,Xe,Qe*q/4,.063,zt,.067,x);for(let q=0;q<9;q++)he(Mt,Ne,Xe,1.52+q*.136,.098,2.17,.072,x)}}for(let Y=0;Y<=5;Y++)he(b,Me*Y/5,yt/2,Qe+1.28,.107,yt+.57,.116,x);for(let Y=0;Y<34;Y++)Ae(Y*.875,yt+.93+.47*Math.sin(Y*3),.61+.48*Math.sin(Y)**2,Y);for(let Y=0;Y<21;Y++)Ae(-1.14+.43*Math.sin(Y),Y*.94,.47+.63*Math.cos(Y*1.34)**2,Y);for(let[Y,Le]of c)for(let[Xe,Ne]of Le){let q=new It(Xe,Y,Ne.length);Ne.forEach(([We,Ve],Te)=>{q.setMatrixAt(Te,We),q.setColorAt(Te,Ve)}),q.receiveShadow=!0,q.castShadow=Y!==g&&Y!==_&&Xe!==f,s.add(q)}}function K0(i,e){let t=[],n=[];return V0(i,e,t,n),W0(i,e,t,n),H0(i,e,t,n),O0(i,e,t,n),q0(i,e,n),X0(i,e,t,n),j0(i,e,t,n),z0(i,e),G0(i,e,t),N0(i,e),E0(i,e),{trees:t,heads:n}}var Y0={type:"change"},Yu={type:"start"},Z0={type:"end"},Nl=new Wn,J0=new Mn,S_=Math.cos(70*Tt.DEG2RAD),en=new F,Ln=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ku=1e-6,Fl=class extends Ga{constructor(e,t=null){super(e,t),this.state=bt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:es.ROTATE,MIDDLE:es.DOLLY,RIGHT:es.PAN},this.touches={ONE:ts.ROTATE,TWO:ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Nt,this._lastTargetPosition=new F,this._quat=new Nt().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Tr,this._sphericalDelta=new Tr,this._scale=1,this._panOffset=new F,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new F,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=E_.bind(this),this._onPointerDown=w_.bind(this),this._onPointerUp=T_.bind(this),this._onContextMenu=L_.bind(this),this._onMouseWheel=C_.bind(this),this._onKeyDown=P_.bind(this),this._onTouchStart=D_.bind(this),this._onTouchMove=I_.bind(this),this._onMouseDown=A_.bind(this),this._onMouseMove=R_.bind(this),this._interceptControlDown=N_.bind(this),this._interceptControlUp=F_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=bt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Y0),this.update(),this.state=bt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;en.copy(t).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),s<-Math.PI?s+=Ln:s>Math.PI&&(s-=Ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),t.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=en.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Nl.origin.copy(this.object.position),Nl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nl.direction))<S_?this.object.lookAt(this.target):(J0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nl.intersectPlane(J0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ku||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ku||this._lastTargetPosition.distanceToSquared(this.target)>Ku?(this.dispatchEvent(Y0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){en.setFromMatrixColumn(t,0),en.multiplyScalar(-e),this._panOffset.add(en)}_panUp(e,t){this.screenSpacePanning===!0?en.setFromMatrixColumn(t,1):(en.setFromMatrixColumn(t,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(e),this._panOffset.add(en)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;en.copy(s).sub(this.target);let r=en.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new de,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function w_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function E_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function T_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Z0),this.state=bt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function A_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=bt.DOLLY;break;case es.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=bt.ROTATE}break;case es.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=bt.PAN}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Yu)}function R_(i){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function C_(i){this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE||(i.preventDefault(),this.dispatchEvent(Yu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Z0))}function P_(i){this.enabled!==!1&&this._handleKeyDown(i)}function D_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ts.ROTATE:if(this.enableRotate===!1){this.state=bt.NONE;break}this._handleTouchStartRotate(i),this.state=bt.TOUCH_ROTATE;break;case ts.PAN:if(this.enablePan===!1){this.state=bt.NONE;break}this._handleTouchStartPan(i),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case ts.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=bt.TOUCH_DOLLY_PAN;break;case ts.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Yu)}function I_(i){switch(this._trackPointer(i),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=bt.NONE}}function L_(i){this.enabled!==!1&&i.preventDefault()}function N_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function F_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ju(i,e){if(e===ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Lr||e===Ja){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Lr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function $0(i){let e=new Map,t=new Map,n=i.clone();return Q0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Q0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Q0(i.children[n],e.children[n],t)}var Ul=class extends fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Ol(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ol(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ui.extractUrlBase(e);a=Ui.resolveURL(l,this.path)}else a=Ui.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Sr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===sm){try{a[ct.KHR_BINARY_GLTF]=new vf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Tf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:a[u]=new tf;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[u]=new _f(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[u]=new yf;break;case ct.KHR_MESH_QUANTIZATION:a[u]=new Mf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function U_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Bt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ef=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ve(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Sn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Es(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ss(h),l.distance=u;break;case"spot":l=new Ba(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),xi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},tf=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Cn}extendParams(e,t,n){let s=[];e.color=new ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Sn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,et))}return Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(r,r)}return Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},af=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},of=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Sn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,et)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(r[0],r[1],r[2],Sn),Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ff=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(r[0],r[1],r[2],Sn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,et)),Promise.all(s)}},df=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},pf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},gf=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},xf=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Ol=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},bf=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Xn.TRIANGLES&&l.mode!==Xn.TRIANGLE_STRIP&&l.mode!==Xn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let y=new Pe,x=new F,g=new Nt,_=new F(1,1,1),S=new It(m.geometry,m.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),S.setMatrixAt(v,y.compose(x,g,_));let b=null;for(let v in c)if(v==="_COLOR_0"){let M=c[v];S.instanceColor=new Ci(M.array,M.itemSize,M.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(b===null){let p=S.geometry;b=new pt,b.name=p.name;for(let w in p.attributes)b.setAttribute(w,p.attributes[w]);for(let w in p.morphAttributes)b.morphAttributes[w]=p.morphAttributes[w];p.index!==null&&b.setIndex(p.index),b.morphTargetsRelative=p.morphTargetsRelative;for(let w of p.groups)b.addGroup(w.start,w.count,w.materialIndex);p.boundingBox!==null&&(b.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(b.boundingSphere=p.boundingSphere.clone()),b.drawRange.start=p.drawRange.start,b.drawRange.count=p.drawRange.count,b.userData=Object.assign({},p.userData),S.geometry=b}let M=c[v];b.setAttribute(v,new Ci(M.array,M.itemSize,M.normalized))}dt.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},sm="glTF",ro=12,em={JSON:1313821514,BIN:5130562},vf=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ro),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ro,r=new DataView(e,ro),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===em.JSON){let l=new Uint8Array(e,ro+a,o);this.content=n.decode(l)}else if(c===em.BIN){let l=ro+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_f=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=wf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=wf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ur[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let y=d.attributes[m],x=c[m];x!==void 0&&(y.normalized=x)}u(d)},o,l,Sn,f)})})}},yf=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Mf=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},kl=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,y=m-l,x=-2*d+3*f,g=d-f,_=1-x,S=g-f+u;for(let b=0;b!==o;b++){let v=a[y+b+o],M=a[y+b+c]*h,p=a[m+b+o],w=a[m+b]*h;r[b]=_*v+S*M+x*p+g*w}return r}},O_=new Nt,Sf=class extends kl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return O_.fromArray(r).normalize().toArray(r),r}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tm={9728:Vt,9729:Dt,9984:Uc,9985:Pr,9986:Ds,9987:xn},nm={33071:Gn,33648:hr,10497:cn},Zu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},k_={CUBICSPLINE:void 0,LINEAR:gs,STEP:ms},$u={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function B_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new kt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),i.DefaultMaterial}function Fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function z_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function H_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function G_(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qu(t.attributes):e=i.indices+":"+Qu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Qu(i.targets[n]);return e}function Qu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ef(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function V_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var W_=new Pe,Tf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new U_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&a<98?(this.textureLoader=new Ua(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new za(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Fs(r,o,s),xi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ui.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Zu[s.type],o=Ur[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Gt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Zu[s.type],l=Ur[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,y,x;if(d&&d!==u){let g=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(_);S||(y=new l(o,g*d,s.count*d/h),S=new bs(y,d/h),t.cache.add(_,S)),x=new Yi(S,c,f%d/h,m)}else o===null?y=new l(s.count*c):y=new l(o,f,s.count*c),x=new Gt(y,c,m);if(s.sparse!==void 0){let g=Zu.SCALAR,_=Ur[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,v=new _(a[1],S,s.sparse.count*g),M=new l(a[2],b,s.sparse.count*c);o!==null&&(x=new Gt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let p=0,w=v.length;p<w;p++){let T=v[p];if(x.setX(T,M[p*c]),c>=2&&x.setY(T,M[p*c+1]),c>=3&&x.setZ(T,M[p*c+2]),c>=4&&x.setW(T,M[p*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=tm[f.magFilter]||Dt,h.minFilter=tm[f.minFilter]||xn,h.wrapS=nm[f.wrapS]||cn,h.wrapT=nm[f.wrapT]||cn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Vt&&h.minFilter!==Dt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,m){let y=d;t.isImageBitmapLoader===!0&&(y=function(x){let g=new Jt(x);g.needsUpdate=!0,d(g)}),t.load(Ui.resolveURL(f,r.path),y,void 0,m)})})}let u=h.then(function(f){return l===!0&&o.revokeObjectURL(c),xi(f,a),f.userData.mimeType=a.mimeType||V_(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ji,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new vr,mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return kt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let u=s[ct.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ve(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Sn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,et)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=wt);let h=r.alphaMode||$u.OPAQUE;if(h===$u.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===$u.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Cn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Cn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Cn){let u=r.emissiveFactor;o.emissive=new ve().setRGB(u[0],u[1],u[2],Sn)}return r.emissiveTexture!==void 0&&a!==Cn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,et)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),xi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Fs(s,u,r),u})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return im(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=G_(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=im(new pt,l,t),l.mode===Xn.TRIANGLE_STRIP?f=f.then(d=>Ju(d,Ja)):l.mode===Xn.TRIANGLE_FAN&&(f=f.then(d=>Ju(d,Lr))),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?B_(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let y=h[d],x=a[d],g,_=l[d];if(x.mode===Xn.TRIANGLES||x.mode===Xn.TRIANGLE_STRIP||x.mode===Xn.TRIANGLE_FAN||x.mode===void 0){let S=r.isSkinnedMesh===!0,b=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");S&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&b?new ga(y,_):new Ct(y,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(x.mode===Xn.LINES)g=new ba(y,_);else if(x.mode===Xn.LINE_STRIP)g=new vs(y,_);else if(x.mode===Xn.LINE_LOOP)g=new va(y,_);else if(x.mode===Xn.POINTS)g=new Pi(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(g.geometry.morphAttributes).length>0&&H_(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),xi(g,r),x.extensions&&Fs(s,g,x),t.assignFinalMaterial(g),u.push(g)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Fs(s,u[0],r),u[0];let f=new Ht;r.extensions&&Fs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(Tt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ws(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Pe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new xa(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],y=d.target,x=y.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,_=s.parameters!==void 0?s.parameters[m.output]:m.output;y.node!==void 0&&(a.push(this.getDependency("node",x)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],y=u[3],x=u[4],g=[];for(let S=0,b=f.length;S<b;S++){let v=f[S],M=d[S],p=m[S],w=y[S],T=x[S];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let E=n._createAnimationTracks(v,M,p,w,T);if(E)for(let I=0;I<E.length;I++)g.push(E[I])}let _=new Fa(r,void 0,g);return xi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,W_)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,m=u[0];h.pivot=new F().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new br:l.length>1?h=new Ht:l.length===1?h=l[0]:h=new dt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),xi(h,r),r.extensions&&Fs(n,h,r),r.matrix!==void 0){let u=new Pe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ht;n.name&&(r.name=s.createUniqueName(n.name)),xi(r,n),n.extensions&&Fs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add($0(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof mn||f instanceof Jt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}rs[r.path]===rs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(rs[r.path]){case rs.weights:h=Li;break;case rs.rotation:h=Ni;break;case rs.translation:case rs.scale:h=Qi;break;default:n.itemSize===1?h=Li:h=Qi;break}let u=s.interpolation!==void 0?k_[s.interpolation]:gs,f=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let y=new h(c[d]+"."+rs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ef(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ni?Sf:kl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function q_(i,e,t){let n=e.attributes,s=new Ft;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let h=Ef(Ur[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let y=Ef(Ur[f.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Rn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function im(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=wf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==Sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),xi(i,e),q_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?z_(i,e.targets,t):i})}var rm=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var _=new Uint8Array(g.length),S=0;S<g.length;++S){var b=g.charCodeAt(S);_[S]=b>96?b-97:b>64?b-39:b+4}for(var v=0,S=0;S<g.length;++S)_[v++]=_[S]<60?n[_[S]]:(_[S]-60)*64+_[++S];return _.buffer.slice(0,v)}function c(g,_,S,b,v,M,p){var w=g.exports.sbrk,T=b+3&-4,E=w(T*v),I=w(M.length),R=new Uint8Array(g.exports.memory.buffer);R.set(M,I);var N=_(E,b,v,I,M.length);if(N==0&&p&&p(E,T,v),S.set(R.subarray(E,E+b*v)),w(E-w(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(g){var _={object:new Worker(g),pending:0,requests:{}};return _.object.onmessage=function(S){var b=S.data;_.pending-=b.count,_.requests[b.id][b.action](b.value),delete _.requests[b.id]},_}function m(g){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+x.name+";"+c.toString()+x.toString(),S=new Blob([_],{type:"text/javascript"}),b=URL.createObjectURL(S),v=u.length;v<g;++v)u[v]=d(b);for(var v=g;v<u.length;++v)u[v].object.postMessage({});u.length=g,URL.revokeObjectURL(b)}function y(g,_,S,b,v){for(var M=u[0],p=1;p<u.length;++p)u[p].pending<M.pending&&(M=u[p]);return new Promise(function(w,T){var E=new Uint8Array(S),I=++f;M.pending+=g,M.requests[I]={resolve:w,reject:T},M.object.postMessage({id:I,count:g,size:_,source:E,mode:b,filter:v},[E.buffer])})}function x(g){var _=g.data;self.ready.then(function(S){if(!_.id)return self.close();try{var b=new Uint8Array(_.count*_.size);c(S,S.exports[_.mode],b,_.count,_.size,_.source,S.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:b},[b.buffer])}catch(v){self.postMessage({id:_.id,count:_.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(g){m(g)},decodeVertexBuffer:function(g,_,S,b,v){c(r,r.exports.meshopt_decodeVertexBuffer,g,_,S,b,r.exports[l[v]])},decodeIndexBuffer:function(g,_,S,b){c(r,r.exports.meshopt_decodeIndexBuffer,g,_,S,b)},decodeIndexSequence:function(g,_,S,b){c(r,r.exports.meshopt_decodeIndexSequence,g,_,S,b)},decodeGltfBuffer:function(g,_,S,b,v,M){c(r,r.exports[h[v]],g,_,S,b,r.exports[l[M]])},decodeGltfBufferAsync:function(g,_,S,b,v){return u.length>0?y(g,_,S,h[b],l[v]):a.then(function(){var M=new Uint8Array(g*_);return c(r,r.exports[h[b]],M,g,_,S,r.exports[l[v]]),M})}}})();/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.3
*/var Bn=Uint8Array,Or=Uint16Array,X_=Int32Array,am=new Bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),om=new Bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),j_=new Bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),cm=function(i,e){for(var t=new Or(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new X_(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},lm=cm(am,2),hm=lm.b,K_=lm.r;hm[28]=258,K_[258]=28;var um=cm(om,0),Y_=um.b,y4=um.r,Cf=new Or(32768);for(vt=0;vt<32768;++vt)Bi=(vt&43690)>>1|(vt&21845)<<1,Bi=(Bi&52428)>>2|(Bi&13107)<<2,Bi=(Bi&61680)>>4|(Bi&3855)<<4,Cf[vt]=((Bi&65280)>>8|(Bi&255)<<8)>>1;var Bi,vt,ao=(function(i,e,t){for(var n=i.length,s=0,r=new Or(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Or(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Or(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=e-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Cf[u]>>c]=l}else for(o=new Or(n),s=0;s<n;++s)i[s]&&(o[s]=Cf[a[i[s]-1]++]>>15-i[s]);return o}),oo=new Bn(288);for(vt=0;vt<144;++vt)oo[vt]=8;var vt;for(vt=144;vt<256;++vt)oo[vt]=9;var vt;for(vt=256;vt<280;++vt)oo[vt]=7;var vt;for(vt=280;vt<288;++vt)oo[vt]=8;var vt,fm=new Bn(32);for(vt=0;vt<32;++vt)fm[vt]=5;var vt;var J_=ao(oo,9,1);var Z_=ao(fm,5,1),Af=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ii=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Rf=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},$_=function(i){return(i+7)/8|0},Q_=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Bn(i.subarray(e,t))};var e3=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],si=function(i,e,t){var n=new Error(e||e3[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,si),!t)throw n;return n},t3=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Bn(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new Bn(s*3));var l=function(Ae){var He=t.length;if(Ae>He){var Ke=new Bn(Math.max(He*2,Ae));Ke.set(t),t=Ke}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,m=e.d,y=e.m,x=e.n,g=s*8;do{if(!d){h=ii(i,u,1);var _=ii(i,u+1,3);if(u+=3,_)if(_==1)d=J_,m=Z_,y=9,x=5;else if(_==2){var M=ii(i,u,31)+257,p=ii(i,u+10,15)+4,w=M+ii(i,u+5,31)+1;u+=14;for(var T=new Bn(w),E=new Bn(19),I=0;I<p;++I)E[j_[I]]=ii(i,u+I*3,7);u+=p*3;for(var R=Af(E),N=(1<<R)-1,A=ao(E,R,1),I=0;I<w;){var U=A[ii(i,u,N)];u+=U&15;var S=U>>4;if(S<16)T[I++]=S;else{var B=0,P=0;for(S==16?(P=3+ii(i,u,3),u+=2,B=T[I-1]):S==17?(P=3+ii(i,u,7),u+=3):S==18&&(P=11+ii(i,u,127),u+=7);P--;)T[I++]=B}}var G=T.subarray(0,M),z=T.subarray(M);y=Af(G),x=Af(z),d=ao(G,y,1),m=ao(z,x,1)}else si(1);else{var S=$_(u)+4,b=i[S-4]|i[S-3]<<8,v=S+b;if(v>s){c&&si(0);break}o&&l(f+b),t.set(i.subarray(S,v),f),e.b=f+=b,e.p=u=v*8,e.f=h;continue}if(u>g){c&&si(0);break}}o&&l(f+131072);for(var D=(1<<y)-1,k=(1<<x)-1,X=u;;X=u){var B=d[Rf(i,u)&D],W=B>>4;if(u+=B&15,u>g){c&&si(0);break}if(B||si(2),W<256)t[f++]=W;else if(W==256){X=u,d=null;break}else{var H=W-254;if(W>264){var I=W-257,j=am[I];H=ii(i,u,(1<<j)-1)+hm[I],u+=j}var Z=m[Rf(i,u)&k],ce=Z>>4;Z||si(3),u+=Z&15;var z=Y_[ce];if(ce>3){var j=om[ce];z+=Rf(i,u)&(1<<j)-1,u+=j}if(u>g){c&&si(0);break}o&&l(f+131072);var re=f+H;if(f<z){var he=r-z,Oe=Math.min(z,re);for(he+f<0&&si(3);f<Oe;++f)t[f]=n[he+f]}for(;f<re;++f)t[f]=t[f-z]}}e.l=d,e.p=X,e.b=f,e.f=h,d&&(h=1,e.m=y,e.d=m,e.n=x)}while(!h);return f!=t.length&&a?Q_(t,0,f):t.subarray(0,f)};var n3=new Bn(0);var i3=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&si(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},s3=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function dm(i,e){var t=i3(i);return t+8>i.length&&si(6,"invalid gzip data"),t3(i.subarray(t,-8),{i:2},e&&e.out||new Bn(s3(i)),e&&e.dictionary)}var r3=typeof TextDecoder!="undefined"&&new TextDecoder,a3=0;try{r3.decode(n3,{stream:!0}),a3=1}catch{}var o3="a2bef2d90987",mm=new Ul().setMeshoptDecoder(rm),c3=new URL("./assets/hd/",location.href).href,pm=i=>c3+i+"?v="+o3;async function Pf(i,e,t,n){var a;let s;if(n)s=Uint8Array.fromBase64?Uint8Array.fromBase64(n):Uint8Array.from(atob(n),o=>o.charCodeAt(0));else{let o=await fetch(i,{signal:t});if(!o.ok)throw new Error(o.status+" "+i);let c=Number(o.headers.get("content-length"));if(e&&o.body&&c){let l=o.body.getReader(),h=[],u=0;for(;;){let{done:d,value:m}=await l.read();if(d)break;h.push(m),u+=m.byteLength,e(Math.min(1,u/c))}s=new Uint8Array(u);let f=0;for(let d of h)s.set(d,f),f+=d.length}else s=new Uint8Array(await o.arrayBuffer())}e==null||e(1);let r=s.buffer;return s[0]===31&&s[1]===139&&(r=typeof DecompressionStream=="function"?await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():dm(s).buffer),(a=t==null?void 0:t.throwIfAborted)==null||a.call(t),mm.parseAsync(r,"")}async function gm(i,{renderer:e,lighting:t,foliage:n,swap:s,notify:r}){let a=i.userData.library;for(let D of a.images)D.uri=pm(D.uri);let o=D=>D==="grass"||D==="grass_bank";for(let D of a.materials)o(D.name)&&delete D.pbrMetallicRoughness.baseColorTexture;let c,l=new Map;function h(D){if(l.has(D))return l.get(D);let k=c!=null?c:c=mm.parseAsync(JSON.stringify(a),""),X=k.then(W=>W.parser.getDependency("material",D)).then(W=>{var j;let H=a.materials[D];if(!W||(j=H.pbrMetallicRoughness)!=null&&j.baseColorTexture&&!W.map||H.normalTexture&&!W.normalMap||H.emissiveTexture&&!W.emissiveMap)throw new Error("Incomplete material "+D);return W}).catch(W=>{throw c===k&&(c=null),l.delete(D),W});return l.set(D,X),X}let u=new Set,f=Math.min(8,e.capabilities.getMaxAnisotropy()),d=[];for(let D of i.children){let{file:k,box:X,decoded:W,campusId:H,source:j}=D.userData;if(!k||j==="水面、绿地与自然岸坡")continue;let Z=new Ft(new F(...X.slice(0,3)),new F(...X.slice(3))),ce=D.children.filter(re=>{var he;return((he=re.material)==null?void 0:he.name)!=="water"&&re.type!=="Reflector"});d.push({root:D,bounds:Z,preview:ce,file:k,decoded:W,campusId:H,source:j,last:0,tries:0})}let m=matchMedia("(pointer:coarse),(max-width:700px)").matches,y=(m?60:127)*1024*1024,x=m?2:3,g=0,_=0,S=[],b,v=0,M=new ci,p=new Pe;function w(D){D.traverse(k=>{var X;return(X=k.geometry)==null?void 0:X.dispose()}),D.removeFromParent()}function T(){if(!(g<=y))for(let D of d.filter(k=>k.detail&&!S.includes(k)).sort((k,X)=>k.last-X.last)){for(let k of D.preview)k.visible=!0;if(w(D.detail),D.detail=null,g-=D.decoded,s(D.root,null),g<=y)break}}async function E(D){_++;let k=D.loading=new AbortController,X;try{X=(await Pf(pm(D.file),null,k.signal)).scene,X.updateMatrixWorld(!0);let W=[],H=new Set,j=new Set;X.traverse(Z=>{Z.userData.sourceMaterials&&Z.userData.sourceMaterials.forEach((ce,re)=>{let he=Z.isMesh?Z:Z.children[re];W.push(h(ce).then(Oe=>{o(Oe.name)&&Gu(he,37),H.add(he.material),he.material=Oe,ss(he),Oe.name==="water"&&(he.visible=!1),u.has(Oe)||j.add(Oe),he.visible&&(he.castShadow=!Oe.transparent&&D.campusId!=="S01"&&!["water","grass","grass_bank","forest","lawn_far"].includes(Oe.name),he.receiveShadow=!0)}))})}),await Promise.all(W),D.campusId==="S01"&&Cl(X),D.campusId==="P06"&&Ll(X),D.campusId==="B03"&&Rl(X);for(let Z of H)Z.dispose();if(!S.includes(D)||k.signal.aborted)return;for(let Z of j){if(u.has(Z)){j.delete(Z);continue}u.add(Z);for(let ce of[Z.map,Z.emissiveMap,Z.normalMap])ce&&(ce.anisotropy=f);if(o(Z.name)){let ce=D.preview.find(re=>{var he;return((he=re.material)==null?void 0:he.name)===Z.name});ce&&(Z.map=ce.material.map,Z.color.copy(ce.material.color))}}j.size&&t.register(j);for(let Z of D.preview)Z.visible=!1;D.root.add(X),D.detail=X,X=null,D.root.updateMatrixWorld(!0),g+=D.decoded,D.tries=0,n.dress(D.detail),s(D.root,D.detail),T()}catch(W){k.signal.aborted||(console.warn("Detail tile unavailable",D.file,W),D.tries++,D.retry=performance.now()+2e3,setTimeout(I,2100))}finally{X&&w(X),D.loading=null,_--,I()}}function I(){var W;let D=performance.now();for(let H of S){if(_>=x)break;H.detail||H.loading||H.retry>D||H.tries>=2||E(H)}let k=S.filter(H=>H.detail).length,X=((W=S[0])==null?void 0:W.score)===-1e3&&!!S[0].detail;r(k,S.length,S.some(H=>H.tries>=2),X)}function R(){for(let D of d)D.tries=0,D.retry=0;I()}window.addEventListener("online",R);let N=new Wn;function A(D,k){N.origin.copy(D.position),D.getWorldDirection(N.direction),p.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),M.setFromProjectionMatrix(p);let X=[],W=++v;for(let j of d){let Z=j.bounds.distanceToPoint(D.position),ce=k&&j.campusId===k;if(!j.root.visible||!ce&&(D.position.y>230||Z>190||!M.intersectsBox(j.bounds)))continue;let re=N.intersectsBox(j.bounds);j.score=ce?-1e3:Z+(j.campusId?0:30)+(re?-40:0)+(j.decoded>12e6?65:0),j.last=W,X.push(j)}X.sort((j,Z)=>j.score-Z.score);let H=0;S=X.filter(j=>H&&H+j.decoded>y?!1:(H+=j.decoded,!0));for(let j of d)!S.includes(j)&&j.loading&&j.loading.abort();T(),I()}let U=new F,B=new Nt,P,G;function z(D,k){k===P&&G===D.aspect&&U.distanceToSquared(D.position)<.01&&1-Math.abs(B.dot(D.quaternion))<1e-7||(U.copy(D.position),B.copy(D.quaternion),P=k,G=D.aspect,clearTimeout(b),b=setTimeout(()=>A(D,k),160))}return{update:z,retry:R}}var Bl=new F(-.92,.285,.37).normalize(),xm=new F(.68,.65,.29).normalize(),bm=`
  uniform vec3 moonDirection;
  uniform vec3 galacticPole;
  uniform sampler2D skyNoise;

  // Planar projections of the unit direction stay continuous across the poles.
  float grain(vec2 p) {
    return texture2D(skyNoise, (p + .5) / 256.).r - .5;
  }
  float mist(vec2 p) {
    return grain(p) + .55*grain(p.yx*2.17+21.5) + .28*grain(p*4.86)
         + .15*grain(p.yx*10.71) + .09*grain(p*24.4);
  }
  float mare(vec2 p, vec2 centre, vec2 radii) {
    return 1. - smoothstep(.66, 1.1, length((p-centre)/radii));
  }
  vec3 moonSurface(vec2 p) {
    float edge = sqrt(max(0., 1.-dot(p,p)));
    vec2 q = p + vec2(mist(p*9.), mist(p.yx*11.+13.))*.095;
    float basalt = max(mare(q,vec2(-.38,.34),vec2(.35,.32)),
                       mare(q,vec2(-.64,-.04),vec2(.27,.50)));
    basalt = max(basalt, mare(q,vec2(-.34,-.36),vec2(.27,.19)));
    basalt = max(basalt, mare(q,vec2(.20,.36),vec2(.20,.22)));
    basalt = max(basalt, mare(q,vec2(.39,.095),vec2(.24,.19)));
    basalt = max(basalt, mare(q,vec2(.67,.28),vec2(.12,.11)));
    basalt = max(basalt, mare(q,vec2(.53,-.16),vec2(.13,.12)));
    float relief = .14*mist(p*17.) + .08*grain(p*68.);
    vec2 ray = p-vec2(-.18,-.61);
    float ejecta = pow(abs(cos(9.*atan(ray.y,ray.x)+.6*grain(p*6.))),12.);
    float rays = (.36*exp(-32.*length(ray)) + .12*ejecta*exp(-2.4*length(ray)));
    float light = (.99 - .32*basalt + relief + rays)*(.70+.32*edge+.085*p.x+.045*p.y);
    return vec3(1.05,1.01,.91)*light + vec3(.012,.021,.048);
  }
  vec3 moonlitSky(vec3 d) {
    float h = max(d.y, 0.);
    float city = smoothstep(-.6,.9,dot(d,vec3(.89,0.,.46)));
    float veil = mist(d.xz*4. + vec2(5.,27.)*d.y);
    vec3 horizonGlow = mix(vec3(.064,.096,.177),vec3(.164,.097,.114),city);
    vec3 sky = mix(vec3(.0018,.0035,.015),vec3(.011,.033,.098),exp(-4.1*h));
    sky += horizonGlow*exp(-11.*h)*(.90+.22*veil);
    // A broken, faint band of stardust and a narrow dust lane.
    vec2 uv = vec2(d.x+d.z*.77, d.y+d.z*.54);
    float clouds = mist(uv*12.);
    float latitude = dot(d,galacticPole) + .052*clouds;
    float belt = exp(-54.*latitude*latitude) * smoothstep(.01,.31,h);
    float dust = .48 + .33*clouds + .39*mist(uv*56.) + .17*grain(uv*298.);
    float lane = 1. - .61*exp(-1160.*latitude*latitude);
    sky += mix(vec3(.017,.028,.068),vec3(.054,.032,.061),.5+veil*.45)
         * belt * max(0.,dust) * lane;

    float radius = .029;
    float r = length(d - moonDirection)/radius;
    float aa = max(.002, .58*fwidth(r));
    sky += vec3(.081,.151,.31)*exp(-.29*r)
         + vec3(.22,.238,.29)*exp(-1.4*abs(r-1.))
         + vec3(.11,.116,.136)*exp(-8.*abs(r-1.));
    if (r < 1.+aa) {
      vec3 right = normalize(cross(moonDirection,vec3(0.,1.,0.)));
      vec3 up = cross(right,moonDirection);
      vec2 p = vec2(dot(d,right),dot(d,up))/radius;
      sky = mix(moonSurface(p),sky,smoothstep(1.-aa,1.+aa,r));
    }
    return sky;
  }`;function vm(i){let e=1906657569;function t(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}let n=Uint8Array.from({length:256*256},()=>t()*256),s=new Qn(n,256,256,Ir);s.wrapS=s.wrapT=cn,s.magFilter=Dt,s.minFilter=xn,s.generateMipmaps=!0,s.needsUpdate=!0;let r={skyNoise:{value:s},moonDirection:{value:Bl},galacticPole:{value:xm}},a=[],o=[],c=new F;for(let f=0;f<19e3;++f){let d=t(),m=2*Math.PI*t(),y=Math.sqrt(1-d*d);c.set(y*Math.cos(m),d,y*Math.sin(m));let x=c.dot(xm),g=Math.exp(-70*x*x);if(t()>.42+.58*g)continue;let _=Tt.smoothstep(d,.025,.24)*Tt.smoothstep(c.distanceTo(Bl),.034,.2);_&&(a.push(...c.toArray()),o.push(t()**6,t(),t()*Math.PI*2,_))}let l=new pt;l.setAttribute("position",new Je(a,3)),l.setAttribute("starlight",new Je(o,4));let h=new gn({depthWrite:!1,depthTest:!1,toneMapped:!1,blending:ns,uniforms:{seconds:{value:0},pixelRatio:{value:i.getPixelRatio()},intensity:{value:1}},vertexShader:`
      attribute vec4 starlight;
      uniform float seconds;
      uniform float pixelRatio;
      varying vec3 tint;
      varying vec2 strength;
      void main() {
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix)*position*900.,1.);
        gl_Position.z = gl_Position.w;
        float magnitude = starlight.x;
        float phase = starlight.z;
        float pulse = .91+.09*sin(seconds*(1.1+.26*phase)+phase);
        tint = mix(vec3(.61,.79,1.),vec3(1.,.87,.69),starlight.y);
        strength = vec2(magnitude,starlight.w*pulse);
        gl_PointSize = pixelRatio * (4.5+10.*magnitude);
      }`,fragmentShader:`
      uniform float intensity;
      varying vec3 tint;
      varying vec2 strength;
      void main() {
        vec2 p = gl_PointCoord-.5;
        float r2 = dot(p,p);
        float b = strength.x;
        float flux = (.24+.76*b)*exp(-r2*(58.+50.*b))
                   + .19*b*exp(-r2*17.);
        gl_FragColor = vec4(tint,flux*strength.y*intensity);
        #include <colorspace_fragment>
      }`}),u=new Pi(l,h);return u.name="旗山星空",u.frustumCulled=!1,u.renderOrder=-99,u.onBeforeRender=f=>{let d=f.getRenderTarget()!==null;h.uniforms.intensity.value=d?.075:1,h.uniforms.pixelRatio.value=d?.72:f.getPixelRatio(),h.uniformsNeedUpdate=!0},u.visible=!1,{uniforms:r,stars:u}}function Em(i,e,t){let{uniforms:n,stars:s}=vm(t),r=new gn({side:ln,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...n,horizon:{value:new ve(13100282)},zenith:{value:new ve(2322112)},sunDirection:{value:e.position.clone().normalize()},nightSky:{value:!1}},vertexShader:`
      varying vec3 skyDirection;
      void main() {
        skyDirection = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
        gl_Position.z = gl_Position.w;
      }`,fragmentShader:`
      uniform vec3 horizon;
      uniform vec3 zenith;
      uniform vec3 sunDirection;
      uniform bool nightSky;
      varying vec3 skyDirection;
      ${bm}
      ${Vu}
      void main() {
        vec3 direction = normalize(skyDirection);
        float altitude = pow(clamp(direction.y, 0.0, 1.0), 0.63);
        float sunAngle = max(dot(direction, sunDirection), 0.0);
        vec3 color = mix(horizon, zenith, altitude);
        color = mix(color, vec3(1.0, 0.91, 0.77), 0.33 * pow(sunAngle, 34.0));
        color += vec3(1.0, 0.94, 0.79) * smoothstep(0.99991, 0.99996, sunAngle);
        color = mix(color,vec3(1.,.992,.978),.79*fairClouds(direction));
        if (nightSky) {
          color = moonlitSky(direction);
        }
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }`}),a=new Ct(new hi(900,24,16),r);a.name="旗山天幕",a.frustumCulled=!1,a.renderOrder=-100,i.add(a,s),i.fog=new ua(12441321,3e-4),t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,e.castShadow=!0;let o=matchMedia("(pointer:coarse),(max-width:700px)").matches,c=Math.min(t.capabilities.maxTextureSize,o?2048:4096);t.shadowMap.type=Ts,e.shadow.mapSize.set(c,c),e.shadow.intensity=.92,e.shadow.radius=1.56,e.shadow.bias=-22e-6;let l=e.position.clone(),h=new F;i.add(e.target);let u="",f=(m,y)=>{s.material.uniforms.seconds.value=y;let x=Tt.smoothstep(m.position.y,12,245),g=r.uniforms.nightSky.value;i.fog.density=g?Tt.lerp(38e-5,17e-5,x):Tt.lerp(15e-5,75e-6,x);let _=g||m.position.y>106?540:m.position.y>28?246:106,S=_*.42;m.getWorldDirection(h).multiplyScalar(_*.31).add(m.position);let b=_===540?0:Math.round(h.x/S)*S,v=_===540?0:Math.round(h.z/S)*S,M=[b,v,_].join("/");M!==u&&(u=M,e.target.position.set(b,0,v),g||e.position.copy(l).add(e.target.position),e.shadow.normalBias=Math.max(.019,.43*2*_/c),e.shadow.bias=-9e-6-_*73e-9,Object.assign(e.shadow.camera,{left:-_,right:_,top:_,bottom:-_,near:2,far:1560}),e.shadow.camera.updateProjectionMatrix(),t.shadowMap.needsUpdate=!0)};function d(m){u="",s.visible=m,r.uniforms.nightSky.value=m}return{setNight:d,update:f}}function Df(i,e){let n=new Uint8Array(65536),s=20261208;for(let a=0;a<128;a++)for(let o=0;o<128;o++){s=Math.imul(s,1664525)+1013904223>>>0;let c=(s>>>24)/255,l=Math.round(229+17*c);n.set([l,l,l,255],(a*128+o)*4)}let r=new Qn(n,128,128);r.wrapS=r.wrapT=cn,r.colorSpace=et,r.generateMipmaps=!0,r.minFilter=xn,r.magFilter=Dt,r.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy()),r.needsUpdate=!0;for(let a of i)["turf_light","turf_dark","turf_runoff","track_surface"].includes(a.name)&&(a.map=r,a.needsUpdate=!0)}var _m=.9607677852073636,lo=new F(-50*_m,.207,202*_m),Tm=13*Math.PI/180,ym=Math.cos(Tm),Mm=Math.sin(Tm),co=(i,e)=>new F(lo.x+i*.795*ym+e*Mm,lo.y,lo.z+i*.795*Mm-e*ym),Sm=new F(0,1,0),l3=Math.PI*2;function wm(i){return new Zi(i.map(([e,t])=>co(e,t)),!0,"centripetal")}function Am(i,e){let t=new Ht;t.name="田径场人物与活动";let n=wm([[-27,-39],[-30,-17],[-29,25],[-24,41],[-23,13],[-24,-22]]),s=wm([[27,36],[30,13],[29,-22],[24,-39],[24,-4],[23,24]]),r=[{route:n,at:.01,speed:1.38,scale:1,shirt:15856618,trousers:3425106,skin:13211507,bag:!0},{route:n,at:.24,speed:1.38,scale:.96,shirt:4680325,trousers:2699322,skin:12817783,bag:!1},{route:s,at:.03,speed:1.32,scale:1.02,shirt:5994864,trousers:4936804,skin:11960674,bag:!0},{route:s,at:.4,speed:1.32,scale:.94,shirt:14074021,trousers:3553343,skin:12947307,bag:!1},{pos:co(-26,-34),yaw:1.04,scale:1.01,shirt:15461087,trousers:4671575,skin:13209968,bag:!1},{pos:co(-24.6,-33.2),yaw:-1.96,scale:.97,shirt:9518396,trousers:3422531,skin:12421223,bag:!0},{pos:co(26,14),yaw:-.55,scale:1.04,shirt:14606296,trousers:2834006,skin:13475455,bag:!1},{pos:co(25,15.6),yaw:2.25,scale:.96,shirt:2836574,trousers:7039327,skin:11829088,bag:!1}];for(let E of r)E.route&&(E.length=E.route.getLength());let a=new kt({roughness:.86}),o=new It(new hi(1,10,7),a,r.length*8),c=new It(new rn(.82,1,1,9),a,r.length*10),l=24,h=new Uint8Array(l*l*4);for(let E=0;E<l*l;E++){let I=(E%l+.5)/l*2-1,R=(Math.floor(E/l)+.5)/l*2-1,N=Math.round(255*Math.max(0,1-Math.hypot(I,R))**1.45);h.set([N,N,N,255],E*4)}let u=new Qn(h,l,l);u.magFilter=Dt,u.needsUpdate=!0;let f=new Wt(2,2).rotateX(-Math.PI/2),d=new It(f,new Cn({color:2305572,opacity:.44,alphaMap:u,transparent:!0,depthWrite:!1}),r.length);for(let E of[o,c,d])E.instanceMatrix.setUsage(hu),E.frustumCulled=!1,t.add(E);o.receiveShadow=c.receiveShadow=!0,t.visible=!1,i.add(t);let m=new dt,y=new dt,x=new ve,g=new F,_=new F,S=new F,b=new Nt,v=new Pe;function M(E,I,R,N,A,U,B){m.position.set(E,I,R),m.quaternion.identity(),m.scale.set(N,A,U),m.updateMatrix(),o.setMatrixAt(o.count,v.multiplyMatrices(y.matrixWorld,m.matrix)),o.setColorAt(o.count++,x.set(B))}function p(E,I,R,N,A,U,B,P){m.position.set(E,I,R).lerp(S.set(N,A,U),.5),_.set(N-E,A-I,U-R),m.scale.set(B,_.length(),B),m.quaternion.setFromUnitVectors(Sm,_.normalize()),m.updateMatrix(),c.setMatrixAt(c.count,v.multiplyMatrices(y.matrixWorld,m.matrix)),c.setColorAt(c.count++,x.set(P))}function w(E,I,R){let N=0;if(E.route){let G=(E.at*E.length+I*E.speed)%E.length/E.length;E.route.getPointAt(G,y.position),E.route.getTangentAt(G,g),y.rotation.y=Math.atan2(g.x,g.z),N=I*E.speed*l3/1.5+R*.78}else y.position.copy(E.pos),y.rotation.y=E.yaw;y.scale.setScalar(E.scale),y.updateMatrixWorld();let A=E.route?.025*Math.sin(N)**2:0,U=E.shirt,B=E.skin;M(0,1.17+A,.005,.198,.228,.114,U),M(0,1.48+A,.005,.056,.08,.055,B),M(0,1.633+A,.015,.093,.118,.094,B),M(0,1.69+A,.003,.096,.073,.091,2434857),M(0,.925+A,0,.154,.106,.101,E.trousers),E.bag&&M(0,1.18+A,-.123,.137,.183,.067,3753290);for(let P of[-1,1]){let G=N+(P===1?Math.PI:0),z=E.route?Math.sin(G):0,D=E.route?Math.max(0,Math.cos(G)):0,k=P*.077,X=P*.105,W=.102+D*.11,H=.243*z,j=.514+D*.068;p(k,.9+A,0,X,j,H*.38+.035,.071,E.trousers),p(X,j,H*.38+.035,X,W,H,.053,E.trousers),M(X,W-.054,H+.046,.053,.045,.102,15001312);let Z=-z*.17;p(P*.164,1.368+A,0,P*.22,1.21+A,Z*.43,.057,U),p(P*.22,1.21+A,Z*.43,P*.227,1.035+A,Z,.041,B),p(P*.227,1.035+A,Z,P*.228,.977+A,Z+.007,.036,B)}m.position.copy(y.position),m.position.y+=.013,m.scale.set(.26*E.scale,1,.18*E.scale),m.quaternion.copy(b.setFromAxisAngle(Sm,y.rotation.y)),m.updateMatrix(),d.setMatrixAt(R,m.matrix)}function T(E,I){if(!(E.position.y<58&&Math.hypot(E.position.x-lo.x,E.position.z-lo.z)<106))return t.visible=!1,!1;let N=e.matches?0:I/1e3;o.count=0,c.count=0;for(let A=0;A<r.length;A++)w(r[A],N,A);for(let A of[o,c,d])A.instanceMatrix.needsUpdate=!0;return o.instanceColor&&(o.instanceColor.needsUpdate=!0),c.instanceColor&&(c.instanceColor.needsUpdate=!0),t.visible=!0,!e.matches&&!document.hidden}return T}function h3(i){let e=[],t=new F;return i.traverse(n=>{var a;if(((a=n.material)==null?void 0:a.name)!=="night_lamp")return;let s=n.geometry.attributes.position,r=[];for(let o=0;o<s.count;++o){t.fromBufferAttribute(s,o).applyMatrix4(n.matrixWorld);let c=r.find(l=>l.first.distanceToSquared(t)<4);c||(c={first:t.clone(),bounds:new Ft},r.push(c)),c.bounds.expandByPoint(t)}for(let o of r)e.push(o.bounds.getCenter(new F))}),e}function u3(i,e){let t=document.createElement("canvas");t.width=t.height=1024;let n=t.getContext("2d");n.translate(512,512),n.scale(1,-1);for(let{x:o,y:c,z:l}of i){if(c<1||c>10)continue;let h=Math.max(3,c*1.85),u=n.createRadialGradient(o,l,0,o,l,h);u.addColorStop(0,"rgba(255,255,255,.94)"),u.addColorStop(.44,"rgba(255,255,255,.48)"),u.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=u,n.fillRect(o-h,l-h,h*2,h*2)}let s=new Et(t),r={value:0};function a(o){for(let c of o)["qs_asphalt","qs_asphalt_lane","qs_slab","qs_curb","qs_gold","qs_white","qs_turf","sidewalk","bowen_pavers","qingyun_tread","aerial_paver"].includes(c.name)&&(c.onBeforeCompile=l=>{l.uniforms.lampPools={value:s},l.uniforms.lampPower=r,l.vertexShader=`varying vec2 lampUV;
`+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 lampPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
lampPosition=instanceMatrix*lampPosition;
#endif
lampUV = (modelMatrix*lampPosition).xz/1024. + .5;`),l.fragmentShader=`
          varying vec2 lampUV;
          uniform sampler2D lampPools;
          uniform float lampPower;
        `+l.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight += diffuseColor.rgb * vec3(.92,.95,1.) * lampPower * texture2D(lampPools,lampUV).a;
          #include <opaque_fragment>
        `)})}return a(e),{register:a,set(o){r.value=o?.97:0}}}function Rm(i,e,t,{sun:n,hemi:s,daylight:r,renderer:a,finish:o,heads:c}){let l=new Ht;l.visible=!1,i.add(l);let h=document.createElement("canvas");h.width=h.height=128;let u=h.getContext("2d"),f=u.createRadialGradient(64,64,1,64,64,63);f.addColorStop(0,"#ffffffd9"),f.addColorStop(.17,"#ffffff83"),f.addColorStop(.49,"#ffffff1e"),f.addColorStop(1,"#ffffff00"),u.fillStyle=f,u.fillRect(0,0,128,128);let d=new Et(h);d.colorSpace=et;let m=h3(e).concat(c),y=u3(m,t),x=m.filter(E=>E.y>16),g=new F;if(e.traverse(E=>{let{nightColor:I,nightPower:R=0,nightRange:N=0,nightGlow:A=0}=E.userData;if(I!==void 0&&!E.name.includes("红色入口面板")){if(E.getWorldPosition(g),E.name.startsWith("田径场灯光")&&x.length){let U=x.reduce((B,P)=>g.distanceToSquared(B)<g.distanceToSquared(P)?B:P);g.copy(U)}if(R>0){let U=new Ss(I,R,N);U.position.copy(g),l.add(U)}if(A>0){let U=new ma(new xr({color:I,map:d,opacity:A>8?.46:.85,blending:ns,depthWrite:!1,fog:!1,toneMapped:!1}));U.position.copy(g),U.scale.set(A,A,1),l.add(U)}}}),c.length){let E=new pt().setFromPoints(c),I=new Pi(E,new Ji({map:d,color:13887999,size:3.15,transparent:!0,opacity:.72,blending:ns,depthWrite:!1,toneMapped:!1}));l.add(I)}let _=new Map([["night_red_sign",[16720402,3.5]],["hy_led",[16717064,2.3]],["night_red_panel",[11735572,1.65]],["night_glass_warm",[16767649,1.12]],["night_glass_cool",[12972799,1.43]],["night_lamp",[14873855,3.8]],["dorm_green_glass",[4774518,1.4]],["window_lit",[16770737,1.02]],["zijin_night_cool",[14481663,1.9]],["zijin_night_ivory",[16773582,1.55]],["zijin_night_warm",[16766362,1.45]]]),S=[],b=[];function v(E){let I=[...E].filter(R=>R.name.startsWith("zijin_night_")&&R.map);if(I.length){let R=I[0].map,N=document.createElement("canvas");N.width=R.image.width,N.height=R.image.height;let A=N.getContext("2d");A.drawImage(R.image,0,0);let U=A.getImageData(0,0,N.width,N.height),B=U.data;for(let G=0;G<B.length;G+=4){let z=.213*B[G]+.715*B[G+1]+.072*B[G+2];B[G]=B[G+1]=B[G+2]=Math.round(250*Tt.smoothstep(z,23,78))}A.putImageData(U,0,0);let P=new Et(N);P.flipY=R.flipY;for(let G of I)G.emissiveMap=P,G.needsUpdate=!0}S.push(...[...E].filter(R=>["bowen_road","bowen_pavers","qs_asphalt","qs_slab","qs_curb"].includes(R.name)).map(R=>({material:R,roughness:R.roughness,metalness:R.metalness,color:R.color.clone()}))),b.push(...[...E].flatMap(R=>{let N=_.get(R.name);return!N||!R.emissive?[]:[{material:R,color:R.emissive.clone(),intensity:R.emissiveIntensity,nightColor:N[0],nightIntensity:N[1]}]}))}v(t),o.register(t);let M={sun:n.intensity,sunPosition:n.position.clone(),sunColor:n.color.clone(),shadow:n.shadow.intensity,hemi:s.intensity,color:s.color.clone(),ground:s.groundColor.clone(),exposure:a.toneMappingExposure,fog:i.fog.color.clone(),background:i.background},p=new ve(2373207),w=Bl.clone().multiplyScalar(M.sunPosition.length());function T(E){l.visible=E,y.set(E),o.night(E),a.toneMapping=E?Va:Cs,r.setNight(E),n.position.copy(E?w:M.sunPosition),n.color.set(E?11389695:M.sunColor),n.intensity=E?.3:M.sun,n.shadow.intensity=E?.54:M.shadow,a.shadowMap.needsUpdate=!0,s.intensity=E?.56:M.hemi,s.color.set(E?8757211:M.color),s.groundColor.set(E?5854057:M.ground),a.toneMappingExposure=E?1.22:M.exposure,i.background=E?p:M.background,i.fog.color.set(E?p:M.fog);for(let I of S)I.material.roughness=E?.395:I.roughness,I.material.metalness=E?.025:I.metalness,I.material.color.copy(I.color).multiplyScalar(E?.85:1);for(let I of b)I.material.emissive.set(E?I.nightColor:I.color),I.material.emissiveIntensity=E?I.nightIntensity:I.intensity}return T.register=E=>{[...E].some(I=>I.name==="track_surface"||I.name.startsWith("turf_"))&&Df(E,a),y.register(E),v(E),o.register(E),T(l.visible)},T}var Us=class i extends Ct{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new ve(t.color):new ve(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Mn,u=new F,f=new F,d=new F,m=new Pe,y=new F(0,0,-1),x=new gt,g=new F,_=new F,S=new gt,b=new Pe,v=new wn(r,a,{samples:l,type:kn}),M=new gn({name:c.name!==void 0?c.name:"unspecified",uniforms:_l.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});M.uniforms.tDiffuse.value=v.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=b,this.material=M,this.onBeforeRender=function(p,w,T){let E=this.getReflectionCamera(T);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(T.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),g.subVectors(f,d),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(f),m.extractRotation(T.matrixWorld),y.set(0,0,-1),y.applyMatrix4(m),y.add(d),_.subVectors(f,y),_.reflect(u).negate(),_.add(f),E.position.copy(g),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(u),E.lookAt(_),E.far=T.far,E.updateMatrixWorld(),E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(E.projectionMatrix),b.multiply(E.matrixWorldInverse),b.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(E.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=E.projectionMatrix;E.isOrthographicCamera?(S.x=(Math.sign(x.x)+R.elements[8])/R.elements[0],S.y=(Math.sign(x.y)+R.elements[9])/R.elements[5],S.z=-T.far,S.w=1):(S.x=(Math.sign(x.x)+R.elements[8])/R.elements[0],S.y=(Math.sign(x.y)+R.elements[9])/R.elements[5],S.z=-1,S.w=(1+R.elements[10])/R.elements[14]),x.multiplyScalar(2/x.dot(S)),R.elements[2]=x.x,R.elements[6]=x.y,E.isOrthographicCamera?(R.elements[10]=x.z-o,R.elements[14]=x.w-1):(R.elements[10]=x.z+1-o,R.elements[14]=x.w),n.visible=!1;let N=p.getRenderTarget(),A=p.xr.enabled,U=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(v),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(w,E),p.xr.enabled=A,p.shadowMap.autoUpdate=U,p.setRenderTarget(N);let B=T.viewport;B!==void 0&&p.state.viewport(B),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return v},this.dispose=function(){v.dispose(),n.material.dispose()},this.getReflectionCamera=function(p){let w=this._reflectionCameras.get(p);return w===void 0&&(w=p.clone(),this._reflectionCameras.set(p,w)),w}}};Us.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function f3(i,e){var u;let t=[],n=new F;for(let f of i){let{index:d,attributes:{position:m}}=f.geometry;for(let y=0;y<((u=d==null?void 0:d.count)!=null?u:m.count);y++)n.fromBufferAttribute(m,d?d.getX(y):y).applyMatrix4(f.matrixWorld),t.push(n.x,n.y,n.z)}let s=new pt;s.setAttribute("position",new Je(t,3)),s.computeBoundingBox();let r=s.boundingBox.max.y;s.translate(0,-r,0).rotateX(Math.PI/2);let a=new Us(s,{textureWidth:640,textureHeight:480,multisample:0,clipBias:0,shader:{uniforms:{...Us.ReflectorShader.uniforms,rippleTime:{value:0},nightLevel:{value:0}},vertexShader:Us.ReflectorShader.vertexShader,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float rippleTime;
        uniform float nightLevel;
        varying vec4 vUv;
        #include <logdepthbuf_pars_fragment>
        void main(){
          #include <logdepthbuf_fragment>
          vec2 uv = vUv.xy/vUv.w;
          vec2 p = gl_FragCoord.xy;
          float wave = sin(p.y*.38 + rippleTime*1.1 + .7*sin(p.x*.029))
                     + .49*sin(p.y*.79 - rippleTime + p.x*.052);
          uv += vec2(.00082,.00136) * wave;
          vec3 reflection = texture2D(tDiffuse,uv).rgb;
          vec3 dark = vec3(.005,.008,.008) + reflection*vec3(.54,.58,.55);
          vec3 day = vec3(.057,.083,.052) + reflection*vec3(.47,.53,.45);
          gl_FragColor = vec4(mix(day,dark,nightLevel),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}});a.position.y=r+.018,a.rotation.x=-Math.PI/2,a.visible=!1,a.name="近岸倒影",i[0].parent.attach(a);let o=a.onBeforeRender,c=new Pe,l=new Pe,h=!0;return a.onBeforeRender=function(f,d,m){if(!h&&c.equals(m.matrixWorld)&&l.equals(m.projectionMatrix))return;let y=e.map(x=>x.visible);try{for(let x of e)x.visible=!1;o.call(this,f,d,m)}finally{e.forEach((x,g)=>{x.visible=y[g]})}c.copy(m.matrixWorld),l.copy(m.projectionMatrix),h=!1},(f,d,m)=>{f&&(!a.visible||a.material.uniforms.nightLevel.value!==Number(m))&&(h=!0),a.visible=f;for(let y of i)y.visible=!f;a.material.uniforms.rippleTime.value=d,a.material.uniforms.nightLevel.value=Number(m)}}function Cm(i,e){let t={value:0},n={value:0},s=[],r=i.filter(l=>{var u,f,d,m;let h=(m=(d=(u=l.parent)==null?void 0:u.userData.source)!=null?d:(f=l.parent)==null?void 0:f.name)!=null?m:"";return h.includes("图书馆至子衿餐厅")||h.includes("配楼小池")}),a=r.map(l=>new Ft().setFromObject(l)),o=r.length?f3(r,i):null,c=new Set;for(let l of i)l.receiveShadow=!0,s.push(new Ft().setFromObject(l)),c.add(l.material);for(let l of c)l.roughness=.22,l.metalness=0,l.clearcoat=0,l.onBeforeCompile=h=>{Object.assign(h.uniforms,{waterTime:t,waterNight:n}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 waterPosition;`).replace("#include <begin_vertex>",`
          #include <begin_vertex>
          waterPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;
        `),h.fragmentShader=h.fragmentShader.replace("#include <common>",`
          #include <common>
          varying vec3 waterPosition;
          uniform float waterTime;
          uniform float waterNight;

          float rippleVisibility(float phase) {
            return 1.0 - smoothstep(.8, 2.5, fwidth(phase));
          }

          float waterNoise(vec2 p) {
            vec2 cell = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            vec4 corners = vec4(0.0, 127.1, 311.7, 438.8) + dot(cell, vec2(127.1, 311.7));
            vec4 value = fract(sin(corners) * 43758.5453);
            return mix(mix(value.x, value.y, f.x), mix(value.z, value.w, f.x), f.y);
          }
        `).replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec2 position = waterPosition.xz;
          vec2 flow = vec2(.24, -.17) * waterTime;
          vec2 eddies = vec2(
            waterNoise(position * .26 - flow * .16),
            waterNoise(position * .20 + vec2(4.2, 7.1) + flow * .18)
          ) - .5;
          vec2 p = position + eddies * 2.6;
          vec2 crossWave = vec2(-2.44, 4.85);
          vec2 fineWave = vec2(4.33, 7.39);
          float longPhase = dot(p, vec2(1.05, 1.65)) - waterTime * 1.35;
          float crossPhase = dot(p, crossWave) - waterTime * 2.2;
          float finePhase = dot(p, fineWave) - waterTime * 3.0;
          float crossDetail = rippleVisibility(crossPhase);
          float fineDetail = rippleVisibility(finePhase);
          vec2 slope = vec2(1.05, 1.65) * cos(longPhase) * .057 * rippleVisibility(longPhase)
            + crossWave * cos(crossPhase) * .021 * crossDetail
            + fineWave * cos(finePhase) * .009 * fineDetail;
          vec3 waveNormal = normalize(vec3(-slope.x, 1.0, -slope.y));
          normal = normalize(mat3(viewMatrix) * waveNormal) * faceDirection;
          roughnessFactor = mix(roughnessFactor, .31, waterNight);
          diffuseColor.rgb *= mix(vec3(.47,.385,.433), vec3(.78, .54, .70), waterNight);
          diffuseColor.rgb *= .99 + .18 * eddies.x + .047 * sin(crossPhase) * crossDetail;
        `).replace("#include <opaque_fragment>",`
          // A rippled sky reflection supplements the scene lights' specular highlights.
          float grazing = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
          float crest = smoothstep(.83, .99, .5 + .5 * cos(crossPhase + .51 * sin(finePhase) * fineDetail));
          float patches = smoothstep(.48, .81, waterNoise(p * vec2(1.3, .64) + flow));
          float glints = crest * patches * crossDetail;
          vec3 skyTint = mix(vec3(.52, .79, .76), vec3(.12, .25, .29), waterNight);
          outgoingLight += skyTint * (.012 + .235 * grazing + (.073 + .16 * grazing) * glints);
          #include <opaque_fragment>
        `)},l.needsUpdate=!0;return(l,h,u)=>{t.value=e.matches?0:h/1e3,n.value=Number(u);let f=l.position.y<(u?65:22)&&a.some(d=>d.distanceToPoint(l.position)<(u?95:42));return o==null||o(f,t.value,u),!e.matches&&!document.hidden&&l.position.y<95&&s.some(d=>d.distanceToPoint(l.position)<120)}}var je=i=>document.getElementById(i),Vr=je("map"),Gr=je("viewport"),d3=je("status"),po=je("directory"),zi=je("selected-label"),Bf=je("results"),kr=je("plan"),xo=je("flight-toggle"),Om=je("flight-help"),km=je("night-toggle"),zf=je("moon-view"),p3=[["teaching","教学楼"],["residence","宿舍"],["public","公共建筑"],["sports","体育场馆"],["landmark","校门、桥梁与地标"],["planned","总图待核轮廓"]],ri=new Map,Pm=new Ha,jl=[],Dm=new de,bo=new F(-25,3,4),yo=new F(.25,1.17,1).normalize(),m3=new F,zn=new F,g3=je("needle"),zs=window.matchMedia("(max-width: 700px)"),Yl=window.matchMedia("(pointer: coarse), (max-width: 700px)");function Lf(i,e){i.addEventListener?i.addEventListener("change",e):i.addListener(e)}function vo(){xo.textContent=Ue?"退出飞行":Yl.matches?"触屏飞行":"键盘飞行"}var Br=window.matchMedia("(prefers-reduced-motion: reduce)"),x3=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"]),zl=new F,Kl=new F,Im=new F,Nf=1.7,Lm=Math.PI/2-.015,lt=null,an=null,Ue=null,hn=null,mo=!1,go=null,Lt,ze,ht,bi,Bm,Vl,Wl,Ff,as=!1;function ks(i){po.hidden=!i;let e=je("details");!i&&zs.matches?Vr.append(e):po.insertBefore(e,po.querySelector(".directory-foot")),je("buildings").setAttribute("aria-expanded",String(i))}function b3(i,e){let t=new Ft().setFromObject(e);if(t.isEmpty())return;let n=[];e.traverse(r=>{var a;r.isMesh&&(r.userData.campusFeature=i.id,r.receiveShadow=!0,r.castShadow=i.kind!=="planned"&&i.id!=="S01"&&!((a=r.material)!=null&&a.transparent),n.push(r))});let s={...i,parent:e,bounds:t,meshes:n};e.visible=i.kind!=="planned",ri.set(i.id,s)}function Nm(i){return i.normalize("NFKC").toLowerCase().replace(/\s+/g,"").replace(/[一二三四五六七八九]/g,e=>"零一二三四五六七八九".indexOf(e)).replace(/(\d)号?楼/g,"$1")}function Hl(){let i=Nm(je("query").value),e=je("category").value,t=[];for(let[n,s]of p3){if(e&&e!==n||n==="planned"&&!kr.checked)continue;let r=[...ri.values()].filter(o=>{var c;return o.kind===n&&[o.name,...(c=o.aliases)!=null?c:[]].some(l=>Nm(l).includes(i))});if(!r.length)continue;let a=document.createElement("h3");a.className="group",a.textContent=s,t.push(a);for(let o of r){let c=document.createElement("button");c.className="feature",c.type="button",c.textContent=o.name,c.setAttribute("aria-current",String(o.id===(lt==null?void 0:lt.id))),c.dataset.id=o.id,t.push(c)}}if(!t.length){let n=document.createElement("p");n.className="empty",n.textContent="没有符合条件的建筑",t.push(n)}Bf.replaceChildren(...t)}function Xt(){go!==null&&(clearTimeout(go),go=null),!(mo||!Lt)&&(mo=!0,requestAnimationFrame(S3))}var Uf=je("place-labels"),ql=je("labels-toggle"),zm=je("plan-link"),v3=zm.href,Hm=[],Gm=new Map([["P01","博文图书馆"],["R01","鹤鸣苑"],["T04","敏学园"],["R04","鹿鸣苑"],["S01","弘毅田径场"],["G01","北门"],["L10","孔子像"],["G02","南门"],["P03","仁德楼"],["P04","子衿餐厅"],["P05","梧桐餐厅"],["P06","弘毅文体馆"],["T05","庄启程楼"]]);function _3(){let i=new Set([...Gm.keys(),...ri.keys()]);for(let e of i){let t=ri.get(e);if(!t||t.kind==="planned")continue;let n=t.bounds.getCenter(new F);n.y=t.bounds.max.y+1;let s=document.createElement("button");s.type="button",s.hidden=!0,s.className="place-name",s.addEventListener("click",()=>{zs.matches&&ks(!1),jn(t,!0)}),Uf.append(s),Hm.push({id:e,point:n,button:s,name:t.name.split("（")[0].replaceAll(" ","")})}ql.addEventListener("click",()=>{ql.setAttribute("aria-pressed",String(ql.getAttribute("aria-pressed")!=="true")),Xt()})}function y3(){var r;let i=ht.getDistance();if(Uf.hidden=!!Ue||hn==="moon"||i<110||ql.getAttribute("aria-pressed")!=="true"||ht.getPolarAngle()>1.26,Uf.hidden)return;let e=Gr.clientWidth,t=Gr.clientHeight,n=[],s=i>440;lt&&!zi.hidden&&n.push([parseFloat(zi.style.left)*e/100,parseFloat(zi.style.top)*t/100,lt.name.length*8+26]);for(let{id:a,point:o,button:c,name:l}of Hm){let h=s?Gm.get(a):l;zn.copy(o).project(ze);let u=Math.round((zn.x+1)*e/2),f=Math.round((1-zn.y)*t/2),d=((r=h==null?void 0:h.length)!=null?r:0)*6.2+16,m=!h||a===(lt==null?void 0:lt.id)||Math.abs(zn.z)>1||u<d||u>e-d||f<40||f>t-40||u<88&&f<101||u>e-86&&f>t-164||n.some(([y,x,g])=>Math.abs(f-x)<37&&Math.abs(u-y)<d+g);c.hidden=m,!m&&(n.push([u,f,d]),c.textContent!==h&&(c.textContent=h),c.style.left=u+"px",c.style.top=f+"px")}}function M3(){let i=Ue?Ue.look.y:ht.getAzimuthalAngle();if(g3.style.transform=`rotate(${i}rad)`,!lt||Ue){zi.hidden=!0;return}lt.bounds.getCenter(zn),zn.y=lt.bounds.max.y+1.8,zn.project(ze),zi.hidden=Math.abs(zn.x)>.95||Math.abs(zn.y)>.93||zn.z>1||zn.z<-1,zi.hidden||(zi.style.left=`${(zn.x+1)*50}%`,zi.style.top=`${(1-zn.y)*50}%`)}function S3(i){if(mo=!1,an){let r=Math.min(1,(i-an.start)/an.duration),a=Tt.smootherstep(r,0,1);ze.position.lerpVectors(an.from,an.to,a),ze.position.y+=4*a*(1-a)*an.clearance,ht.target.lerpVectors(an.oldTarget,an.newTarget,a),r===1&&(an=null)}let e=Ue&&w3(i);Ue||ht.update();let t=as&&!document.hidden&&!Br.matches&&ze.getWorldDirection(Kl).y>-Math.sin(ze.fov*Math.PI/360);Bm(ze,t?i/1e3:0);let n=Vl==null?void 0:Vl(ze,i),s=Wl==null?void 0:Wl(ze,i,as);ze.updateMatrixWorld(),M3(),y3(),an||Gs==null||Gs.update(ze,lt==null?void 0:lt.id),Lt.render(bi,ze),an||e?Xt():(n||s)&&!mo?go=setTimeout(Xt,30):t&&!mo&&(go=setTimeout(Xt,120))}function w3(i){let e=Ue.keys,t=Number(e.has("KeyW"))-Number(e.has("KeyS")),n=Number(e.has("KeyD"))-Number(e.has("KeyA")),s=Number(e.has("ArrowUp"))-Number(e.has("ArrowDown")),r=t||n||s,a=Ue.velocity;if(!r&&a.lengthSq()<.0225)return Ue.lastFrame=null,a.set(0,0,0),!1;let o=Ue.lastFrame===null?0:Math.min(.1,Math.max(0,(i-Ue.lastFrame)/1e3));Ue.lastFrame=i;let c=Ue.look.y;Kl.set(-Math.sin(c),0,-Math.cos(c)),Im.set(Math.cos(c),0,-Math.sin(c)),zl.set(0,s,0).addScaledVector(Kl,t).addScaledVector(Im,n).normalize();let l=e.has("ShiftLeft")||e.has("ShiftRight"),h=Tt.smoothstep(ze.position.y,4,46),u=l?90:Tt.lerp(6.2,22,h),f=l?42:Tt.lerp(6.2,19,h);zl.multiplyScalar(u),zl.y*=f/u;let d=Br.matches?1:1-Math.exp(-(r?11:25)*o);return a.lerp(zl,d),ze.position.addScaledVector(a,o),ze.position.y<=Nf&&(ze.position.y=Nf,a.y=Math.max(0,a.y)),!0}function Of(i,e){let t=Ue.look;t.y-=i*.0025,t.x=Tt.clamp(t.x-e*.0025,-Lm,Lm),ze.quaternion.setFromEuler(t),Xt()}function Vm(i){var n;let e=(n=i==null?void 0:i.verticalFov)!=null?n:49;if(!(i!=null&&i.frameAspect)||ze.aspect>=i.frameAspect)return e;let t=Math.tan(Tt.degToRad(e/2))*i.frameAspect/ze.aspect;return Math.min(103,Tt.radToDeg(2*Math.atan(t)))}function Xl(i,e=!0){var c,l;an=null;let t=Lt.domElement,n=ze.aspect<.8&&(i==null?void 0:i.portraitTarget)||(i==null?void 0:i.target),s=n?new F().fromArray(n):ht.target.clone(),r=i?new F().fromArray(i.position):ze.position.clone();if(ht.enableDamping=!1,ht.update(),ht.enableDamping=!0,ht.enabled=!1,ze.position.copy(r),ht.target.copy(s),r.distanceTo(s)>190){let h=hn?yo:r.sub(s).normalize();ze.position.copy(s).addScaledVector(h,115)}if(ze.position.y=Math.max(Nf,ze.position.y),ze.lookAt(s),Ue={look:new An().setFromQuaternion(ze.quaternion,"YXZ"),viewpoint:i,keys:new Set,velocity:new F,lastFrame:null,drag:null,locked:!1},ze.near=.18,ze.fov=Vm(i),ze.updateProjectionMatrix(),hn=null,Mo(),je("overview").setAttribute("aria-pressed","false"),xo.setAttribute("aria-pressed","true"),vo(),Vr.classList.add("flying"),Of(0,0),t.focus({preventScroll:!0}),!(!e||Yl.matches))try{(l=(c=t.requestPointerLock)==null?void 0:c.call(t))==null||l.catch(()=>{})}catch{}}function Hs(i=!1){if(!Ue)return;let e=Lt.domElement,{look:t,drag:n}=Ue;Ue=null,n&&e.hasPointerCapture(n.id)&&e.releasePointerCapture(n.id),document.pointerLockElement===e&&document.exitPointerLock(),Vr.classList.remove("flying","mouse-locked"),xo.setAttribute("aria-pressed","false"),vo(),Om.textContent="左键拖动转向";let s=Math.min(t.x,ht.maxPolarAngle-Math.PI/2);ze.rotation.set(s,t.y,0,"YXZ"),ze.near=.7,ze.fov=49,ze.updateProjectionMatrix(),ht.target.copy(ze.position).addScaledVector(ze.getWorldDirection(Kl),44),ht.enabled=!0,ht.update(),i&&xo.focus({preventScroll:!0}),Xt()}function E3(i){let e=()=>{Ue&&(Ue.keys.clear(),Ue.velocity.set(0,0,0),Ue.lastFrame=null)};i.tabIndex=-1,vo(),Lf(Yl,vo);for(let t of document.querySelectorAll("#flight-pad button")){let n=t.dataset.key;t.addEventListener("pointerdown",s=>{!Ue||s.button!==0||(s.preventDefault(),t.setPointerCapture(s.pointerId),Ue.keys.add(n),Xt())}),t.addEventListener("lostpointercapture",()=>{Ue!=null&&Ue.keys.delete(n)&&Xt()}),t.addEventListener("contextmenu",s=>s.preventDefault())}xo.addEventListener("click",()=>{Ue?Hs(!0):Xl()}),document.addEventListener("keydown",t=>{var n,s;if(Ue){if(t.code==="Escape"){t.preventDefault(),Hs(!0);return}!x3.has(t.code)||t.altKey||t.metaKey||t.ctrlKey||(s=(n=t.target).closest)!=null&&s.call(n,'input, select, textarea, [contenteditable]:not([contenteditable="false"])')||(t.preventDefault(),Ue.keys.add(t.code),Xt())}}),document.addEventListener("keyup",t=>{Ue!=null&&Ue.keys.delete(t.code)&&Xt()}),window.addEventListener("blur",e),document.addEventListener("visibilitychange",()=>{document.hidden?e():Xt()}),document.addEventListener("focusin",t=>{t.target!==i&&e()}),document.addEventListener("pointerlockchange",()=>{let t=document.pointerLockElement===i;if(!Ue){t&&document.exitPointerLock();return}if(!t&&Ue.locked){Hs(!0);return}Ue.locked=t,Vr.classList.toggle("mouse-locked",t),Om.textContent=t?"移动鼠标转向":"左键拖动转向"}),document.addEventListener("mousemove",t=>{Ue!=null&&Ue.locked&&Of(t.movementX,t.movementY)}),i.addEventListener("pointerdown",t=>{!Ue||Ue.locked||t.button!==0||(i.focus({preventScroll:!0}),i.setPointerCapture(t.pointerId),Ue.drag={id:t.pointerId,x:t.clientX,y:t.clientY})}),i.addEventListener("pointermove",t=>{let n=Ue==null?void 0:Ue.drag;!n||t.pointerId!==n.id||(Of(t.clientX-n.x,t.clientY-n.y),n.x=t.clientX,n.y=t.clientY)}),i.addEventListener("lostpointercapture",t=>{var n;((n=Ue==null?void 0:Ue.drag)==null?void 0:n.id)===t.pointerId&&(Ue.drag=null)})}function Hf(i,e,t,n=!1){let s=e.clone().addScaledVector(i,t);if(n||Br.matches)an=null,ze.position.copy(s),ht.target.copy(e),ht.update();else{let r=Math.hypot(s.x-ze.position.x,s.z-ze.position.z),a=Tt.clamp((r-120)*.1-Math.min(s.y,ze.position.y)*.3,0,62);an={from:ze.position.clone(),to:s,oldTarget:ht.target.clone(),newTarget:e.clone(),clearance:a,start:performance.now(),duration:Tt.clamp(430+ze.position.distanceTo(s)*1.05,460,1160)}}Xt()}function Mo(){je("top").setAttribute("aria-pressed",String(hn==="north")),je("aerial").setAttribute("aria-pressed",String(hn==="south")),zf.setAttribute("aria-pressed",String(hn==="moon"))}function Gf(){hn==="moon"&&(hn=null,Mo())}function If(i=!1){Hs(),jn(null,!1),zs.matches&&ks(!1),hn="moon",Mo(),je("overview").setAttribute("aria-pressed","false"),Wm(i)}function Wm(i){let e=new F(20,13,-194),t=Tt.degToRad(22+Math.min(17,16*ze.aspect)),n=new F(Math.cos(t),.029,-Math.sin(t)).normalize(),s=e.clone().addScaledVector(n,-105);Hf(n,s,105,i)}function Os(i=null,e=!1){Hs(),hn=i,Mo(),je("overview").setAttribute("aria-pressed",String(!i));let t=i?new F(0,1,.0015).normalize():yo;i==="south"&&t.set(312e-6,1,-.001467).normalize();let n=i==="south"?new F(150,2,-12):bo,s=new F(0,1,0).cross(t).normalize(),r=new F().crossVectors(t,s),a=.93*Math.tan(Tt.degToRad(ze.fov/2)),o=.94*ze.aspect*Math.tan(Tt.degToRad(ze.fov/2)),c=0,l=i==="south"?[-124,384]:[-396,370];for(let h of l)for(let u of[-364,359]){let f=new F(h,8,u).sub(n);c=Math.max(c,f.dot(t)+Math.max(Math.abs(f.dot(r))/a,Math.abs(f.dot(s))/o))}Hf(t,n,Math.min(c,2960),e)}function zr(){for(let i of jl)i.mesh.material=i.original,i.tinted.dispose();jl.length=0}var _o=["courtyard","reverse","street","approach","panorama","south","exit","lane","night"].map(i=>[je(i+"-view"),i+"View"]);for(let i of["forecourt","west","north","canopy","turn","terrace"]){let e=document.createElement("button");e.id=i+"-view",e.className="viewpoint",e.type="button",e.hidden=!0,je("night-view").before(e),_o.push([e,i+"View"])}function jn(i,e){var n,s;e&&Gf(),zr(),lt=i;let t=new URL(v3);i&&t.searchParams.set("place",i.id),zm.href=t.href,je("details").hidden=!i;for(let[r,a]of _o){let o=i==null?void 0:i[a];r.hidden=!o,r.textContent=(n=o==null?void 0:o.label)!=null?n:a==="courtyardView"?"进入内院视角":"查看天演路外景"}for(let r of Bf.querySelectorAll(".feature"))r.setAttribute("aria-current",String(r.dataset.id===(lt==null?void 0:lt.id)));if(lt){je("feature-name").textContent=lt.name,je("feature-description").textContent=`${lt.evidence} · ${lt.description}`,zi.textContent=lt.name;for(let r of lt.meshes){if(!((s=r.material)!=null&&s.emissive))continue;let a=r.material,o=a.clone();o.emissive.set(3693127),o.emissiveIntensity=.44,r.material=o,jl.push({mesh:r,original:a,tinted:o})}if(e){Hs(),zs.matches&&ks(!1);let r=lt.bounds.getCenter(new F),a=lt.bounds.getSize(m3),o=Math.max(a.x,a.z,a.y*1.5),c=Math.max(31,o*Math.max(1.26,1.15/ze.aspect)),l=ze.position.clone().sub(ht.target).normalize();l.y>.92&&l.copy(yo),Hf(l,r,c)}}Xt()}function Gl(){if(!Lt)return;let i=Math.max(1,Gr.clientWidth),e=Math.max(1,Gr.clientHeight);Lt.setSize(i,e,!1),ze.aspect=i/e,Ue&&(ze.fov=Vm(Ue.viewpoint)),ze.updateProjectionMatrix(),hn==="moon"?Wm(!0):!lt&&!Ue&&ht.getDistance()>500&&ht.target.distanceToSquared(bo)<.01&&ze.position.clone().sub(bo).normalize().dot(yo)>.99999&&Os(null,!0),Xt()}async function T3(i){let e=await fetch(i);if(!e.ok)throw new Error(`${e.status} ${i}`);return e}var Hr=je("model-preload"),Bs=!!globalThis.qishanCampus||(Hr==null?void 0:Hr.dataset.quality)==="full",ho=je("quality"),kf=je("detail-state"),Gs;function Fm(i){window.campusBoot.progress(),je("progress").value=i,je("loading-state").textContent=i>=1?"正在绘制校园…":(Bs?"正在加载全校高清模型 ":"正在加载校园总览 ")+Math.floor(i*100)+"%"}function A3(i,e){let t=ri.get(i.userData.campusId);if(t){let n=lt===t&&jl.length;n&&zr(),t.meshes=[],(e!=null?e:i).traverseVisible(s=>{s.isMesh&&(s.userData.campusFeature=t.id,t.meshes.push(s))}),n&&jn(t,!1)}Lt.shadowMap.needsUpdate=!0,Xt()}function R3(i,e,t,n){let s=n?"主体高清 ":"高清加载中 ",r=t?"部分细节待重试":i<e?s+i+"/"+e:e?"近景高清":"自动高清";kf.textContent!==r&&(kf.textContent=r),je("retry-detail").hidden=!t}function C3(){if(globalThis.qishanCampus)return;ho.hidden=!1,Bs&&(kf.textContent="全校高清");let i=je("quality-switch");i.textContent=Bs?"切换到自动高清":"加载全校高清 · 94.5 MiB",je("quality-info").textContent=Bs?"所有区域均使用原模型。":"拉近或选中地点，自动加载原始模型与贴图。";function e(){let t=new URL(location.href);if(t.searchParams.set("quality",Bs?"auto":"full"),t.searchParams.delete("place"),t.searchParams.delete("view"),hn==="moon")t.searchParams.set("view","moon");else if(lt){t.searchParams.set("place",lt.id);let n=_o.find(([,s])=>(Ue==null?void 0:Ue.viewpoint)&&lt[s]===Ue.viewpoint);n?t.searchParams.set("angle",n[1]):t.searchParams.delete("angle")}as?t.searchParams.set("night","1"):t.searchParams.delete("night"),i.href=t.href}e(),ho.addEventListener("toggle",e),je("retry-detail").addEventListener("click",()=>{ho.open=!1,Gs==null||Gs.retry()}),i.addEventListener("click",e),document.addEventListener("pointerdown",t=>{ho.contains(t.target)||(ho.open=!1)})}function Um(i){an=null,Gf();let e=ze.position.clone().sub(ht.target),t=Tt.clamp(e.length()*i,ht.minDistance,ht.maxDistance);ze.position.copy(ht.target).addScaledVector(e.normalize(),t),Xt()}function uo(i){as!==i&&(as=i,zr(),Ff(i),Vr.classList.toggle("night",i),document.body.classList.toggle("night",i),zf.hidden=!i,km.setAttribute("aria-pressed",String(i)),Xt())}var fo="三维程序无法启动。";async function P3(){var _,S,b;window.campusBoot.begin(),vo(),fo="当前浏览器无法启动 WebGL 2 三维显示。",Lt=new wl({antialias:!0,powerPreference:"high-performance",logarithmicDepthBuffer:!0}),fo="三维场景初始化失败。",Lt.setPixelRatio(Math.min(2,Math.max(window.devicePixelRatio||1,!Yl.matches&&innerWidth*innerHeight<19e5?1.25:1))),Lt.outputColorSpace=et,Lt.toneMapping=Cs,Lt.toneMappingExposure=1.08,Lt.domElement.setAttribute("aria-label","福建农林大学福州大学城校区三维沙盘"),Gr.append(Lt.domElement),bi=new fa;let i=new Oa(15003903,12235674,1.75),e=new Es(16774372,3.08);e.position.set(455,620,360),bi.add(i,e);let t=Em(bi,e,Lt);Bm=t.update,ze=new Yt(49,1,.14,9800),ht=new Fl(ze,Lt.domElement),ht.minDistance=4.8,ht.maxDistance=3e3,ht.maxPolarAngle=Math.PI/2-.027,ht.enableDamping=!0,ht.dampingFactor=.13,ht.zoomToCursor=!0,ht.addEventListener("change",()=>{an||hn&&hn!=="moon"&&ht.getPolarAngle()>=.01&&(hn=null,Mo()),Xt()}),ht.addEventListener("start",()=>{an=null,Gf()}),window.ResizeObserver?new ResizeObserver(Gl).observe(Gr):window.addEventListener("resize",Gl),Gl(),Os(null,!0);let n=globalThis.qishanCampus;n||(fo="校园模型或目录加载失败。",Fm(0));let[s,r]=await Promise.all([(_=n==null?void 0:n.catalog)!=null?_:T3("./assets/catalog.json?v=e35b768cacb5").then(v=>v.json()),Pf(Hr==null?void 0:Hr.href,Fm,null,n==null?void 0:n.asset)]);fo="校园模型已下载，三维画面未能显示。";let a=Bs?null:r.scene.children[0];for(let v of(S=a==null?void 0:a.children)!=null?S:[])(b=v.userData.source)!=null&&b.includes("图书馆至子衿餐厅")&&(v.name=v.userData.source);bi.add(r.scene),bi.updateMatrixWorld(!0);let o=new Map(s.features.map(v=>[v.id,v])),c=new Set(["grass","grass_bank"]),l=new Set,h=[];r.scene.traverse(v=>{let M=o.get(v.userData.campusId);if((M==null?void 0:M.id)==="S01"&&Cl(v),(M==null?void 0:M.id)==="P06"&&Ll(v),(M==null?void 0:M.id)==="B03"&&Rl(v),M&&b3(M,v),((M==null?void 0:M.id)==="P04"||(M==null?void 0:M.id)==="P06"||(M==null?void 0:M.id)==="P09")&&v.traverse(p=>{var w;p.isMesh&&(p.castShadow=!0,p.receiveShadow=!0,((w=p.material)==null?void 0:w.name)==="zijin_photo_details"&&p.material.map&&(p.material.map.anisotropy=Math.min(8,Lt.capabilities.getMaxAnisotropy())))}),!(!v.isMesh||!v.material)){if(["mx1_ceramic","mx1_porcelain","mx1_inset_recess"].includes(v.material.name))for(let p of[v.material.map,v.material.emissiveMap])p&&(p.anisotropy=Math.min(8,Lt.capabilities.getMaxAnisotropy()));if(v.material.name.startsWith("qs_")){v.receiveShadow=!0;for(let p of[v.material.map,v.material.normalMap])p&&(p.anisotropy=Math.min(8,Lt.capabilities.getMaxAnisotropy()))}ss(v),l.add(v.material),v.material.name==="water"&&h.push(v),(c.has(v.material.name)||v.material.name==="sidewalk")&&(v.receiveShadow=!0),v.material.name.startsWith("leaf")&&(v.castShadow=!0,v.receiveShadow=!0)}});let{trees:u,heads:f,foliage:d}=P0(a!=null?a:r.scene,l,()=>K0(bi,l)),m=U0(Lt,u);_3(),Df(l,Lt),Wl=Cm(h,Br),Ff=Rm(bi,r.scene,l,{sun:e,hemi:i,daylight:t,renderer:Lt,finish:m,heads:f}),a&&(Gs=await gm(a,{renderer:Lt,lighting:Ff,foliage:d,swap:A3,notify:R3})),C3(),km.addEventListener("click",()=>{let v=!lt&&!Ue&&!hn&&!an&&ht.target.distanceToSquared(bo)<.01&&ht.getDistance()>500&&ze.position.clone().sub(bo).normalize().dot(yo)>.99999;uo(!as),as&&v?If():!as&&hn==="moon"&&Os()}),zf.addEventListener("click",()=>If()),Lt.shadowMap.needsUpdate=!0,Vl=Am(bi,Br),Lf(Br,Xt),je("overview").addEventListener("click",()=>{jn(null,!1),Os()}),je("top").addEventListener("click",()=>{jn(null,!1),Os("north")}),je("aerial").addEventListener("click",()=>{jn(null,!1),Os("south")}),je("zoom-in").addEventListener("click",()=>Um(.77)),je("zoom-out").addEventListener("click",()=>Um(1.3)),je("clear").addEventListener("click",()=>jn(null,!1));for(let[v,M]of _o)v.addEventListener("click",()=>{let p=lt==null?void 0:lt[M];p&&(Hs(),zr(),M==="nightView"?uo(!0):p.daylight&&uo(!1),zs.matches&&ks(!1),Xl(p))});je("query").addEventListener("input",Hl),je("category").addEventListener("change",Hl),Bf.addEventListener("click",v=>{var p;let M=(p=v.target.closest("button"))==null?void 0:p.dataset.id;M&&jn(ri.get(M),!0)}),kr.addEventListener("change",()=>{for(let v of ri.values())v.kind==="planned"&&(v.parent.visible=kr.checked);!kr.checked&&(lt==null?void 0:lt.kind)==="planned"&&jn(null,!1),Hl(),Xt()});let y=null,x=Lt.domElement;E3(x),x.addEventListener("pointerdown",v=>{!Ue&&v.button===0&&(y=[v.clientX,v.clientY,v.pointerId])}),x.addEventListener("pointercancel",()=>{y=null}),x.addEventListener("pointerup",v=>{let M=y;if(y=null,Ue||!M||M[2]!==v.pointerId||Math.hypot(M[0]-v.clientX,M[1]-v.clientY)>6)return;let p=x.getBoundingClientRect();Dm.set((v.clientX-p.left)/p.width*2-1,1-(v.clientY-p.top)/p.height*2),Pm.setFromCamera(Dm,ze);let w=[...ri.values()].filter(E=>E.parent.visible).flatMap(E=>E.meshes),T=Pm.intersectObjects(w,!1)[0];jn(T?ri.get(T.object.userData.campusFeature):null,!1)}),Hl(),ks(!zs.matches),Gl(),Os(null,!0);let g=new URLSearchParams(location.search).get("view");if(g==="moon")uo(!0),If(!0);else if(g==="heming"||g==="luming-south"){let v=ri.get(g==="heming"?"R02":"R11"),M=g==="heming"?v==null?void 0:v.panoramaView:v==null?void 0:v.approachView;M&&(jn(v,!1),zr(),Xl(M,!1))}if(!g){let v=ri.get(new URLSearchParams(location.search).get("place"));if((v==null?void 0:v.kind)==="planned"&&(kr.checked=!0,kr.dispatchEvent(new Event("change"))),v){let M=new URLSearchParams(location.search).get("angle"),p=_o.some(([,w])=>w===M)&&v[M];jn(v,!p),p&&(zr(),Xl(p,!1))}}new URLSearchParams(location.search).get("night")==="1"&&uo(!0),Lt.render(bi,ze),Lf(zs,v=>ks(!v.matches)),je("buildings").addEventListener("click",()=>ks(po.hidden));for(let v of document.querySelectorAll(".views button"))v.disabled=!1;d3.hidden=!0,Vr.classList.add("ready"),window.campusBoot.done(),Xt()}P3().catch(i=>{if(console.error(i),po.hidden=!0,je("buildings").setAttribute("aria-expanded","false"),window.campusBoot.fail(fo),Bs&&!globalThis.qishanCampus){let e=new URL(location.href);e.searchParams.set("quality","auto"),je("retry").textContent="改用自动高清",je("retry").href=e.href}});})();
