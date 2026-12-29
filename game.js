(()=>{var nf=Object.defineProperty,o0=(e,t)=>{for(var r in t)nf(e,r,{get:t[r],enumerable:!0})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var sf=0,l0=1,of=2,Fn=1,lf=2,zn=3,pa=0,Sr=1,pt=2,Li=0,Bn=1,Ni=2,h0=3,c0=4,hf=5,Ha=100,cf=101,uf=102,df=103,pf=104,ff=200,mf=201,gf=202,vf=203,u0=204,d0=205,_f=206,yf=207,xf=208,Mf=209,Sf=210,bf=211,wf=212,Ef=213,Tf=214,dl=0,pl=1,fl=2,kn=3,ml=4,gl=5,vl=6,_l=7,yl=0,Af=1,Rf=2,hi=0,p0=1,f0=2,m0=3,xl=4,g0=5,v0=6,_0=7,y0=300,fa=301,Ga=302,Ml=303,Sl=304,Ns=306,Us=1e3,ci=1001,bl=1002,hr=1003,Pf=1004,Ds=1005,fr=1006,wl=1007,ma=1008,Ur=1009,x0=1010,M0=1011,Vn=1012,El=1013,ui=1014,Wr=1015,di=1016,Tl=1017,Al=1018,Hn=1020,S0=35902,b0=35899,w0=1021,E0=1022,ti=1023,Ui=1026,ga=1027,Is=1028,Rl=1029,va=1030,Pl=1031,Cl=1033,Os=33776,Fs=33777,zs=33778,Bs=33779,Ll=35840,Nl=35841,Ul=35842,Dl=35843,Il=36196,Ol=37492,Fl=37496,zl=37488,Bl=37489,ks=37490,kl=37491,Vl=37808,Hl=37809,Gl=37810,Wl=37811,Xl=37812,jl=37813,ql=37814,Yl=37815,Jl=37816,Kl=37817,$l=37818,Zl=37819,Ql=37820,eh=37821,th=36492,rh=36494,ih=36495,ah=36283,nh=36284,Vs=36285,sh=36286,Hs=2300,oh=2301,lh=2302,T0=2303,A0=2400,R0=2401,P0=2402,Cf=3200,Gs=0,Lf=1,Di="",mr="srgb",Ws="srgb-linear",Xs="linear",Ut="srgb",hh=7680,Nf=519,Uf=512,Df=513,If=514,ch=515,Of=516,Ff=517,uh=518,zf=519,C0=35044,L0="300 es",pi=2e3,Gn=2001;function Bf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function kf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function js(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Vf(){let e=js("canvas");return e.style.display="block",e}var N0={},Wa=null;function qs(...e){let t="THREE."+e.shift();Wa?Wa("log",t,...e):console.log(t,...e)}function U0(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function at(...e){e=U0(e);let t="THREE."+e.shift();if(Wa)Wa("warn",t,...e);else{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function lt(...e){e=U0(e);let t="THREE."+e.shift();if(Wa)Wa("error",t,...e);else{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function Xa(...e){let t=e.join(" ");t in N0||(N0[t]=!0,at(...e))}function Hf(e,t,r){return new Promise(function(i,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,r);break;default:i()}}setTimeout(n,r)})}var Gf={[dl]:pl,[fl]:vl,[ml]:_l,[kn]:gl,[pl]:dl,[vl]:fl,[_l]:ml,[gl]:kn},_a=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let a=0,n=i.length;a<n;a++)i[a].call(this,e);e.target=null}}},gr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=Math.PI/180,Ys=180/Math.PI;function Ii(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gr[e&255]+gr[e>>8&255]+gr[e>>16&255]+gr[e>>24&255]+"-"+gr[t&255]+gr[t>>8&255]+"-"+gr[t>>16&15|64]+gr[t>>24&255]+"-"+gr[r&63|128]+gr[r>>8&255]+"-"+gr[r>>16&255]+gr[r>>24&255]+gr[i&255]+gr[i>>8&255]+gr[i>>16&255]+gr[i>>24&255]).toLowerCase()}function xt(e,t,r){return Math.max(t,Math.min(r,e))}function Wf(e,t){return(e%t+t)%t}function ph(e,t,r){return(1-r)*e+r*t}function fi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Dt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ye=class Up{static{Up.prototype.isVector2=!0}constructor(t=0,r=0){this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,i=this.y,a=t.elements;return this.x=a[0]*r+a[3]*i+a[6],this.y=a[1]*r+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=xt(this.x,t.x,r.x),this.y=xt(this.y,t.y,r.y),this}clampScalar(t,r){return this.x=xt(this.x,t,r),this.y=xt(this.y,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y;return r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let i=Math.cos(r),a=Math.sin(r),n=this.x-t.x,s=this.y-t.y;return this.x=n*i-s*a+t.x,this.y=n*a+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vr=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,a,n,s){let o=r[i+0],l=r[i+1],h=r[i+2],c=r[i+3],d=a[n+0],u=a[n+1],m=a[n+2],_=a[n+3];if(c!==_||o!==d||l!==u||h!==m){let y=o*d+l*u+h*m+c*_;y<0&&(d=-d,u=-u,m=-m,_=-_,y=-y);let g=1-s;if(y<.9995){let f=Math.acos(y),x=Math.sin(f);g=Math.sin(g*f)/x,s=Math.sin(s*f)/x,o=o*g+d*s,l=l*g+u*s,h=h*g+m*s,c=c*g+_*s}else{o=o*g+d*s,l=l*g+u*s,h=h*g+m*s,c=c*g+_*s;let f=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=f,l*=f,h*=f,c*=f}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,r,i,a,n){let s=r[i],o=r[i+1],l=r[i+2],h=r[i+3],c=a[n],d=a[n+1],u=a[n+2],m=a[n+3];return e[t]=s*m+h*c+o*u-l*d,e[t+1]=o*m+h*d+l*c-s*u,e[t+2]=l*m+h*u+s*d-o*c,e[t+3]=h*m-s*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(r/2),h=s(i/2),c=s(a/2),d=o(r/2),u=o(i/2),m=o(a/2);switch(n){case"XYZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"YXZ":this._x=d*h*c+l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"ZXY":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c-d*u*m;break;case"ZYX":this._x=d*h*c-l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c+d*u*m;break;case"YZX":this._x=d*h*c+l*u*m,this._y=l*u*c+d*h*m,this._z=l*h*m-d*u*c,this._w=l*h*c-d*u*m;break;case"XZY":this._x=d*h*c-l*u*m,this._y=l*u*c-d*h*m,this._z=l*h*m+d*u*c,this._w=l*h*c+d*u*m;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=r+s+c;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-o)*u,this._y=(a-l)*u,this._z=(n-i)*u}else if(r>s&&r>c){let u=2*Math.sqrt(1+r-s-c);this._w=(h-o)/u,this._x=.25*u,this._y=(i+n)/u,this._z=(a+l)/u}else if(s>c){let u=2*Math.sqrt(1+s-r-c);this._w=(a-l)/u,this._x=(i+n)/u,this._y=.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-r-s);this._w=(n-i)/u,this._x=(a+l)/u,this._y=(o+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=r*h+n*s+i*l-a*o,this._y=i*h+n*o+a*s-r*l,this._z=a*h+n*l+r*o-i*s,this._w=n*h-r*s-i*o-a*l,this._onChangeCallback(),this}slerp(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(r=-r,i=-i,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+r*t,this._y=this._y*o+i*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class Dp{static{Dp.prototype.isVector3=!0}constructor(t=0,r=0,i=0){this.x=t,this.y=r,this.z=i}set(t,r,i){return i===void 0&&(i=this.z),this.x=t,this.y=r,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(D0.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(D0.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[3]*i+n[6]*a,this.y=n[1]*r+n[4]*i+n[7]*a,this.z=n[2]*r+n[5]*i+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=t.elements,s=1/(n[3]*r+n[7]*i+n[11]*a+n[15]);return this.x=(n[0]*r+n[4]*i+n[8]*a+n[12])*s,this.y=(n[1]*r+n[5]*i+n[9]*a+n[13])*s,this.z=(n[2]*r+n[6]*i+n[10]*a+n[14])*s,this}applyQuaternion(t){let r=this.x,i=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*i),c=2*(o*r-n*a),d=2*(n*i-s*r);return this.x=r+l*h+s*d-o*c,this.y=i+l*c+o*h-n*d,this.z=a+l*d+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[4]*i+n[8]*a,this.y=n[1]*r+n[5]*i+n[9]*a,this.z=n[2]*r+n[6]*i+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=xt(this.x,t.x,r.x),this.y=xt(this.y,t.y,r.y),this.z=xt(this.z,t.z,r.z),this}clampScalar(t,r){return this.x=xt(this.x,t,r),this.y=xt(this.y,t,r),this.z=xt(this.z,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let i=t.x,a=t.y,n=t.z,s=r.x,o=r.y,l=r.z;return this.x=a*l-n*o,this.y=n*s-i*l,this.z=i*o-a*s,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let i=t.dot(this)/r;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fh.copy(this).projectOnVector(t),this.sub(fh)}reflect(t){return this.sub(fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return r*r+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,i){let a=Math.sin(r)*t;return this.x=a*Math.sin(i),this.y=Math.cos(r)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,i){return this.x=t*Math.sin(r),this.y=i,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=i,this.z=a,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,i=Math.sqrt(1-r*r);return this.x=i*Math.cos(t),this.y=r,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new V,D0=new vr,gt=class Ip{static{Ip.prototype.isMatrix3=!0}constructor(t,r,i,a,n,s,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,h)}set(t,r,i,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=r,c[4]=n,c[5]=l,c[6]=i,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],this}extractBasis(t,r,i){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],m=i[5],_=i[8],y=a[0],g=a[3],f=a[6],x=a[1],w=a[4],S=a[7],P=a[2],R=a[5],M=a[8];return n[0]=s*y+o*x+l*P,n[3]=s*g+o*w+l*R,n[6]=s*f+o*S+l*M,n[1]=h*y+c*x+d*P,n[4]=h*g+c*w+d*R,n[7]=h*f+c*S+d*M,n[2]=u*y+m*x+_*P,n[5]=u*g+m*w+_*R,n[8]=u*f+m*S+_*M,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return r*s*c-r*o*h-i*n*c+i*o*l+a*n*h-a*s*l}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*s-o*h,u=o*l-c*n,m=h*n-s*l,_=r*d+i*u+a*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(a*h-c*i)*y,t[2]=(o*i-a*s)*y,t[3]=u*y,t[4]=(c*r-a*l)*y,t[5]=(a*n-o*r)*y,t[6]=m*y,t[7]=(i*l-h*r)*y,t[8]=(s*r-i*n)*y,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,i,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(i*l,i*h,-i*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+r,0,0,1),this}scale(t,r){return Xa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mh.makeScale(t,r)),this}rotate(t){return Xa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mh.makeRotation(-t)),this}translate(t,r){return Xa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mh.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,i,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<9;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<9;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mh=new gt,I0=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),O0=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let e={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Ut&&(a.r=Oi(a.r),a.g=Oi(a.g),a.b=Oi(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ut&&(a.r=ja(a.r),a.g=ja(a.g),a.b=ja(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Di?Xs:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return Xa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return Xa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,n)}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Ws]:{primaries:t,whitePoint:i,transfer:Xs,toXYZ:I0,fromXYZ:O0,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:mr},outputColorSpaceConfig:{drawingBufferColorSpace:mr}},[mr]:{primaries:t,whitePoint:i,transfer:Ut,toXYZ:I0,fromXYZ:O0,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:mr}}}),e}var Tt=Xf();function Oi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ja(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var qa,jf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{qa===void 0&&(qa=js("canvas")),qa.width=e.width,qa.height=e.height;let i=qa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=qa}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let n=0;n<a.length;n++)a[n]=Oi(a[n]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Oi(t[r]/255)*255):t[r]=Oi(t[r]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qf=0,gh=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let n=0,s=i.length;n<s;n++)i[n].isDataTexture?a.push(vh(i[n].image)):a.push(vh(i[n]))}else a=vh(i);r.url=a}return t||(e.images[this.uuid]=r),r}};function vh(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?jf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var Yf=0,_h=new V,Pr=class cl extends _a{constructor(t=cl.DEFAULT_IMAGE,r=cl.DEFAULT_MAPPING,i=ci,a=ci,n=fr,s=ma,o=ti,l=Ur,h=cl.DEFAULT_ANISOTROPY,c=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Ii(),this.name="",this.source=new gh(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let i=t[r];if(i===void 0){at(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let a=this[r];if(a===void 0){at(`Texture.setValues(): property '${r}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[r]=i}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==y0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pr.DEFAULT_IMAGE=null,Pr.DEFAULT_MAPPING=y0,Pr.DEFAULT_ANISOTROPY=1;var Jt=class Op{static{Op.prototype.isVector4=!0}constructor(t=0,r=0,i=0,a=1){this.x=t,this.y=r,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,i,a){return this.x=t,this.y=r,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*r+s[4]*i+s[8]*a+s[12]*n,this.y=s[1]*r+s[5]*i+s[9]*a+s[13]*n,this.z=s[2]*r+s[6]*i+s[10]*a+s[14]*n,this.w=s[3]*r+s[7]*i+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,i,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],d=s[5],u=s[9],m=s[2],_=s[6],y=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-m)<.01&&Math.abs(u-_)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+m)<.1&&Math.abs(u+_)<.1&&Math.abs(o+d+y-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let f=(o+1)/2,x=(d+1)/2,w=(y+1)/2,S=(l+c)/4,P=(h+m)/4,R=(u+_)/4;return f>x&&f>w?f<.01?(i=0,a=.707106781,n=.707106781):(i=Math.sqrt(f),a=S/i,n=P/i):x>w?x<.01?(i=.707106781,a=0,n=.707106781):(a=Math.sqrt(x),i=S/a,n=R/a):w<.01?(i=.707106781,a=.707106781,n=0):(n=Math.sqrt(w),i=P/n,a=R/n),this.set(i,a,n,r),this}let g=Math.sqrt((_-u)*(_-u)+(h-m)*(h-m)+(c-l)*(c-l));return Math.abs(g)<.001&&(g=1),this.x=(_-u)/g,this.y=(h-m)/g,this.z=(c-l)/g,this.w=Math.acos((o+d+y-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=xt(this.x,t.x,r.x),this.y=xt(this.y,t.y,r.y),this.z=xt(this.z,t.z,r.z),this.w=xt(this.w,t.w,r.w),this}clampScalar(t,r){return this.x=xt(this.x,t,r),this.y=xt(this.y,t,r),this.z=xt(this.z,t,r),this.w=xt(this.w,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this.w=t.w+(r.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jf=class extends _a{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:r.depth},a=new Pr(i),n=r.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=r,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new gh(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Jf{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},F0=class extends Pr{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=hr,this.minFilter=hr,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Kf=class extends Pr{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=hr,this.minFilter=hr,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wt=class s0{static{s0.prototype.isMatrix4=!0}constructor(t,r,i,a,n,s,o,l,h,c,d,u,m,_,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,h,c,d,u,m,_,y,g)}set(t,r,i,a,n,s,o,l,h,c,d,u,m,_,y,g){let f=this.elements;return f[0]=t,f[4]=r,f[8]=i,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=d,f[14]=u,f[3]=m,f[7]=_,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s0().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,i=t.elements,a=1/Ya.setFromMatrixColumn(t,0).length(),n=1/Ya.setFromMatrixColumn(t,1).length(),s=1/Ya.setFromMatrixColumn(t,2).length();return r[0]=i[0]*a,r[1]=i[1]*a,r[2]=i[2]*a,r[3]=0,r[4]=i[4]*n,r[5]=i[5]*n,r[6]=i[6]*n,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,a=t.y,n=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*c,m=s*d,_=o*c,y=o*d;r[0]=l*c,r[4]=-l*d,r[8]=h,r[1]=m+_*h,r[5]=u-y*h,r[9]=-o*l,r[2]=y-u*h,r[6]=_+m*h,r[10]=s*l}else if(t.order==="YXZ"){let u=l*c,m=l*d,_=h*c,y=h*d;r[0]=u+y*o,r[4]=_*o-m,r[8]=s*h,r[1]=s*d,r[5]=s*c,r[9]=-o,r[2]=m*o-_,r[6]=y+u*o,r[10]=s*l}else if(t.order==="ZXY"){let u=l*c,m=l*d,_=h*c,y=h*d;r[0]=u-y*o,r[4]=-s*d,r[8]=_+m*o,r[1]=m+_*o,r[5]=s*c,r[9]=y-u*o,r[2]=-s*h,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let u=s*c,m=s*d,_=o*c,y=o*d;r[0]=l*c,r[4]=_*h-m,r[8]=u*h+y,r[1]=l*d,r[5]=y*h+u,r[9]=m*h-_,r[2]=-h,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let u=s*l,m=s*h,_=o*l,y=o*h;r[0]=l*c,r[4]=y-u*d,r[8]=_*d+m,r[1]=d,r[5]=s*c,r[9]=-o*c,r[2]=-h*c,r[6]=m*d+_,r[10]=u-y*d}else if(t.order==="XZY"){let u=s*l,m=s*h,_=o*l,y=o*h;r[0]=l*c,r[4]=-d,r[8]=h*c,r[1]=u*d+y,r[5]=s*c,r[9]=m*d-_,r[2]=_*d-m,r[6]=o*c,r[10]=y*d+u}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose($f,t,Zf)}lookAt(t,r,i){let a=this.elements;return Dr.subVectors(t,r),Dr.lengthSq()===0&&(Dr.z=1),Dr.normalize(),Qi.crossVectors(i,Dr),Qi.lengthSq()===0&&(Math.abs(i.z)===1?Dr.x+=1e-4:Dr.z+=1e-4,Dr.normalize(),Qi.crossVectors(i,Dr)),Qi.normalize(),Js.crossVectors(Dr,Qi),a[0]=Qi.x,a[4]=Js.x,a[8]=Dr.x,a[1]=Qi.y,a[5]=Js.y,a[9]=Dr.y,a[2]=Qi.z,a[6]=Js.z,a[10]=Dr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],m=i[13],_=i[2],y=i[6],g=i[10],f=i[14],x=i[3],w=i[7],S=i[11],P=i[15],R=a[0],M=a[4],p=a[8],v=a[12],A=a[1],T=a[5],C=a[9],O=a[13],N=a[2],B=a[6],F=a[10],z=a[14],j=a[3],G=a[7],K=a[11],ie=a[15];return n[0]=s*R+o*A+l*N+h*j,n[4]=s*M+o*T+l*B+h*G,n[8]=s*p+o*C+l*F+h*K,n[12]=s*v+o*O+l*z+h*ie,n[1]=c*R+d*A+u*N+m*j,n[5]=c*M+d*T+u*B+m*G,n[9]=c*p+d*C+u*F+m*K,n[13]=c*v+d*O+u*z+m*ie,n[2]=_*R+y*A+g*N+f*j,n[6]=_*M+y*T+g*B+f*G,n[10]=_*p+y*C+g*F+f*K,n[14]=_*v+y*O+g*z+f*ie,n[3]=x*R+w*A+S*N+P*j,n[7]=x*M+w*T+S*B+P*G,n[11]=x*p+w*C+S*F+P*K,n[15]=x*v+w*O+S*z+P*ie,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],m=t[14],_=t[3],y=t[7],g=t[11],f=t[15],x=l*m-h*u,w=o*m-h*d,S=o*u-l*d,P=s*m-h*c,R=s*u-l*c,M=s*d-o*c;return r*(y*x-g*w+f*S)-i*(_*x-g*P+f*R)+a*(_*w-y*P+f*M)-n*(_*S-y*R+g*M)}determinantAffine(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return r*(s*c-o*h)-i*(n*c-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=r,a[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],m=t[11],_=t[12],y=t[13],g=t[14],f=t[15],x=r*o-i*s,w=r*l-a*s,S=r*h-n*s,P=i*l-a*o,R=i*h-n*o,M=a*h-n*l,p=c*y-d*_,v=c*g-u*_,A=c*f-m*_,T=d*g-u*y,C=d*f-m*y,O=u*f-m*g,N=x*O-w*C+S*T+P*A-R*v+M*p;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return t[0]=(o*O-l*C+h*T)*B,t[1]=(a*C-i*O-n*T)*B,t[2]=(y*M-g*R+f*P)*B,t[3]=(u*R-d*M-m*P)*B,t[4]=(l*A-s*O-h*v)*B,t[5]=(r*O-a*A+n*v)*B,t[6]=(g*S-_*M-f*w)*B,t[7]=(c*M-u*S+m*w)*B,t[8]=(s*C-o*A+h*p)*B,t[9]=(i*A-r*C-n*p)*B,t[10]=(_*R-y*S+f*x)*B,t[11]=(d*S-c*R-m*x)*B,t[12]=(o*v-s*T-l*p)*B,t[13]=(r*T-i*v+a*p)*B,t[14]=(y*w-_*P-g*x)*B,t[15]=(c*P-d*w+u*x)*B,this}scale(t){let r=this.elements,i=t.x,a=t.y,n=t.z;return r[0]*=i,r[4]*=a,r[8]*=n,r[1]*=i,r[5]*=a,r[9]*=n,r[2]*=i,r[6]*=a,r[10]*=n,r[3]*=i,r[7]*=a,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,a))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),a=Math.sin(r),n=1-i,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+i,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+i,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,a,n,s){return this.set(1,i,n,0,t,1,s,0,r,a,1,0,0,0,0,1),this}compose(t,r,i){let a=this.elements,n=r._x,s=r._y,o=r._z,l=r._w,h=n+n,c=s+s,d=o+o,u=n*h,m=n*c,_=n*d,y=s*c,g=s*d,f=o*d,x=l*h,w=l*c,S=l*d,P=i.x,R=i.y,M=i.z;return a[0]=(1-(y+f))*P,a[1]=(m+S)*P,a[2]=(_-w)*P,a[3]=0,a[4]=(m-S)*R,a[5]=(1-(u+f))*R,a[6]=(g+x)*R,a[7]=0,a[8]=(_+w)*M,a[9]=(g-x)*M,a[10]=(1-(u+y))*M,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,r,i){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),r.identity(),this;let s=Ya.set(a[0],a[1],a[2]).length(),o=Ya.set(a[4],a[5],a[6]).length(),l=Ya.set(a[8],a[9],a[10]).length();n<0&&(s=-s),ii.copy(this);let h=1/s,c=1/o,d=1/l;return ii.elements[0]*=h,ii.elements[1]*=h,ii.elements[2]*=h,ii.elements[4]*=c,ii.elements[5]*=c,ii.elements[6]*=c,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,r.setFromRotationMatrix(ii),i.x=s,i.y=o,i.z=l,this}makePerspective(t,r,i,a,n,s,o=pi,l=!1){let h=this.elements,c=2*n/(r-t),d=2*n/(i-a),u=(r+t)/(r-t),m=(i+a)/(i-a),_,y;if(l)_=n/(s-n),y=s*n/(s-n);else if(o===pi)_=-(s+n)/(s-n),y=-2*s*n/(s-n);else if(o===Gn)_=-s/(s-n),y=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,r,i,a,n,s,o=pi,l=!1){let h=this.elements,c=2/(r-t),d=2/(i-a),u=-(r+t)/(r-t),m=-(i+a)/(i-a),_,y;if(l)_=1/(s-n),y=s/(s-n);else if(o===pi)_=-2/(s-n),y=-(s+n)/(s-n);else if(o===Gn)_=-1/(s-n),y=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=_,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<16;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Ya=new V,ii=new wt,$f=new V(0,0,0),Zf=new V(1,1,1),Qi=new V,Js=new V,Dr=new V,z0=new wt,B0=new vr,mi=class Fp{constructor(t=0,r=0,i=0,a=Fp.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,a=this._order){return this._x=t,this._y=r,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],u=a[6],m=a[10];switch(r){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-xt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,m),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return z0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(z0,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return B0.setFromEuler(this),this.setFromQuaternion(B0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var k0=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qf=0,V0=new V,Ja=new vr,Fi=new wt,Ks=new V,Wn=new V,em=new V,tm=new vr,H0=new V(1,0,0),G0=new V(0,1,0),W0=new V(0,0,1),X0={type:"added"},rm={type:"removed"},Ka={type:"childadded",child:null},yh={type:"childremoved",child:null},cr=class ul extends _a{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ul.DEFAULT_UP.clone();let t=new V,r=new mi,i=new vr,a=new V(1,1,1);function n(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new wt},normalMatrix:{value:new gt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=ul.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ul.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new k0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Ja.setFromAxisAngle(t,r),this.quaternion.multiply(Ja),this}rotateOnWorldAxis(t,r){return Ja.setFromAxisAngle(t,r),this.quaternion.premultiply(Ja),this}rotateX(t){return this.rotateOnAxis(H0,t)}rotateY(t){return this.rotateOnAxis(G0,t)}rotateZ(t){return this.rotateOnAxis(W0,t)}translateOnAxis(t,r){return V0.copy(t).applyQuaternion(this.quaternion),this.position.add(V0.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(H0,t)}translateY(t){return this.translateOnAxis(G0,t)}translateZ(t){return this.translateOnAxis(W0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?Ks.copy(t):Ks.set(t,r,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Wn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Wn,Ks,this.up):Fi.lookAt(Ks,Wn,this.up),this.quaternion.setFromRotationMatrix(Fi),a&&(Fi.extractRotation(a.matrixWorld),Ja.setFromRotationMatrix(Fi),this.quaternion.premultiply(Ja.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(X0),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(rm),yh.child=t,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(X0),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,t,em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,i=t.y,a=t.z,n=this.matrix.elements;n[12]+=r-n[0]*r-n[4]*i-n[8]*a,n[13]+=i-n[1]*r-n[5]*i-n[9]*a,n[14]+=a-n[2]*r-n[6]*i-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r,i=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),r===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,i)}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),d=s(t.shapes),u=s(t.skeletons),m=s(t.animations),_=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=a,i;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};cr.DEFAULT_UP=new V(0,1,0),cr.DEFAULT_MATRIX_AUTO_UPDATE=!0,cr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var At=class extends cr{constructor(){super(),this.isGroup=!0,this.type="Group"}},im={type:"move"},xh=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let _ of e.hand.values()){let y=t.getJointPose(_,r),g=this._getHandJoint(l,_);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(im)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new At;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ea={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Mh(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var et=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,i=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Tt.colorSpaceToWorking(this,i),this}setHSL(e,t,r,i=Tt.workingColorSpace){if(e=Wf(e,1),t=xt(t,0,1),r=xt(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,n=2*r-a;this.r=Mh(n,a,e+1/3),this.g=Mh(n,a,e),this.b=Mh(n,a,e-1/3)}return Tt.colorSpaceToWorking(this,i),this}setStyle(e,t=mr){function r(a){a!==void 0&&parseFloat(a)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=i[1],s=i[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mr){let r=j0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=ja(e.r),this.g=ja(e.g),this.b=ja(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mr){return Tt.workingToColorSpace(_r.copy(this),e),Math.round(xt(_r.r*255,0,255))*65536+Math.round(xt(_r.g*255,0,255))*256+Math.round(xt(_r.b*255,0,255))}getHexString(e=mr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(_r.copy(this),t);let r=_r.r,i=_r.g,a=_r.b,n=Math.max(r,i,a),s=Math.min(r,i,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case r:o=(i-a)/c+(i<a?6:0);break;case i:o=(a-r)/c+2;break;case a:o=(r-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(_r.copy(this),t),e.r=_r.r,e.g=_r.g,e.b=_r.b,e}getStyle(e=mr){Tt.workingToColorSpace(_r.copy(this),e);let t=_r.r,r=_r.g,i=_r.b;return e!==mr?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(ea),this.setHSL(ea.h+e,ea.s+t,ea.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(ea),e.getHSL($s);let r=ph(ea.h,$s.h,t),i=ph(ea.s,$s.s,t),a=ph(ea.l,$s.l,t);return this.setHSL(r,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*i,this.g=a[1]*t+a[4]*r+a[7]*i,this.b=a[2]*t+a[5]*r+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_r=new et;et.NAMES=j0;var am=class zp{constructor(t,r=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(t),this.density=r}clone(){return new zp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},q0=class extends cr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new V,zi=new V,Sh=new V,Bi=new V,$a=new V,Za=new V,Y0=new V,bh=new V,wh=new V,Eh=new V,Th=new Jt,Ah=new Jt,Rh=new Jt,Qa=class In{constructor(t=new V,r=new V,i=new V){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,a){a.subVectors(i,r),ai.subVectors(t,r),a.cross(ai);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,r,i,a,n){ai.subVectors(a,r),zi.subVectors(i,r),Sh.subVectors(t,r);let s=ai.dot(ai),o=ai.dot(zi),l=ai.dot(Sh),h=zi.dot(zi),c=zi.dot(Sh),d=s*h-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,m=(h*l-o*c)*u,_=(s*c-o*l)*u;return n.set(1-m-_,_,m)}static containsPoint(t,r,i,a){return this.getBarycoord(t,r,i,a,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,r,i,a,n,s,o,l){return this.getBarycoord(t,r,i,a,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Bi.x),l.addScaledVector(s,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(t,r,i,a,n,s){return Th.setScalar(0),Ah.setScalar(0),Rh.setScalar(0),Th.fromBufferAttribute(t,r),Ah.fromBufferAttribute(t,i),Rh.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Th,n.x),s.addScaledVector(Ah,n.y),s.addScaledVector(Rh,n.z),s}static isFrontFacing(t,r,i,a){return ai.subVectors(i,r),zi.subVectors(t,r),ai.cross(zi).dot(a)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,a){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,r,i,a){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ai.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return In.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return In.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,a,n){return In.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}containsPoint(t){return In.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return In.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,a=this.b,n=this.c,s,o;$a.subVectors(a,i),Za.subVectors(n,i),bh.subVectors(t,i);let l=$a.dot(bh),h=Za.dot(bh);if(l<=0&&h<=0)return r.copy(i);wh.subVectors(t,a);let c=$a.dot(wh),d=Za.dot(wh);if(c>=0&&d<=c)return r.copy(a);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return s=l/(l-c),r.copy(i).addScaledVector($a,s);Eh.subVectors(t,n);let m=$a.dot(Eh),_=Za.dot(Eh);if(_>=0&&m<=_)return r.copy(n);let y=m*h-l*_;if(y<=0&&h>=0&&_<=0)return o=h/(h-_),r.copy(i).addScaledVector(Za,o);let g=c*_-m*d;if(g<=0&&d-c>=0&&m-_>=0)return Y0.subVectors(n,a),o=(d-c)/(d-c+(m-_)),r.copy(a).addScaledVector(Y0,o);let f=1/(g+y+u);return s=y*f,o=u*f,r.copy(i).addScaledVector($a,s).addScaledVector(Za,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ya=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,ni):ni.fromBufferAttribute(a,n),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Zs.copy(r.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}let i=e.children;for(let a=0,n=i.length;a<n;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xn),Qs.subVectors(this.max,Xn),en.subVectors(e.a,Xn),tn.subVectors(e.b,Xn),rn.subVectors(e.c,Xn),ta.subVectors(tn,en),ra.subVectors(rn,tn),xa.subVectors(en,rn);let t=[0,-ta.z,ta.y,0,-ra.z,ra.y,0,-xa.z,xa.y,ta.z,0,-ta.x,ra.z,0,-ra.x,xa.z,0,-xa.x,-ta.y,ta.x,0,-ra.y,ra.x,0,-xa.y,xa.x,0];return!Ph(t,en,tn,rn,Qs)||(t=[1,0,0,0,1,0,0,0,1],!Ph(t,en,tn,rn,Qs))?!1:(eo.crossVectors(ta,ra),t=[eo.x,eo.y,eo.z],Ph(t,en,tn,rn,Qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new V,new V,new V,new V,new V,new V,new V,new V],ni=new V,Zs=new ya,en=new V,tn=new V,rn=new V,ta=new V,ra=new V,xa=new V,Xn=new V,Qs=new V,eo=new V,Ma=new V;function Ph(e,t,r,i,a){for(let n=0,s=e.length-3;n<=s;n+=3){Ma.fromArray(e,n);let o=a.x*Math.abs(Ma.x)+a.y*Math.abs(Ma.y)+a.z*Math.abs(Ma.z),l=t.dot(Ma),h=r.dot(Ma),c=i.dot(Ma);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Qt=new V,to=new ye,nm=0,si=class extends _a{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=C0,this.updateRanges=[],this.gpuType=Wr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=fi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Dt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,a){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),r=Dt(r,this.array),i=Dt(i,this.array),a=Dt(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}},J0=class extends si{constructor(e,t,r){super(new Uint16Array(e),t,r)}},K0=class extends si{constructor(e,t,r){super(new Uint32Array(e),t,r)}},He=class extends si{constructor(e,t,r){super(new Float32Array(e),t,r)}},sm=new ya,jn=new V,Ch=new V,Sa=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):sm.setFromPoints(e).getCenter(r);let i=0;for(let a=0,n=e.length;a<n;a++)i=Math.max(i,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jn.subVectors(e,this.center);let t=jn.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(jn,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jn.copy(e.center).add(Ch)),this.expandByPoint(jn.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},om=0,Xr=new wt,Lh=new cr,an=new V,Ir=new ya,qn=new ya,ur=new V,St=class Bp extends _a{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bf(t)?K0:J0)(t,1):this.index=t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new gt().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xr.makeRotationFromQuaternion(t),this.applyMatrix4(Xr),this}rotateX(t){return Xr.makeRotationX(t),this.applyMatrix4(Xr),this}rotateY(t){return Xr.makeRotationY(t),this.applyMatrix4(Xr),this}rotateZ(t){return Xr.makeRotationZ(t),this.applyMatrix4(Xr),this}translate(t,r,i){return Xr.makeTranslation(t,r,i),this.applyMatrix4(Xr),this}scale(t,r,i){return Xr.makeScale(t,r,i),this.applyMatrix4(Xr),this}lookAt(t){return Lh.lookAt(t),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(an).negate(),this.translate(an.x,an.y,an.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new He(i,3))}else{let i=Math.min(t.length,r.count);for(let a=0;a<i;a++){let n=t[a];r.setXYZ(a,n.x,n.y,n.z||0)}t.length>r.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ya);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,a=r.length;i<a;i++){let n=r[i];Ir.setFromBufferAttribute(n),this.morphTargetsRelative?(ur.addVectors(this.boundingBox.min,Ir.min),this.boundingBox.expandByPoint(ur),ur.addVectors(this.boundingBox.max,Ir.max),this.boundingBox.expandByPoint(ur)):(this.boundingBox.expandByPoint(Ir.min),this.boundingBox.expandByPoint(Ir.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sa);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Ir.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let o=r[n];qn.setFromBufferAttribute(o),this.morphTargetsRelative?(ur.addVectors(Ir.min,qn.min),Ir.expandByPoint(ur),ur.addVectors(Ir.max,qn.max),Ir.expandByPoint(ur)):(Ir.expandByPoint(qn.min),Ir.expandByPoint(qn.max))}Ir.getCenter(i);let a=0;for(let n=0,s=t.count;n<s;n++)ur.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(ur));if(r)for(let n=0,s=r.length;n<s;n++){let o=r[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ur.fromBufferAttribute(o,h),l&&(an.fromBufferAttribute(t,h),ur.add(an)),a=Math.max(a,i.distanceToSquared(ur))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,a=r.normal,n=r.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new si(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[];for(let p=0;p<i.count;p++)o[p]=new V,l[p]=new V;let h=new V,c=new V,d=new V,u=new ye,m=new ye,_=new ye,y=new V,g=new V;function f(p,v,A){h.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),d.fromBufferAttribute(i,A),u.fromBufferAttribute(n,p),m.fromBufferAttribute(n,v),_.fromBufferAttribute(n,A),c.sub(h),d.sub(h),m.sub(u),_.sub(u);let T=1/(m.x*_.y-_.x*m.y);isFinite(T)&&(y.copy(c).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(T),g.copy(d).multiplyScalar(m.x).addScaledVector(c,-_.x).multiplyScalar(T),o[p].add(y),o[v].add(y),o[A].add(y),l[p].add(g),l[v].add(g),l[A].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let p=0,v=x.length;p<v;++p){let A=x[p],T=A.start,C=A.count;for(let O=T,N=T+C;O<N;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new V,S=new V,P=new V,R=new V;function M(p){P.fromBufferAttribute(a,p),R.copy(P);let v=o[p];w.copy(v),w.sub(P.multiplyScalar(P.dot(v))).normalize(),S.crossVectors(R,v);let A=S.dot(l[p])<0?-1:1;s.setXYZW(p,w.x,w.y,w.z,A)}for(let p=0,v=x.length;p<v;++p){let A=x[p],T=A.start,C=A.count;for(let O=T,N=T+C;O<N;O+=3)M(t.getX(O+0)),M(t.getX(O+1)),M(t.getX(O+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==r.count)i=new si(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let a=new V,n=new V,s=new V,o=new V,l=new V,h=new V,c=new V,d=new V;if(t)for(let u=0,m=t.count;u<m;u+=3){let _=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);a.fromBufferAttribute(r,_),n.fromBufferAttribute(r,y),s.fromBufferAttribute(r,g),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,g),o.add(c),l.add(c),h.add(c),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,m=r.count;u<m;u+=3)a.fromBufferAttribute(r,u+0),n.fromBufferAttribute(r,u+1),s.fromBufferAttribute(r,u+2),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)ur.fromBufferAttribute(t,r),ur.normalize(),t.setXYZ(r,ur.x,ur.y,ur.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),m=0,_=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*c;for(let f=0;f<c;f++)u[_++]=h[m++]}return new si(u,c,d)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new Bp,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,i);r.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],m=t(u,i);l.push(m)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];r.addGroup(h.start,h.count,h.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let m=h[d];c.push(m.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(r))}let n=t.morphAttributes;for(let h in n){let c=[],d=n[h];for(let u=0,m=d.length;u<m;u++)c.push(d[u].clone(r));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lm=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=C0,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[r+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},br=new V,$0=class kp{constructor(t,r,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=r,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let r=0,i=this.data.count;r<i;r++)br.fromBufferAttribute(this,r),br.applyMatrix4(t),this.setXYZ(r,br.x,br.y,br.z);return this}applyNormalMatrix(t){for(let r=0,i=this.count;r<i;r++)br.fromBufferAttribute(this,r),br.applyNormalMatrix(t),this.setXYZ(r,br.x,br.y,br.z);return this}transformDirection(t){for(let r=0,i=this.count;r<i;r++)br.fromBufferAttribute(this,r),br.transformDirection(t),this.setXYZ(r,br.x,br.y,br.z);return this}getComponent(t,r){let i=this.array[t*this.data.stride+this.offset+r];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,r,i){return this.normalized&&(i=Dt(i,this.array)),this.data.array[t*this.data.stride+this.offset+r]=i,this}setX(t,r){return this.normalized&&(r=Dt(r,this.array)),this.data.array[t*this.data.stride+this.offset]=r,this}setY(t,r){return this.normalized&&(r=Dt(r,this.array)),this.data.array[t*this.data.stride+this.offset+1]=r,this}setZ(t,r){return this.normalized&&(r=Dt(r,this.array)),this.data.array[t*this.data.stride+this.offset+2]=r,this}setW(t,r){return this.normalized&&(r=Dt(r,this.array)),this.data.array[t*this.data.stride+this.offset+3]=r,this}getX(t){let r=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(r=fi(r,this.array)),r}getY(t){let r=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(r=fi(r,this.array)),r}getZ(t){let r=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(r=fi(r,this.array)),r}getW(t){let r=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(r=fi(r,this.array)),r}setXY(t,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(r=Dt(r,this.array),i=Dt(i,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this}setXYZ(t,r,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(r=Dt(r,this.array),i=Dt(i,this.array),a=Dt(a,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,r,i,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(r=Dt(r,this.array),i=Dt(i,this.array),a=Dt(a,this.array),n=Dt(n,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){qs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return new si(new this.array.constructor(r),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new kp(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Nh=new V,hm=new V,cm=new gt,ia=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=Nh.subVectors(r,t).cross(hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let i=e.delta(Nh),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return r===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||cm.getNormalMatrix(e),i=this.coplanarPoint(Nh).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},um=0,Vi=class extends _a{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=Bn,this.side=pa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=u0,this.blendDst=d0,this.blendEquation=Ha,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=kn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hh,this.stencilZFail=hh,this.stencilZPass=hh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector2&&r&&r.isVector2||i&&i.isEuler&&r&&r.isEuler||i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=i(e.textures),n=i(e.images);a.length>0&&(r.textures=a),n.length>0&&(r.images=n)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new ia().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new ye().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yn=class extends Vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nn,Jn=new V,sn=new V,on=new V,ln=new ye,Kn=new ye,Z0=new wt,ro=new V,$n=new V,io=new V,Q0=new ye,Uh=new ye,eu=new ye,ao=class extends cr{constructor(e=new Yn){if(super(),this.isSprite=!0,this.type="Sprite",nn===void 0){nn=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new lm(t,5);nn.setIndex([0,1,2,0,2,3]),nn.setAttribute("position",new $0(r,3,0,!1)),nn.setAttribute("uv",new $0(r,2,3,!1))}this.geometry=nn,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sn.setFromMatrixScale(this.matrixWorld),Z0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),on.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sn.multiplyScalar(-on.z);let r=this.material.rotation,i,a;r!==0&&(a=Math.cos(r),i=Math.sin(r));let n=this.center;no(ro.set(-.5,-.5,0),on,n,sn,i,a),no($n.set(.5,-.5,0),on,n,sn,i,a),no(io.set(.5,.5,0),on,n,sn,i,a),Q0.set(0,0),Uh.set(1,0),eu.set(1,1);let s=e.ray.intersectTriangle(ro,$n,io,!1,Jn);if(s===null&&(no($n.set(-.5,.5,0),on,n,sn,i,a),Uh.set(0,1),s=e.ray.intersectTriangle(ro,io,$n,!1,Jn),s===null))return;let o=e.ray.origin.distanceTo(Jn);o<e.near||o>e.far||t.push({distance:o,point:Jn.clone(),uv:Qa.getInterpolation(Jn,ro,$n,io,Q0,Uh,eu,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function no(e,t,r,i,a,n){ln.subVectors(e,r).addScalar(.5).multiply(i),a!==void 0?(Kn.x=n*ln.x-a*ln.y,Kn.y=a*ln.x+n*ln.y):Kn.copy(ln),e.copy(t),e.x+=Kn.x,e.y+=Kn.y,e.applyMatrix4(Z0)}var Hi=new V,Dh=new V,so=new V,oo=new V,Ih=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){Dh.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),oo.copy(this.origin).sub(Dh);let a=e.distanceTo(t)*.5,n=-this.direction.dot(so),s=oo.dot(this.direction),o=-oo.dot(so),l=oo.lengthSq(),h=Math.abs(1-n*n),c,d,u,m;if(h>0)if(c=n*o-s,d=n*s-o,m=a*h,c>=0)if(d>=-m)if(d<=m){let _=1/h;c*=_,d*=_,u=c*(c+n*d+2*s)+d*(n*c+d+2*o)+l}else d=a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;else d<=-m?(c=Math.max(0,-(-n*a+s)),d=c>0?-a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l):d<=m?(c=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(c=Math.max(0,-(n*a+s)),d=c>0?a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l);else d=n>0?-a:a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,c),i&&i.copy(Dh).addScaledVector(so,d),u}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let r=Hi.dot(this.direction),i=Hi.dot(Hi)-r*r,a=e.radius*e.radius;if(i>a)return null;let n=Math.sqrt(a-i),s=r-n,o=r+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(r=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(r=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),r>n||a>i||((a>r||isNaN(r))&&(r=a),(n<i||isNaN(i))&&(i=n),c>=0?(s=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,r,i,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,c=e.x-n.x,d=e.y-n.y,u=e.z-n.z,m=t.x-n.x,_=t.y-n.y,y=t.z-n.z,g=r.x-n.x,f=r.y-n.y,x=r.z-n.z,w=Math.abs(o),S=Math.abs(l),P=Math.abs(h),R,M,p,v,A,T,C,O,N,B,F,z;if(w>=S&&w>=P?(p=o,T=c,N=m,z=g,o>=0?(R=l,M=h,v=d,A=u,C=_,O=y,B=f,F=x):(R=h,M=l,v=u,A=d,C=y,O=_,B=x,F=f)):S>=P?(p=l,T=d,N=_,z=f,l>=0?(R=h,M=o,v=u,A=c,C=y,O=m,B=x,F=g):(R=o,M=h,v=c,A=u,C=m,O=y,B=g,F=x)):(p=h,T=u,N=y,z=x,h>=0?(R=o,M=l,v=c,A=d,C=m,O=_,B=g,F=f):(R=l,M=o,v=d,A=c,C=_,O=m,B=f,F=g)),p===0)return null;let j=R/p,G=M/p,K=1/p,ie=v-j*T,we=A-G*T,Ae=C-j*N,Ke=O-G*N,Ze=B-j*z,de=F-G*z,ve=Ze*Ke-de*Ae,xe=ie*de-we*Ze,Ve=Ae*we-Ke*ie;if(i){if(ve<0||xe<0||Ve<0)return null}else if((ve<0||xe<0||Ve<0)&&(ve>0||xe>0||Ve>0))return null;let Qe=ve+xe+Ve;if(Qe===0)return null;let Ce=K*(ve*T+xe*N+Ve*z);return(Qe>0?Ce<0:Ce>0)?null:this.at(Ce/Qe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tu=new wt,ba=new Ih,lo=new Sa,ru=new V,ho=new V,co=new V,uo=new V,Oh=new V,po=new V,iu=new V,fo=new V,$e=class extends cr{constructor(e=new St,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,a=r.morphAttributes.position,n=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(a&&s){po.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(Oh.fromBufferAttribute(c,e),n?po.addScaledVector(Oh,h):po.addScaledVector(Oh.sub(t),h))}t.add(po)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),lo.copy(r.boundingSphere),lo.applyMatrix4(a),ba.copy(e.ray).recast(e.near),!(lo.containsPoint(ba.origin)===!1&&(ba.intersectSphere(lo,ru)===null||ba.origin.distanceToSquared(ru)>(e.far-e.near)**2))&&(tu.copy(a).invert(),ba.copy(e.ray).applyMatrix4(tu),!(r.boundingBox!==null&&ba.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ba)))}_computeIntersections(e,t,r){let i,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let m=0,_=d.length;m<_;m++){let y=d[m],g=n[y.materialIndex],f=Math.max(y.start,u.start),x=Math.min(s.count,Math.min(y.start+y.count,u.start+u.count));for(let w=f,S=x;w<S;w+=3){let P=s.getX(w),R=s.getX(w+1),M=s.getX(w+2);i=mo(this,g,e,r,l,h,c,P,R,M),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=y.materialIndex,t.push(i))}}else{let m=Math.max(0,u.start),_=Math.min(s.count,u.start+u.count);for(let y=m,g=_;y<g;y+=3){let f=s.getX(y),x=s.getX(y+1),w=s.getX(y+2);i=mo(this,n,e,r,l,h,c,f,x,w),i&&(i.faceIndex=Math.floor(y/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(n))for(let m=0,_=d.length;m<_;m++){let y=d[m],g=n[y.materialIndex],f=Math.max(y.start,u.start),x=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let w=f,S=x;w<S;w+=3){let P=w,R=w+1,M=w+2;i=mo(this,g,e,r,l,h,c,P,R,M),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=y.materialIndex,t.push(i))}}else{let m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let y=m,g=_;y<g;y+=3){let f=y,x=y+1,w=y+2;i=mo(this,n,e,r,l,h,c,f,x,w),i&&(i.faceIndex=Math.floor(y/3),t.push(i))}}}};function dm(e,t,r,i,a,n,s,o){let l;if(t.side===Sr?l=i.intersectTriangle(s,n,a,!0,o):l=i.intersectTriangle(a,n,s,t.side===pa,o),l===null)return null;fo.copy(o),fo.applyMatrix4(e.matrixWorld);let h=r.ray.origin.distanceTo(fo);return h<r.near||h>r.far?null:{distance:h,point:fo.clone(),object:e}}function mo(e,t,r,i,a,n,s,o,l,h){e.getVertexPosition(o,ho),e.getVertexPosition(l,co),e.getVertexPosition(h,uo);let c=dm(e,t,r,i,ho,co,uo,iu);if(c){let d=new V;Qa.getBarycoord(iu,ho,co,uo,d),a&&(c.uv=Qa.getInterpolatedAttribute(a,o,l,h,d,new ye)),n&&(c.uv1=Qa.getInterpolatedAttribute(n,o,l,h,d,new ye)),s&&(c.normal=Qa.getInterpolatedAttribute(s,o,l,h,d,new V),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new V,materialIndex:0};Qa.getNormal(ho,co,uo,u.normal),c.face=u,c.barycoord=d}return c}var Fh=class extends Pr{constructor(e=null,t=1,r=1,i,a,n,s,o,l=hr,h=hr,c,d){super(null,n,s,o,l,h,i,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zh=class extends si{constructor(e,t,r,i=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hn=new wt,au=new wt,go=[],nu=new ya,pm=new wt,Zn=new $e,Qn=new Sa,cn=class extends $e{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zh(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,pm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ya),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,hn),nu.copy(e.boundingBox).applyMatrix4(hn),this.boundingBox.union(nu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,hn),Qn.copy(e.boundingSphere).applyMatrix4(hn),this.boundingSphere.union(Qn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=r.length+1,n=e*a+1;for(let s=0;s<r.length;s++)r[s]=i[n+s]}raycast(e,t){let r=this.matrixWorld,i=this.count;if(Zn.geometry=this.geometry,Zn.material=this.material,Zn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qn.copy(this.boundingSphere),Qn.applyMatrix4(r),e.ray.intersectsSphere(Qn)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,hn),au.multiplyMatrices(r,hn),Zn.matrixWorld=au,Zn.raycast(e,go);for(let n=0,s=go.length;n<s;n++){let o=go[n];o.instanceId=a,o.object=this,t.push(o)}go.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let r=t.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new Fh(new Float32Array(i*this.count),i,this.count,Is,Wr));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<r.length;l++)n+=r[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=i*e;return a[o]=s,a.set(r,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wa=new Sa,fm=new ye(.5,.5),vo=new V,Bh=class{constructor(e=new ia,t=new ia,r=new ia,i=new ia,a=new ia,n=new ia){this.planes=[e,t,r,i,a,n]}set(e,t,r,i,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=pi,r=!1){let i=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],u=a[7],m=a[8],_=a[9],y=a[10],g=a[11],f=a[12],x=a[13],w=a[14],S=a[15];if(i[0].setComponents(l-n,u-h,g-m,S-f).normalize(),i[1].setComponents(l+n,u+h,g+m,S+f).normalize(),i[2].setComponents(l+s,u+c,g+_,S+x).normalize(),i[3].setComponents(l-s,u-c,g-_,S-x).normalize(),r)i[4].setComponents(o,d,y,w).normalize(),i[5].setComponents(l-o,u-d,g-y,S-w).normalize();else if(i[4].setComponents(l-o,u-d,g-y,S-w).normalize(),t===pi)i[5].setComponents(l+o,u+d,g+y,S+w).normalize();else if(t===Gn)i[5].setComponents(o,d,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wa)}intersectsSprite(e){wa.center.set(0,0,0);let t=fm.distanceTo(e.center);return wa.radius=.7071067811865476+t,wa.applyMatrix4(e.matrixWorld),this.intersectsSphere(wa)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(vo.x=i.normal.x>0?e.max.x:e.min.x,vo.y=i.normal.y>0?e.max.y:e.min.y,vo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_o=class extends Vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yo=new V,xo=new V,su=new wt,es=new Ih,Mo=new Sa,kh=new V,ou=new V,mm=class extends cr{constructor(e=new St,t=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[0];for(let i=1,a=t.count;i<a;i++)yo.fromBufferAttribute(t,i-1),xo.fromBufferAttribute(t,i),r[i]=r[i-1],r[i]+=yo.distanceTo(xo);e.setAttribute("lineDistance",new He(r,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,n=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Mo.copy(r.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=a,e.ray.intersectsSphere(Mo)===!1)return;su.copy(i).invert(),es.copy(e.ray).applyMatrix4(su);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,h=r.index,c=r.attributes.position;if(h!==null){let d=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let m=d,_=u-1;m<_;m+=l){let y=h.getX(m),g=h.getX(m+1),f=So(this,e,es,o,y,g,m);f&&t.push(f)}if(this.isLineLoop){let m=h.getX(u-1),_=h.getX(d),y=So(this,e,es,o,m,_,u-1);y&&t.push(y)}}else{let d=Math.max(0,n.start),u=Math.min(c.count,n.start+n.count);for(let m=d,_=u-1;m<_;m+=l){let y=So(this,e,es,o,m,m+1,m);y&&t.push(y)}if(this.isLineLoop){let m=So(this,e,es,o,u-1,d,u-1);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}};function So(e,t,r,i,a,n,s){let o=e.geometry.attributes.position;if(yo.fromBufferAttribute(o,a),xo.fromBufferAttribute(o,n),r.distanceSqToSegment(yo,xo,kh,ou)>i)return;kh.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(kh);if(!(l<t.near||l>t.far))return{distance:l,point:ou.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var lu=new V,hu=new V,Vh=class extends mm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[];for(let i=0,a=t.count;i<a;i+=2)lu.fromBufferAttribute(t,i),hu.fromBufferAttribute(t,i+1),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+lu.distanceTo(hu);e.setAttribute("lineDistance",new He(r,1))}else at("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hh=class extends Vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cu=new wt,Gh=new Ih,bo=new Sa,wo=new V,uu=class extends cr{constructor(e=new St,t=new Hh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,n=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),bo.copy(r.boundingSphere),bo.applyMatrix4(i),bo.radius+=a,e.ray.intersectsSphere(bo)===!1)return;cu.copy(i).invert(),Gh.copy(e.ray).applyMatrix4(cu);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=r.index,h=r.attributes.position;if(l!==null){let c=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=c,m=d;u<m;u++){let _=l.getX(u);wo.fromBufferAttribute(h,_),du(wo,_,o,i,e,t,this)}}else{let c=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let u=c,m=d;u<m;u++)wo.fromBufferAttribute(h,u),du(wo,u,o,i,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}};function du(e,t,r,i,a,n,s){let o=Gh.distanceSqToPoint(e);if(o<r){let l=new V;Gh.closestPointToPoint(e,l),l.applyMatrix4(i);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var pu=class extends Pr{constructor(e=[],t=fa,r,i,a,n,s,o,l,h){super(e,t,r,i,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fu=class extends Pr{constructor(e,t,r,i,a,n,s,o,l){super(e,t,r,i,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ts=class extends Pr{constructor(e,t,r=ui,i,a,n,s=hr,o=hr,l,h=Ui,c=1){if(h!==Ui&&h!==ga)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,i,a,n,s,o,h,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gm=class extends ts{constructor(e,t=ui,r=fa,i,a,n=hr,s=hr,o,l=Ui){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,r,i,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mu=class extends Pr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gi=class Vp extends St{constructor(t=1,r=1,i=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],d=[],u=0,m=0;_("z","y","x",-1,-1,i,r,t,s,n,0),_("z","y","x",1,-1,i,r,-t,s,n,1),_("x","z","y",1,1,t,i,r,a,s,2),_("x","z","y",1,-1,t,i,-r,a,s,3),_("x","y","z",1,-1,t,r,i,a,n,4),_("x","y","z",-1,-1,t,r,-i,a,n,5),this.setIndex(l),this.setAttribute("position",new He(h,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(d,2));function _(y,g,f,x,w,S,P,R,M,p,v){let A=S/M,T=P/p,C=S/2,O=P/2,N=R/2,B=M+1,F=p+1,z=0,j=0,G=new V;for(let K=0;K<F;K++){let ie=K*T-O;for(let we=0;we<B;we++){let Ae=we*A-C;G[y]=Ae*x,G[g]=ie*w,G[f]=N,h.push(G.x,G.y,G.z),G[y]=0,G[g]=0,G[f]=R>0?1:-1,c.push(G.x,G.y,G.z),d.push(we/M),d.push(1-K/p),z+=1}}for(let K=0;K<p;K++)for(let ie=0;ie<M;ie++){let we=u+ie+B*K,Ae=u+ie+B*(K+1),Ke=u+(ie+1)+B*(K+1),Ze=u+(ie+1)+B*K;l.push(we,Ae,Ze),l.push(Ae,Ke,Ze),j+=6}o.addGroup(m,j,v),m+=j,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vp(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wh=class Hp extends St{constructor(t=1,r=1,i=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:r,capSegments:i,radialSegments:a,heightSegments:n},r=Math.max(0,r),i=Math.max(1,Math.floor(i)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],c=r/2,d=Math.PI/2*t,u=r,m=2*d+u,_=i*2+n,y=a+1,g=new V,f=new V;for(let x=0;x<=_;x++){let w=0,S=0,P=0,R=0;if(x<=i){let v=x/i,A=v*Math.PI/2;S=-c-t*Math.cos(A),P=t*Math.sin(A),R=-t*Math.cos(A),w=v*d}else if(x<=i+n){let v=(x-i)/n;S=-c+v*r,P=t,R=0,w=d+v*u}else{let v=(x-i-n)/i,A=v*Math.PI/2;S=c+t*Math.sin(A),P=t*Math.cos(A),R=t*Math.sin(A),w=d+u+v*d}let M=Math.max(0,Math.min(1,w/m)),p=0;x===0?p=.5/a:x===_&&(p=-.5/a);for(let v=0;v<=a;v++){let A=v/a,T=A*Math.PI*2,C=Math.sin(T),O=Math.cos(T);f.x=-P*O,f.y=S,f.z=P*C,o.push(f.x,f.y,f.z),g.set(-P*O,R,P*C),g.normalize(),l.push(g.x,g.y,g.z),h.push(A+p,M)}if(x>0){let v=(x-1)*y;for(let A=0;A<a;A++){let T=v+A,C=v+A+1,O=x*y+A,N=x*y+A+1;s.push(T,C,O),s.push(C,N,O)}}}this.setIndex(s),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hp(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},rs=class Gp extends St{constructor(t=1,r=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:r,thetaStart:i,thetaLength:a},r=Math.max(3,r);let n=[],s=[],o=[],l=[],h=new V,c=new ye;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=r;d++,u+=3){let m=i+d/r*a;h.x=t*Math.cos(m),h.y=t*Math.sin(m),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[u]/t+1)/2,c.y=(s[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=r;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gp(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ht=class Wp extends St{constructor(t=1,r=1,i=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],d=[],u=[],m=[],_=0,y=[],g=i/2,f=0;x(),s===!1&&(t>0&&w(!0),r>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(m,2));function x(){let S=new V,P=new V,R=0,M=(r-t)/i;for(let p=0;p<=n;p++){let v=[],A=p/n,T=A*(r-t)+t;for(let C=0;C<=a;C++){let O=C/a,N=O*l+o,B=Math.sin(N),F=Math.cos(N);P.x=T*B,P.y=-A*i+g,P.z=T*F,d.push(P.x,P.y,P.z),S.set(B,M,F).normalize(),u.push(S.x,S.y,S.z),m.push(O,1-A),v.push(_++)}y.push(v)}for(let p=0;p<a;p++)for(let v=0;v<n;v++){let A=y[v][p],T=y[v+1][p],C=y[v+1][p+1],O=y[v][p+1];(t>0||v!==0)&&(c.push(A,T,O),R+=3),(r>0||v!==n-1)&&(c.push(T,C,O),R+=3)}h.addGroup(f,R,0),f+=R}function w(S){let P=_,R=new ye,M=new V,p=0,v=S===!0?t:r,A=S===!0?1:-1;for(let C=1;C<=a;C++)d.push(0,g*A,0),u.push(0,A,0),m.push(.5,.5),_++;let T=_;for(let C=0;C<=a;C++){let O=C/a*l+o,N=Math.cos(O),B=Math.sin(O);M.x=v*B,M.y=g*A,M.z=v*N,d.push(M.x,M.y,M.z),u.push(0,A,0),R.x=N*.5+.5,R.y=B*.5*A+.5,m.push(R.x,R.y),_++}for(let C=0;C<a;C++){let O=P+C,N=T+C;S===!0?c.push(N,N+1,O):c.push(N+1,N,O),p+=3}h.addGroup(f,p,S===!0?1:2),f+=p}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wp(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gu=class Xp extends Ht{constructor(t=1,r=1,i=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,r,i,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:r,radialSegments:i,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Xp(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vm=class jp extends St{constructor(t=[],r=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:r,radius:i,detail:a};let n=[],s=[];o(a),h(i),c(),this.setAttribute("position",new He(n,3)),this.setAttribute("normal",new He(n.slice(),3)),this.setAttribute("uv",new He(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let w=new V,S=new V,P=new V;for(let R=0;R<r.length;R+=3)m(r[R+0],w),m(r[R+1],S),m(r[R+2],P),l(w,S,P,x)}function l(x,w,S,P){let R=P+1,M=[];for(let p=0;p<=R;p++){M[p]=[];let v=x.clone().lerp(S,p/R),A=w.clone().lerp(S,p/R),T=R-p;for(let C=0;C<=T;C++)C===0&&p===R?M[p][C]=v:M[p][C]=v.clone().lerp(A,C/T)}for(let p=0;p<R;p++)for(let v=0;v<2*(R-p)-1;v++){let A=Math.floor(v/2);v%2===0?(u(M[p][A+1]),u(M[p+1][A]),u(M[p][A])):(u(M[p][A+1]),u(M[p+1][A+1]),u(M[p+1][A]))}}function h(x){let w=new V;for(let S=0;S<n.length;S+=3)w.x=n[S+0],w.y=n[S+1],w.z=n[S+2],w.normalize().multiplyScalar(x),n[S+0]=w.x,n[S+1]=w.y,n[S+2]=w.z}function c(){let x=new V;for(let w=0;w<n.length;w+=3){x.x=n[w+0],x.y=n[w+1],x.z=n[w+2];let S=g(x)/2/Math.PI+.5,P=f(x)/Math.PI+.5;s.push(S,1-P)}_(),d()}function d(){for(let x=0;x<s.length;x+=6){let w=s[x+0],S=s[x+2],P=s[x+4],R=Math.max(w,S,P),M=Math.min(w,S,P);R>.9&&M<.1&&(w<.2&&(s[x+0]+=1),S<.2&&(s[x+2]+=1),P<.2&&(s[x+4]+=1))}}function u(x){n.push(x.x,x.y,x.z)}function m(x,w){let S=x*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function _(){let x=new V,w=new V,S=new V,P=new V,R=new ye,M=new ye,p=new ye;for(let v=0,A=0;v<n.length;v+=9,A+=6){x.set(n[v+0],n[v+1],n[v+2]),w.set(n[v+3],n[v+4],n[v+5]),S.set(n[v+6],n[v+7],n[v+8]),R.set(s[A+0],s[A+1]),M.set(s[A+2],s[A+3]),p.set(s[A+4],s[A+5]),P.copy(x).add(w).add(S).divideScalar(3);let T=g(P);y(R,A+0,x,T),y(M,A+2,w,T),y(p,A+4,S,T)}}function y(x,w,S,P){P<0&&x.x===1&&(s[w]=x.x-1),S.x===0&&S.z===0&&(s[w]=P/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jp(t.vertices,t.indices,t.radius,t.detail)}},gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,i=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)r=this.getPoint(n/e),a+=r.distanceTo(i),t.push(a),i=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let r=this.getLengths(),i=0,a=r.length,n;t?n=t:n=e*r[a-1];let s=0,o=a-1,l;for(;s<=o;)if(i=Math.floor(s+(o-s)/2),l=r[i]-n,l<0)s=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,r[i]===n)return i/(a-1);let h=r[i],c=r[i+1]-h,d=(n-h)/c;return(i+d)/(a-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),n=this.getPoint(i),s=t||(a.isVector2?new ye:new V);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){let r=new V,i=[],a=[],n=[],s=new V,o=new wt;for(let u=0;u<=e;u++){let m=u/e;i[u]=this.getTangentAt(m,new V)}a[0]=new V,n[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),c=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,r.set(1,0,0)),c<=l&&(l=c,r.set(0,1,0)),d<=l&&r.set(0,0,1),s.crossVectors(i[0],r).normalize(),a[0].crossVectors(i[0],s),n[0].crossVectors(i[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(i[u-1],i[u]),s.length()>Number.EPSILON){s.normalize();let m=Math.acos(xt(i[u-1].dot(i[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(s,m))}n[u].crossVectors(i[u],a[u])}if(t===!0){let u=Math.acos(xt(a[0].dot(a[e]),-1,1));u/=e,i[0].dot(s.crossVectors(a[0],a[e]))>0&&(u=-u);for(let m=1;m<=e;m++)a[m].applyMatrix4(o.makeRotationAxis(i[m],u*m)),n[m].crossVectors(i[m],a[m])}return{tangents:i,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xh=class extends gi{constructor(e=0,t=0,r=1,i=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new ye){let r=t,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(n?a=0:a=i),this.aClockwise===!0&&!n&&(a===i?a=-i:a=a-i);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*h-u*c+this.aX,l=d*c+u*h+this.aY}return r.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_m=class extends Xh{constructor(e,t,r,i,a,n){super(e,t,r,r,i,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let e=0,t=0,r=0,i=0;function a(n,s,o,l){e=n,t=o,r=-3*n+3*s-2*o-l,i=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,d){let u=(s-n)/h-(o-n)/(h+c)+(o-s)/c,m=(o-s)/c-(l-s)/(c+d)+(l-o)/d;u*=c,m*=c,a(s,o,u,m)},calc:function(n){let s=n*n,o=s*n;return e+t*n+r*s+i*o}}}var vu=new V,_u=new V,qh=new jh,Yh=new jh,Jh=new jh,Kh=class extends gi{constructor(e=[],t=!1,r="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=i}getPoint(e,t=new V){let r=t,i=this.points,a=i.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=i[(s-1)%a]:(_u.subVectors(i[0],i[1]).add(i[0]),l=_u);let c=i[s%a],d=i[(s+1)%a];if(this.closed||s+2<a?h=i[(s+2)%a]:(vu.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(c),u),_=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),y<1e-4&&(y=_),qh.initNonuniformCatmullRom(l.x,c.x,d.x,h.x,m,_,y),Yh.initNonuniformCatmullRom(l.y,c.y,d.y,h.y,m,_,y),Jh.initNonuniformCatmullRom(l.z,c.z,d.z,h.z,m,_,y)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(l.x,c.x,d.x,h.x,this.tension),Yh.initCatmullRom(l.y,c.y,d.y,h.y,this.tension),Jh.initCatmullRom(l.z,c.z,d.z,h.z,this.tension));return r.set(qh.calc(o),Yh.calc(o),Jh.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new V().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yu(e,t,r,i,a){let n=(i-t)*.5,s=(a-r)*.5,o=e*e,l=e*o;return(2*r-2*i+n+s)*l+(-3*r+3*i-2*n-s)*o+n*e+r}function ym(e,t){let r=1-e;return r*r*t}function xm(e,t){return 2*(1-e)*e*t}function Mm(e,t){return e*e*t}function is(e,t,r,i){return ym(e,t)+xm(e,r)+Mm(e,i)}function Sm(e,t){let r=1-e;return r*r*r*t}function bm(e,t){let r=1-e;return 3*r*r*e*t}function wm(e,t){return 3*(1-e)*e*e*t}function Em(e,t){return e*e*e*t}function as(e,t,r,i,a){return Sm(e,t)+bm(e,r)+wm(e,i)+Em(e,a)}var xu=class extends gi{constructor(e=new ye,t=new ye,r=new ye,i=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new ye){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(as(e,i.x,a.x,n.x,s.x),as(e,i.y,a.y,n.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tm=class extends gi{constructor(e=new V,t=new V,r=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new V){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(as(e,i.x,a.x,n.x,s.x),as(e,i.y,a.y,n.y,s.y),as(e,i.z,a.z,n.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mu=class extends gi{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Am=class extends gi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends gi{constructor(e=new ye,t=new ye,r=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new ye){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(is(e,i.x,a.x,n.x),is(e,i.y,a.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends gi{constructor(e=new V,t=new V,r=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new V){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(is(e,i.x,a.x,n.x),is(e,i.y,a.y,n.y),is(e,i.z,a.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let r=t,i=this.points,a=(i.length-1)*e,n=Math.floor(a),s=a-n,o=i[n===0?n:n-1],l=i[n],h=i[n>i.length-2?i.length-1:n+1],c=i[n>i.length-3?i.length-1:n+2];return r.set(yu(s,o.x,l.x,h.x,c.x),yu(s,o.y,l.y,h.y,c.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new ye().fromArray(i))}return this}},Eo=Object.freeze({__proto__:null,ArcCurve:_m,CatmullRomCurve3:Kh,CubicBezierCurve:xu,CubicBezierCurve3:Tm,EllipseCurve:Xh,LineCurve:Mu,LineCurve3:Am,QuadraticBezierCurve:Su,QuadraticBezierCurve3:bu,SplineCurve:wu}),Rm=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eo[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=r){let n=i[a]-r,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,i=this.curves.length;r<i;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let i=0,a=this.curves;i<a.length;i++){let n=a[i],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];r&&r.equals(h)||(t.push(h),r=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(new Eo[i.type]().fromJSON(i))}return this}},$h=class extends Rm{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new Mu(this.currentPoint.clone(),new ye(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,i){let a=new Su(this.currentPoint.clone(),new ye(e,t),new ye(r,i));return this.curves.push(a),this.currentPoint.set(r,i),this}bezierCurveTo(e,t,r,i,a,n){let s=new xu(this.currentPoint.clone(),new ye(e,t),new ye(r,i),new ye(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new wu(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,i,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,r,i,a,n),this}absarc(e,t,r,i,a,n){return this.absellipse(e,t,r,r,i,a,n),this}ellipse(e,t,r,i,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,r,i,a,n,s,o),this}absellipse(e,t,r,i,a,n,s,o){let l=new Xh(e,t,r,i,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},To=class extends $h{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,i=this.holes.length;r<i;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(new $h().fromJSON(i))}return this}};function Pm(e,t,r=2){let i=t&&t.length,a=i?t[0]*r:e.length,n=Eu(e,0,a,r,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(i&&(n=Dm(e,t,n,r)),e.length>80*r){o=e[0],l=e[1];let c=o,d=l;for(let u=r;u<a;u+=r){let m=e[u],_=e[u+1];m<o&&(o=m),_<l&&(l=_),m>c&&(c=m),_>d&&(d=_)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return ns(n,s,r,o,l,h,0),s}function Eu(e,t,r,i,a){let n;if(a===Xm(e,t,r,i)>0)for(let s=t;s<r;s+=i)n=Pu(s/i|0,e[s],e[s+1],n);else for(let s=r-i;s>=t;s-=i)n=Pu(s/i|0,e[s],e[s+1],n);return n&&un(n,n.next)&&(ls(n),n=n.next),n}function Ea(e,t){if(!e)return e;t||(t=e);let r=e,i;do if(i=!1,!r.steiner&&(un(r,r.next)||Gt(r.prev,r,r.next)===0)){if(ls(r),r=t=r.prev,r===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function ns(e,t,r,i,a,n,s){if(!e)return;!s&&n&&Bm(e,i,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?Lm(e,i,a,n):Cm(e)){t.push(l.i,e.i,h.i),ls(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Nm(Ea(e),t),ns(e,t,r,i,a,n,2)):s===2&&Um(e,t,r,i,a,n):ns(Ea(e),t,r,i,a,n,1);break}}}function Cm(e){let t=e.prev,r=e,i=e.next;if(Gt(t,r,i)>=0)return!1;let a=t.x,n=r.x,s=i.x,o=t.y,l=r.y,h=i.y,c=Math.min(a,n,s),d=Math.min(o,l,h),u=Math.max(a,n,s),m=Math.max(o,l,h),_=i.next;for(;_!==t;){if(_.x>=c&&_.x<=u&&_.y>=d&&_.y<=m&&ss(a,o,n,l,s,h,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Lm(e,t,r,i){let a=e.prev,n=e,s=e.next;if(Gt(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,d=n.y,u=s.y,m=Math.min(o,l,h),_=Math.min(c,d,u),y=Math.max(o,l,h),g=Math.max(c,d,u),f=Zh(m,_,t,r,i),x=Zh(y,g,t,r,i),w=e.prevZ,S=e.nextZ;for(;w&&w.z>=f&&S&&S.z<=x;){if(w.x>=m&&w.x<=y&&w.y>=_&&w.y<=g&&w!==a&&w!==s&&ss(o,c,l,d,h,u,w.x,w.y)&&Gt(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=m&&S.x<=y&&S.y>=_&&S.y<=g&&S!==a&&S!==s&&ss(o,c,l,d,h,u,S.x,S.y)&&Gt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=f;){if(w.x>=m&&w.x<=y&&w.y>=_&&w.y<=g&&w!==a&&w!==s&&ss(o,c,l,d,h,u,w.x,w.y)&&Gt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=x;){if(S.x>=m&&S.x<=y&&S.y>=_&&S.y<=g&&S!==a&&S!==s&&ss(o,c,l,d,h,u,S.x,S.y)&&Gt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Nm(e,t){let r=e;do{let i=r.prev,a=r.next.next;!un(i,a)&&Au(i,r,r.next,a)&&os(i,a)&&os(a,i)&&(t.push(i.i,r.i,a.i),ls(r),ls(r.next),r=e=a),r=r.next}while(r!==e);return Ea(r)}function Um(e,t,r,i,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Hm(s,o)){let l=Ru(s,o);s=Ea(s,s.next),l=Ea(l,l.next),ns(s,t,r,i,a,n,0),ns(l,t,r,i,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Dm(e,t,r,i){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*i,l=n<s-1?t[n+1]*i:e.length,h=Eu(e,o,l,i,!1);h===h.next&&(h.steiner=!0),a.push(Vm(h))}a.sort(Im);for(let n=0;n<a.length;n++)r=Om(a[n],r);return r}function Im(e,t){let r=e.x-t.x;if(r===0&&(r=e.y-t.y,r===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);r=i-a}return r}function Om(e,t){let r=Fm(e,t);if(!r)return t;let i=Ru(r,e);return Ea(i,i.next),Ea(r,r.next)}function Fm(e,t){let r=t,i=e.x,a=e.y,n=-1/0,s;if(un(e,r))return r;do{if(un(e,r.next))return r.next;if(a<=r.y&&a>=r.next.y&&r.next.y!==r.y){let d=r.x+(a-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(d<=i&&d>n&&(n=d,s=r.x<r.next.x?r:r.next,d===i))return s}r=r.next}while(r!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0;r=s;do{if(i>=r.x&&r.x>=l&&i!==r.x&&Tu(a<h?i:n,a,l,h,a<h?n:i,a,r.x,r.y)){let d=Math.abs(a-r.y)/(i-r.x);os(r,e)&&(d<c||d===c&&(r.x>s.x||r.x===s.x&&zm(s,r)))&&(s=r,c=d)}r=r.next}while(r!==o);return s}function zm(e,t){return Gt(e.prev,e,t.prev)<0&&Gt(t.next,e,e.next)<0}function Bm(e,t,r,i){let a=e;do a.z===0&&(a.z=Zh(a.x,a.y,t,r,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,km(a)}function km(e){let t,r=1;do{let i=e,a;e=null;let n=null;for(t=0;i;){t++;let s=i,o=0;for(let h=0;h<r&&(o++,s=s.nextZ,!!s);h++);let l=r;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||i.z<=s.z)?(a=i,i=i.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=s}n.nextZ=null,r*=2}while(t>1);return e}function Zh(e,t,r,i,a){return e=(e-r)*a|0,t=(t-i)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Vm(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function Tu(e,t,r,i,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(i-o)>=(r-s)*(t-o)&&(r-s)*(n-o)>=(a-s)*(i-o)}function ss(e,t,r,i,a,n,s,o){return!(e===s&&t===o)&&Tu(e,t,r,i,a,n,s,o)}function Hm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Gm(e,t)&&(os(e,t)&&os(t,e)&&Wm(e,t)&&(Gt(e.prev,e,t.prev)||Gt(e,t.prev,t))||un(e,t)&&Gt(e.prev,e,e.next)>0&&Gt(t.prev,t,t.next)>0)}function Gt(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function un(e,t){return e.x===t.x&&e.y===t.y}function Au(e,t,r,i){let a=Ro(Gt(e,t,r)),n=Ro(Gt(e,t,i)),s=Ro(Gt(r,i,e)),o=Ro(Gt(r,i,t));return!!(a!==n&&s!==o||a===0&&Ao(e,r,t)||n===0&&Ao(e,i,t)||s===0&&Ao(r,e,i)||o===0&&Ao(r,t,i))}function Ao(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function Ro(e){return e>0?1:e<0?-1:0}function Gm(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&Au(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function os(e,t){return Gt(e.prev,e,e.next)<0?Gt(e,t,e.next)>=0&&Gt(e,e.prev,t)>=0:Gt(e,t,e.prev)<0||Gt(e,e.next,t)<0}function Wm(e,t){let r=e,i=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do r.y>n!=r.next.y>n&&r.next.y!==r.y&&a<(r.next.x-r.x)*(n-r.y)/(r.next.y-r.y)+r.x&&(i=!i),r=r.next;while(r!==e);return i}function Ru(e,t){let r=Qh(e.i,e.x,e.y),i=Qh(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,r.next=a,a.prev=r,i.next=r,r.prev=i,n.next=i,i.prev=n,i}function Pu(e,t,r,i){let a=Qh(e,t,r);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function ls(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Qh(e,t,r){return{i:e,x:t,y:r,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(e,t,r,i){let a=0;for(let n=t,s=r-i;n<r;n+=i)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var jm=class{static triangulate(e,t,r=2){return Pm(e,t,r)}},Ta=class qp{static area(t){let r=t.length,i=0;for(let a=r-1,n=0;n<r;a=n++)i+=t[a].x*t[n].y-t[n].x*t[a].y;return i*.5}static isClockWise(t){return qp.area(t)<0}static triangulateShape(t,r){let i=[],a=[],n=[];Cu(t),Lu(i,t);let s=t.length;r.forEach(Cu);for(let l=0;l<r.length;l++)a.push(s),s+=r[l].length,Lu(i,r[l]);let o=jm.triangulate(i,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Cu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Lu(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}var qm=class Yp extends St{constructor(t=new To([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let i=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new He(a,3)),this.setAttribute("uv",new He(n,2)),this.computeVertexNormals();function s(o){let l=[],h=r.curveSegments!==void 0?r.curveSegments:12,c=r.steps!==void 0?r.steps:1,d=r.depth!==void 0?r.depth:1,u=r.bevelEnabled!==void 0?r.bevelEnabled:!0,m=r.bevelThickness!==void 0?r.bevelThickness:.2,_=r.bevelSize!==void 0?r.bevelSize:m-.1,y=r.bevelOffset!==void 0?r.bevelOffset:0,g=r.bevelSegments!==void 0?r.bevelSegments:3,f=r.extrudePath,x=r.UVGenerator!==void 0?r.UVGenerator:Ym,w,S=!1,P,R,M,p;if(f){w=f.getSpacedPoints(c),S=!0,u=!1;let ne=f.isCatmullRomCurve3?f.closed:!1;P=f.computeFrenetFrames(c,ne),R=new V,M=new V,p=new V}u||(g=0,m=0,_=0,y=0);let v=o.extractPoints(h),A=v.shape,T=v.holes;if(!Ta.isClockWise(A)){A=A.reverse();for(let ne=0,ge=T.length;ne<ge;ne++){let I=T[ne];Ta.isClockWise(I)&&(T[ne]=I.reverse())}}function C(ne){let ge=10000000000000001e-36,I=ne[0];for(let re=1;re<=ne.length;re++){let $=re%ne.length,oe=ne[$],D=oe.x-I.x,Y=oe.y-I.y,q=D*D+Y*Y,L=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(I.x),Math.abs(I.y)),he=ge*L*L;if(q<=he){ne.splice($,1),re--;continue}I=oe}}C(A),T.forEach(C);let O=T.length,N=A;for(let ne=0;ne<O;ne++){let ge=T[ne];A=A.concat(ge)}function B(ne,ge,I){return ge||lt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ge,I)}let F=A.length;function z(ne,ge,I){let re,$,oe,D=ne.x-ge.x,Y=ne.y-ge.y,q=I.x-ne.x,L=I.y-ne.y,he=D*D+Y*Y,ue=D*L-Y*q;if(Math.abs(ue)>Number.EPSILON){let pe=Math.sqrt(he),E=Math.sqrt(q*q+L*L),b=ge.x-Y/pe,k=ge.y+D/pe,J=I.x-L/E,le=I.y+q/E,_e=((J-b)*L-(le-k)*q)/(D*L-Y*q);re=b+D*_e-ne.x,$=k+Y*_e-ne.y;let be=re*re+$*$;if(be<=2)return new ye(re,$);oe=Math.sqrt(be/2)}else{let pe=!1;D>Number.EPSILON?q>Number.EPSILON&&(pe=!0):D<-Number.EPSILON?q<-Number.EPSILON&&(pe=!0):Math.sign(Y)===Math.sign(L)&&(pe=!0),pe?(re=-Y,$=D,oe=Math.sqrt(he)):(re=D,$=Y,oe=Math.sqrt(he/2))}return new ye(re/oe,$/oe)}let j=[];for(let ne=0,ge=N.length,I=ge-1,re=ne+1;ne<ge;ne++,I++,re++)I===ge&&(I=0),re===ge&&(re=0),j[ne]=z(N[ne],N[I],N[re]);let G=[],K,ie=j.concat();for(let ne=0,ge=O;ne<ge;ne++){let I=T[ne];K=[];for(let re=0,$=I.length,oe=$-1,D=re+1;re<$;re++,oe++,D++)oe===$&&(oe=0),D===$&&(D=0),K[re]=z(I[re],I[oe],I[D]);G.push(K),ie=ie.concat(K)}let we;if(g===0)we=Ta.triangulateShape(N,T);else{let ne=[],ge=[];for(let I=0;I<g;I++){let re=I/g,$=m*Math.cos(re*Math.PI/2),oe=_*Math.sin(re*Math.PI/2)+y;for(let D=0,Y=N.length;D<Y;D++){let q=B(N[D],j[D],oe);xe(q.x,q.y,-$),re===0&&ne.push(q)}for(let D=0,Y=O;D<Y;D++){let q=T[D];K=G[D];let L=[];for(let he=0,ue=q.length;he<ue;he++){let pe=B(q[he],K[he],oe);xe(pe.x,pe.y,-$),re===0&&L.push(pe)}re===0&&ge.push(L)}}we=Ta.triangulateShape(ne,ge)}let Ae=we.length,Ke=_+y;for(let ne=0;ne<F;ne++){let ge=u?B(A[ne],ie[ne],Ke):A[ne];S?(M.copy(P.normals[0]).multiplyScalar(ge.x),R.copy(P.binormals[0]).multiplyScalar(ge.y),p.copy(w[0]).add(M).add(R),xe(p.x,p.y,p.z)):xe(ge.x,ge.y,0)}for(let ne=1;ne<=c;ne++)for(let ge=0;ge<F;ge++){let I=u?B(A[ge],ie[ge],Ke):A[ge];S?(M.copy(P.normals[ne]).multiplyScalar(I.x),R.copy(P.binormals[ne]).multiplyScalar(I.y),p.copy(w[ne]).add(M).add(R),xe(p.x,p.y,p.z)):xe(I.x,I.y,d/c*ne)}for(let ne=g-1;ne>=0;ne--){let ge=ne/g,I=m*Math.cos(ge*Math.PI/2),re=_*Math.sin(ge*Math.PI/2)+y;for(let $=0,oe=N.length;$<oe;$++){let D=B(N[$],j[$],re);xe(D.x,D.y,d+I)}for(let $=0,oe=T.length;$<oe;$++){let D=T[$];K=G[$];for(let Y=0,q=D.length;Y<q;Y++){let L=B(D[Y],K[Y],re);S?xe(L.x,L.y+w[c-1].y,w[c-1].x+I):xe(L.x,L.y,d+I)}}}Ze(),de();function Ze(){let ne=a.length/3;if(u){let ge=0,I=F*ge;for(let re=0;re<Ae;re++){let $=we[re];Ve($[2]+I,$[1]+I,$[0]+I)}ge=c+g*2,I=F*ge;for(let re=0;re<Ae;re++){let $=we[re];Ve($[0]+I,$[1]+I,$[2]+I)}}else{for(let ge=0;ge<Ae;ge++){let I=we[ge];Ve(I[2],I[1],I[0])}for(let ge=0;ge<Ae;ge++){let I=we[ge];Ve(I[0]+F*c,I[1]+F*c,I[2]+F*c)}}i.addGroup(ne,a.length/3-ne,0)}function de(){let ne=a.length/3,ge=0;ve(N,ge),ge+=N.length;for(let I=0,re=T.length;I<re;I++){let $=T[I];ve($,ge),ge+=$.length}i.addGroup(ne,a.length/3-ne,1)}function ve(ne,ge){let I=ne.length;for(;--I>=0;){let re=I,$=I-1;$<0&&($=ne.length-1);for(let oe=0,D=c+g*2;oe<D;oe++){let Y=F*oe,q=F*(oe+1),L=ge+re+Y,he=ge+$+Y,ue=ge+$+q,pe=ge+re+q;Qe(L,he,ue,pe)}}}function xe(ne,ge,I){l.push(ne),l.push(ge),l.push(I)}function Ve(ne,ge,I){Ce(ne),Ce(ge),Ce(I);let re=a.length/3,$=x.generateTopUV(i,a,re-3,re-2,re-1);dt($[0]),dt($[1]),dt($[2])}function Qe(ne,ge,I,re){Ce(ne),Ce(ge),Ce(re),Ce(ge),Ce(I),Ce(re);let $=a.length/3,oe=x.generateSideWallUV(i,a,$-6,$-3,$-2,$-1);dt(oe[0]),dt(oe[1]),dt(oe[3]),dt(oe[1]),dt(oe[2]),dt(oe[3])}function Ce(ne){a.push(l[ne*3+0]),a.push(l[ne*3+1]),a.push(l[ne*3+2])}function dt(ne){n.push(ne.x),n.push(ne.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,i=this.parameters.options;return Jm(r,i,t)}static fromJSON(t,r){let i=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=r[t.shapes[n]];i.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Eo[a.type]().fromJSON(a)),new Yp(i,t.options)}},Ym={generateTopUV:function(e,t,r,i,a){let n=t[r*3],s=t[r*3+1],o=t[i*3],l=t[i*3+1],h=t[a*3],c=t[a*3+1];return[new ye(n,s),new ye(o,l),new ye(h,c)]},generateSideWallUV:function(e,t,r,i,a,n){let s=t[r*3],o=t[r*3+1],l=t[r*3+2],h=t[i*3],c=t[i*3+1],d=t[i*3+2],u=t[a*3],m=t[a*3+1],_=t[a*3+2],y=t[n*3],g=t[n*3+1],f=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new ye(s,1-l),new ye(h,1-d),new ye(u,1-_),new ye(y,1-f)]:[new ye(o,1-l),new ye(c,1-d),new ye(m,1-_),new ye(g,1-f)]}};function Jm(e,t,r){if(r.shapes=[],Array.isArray(e))for(let i=0,a=e.length;i<a;i++){let n=e[i];r.shapes.push(n.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}var ec=class Jp extends St{constructor(t=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],r=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:r,phiStart:i,phiLength:a},r=Math.floor(r),a=xt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/r,d=new V,u=new ye,m=new V,_=new V,y=new V,g=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,m.x=f*1,m.y=-g,m.z=f*0,y.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,m.x=f*1,m.y=-g,m.z=f*0,_.copy(m),m.x+=y.x,m.y+=y.y,m.z+=y.z,m.normalize(),l.push(m.x,m.y,m.z),y.copy(_)}for(let x=0;x<=r;x++){let w=i+x*c*a,S=Math.sin(w),P=Math.cos(w);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*S,d.y=t[R].y,d.z=t[R].x*P,s.push(d.x,d.y,d.z),u.x=x/r,u.y=R/(t.length-1),o.push(u.x,u.y);let M=l[3*R+0]*S,p=l[3*R+1],v=l[3*R+0]*P;h.push(M,p,v)}}for(let x=0;x<r;x++)for(let w=0;w<t.length-1;w++){let S=w+x*t.length,P=S,R=S+t.length,M=S+t.length+1,p=S+1;n.push(P,R,p),n.push(M,p,R)}this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(o,2)),this.setAttribute("normal",new He(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jp(t.points,t.segments,t.phiStart,t.phiLength)}},Km=class Kp extends vm{constructor(t=1,r=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,a,t,r),this.type="OctahedronGeometry",this.parameters={radius:t,detail:r}}static fromJSON(t){return new Kp(t.radius,t.detail)}},jr=class $p extends St{constructor(t=1,r=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:a};let n=t/2,s=r/2,o=Math.floor(i),l=Math.floor(a),h=o+1,c=l+1,d=t/o,u=r/l,m=[],_=[],y=[],g=[];for(let f=0;f<c;f++){let x=f*u-s;for(let w=0;w<h;w++){let S=w*d-n;_.push(S,-x,0),y.push(0,0,1),g.push(w/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let w=x+h*f,S=x+h*(f+1),P=x+1+h*(f+1),R=x+1+h*f;m.push(w,S,R),m.push(S,P,R)}this.setIndex(m),this.setAttribute("position",new He(_,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $p(t.width,t.height,t.widthSegments,t.heightSegments)}},$m=class Zp extends St{constructor(t=.5,r=1,i=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:r,thetaSegments:i,phiSegments:a,thetaStart:n,thetaLength:s},i=Math.max(3,i),a=Math.max(1,a);let o=[],l=[],h=[],c=[],d=t,u=(r-t)/a,m=new V,_=new ye;for(let y=0;y<=a;y++){for(let g=0;g<=i;g++){let f=n+g/i*s;m.x=d*Math.cos(f),m.y=d*Math.sin(f),l.push(m.x,m.y,m.z),h.push(0,0,1),_.x=(m.x/r+1)/2,_.y=(m.y/r+1)/2,c.push(_.x,_.y)}d+=u}for(let y=0;y<a;y++){let g=y*(i+1);for(let f=0;f<i;f++){let x=f+g,w=x,S=x+i+1,P=x+i+2,R=x+1;o.push(w,S,R),o.push(S,P,R)}}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zp(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Zm=class Qp extends St{constructor(t=new To([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),r=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:r};let i=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(n,3)),this.setAttribute("uv",new He(s,2));function h(c){let d=a.length/3,u=c.extractPoints(r),m=u.shape,_=u.holes;Ta.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,f=_.length;g<f;g++){let x=_[g];Ta.isClockWise(x)===!0&&(_[g]=x.reverse())}let y=Ta.triangulateShape(m,_);for(let g=0,f=_.length;g<f;g++){let x=_[g];m=m.concat(x)}for(let g=0,f=m.length;g<f;g++){let x=m[g];a.push(x.x,x.y,0),n.push(0,0,1),s.push(x.x,x.y)}for(let g=0,f=y.length;g<f;g++){let x=y[g],w=x[0]+d,S=x[1]+d,P=x[2]+d;i.push(w,S,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes;return Qm(r,t)}static fromJSON(t,r){let i=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=r[t.shapes[a]];i.push(s)}return new Qp(i,t.curveSegments)}};function Qm(e,t){if(t.shapes=[],Array.isArray(e))for(let r=0,i=e.length;r<i;r++){let a=e[r];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var qr=class ef extends St{constructor(t=1,r=32,i=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),h=0,c=[],d=new V,u=new V,m=[],_=[],y=[],g=[];for(let f=0;f<=i;f++){let x=[],w=f/i,S=s+w*o,P=t*Math.cos(S),R=Math.sqrt(t*t-P*P),M=0;f===0&&s===0?M=.5/r:f===i&&l===Math.PI&&(M=-.5/r);for(let p=0;p<=r;p++){let v=p/r,A=a+v*n;d.x=-R*Math.cos(A),d.y=P,d.z=R*Math.sin(A),_.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(v+M,1-w),x.push(h++)}c.push(x)}for(let f=0;f<i;f++)for(let x=0;x<r;x++){let w=c[f][x+1],S=c[f][x],P=c[f+1][x],R=c[f+1][x+1];(f!==0||s>0)&&m.push(w,S,R),(f!==i-1||l<Math.PI)&&m.push(S,P,R)}this.setIndex(m),this.setAttribute("position",new He(_,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ef(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},er=class tf extends St{constructor(t=1,r=.4,i=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:r,radialSegments:i,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},i=Math.floor(i),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=new V,m=new V,_=new V;for(let y=0;y<=i;y++){let g=s+y/i*o;for(let f=0;f<=a;f++){let x=f/a*n;m.x=(t+r*Math.cos(g))*Math.cos(x),m.y=(t+r*Math.cos(g))*Math.sin(x),m.z=r*Math.sin(g),h.push(m.x,m.y,m.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),_.subVectors(m,u).normalize(),c.push(_.x,_.y,_.z),d.push(f/a),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=a;g++){let f=(a+1)*y+g-1,x=(a+1)*(y-1)+g-1,w=(a+1)*(y-1)+g,S=(a+1)*y+g;l.push(f,x,S),l.push(x,w,S)}this.setIndex(l),this.setAttribute("position",new He(h,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Nu=class rf extends St{constructor(t=new bu(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),r=64,i=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:r,radius:i,radialSegments:a,closed:n};let s=t.computeFrenetFrames(r,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new V,l=new V,h=new ye,c=new V,d=[],u=[],m=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(m,2));function y(){for(let w=0;w<r;w++)g(w);g(n===!1?r:0),x(),f()}function g(w){c=t.getPointAt(w/r,c);let S=s.normals[w],P=s.binormals[w];for(let R=0;R<=a;R++){let M=R/a*Math.PI*2,p=Math.sin(M),v=-Math.cos(M);l.x=v*S.x+p*P.x,l.y=v*S.y+p*P.y,l.z=v*S.z+p*P.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,d.push(o.x,o.y,o.z)}}function f(){for(let w=1;w<=r;w++)for(let S=1;S<=a;S++){let P=(a+1)*(w-1)+(S-1),R=(a+1)*w+(S-1),M=(a+1)*w+S,p=(a+1)*(w-1)+S;_.push(P,R,p),_.push(R,M,p)}}function x(){for(let w=0;w<=r;w++)for(let S=0;S<=a;S++)h.x=w/r,h.y=S/a,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new rf(new Eo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function dn(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let a=e[r][i];if(Uu(a))a.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=a.clone();else if(Array.isArray(a))if(Uu(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[r][i]=n}else t[r][i]=a.slice();else t[r][i]=a}}return t}function wr(e){let t={};for(let r=0;r<e.length;r++){let i=dn(e[r]);for(let a in i)t[a]=i[a]}return t}function Uu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function eg(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function Du(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tt.workingColorSpace}var tg={clone:dn,merge:wr},rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rg,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dn(e.uniforms),this.uniformsGroups=eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let i=e.uniforms[r];switch(this.uniforms[r]={},i.type){case"t":this.uniforms[r].value=t[i.value]||null;break;case"c":this.uniforms[r].value=new et().setHex(i.value);break;case"v2":this.uniforms[r].value=new ye().fromArray(i.value);break;case"v3":this.uniforms[r].value=new V().fromArray(i.value);break;case"v4":this.uniforms[r].value=new Jt().fromArray(i.value);break;case"m3":this.uniforms[r].value=new gt().fromArray(i.value);break;case"m4":this.uniforms[r].value=new wt().fromArray(i.value);break;default:this.uniforms[r].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ag=class extends li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ct=class extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Iu=class extends ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},hs=class extends Vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ng=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sg=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pn(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function tc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cs=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],a=t[r-1];r:{e:{let n;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(a=i,i=t[++r],e<i)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(r=2,a=s);for(let o=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=a,a=t[--r-1],e>=a)break e}n=r,r=0;break t}break r}for(;r<n;){let s=r+n>>>1;e<t[s]?n=s:r=s+1}if(i=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=e*i;for(let n=0;n!==i;++n)t[n]=r[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},og=class extends cs{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:A0,endingEnd:A0}}intervalChanged_(e,t,r){let i=this.parameterPositions,a=e-2,n=e+1,s=i[a],o=i[n];if(s===void 0)switch(this.getSettings_().endingStart){case R0:a=e,s=2*t-r;break;case P0:a=i.length-2,s=t+i[a]-i[a+1];break;default:a=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case R0:n=e,o=2*r-t;break;case P0:n=1,o=r+i[1]-i[0];break;default:n=e-1,o=t}let l=(r-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(r-t)/(i-t),_=m*m,y=_*m,g=-d*y+2*d*_-d*m,f=(1+d)*y+(-1.5-2*d)*_+(-.5+d)*m+1,x=(-1-u)*y+(1.5+u)*_+.5*m,w=u*y-u*_;for(let S=0;S!==s;++S)a[S]=g*n[h+S]+f*n[l+S]+x*n[o+S]+w*n[c+S];return a}},lg=class extends cs{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(r-t)/(i-t),c=1-h;for(let d=0;d!==s;++d)a[d]=n[l+d]*c+n[o+d]*h;return a}},hg=class extends cs{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},cg=class extends cs{interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,c=this.outTangents;if(!h||!c){let m=(r-t)/(i-t),_=1-m;for(let y=0;y!==s;++y)a[y]=n[l+y]*_+n[o+y]*m;return a}let d=s*2,u=e-1;for(let m=0;m!==s;++m){let _=n[l+m],y=n[o+m],g=u*d+m*2,f=c[g],x=c[g+1],w=e*d+m*2,S=h[w],P=h[w+1],R=dg(r,t,f,S,i);a[m]=Ou(R,_,x,P,y)}return a}};function Ou(e,t,r,i,a){let n=1-e;return n*n*n*t+3*n*n*e*r+3*n*e*e*i+e*e*e*a}function ug(e,t,r,i,a){let n=1-e;return 3*n*n*(r-t)+6*n*e*(i-r)+3*e*e*(a-i)}function dg(e,t,r,i,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Ou(n,t,r,i,a)-e;if(Math.abs(o)<1e-10)break;let l=ug(n,t,r,i,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var vi=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pn(t,this.TimeBufferType),this.values=pn(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:pn(e.times,Array),values:pn(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i),tc(e.settings)&&(r.settings={inTangents:pn(e.settings.inTangents,Array),outTangents:pn(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new hg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new og(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case oh:t=this.InterpolantFactoryMethodLinear;break;case lh:t=this.InterpolantFactoryMethodSmooth;break;case T0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return at("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return oh;case this.InterpolantFactoryMethodSmooth:return lh;case this.InterpolantFactoryMethodBezier:return T0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e;tc(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,i=r.length,a=0,n=i-1;for(;a!==i&&r[a]<e;)++a;for(;n!==-1&&r[n]>t;)--n;if(++n,a!==0||n!==i){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=r.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){lt("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){lt("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(i!==void 0&&kf(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){lt("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===lh,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(i)o=!0;else{let c=s*r,d=c-r,u=c+r;for(let m=0;m!==r;++m){let _=t[c+m];if(_!==t[d+m]||_!==t[u+m]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*r,d=n*r;for(let u=0;u!==r;++u)t[d+u]=t[c+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*r,o=n*r,l=0;l!==r;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,tc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Fu(e,t){for(let r=0,i=e.length;r!==i;r+=2)e[r]*=t}vi.prototype.ValueTypeName="",vi.prototype.TimeBufferType=Float32Array,vi.prototype.ValueBufferType=Float32Array,vi.prototype.DefaultInterpolation=oh;var us=class extends vi{constructor(e,t,r){super(e,t,r)}};us.prototype.ValueTypeName="bool",us.prototype.ValueBufferType=Array,us.prototype.DefaultInterpolation=Hs,us.prototype.InterpolantFactoryMethodLinear=void 0,us.prototype.InterpolantFactoryMethodSmooth=void 0;var pg=class extends vi{constructor(e,t,r,i){super(e,t,r,i)}};pg.prototype.ValueTypeName="color";var fg=class extends vi{constructor(e,t,r,i){super(e,t,r,i)}};fg.prototype.ValueTypeName="number";var mg=class extends cs{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let h=l+s;l!==h;l+=4)vr.slerpFlat(a,0,n,l-s,n,l,o);return a}},zu=class extends vi{constructor(e,t,r,i){super(e,t,r,i)}InterpolantFactoryMethodLinear(e){return new mg(this.times,this.values,this.getValueSize(),e)}};zu.prototype.ValueTypeName="quaternion",zu.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends vi{constructor(e,t,r){super(e,t,r)}};ds.prototype.ValueTypeName="string",ds.prototype.ValueBufferType=Array,ds.prototype.DefaultInterpolation=Hs,ds.prototype.InterpolantFactoryMethodLinear=void 0,ds.prototype.InterpolantFactoryMethodSmooth=void 0;var gg=class extends vi{constructor(e,t,r,i){super(e,t,r,i)}};gg.prototype.ValueTypeName="vector";var vg=class{constructor(e,t,r){let i=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(h){s++,a===!1&&i.onStart!==void 0&&i.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,i.onProgress!==void 0&&i.onProgress(h,n,s),n===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],m=l[c+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_g=new vg,yg=class{constructor(e){this.manager=e!==void 0?e:_g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,a){r.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yg.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=class extends cr{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xg=class extends Po{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rc=new wt,Bu=new V,ku=new V,ic=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Ur,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bh,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,i){rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(rc,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=i?i.z/a.x:1,s=i?i.w/a.y:1,o=i?i.x/a.x:0,l=i?i.y/a.y:0;e.coordinateSystem===Gn||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Co=new V,Lo=new vr,_i=new V,Vu=class extends cr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Co,Lo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Lo,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Co,Lo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Lo,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},aa=new V,Hu=new ye,Gu=new ye,Cr=class extends Vu{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){aa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(aa.x,aa.y).multiplyScalar(-e/aa.z),aa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(aa.x,aa.y).multiplyScalar(-e/aa.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Gu),t.subVectors(Gu,Hu)}setViewOffset(e,t,r,i,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dh*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,a=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*i/o,t-=n.offsetY*r/l,i*=n.width/o,r*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mg=class extends ic{constructor(){super(new Cr(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,r=Ys*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(r!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=r,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Wu=class extends Po{constructor(e,t,r=0,i=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cr.DEFAULT_UP),this.updateMatrix(),this.target=new cr,this.distance=r,this.angle=i,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new Mg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Sg=class extends ic{constructor(){super(new Cr(90,1,.5,500)),this.isPointLightShadow=!0}},Xu=class extends Po{constructor(e,t,r=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new Sg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ac=class extends Vu{constructor(e=-1,t=1,r=1,i=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-e,n=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bg=class extends ic{constructor(){super(new ac(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wg=class extends Po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cr.DEFAULT_UP),this.updateMatrix(),this.target=new cr,this.shadow=new bg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Eg=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},fn=-90,mn=1,Tg=class extends cr{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Cr(fn,mn,e,t);i.layers=this.layers,this.add(i);let a=new Cr(fn,mn,e,t);a.layers=this.layers,this.add(a);let n=new Cr(fn,mn,e,t);n.layers=this.layers,this.add(n);let s=new Cr(fn,mn,e,t);s.layers=this.layers,this.add(s);let o=new Cr(fn,mn,e,t);o.layers=this.layers,this.add(o);let l=new Cr(fn,mn,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===pi)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Gn)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(r,1,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(r,2,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(r,3,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(r,4,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),r.texture.generateMipmaps=_,e.setRenderTarget(r,5,i),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=m,r.texture.needsPMREMUpdate=!0}},Ag=class extends Cr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},nc="\\[\\]\\.:\\/",Rg=new RegExp("["+nc+"]","g"),sc="[^"+nc+"]",Pg="[^"+nc.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",sc),Lg=/(WCOD+)?/.source.replace("WCOD",Pg),Ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),Dg=new RegExp("^"+Cg+Lg+Ng+Ug+"$"),Ig=["material","materials","bones","map"],Og=class{constructor(e,t,r){let i=r||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},jt=class On{constructor(t,r,i){this.path=r,this.parsedPath=i||On.parseTrackName(r),this.node=On.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new On.Composite(t,r,i):new On(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let r=Dg.exec(t);if(r===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);Ig.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[r++]=i[a]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,n=r.propertyIndex;if(t||(t=On.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=r.objectIndex;switch(i){case"materials":if(!t.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=r.nodeName;lt("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Og,jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray],jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ux=new Float32Array(1),Dx=class af{static{af.prototype.isMatrix2=!0}constructor(t,r,i,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,r,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,r=0){for(let i=0;i<4;i++)this.elements[i]=t[i+r];return this}set(t,r,i,a){let n=this.elements;return n[0]=t,n[2]=r,n[1]=i,n[3]=a,this}};function ju(e,t,r,i){let a=Fg(i);switch(r){case w0:return e*t;case Is:return e*t/a.components*a.byteLength;case Rl:return e*t/a.components*a.byteLength;case va:return e*t*2/a.components*a.byteLength;case Pl:return e*t*2/a.components*a.byteLength;case E0:return e*t*3/a.components*a.byteLength;case ti:return e*t*4/a.components*a.byteLength;case Cl:return e*t*4/a.components*a.byteLength;case Os:case Fs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case zs:case Bs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Dl:return Math.max(e,16)*Math.max(t,8)/4;case Ll:case Ul:return Math.max(e,8)*Math.max(t,8)/2;case Il:case Ol:case zl:case Bl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Fl:case ks:case kl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case eh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case th:case rh:case ih:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ah:case nh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Vs:case sh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function Fg(e){switch(e){case Ur:case x0:return{byteLength:1,components:1};case Vn:case M0:case di:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case ui:case El:case Wr:return{byteLength:4,components:1};case S0:case b0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}})),typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qu(){let e=null,t=!1,r=null,i=null;function a(n,s){i=e.requestAnimationFrame(a),r(n,s)}return{start:function(){t!==!0&&r!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function zg(e){let t=new WeakMap;function r(o,l){let h=o.array,c=o.usage,d=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let c=l.array,d=l.updateRanges;if(e.bindBuffer(h,o),d.length===0)e.bufferSubData(h,0,c);else{d.sort((m,_)=>m.start-_.start);let u=0;for(let m=1;m<d.length;m++){let _=d[u],y=d[m];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++u,d[u]=y)}d.length=u+1;for(let m=0,_=d.length;m<_;m++){let y=d[m];e.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,r(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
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
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,l1=`#define PI 3.141592653589793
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
} // validated`,h1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,c1=`vec3 transformedNormal = objectNormal;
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
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m1="gl_FragColor = linearToOutputTexel( gl_FragColor );",g1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T1=`#ifdef USE_GRADIENTMAP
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
}`,A1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,L1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,F1=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,z1=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,B1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V1=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J1=`#if defined( USE_POINTS_UV )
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
#endif`,K1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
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
#endif`,hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wv=`float getShadowMask() {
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
}`,Ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kv=`uniform sampler2D t2D;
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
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
}`,jv=`#if DEPTH_PACKING == 3200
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
}`,qv=`#define DISTANCE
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
}`,Yv=`#define DISTANCE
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`uniform float scale;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,e2=`uniform vec3 diffuse;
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
}`,t2=`#define LAMBERT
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
}`,r2=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,i2=`#define MATCAP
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
}`,a2=`#define MATCAP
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
}`,n2=`#define NORMAL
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
}`,s2=`#define NORMAL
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
}`,o2=`#define PHONG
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
}`,l2=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,h2=`#define STANDARD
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
}`,c2=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,u2=`#define TOON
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
}`,d2=`#define TOON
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
}`,p2=`uniform float size;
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
}`,f2=`uniform vec3 diffuse;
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
}`,m2=`#include <common>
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
}`,g2=`uniform vec3 color;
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
}`,v2=`uniform float rotation;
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
}`,_2=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Bg,alphahash_pars_fragment:kg,alphamap_fragment:Vg,alphamap_pars_fragment:Hg,alphatest_fragment:Gg,alphatest_pars_fragment:Wg,aomap_fragment:Xg,aomap_pars_fragment:jg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:Jg,beginnormal_vertex:Kg,bsdfs:$g,iridescence_fragment:Zg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:e1,clipping_planes_pars_fragment:t1,clipping_planes_pars_vertex:r1,clipping_planes_vertex:i1,color_fragment:a1,color_pars_fragment:n1,color_pars_vertex:s1,color_vertex:o1,common:l1,cube_uv_reflection_fragment:h1,defaultnormal_vertex:c1,displacementmap_pars_vertex:u1,displacementmap_vertex:d1,emissivemap_fragment:p1,emissivemap_pars_fragment:f1,colorspace_fragment:m1,colorspace_pars_fragment:g1,envmap_fragment:v1,envmap_common_pars_fragment:_1,envmap_pars_fragment:y1,envmap_pars_vertex:x1,envmap_physical_pars_fragment:L1,envmap_vertex:M1,fog_vertex:S1,fog_pars_vertex:b1,fog_fragment:w1,fog_pars_fragment:E1,gradientmap_pars_fragment:T1,lightmap_pars_fragment:A1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:P1,lights_pars_begin:C1,lights_toon_fragment:N1,lights_toon_pars_fragment:U1,lights_phong_fragment:D1,lights_phong_pars_fragment:I1,lights_physical_fragment:O1,lights_physical_pars_fragment:F1,lights_fragment_begin:z1,lights_fragment_maps:B1,lights_fragment_end:k1,lightprobes_pars_fragment:V1,logdepthbuf_fragment:H1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:W1,logdepthbuf_vertex:X1,map_fragment:j1,map_pars_fragment:q1,map_particle_fragment:Y1,map_particle_pars_fragment:J1,metalnessmap_fragment:K1,metalnessmap_pars_fragment:$1,morphinstance_vertex:Z1,morphcolor_vertex:Q1,morphnormal_vertex:ev,morphtarget_pars_vertex:tv,morphtarget_vertex:rv,normal_fragment_begin:iv,normal_fragment_maps:av,normal_pars_fragment:nv,normal_pars_vertex:sv,normal_vertex:ov,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:hv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:uv,iridescence_pars_fragment:dv,opaque_fragment:pv,packing:fv,premultiplied_alpha_fragment:mv,project_vertex:gv,dithering_fragment:vv,dithering_pars_fragment:_v,roughnessmap_fragment:yv,roughnessmap_pars_fragment:xv,shadowmap_pars_fragment:Mv,shadowmap_pars_vertex:Sv,shadowmap_vertex:bv,shadowmask_pars_fragment:wv,skinbase_vertex:Ev,skinning_pars_vertex:Tv,skinning_vertex:Av,skinnormal_vertex:Rv,specularmap_fragment:Pv,specularmap_pars_fragment:Cv,tonemapping_fragment:Lv,tonemapping_pars_fragment:Nv,transmission_fragment:Uv,transmission_pars_fragment:Dv,uv_pars_fragment:Iv,uv_pars_vertex:Ov,uv_vertex:Fv,worldpos_vertex:zv,background_vert:Bv,background_frag:kv,backgroundCube_vert:Vv,backgroundCube_frag:Hv,cube_vert:Gv,cube_frag:Wv,depth_vert:Xv,depth_frag:jv,distance_vert:qv,distance_frag:Yv,equirect_vert:Jv,equirect_frag:Kv,linedashed_vert:$v,linedashed_frag:Zv,meshbasic_vert:Qv,meshbasic_frag:e2,meshlambert_vert:t2,meshlambert_frag:r2,meshmatcap_vert:i2,meshmatcap_frag:a2,meshnormal_vert:n2,meshnormal_frag:s2,meshphong_vert:o2,meshphong_frag:l2,meshphysical_vert:h2,meshphysical_frag:c2,meshtoon_vert:u2,meshtoon_frag:d2,points_vert:p2,points_frag:f2,shadow_vert:m2,shadow_frag:g2,sprite_vert:v2,sprite_frag:_2},Ie={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},yi={basic:{uniforms:wr([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:wr([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:wr([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:wr([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:wr([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:wr([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:wr([Ie.points,Ie.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:wr([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:wr([Ie.common,Ie.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:wr([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:wr([Ie.sprite,Ie.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:wr([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:wr([Ie.lights,Ie.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};yi.physical={uniforms:wr([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var No={r:0,b:0,g:0},y2=new wt,Yu=new gt;Yu.set(-1,0,0,0,1,0,0,0,1);function x2(e,t,r,i,a,n){let s=new et(0),o=a===!0?0:1,l,h,c=null,d=0,u=null;function m(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){let S=x.backgroundBlurriness>0;w=t.get(w,S)}return w}function _(x){let w=!1,S=m(x);S===null?g(s,o):S&&S.isColor&&(g(S,1),w=!0);let P=e.xr.getEnvironmentBlendMode();P==="additive"?r.buffers.color.setClear(0,0,0,1,n):P==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,n),(e.autoClear||w)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(x,w){let S=m(w);S&&(S.isCubeTexture||S.mapping===Ns)?(h===void 0&&(h=new $e(new Gi(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:dn(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,R,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=S,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y2.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Yu),h.material.toneMapped=Tt.getTransfer(S.colorSpace)!==Ut,(c!==S||d!==S.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,c=S,d=S.version,u=e.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new $e(new jr(2,2),new li({name:"BackgroundMaterial",uniforms:dn(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:pa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(S.colorSpace)!==Ut,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||d!==S.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,c=S,d=S.version,u=e.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,w){x.getRGB(No,Du(e)),r.buffers.color.setClear(No.r,No.g,No.b,w,n)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,w=1){s.set(x),o=w,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(s,o)},render:_,addToRenderList:y,dispose:f}}function M2(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=u(null),n=a,s=!1;function o(T,C,O,N,B){let F=!1,z=d(T,N,O,C);n!==z&&(n=z,h(n.object)),F=m(T,N,O,B),F&&_(T,N,O,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(F||s)&&(s=!1,S(T,C,O,N),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function h(T){return e.bindVertexArray(T)}function c(T){return e.deleteVertexArray(T)}function d(T,C,O,N){let B=N.wireframe===!0,F=i[C.id];F===void 0&&(F={},i[C.id]=F);let z=T.isInstancedMesh===!0?T.id:0,j=F[z];j===void 0&&(j={},F[z]=j);let G=j[O.id];G===void 0&&(G={},j[O.id]=G);let K=G[B];return K===void 0&&(K=u(l()),G[B]=K),K}function u(T){let C=[],O=[],N=[];for(let B=0;B<r;B++)C[B]=0,O[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:N,object:T,attributes:{},index:null}}function m(T,C,O,N){let B=n.attributes,F=C.attributes,z=0,j=O.getAttributes();for(let G in j)if(j[G].location>=0){let K=B[G],ie=F[G];if(ie===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(ie=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(ie=T.instanceColor)),K===void 0||K.attribute!==ie||ie&&K.data!==ie.data)return!0;z++}return n.attributesNum!==z||n.index!==N}function _(T,C,O,N){let B={},F=C.attributes,z=0,j=O.getAttributes();for(let G in j)if(j[G].location>=0){let K=F[G];K===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(K=T.instanceColor));let ie={};ie.attribute=K,K&&K.data&&(ie.data=K.data),B[G]=ie,z++}n.attributes=B,n.attributesNum=z,n.index=N}function y(){let T=n.newAttributes;for(let C=0,O=T.length;C<O;C++)T[C]=0}function g(T){f(T,0)}function f(T,C){let O=n.newAttributes,N=n.enabledAttributes,B=n.attributeDivisors;O[T]=1,N[T]===0&&(e.enableVertexAttribArray(T),N[T]=1),B[T]!==C&&(e.vertexAttribDivisor(T,C),B[T]=C)}function x(){let T=n.newAttributes,C=n.enabledAttributes;for(let O=0,N=C.length;O<N;O++)C[O]!==T[O]&&(e.disableVertexAttribArray(O),C[O]=0)}function w(T,C,O,N,B,F,z){z===!0?e.vertexAttribIPointer(T,C,O,B,F):e.vertexAttribPointer(T,C,O,N,B,F)}function S(T,C,O,N){y();let B=N.attributes,F=O.getAttributes(),z=C.defaultAttributeValues;for(let j in F){let G=F[j];if(G.location>=0){let K=B[j];if(K===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(K=T.instanceColor)),K!==void 0){let ie=K.normalized,we=K.itemSize,Ae=t.get(K);if(Ae===void 0)continue;let Ke=Ae.buffer,Ze=Ae.type,de=Ae.bytesPerElement,ve=Ze===e.INT||Ze===e.UNSIGNED_INT||K.gpuType===El;if(K.isInterleavedBufferAttribute){let xe=K.data,Ve=xe.stride,Qe=K.offset;if(xe.isInstancedInterleavedBuffer){for(let Ce=0;Ce<G.locationSize;Ce++)f(G.location+Ce,xe.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)g(G.location+Ce);e.bindBuffer(e.ARRAY_BUFFER,Ke);for(let Ce=0;Ce<G.locationSize;Ce++)w(G.location+Ce,we/G.locationSize,Ze,ie,Ve*de,(Qe+we/G.locationSize*Ce)*de,ve)}else{if(K.isInstancedBufferAttribute){for(let xe=0;xe<G.locationSize;xe++)f(G.location+xe,K.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xe=0;xe<G.locationSize;xe++)g(G.location+xe);e.bindBuffer(e.ARRAY_BUFFER,Ke);for(let xe=0;xe<G.locationSize;xe++)w(G.location+xe,we/G.locationSize,Ze,ie,we*de,we/G.locationSize*xe*de,ve)}}else if(z!==void 0){let ie=z[j];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(G.location,ie);break;case 3:e.vertexAttrib3fv(G.location,ie);break;case 4:e.vertexAttrib4fv(G.location,ie);break;default:e.vertexAttrib1fv(G.location,ie)}}}}x()}function P(){v();for(let T in i){let C=i[T];for(let O in C){let N=C[O];for(let B in N){let F=N[B];for(let z in F)c(F[z].object),delete F[z];delete N[B]}}delete i[T]}}function R(T){if(i[T.id]===void 0)return;let C=i[T.id];for(let O in C){let N=C[O];for(let B in N){let F=N[B];for(let z in F)c(F[z].object),delete F[z];delete N[B]}}delete i[T.id]}function M(T){for(let C in i){let O=i[C];for(let N in O){let B=O[N];if(B[T.id]===void 0)continue;let F=B[T.id];for(let z in F)c(F[z].object),delete F[z];delete B[T.id]}}}function p(T){for(let C in i){let O=i[C],N=T.isInstancedMesh===!0?T.id:0,B=O[N];if(B!==void 0){for(let F in B){let z=B[F];for(let j in z)c(z[j].object),delete z[j];delete B[F]}delete O[N],Object.keys(O).length===0&&delete i[C]}}}function v(){A(),s=!0,n!==a&&(n=a,h(n.object))}function A(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:v,resetDefaultState:A,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:p,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function S2(e,t,r){let i;function a(l){i=l}function n(l,h){e.drawArrays(i,l,h),r.update(h,i,1)}function s(l,h,c){c!==0&&(e.drawArraysInstanced(i,l,h,c),r.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];r.update(d,i,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function b2(e,t,r,i){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(M){return!(M!==ti&&i.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let p=M===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Ur&&M!==Wr&&!p&&i.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=r.precision!==void 0?r.precision:"highp",c=l(h);c!==h&&(at("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=r.logarithmicDepthBuffer===!0,u=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control");r.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:S,maxSamples:P,samples:R}}function w2(e){let t=this,r=null,i=0,a=!1,n=!1,s=new ia,o=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||a;return a=u,i=d.length,m},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){r=c(d,u,0)},this.setState=function(d,u,m){let _=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,f=e.get(d);if(!a||_===null||_.length===0||n&&!g)n?c(null):h();else{let x=n?0:i,w=x*4,S=f.clippingState||null;l.value=S,S=c(_,u,w,m);for(let P=0;P!==w;++P)S[P]=r[P];f.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(d,u,m,_){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,_!==!0||g===null){let f=m+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let w=0,S=m;w!==y;++w,S+=4)s.copy(d[w]).applyMatrix4(x,o),s.normal.toArray(g,S),g[S+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var gn=4,E2=6,T2=20,A2=256,ps=new ac,Ju=new et,oc=null,lc=0,hc=0,cc=!1,R2=new V,Aa=new V,uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,r=.1,i=100,a={}){let{size:n=256,position:s=R2}=a;oc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,r,i,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(oc,lc,hc),this._renderer.xr.enabled=cc,e.scissorTest=!1,vn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fa||e.mapping===Ga?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:fr,minFilter:fr,generateMipmaps:!1,type:di,format:ti,colorSpace:Ws,depthBuffer:!1},i=Ku(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ku(e,t,r);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=P2(a)),this._blurMaterial=L2(a,e,t),this._ggxMaterial=C2(a,e,t)}return i}_compileMaterial(e){let t=new $e(new St,e);this._renderer.compile(t,ps)}_sceneToCubeUV(e,t,r,i,a){let n=new Cr(90,1,t,r),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,c=l.toneMapping;l.getClearColor(Ju),l.toneMapping=hi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new Gi,new oi({name:"PMREM.Background",side:Sr,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,u=d.material,m=!1,_=e.background;_?_.isColor&&(u.color.copy(_),e.background=null,m=!0):(u.color.copy(Ju),m=!0);for(let y=0;y<6;y++){let g=y%3;g===0?(n.up.set(0,s[y],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[y],a.y,a.z)):g===1?(n.up.set(0,0,s[y]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[y],a.z)):(n.up.set(0,s[y],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[y]));let f=this._cubeSize;vn(i,g*f,y>2?f:0,f,f),l.setRenderTarget(i),m&&l.render(d,n),l.render(e,n)}l.toneMapping=c,l.autoClear=h,e.background=_}_textureToCubeUV(e,t){let r=this._renderer,i=e.mapping===fa||e.mapping===Ga;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());let a=i?this._cubemapMaterial:this._equirectMaterial,n=this._lodMeshes[0];n.material=a;let s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;vn(t,0,0,3*o,2*o),r.setRenderTarget(t),r.render(n,ps)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let a=1;a<i;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=r}_applyGGXFilter(e,t,r){let i=this._renderer,a=this._pingPongRenderTarget,n=this._ggxMaterial,s=this._lodMeshes[r];s.material=n;let o=n.uniforms,l=r/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),c=Math.sqrt(l*l-h*h),d=l*1.25,u=c*d,{_lodMax:m}=this,_=this._sizeLods[r],y=3*_*(r>m-gn?r-m+gn:0),g=4*(this._cubeSize-_);o.envMap.value=e.texture,o.roughness.value=u,o.mipInt.value=m-t,vn(a,y,g,3*_,2*_),i.setRenderTarget(a),i.render(s,ps),o.envMap.value=a.texture,o.roughness.value=0,o.mipInt.value=m-r,vn(e,y,g,3*_,2*_),i.setRenderTarget(e),i.render(s,ps)}_blur(e,t,r,i){let a=this._pingPongRenderTarget,n=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,r,n),this._blurPass(a,e,r,r,n)}_blurPass(e,t,r,i,a){let n=this._renderer,s=this._blurMaterial,o=this._lodMeshes[i];o.material=s;let l=s.uniforms;l.envMap.value=e.texture,l.sigma.value=a,l.mipInt.value=this._lodMax-r;let h=this._sizeLods[i],c=3*h*(i>this._lodMax-gn?i-this._lodMax+gn:0),d=4*(this._cubeSize-h);vn(t,c,d,3*h,2*h),n.setRenderTarget(t),n.render(o,ps)}};function P2(e){let t=[],r=[],i=e,a=e-gn+1+E2;for(let n=0;n<a;n++){let s=Math.pow(2,i);t.push(s);let o=1/(s-2),l=-o,h=1+o,c=[l,l,h,l,h,h,l,l,h,h,l,h],d=6,u=6,m=3,_=new Float32Array(m*u*d),y=new Float32Array(m*u*d);for(let f=0;f<d;f++){let x=f%3*2/3-1,w=f>2?0:-1,S=[x,w,0,x+2/3,w,0,x+2/3,w+1,0,x,w,0,x+2/3,w+1,0,x,w+1,0];_.set(S,m*u*f);for(let P=0;P<u;P++){let R=c[P*2]*2-1,M=c[P*2+1]*2-1;f===0?Aa.set(1,M,R):f===1?Aa.set(-R,1,-M):f===2?Aa.set(-R,M,1):f===3?Aa.set(-1,M,-R):f===4?Aa.set(-R,-1,M):Aa.set(R,M,-1),Aa.toArray(y,(f*u+P)*m)}}let g=new St;g.setAttribute("position",new si(_,m)),g.setAttribute("outputDirection",new si(y,m)),r.push(new $e(g,null)),i>gn&&i--}return{lodMeshes:r,sizeLods:t}}function Ku(e,t,r){let i=new ri(e,t,r);return i.texture.mapping=Ns,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vn(e,t,r,i,a){e.viewport.set(t,r,i,a),e.scissor.set(t,r,i,a)}function C2(e,t,r){return new li({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:A2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Uo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function L2(e,t,r){return new li({name:"SphericalGaussianBlur",defines:{SAMPLES:T2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Uo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function $u(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Zu(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Uo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Qu=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new pu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gi(5,5,5),a=new li({name:"CubemapFromEquirect",uniforms:dn(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Sr,blending:Li});a.uniforms.tEquirect.value=t;let n=new $e(i,a),s=t.minFilter;return t.minFilter===ma&&(t.minFilter=fr),new Tg(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,r=!0,i=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(a)}};function N2(e){let t=new WeakMap,r=new WeakMap,i=null;function a(u,m=!1){return u==null?null:m?s(u):n(u)}function n(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ml||m===Sl)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new Qu(_.height);return y.fromEquirectangularTexture(e,u),t.set(u,y),u.addEventListener("dispose",h),o(y.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){let m=u.mapping,_=m===Ml||m===Sl,y=m===fa||m===Ga;if(_||y){let g=r.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new uc(e)),g=_?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,r.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return _&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new uc(e)),g=_?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,r.set(u,g),u.addEventListener("dispose",c),g.texture):null}}}return u}function o(u,m){return m===Ml?u.mapping=fa:m===Sl&&(u.mapping=Ga),u}function l(u){let m=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&m++;return m===_}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=r.get(m);_!==void 0&&(r.delete(m),_.dispose())}function d(){t=new WeakMap,r=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function U2(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let a=r(i);return a===null&&Xa("WebGLRenderer: "+i+" extension not supported."),a}}}function D2(e,t,r,i){let a={},n=new WeakMap;function s(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let _ in u.attributes)t.remove(u.attributes[_]);u.removeEventListener("dispose",s),delete a[u.id];let m=n.get(u);m&&(t.remove(m),n.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,r.memory.geometries--}function o(d,u){return a[u.id]===!0||(u.addEventListener("dispose",s),a[u.id]=!0,r.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function h(d){let u=[],m=d.index,_=d.attributes.position,y=0;if(_===void 0)return;if(m!==null){let x=m.array;y=m.version;for(let w=0,S=x.length;w<S;w+=3){let P=x[w+0],R=x[w+1],M=x[w+2];u.push(P,R,R,M,M,P)}}else{let x=_.array;y=_.version;for(let w=0,S=x.length/3-1;w<S;w+=3){let P=w+0,R=w+1,M=w+2;u.push(P,R,R,M,M,P)}}let g=new(_.count>=65535?K0:J0)(u,1);g.version=y;let f=n.get(d);f&&t.remove(f),n.set(d,g)}function c(d){let u=n.get(d);if(u){let m=d.index;m!==null&&u.version<m.version&&h(d)}else h(d);return n.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function I2(e,t,r){let i;function a(d){i=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,u){e.drawElements(i,u,n,d*s),r.update(u,i,1)}function h(d,u,m){m!==0&&(e.drawElementsInstanced(i,u,n,d*s,m),r.update(u,i,m))}function c(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,n,d,0,m);let _=0;for(let y=0;y<m;y++)_+=u[y];r.update(_,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function O2(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(n/3);break;case e.LINES:r.lines+=o*(n/2);break;case e.LINE_STRIP:r.lines+=o*(n-1);break;case e.LINE_LOOP:r.lines+=o*n;break;case e.POINTS:r.points+=o*n;break;default:lt("WebGLInfo: Unknown draw mode:",s);break}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:a,update:i}}function F2(e,t,r){let i=new WeakMap,a=new Jt;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let m=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",m)};u!==void 0&&u.texture.dispose();let _=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;_===!0&&(S=1),y===!0&&(S=2),g===!0&&(S=3);let P=o.attributes.position.count*S,R=1;P>t.maxTextureSize&&(R=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let M=new Float32Array(P*R*4*d),p=new F0(M,P,R,d);p.type=Wr,p.needsUpdate=!0;let v=S*4;for(let A=0;A<d;A++){let T=f[A],C=x[A],O=w[A],N=P*R*4*A;for(let B=0;B<T.count;B++){let F=B*v;_===!0&&(a.fromBufferAttribute(T,B),M[N+F+0]=a.x,M[N+F+1]=a.y,M[N+F+2]=a.z,M[N+F+3]=0),y===!0&&(a.fromBufferAttribute(C,B),M[N+F+4]=a.x,M[N+F+5]=a.y,M[N+F+6]=a.z,M[N+F+7]=0),g===!0&&(a.fromBufferAttribute(O,B),M[N+F+8]=a.x,M[N+F+9]=a.y,M[N+F+10]=a.z,M[N+F+11]=O.itemSize===4?a.w:1)}}u={count:d,texture:p,size:new ye(P,R)},i.set(o,u),o.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let m=0;for(let y=0;y<h.length;y++)m+=h[y];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function z2(e,t,r,i,a){let n=new WeakMap;function s(h){let c=a.render.frame,d=h.geometry,u=t.get(h,d);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==c&&(r.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&r.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let m=h.skeleton;n.get(m)!==c&&(m.update(),n.set(m,c))}return u}function o(){n=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),r.remove(c.instanceMatrix),c.instanceColor!==null&&r.remove(c.instanceColor)}return{update:s,dispose:o}}var B2={[p0]:"LINEAR_TONE_MAPPING",[f0]:"REINHARD_TONE_MAPPING",[m0]:"CINEON_TONE_MAPPING",[xl]:"ACES_FILMIC_TONE_MAPPING",[v0]:"AGX_TONE_MAPPING",[_0]:"NEUTRAL_TONE_MAPPING",[g0]:"CUSTOM_TONE_MAPPING"};function k2(e,t,r,i,a,n){let s=new ri(t,r,{type:e,depthBuffer:a,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=new St;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let c=new ag({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(h,c),u=new ac(-1,1,1,-1,0,1),m=null,_=null,y=!1,g,f=null,x=[],w=!1;this.setSize=function(S,P){s.setSize(S,P),o!==null&&o.setSize(S,P),l!==null&&l.setSize(S,P);for(let R=0;R<x.length;R++){let M=x[R];M.setSize&&M.setSize(S,P)}},this.setEffects=function(S){x=S,w=x.length>0&&x[0].isRenderPass===!0;let P=s.width,R=s.height;x.length>0&&o===null&&(o=new ri(P,R,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new ri(P,R,{type:di,depthBuffer:!1,stencilBuffer:!1}));for(let M=0;M<x.length;M++){let p=x[M];p.setSize&&p.setSize(P,R)}},this.begin=function(S,P){if(y||S.toneMapping===hi&&x.length===0)return!1;if(f=P,P!==null){let R=P.width,M=P.height;(s.width!==R||s.height!==M)&&this.setSize(R,M)}return w===!1&&S.setRenderTarget(s),g=S.toneMapping,S.toneMapping=hi,!0},this.hasRenderPass=function(){return w},this.end=function(S,P){S.toneMapping=g,y=!0;let R=s,M=o;for(let p=0;p<x.length;p++){let v=x[p];v.enabled!==!1&&(v.render(S,M,R,P),v.needsSwap!==!1&&(R=M,M=M===o?l:o))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,c.defines={},Tt.getTransfer(m)===Ut&&(c.defines.SRGB_TRANSFER="");let p=B2[_];p&&(c.defines[p]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(f),S.render(d,u),f=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),c.dispose()}}var ed=new Pr,dc=new ts(1,1),td=new F0,rd=new Kf,id=new pu,ad=[],nd=[],sd=new Float32Array(16),od=new Float32Array(9),ld=new Float32Array(4);function _n(e,t,r){let i=e[0];if(i<=0||i>0)return e;let a=t*r,n=ad[a];if(n===void 0&&(n=new Float32Array(a),ad[a]=n),t!==0){i.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(n,o)}return n}function ar(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function nr(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function Do(e,t){let r=nd[t];r===void 0&&(r=new Int32Array(t),nd[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function V2(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function H2(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(ar(r,t))return;e.uniform2fv(this.addr,t),nr(r,t)}}function G2(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(ar(r,t))return;e.uniform3fv(this.addr,t),nr(r,t)}}function W2(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(ar(r,t))return;e.uniform4fv(this.addr,t),nr(r,t)}}function X2(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(ar(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),nr(r,t)}else{if(ar(r,i))return;ld.set(i),e.uniformMatrix2fv(this.addr,!1,ld),nr(r,i)}}function j2(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(ar(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),nr(r,t)}else{if(ar(r,i))return;od.set(i),e.uniformMatrix3fv(this.addr,!1,od),nr(r,i)}}function q2(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(ar(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),nr(r,t)}else{if(ar(r,i))return;sd.set(i),e.uniformMatrix4fv(this.addr,!1,sd),nr(r,i)}}function Y2(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function J2(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(ar(r,t))return;e.uniform2iv(this.addr,t),nr(r,t)}}function K2(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(ar(r,t))return;e.uniform3iv(this.addr,t),nr(r,t)}}function $2(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(ar(r,t))return;e.uniform4iv(this.addr,t),nr(r,t)}}function Z2(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function Q2(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(ar(r,t))return;e.uniform2uiv(this.addr,t),nr(r,t)}}function e_(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(ar(r,t))return;e.uniform3uiv(this.addr,t),nr(r,t)}}function t_(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(ar(r,t))return;e.uniform4uiv(this.addr,t),nr(r,t)}}function r_(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(dc.compareFunction=r.isReversedDepthBuffer()?uh:ch,n=dc):n=ed,r.setTexture2D(t||n,a)}function i_(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(t||rd,a)}function a_(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTextureCube(t||id,a)}function n_(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(t||td,a)}function s_(e){switch(e){case 5126:return V2;case 35664:return H2;case 35665:return G2;case 35666:return W2;case 35674:return X2;case 35675:return j2;case 35676:return q2;case 5124:case 35670:return Y2;case 35667:case 35671:return J2;case 35668:case 35672:return K2;case 35669:case 35673:return $2;case 5125:return Z2;case 36294:return Q2;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return n_}}function o_(e,t){e.uniform1fv(this.addr,t)}function l_(e,t){let r=_n(t,this.size,2);e.uniform2fv(this.addr,r)}function h_(e,t){let r=_n(t,this.size,3);e.uniform3fv(this.addr,r)}function c_(e,t){let r=_n(t,this.size,4);e.uniform4fv(this.addr,r)}function u_(e,t){let r=_n(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function d_(e,t){let r=_n(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function p_(e,t){let r=_n(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function f_(e,t){e.uniform1iv(this.addr,t)}function m_(e,t){e.uniform2iv(this.addr,t)}function g_(e,t){e.uniform3iv(this.addr,t)}function v_(e,t){e.uniform4iv(this.addr,t)}function __(e,t){e.uniform1uiv(this.addr,t)}function y_(e,t){e.uniform2uiv(this.addr,t)}function x_(e,t){e.uniform3uiv(this.addr,t)}function M_(e,t){e.uniform4uiv(this.addr,t)}function S_(e,t,r){let i=this.cache,a=t.length,n=Do(r,a);ar(i,n)||(e.uniform1iv(this.addr,n),nr(i,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=dc:s=ed;for(let o=0;o!==a;++o)r.setTexture2D(t[o]||s,n[o])}function b_(e,t,r){let i=this.cache,a=t.length,n=Do(r,a);ar(i,n)||(e.uniform1iv(this.addr,n),nr(i,n));for(let s=0;s!==a;++s)r.setTexture3D(t[s]||rd,n[s])}function w_(e,t,r){let i=this.cache,a=t.length,n=Do(r,a);ar(i,n)||(e.uniform1iv(this.addr,n),nr(i,n));for(let s=0;s!==a;++s)r.setTextureCube(t[s]||id,n[s])}function E_(e,t,r){let i=this.cache,a=t.length,n=Do(r,a);ar(i,n)||(e.uniform1iv(this.addr,n),nr(i,n));for(let s=0;s!==a;++s)r.setTexture2DArray(t[s]||td,n[s])}function T_(e){switch(e){case 5126:return o_;case 35664:return l_;case 35665:return h_;case 35666:return c_;case 35674:return u_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return f_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return v_;case 5125:return __;case 36294:return y_;case 36295:return x_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return E_}}var A_=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=s_(t.type)}},R_=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T_(t.type)}},P_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let a=0,n=i.length;a!==n;++a){let s=i[a];s.setValue(e,t[s.id],r)}}},pc=/(\w+)(\])?(\[|\.)?/g;function hd(e,t){e.seq.push(t),e.map[t.id]=t}function C_(e,t,r){let i=e.name,a=i.length;for(pc.lastIndex=0;;){let n=pc.exec(i),s=pc.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){hd(r,h===void 0?new A_(o,e,t):new R_(o,e,t));break}else{let c=r.map[o];c===void 0&&(c=new P_(o),hd(r,c)),r=c}}}var Io=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);C_(s,o,this)}let i=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(n):a.push(n);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,r,i){let a=this.map[t];a!==void 0&&a.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,a=e.length;i!==a;++i){let n=e[i];n.id in t&&r.push(n)}return r}};function cd(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var L_=37297,N_=0;function U_(e,t){let r=e.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let s=a;s<n;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var ud=new gt;function D_(e){Tt._getMatrix(ud,Tt.workingColorSpace,e);let t=`mat3( ${ud.elements.map(r=>r.toFixed(4))} )`;switch(Tt.getTransfer(e)){case Xs:return[t,"LinearTransferOETF"];case Ut:return[t,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function dd(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return r.toUpperCase()+`

`+a+`

`+U_(e.getShaderSource(t),s)}else return a}function I_(e,t){let r=D_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}var O_={[p0]:"Linear",[f0]:"Reinhard",[m0]:"Cineon",[xl]:"ACESFilmic",[v0]:"AgX",[_0]:"Neutral",[g0]:"Custom"};function F_(e,t){let r=O_[t];return r===void 0?(at("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var Oo=new V;function z_(){Tt.getLuminanceCoefficients(Oo);let e=Oo.x.toFixed(4),t=Oo.y.toFixed(4),r=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function k_(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function V_(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),r[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function fs(e){return e!==""}function pd(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(e){return e.replace(H_,W_)}var G_=new Map;function W_(e,t){let r=vt[t];if(r===void 0){let i=G_.get(t);if(i!==void 0)r=vt[i],at('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return fc(r)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(e){return e.replace(X_,j_)}function j_(e,t,r,i){let a="";for(let n=parseInt(t);n<parseInt(r);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function gd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var q_={[Fn]:"SHADOWMAP_TYPE_PCF",[zn]:"SHADOWMAP_TYPE_VSM"};function Y_(e){return q_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J_={[fa]:"ENVMAP_TYPE_CUBE",[Ga]:"ENVMAP_TYPE_CUBE",[Ns]:"ENVMAP_TYPE_CUBE_UV"};function K_(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":J_[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var $_={[Ga]:"ENVMAP_MODE_REFRACTION"};function Z_(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q_={[yl]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function ey(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Q_[e.combine]||"ENVMAP_BLENDING_NONE"}function ty(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,r),112)),texelHeight:i,maxMip:r}}function ry(e,t,r,i){let a=e.getContext(),n=r.defines,s=r.vertexShader,o=r.fragmentShader,l=Y_(r),h=K_(r),c=Z_(r),d=ey(r),u=ty(r),m=B_(r),_=k_(n),y=a.createProgram(),g,f,x=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(g=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_].filter(fs).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_].filter(fs).join(`
`),f.length>0&&(f+=`
`)):(g=[gd(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexNormals?"#define HAS_NORMAL":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),f=[gd(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,_,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.envMap?"#define "+c:"",r.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.retroreflection?"#define USE_RETROREFLECTION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas||r.batchingColor?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==hi?"#define TONE_MAPPING":"",r.toneMapping!==hi?vt.tonemapping_pars_fragment:"",r.toneMapping!==hi?F_("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,I_("linearToOutputTexel",r.outputColorSpace),z_(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(fs).join(`
`)),s=fc(s),s=pd(s,r),s=fd(s,r),o=fc(o),o=pd(o,r),o=fd(o,r),s=md(s),o=md(o),r.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",r.glslVersion===L0?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===L0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=x+g+s,S=x+f+o,P=cd(a,a.VERTEX_SHADER,w),R=cd(a,a.FRAGMENT_SHADER,S);a.attachShader(y,P),a.attachShader(y,R),r.index0AttributeName!==void 0?a.bindAttribLocation(y,0,r.index0AttributeName):r.hasPositionAttribute===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function M(T){if(e.debug.checkShaderErrors){let C=a.getProgramInfoLog(y)||"",O=a.getShaderInfoLog(P)||"",N=a.getShaderInfoLog(R)||"",B=C.trim(),F=O.trim(),z=N.trim(),j=!0,G=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(j=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,y,P,R);else{let K=dd(a,P,"vertex"),ie=dd(a,R,"fragment");lt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+K+`
`+ie)}else B!==""?at("WebGLProgram: Program Info Log:",B):(F===""||z==="")&&(G=!1);G&&(T.diagnostics={runnable:j,programLog:B,vertexShader:{log:F,prefix:g},fragmentShader:{log:z,prefix:f}})}a.deleteShader(P),a.deleteShader(R),p=new Io(a,y),v=V_(a,y)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let A=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(y,L_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=N_++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=R,this}var iy=0,ay=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(r)===!1&&(i.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new ny(e),t.set(e,r)),r}},ny=class{constructor(e){this.id=iy++,this.code=e,this.usedTimes=0}};function sy(e){return e===va||e===ks||e===Vs}function oy(e,t,r,i,a,n){let s=new k0,o=new ay,l=new Set,h=[],c=new Map,d=i.logarithmicDepthBuffer,u=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(p){return l.add(p),p===0?"uv":`uv${p}`}function y(p,v,A,T,C,O){let N=T.fog,B=C.geometry,F=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,j=t.get(p.envMap||F,z),G=j&&j.mapping===Ns?j.image.height:null,K=m[p.type];p.precision!==null&&(u=i.getMaxPrecision(p.precision),u!==p.precision&&at("WebGLProgram.getParameters:",p.precision,"not supported, using",u,"instead."));let ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,we=ie!==void 0?ie.length:0,Ae=0;B.morphAttributes.position!==void 0&&(Ae=1),B.morphAttributes.normal!==void 0&&(Ae=2),B.morphAttributes.color!==void 0&&(Ae=3);let Ke,Ze,de,ve;if(K){let lr=yi[K];Ke=lr.vertexShader,Ze=lr.fragmentShader}else{Ke=p.vertexShader,Ze=p.fragmentShader;let lr=o.getVertexShaderStage(p),Nt=o.getFragmentShaderStage(p);o.update(p,lr,Nt),de=lr.id,ve=Nt.id}let xe=e.getRenderTarget(),Ve=e.state.buffers.depth.getReversed(),Qe=C.isInstancedMesh===!0,Ce=C.isBatchedMesh===!0,dt=!!p.map,ne=!!p.matcap,ge=!!j,I=!!p.aoMap,re=!!p.lightMap,$=!!p.bumpMap&&p.wireframe===!1,oe=!!p.normalMap,D=!!p.displacementMap,Y=!!p.emissiveMap,q=!!p.metalnessMap,L=!!p.roughnessMap,he=p.anisotropy>0,ue=p.clearcoat>0,pe=p.dispersion>0,E=p.retroreflectivity>0,b=p.iridescence>0,k=p.sheen>0,J=p.transmission>0,le=he&&!!p.anisotropyMap,_e=ue&&!!p.clearcoatMap,be=ue&&!!p.clearcoatNormalMap,Q=ue&&!!p.clearcoatRoughnessMap,Ee=b&&!!p.iridescenceMap,Re=b&&!!p.iridescenceThicknessMap,Oe=k&&!!p.sheenColorMap,fe=k&&!!p.sheenRoughnessMap,De=!!p.specularMap,je=!!p.specularColorMap,rt=!!p.specularIntensityMap,yt=J&&!!p.transmissionMap,ee=J&&!!p.thicknessMap,me=!!p.gradientMap,Se=!!p.alphaMap,ke=p.alphaTest>0,qe=!!p.alphaHash,Te=!!p.extensions,Be=hi;p.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Be=e.toneMapping);let ht={shaderID:K,shaderType:p.type,shaderName:p.name,vertexShader:Ke,fragmentShader:Ze,defines:p.defines,customVertexShaderID:de,customFragmentShaderID:ve,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:u,batching:Ce,batchingColor:Ce&&C._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&C.instanceColor!==null,instancingMorph:Qe&&C.morphTexture!==null,outputColorSpace:xe===null?e.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:dt,matcap:ne,envMap:ge,envMapMode:ge&&j.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:re,bumpMap:$,normalMap:oe,displacementMap:D,emissiveMap:Y,normalMapObjectSpace:oe&&p.normalMapType===Lf,normalMapTangentSpace:oe&&p.normalMapType===Gs,packedNormalMap:oe&&p.normalMapType===Gs&&sy(p.normalMap.format),metalnessMap:q,roughnessMap:L,anisotropy:he,anisotropyMap:le,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:be,clearcoatRoughnessMap:Q,dispersion:pe,retroreflection:E,iridescence:b,iridescenceMap:Ee,iridescenceThicknessMap:Re,sheen:k,sheenColorMap:Oe,sheenRoughnessMap:fe,specularMap:De,specularColorMap:je,specularIntensityMap:rt,transmission:J,transmissionMap:yt,thicknessMap:ee,gradientMap:me,opaque:p.transparent===!1&&p.blending===Bn&&p.alphaToCoverage===!1,alphaMap:Se,alphaTest:ke,alphaHash:qe,combine:p.combine,mapUv:dt&&_(p.map.channel),aoMapUv:I&&_(p.aoMap.channel),lightMapUv:re&&_(p.lightMap.channel),bumpMapUv:$&&_(p.bumpMap.channel),normalMapUv:oe&&_(p.normalMap.channel),displacementMapUv:D&&_(p.displacementMap.channel),emissiveMapUv:Y&&_(p.emissiveMap.channel),metalnessMapUv:q&&_(p.metalnessMap.channel),roughnessMapUv:L&&_(p.roughnessMap.channel),anisotropyMapUv:le&&_(p.anisotropyMap.channel),clearcoatMapUv:_e&&_(p.clearcoatMap.channel),clearcoatNormalMapUv:be&&_(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(p.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&_(p.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&_(p.sheenColorMap.channel),sheenRoughnessMapUv:fe&&_(p.sheenRoughnessMap.channel),specularMapUv:De&&_(p.specularMap.channel),specularColorMapUv:je&&_(p.specularColorMap.channel),specularIntensityMapUv:rt&&_(p.specularIntensityMap.channel),transmissionMapUv:yt&&_(p.transmissionMap.channel),thicknessMapUv:ee&&_(p.thicknessMap.channel),alphaMapUv:Se&&_(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(oe||he),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(dt||Se),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&oe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ve,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ae,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:Be,decodeVideoTexture:dt&&p.map.isVideoTexture===!0&&Tt.getTransfer(p.map.colorSpace)===Ut,decodeVideoTextureEmissive:Y&&p.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(p.emissiveMap.colorSpace)===Ut,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===pt,flipSided:p.side===Sr,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Te&&p.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&p.extensions.multiDraw===!0||Ce)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function g(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let A in p.defines)v.push(A),v.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(f(v,p),x(v,p),v.push(e.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()}function f(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapCubeUVHeight),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.morphAttributeCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbes),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function x(p,v){s.disableAll(),v.instancing&&s.enable(0),v.instancingColor&&s.enable(1),v.instancingMorph&&s.enable(2),v.matcap&&s.enable(3),v.envMap&&s.enable(4),v.normalMapObjectSpace&&s.enable(5),v.normalMapTangentSpace&&s.enable(6),v.clearcoat&&s.enable(7),v.iridescence&&s.enable(8),v.alphaTest&&s.enable(9),v.vertexColors&&s.enable(10),v.vertexAlphas&&s.enable(11),v.vertexUv1s&&s.enable(12),v.vertexUv2s&&s.enable(13),v.vertexUv3s&&s.enable(14),v.vertexTangents&&s.enable(15),v.anisotropy&&s.enable(16),v.alphaHash&&s.enable(17),v.batching&&s.enable(18),v.dispersion&&s.enable(19),v.retroreflection&&s.enable(24),v.batchingColor&&s.enable(20),v.gradientMap&&s.enable(21),v.packedNormalMap&&s.enable(22),v.vertexNormals&&s.enable(23),p.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),v.numLightProbeGrids>0&&s.enable(22),v.hasPositionAttribute&&s.enable(23),p.push(s.mask)}function w(p){let v=m[p.type],A;if(v){let T=yi[v];A=tg.clone(T.uniforms)}else A=p.uniforms;return A}function S(p,v){let A=c.get(v);return A!==void 0?++A.usedTimes:(A=new ry(e,v,p,a),h.push(A),c.set(v,A)),A}function P(p){if(--p.usedTimes===0){let v=h.indexOf(p);h[v]=h[h.length-1],h.pop(),c.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function M(){o.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:w,acquireProgram:S,releaseProgram:P,releaseShaderCache:R,programs:h,dispose:M}}function ly(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:r,remove:i,update:a,dispose:n}}function hy(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function vd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function _d(){let e=[],t=0,r=[],i=[],a=[];function n(){t=0,r.length=0,i.length=0,a.length=0}function s(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,_,y,g,f){let x=e[t];return x===void 0?(x={id:u.id,object:u,geometry:m,material:_,materialVariant:s(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:f},e[t]=x):(x.id=u.id,x.object=u,x.geometry=m,x.material=_,x.materialVariant=s(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=g,x.group=f),t++,x}function l(u,m,_,y,g,f,x){x.reversedDepth===!0&&(g=-g);let w=o(u,m,_,y,g,f);_.transmission>0?i.push(w):_.transparent===!0?a.push(w):r.push(w)}function h(u,m,_,y,g,f){let x=o(u,m,_,y,g,f);_.transmission>0?i.unshift(x):_.transparent===!0?a.unshift(x):r.unshift(x)}function c(u,m){r.length>1&&r.sort(u||hy),i.length>1&&i.sort(m||vd),a.length>1&&a.sort(m||vd)}function d(){for(let u=t,m=e.length;u<m;u++){let _=e[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:r,transmissive:i,transparent:a,init:n,push:l,unshift:h,finish:d,sort:c}}function cy(){let e=new WeakMap;function t(i,a){let n=e.get(i),s;return n===void 0?(s=new _d,e.set(i,[s])):a>=n.length?(s=new _d,n.push(s)):s=n[a],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function uy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={direction:new V,color:new et};break;case"SpotLight":r={position:new V,direction:new V,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new V,color:new et,distance:0,decay:0};break;case"HemisphereLight":r={direction:new V,skyColor:new et,groundColor:new et};break;case"RectAreaLight":r={color:new et,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=r,r}}}function dy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"SunLight":case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var py=0;function fy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function my(e){let t=new uy,r=dy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new V);let a=new V,n=new wt,s=new wt;function o(h){let c=0,d=0,u=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let m=0,_=0,y=0,g=0,f=0,x=0,w=0,S=0,P=0,R=0,M=0,p=0,v=0,A=0;h.sort(fy);for(let C=0,O=h.length;C<O;C++){let N=h[C],B=N.color,F=N.intensity,z=N.distance,j=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===va?j=N.shadow.map.texture:j=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=B.r*F,d+=B.g*F,u+=B.b*F;else if(N.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(N.sh.coefficients[G],F);A++}else if(N.isSunLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,ie=r.get(N);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[_]=ie,i.sunShadowMap[_]=j;let we=K.getViewportCount();for(let Ae=0;Ae<we;Ae++)i.sunShadowMatrix[y+Ae]=K.getMatrix(Ae),i.sunShadowCascade[y+Ae]=K._cascadeData[Ae];y+=we,_++}i.sun[m]=G,m++}else if(N.isDirectionalLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,ie=r.get(N);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=j,i.directionalShadowMatrix[g]=N.shadow.matrix,P++}i.directional[g]=G,g++}else if(N.isSpotLight){let G=t.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(B).multiplyScalar(F),G.distance=z,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,i.spot[x]=G;let K=N.shadow;if(N.map&&(i.spotLightMap[p]=N.map,p++,K.updateMatrices(N),N.castShadow&&v++),i.spotLightMatrix[x]=K.matrix,N.castShadow){let ie=r.get(N);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,i.spotShadow[x]=ie,i.spotShadowMap[x]=j,M++}x++}else if(N.isRectAreaLight){let G=t.get(N);G.color.copy(B).multiplyScalar(F),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),i.rectArea[w]=G,w++}else if(N.isPointLight){let G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){let K=N.shadow,ie=r.get(N);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,ie.shadowCameraNear=K.camera.near,ie.shadowCameraFar=K.camera.far,i.pointShadow[f]=ie,i.pointShadowMap[f]=j,i.pointShadowMatrix[f]=N.shadow.matrix,R++}i.point[f]=G,f++}else if(N.isHemisphereLight){let G=t.get(N);G.skyColor.copy(N.color).multiplyScalar(F),G.groundColor.copy(N.groundColor).multiplyScalar(F),i.hemi[S]=G,S++}}w>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let T=i.hash;(T.sunLength!==m||T.directionalLength!==g||T.pointLength!==f||T.spotLength!==x||T.rectAreaLength!==w||T.hemiLength!==S||T.numSunShadows!==_||T.numDirectionalShadows!==P||T.numPointShadows!==R||T.numSpotShadows!==M||T.numSpotMaps!==p||T.numLightProbes!==A)&&(i.sun.length=m,i.directional.length=g,i.spot.length=x,i.rectArea.length=w,i.point.length=f,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+p-v,i.spotLightMap.length=p,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=A,T.sunLength=m,T.directionalLength=g,T.pointLength=f,T.spotLength=x,T.rectAreaLength=w,T.hemiLength=S,T.numSunShadows=_,T.numDirectionalShadows=P,T.numPointShadows=R,T.numSpotShadows=M,T.numSpotMaps=p,T.numLightProbes=A,i.version=py++)}function l(h,c){let d=0,u=0,m=0,_=0,y=0,g=0,f=c.matrixWorldInverse;for(let x=0,w=h.length;x<w;x++){let S=h[x];if(S.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(f),d++}else if(S.isDirectionalLight){let P=i.directional[u];P.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(f),u++}else if(S.isSpotLight){let P=i.spot[_];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(f),_++}else if(S.isRectAreaLight){let P=i.rectArea[y];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(f),s.identity(),n.copy(S.matrixWorld),n.premultiply(f),s.extractRotation(n),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(s),P.halfHeight.applyMatrix4(s),y++}else if(S.isPointLight){let P=i.point[m];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(f),m++}else if(S.isHemisphereLight){let P=i.hemi[g];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function yd(e){let t=new my(e),r=[],i=[],a=[];function n(u){d.camera=u,r.length=0,i.length=0,a.length=0}function s(u){r.push(u)}function o(u){i.push(u)}function l(u){a.push(u)}function h(){t.setup(r)}function c(u){t.setupView(r,u)}let d={lightsArray:r,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:d,setupLights:h,setupLightsView:c,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function gy(e){let t=new WeakMap;function r(a,n=0){let s=t.get(a),o;return s===void 0?(o=new yd(e),t.set(a,[o])):n>=s.length?(o=new yd(e),s.push(o)):o=s[n],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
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
}`,yy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],xy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],xd=new wt,ms=new V,mc=new V;function My(e,t,r){let i=new Bh,a=new ye,n=new ye,s=new Jt,o=new ng,l=new sg,h={},c=r.maxTextureSize,d={[pa]:Sr,[Sr]:pa,[pt]:pt},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:vy,fragmentShader:_y}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new St;_.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $e(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fn;let f=this.type;this.render=function(R,M,p){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===lf&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fn);let v=e.getRenderTarget(),A=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),C=e.state;C.setBlending(Li),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let O=f!==this.type;O&&M.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=R.length;N<B;N++){let F=R[N],z=F.shadow;if(z===void 0){at("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);let j=z.getFrameExtents();a.multiply(j),n.copy(z.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/j.x),a.x=n.x*j.x,z.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/j.y),a.y=n.y*j.y,z.mapSize.y=n.y));let G=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===zn){if(F.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ri(a.x,a.y,{format:va,type:di,minFilter:fr,magFilter:fr,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new ts(a.x,a.y,Wr),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=Ui,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=hr,z.map.depthTexture.magFilter=hr}else F.isPointLight?(z.map=new Qu(a.x),z.map.depthTexture=new gm(a.x,ui)):(z.map=new ri(a.x,a.y),z.map.depthTexture=new ts(a.x,a.y,ui)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=Ui,this.type===Fn?(z.map.depthTexture.compareFunction=G?uh:ch,z.map.depthTexture.minFilter=fr,z.map.depthTexture.magFilter=fr):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=hr,z.map.depthTexture.magFilter=hr);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==a.x||z.map.height!==a.y)&&z.map.setSize(a.x,a.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,p);for(let ie=0;ie<K;ie++){let we=z.getCamera(ie);if(F.isPointLight){let Ae=z.camera,Ke=z.matrix,Ze=F.distance||Ae.far;Ze!==Ae.far&&(Ae.far=Ze,Ae.updateProjectionMatrix()),ms.setFromMatrixPosition(F.matrixWorld),Ae.position.copy(ms),mc.copy(Ae.position),mc.add(yy[ie]),Ae.up.copy(xy[ie]),Ae.lookAt(mc),Ae.updateMatrixWorld(),Ke.makeTranslation(-ms.x,-ms.y,-ms.z),xd.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),z._frustum.setFromProjectionMatrix(xd,Ae.coordinateSystem,Ae.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,ie),e.clear();else{ie===0&&(e.setRenderTarget(z.map),e.clear());let Ae=z.getViewport(ie);s.set(n.x*Ae.x,n.y*Ae.y,n.x*Ae.z,n.y*Ae.w),C.viewport(s)}i=z.getFrustum(ie),S(M,p,we,F,this.type)}z.isPointLightShadow!==!0&&this.type===zn&&x(z,p),z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(v,A,T)};function x(R,M){let p=t.update(y);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null?R.mapPass=new ri(a.x,a.y,{format:va,type:di}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(M,null,p,u,y,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(M,null,p,m,y,null)}function w(R,M,p,v){let A=null,T=p.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)A=T;else if(A=p.isPointLight===!0?l:o,e.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let C=A.uuid,O=M.uuid,N=h[C];N===void 0&&(N={},h[C]=N);let B=N[O];B===void 0&&(B=A.clone(),N[O]=B,M.addEventListener("dispose",P)),A=B}if(A.visible=M.visible,A.wireframe=M.wireframe,v===zn?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:d[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,p.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=e.properties.get(A);C.light=p}return A}function S(R,M,p,v,A){if(R.visible===!1)return;if(R.layers.test(M.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&A===zn)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,R.matrixWorld);let C=t.update(R),O=R.material;if(Array.isArray(O)){let N=C.groups;for(let B=0,F=N.length;B<F;B++){let z=N[B],j=O[z.materialIndex];if(j&&j.visible){let G=w(R,j,v,A);R.onBeforeShadow(e,R,M,p,C,G,z),e.renderBufferDirect(p,null,C,G,R,z),R.onAfterShadow(e,R,M,p,C,G,z)}}}else if(O.visible){let N=w(R,O,v,A);R.onBeforeShadow(e,R,M,p,C,N,null),e.renderBufferDirect(p,null,C,N,R,null),R.onAfterShadow(e,R,M,p,C,N,null)}}let T=R.children;for(let C=0,O=T.length;C<O;C++)S(T[C],M,p,v,A)}function P(R){R.target.removeEventListener("dispose",P);for(let M in h){let p=h[M],v=R.target.uuid;v in p&&(p[v].dispose(),delete p[v])}}}function Sy(e,t){function r(){let ee=!1,me=new Jt,Se=null,ke=new Jt(0,0,0,0);return{setMask:function(qe){Se!==qe&&!ee&&(e.colorMask(qe,qe,qe,qe),Se=qe)},setLocked:function(qe){ee=qe},setClear:function(qe,Te,Be,ht,lr){lr===!0&&(qe*=ht,Te*=ht,Be*=ht),me.set(qe,Te,Be,ht),ke.equals(me)===!1&&(e.clearColor(qe,Te,Be,ht),ke.copy(me))},reset:function(){ee=!1,Se=null,ke.set(-1,0,0,0)}}}function i(){let ee=!1,me=!1,Se=null,ke=null,qe=null;return{setReversed:function(Te){if(me!==Te){let Be=t.get("EXT_clip_control");Te?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),me=Te;let ht=qe;qe=null,this.setClear(ht)}},getReversed:function(){return me},setTest:function(Te){Te?xe(e.DEPTH_TEST):Ve(e.DEPTH_TEST)},setMask:function(Te){Se!==Te&&!ee&&(e.depthMask(Te),Se=Te)},setFunc:function(Te){if(me&&(Te=Gf[Te]),ke!==Te){switch(Te){case dl:e.depthFunc(e.NEVER);break;case pl:e.depthFunc(e.ALWAYS);break;case fl:e.depthFunc(e.LESS);break;case kn:e.depthFunc(e.LEQUAL);break;case ml:e.depthFunc(e.EQUAL);break;case gl:e.depthFunc(e.GEQUAL);break;case vl:e.depthFunc(e.GREATER);break;case _l:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ke=Te}},setLocked:function(Te){ee=Te},setClear:function(Te){qe!==Te&&(qe=Te,me&&(Te=1-Te),e.clearDepth(Te))},reset:function(){ee=!1,Se=null,ke=null,qe=null,me=!1}}}function a(){let ee=!1,me=null,Se=null,ke=null,qe=null,Te=null,Be=null,ht=null,lr=null;return{setTest:function(Nt){ee||(Nt?xe(e.STENCIL_TEST):Ve(e.STENCIL_TEST))},setMask:function(Nt){me!==Nt&&!ee&&(e.stencilMask(Nt),me=Nt)},setFunc:function(Nt,Pi,Zi){(Se!==Nt||ke!==Pi||qe!==Zi)&&(e.stencilFunc(Nt,Pi,Zi),Se=Nt,ke=Pi,qe=Zi)},setOp:function(Nt,Pi,Zi){(Te!==Nt||Be!==Pi||ht!==Zi)&&(e.stencilOp(Nt,Pi,Zi),Te=Nt,Be=Pi,ht=Zi)},setLocked:function(Nt){ee=Nt},setClear:function(Nt){lr!==Nt&&(e.clearStencil(Nt),lr=Nt)},reset:function(){ee=!1,me=null,Se=null,ke=null,qe=null,Te=null,Be=null,ht=null,lr=null}}}let n=new r,s=new i,o=new a,l=new WeakMap,h=new WeakMap,c={},d={},u={},m=new WeakMap,_=[],y=null,g=!1,f=null,x=null,w=null,S=null,P=null,R=null,M=null,p=new et(0,0,0),v=0,A=!1,T=null,C=null,O=null,N=null,B=null,F=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=j>=2);let K=null,ie={},we=e.getParameter(e.SCISSOR_BOX),Ae=e.getParameter(e.VIEWPORT),Ke=new Jt().fromArray(we),Ze=new Jt().fromArray(Ae);function de(ee,me,Se,ke){let qe=new Uint8Array(4),Te=e.createTexture();e.bindTexture(ee,Te),e.texParameteri(ee,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(ee,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Be=0;Be<Se;Be++)ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY?e.texImage3D(me,0,e.RGBA,1,1,ke,0,e.RGBA,e.UNSIGNED_BYTE,qe):e.texImage2D(me+Be,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,qe);return Te}let ve={};ve[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),ve[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ve[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),xe(e.DEPTH_TEST),s.setFunc(kn),$(!1),oe(l0),xe(e.CULL_FACE),I(Li);function xe(ee){c[ee]!==!0&&(e.enable(ee),c[ee]=!0)}function Ve(ee){c[ee]!==!1&&(e.disable(ee),c[ee]=!1)}function Qe(ee,me){return u[ee]!==me?(e.bindFramebuffer(ee,me),u[ee]=me,ee===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=me),ee===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=me),!0):!1}function Ce(ee,me){let Se=_,ke=!1;if(ee){Se=m.get(me),Se===void 0&&(Se=[],m.set(me,Se));let qe=ee.textures;if(Se.length!==qe.length||Se[0]!==e.COLOR_ATTACHMENT0){for(let Te=0,Be=qe.length;Te<Be;Te++)Se[Te]=e.COLOR_ATTACHMENT0+Te;Se.length=qe.length,ke=!0}}else Se[0]!==e.BACK&&(Se[0]=e.BACK,ke=!0);ke&&e.drawBuffers(Se)}function dt(ee){return y!==ee?(e.useProgram(ee),y=ee,!0):!1}let ne={[Ha]:e.FUNC_ADD,[cf]:e.FUNC_SUBTRACT,[uf]:e.FUNC_REVERSE_SUBTRACT};ne[df]=e.MIN,ne[pf]=e.MAX;let ge={[ff]:e.ZERO,[mf]:e.ONE,[gf]:e.SRC_COLOR,[u0]:e.SRC_ALPHA,[Sf]:e.SRC_ALPHA_SATURATE,[xf]:e.DST_COLOR,[_f]:e.DST_ALPHA,[vf]:e.ONE_MINUS_SRC_COLOR,[d0]:e.ONE_MINUS_SRC_ALPHA,[Mf]:e.ONE_MINUS_DST_COLOR,[yf]:e.ONE_MINUS_DST_ALPHA,[bf]:e.CONSTANT_COLOR,[wf]:e.ONE_MINUS_CONSTANT_COLOR,[Ef]:e.CONSTANT_ALPHA,[Tf]:e.ONE_MINUS_CONSTANT_ALPHA};function I(ee,me,Se,ke,qe,Te,Be,ht,lr,Nt){if(ee===Li){g===!0&&(Ve(e.BLEND),g=!1);return}if(g===!1&&(xe(e.BLEND),g=!0),ee!==hf){if(ee!==f||Nt!==A){if((x!==Ha||P!==Ha)&&(e.blendEquation(e.FUNC_ADD),x=Ha,P=Ha),Nt)switch(ee){case Bn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ni:e.blendFunc(e.ONE,e.ONE);break;case h0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case c0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt("WebGLState: Invalid blending: ",ee);break}else switch(ee){case Bn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ni:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case h0:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case c0:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",ee);break}w=null,S=null,R=null,M=null,p.set(0,0,0),v=0,f=ee,A=Nt}return}qe=qe||me,Te=Te||Se,Be=Be||ke,(me!==x||qe!==P)&&(e.blendEquationSeparate(ne[me],ne[qe]),x=me,P=qe),(Se!==w||ke!==S||Te!==R||Be!==M)&&(e.blendFuncSeparate(ge[Se],ge[ke],ge[Te],ge[Be]),w=Se,S=ke,R=Te,M=Be),(ht.equals(p)===!1||lr!==v)&&(e.blendColor(ht.r,ht.g,ht.b,lr),p.copy(ht),v=lr),f=ee,A=!1}function re(ee,me){ee.side===pt?Ve(e.CULL_FACE):xe(e.CULL_FACE);let Se=ee.side===Sr;me&&(Se=!Se),$(Se),ee.blending===Bn&&ee.transparent===!1?I(Li):I(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),s.setFunc(ee.depthFunc),s.setTest(ee.depthTest),s.setMask(ee.depthWrite),n.setMask(ee.colorWrite);let ke=ee.stencilWrite;o.setTest(ke),ke&&(o.setMask(ee.stencilWriteMask),o.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),o.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),Y(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?xe(e.SAMPLE_ALPHA_TO_COVERAGE):Ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function $(ee){T!==ee&&(ee?e.frontFace(e.CW):e.frontFace(e.CCW),T=ee)}function oe(ee){ee!==sf?(xe(e.CULL_FACE),ee!==C&&(ee===l0?e.cullFace(e.BACK):ee===of?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ve(e.CULL_FACE),C=ee}function D(ee){ee!==O&&(z&&e.lineWidth(ee),O=ee)}function Y(ee,me,Se){ee?(xe(e.POLYGON_OFFSET_FILL),(N!==me||B!==Se)&&(N=me,B=Se,s.getReversed()&&(me=-me),e.polygonOffset(me,Se))):Ve(e.POLYGON_OFFSET_FILL)}function q(ee){ee?xe(e.SCISSOR_TEST):Ve(e.SCISSOR_TEST)}function L(ee){ee===void 0&&(ee=e.TEXTURE0+F-1),K!==ee&&(e.activeTexture(ee),K=ee)}function he(ee,me,Se){Se===void 0&&(K===null?Se=e.TEXTURE0+F-1:Se=K);let ke=ie[Se];ke===void 0&&(ke={type:void 0,texture:void 0},ie[Se]=ke),(ke.type!==ee||ke.texture!==me)&&(K!==Se&&(e.activeTexture(Se),K=Se),e.bindTexture(ee,me||ve[ee]),ke.type=ee,ke.texture=me)}function ue(){let ee=ie[K];ee!==void 0&&ee.type!==void 0&&(e.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function pe(){try{e.compressedTexImage2D(...arguments)}catch(ee){lt("WebGLState:",ee)}}function E(){try{e.compressedTexImage3D(...arguments)}catch(ee){lt("WebGLState:",ee)}}function b(){try{e.texSubImage2D(...arguments)}catch(ee){lt("WebGLState:",ee)}}function k(){try{e.texSubImage3D(...arguments)}catch(ee){lt("WebGLState:",ee)}}function J(){try{e.compressedTexSubImage2D(...arguments)}catch(ee){lt("WebGLState:",ee)}}function le(){try{e.compressedTexSubImage3D(...arguments)}catch(ee){lt("WebGLState:",ee)}}function _e(){try{e.texStorage2D(...arguments)}catch(ee){lt("WebGLState:",ee)}}function be(){try{e.texStorage3D(...arguments)}catch(ee){lt("WebGLState:",ee)}}function Q(){try{e.texImage2D(...arguments)}catch(ee){lt("WebGLState:",ee)}}function Ee(){try{e.texImage3D(...arguments)}catch(ee){lt("WebGLState:",ee)}}function Re(ee){return d[ee]!==void 0?d[ee]:e.getParameter(ee)}function Oe(ee,me){d[ee]!==me&&(e.pixelStorei(ee,me),d[ee]=me)}function fe(ee){Ke.equals(ee)===!1&&(e.scissor(ee.x,ee.y,ee.z,ee.w),Ke.copy(ee))}function De(ee){Ze.equals(ee)===!1&&(e.viewport(ee.x,ee.y,ee.z,ee.w),Ze.copy(ee))}function je(ee,me){let Se=h.get(me);Se===void 0&&(Se=new WeakMap,h.set(me,Se));let ke=Se.get(ee);ke===void 0&&(ke=e.getUniformBlockIndex(me,ee.name),Se.set(ee,ke))}function rt(ee,me){let Se=h.get(me).get(ee);l.get(me)!==Se&&(e.uniformBlockBinding(me,Se,ee.__bindingPointIndex),l.set(me,Se))}function yt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},K=null,ie={},u={},m=new WeakMap,_=[],y=null,g=!1,f=null,x=null,w=null,S=null,P=null,R=null,M=null,p=new et(0,0,0),v=0,A=!1,T=null,C=null,O=null,N=null,B=null,Ke.set(0,0,e.canvas.width,e.canvas.height),Ze.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:xe,disable:Ve,bindFramebuffer:Qe,drawBuffers:Ce,useProgram:dt,setBlending:I,setMaterial:re,setFlipSided:$,setCullFace:oe,setLineWidth:D,setPolygonOffset:Y,setScissorTest:q,activeTexture:L,bindTexture:he,unbindTexture:ue,compressedTexImage2D:pe,compressedTexImage3D:E,texImage2D:Q,texImage3D:Ee,pixelStorei:Oe,getParameter:Re,updateUBOMapping:je,uniformBlockBinding:rt,texStorage2D:_e,texStorage3D:be,texSubImage2D:b,texSubImage3D:k,compressedTexSubImage2D:J,compressedTexSubImage3D:le,scissor:fe,viewport:De,reset:yt}}function by(e,t,r,i,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ye,c=new WeakMap,d=new Set,u,m=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(E,b){return _?new OffscreenCanvas(E,b):js("canvas")}function g(E,b,k){let J=1,le=pe(E);if((le.width>k||le.height>k)&&(J=k/Math.max(le.width,le.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let _e=Math.floor(J*le.width),be=Math.floor(J*le.height);u===void 0&&(u=y(_e,be));let Q=b?y(_e,be):u;return Q.width=_e,Q.height=be,Q.getContext("2d").drawImage(E,0,0,_e,be),at("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+be+")."),Q}else return"data"in E&&at("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),E;return E}function f(E){return E.generateMipmaps}function x(E){e.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(E,b,k,J,le,_e=!1){if(E!==null){if(e[E]!==void 0)return e[E];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let be;J&&(be=t.get("EXT_texture_norm16"),be||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===e.RED&&(k===e.FLOAT&&(Q=e.R32F),k===e.HALF_FLOAT&&(Q=e.R16F),k===e.UNSIGNED_BYTE&&(Q=e.R8),k===e.UNSIGNED_SHORT&&be&&(Q=be.R16_EXT),k===e.SHORT&&be&&(Q=be.R16_SNORM_EXT)),b===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.R8UI),k===e.UNSIGNED_SHORT&&(Q=e.R16UI),k===e.UNSIGNED_INT&&(Q=e.R32UI),k===e.BYTE&&(Q=e.R8I),k===e.SHORT&&(Q=e.R16I),k===e.INT&&(Q=e.R32I)),b===e.RG&&(k===e.FLOAT&&(Q=e.RG32F),k===e.HALF_FLOAT&&(Q=e.RG16F),k===e.UNSIGNED_BYTE&&(Q=e.RG8),k===e.UNSIGNED_SHORT&&be&&(Q=be.RG16_EXT),k===e.SHORT&&be&&(Q=be.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.RG8UI),k===e.UNSIGNED_SHORT&&(Q=e.RG16UI),k===e.UNSIGNED_INT&&(Q=e.RG32UI),k===e.BYTE&&(Q=e.RG8I),k===e.SHORT&&(Q=e.RG16I),k===e.INT&&(Q=e.RG32I)),b===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.RGB8UI),k===e.UNSIGNED_SHORT&&(Q=e.RGB16UI),k===e.UNSIGNED_INT&&(Q=e.RGB32UI),k===e.BYTE&&(Q=e.RGB8I),k===e.SHORT&&(Q=e.RGB16I),k===e.INT&&(Q=e.RGB32I)),b===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.RGBA8UI),k===e.UNSIGNED_SHORT&&(Q=e.RGBA16UI),k===e.UNSIGNED_INT&&(Q=e.RGBA32UI),k===e.BYTE&&(Q=e.RGBA8I),k===e.SHORT&&(Q=e.RGBA16I),k===e.INT&&(Q=e.RGBA32I)),b===e.RGB&&(k===e.UNSIGNED_SHORT&&be&&(Q=be.RGB16_EXT),k===e.SHORT&&be&&(Q=be.RGB16_SNORM_EXT),k===e.UNSIGNED_INT_5_9_9_9_REV&&(Q=e.RGB9_E5),k===e.UNSIGNED_INT_10F_11F_11F_REV&&(Q=e.R11F_G11F_B10F)),b===e.RGBA){let Ee=_e?Xs:Tt.getTransfer(le);k===e.FLOAT&&(Q=e.RGBA32F),k===e.HALF_FLOAT&&(Q=e.RGBA16F),k===e.UNSIGNED_BYTE&&(Q=Ee===Ut?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT&&be&&(Q=be.RGBA16_EXT),k===e.SHORT&&be&&(Q=be.RGBA16_SNORM_EXT),k===e.UNSIGNED_SHORT_4_4_4_4&&(Q=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(Q=e.RGB5_A1)}return(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function P(E,b){let k;return E?b===null||b===ui||b===Hn?k=e.DEPTH24_STENCIL8:b===Wr?k=e.DEPTH32F_STENCIL8:b===Vn&&(k=e.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ui||b===Hn?k=e.DEPTH_COMPONENT24:b===Wr?k=e.DEPTH_COMPONENT32F:b===Vn&&(k=e.DEPTH_COMPONENT16),k}function R(E,b){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==hr&&E.minFilter!==fr?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function M(E){let b=E.target;b.removeEventListener("dispose",M),v(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&d.delete(b)}function p(E){let b=E.target;b.removeEventListener("dispose",p),T(b)}function v(E){let b=i.get(E);if(b.__webglInit===void 0)return;let k=E.source,J=m.get(k);if(J){let le=J[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&A(E),Object.keys(J).length===0&&m.delete(k)}i.remove(E)}function A(E){let b=i.get(E);e.deleteTexture(b.__webglTexture);let k=E.source,J=m.get(k);delete J[b.__cacheKey],s.memory.textures--}function T(E){let b=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let le=0;le<b.__webglFramebuffer[J].length;le++)e.deleteFramebuffer(b.__webglFramebuffer[J][le]);else e.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)e.deleteFramebuffer(b.__webglFramebuffer[J]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=E.textures;for(let J=0,le=k.length;J<le;J++){let _e=i.get(k[J]);_e.__webglTexture&&(e.deleteTexture(_e.__webglTexture),s.memory.textures--),i.remove(k[J])}i.remove(E)}let C=0;function O(){C=0}function N(){return C}function B(E){C=E}function F(){let E=C;return E>=a.maxTextures&&at("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+a.maxTextures),C+=1,E}function z(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function j(E,b){let k=i.get(E);if(E.isVideoTexture&&he(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let J=E.image;if(J===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(k,E,b);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+b)}function G(E,b){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Ve(k,E,b);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);r.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+b)}function K(E,b){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Ve(k,E,b);return}r.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+b)}function ie(E,b){let k=i.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&k.__version!==E.version){Qe(k,E,b);return}r.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+b)}let we={[Us]:e.REPEAT,[ci]:e.CLAMP_TO_EDGE,[bl]:e.MIRRORED_REPEAT},Ae={[hr]:e.NEAREST,[Pf]:e.NEAREST_MIPMAP_NEAREST,[Ds]:e.NEAREST_MIPMAP_LINEAR,[fr]:e.LINEAR,[wl]:e.LINEAR_MIPMAP_NEAREST,[ma]:e.LINEAR_MIPMAP_LINEAR},Ke={[Uf]:e.NEVER,[zf]:e.ALWAYS,[Df]:e.LESS,[ch]:e.LEQUAL,[If]:e.EQUAL,[uh]:e.GEQUAL,[Of]:e.GREATER,[Ff]:e.NOTEQUAL};function Ze(E,b){if(b.type===Wr&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===fr||b.magFilter===wl||b.magFilter===Ds||b.magFilter===ma||b.minFilter===fr||b.minFilter===wl||b.minFilter===Ds||b.minFilter===ma)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,we[b.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,we[b.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,we[b.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,Ae[b.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,Ae[b.minFilter]),b.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,Ke[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hr||b.minFilter!==Ds&&b.minFilter!==ma||b.type===Wr&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function de(E,b){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",M));let J=b.source,le=m.get(J);le===void 0&&(le={},m.set(J,le));let _e=z(b);if(_e!==E.__cacheKey){le[_e]===void 0&&(le[_e]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,k=!0),le[_e].usedTimes++;let be=le[E.__cacheKey];be!==void 0&&(le[E.__cacheKey].usedTimes--,be.usedTimes===0&&A(b)),E.__cacheKey=_e,E.__webglTexture=le[_e].texture}return k}function ve(E,b,k){return Math.floor(Math.floor(E/k)/b)}function xe(E,b,k,J){let le=E.updateRanges;if(le.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,k,J,b.data);else{le.sort((Re,Oe)=>Re.start-Oe.start);let _e=0;for(let Re=1;Re<le.length;Re++){let Oe=le[_e],fe=le[Re],De=Oe.start+Oe.count,je=ve(fe.start,b.width,4),rt=ve(Oe.start,b.width,4);fe.start<=De+1&&je===rt&&ve(fe.start+fe.count-1,b.width,4)===je?Oe.count=Math.max(Oe.count,fe.start+fe.count-Oe.start):(++_e,le[_e]=fe)}le.length=_e+1;let be=r.getParameter(e.UNPACK_ROW_LENGTH),Q=r.getParameter(e.UNPACK_SKIP_PIXELS),Ee=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let Re=0,Oe=le.length;Re<Oe;Re++){let fe=le[Re],De=Math.floor(fe.start/4),je=Math.ceil(fe.count/4),rt=De%b.width,yt=Math.floor(De/b.width),ee=je;r.pixelStorei(e.UNPACK_SKIP_PIXELS,rt),r.pixelStorei(e.UNPACK_SKIP_ROWS,yt),r.texSubImage2D(e.TEXTURE_2D,0,rt,yt,ee,1,k,J,b.data)}E.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,be),r.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),r.pixelStorei(e.UNPACK_SKIP_ROWS,Ee)}}function Ve(E,b,k){let J=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=e.TEXTURE_3D);let le=de(E,b),_e=b.source;r.bindTexture(J,E.__webglTexture,e.TEXTURE0+k);let be=i.get(_e);if(_e.version!==be.__version||le===!0){if(r.activeTexture(e.TEXTURE0+k),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let me=Tt.getPrimaries(Tt.workingColorSpace),Se=b.colorSpace===Di?null:Tt.getPrimaries(b.colorSpace),ke=b.colorSpace===Di||me===Se?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}r.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=g(b.image,!1,a.maxTextureSize);Q=ue(b,Q);let Ee=n.convert(b.format,b.colorSpace),Re=n.convert(b.type),Oe=S(b.internalFormat,Ee,Re,b.normalized,b.colorSpace,b.isVideoTexture);Ze(J,b);let fe,De=b.mipmaps,je=b.isVideoTexture!==!0,rt=be.__version===void 0||le===!0,yt=_e.dataReady,ee=R(b,Q);if(b.isDepthTexture)Oe=P(b.format===ga,b.type),rt&&(je?r.texStorage2D(e.TEXTURE_2D,1,Oe,Q.width,Q.height):r.texImage2D(e.TEXTURE_2D,0,Oe,Q.width,Q.height,0,Ee,Re,null));else if(b.isDataTexture)if(De.length>0){je&&rt&&r.texStorage2D(e.TEXTURE_2D,ee,Oe,De[0].width,De[0].height);for(let me=0,Se=De.length;me<Se;me++)fe=De[me],je?yt&&r.texSubImage2D(e.TEXTURE_2D,me,0,0,fe.width,fe.height,Ee,Re,fe.data):r.texImage2D(e.TEXTURE_2D,me,Oe,fe.width,fe.height,0,Ee,Re,fe.data);b.generateMipmaps=!1}else je?(rt&&r.texStorage2D(e.TEXTURE_2D,ee,Oe,Q.width,Q.height),yt&&xe(b,Q,Ee,Re)):r.texImage2D(e.TEXTURE_2D,0,Oe,Q.width,Q.height,0,Ee,Re,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){je&&rt&&r.texStorage3D(e.TEXTURE_2D_ARRAY,ee,Oe,De[0].width,De[0].height,Q.depth);for(let me=0,Se=De.length;me<Se;me++)if(fe=De[me],b.format!==ti)if(Ee!==null)if(je){if(yt)if(b.layerUpdates.size>0){let ke=ju(fe.width,fe.height,b.format,b.type);for(let qe of b.layerUpdates){let Te=fe.data.subarray(qe*ke/fe.data.BYTES_PER_ELEMENT,(qe+1)*ke/fe.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,qe,fe.width,fe.height,1,Ee,Te)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,fe.width,fe.height,Q.depth,Ee,fe.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,me,Oe,fe.width,fe.height,Q.depth,0,fe.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?yt&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,fe.width,fe.height,Q.depth,Ee,Re,fe.data):r.texImage3D(e.TEXTURE_2D_ARRAY,me,Oe,fe.width,fe.height,Q.depth,0,Ee,Re,fe.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{je&&rt&&r.texStorage2D(e.TEXTURE_2D,ee,Oe,De[0].width,De[0].height);for(let me=0,Se=De.length;me<Se;me++)fe=De[me],b.format!==ti?Ee!==null?je?yt&&r.compressedTexSubImage2D(e.TEXTURE_2D,me,0,0,fe.width,fe.height,Ee,fe.data):r.compressedTexImage2D(e.TEXTURE_2D,me,Oe,fe.width,fe.height,0,fe.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?yt&&r.texSubImage2D(e.TEXTURE_2D,me,0,0,fe.width,fe.height,Ee,Re,fe.data):r.texImage2D(e.TEXTURE_2D,me,Oe,fe.width,fe.height,0,Ee,Re,fe.data)}else if(b.isDataArrayTexture)if(je){if(rt&&r.texStorage3D(e.TEXTURE_2D_ARRAY,ee,Oe,Q.width,Q.height,Q.depth),yt)if(b.layerUpdates.size>0){let me=ju(Q.width,Q.height,b.format,b.type);for(let Se of b.layerUpdates){let ke=Q.data.subarray(Se*me/Q.data.BYTES_PER_ELEMENT,(Se+1)*me/Q.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Se,Q.width,Q.height,1,Ee,Re,ke)}b.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Ee,Re,Q.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,Oe,Q.width,Q.height,Q.depth,0,Ee,Re,Q.data);else if(b.isData3DTexture)je?(rt&&r.texStorage3D(e.TEXTURE_3D,ee,Oe,Q.width,Q.height,Q.depth),yt&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Ee,Re,Q.data)):r.texImage3D(e.TEXTURE_3D,0,Oe,Q.width,Q.height,Q.depth,0,Ee,Re,Q.data);else if(b.isFramebufferTexture){if(rt)if(je)r.texStorage2D(e.TEXTURE_2D,ee,Oe,Q.width,Q.height);else{let me=Q.width,Se=Q.height;for(let ke=0;ke<ee;ke++)r.texImage2D(e.TEXTURE_2D,ke,Oe,me,Se,0,Ee,Re,null),me>>=1,Se>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in e){let me=e.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),Q.parentNode!==me){me.appendChild(Q),d.add(b),me.onpaint=Se=>{let ke=Se.changedElements;for(let qe of d)ke.includes(qe.image)&&(qe.needsUpdate=!0)},me.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,Q);else{let Se=e.RGBA,ke=e.RGBA,qe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Se,ke,qe,Q)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(De.length>0){if(je&&rt){let me=pe(De[0]);r.texStorage2D(e.TEXTURE_2D,ee,Oe,me.width,me.height)}for(let me=0,Se=De.length;me<Se;me++)fe=De[me],je?yt&&r.texSubImage2D(e.TEXTURE_2D,me,0,0,Ee,Re,fe):r.texImage2D(e.TEXTURE_2D,me,Oe,Ee,Re,fe);b.generateMipmaps=!1}else if(je){if(rt){let me=pe(Q);r.texStorage2D(e.TEXTURE_2D,ee,Oe,me.width,me.height)}yt&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,Ee,Re,Q)}else r.texImage2D(e.TEXTURE_2D,0,Oe,Ee,Re,Q);f(b)&&x(J),be.__version=_e.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Qe(E,b,k){if(b.image.length!==6)return;let J=de(E,b),le=b.source;r.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+k);let _e=i.get(le);if(le.version!==_e.__version||J===!0){r.activeTexture(e.TEXTURE0+k);let be=Tt.getPrimaries(Tt.workingColorSpace),Q=b.colorSpace===Di?null:Tt.getPrimaries(b.colorSpace),Ee=b.colorSpace===Di||be===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Re=b.isCompressedTexture||b.image[0].isCompressedTexture,Oe=b.image[0]&&b.image[0].isDataTexture,fe=[];for(let Te=0;Te<6;Te++)!Re&&!Oe?fe[Te]=g(b.image[Te],!0,a.maxCubemapSize):fe[Te]=Oe?b.image[Te].image:b.image[Te],fe[Te]=ue(b,fe[Te]);let De=fe[0],je=n.convert(b.format,b.colorSpace),rt=n.convert(b.type),yt=S(b.internalFormat,je,rt,b.normalized,b.colorSpace),ee=b.isVideoTexture!==!0,me=_e.__version===void 0||J===!0,Se=le.dataReady,ke=R(b,De);Ze(e.TEXTURE_CUBE_MAP,b);let qe;if(Re){ee&&me&&r.texStorage2D(e.TEXTURE_CUBE_MAP,ke,yt,De.width,De.height);for(let Te=0;Te<6;Te++){qe=fe[Te].mipmaps;for(let Be=0;Be<qe.length;Be++){let ht=qe[Be];b.format!==ti?je!==null?ee?Se&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Be,0,0,ht.width,ht.height,je,ht.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Be,yt,ht.width,ht.height,0,ht.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Se&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Be,0,0,ht.width,ht.height,je,rt,ht.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Be,yt,ht.width,ht.height,0,je,rt,ht.data)}}}else{if(qe=b.mipmaps,ee&&me){qe.length>0&&ke++;let Te=pe(fe[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,ke,yt,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Oe){ee?Se&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,fe[Te].width,fe[Te].height,je,rt,fe[Te].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,yt,fe[Te].width,fe[Te].height,0,je,rt,fe[Te].data);for(let Be=0;Be<qe.length;Be++){let ht=qe[Be].image[Te].image;ee?Se&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Be+1,0,0,ht.width,ht.height,je,rt,ht.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Be+1,yt,ht.width,ht.height,0,je,rt,ht.data)}}else{ee?Se&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,je,rt,fe[Te]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,yt,je,rt,fe[Te]);for(let Be=0;Be<qe.length;Be++){let ht=qe[Be];ee?Se&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Be+1,0,0,je,rt,ht.image[Te]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Be+1,yt,je,rt,ht.image[Te])}}}f(b)&&x(e.TEXTURE_CUBE_MAP),_e.__version=le.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ce(E,b,k,J,le,_e){let be=n.convert(k.format,k.colorSpace),Q=n.convert(k.type),Ee=S(k.internalFormat,be,Q,k.normalized,k.colorSpace),Re=i.get(b),Oe=i.get(k);if(Oe.__renderTarget=b,!Re.__hasExternalTextures){let fe=Math.max(1,b.width>>_e),De=Math.max(1,b.height>>_e);le===e.TEXTURE_3D||le===e.TEXTURE_2D_ARRAY?r.texImage3D(le,_e,Ee,fe,De,b.depth,0,be,Q,null):r.texImage2D(le,_e,Ee,fe,De,0,be,Q,null)}r.bindFramebuffer(e.FRAMEBUFFER,E),L(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,le,Oe.__webglTexture,0,q(b)):(le===e.TEXTURE_2D||le>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,J,le,Oe.__webglTexture,_e),r.bindFramebuffer(e.FRAMEBUFFER,null)}function dt(E,b,k){if(e.bindRenderbuffer(e.RENDERBUFFER,E),b.depthBuffer){let J=b.depthTexture,le=J&&J.isDepthTexture?J.type:null,_e=P(b.stencilBuffer,le),be=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;L(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,q(b),_e,b.width,b.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,q(b),_e,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,_e,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,be,e.RENDERBUFFER,E)}else{let J=b.textures;for(let le=0;le<J.length;le++){let _e=J[le],be=n.convert(_e.format,_e.colorSpace),Q=n.convert(_e.type),Ee=S(_e.internalFormat,be,Q,_e.normalized,_e.colorSpace);L(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,q(b),Ee,b.width,b.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,q(b),Ee,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,Ee,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ne(E,b,k){let J=b.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(b.depthTexture);if(le.__renderTarget=b,(!le.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J){if(le.__webglInit===void 0&&(le.__webglInit=!0,b.depthTexture.addEventListener("dispose",M)),le.__webglTexture===void 0){le.__webglTexture=e.createTexture(),r.bindTexture(e.TEXTURE_CUBE_MAP,le.__webglTexture),Ze(e.TEXTURE_CUBE_MAP,b.depthTexture);let Re=n.convert(b.depthTexture.format),Oe=n.convert(b.depthTexture.type),fe;b.depthTexture.format===Ui?fe=e.DEPTH_COMPONENT24:b.depthTexture.format===ga&&(fe=e.DEPTH24_STENCIL8);for(let De=0;De<6;De++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,fe,b.width,b.height,0,Re,Oe,null)}}else j(b.depthTexture,0);let _e=le.__webglTexture,be=q(b),Q=J?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,Ee=b.depthTexture.format===ga?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ui)L(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,Q,_e,0,be):e.framebufferTexture2D(e.FRAMEBUFFER,Ee,Q,_e,0);else if(b.depthTexture.format===ga)L(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ee,Q,_e,0,be):e.framebufferTexture2D(e.FRAMEBUFFER,Ee,Q,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(E){let b=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",le)};J.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=J}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let J=0;J<6;J++)ne(b.__webglFramebuffer[J],E,J);else{let J=E.texture.mipmaps;J&&J.length>0?ne(b.__webglFramebuffer[0],E,0):ne(b.__webglFramebuffer,E,0)}else if(k){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=e.createRenderbuffer(),dt(b.__webglDepthbuffer[J],E,!1);else{let le=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer[J];e.bindRenderbuffer(e.RENDERBUFFER,_e),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,_e)}}else{let J=E.texture.mipmaps;if(J&&J.length>0?r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),dt(b.__webglDepthbuffer,E,!1);else{let le=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,_e),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,_e)}}r.bindFramebuffer(e.FRAMEBUFFER,null)}function I(E,b,k){let J=i.get(E);b!==void 0&&Ce(J.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&ge(E)}function re(E){let b=E.texture,k=i.get(E),J=i.get(b);E.addEventListener("dispose",p);let le=E.textures,_e=E.isWebGLCubeRenderTarget===!0,be=le.length>1;if(be||(J.__webglTexture===void 0&&(J.__webglTexture=e.createTexture()),J.__version=b.version,s.memory.textures++),_e){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let Ee=0;Ee<b.mipmaps.length;Ee++)k.__webglFramebuffer[Q][Ee]=e.createFramebuffer()}else k.__webglFramebuffer[Q]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)k.__webglFramebuffer[Q]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(be)for(let Q=0,Ee=le.length;Q<Ee;Q++){let Re=i.get(le[Q]);Re.__webglTexture===void 0&&(Re.__webglTexture=e.createTexture(),s.memory.textures++)}if(E.samples>0&&L(E)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<le.length;Q++){let Ee=le[Q];k.__webglColorRenderbuffer[Q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let Re=n.convert(Ee.format,Ee.colorSpace),Oe=n.convert(Ee.type),fe=S(Ee.internalFormat,Re,Oe,Ee.normalized,Ee.colorSpace,E.isXRRenderTarget===!0),De=q(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,De,fe,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),dt(k.__webglDepthRenderbuffer,E,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(_e){r.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),Ze(e.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ee=0;Ee<b.mipmaps.length;Ee++)Ce(k.__webglFramebuffer[Q][Ee],E,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee);else Ce(k.__webglFramebuffer[Q],E,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);f(b)&&x(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(be){for(let Q=0,Ee=le.length;Q<Ee;Q++){let Re=le[Q],Oe=i.get(Re),fe=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(fe=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(fe,Oe.__webglTexture),Ze(fe,Re),Ce(k.__webglFramebuffer,E,Re,e.COLOR_ATTACHMENT0+Q,fe,0),f(Re)&&x(fe)}r.unbindTexture()}else{let Q=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(Q,J.__webglTexture),Ze(Q,b),b.mipmaps&&b.mipmaps.length>0)for(let Ee=0;Ee<b.mipmaps.length;Ee++)Ce(k.__webglFramebuffer[Ee],E,b,e.COLOR_ATTACHMENT0,Q,Ee);else Ce(k.__webglFramebuffer,E,b,e.COLOR_ATTACHMENT0,Q,0);f(b)&&x(Q),r.unbindTexture()}E.depthBuffer&&ge(E)}function $(E){let b=E.textures;for(let k=0,J=b.length;k<J;k++){let le=b[k];if(f(le)){let _e=w(E),be=i.get(le).__webglTexture;r.bindTexture(_e,be),x(_e),r.unbindTexture()}}}let oe=[],D=[];function Y(E){if(E.samples>0){if(L(E)===!1){let b=E.textures,k=E.width,J=E.height,le=e.COLOR_BUFFER_BIT,_e=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=i.get(E),Q=b.length>1;if(Q)for(let Re=0;Re<b.length;Re++)r.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let Ee=E.texture.mipmaps;Ee&&Ee.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Re=0;Re<b.length;Re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(le|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(le|=e.STENCIL_BUFFER_BIT)),Q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,be.__webglColorRenderbuffer[Re]);let Oe=i.get(b[Re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Oe,0)}e.blitFramebuffer(0,0,k,J,0,0,k,J,le,e.NEAREST),l===!0&&(oe.length=0,D.length=0,oe.push(e.COLOR_ATTACHMENT0+Re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(oe.push(_e),D.push(_e),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,D)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,oe))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Q)for(let Re=0;Re<b.length;Re++){r.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.RENDERBUFFER,be.__webglColorRenderbuffer[Re]);let Oe=i.get(b[Re]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.TEXTURE_2D,Oe,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function q(E){return Math.min(a.maxSamples,E.samples)}function L(E){let b=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function he(E){let b=s.render.frame;c.get(E)!==b&&(c.set(E,b),E.update())}function ue(E,b){let k=E.colorSpace,J=E.format,le=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Ws&&k!==Di&&(Tt.getTransfer(k)===Ut?(J!==ti||le!==Ur)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",k)),b}function pe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.getTextureUnits=N,this.setTextureUnits=B,this.setTexture2D=j,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=ie,this.rebindTextures=I,this.setupRenderTarget=re,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=L,this.isReversedDepthBuffer=function(){return r.buffers.depth.getReversed()}}function wy(e,t){function r(i,a=Di){let n,s=Tt.getTransfer(a);if(i===Ur)return e.UNSIGNED_BYTE;if(i===Tl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return e.UNSIGNED_SHORT_5_5_5_1;if(i===S0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===b0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===x0)return e.BYTE;if(i===M0)return e.SHORT;if(i===Vn)return e.UNSIGNED_SHORT;if(i===El)return e.INT;if(i===ui)return e.UNSIGNED_INT;if(i===Wr)return e.FLOAT;if(i===di)return e.HALF_FLOAT;if(i===w0)return e.ALPHA;if(i===E0)return e.RGB;if(i===ti)return e.RGBA;if(i===Ui)return e.DEPTH_COMPONENT;if(i===ga)return e.DEPTH_STENCIL;if(i===Is)return e.RED;if(i===Rl)return e.RED_INTEGER;if(i===va)return e.RG;if(i===Pl)return e.RG_INTEGER;if(i===Cl)return e.RGBA_INTEGER;if(i===Os||i===Fs||i===zs||i===Bs)if(s===Ut)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Os)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Os)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fs)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zs)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bs)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Nl||i===Ul||i===Dl)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Ll)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nl)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ul)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dl)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Il||i===Ol||i===Fl||i===zl||i===Bl||i===ks||i===kl)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Il||i===Ol)return s===Ut?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Fl)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===zl)return n.COMPRESSED_R11_EAC;if(i===Bl)return n.COMPRESSED_SIGNED_R11_EAC;if(i===ks)return n.COMPRESSED_RG11_EAC;if(i===kl)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===jl||i===ql||i===Yl||i===Jl||i===Kl||i===$l||i===Zl||i===Ql||i===eh)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Vl)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hl)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wl)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xl)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ql)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yl)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$l)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eh)return s===Ut?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===th||i===rh||i===ih)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===th)return s===Ut?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ih)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ah||i===nh||i===Vs||i===sh)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===ah)return n.COMPRESSED_RED_RGTC1_EXT;if(i===nh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vs)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sh)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,Ay=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new li({vertexShader:Ey,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new jr(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ry=class extends _a{constructor(e,t){super();let r=this,i=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,m=null,_=typeof XRWebGLBinding<"u",y=new Ay,g={},f=t.getContextAttributes(),x=null,w=null,S=[],P=[],R=new ye,M=null,p=null,v=new Cr;v.viewport=new Jt;let A=new Cr;A.viewport=new Jt;let T=[v,A],C=new Ag,O=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let ve=S[de];return ve===void 0&&(ve=new xh,S[de]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(de){let ve=S[de];return ve===void 0&&(ve=new xh,S[de]=ve),ve.getGripSpace()},this.getHand=function(de){let ve=S[de];return ve===void 0&&(ve=new xh,S[de]=ve),ve.getHandSpace()};function B(de){let ve=P.indexOf(de.inputSource);if(ve===-1)return;let xe=S[ve];xe!==void 0&&(xe.update(de.inputSource,de.frame,l||n),xe.dispatchEvent({type:de.type,data:de.inputSource}))}function F(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",z);for(let de=0;de<S.length;de++){let ve=P[de];ve!==null&&(P[de]=null,S[de].disconnect(ve))}O=null,N=null,y.reset();for(let de in g)delete g[de];if(e.setRenderTarget(x),u=null,d=null,c=null,i=null,w=null,Ze.stop(),r.isPresenting=!1,e.setPixelRatio(M),e.setSize(R.width,R.height,!1),p!==null){let de=p.camera;de.fov=p.fov,de.zoom=p.zoom,de.updateProjectionMatrix(),p=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){a=de,r.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){s=de,r.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(de){l=de},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(i,t)),c},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(de){if(i=de,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",F),i.addEventListener("inputsourceschange",z),f.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,xe=null,Ve=null;f.depth&&(Ve=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=f.stencil?ga:Ui,xe=f.stencil?Hn:ui);let Qe={colorFormat:t.RGBA8,depthFormat:Ve,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(Qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new ri(d.textureWidth,d.textureHeight,{format:ti,type:Ur,depthTexture:new ts(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new ri(u.framebufferWidth,u.framebufferHeight,{format:ti,type:Ur,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await i.requestReferenceSpace(s),Ze.setContext(i),Ze.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(de){for(let ve=0;ve<de.removed.length;ve++){let xe=de.removed[ve],Ve=P.indexOf(xe);Ve>=0&&(P[Ve]=null,S[Ve].disconnect(xe))}for(let ve=0;ve<de.added.length;ve++){let xe=de.added[ve],Ve=P.indexOf(xe);if(Ve===-1){for(let Ce=0;Ce<S.length;Ce++)if(Ce>=P.length){P.push(xe),Ve=Ce;break}else if(P[Ce]===null){P[Ce]=xe,Ve=Ce;break}if(Ve===-1)break}let Qe=S[Ve];Qe&&Qe.connect(xe)}}let j=new V,G=new V;function K(de,ve,xe){j.setFromMatrixPosition(ve.matrixWorld),G.setFromMatrixPosition(xe.matrixWorld);let Ve=j.distanceTo(G),Qe=ve.projectionMatrix.elements,Ce=xe.projectionMatrix.elements,dt=Qe[14]/(Qe[10]-1),ne=Qe[14]/(Qe[10]+1),ge=(Qe[9]+1)/Qe[5],I=(Qe[9]-1)/Qe[5],re=(Qe[8]-1)/Qe[0],$=(Ce[8]+1)/Ce[0],oe=dt*re,D=dt*$,Y=Ve/(-re+$),q=Y*-re;if(ve.matrixWorld.decompose(de.position,de.quaternion,de.scale),de.translateX(q),de.translateZ(Y),de.matrixWorld.compose(de.position,de.quaternion,de.scale),de.matrixWorldInverse.copy(de.matrixWorld).invert(),Qe[10]===-1)de.projectionMatrix.copy(ve.projectionMatrix),de.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{let L=dt+Y,he=ne+Y,ue=oe-q,pe=D+(Ve-q),E=ge*ne/he*L,b=I*ne/he*L;de.projectionMatrix.makePerspective(ue,pe,E,b,L,he),de.projectionMatrixInverse.copy(de.projectionMatrix).invert()}}function ie(de,ve){ve===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(ve.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(i===null)return;let ve=de.near,xe=de.far;y.texture!==null&&(y.depthNear>0&&(ve=y.depthNear),y.depthFar>0&&(xe=y.depthFar)),C.near=A.near=v.near=ve,C.far=A.far=v.far=xe,(O!==C.near||N!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,N=C.far),C.layers.mask=de.layers.mask|6,v.layers.mask=C.layers.mask&-5,A.layers.mask=C.layers.mask&-3;let Ve=de.parent,Qe=C.cameras;ie(C,Ve);for(let Ce=0;Ce<Qe.length;Ce++)ie(Qe[Ce],Ve);Qe.length===2?K(C,v,A):C.projectionMatrix.copy(v.projectionMatrix),p===null&&de.isPerspectiveCamera&&(p={camera:de,fov:de.fov,zoom:de.zoom}),we(de,C,Ve)};function we(de,ve,xe){xe===null?de.matrix.copy(ve.matrixWorld):(de.matrix.copy(xe.matrixWorld),de.matrix.invert(),de.matrix.multiply(ve.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(ve.projectionMatrix),de.projectionMatrixInverse.copy(ve.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Ys*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(de){o=de,d!==null&&(d.fixedFoveation=de),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=de)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(C)},this.getCameraTexture=function(de){return g[de]};let Ae=null;function Ke(de,ve){if(h=ve.getViewerPose(l||n),m=ve,h!==null){let xe=h.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let Ve=!1;xe.length!==C.cameras.length&&(C.cameras.length=0,Ve=!0);for(let Ce=0;Ce<xe.length;Ce++){let dt=xe[Ce],ne=null;if(u!==null)ne=u.getViewport(dt);else{let I=c.getViewSubImage(d,dt);ne=I.viewport,Ce===0&&(e.setRenderTargetTextures(w,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(w))}let ge=T[Ce];ge===void 0&&(ge=new Cr,ge.layers.enable(Ce),ge.viewport=new Jt,T[Ce]=ge),ge.matrix.fromArray(dt.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(dt.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(ne.x,ne.y,ne.width,ne.height),Ce===0&&(C.matrix.copy(ge.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ve===!0&&C.cameras.push(ge)}let Qe=i.enabledFeatures;if(Qe&&Qe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){c=r.getBinding();let Ce=c.getDepthInformation(xe[0]);Ce&&Ce.isValid&&Ce.texture&&y.init(Ce,i.renderState)}if(Qe&&Qe.includes("camera-access")&&_){e.state.unbindTexture(),c=r.getBinding();for(let Ce=0;Ce<xe.length;Ce++){let dt=xe[Ce].camera;if(dt){let ne=g[dt];ne||(ne=new mu,g[dt]=ne);let ge=c.getCameraImage(dt);ne.sourceTexture=ge}}}}for(let xe=0;xe<S.length;xe++){let Ve=P[xe],Qe=S[xe];Ve!==null&&Qe!==void 0&&Qe.update(Ve,ve,l||n)}Ae&&Ae(de,ve),ve.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ve}),m=null}let Ze=new qu;Ze.setAnimationLoop(Ke),this.setAnimationLoop=function(de){Ae=de},this.dispose=function(){}}},Py=new wt,Md=new gt;Md.set(-1,0,0,0,1,0,0,0,1);function Cy(e,t){function r(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Du(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function a(g,f,x,w,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(g,f):f.isMeshLambertMaterial?(n(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(g,f),d(g,f)):f.isMeshPhongMaterial?(n(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(g,f),u(g,f),f.isMeshPhysicalMaterial&&m(g,f,S)):f.isMeshMatcapMaterial?(n(g,f),_(g,f)):f.isMeshDepthMaterial?n(g,f):f.isMeshDistanceMaterial?(n(g,f),y(g,f)):f.isMeshNormalMaterial?n(g,f):f.isLineBasicMaterial?(s(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,x,w):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,r(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,r(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,r(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Sr&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,r(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Sr&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,r(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,r(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,r(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let x=t.get(f),w=x.envMap,S=x.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Md),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,r(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,r(f.aoMap,g.aoMapTransform))}function s(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,r(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,x,w){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*x,g.scale.value=w*.5,f.map&&(g.map.value=f.map,r(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,r(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,r(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,r(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,r(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,r(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,x){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,r(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,r(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,r(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,r(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,r(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Sr&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,r(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,r(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,r(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,r(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,r(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,r(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,r(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let x=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Ly(e,t,r,i){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,P){let R=P.program;i.uniformBlockBinding(S,R)}function h(S,P){let R=a[S.id];R===void 0&&(g(S),R=c(S),a[S.id]=R,S.addEventListener("dispose",x));let M=P.program;i.updateUBOMapping(S,M);let p=t.render.frame;n[S.id]!==p&&(u(S),n[S.id]=p)}function c(S){let P=d();S.__bindingPointIndex=P;let R=e.createBuffer(),M=S.__size,p=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,R),e.bufferData(e.UNIFORM_BUFFER,M,p),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,P,R),R}function d(){for(let S=0;S<o;S++)if(s.indexOf(S)===-1)return s.push(S),S;return lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let P=a[S.id],R=S.uniforms,M=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,P);for(let p=0,v=R.length;p<v;p++){let A=R[p];if(Array.isArray(A))for(let T=0,C=A.length;T<C;T++)m(A[T],p,T,M);else m(A,p,0,M)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(S,P,R,M){if(y(S,P,R,M)===!0){let p=S.__offset,v=S.value;if(Array.isArray(v)){let A=0;for(let T=0;T<v.length;T++){let C=v[T],O=f(C);_(C,S.__data,A),typeof C!="number"&&typeof C!="boolean"&&!C.isMatrix3&&!ArrayBuffer.isView(C)&&(A+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(v,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,p,S.__data)}}function _(S,P,R){typeof S=="number"||typeof S=="boolean"?P[0]=S:S.isMatrix3?(P[0]=S.elements[0],P[1]=S.elements[1],P[2]=S.elements[2],P[3]=0,P[4]=S.elements[3],P[5]=S.elements[4],P[6]=S.elements[5],P[7]=0,P[8]=S.elements[6],P[9]=S.elements[7],P[10]=S.elements[8],P[11]=0):ArrayBuffer.isView(S)?P.set(new S.constructor(S.buffer,S.byteOffset,P.length)):S.toArray(P,R)}function y(S,P,R,M){let p=S.value,v=P+"_"+R;if(M[v]===void 0)return typeof p=="number"||typeof p=="boolean"?M[v]=p:ArrayBuffer.isView(p)?M[v]=p.slice():M[v]=p.clone(),!0;{let A=M[v];if(typeof p=="number"||typeof p=="boolean"){if(A!==p)return M[v]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(A.equals(p)===!1)return A.copy(p),!0}}return!1}function g(S){let P=S.uniforms,R=0,M=16;for(let v=0,A=P.length;v<A;v++){let T=Array.isArray(P[v])?P[v]:[P[v]];for(let C=0,O=T.length;C<O;C++){let N=T[C],B=Array.isArray(N.value)?N.value:[N.value];for(let F=0,z=B.length;F<z;F++){let j=B[F],G=f(j),K=R%M,ie=K%G.boundary,we=K+ie;R+=ie,we!==0&&M-we<G.storage&&(R+=M-we),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=R,R+=G.storage}}}let p=R%M;return p>0&&(R+=M-p),S.__size=R,S.__cache={},this}function f(S){let P={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(P.boundary=4,P.storage=4):S.isVector2?(P.boundary=8,P.storage=8):S.isVector3||S.isColor?(P.boundary=16,P.storage=12):S.isVector4?(P.boundary=16,P.storage=16):S.isMatrix3?(P.boundary=48,P.storage=48):S.isMatrix4?(P.boundary=64,P.storage=64):S.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(P.boundary=16,P.storage=S.byteLength):at("WebGLRenderer: Unsupported uniform value type.",S),P}function x(S){let P=S.target;P.removeEventListener("dispose",x);let R=s.indexOf(P.__bindingPointIndex);s.splice(R,1),e.deleteBuffer(a[P.id]),delete a[P.id],delete n[P.id]}function w(){for(let S in a)e.deleteBuffer(a[S]);s=[],a={},n={}}return{bind:l,update:h,dispose:w}}var Ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function Uy(){return xi===null&&(xi=new Fh(Ny,16,16,va,di),xi.name="DFG_LUT",xi.minFilter=fr,xi.magFilter=fr,xi.wrapS=ci,xi.wrapT=ci,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Dy=class{constructor(e={}){let{canvas:t=Vf(),context:r=null,depth:i=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Ur}=e;this.isWebGLRenderer=!0;let m;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=r.getContextAttributes().alpha}else m=n;let _=u,y=new Set([Cl,Pl,Rl]),g=new Set([Ur,ui,Vn,Hn,Tl,Al]),f=new Uint32Array(4),x=new Int32Array(4),w=new V,S=null,P=null,R=[],M=[],p=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1,T=null,C=null,O=null,N=null;this._outputColorSpace=mr;let B=0,F=0,z=null,j=-1,G=null,K=new Jt,ie=new Jt,we=null,Ae=new et(0),Ke=0,Ze=t.width,de=t.height,ve=1,xe=null,Ve=null,Qe=new Jt(0,0,Ze,de),Ce=new Jt(0,0,Ze,de),dt=!1,ne=new Bh,ge=!1,I=!1,re=new wt,$=new V,oe=new Jt,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function q(){return z===null?ve:1}let L=r;function he(U,te){return t.getContext(U,te)}let ue,pe,E,b,k,J,le,_e,be,Q,Ee,Re,Oe,fe,De,je,rt,yt,ee,me,Se,ke,qe;try{let U={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r186"),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",lr,!1),t.addEventListener("webglcontextcreationerror",Nt,!1),L===null){let te="webgl2";if(L=he(te,U),L===null)throw he(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(U){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",lr,!1),t.removeEventListener("webglcontextcreationerror",Nt,!1),lt("WebGLRenderer: "+U.message),U}function Te(){ue=new U2(L),ue.init(),Se=new wy(L,ue),pe=new b2(L,ue,e,Se),E=new Sy(L,ue),pe.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),C=L.createFramebuffer(),O=L.createFramebuffer(),N=L.createFramebuffer(),b=new O2(L),k=new ly,J=new by(L,ue,E,k,pe,Se,b),le=new N2(v),_e=new zg(L),ke=new M2(L,_e),be=new D2(L,_e,b,ke),Q=new z2(L,be,_e,ke,b),yt=new F2(L,pe,J),De=new w2(k),Ee=new oy(v,le,ue,pe,ke,De),Re=new Cy(v,k),Oe=new cy,fe=new gy(ue),rt=new x2(v,le,E,Q,m,o),je=new My(v,Q,pe),qe=new Ly(L,b,pe,E),ee=new S2(L,ue,b),me=new I2(L,ue,b),b.programs=Ee.programs,v.capabilities=pe,v.extensions=ue,v.properties=k,v.renderLists=Oe,v.shadowMap=je,v.state=E,v.info=b}_!==Ur&&(p=new k2(_,t.width,t.height,s,i,a));let Be=new Ry(v,L);this.xr=Be,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let U=ue.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=ue.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(U){U!==void 0&&(ve=U,this.setSize(Ze,de,!1))},this.getSize=function(U){return U.set(Ze,de)},this.setSize=function(U,te,ce=!0){if(Be.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}Ze=U,de=te,t.width=Math.floor(U*ve),t.height=Math.floor(te*ve),ce===!0&&(t.style.width=U+"px",t.style.height=te+"px"),p!==null&&p.setSize(t.width,t.height),this.setViewport(0,0,U,te)},this.getDrawingBufferSize=function(U){return U.set(Ze*ve,de*ve).floor()},this.setDrawingBufferSize=function(U,te,ce){Ze=U,de=te,ve=ce,t.width=Math.floor(U*ce),t.height=Math.floor(te*ce),this.setViewport(0,0,U,te)},this.setEffects=function(U){if(_===Ur){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let te=0;te<U.length;te++)if(U[te].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}p.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(K)},this.getViewport=function(U){return U.copy(Qe)},this.setViewport=function(U,te,ce,se){U.isVector4?Qe.set(U.x,U.y,U.z,U.w):Qe.set(U,te,ce,se),E.viewport(K.copy(Qe).multiplyScalar(ve).round())},this.getScissor=function(U){return U.copy(Ce)},this.setScissor=function(U,te,ce,se){U.isVector4?Ce.set(U.x,U.y,U.z,U.w):Ce.set(U,te,ce,se),E.scissor(ie.copy(Ce).multiplyScalar(ve).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(U){E.setScissorTest(dt=U)},this.setOpaqueSort=function(U){xe=U},this.setTransparentSort=function(U){Ve=U},this.getClearColor=function(U){return U.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(U=!0,te=!0,ce=!0){let se=0;if(U){let ae=!1;if(z!==null){let Ne=z.texture.format;ae=y.has(Ne)}if(ae){let Ne=z.texture.type,Fe=g.has(Ne),Ge=rt.getClearColor(),We=rt.getClearAlpha(),ot=Ge.r,Et=Ge.g,Ct=Ge.b;Fe?(f[0]=ot,f[1]=Et,f[2]=Ct,f[3]=We,L.clearBufferuiv(L.COLOR,0,f)):(x[0]=ot,x[1]=Et,x[2]=Ct,x[3]=We,L.clearBufferiv(L.COLOR,0,x))}else se|=L.COLOR_BUFFER_BIT}te&&(se|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(se|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&L.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),T=U},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",lr,!1),t.removeEventListener("webglcontextcreationerror",Nt,!1),rt.dispose(),Oe.dispose(),fe.dispose(),k.dispose(),le.dispose(),Q.dispose(),ke.dispose(),qe.dispose(),Ee.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",wp),Be.removeEventListener("sessionend",Ep),ka.stop()};function ht(U){U.preventDefault(),qs("WebGLRenderer: Context Lost."),A=!0}function lr(){qs("WebGLRenderer: Context Restored."),A=!1;let U=b.autoReset,te=je.enabled,ce=je.autoUpdate,se=je.needsUpdate,ae=je.type;Te(),b.autoReset=U,je.enabled=te,je.autoUpdate=ce,je.needsUpdate=se,je.type=ae}function Nt(U){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Pi(U){let te=U.target;te.removeEventListener("dispose",Pi),Zi(te)}function Zi(U){Ax(U),k.remove(U)}function Ax(U){let te=k.get(U).programs;te!==void 0&&(te.forEach(function(ce){Ee.releaseProgram(ce)}),U.isShaderMaterial&&Ee.releaseShaderCache(U))}this.renderBufferDirect=function(U,te,ce,se,ae,Ne){te===null&&(te=D);let Fe=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ge=Cx(U,te,ce,se,ae);E.setMaterial(se,Fe);let We=ce.index,ot=1;if(se.wireframe===!0){if(We=be.getWireframeAttribute(ce),We===void 0)return;ot=2}let Et=ce.drawRange,Ct=ce.attributes.position,tt=Et.start*ot,It=(Et.start+Et.count)*ot;Ne!==null&&(tt=Math.max(tt,Ne.start*ot),It=Math.min(It,(Ne.start+Ne.count)*ot)),We!==null?(tt=Math.max(tt,0),It=Math.min(It,We.count)):Ct!=null&&(tt=Math.max(tt,0),It=Math.min(It,Ct.count));let ir=It-tt;if(ir<0||ir===1/0)return;ke.setup(ae,se,Ge,ce,We);let Bt,kt=ee;if(We!==null&&(Bt=_e.get(We),kt=me,kt.setIndex(Bt)),ae.isMesh)se.wireframe===!0?(E.setLineWidth(se.wireframeLinewidth*q()),kt.setMode(L.LINES)):kt.setMode(L.TRIANGLES);else if(ae.isLine){let Yt=se.linewidth;Yt===void 0&&(Yt=1),E.setLineWidth(Yt*q()),ae.isLineSegments?kt.setMode(L.LINES):ae.isLineLoop?kt.setMode(L.LINE_LOOP):kt.setMode(L.LINE_STRIP)}else ae.isPoints?kt.setMode(L.POINTS):ae.isSprite&&kt.setMode(L.TRIANGLES);if(ae.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))kt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Yt=ae._multiDrawStarts,Ye=ae._multiDrawCounts,Rr=ae._multiDrawCount,Va=We?_e.get(We).bytesPerElement:1,ei=k.get(se).currentProgram.getUniforms();for(let Ci=0;Ci<Rr;Ci++)ei.setValue(L,"_gl_DrawID",Ci),kt.render(Yt[Ci]/Va,Ye[Ci])}else if(ae.isInstancedMesh)kt.renderInstances(tt,ir,ae.count);else if(ce.isInstancedBufferGeometry){let Yt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ye=Math.min(ce.instanceCount,Yt);kt.renderInstances(tt,ir,Ye)}else kt.render(tt,ir)};function bp(U,te,ce,se){T!==null&&U.isNodeMaterial&&T.setObject(se,U),ge===!0&&De.setState(U,ce,!1),U.transparent===!0&&U.side===pt&&U.forceSinglePass===!1?(U.side=Sr,U.needsUpdate=!0,hl(U,te,se),U.side=pa,U.needsUpdate=!0,hl(U,te,se),U.side=pt):hl(U,te,se)}this.compile=function(U,te,ce=null){ce===null&&(ce=U),T!==null&&T.renderStart(U,te,ce),P=fe.get(ce),P.init(te),M.push(P),ce.traverseVisible(function(ae){ae.isLight&&ae.layers.test(te.layers)&&(P.pushLight(ae),ae.castShadow&&P.pushShadow(ae))}),U!==ce&&U.traverseVisible(function(ae){ae.isLight&&ae.layers.test(te.layers)&&(P.pushLight(ae),ae.castShadow&&P.pushShadow(ae))}),P.setupLights(),T!==null&&T.updateLights(P.state.lightsArray),I=this.localClippingEnabled,ge=De.init(this.clippingPlanes,I),ge===!0&&De.setGlobalState(this.clippingPlanes,te),T!==null&&je.render(P.state.shadowsArray,ce,te);let se=new Set;return U.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ne=ae.material;if(Ne)if(Array.isArray(Ne))for(let Fe=0;Fe<Ne.length;Fe++){let Ge=Ne[Fe];bp(Ge,ce,te,ae),se.add(Ge)}else bp(Ne,ce,te,ae),se.add(Ne)}),P=M.pop(),T!==null&&T.renderEnd(),se},this.compileAsync=function(U,te,ce=null){let se=this.compile(U,te,ce);return new Promise(ae=>{function Ne(){if(se.forEach(function(Fe){let Ge=k.get(Fe).currentProgram;(Ge===void 0||Ge.isReady())&&se.delete(Fe)}),se.size===0){ae(U);return}setTimeout(Ne,10)}ue.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let a0=null;function Rx(U){a0&&a0(U)}function wp(){ka.stop()}function Ep(){ka.start()}let ka=new qu;ka.setAnimationLoop(Rx),typeof self<"u"&&ka.setContext(self),this.setAnimationLoop=function(U){a0=U,Be.setAnimationLoop(U),U===null?ka.stop():ka.start()},Be.addEventListener("sessionstart",wp),Be.addEventListener("sessionend",Ep),this.render=function(U,te){if(te!==void 0&&te.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;T!==null&&T.renderStart(U,te);let ce=Be.enabled===!0&&Be.isPresenting===!0,se=p!==null&&(z===null||ce)&&p.begin(v,z);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(p===null||p.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(te),te=Be.getCamera()),U.isScene===!0&&U.onBeforeRender(v,U,te,z),P=fe.get(U,M.length),P.init(te),P.state.textureUnits=J.getTextureUnits(),M.push(P),re.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),ne.setFromProjectionMatrix(re,pi,te.reversedDepth),I=this.localClippingEnabled,ge=De.init(this.clippingPlanes,I),S=Oe.get(U,R.length),S.init(),R.push(S),Be.enabled===!0&&Be.isPresenting===!0){let Ne=v.xr.getDepthSensingMesh();Ne!==null&&n0(Ne,te,-1/0,v.sortObjects)}n0(U,te,0,v.sortObjects),S.finish(),T!==null&&T.updateLights(P.state.lightsArray),v.sortObjects===!0&&S.sort(xe,Ve),Y=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,Y&&rt.addToRenderList(S,U),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ge===!0&&De.beginShadows();let ae=P.state.shadowsArray;if(je.render(ae,U,te),ge===!0&&De.endShadows(),(se&&p.hasRenderPass())===!1){let Ne=S.opaque,Fe=S.transmissive;if(P.setupLights(),te.isArrayCamera){let Ge=te.cameras;if(Fe.length>0)for(let We=0,ot=Ge.length;We<ot;We++){let Et=Ge[We];Ap(Ne,Fe,U,Et)}Y&&rt.render(U);for(let We=0,ot=Ge.length;We<ot;We++){let Et=Ge[We];Tp(S,U,Et,Et.viewport)}}else Fe.length>0&&Ap(Ne,Fe,U,te),Y&&rt.render(U),Tp(S,U,te)}z!==null&&F===0&&(J.updateMultisampleRenderTarget(z),J.updateRenderTargetMipmap(z)),se&&p.end(v),U.isScene===!0&&U.onAfterRender(v,U,te),ke.resetDefaultState(),j=-1,G=null,M.pop(),M.length>0?(P=M[M.length-1],J.setTextureUnits(P.state.textureUnits),ge===!0&&De.setGlobalState(v.clippingPlanes,P.state.camera)):P=null,R.pop(),R.length>0?S=R[R.length-1]:S=null,T!==null&&T.renderEnd()};function n0(U,te,ce,se){if(U.visible===!1)return;if(U.layers.test(te.layers)){if(U.isGroup)ce=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(te);else if(U.isLightProbeGrid)P.pushLightProbeGrid(U);else if(U.isLight)P.pushLight(U),U.castShadow&&P.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||U.intersectsFrustum(ne)){se&&oe.setFromMatrixPosition(U.matrixWorld).applyMatrix4(re);let Ne=Q.update(U),Fe=U.material;Fe.visible&&S.push(U,Ne,Fe,ce,oe.z,null,te)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||U.intersectsFrustum(ne))){let Ne=Q.update(U),Fe=U.material;if(se&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),oe.copy(U.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),oe.copy(Ne.boundingSphere.center)),oe.applyMatrix4(U.matrixWorld).applyMatrix4(re)),Array.isArray(Fe)){let Ge=Ne.groups;for(let We=0,ot=Ge.length;We<ot;We++){let Et=Ge[We],Ct=Fe[Et.materialIndex];Ct&&Ct.visible&&S.push(U,Ne,Ct,ce,oe.z,Et,te)}}else Fe.visible&&S.push(U,Ne,Fe,ce,oe.z,null,te)}}let ae=U.children;for(let Ne=0,Fe=ae.length;Ne<Fe;Ne++)n0(ae[Ne],te,ce,se)}function Tp(U,te,ce,se){let{opaque:ae,transmissive:Ne,transparent:Fe}=U;P.setupLightsView(ce),ge===!0&&De.setGlobalState(v.clippingPlanes,ce),se&&E.viewport(K.copy(se)),ae.length>0&&ll(ae,te,ce),Ne.length>0&&ll(Ne,te,ce),Fe.length>0&&ll(Fe,te,ce),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Ap(U,te,ce,se){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[se.id]===void 0){let Ct=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[se.id]=new ri(1,1,{generateMipmaps:!0,type:Ct?di:Ur,minFilter:ma,samples:Math.max(4,pe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let ae=P.state.transmissionRenderTarget[se.id],Ne=se.viewport||K;ae.setSize(Ne.z*v.transmissionResolutionScale,Ne.w*v.transmissionResolutionScale);let Fe=v.getRenderTarget(),Ge=v.getActiveCubeFace(),We=v.getActiveMipmapLevel();v.setRenderTarget(ae),v.getClearColor(Ae),Ke=v.getClearAlpha(),Ke<1&&v.setClearColor(16777215,.5),v.clear(),Y&&rt.render(ce);let ot=v.toneMapping;v.toneMapping=hi;let Et=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),P.setupLightsView(se),ge===!0&&De.setGlobalState(v.clippingPlanes,se),ll(U,ce,se),J.updateMultisampleRenderTarget(ae),J.updateRenderTargetMipmap(ae),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let tt=0,It=te.length;tt<It;tt++){let ir=te[tt],{object:Bt,geometry:kt,material:Yt,group:Ye}=ir;if(Yt.side===pt&&Bt.layers.test(se.layers)){let Rr=Yt.side;Yt.side=Sr,Yt.needsUpdate=!0,Rp(Bt,ce,se,kt,Yt,Ye),Yt.side=Rr,Yt.needsUpdate=!0,Ct=!0}}Ct===!0&&(J.updateMultisampleRenderTarget(ae),J.updateRenderTargetMipmap(ae))}v.setRenderTarget(Fe,Ge,We),v.setClearColor(Ae,Ke),Et!==void 0&&(se.viewport=Et),v.toneMapping=ot}function ll(U,te,ce){let se=te.isScene===!0?te.overrideMaterial:null;for(let ae=0,Ne=U.length;ae<Ne;ae++){let Fe=U[ae],{object:Ge,geometry:We,group:ot}=Fe,Et=Fe.material;Et.allowOverride===!0&&se!==null&&(Et=se),Ge.layers.test(ce.layers)&&Rp(Ge,te,ce,We,Et,ot)}}function Rp(U,te,ce,se,ae,Ne){T!==null&&ae.isNodeMaterial&&T.setObject(U,ae),U.onBeforeRender(v,te,ce,se,ae,Ne),U.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ae.onBeforeRender(v,te,ce,se,U,Ne),ae.transparent===!0&&ae.side===pt&&ae.forceSinglePass===!1?(ae.side=Sr,ae.needsUpdate=!0,v.renderBufferDirect(ce,te,se,ae,U,Ne),ae.side=pa,ae.needsUpdate=!0,v.renderBufferDirect(ce,te,se,ae,U,Ne),ae.side=pt):v.renderBufferDirect(ce,te,se,ae,U,Ne),U.onAfterRender(v,te,ce,se,ae,Ne)}function hl(U,te,ce){te.isScene!==!0&&(te=D);let se=k.get(U),ae=P.state.lights,Ne=P.state.shadowsArray,Fe=ae.state.version,Ge=Ee.getParameters(U,ae.state,Ne,te,ce,P.state.lightProbeGridArray),We=Ee.getProgramCacheKey(Ge),ot=se.programs;se.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?te.environment:null,se.fog=te.fog;let Et=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;se.envMap=le.get(U.envMap||se.environment,Et),se.envMapRotation=se.environment!==null&&U.envMap===null?te.environmentRotation:U.envMapRotation,ot===void 0&&(U.addEventListener("dispose",Pi),ot=new Map,se.programs=ot);let Ct=ot.get(We);if(Ct!==void 0){if(se.currentProgram===Ct&&se.lightsStateVersion===Fe)return Cp(U,Ge),Ct}else Ge.uniforms=Ee.getUniforms(U),T!==null&&U.isNodeMaterial&&T.build(U,ce,Ge),U.onBeforeCompile(Ge,v),Ct=Ee.acquireProgram(Ge,We),ot.set(We,Ct),se.uniforms=Ge.uniforms;let tt=se.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(tt.clippingPlanes=De.uniform),Cp(U,Ge),se.needsLights=Nx(U),se.lightsStateVersion=Fe,se.needsLights&&(tt.ambientLightColor.value=ae.state.ambient,tt.lightProbe.value=ae.state.probe,tt.sunLights.value=ae.state.sun,tt.sunLightShadows.value=ae.state.sunShadow,tt.directionalLights.value=ae.state.directional,tt.directionalLightShadows.value=ae.state.directionalShadow,tt.spotLights.value=ae.state.spot,tt.spotLightShadows.value=ae.state.spotShadow,tt.rectAreaLights.value=ae.state.rectArea,tt.ltc_1.value=ae.state.rectAreaLTC1,tt.ltc_2.value=ae.state.rectAreaLTC2,tt.pointLights.value=ae.state.point,tt.pointLightShadows.value=ae.state.pointShadow,tt.hemisphereLights.value=ae.state.hemi,tt.sunShadowMatrix.value=ae.state.sunShadowMatrix,tt.sunShadowCascade.value=ae.state.sunShadowCascade,tt.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,tt.spotLightMatrix.value=ae.state.spotLightMatrix,tt.spotLightMap.value=ae.state.spotLightMap,tt.pointShadowMatrix.value=ae.state.pointShadowMatrix),se.lightProbeGrid=P.state.lightProbeGridArray.length>0,se.currentProgram=Ct,se.uniformsList=null,Ct}function Pp(U){if(U.uniformsList===null){let te=U.currentProgram.getUniforms();U.uniformsList=Io.seqWithValue(te.seq,U.uniforms)}return U.uniformsList}function Cp(U,te){let ce=k.get(U);ce.outputColorSpace=te.outputColorSpace,ce.batching=te.batching,ce.batchingColor=te.batchingColor,ce.instancing=te.instancing,ce.instancingColor=te.instancingColor,ce.instancingMorph=te.instancingMorph,ce.skinning=te.skinning,ce.morphTargets=te.morphTargets,ce.morphNormals=te.morphNormals,ce.morphColors=te.morphColors,ce.morphTargetsCount=te.morphTargetsCount,ce.numClippingPlanes=te.numClippingPlanes,ce.numIntersection=te.numClipIntersection,ce.vertexAlphas=te.vertexAlphas,ce.vertexTangents=te.vertexTangents,ce.toneMapping=te.toneMapping}function Px(U,te){if(U.length===0)return null;if(U.length===1)return U[0].texture!==null?U[0]:null;w.setFromMatrixPosition(te.matrixWorld);for(let ce=0,se=U.length;ce<se;ce++){let ae=U[ce];if(ae.texture!==null&&ae.boundingBox.containsPoint(w))return ae}return null}function Cx(U,te,ce,se,ae){te.isScene!==!0&&(te=D),J.resetTextureUnits();let Ne=te.fog,Fe=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?te.environment:null,Ge=z===null?v.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Tt.workingColorSpace,We=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,ot=le.get(se.envMap||Fe,We),Et=se.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Ct=!!ce.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),tt=!!ce.morphAttributes.position,It=!!ce.morphAttributes.normal,ir=!!ce.morphAttributes.color,Bt=hi;se.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Bt=v.toneMapping);let kt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Yt=kt!==void 0?kt.length:0,Ye=k.get(se),Rr=P.state.lights;if(ge===!0&&(I===!0||U!==G)){let Ft=U===G&&se.id===j;De.setState(se,U,Ft)}let Va=!1;se.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Rr.state.version||Ye.outputColorSpace!==Ge||ae.isBatchedMesh&&Ye.batching===!1||!ae.isBatchedMesh&&Ye.batching===!0||ae.isBatchedMesh&&Ye.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Ye.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Ye.instancing===!1||!ae.isInstancedMesh&&Ye.instancing===!0||ae.isSkinnedMesh&&Ye.skinning===!1||!ae.isSkinnedMesh&&Ye.skinning===!0||ae.isInstancedMesh&&Ye.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ye.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ye.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ye.instancingMorph===!1&&ae.morphTexture!==null||Ye.envMap!==ot||se.fog===!0&&Ye.fog!==Ne||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==De.numPlanes||Ye.numIntersection!==De.numIntersection)||Ye.vertexAlphas!==Et||Ye.vertexTangents!==Ct||Ye.morphTargets!==tt||Ye.morphNormals!==It||Ye.morphColors!==ir||Ye.toneMapping!==Bt||Ye.morphTargetsCount!==Yt||!!Ye.lightProbeGrid!=P.state.lightProbeGridArray.length>0)&&(Va=!0):(Va=!0,Ye.__version=se.version);let ei=Ye.currentProgram;Va===!0&&(ei=hl(se,te,ae),T&&se.isNodeMaterial&&T.onUpdateProgram(se,ei,Ye));let Ci=!1,ua=!1,Un=!1,Ot=ei.getUniforms(),Zt=Ye.uniforms;if(E.useProgram(ei.program)&&(Ci=!0,ua=!0,Un=!0),se.id!==j&&(j=se.id,ua=!0),Ye.needsLights){let Ft=Px(P.state.lightProbeGridArray,ae);Ye.lightProbeGrid!==Ft&&(Ye.lightProbeGrid=Ft,ua=!0)}if(Ci||G!==U){E.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Ot.setValue(L,"projectionMatrix",U.projectionMatrix),Ot.setValue(L,"viewMatrix",U.matrixWorldInverse);let Ft=Ot.map.cameraPosition;Ft!==void 0&&Ft.setValue(L,$.setFromMatrixPosition(U.matrixWorld)),pe.logarithmicDepthBuffer&&Ot.setValue(L,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Ot.setValue(L,"isOrthographic",U.isOrthographicCamera===!0),G!==U&&(G=U,ua=!0,Un=!0)}if(Ye.needsLights&&(Rr.state.sunShadowMap.length>0&&Ot.setValue(L,"sunShadowMap",Rr.state.sunShadowMap,J),Rr.state.directionalShadowMap.length>0&&Ot.setValue(L,"directionalShadowMap",Rr.state.directionalShadowMap,J),Rr.state.spotShadowMap.length>0&&Ot.setValue(L,"spotShadowMap",Rr.state.spotShadowMap,J),Rr.state.pointShadowMap.length>0&&Ot.setValue(L,"pointShadowMap",Rr.state.pointShadowMap,J)),ae.isSkinnedMesh){Ot.setOptional(L,ae,"bindMatrix"),Ot.setOptional(L,ae,"bindMatrixInverse");let Ft=ae.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Ot.setValue(L,"boneTexture",Ft.boneTexture,J))}ae.isBatchedMesh&&(Ot.setOptional(L,ae,"batchingTexture"),Ot.setValue(L,"batchingTexture",ae._matricesTexture,J),Ot.setOptional(L,ae,"batchingIdTexture"),Ot.setValue(L,"batchingIdTexture",ae._indirectTexture,J),Ot.setOptional(L,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Ot.setValue(L,"batchingColorTexture",ae._colorsTexture,J));let da=ce.morphAttributes;if((da.position!==void 0||da.normal!==void 0||da.color!==void 0)&&yt.update(ae,ce,ei),(ua||Ye.receiveShadow!==ae.receiveShadow)&&(Ye.receiveShadow=ae.receiveShadow,Ot.setValue(L,"receiveShadow",ae.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&te.environment!==null&&(Zt.envMapIntensity.value=te.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Uy()),ua){if(Ot.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&Lx(Zt,Un),Ne&&se.fog===!0&&Re.refreshFogUniforms(Zt,Ne),Re.refreshMaterialUniforms(Zt,se,ve,de,P.state.transmissionRenderTarget[U.id]),Ye.needsLights&&Ye.lightProbeGrid){let Ft=Ye.lightProbeGrid;Zt.probesSH.value=Ft.texture,Zt.probesMin.value.copy(Ft.boundingBox.min),Zt.probesMax.value.copy(Ft.boundingBox.max),Zt.probesResolution.value.copy(Ft.resolution)}Io.upload(L,Pp(Ye),Zt,J)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Io.upload(L,Pp(Ye),Zt,J),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Ot.setValue(L,"center",ae.center),Ot.setValue(L,"modelViewMatrix",ae.modelViewMatrix),Ot.setValue(L,"normalMatrix",ae.normalMatrix),Ot.setValue(L,"modelMatrix",ae.matrixWorld),se.uniformsGroups!==void 0){let Ft=se.uniformsGroups;for(let Ls=0,Dn=Ft.length;Ls<Dn;Ls++){let Np=Ft[Ls];qe.update(Np,ei),qe.bind(Np,ei)}}return ei}function Lx(U,te){U.ambientLightColor.needsUpdate=te,U.lightProbe.needsUpdate=te,U.sunLights.needsUpdate=te,U.sunLightShadows.needsUpdate=te,U.directionalLights.needsUpdate=te,U.directionalLightShadows.needsUpdate=te,U.pointLights.needsUpdate=te,U.pointLightShadows.needsUpdate=te,U.spotLights.needsUpdate=te,U.spotLightShadows.needsUpdate=te,U.rectAreaLights.needsUpdate=te,U.hemisphereLights.needsUpdate=te}function Nx(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(U,te,ce){let se=k.get(U);se.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),k.get(U.texture).__webglTexture=te,k.get(U.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ce,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,te){let ce=k.get(U);ce.__webglFramebuffer=te,ce.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(U,te=0,ce=0){z=U,B=te,F=ce;let se=null,ae=!1,Ne=!1;if(U){let Fe=k.get(U);if(Fe.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(L.FRAMEBUFFER,Fe.__webglFramebuffer),K.copy(U.viewport),ie.copy(U.scissor),we=U.scissorTest,E.viewport(K),E.scissor(ie),E.setScissorTest(we),j=-1;return}else if(Fe.__webglFramebuffer===void 0)J.setupRenderTarget(U);else if(Fe.__hasExternalTextures)J.rebindTextures(U,k.get(U.texture).__webglTexture,k.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let ot=U.depthTexture;if(Fe.__boundDepthTexture!==ot){if(ot!==null&&k.has(ot)&&(U.width!==ot.image.width||U.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(U)}}let Ge=U.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ne=!0);let We=k.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(We[te])?se=We[te][ce]:se=We[te],ae=!0):U.samples>0&&J.useMultisampledRTT(U)===!1?se=k.get(U).__webglMultisampledFramebuffer:Array.isArray(We)?se=We[ce]:se=We,K.copy(U.viewport),ie.copy(U.scissor),we=U.scissorTest}else K.copy(Qe).multiplyScalar(ve).floor(),ie.copy(Ce).multiplyScalar(ve).floor(),we=dt;if(ce!==0&&(se=C),E.bindFramebuffer(L.FRAMEBUFFER,se)&&E.drawBuffers(U,se),E.viewport(K),E.scissor(ie),E.setScissorTest(we),ae){let Fe=k.get(U.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+te,Fe.__webglTexture,ce)}else if(Ne){let Fe=te;for(let Ge=0;Ge<U.textures.length;Ge++){let We=k.get(U.textures[Ge]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ge,We.__webglTexture,ce,Fe)}}else if(U!==null&&ce!==0){let Fe=k.get(U.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,ce)}j=-1};function Lp(U){let te=k.get(U);return(te.__readFormat!==U.format||te.__readType!==U.type)&&(te.__readFormat=U.format,te.__readType=U.type,te.__formatReadable=pe.textureFormatReadable(U.format),te.__typeReadable=pe.textureTypeReadable(U.type)),te}this.readRenderTargetPixels=function(U,te,ce,se,ae,Ne,Fe,Ge=0){if(!(U&&U.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=k.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Fe!==void 0&&(We=We[Fe]),We){E.bindFramebuffer(L.FRAMEBUFFER,We);try{let ot=U.textures[Ge],Et=ot.format,Ct=ot.type;U.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ge);let tt=Lp(ot);if(tt.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=U.width-se&&ce>=0&&ce<=U.height-ae&&L.readPixels(te,ce,se,ae,Se.convert(Et),Se.convert(Ct),Ne)}finally{let ot=z!==null?k.get(z).__webglFramebuffer:null;E.bindFramebuffer(L.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(U,te,ce,se,ae,Ne,Fe,Ge=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=k.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Fe!==void 0&&(We=We[Fe]),We)if(te>=0&&te<=U.width-se&&ce>=0&&ce<=U.height-ae){E.bindFramebuffer(L.FRAMEBUFFER,We);let ot=U.textures[Ge],Et=ot.format,Ct=ot.type;U.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ge);let tt=Lp(ot);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,It),L.bufferData(L.PIXEL_PACK_BUFFER,Ne.byteLength,L.STREAM_READ),L.readPixels(te,ce,se,ae,Se.convert(Et),Se.convert(Ct),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let ir=z!==null?k.get(z).__webglFramebuffer:null;E.bindFramebuffer(L.FRAMEBUFFER,ir);let Bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Hf(L,Bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,It),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ne),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(It),L.deleteSync(Bt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,te=null,ce=0){let se=Math.pow(2,-ce),ae=Math.floor(U.image.width*se),Ne=Math.floor(U.image.height*se),Fe=te!==null?te.x:0,Ge=te!==null?te.y:0;J.setTexture2D(U,0),L.copyTexSubImage2D(L.TEXTURE_2D,ce,0,0,Fe,Ge,ae,Ne),E.unbindTexture()},this.copyTextureToTexture=function(U,te,ce=null,se=null,ae=0,Ne=0){let Fe,Ge,We,ot,Et,Ct,tt,It,ir,Bt=U.isCompressedTexture?U.mipmaps[Ne]:U.image;if(ce!==null)Fe=ce.max.x-ce.min.x,Ge=ce.max.y-ce.min.y,We=ce.isBox3?ce.max.z-ce.min.z:1,ot=ce.min.x,Et=ce.min.y,Ct=ce.isBox3?ce.min.z:0;else{let Zt=Math.pow(2,-ae);Fe=Math.floor(Bt.width*Zt),Ge=Math.floor(Bt.height*Zt),U.isDataArrayTexture?We=Bt.depth:U.isData3DTexture?We=Math.floor(Bt.depth*Zt):We=1,ot=0,Et=0,Ct=0}se!==null?(tt=se.x,It=se.y,ir=se.z):(tt=0,It=0,ir=0);let kt=Se.convert(te.format),Yt=Se.convert(te.type),Ye;te.isData3DTexture?(J.setTexture3D(te,0),Ye=L.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(J.setTexture2DArray(te,0),Ye=L.TEXTURE_2D_ARRAY):(J.setTexture2D(te,0),Ye=L.TEXTURE_2D),E.activeTexture(L.TEXTURE0),E.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,te.flipY),E.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),E.pixelStorei(L.UNPACK_ALIGNMENT,te.unpackAlignment);let Rr=E.getParameter(L.UNPACK_ROW_LENGTH),Va=E.getParameter(L.UNPACK_IMAGE_HEIGHT),ei=E.getParameter(L.UNPACK_SKIP_PIXELS),Ci=E.getParameter(L.UNPACK_SKIP_ROWS),ua=E.getParameter(L.UNPACK_SKIP_IMAGES);E.pixelStorei(L.UNPACK_ROW_LENGTH,Bt.width),E.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Bt.height),E.pixelStorei(L.UNPACK_SKIP_PIXELS,ot),E.pixelStorei(L.UNPACK_SKIP_ROWS,Et),E.pixelStorei(L.UNPACK_SKIP_IMAGES,Ct);let Un=U.isDataArrayTexture||U.isData3DTexture,Ot=te.isDataArrayTexture||te.isData3DTexture;if(U.isDepthTexture){let Zt=k.get(U),da=k.get(te),Ft=k.get(Zt.__renderTarget),Ls=k.get(da.__renderTarget);E.bindFramebuffer(L.READ_FRAMEBUFFER,Ft.__webglFramebuffer),E.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ls.__webglFramebuffer);for(let Dn=0;Dn<We;Dn++)Un&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,k.get(U).__webglTexture,ae,Ct+Dn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,k.get(te).__webglTexture,Ne,ir+Dn)),L.blitFramebuffer(ot,Et,Fe,Ge,tt,It,Fe,Ge,L.DEPTH_BUFFER_BIT,L.NEAREST);E.bindFramebuffer(L.READ_FRAMEBUFFER,null),E.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ae!==0||U.isRenderTargetTexture||k.has(U)){let Zt=k.get(U),da=k.get(te);E.bindFramebuffer(L.READ_FRAMEBUFFER,O),E.bindFramebuffer(L.DRAW_FRAMEBUFFER,N);for(let Ft=0;Ft<We;Ft++)Un?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zt.__webglTexture,ae,Ct+Ft):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zt.__webglTexture,ae),Ot?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,da.__webglTexture,Ne,ir+Ft):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,da.__webglTexture,Ne),ae!==0?L.blitFramebuffer(ot,Et,Fe,Ge,tt,It,Fe,Ge,L.COLOR_BUFFER_BIT,L.NEAREST):Ot?L.copyTexSubImage3D(Ye,Ne,tt,It,ir+Ft,ot,Et,Fe,Ge):L.copyTexSubImage2D(Ye,Ne,tt,It,ot,Et,Fe,Ge);E.bindFramebuffer(L.READ_FRAMEBUFFER,null),E.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ot?U.isDataTexture||U.isData3DTexture?L.texSubImage3D(Ye,Ne,tt,It,ir,Fe,Ge,We,kt,Yt,Bt.data):te.isCompressedArrayTexture?L.compressedTexSubImage3D(Ye,Ne,tt,It,ir,Fe,Ge,We,kt,Bt.data):L.texSubImage3D(Ye,Ne,tt,It,ir,Fe,Ge,We,kt,Yt,Bt):U.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ne,tt,It,Fe,Ge,kt,Yt,Bt.data):U.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ne,tt,It,Bt.width,Bt.height,kt,Bt.data):L.texSubImage2D(L.TEXTURE_2D,Ne,tt,It,Fe,Ge,kt,Yt,Bt);E.pixelStorei(L.UNPACK_ROW_LENGTH,Rr),E.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Va),E.pixelStorei(L.UNPACK_SKIP_PIXELS,ei),E.pixelStorei(L.UNPACK_SKIP_ROWS,Ci),E.pixelStorei(L.UNPACK_SKIP_IMAGES,ua),Ne===0&&te.generateMipmaps&&L.generateMipmap(Ye),E.unbindTexture()},this.initRenderTarget=function(U){k.get(U).__webglFramebuffer===void 0&&J.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?J.setTextureCube(U,0):U.isData3DTexture?J.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?J.setTexture2DArray(U,0):J.setTexture2D(U,0),E.unbindTexture()},this.resetState=function(){B=0,F=0,z=null,E.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}},Sd={};o0(Sd,{C:()=>Ue,Frame:()=>Lr,Mesh:()=>rr,U:()=>Kt,addFloor:()=>Xi,addOb:()=>$t,board:()=>Si,box:()=>ze,buildWorld:()=>jd,cables:()=>wc,crown:()=>na,cyl:()=>Tr,data:()=>xs,doors:()=>bs,farLit:()=>Uc,flags:()=>Rc,floors:()=>Ss,getStrip:()=>Ms,groundAt:()=>Mt,heightAt:()=>bt,inHouse:()=>Kr,isWater:()=>Ia,lampMat:()=>Yo,landmarks:()=>Xt,local:()=>bn,lod:()=>Jd,mats:()=>xr,me:()=>tr,movers:()=>bi,obstacles:()=>Da,onRoad:()=>Sn,opening:()=>yr,paths:()=>zt,poolMat:()=>Jo,setCane:()=>Lc,setNight:()=>qd,setTurf:()=>qo,stripMat:()=>Nc,surfaceAt:()=>Vr,sway:()=>Cc,tickWorld:()=>Zd,trunkGeo:()=>sa});var Rt=(e=>()=>(e=e*16807%2147483647)/2147483647)(9292),Z=(e,t)=>e+(t-e)*Rt(),st=e=>e[Math.floor(Rt()*e.length)];function bd(e,t,r){let i=document.createElement("canvas");return i.width=e,i.height=t,r(i.getContext("2d"),e,t),i}function Wt(e,t,r,i={}){let a=new fu(bd(e,t,r));return a.wrapS=a.wrapT=i.clamp?ci:Us,i.linear||(a.colorSpace=mr),a.anisotropy=8,a}var wd=(e,t,r,i,a,n,s)=>{for(let o=0;o<i;o++){e.fillStyle=st(a),e.globalAlpha=Z(.05,.3);let l=Z(n,s);e.fillRect(Z(0,t),Z(0,r),l,l)}e.globalAlpha=1},Ra=(e,t,r,i,a,n,s,o)=>{for(let l=0;l<i;l++){let h=Z(n,s),c=Z(0,t),d=Z(0,r),u=st(a),m=Z(.3,1)*o,_=Z(.6,1.5);for(let y of[-t,0,t])for(let g of[-r,0,r]){if(c+y<-h*1.6||c+y>t+h*1.6||d+g<-h||d+g>r+h)continue;e.save(),e.translate(c+y,d+g),e.scale(_,1);let f=e.createRadialGradient(0,0,0,0,0,h);f.addColorStop(0,`rgba(${u},${m})`),f.addColorStop(1,`rgba(${u},0)`),e.fillStyle=f,e.fillRect(-h,-h,2*h,2*h),e.restore()}}},Pa=(e,t,r,i,a,n,s,o=.5)=>{for(let l=0;l<i;l++)e.fillStyle=`rgba(${st(a)},${Z(.1,o)})`,e.beginPath(),e.ellipse(Z(0,t),Z(0,r),Z(n,s),Z(n,s)*.7,Z(0,3),0,7),e.fill()},Fo=(e,t,r,i,a,n,s)=>{e.strokeStyle=n,e.lineWidth=s,e.beginPath(),e.moveTo(t,r);let o=Z(0,6.28);for(let l=0;l<i;l++)o+=Z(-.7,.7),t+=Math.cos(o)*a,r+=Math.sin(o)*a,e.lineTo(t,r);e.stroke()},ut={},Ed=(e,t,r,i)=>{e.globalCompositeOperation="destination-out";for(let a=0;a<620;a++){let n=Rt()<.5,s=Z(4,i*.55),o=n?Z(-4,i*.55):t-Z(-4,i*.55),l=Z(0,r);for(let h of[-r,0,r]){let c=e.createRadialGradient(o,l+h,0,o,l+h,s);c.addColorStop(0,"rgba(0,0,0,.75)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(o-s,l+h-s,2*s,2*s)}}e.globalCompositeOperation="source-over"};function Iy(){ut.tile=Wt(1024,1024,(r,i,a)=>{r.fillStyle="#8c4a30",r.fillRect(0,0,i,a);let n=16,s=14,o=i/n,l=a/s;for(let h=0;h<s;h++)for(let c=0;c<n;c++){let d=Z(-1,1),u=c*o,m=h*l;r.fillStyle=`hsl(${15+d*5},${50+d*9}%,${58+Z(-9,9)}%)`,r.fillRect(u,m,o,l);let _=r.createLinearGradient(u,0,u+o,0);_.addColorStop(0,"rgba(60,20,8,.42)"),_.addColorStop(.25,"rgba(255,210,170,.22)"),_.addColorStop(.6,"rgba(0,0,0,0)"),_.addColorStop(1,"rgba(60,20,8,.3)"),r.fillStyle=_,r.fillRect(u,m,o,l),r.fillStyle="rgba(50,18,8,.45)",r.fillRect(u,m+l-4,o,4),r.fillStyle="rgba(255,220,190,.18)",r.fillRect(u,m,o,2)}wd(r,i,a,900,["#2d1d16","#4b4a34","#c99a78"],2,12)}),ut.tin=Wt(256,256,(r,i,a)=>{for(let n=0;n<32;n++){let s=r.createLinearGradient(n*8,0,n*8+8,0);s.addColorStop(0,"#7f8689"),s.addColorStop(.5,"#dfe5e6"),s.addColorStop(1,"#7f8689"),r.fillStyle=s,r.fillRect(n*8,0,8,a)}r.fillStyle="rgba(60,40,30,.5)",r.fillRect(0,126,i,3),wd(r,i,a,160,["#8a4b2a","#6d3b20"],3,22)}),ut.wall=Wt(1024,1024,(r,i,a)=>{r.fillStyle="#f0ebe2",r.fillRect(0,0,i,a),Ra(r,i,a,90,["255,255,255","205,194,174","188,174,150","224,214,196"],60,260,.34),Ra(r,i,a,60,["150,136,112","255,255,250"],14,60,.2);for(let s=0;s<900;s++){r.strokeStyle=`rgba(${st(["120,108,90","255,255,255"])},${Z(.02,.09)})`,r.lineWidth=Z(1,3);let o=Z(0,i),l=Z(0,a),h=Z(-.5,.5),c=Z(20,90);r.beginPath(),r.moveTo(o,l),r.quadraticCurveTo(o+c/2,l+h*c,o+c,l+h*c*.4),r.stroke()}Pa(r,i,a,2600,["110,95,75","255,255,255","90,80,66"],.6,1.8,.35);let n=r.createLinearGradient(0,a*.72,0,a);n.addColorStop(0,"rgba(142,92,58,0)"),n.addColorStop(1,"rgba(142,92,58,.55)"),r.fillStyle=n,r.fillRect(0,a*.72,i,a*.28);for(let s=0;s<46;s++){let o=Z(0,i),l=Z(0,a*.3),h=Z(80,420),c=r.createLinearGradient(0,l,0,l+h);c.addColorStop(0,`rgba(74,66,54,${Z(.05,.2)})`),c.addColorStop(1,"rgba(74,66,54,0)"),r.fillStyle=c,r.fillRect(o,l,Z(2,12),h)}for(let s=0;s<9;s++)Fo(r,Z(0,i),Z(0,a),16,Z(8,20),"rgba(80,68,54,.4)",1.3)}),ut.brick=Wt(1024,1024,(r,i,a)=>{r.fillStyle="#947860",r.fillRect(0,0,i,a),Pa(r,i,a,5e3,["120,96,74","178,154,126"],1,3);for(let n=0;n<12;n++)for(let s=-1;s<7;s++){let o=s*170.7+n%2*85+6,l=n*85.33+5,h=158,c=74;for(let d of[0,s==6?-i:0]){r.save(),r.beginPath(),r.roundRect(o+d+Z(-2,2),l+Z(-1.5,1.5),h,c,9),r.clip(),r.fillStyle=`hsl(${Z(13,23)},${Z(30,43)}%,${Z(38,50)}%)`,r.fillRect(o+d-5,l-5,h+10,c+10);for(let m=0;m<46;m++)r.fillStyle=`rgba(${st(["60,24,14","222,160,118","110,50,30"])},${Z(.08,.4)})`,r.beginPath(),r.ellipse(o+d+Z(0,h),l+Z(0,c),Z(1,9),Z(1,6),Z(0,3),0,7),r.fill();let u=r.createLinearGradient(0,l,0,l+c);u.addColorStop(0,"rgba(255,210,170,.2)"),u.addColorStop(.25,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(30,8,2,.35)"),r.fillStyle=u,r.fillRect(o+d-5,l,h+10,c),r.restore()}}}),ut.conc=Wt(512,512,(r,i,a)=>{r.fillStyle="#c2beb4",r.fillRect(0,0,i,a),Ra(r,i,a,60,["142,136,124","222,218,208","165,150,128"],30,140,.32),Pa(r,i,a,3200,["100,96,88","235,232,224","130,118,100"],.5,1.8);for(let n=0;n<5;n++)Fo(r,Z(0,i),Z(0,a),14,14,"rgba(70,64,56,.4)",1.2)});let e=r=>(i,a,n)=>{i.fillStyle=r?"#000":"#4a3a2e",i.fillRect(0,0,a,n);let s=a/4,o=(h,c,d)=>{if(r)i.fillStyle="#ffd9a0",i.fillRect(h+12,c+12,s-24,s-24),i.fillStyle="#000";else{i.fillStyle=d,i.fillRect(h,c,s,s);let u=i.createLinearGradient(h,c,h+s,c+s);u.addColorStop(0,"#5f7886"),u.addColorStop(.5,"#1d262b"),u.addColorStop(1,"#33454e"),i.fillStyle=u,i.fillRect(h+12,c+12,s-24,s-24),i.fillStyle="#22201e"}for(let u=1;u<7;u++)i.fillRect(h+12+u*(s-24)/7,c+12,3,s-24);i.fillRect(h+12,c+s/2-3,s-24,6)};o(0,0,"#e9e2d2"),o(s,0,"#3f7f86"),o(2*s,0,"#8a4a2c");let l=(h,c,d,u)=>{if(r){i.fillStyle="#7a5226",i.fillRect(h+s-20,c+10,8,s-10);return}i.fillStyle=u,i.fillRect(h,c,s,s),i.fillStyle=d,i.fillRect(h+9,c+9,s/2-12,s-9),i.fillRect(h+s/2+3,c+9,s/2-12,s-9),i.fillStyle="rgba(0,0,0,.3)";for(let m=0;m<3;m++)i.fillRect(h+18,c+20+m*36,s/2-30,24),i.fillRect(h+s/2+12,c+20+m*36,s/2-30,24)};if(l(3*s,0,"#2f6f78","#e4dac6"),l(0,s,"#7a4527","#c9a46a"),l(s,s,"#4d7a44","#ddd2b8"),r)i.fillStyle="#ffe6b5",i.fillRect(2*s+6,s+6,s-12,s-6);else{i.fillStyle="#5a7fa0",i.fillRect(2*s,s,s,s),i.fillStyle="rgba(0,0,0,.28)";for(let h=0;h<16;h++)i.fillRect(2*s,s+h*8,s,3)}r||(i.fillStyle="#1d1613",i.fillRect(3*s,s,s,s))};ut.open=Wt(512,256,e(!1),{clamp:1}),ut.openLit=Wt(512,256,e(!0),{clamp:1}),ut.road=Wt(512,1024,(r,i,a)=>{r.fillStyle="#5c5c5d",r.fillRect(0,0,i,a),Ra(r,i,a,46,["44,44,46","116,114,110","92,84,74"],40,190,.3),Pa(r,i,a,26e3,["30,30,32","140,138,134","96,92,86","178,174,166"],.5,1.7,.6);for(let n of[118,356]){let s=r.createLinearGradient(n-45,0,n+65,0);s.addColorStop(0,"rgba(28,28,30,0)"),s.addColorStop(.5,"rgba(28,28,30,.3)"),s.addColorStop(1,"rgba(28,28,30,0)"),r.fillStyle=s,r.fillRect(n-45,0,110,a)}r.fillStyle="rgba(238,236,224,.8)",r.fillRect(26,0,9,a),r.fillRect(i-35,0,9,a),r.fillRect(i/2-5,0,10,a*.5),Pa(r,i,a,5e3,["84,83,82"],.6,2.4,.7);for(let n=0;n<12;n++)Fo(r,Z(0,i),Z(0,a),22,16,"rgba(26,26,28,.55)",1.5);Ed(r,i,a,26)}),ut.lane=Wt(512,1024,(r,i,a)=>{r.fillStyle="#b3aa9b",r.fillRect(0,0,i,a),Ra(r,i,a,70,["206,197,181","134,124,108","176,146,112","150,140,126"],40,200,.36),Pa(r,i,a,15e3,["96,88,76","226,218,204","160,126,92"],.5,1.8,.5);for(let n=0;n<9;n++)Fo(r,Z(0,i),Z(0,a),26,16,"rgba(70,60,48,.55)",1.5);r.fillStyle="rgba(66,56,44,.6)",r.fillRect(0,0,i,4),r.fillStyle="rgba(230,222,206,.4)",r.fillRect(0,4,i,2);for(let n of[0,i]){let s=r.createLinearGradient(n,0,n?i-120:120,0);s.addColorStop(0,"rgba(176,134,96,.85)"),s.addColorStop(1,"rgba(176,134,96,0)"),r.fillStyle=s,r.fillRect(n?i-120:0,0,120,a)}Ed(r,i,a,52)}),ut.detail=Wt(1024,1024,(r,i,a)=>{r.fillStyle="#828282",r.fillRect(0,0,i,a),Ra(r,i,a,150,["60,60,60","190,190,190","110,110,110"],24,150,.3),Pa(r,i,a,3e4,["40,40,40","215,215,215","95,95,95"],.5,1.9,.5);for(let n=0;n<700;n++){let s=Z(0,i),o=Z(0,a),l=Z(1.5,6.5)*(Rt()<.1?1.8:1),h=Math.floor(Z(105,190));r.fillStyle="rgba(20,20,20,.5)",r.beginPath(),r.ellipse(s+l*.35,o+l*.4,l,l*.8,0,0,7),r.fill(),r.fillStyle=`rgb(${h},${h},${h})`,r.beginPath(),r.ellipse(s,o,l,l*.78,Z(0,3),0,7),r.fill(),r.fillStyle="rgba(255,255,255,.25)",r.beginPath(),r.ellipse(s-l*.25,o-l*.25,l*.45,l*.32,0,0,7),r.fill()}for(let n=0;n<420;n++){r.strokeStyle=`rgba(${st(["210,210,210","60,60,60"])},.4)`,r.lineWidth=Z(.7,1.8);let s=Z(0,i),o=Z(0,a),l=Z(0,6.3),h=Z(6,26);r.beginPath(),r.moveTo(s,o),r.lineTo(s+Math.cos(l)*h,o+Math.sin(l)*h),r.stroke()}},{linear:1}),ut.floor=Wt(512,512,(r,i,a)=>{r.fillStyle="#e9e1d2",r.fillRect(0,0,i,a),Ra(r,i,a,40,["255,250,240","205,192,170"],40,160,.4),r.strokeStyle="rgba(140,124,100,.6)",r.lineWidth=3;for(let n=0;n<=4;n++)r.beginPath(),r.moveTo(n*128,0),r.lineTo(n*128,a),r.moveTo(0,n*128),r.lineTo(i,n*128),r.stroke()}),ut.rangoli=Wt(256,256,(r,i)=>{r.translate(128,128);let a=["#ffffff","#f04c8a","#ffb51e","#2bb3c0","#e9402b","#fff"];for(let n=0;n<8;n++)r.save(),r.rotate(n*Math.PI/4),r.fillStyle=a[1+n%4],r.beginPath(),r.moveTo(0,-30),r.quadraticCurveTo(34,-66,0,-108),r.quadraticCurveTo(-34,-66,0,-30),r.fill(),r.strokeStyle="#fff",r.lineWidth=5,r.stroke(),r.fillStyle="#fff",r.beginPath(),r.arc(34,-84,6,0,7),r.fill(),r.restore();r.fillStyle="#ffb51e",r.beginPath(),r.arc(0,0,26,0,7),r.fill(),r.strokeStyle="#fff",r.lineWidth=6,r.stroke()},{clamp:1}),ut.waterN=Wt(256,256,(r,i,a)=>{let n=r.createImageData(i,a),s=[];for(let o=0;o<26;o++)s.push([Math.round(Z(-9,9)),Math.round(Z(-9,9)),Z(0,6.28),Z(.4,1)]);for(let o=0;o<a;o++)for(let l=0;l<i;l++){let h=0,c=0;for(let[u,m,_,y]of s){let g=Math.cos((u*l+m*o)/i*6.28318+_)*y;h+=g*u,c+=g*m}let d=(o*i+l)*4;n.data[d]=128+h*2.1,n.data[d+1]=128+c*2.1,n.data[d+2]=255,n.data[d+3]=255}r.putImageData(n,0,0)},{linear:1});let t=(r,i,a)=>(n,s,o)=>{for(let l=0;l<i;l++){let h=Z(0,6.28),c=Math.sqrt(Rt())*s*.44,d=s/2+Math.cos(h)*c,u=o/2+Math.sin(h)*c;n.save(),n.translate(d,u),n.rotate(Z(0,6.28)),n.fillStyle=`hsl(${r+Z(-12,12)},${Z(34,54)}%,${Z(24,52)}%)`,n.beginPath(),n.ellipse(0,0,a*Z(.7,1.3),a*.42,0,0,7),n.fill(),n.strokeStyle="rgba(220,240,170,.18)",n.lineWidth=1,n.beginPath(),n.moveTo(-a,0),n.lineTo(a,0),n.stroke(),n.restore()}};ut.leaf=Wt(256,256,t(88,430,11),{clamp:1}),ut.bush=Wt(256,256,t(70,420,8),{clamp:1}),ut.frond=Wt(128,512,(r,i,a)=>{r.strokeStyle="#8a8a45",r.lineWidth=6,r.beginPath(),r.moveTo(i/2,a),r.lineTo(i/2,6),r.stroke();for(let n=14;n<a-40;n+=7)for(let s of[-1,1]){let o=Math.sin(n/a*2.6+.35)*i*.5;r.strokeStyle=`hsl(${Z(78,96)},${Z(34,48)}%,${Z(24,42)}%)`,r.lineWidth=5,r.beginPath(),r.moveTo(i/2,n+18),r.lineTo(i/2+s*o,n-6+Z(0,26)),r.stroke()}},{clamp:1}),ut.glow=Wt(64,64,(r,i)=>{let a=r.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.1,"rgba(255,238,200,.5)"),a.addColorStop(.3,"rgba(255,225,170,.12)"),a.addColorStop(.6,"rgba(255,210,140,.025)"),a.addColorStop(1,"rgba(255,200,120,0)"),r.fillStyle=a,r.fillRect(0,0,i,i)},{clamp:1}),ut.puff=Wt(64,64,(r,i)=>{let a=r.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,"rgba(255,255,255,.8)"),a.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=a,r.fillRect(0,0,i,i)},{clamp:1})}function gc(e,t={}){let r=t.w||1024,i=t.h||192;return Wt(r,i,a=>{a.fillStyle=t.bg||"#0f5b4c",a.fillRect(0,0,r,i),t.border!==0&&(a.strokeStyle=t.fg||"#fff",a.lineWidth=6,a.strokeRect(10,10,r-20,i-20)),a.fillStyle=t.fg||"#fff",a.textAlign="center",a.textBaseline="middle";let n=e.split(`
`),s=t.size||i*.55/Math.max(1,n.length*.75);a.font=`800 ${s}px "Baloo 2", sans-serif`;let o=Math.max(...n.map(l=>a.measureText(l).width));o>r-60&&(s*=(r-60)/o,a.font=`800 ${s}px "Baloo 2", sans-serif`),n.forEach((l,h)=>a.fillText(l,r/2,i/2+s*.08+(h-(n.length-1)/2)*s*1.05))},{clamp:1})}var Td={};o0(Td,{acts:()=>gs,buildStreet:()=>zd,floorY:()=>Br,lineFor:()=>Fd,mandir:()=>Id,part:()=>W,people:()=>Ca,playerActor:()=>La});var gs=[],Ca=[],La,Or=(e,t,r)=>new V(e,t,r),it=new Gi(1,1,1),Le=new qr(1,14,10),Je=new Ht(1,1,1,14),zo=new gu(1,1,12),Oy={},Er=(e,t)=>Oy[e+"_"+t]||=new Wh(e,t,e<.06?2:4,e<.06?7:10),vc=new wt,Bo=new vr,vs=new mi,_c=new qr(1,6,4),Fy=new qr(1,9,6),zy=new Ht(1,1,1,6,1,!0),By=new Ht(1,1,1,32),ky=new Ht(1,1,1,9),ko=new Km(1,0);function W(e,t,r,i,a,n,s=[1,1,1],o=[0,0,0]){let l=Math.max(...s),h=l>s[0]&&l>s[1]?Math.max(s[0],s[1]):l;if(t===Le)t=l<.035?ko:l<.1?_c:l<.2?Fy:Le;else if(t===Je){let m=Math.max(s[0],s[2]);t=m<.04?zy:m<.16?ky:m>.4?By:Je}let c=t.index?t.toNonIndexed():t.clone();c.applyMatrix4(vc.compose(Or(i,a,n),Bo.setFromEuler(vs.set(...o)),Or(...s)));let d=c.attributes,u=Ue(r);for(let m of d.position.array)e.p.push(m);for(let m of d.normal.array)e.n.push(m);for(let m of d.uv.array)e.u.push(m);for(let m=0;m<d.position.count;m++)e.c.push(u.r,u.g,u.b)}function yn(e,t,r,i=1,a=0,n=26,s=0,o=0){let l=new ec(r.map(c=>new ye(c[0],c[1])),n),h=l.attributes.position;if(a)for(let c=0;c<h.count;c++){let d=Math.atan2(h.getZ(c),h.getX(c)),u=1+a*Math.sin(d*11)*Math.min(1,Math.max(0,(r[r.length-1][1]-h.getY(c))*1.4));h.setX(c,h.getX(c)*u),h.setZ(c,h.getZ(c)*u)}l.computeVertexNormals(),W(e,l,t,s,0,o,[1,1,i])}var Fr=e=>{let t=new rr;return e(t),t.geo()},yc={},Vy=()=>new ct({vertexColors:!0,roughness:.82,envMapIntensity:.5,side:pt}),Ad=(e,t,r,i,a={})=>{W(e,Le,t,0,i,0,[.082,.108,.094]),W(e,Le,t,0,i-.062,.018,[.062,.055,.072]),W(e,Er(.036,.08),t,0,i-.13,-.012),W(e,Le,t,0,i-.012,.094,[.015,.024,.018]);for(let n of[-1,1])W(e,Le,t,n*.083,i-.008,0,[.014,.027,.02]),W(e,Le,"#f6f1ea",n*.034,i+.014,.079,[.0155,.0095,.008]),W(e,Le,"#15100d",n*.034,i+.014,.0855,[.0075,.0085,.005]),W(e,Le,r,n*.035,i+.037,.083,[.021,.0045,.008]);if(W(e,Le,"#8c4338",0,i-.053,.083,[.022,.006,.008]),W(e,Le,r,0,i+.03,-.02,[.09,.098,.096]),a.mou&&W(e,Le,r,0,i-.039,.087,[.032,.008,.01]),a.bun&&(W(e,Le,r,0,i-.01,-.115,[.05,.05,.042]),W(e,Le,"#c4161c",0,i+.042,.089,[.006,.006,.004]),a.gajra&&W(e,new er(.045,.014,6,14),"#fdf8e6",0,i+.005,-.128,[1,1,1],[.3,0,0])),a.topi&&(W(e,Je,a.topi,0,i+.092,-.008,[.074,.062,.1]),W(e,Le,a.topi,0,i+.118,-.008,[.071,.022,.097])),a.pheta){for(let n=0;n<3;n++)W(e,new er(.085,.026,8,18),a.pheta,0,i+.06+n*.024,-.008,[1,1.12,1],[Math.PI/2+.14*(n-1),0,.1*(n-1)]);W(e,Le,a.pheta,0,i+.1,-.01,[.075,.045,.085])}},Rd=(e,t,r,i,a,n)=>Fr(s=>{W(s,Er(a,r),e,0,-r/2,0),W(s,Er(a*.74,i-r),t,0,-r-(i-r)/2+.02,.004),n?W(s,Le,n,0,-i-.055,.045,[.043,.03,.1]):W(s,Le,t,0,-i-.02,.008,[.026,.05,.034])}),Na=(e,t,r)=>{let i=r.sk||"#8f5c3a",a=r.hr||"#17110f";return{body:Fr(n=>{yn(n,e,[[.001,.72],[.158,.72],[.163,.8],[.147,1],[.172,1.17],[.17,1.28],[.12,1.37],[.055,1.405],[.045,1.42]],.66);for(let s of[-1,1])W(n,Le,e,s*.165,1.305,0,[.062,.062,.066]);W(n,it,e,0,1.2,.112,[.012,.34,.01],[-.1,0,0]),r.dhoti&&yn(n,t,[[.175,.3],[.17,.5],[.15,.8]],.75,.06),r.shawl&&(W(n,it,r.shawl,.12,1.12,.105,[.1,.5,.02],[-.06,0,0]),W(n,it,r.shawl,.12,1.12,-.12,[.1,.5,.02]),W(n,Er(.05,.02),r.shawl,.12,1.37,0,[1,.6,2])),Ad(n,i,a,1.545,r)}),arm:Rd(e,i,r.long?.46:.24,.5,.047),leg:Rd(t,r.dhoti?i:t,.4,.72,.068,r.foot||"#3a2418"),ax:.213,ay:1.305,lx:.082,ly:.8}},_s=(e,t,r={})=>{let i=r.sk||"#96613d";return{body:Fr(a=>{yn(a,e,[[.225,.025],[.232,.1],[.2,.5],[.172,.82],[.135,.98],[.13,1.02]],.82,.085,44),yn(a,r.bd||t,[[.232,.03],[.236,.085]],.84,.085,44),yn(a,t,[[.118,1.02],[.15,1.15],[.155,1.25],[.115,1.345],[.05,1.385],[.042,1.4]],.7);for(let o of[-1,1])W(a,Le,t,o*.147,1.28,0,[.055,.055,.058]);let n=[[-.12,.98,.115],[-.03,1.1,.135],[.07,1.23,.115],[.125,1.345,.02],[.115,1.27,-.1],[.1,1.05,-.135],[.1,.8,-.165],[.11,.55,-.19]],s=[.05,.075,.075,.06,.075,.1,.115,.12];for(let o=0;o<n.length-1;o++){let l=n[o],h=n[o+1],c=s[o],d=s[o+1];a.quad([l[0]-c,l[1],l[2]],[l[0]+c,l[1],l[2]],[h[0]+d,h[1],h[2]],[h[0]-d,h[1],h[2]],0,0,1,1,Ue(o>5?r.bd||t:e))}Ad(a,i,"#14100f",1.51,{bun:1,gajra:r.gajra}),W(a,new er(.058,.005,5,16),"#e6b12e",0,1.365,.022,[1,1,1],[1.25,0,0])}),arm:Fr(a=>{W(a,Er(.041,.16),t,0,-.08,0),W(a,Er(.03,.27),i,0,-.31,.004),W(a,Le,i,0,-.51,.008,[.024,.046,.03]);for(let n=0;n<3;n++)W(a,Je,n%2?"#d8a62a":"#2f9a4a",0,-.43-n*.014,.004,[.035,.009,.035])}),leg:Fr(a=>W(a,Le,i,0,-.03,.06,[.035,.025,.075])),ax:.185,ay:1.28,lx:.07,ly:.055,skirt:1}},xc={m1:()=>Na("#f4f1ea","#f1ede2",{topi:"#fbf9f2",mou:1,long:1,sk:"#855433",hr:"#77716b"}),m2:()=>Na("#4c7fb5","#33353f",{mou:1}),m3:()=>Na("#e9e2cf","#f3efe4",{dhoti:1,pheta:"#e8621e",mou:1,sk:"#7a4c2e",hr:"#a49d95",shawl:"#c03a2a"}),m4:()=>Na("#7c3b43","#5b4b3b",{sk:"#a06b45"}),m5:()=>Na("#e2b23a","#28334f",{sk:"#8a5736",mou:1}),w1:()=>_s("#c02a66","#e9b43a",{gajra:1}),w2:()=>_s("#1c7f6c","#d53f2d",{sk:"#87552f"}),w3:()=>_s("#dc7620","#6f2160",{gajra:1}),w4:()=>_s("#3f57a8","#e7c04a",{sk:"#a26c47"}),w5:()=>_s("#7d9a35","#8f1f2f",{}),boy:()=>Na("#fbfaf5","#2b4a86",{sk:"#96613d"}),pal0:()=>Na("#f4f1ea","#f1ede2",{pheta:"#e8621e",mou:1,long:1}),pal1:()=>Na("#2f7fc1","#33353f",{}),pal2:()=>Na("#e2b23a","#28334f",{sk:"#8a5736"}),pal3:()=>Na("#b3263a","#2b2f3f",{topi:"#fbf9f2",sk:"#a06b45"}),pal4:()=>_s("#d62f7b","#3a2170",{gajra:1}),pal5:()=>_s("#1f8f5e","#e7c04a",{sk:"#a26c47"}),me:()=>Na("#f2efe6","#4b4f63",{sk:"#96613d",long:1})},Ua=(e,t)=>{let r=t.c2||e,i=t.L,a=t.H,n=t.W;return{body:Fr(s=>{W(s,Er(n,i),e,0,a+n*.95,0,[1,1,1],[Math.PI/2,0,0]),W(s,Le,e,0,a+n*.85,i*.42,[n*1.02,n*1.22,n*1.1]),W(s,Le,e,0,a+n*.95,-i*.46,[n*1.03,n*1.1,n*1.05]),t.hump&&W(s,Le,e,0,a+n*2.02,i*.4,[n*.42,n*.62,n*.75]);let o=i/2+n*.95,l=a+n*t.neck;W(s,Er(n*.47,i*.28),e,0,(a+n*1.15+l)/2,o-n*.1,[1,1.05,1.15],[.85,0,0]),W(s,Le,e,0,l,o+n*.85,[n*.42,n*.46,n*.62]),W(s,Er(n*.27,n*.5),r,0,l-n*.2,o+n*1.45,[1,1,1],[Math.PI/2+.3,0,0]),W(s,Le,t.nose||"#2b2220",0,l-n*.3,o+n*1.92,[n*.24,n*.2,n*.14]);for(let h of[-1,1])if(W(s,Le,"#120d0b",h*n*.36,l+n*.1,o+n*1.12,[n*.07,n*.075,n*.07]),W(s,Le,e,h*n*.66,l+n*.12,o+n*.72,[n*.36,n*.13,n*.17],[0,0,h*(t.ear??-.25)]),t.horn){let c=new er(n*t.horn,n*.075,7,12,1.9);W(s,c,"#4a4038",h*n*(.25+(t.back?.1:0)),l+n*(t.back?.25:.45)+(t.back?0:n*0),o+n*.7,[h,1,1],t.back?[Math.PI/2+.3,0,.4*h]:[0,-.3*h,-.35*h])}W(s,Er(n*.08,i*.5),e,0,a+n*.75,-i/2-n*1.02,[1,1,1],[.12+(t.tail||0),0,0]),W(s,Le,t.tuft||"#1b1512",0,a+n*.75-i*.3,-i/2-n*1.06,[n*.14,n*.24,n*.14]),t.bell&&W(s,Je,"#c9963a",0,a+n*.72,o+n*.1,[n*.13,n*.22,n*.13])}),arm:Fr(s=>{W(s,Er(n*.24,a*.34),e,0,-a*.16,0),W(s,Er(n*.15,a*.42),e,0,-a*.6,.01),W(s,Je,t.hoof||"#2a221d",0,-a*.95,.015,[n*.19,a*.09,n*.22])}),quad:1,ax:n*.58,H:a+n*.2,lz:i*.47}};Object.assign(xc,{cow:()=>Ua("#ece5d8",{L:1,H:.72,W:.29,neck:2.35,hump:1,horn:.55,bell:1,c2:"#d5cbbb"}),cowb:()=>Ua("#a9683c",{L:.95,H:.7,W:.28,neck:2.3,hump:1,horn:.4,c2:"#8d5430"}),buf:()=>Ua("#2c2624",{L:1.12,H:.64,W:.36,neck:1.95,horn:.62,back:1,ear:.2,c2:"#3b3331"}),goat:()=>Ua("#5b3a26",{L:.5,H:.36,W:.135,neck:2.9,horn:.42,back:1,ear:.7,c2:"#e9dfce"}),goatw:()=>Ua("#efe8da",{L:.5,H:.36,W:.135,neck:2.9,horn:.42,back:1,ear:.7,c2:"#7a4d31"}),dog:()=>Ua("#c49358",{L:.42,H:.3,W:.1,neck:3,ear:-1.1,tail:2.3,c2:"#e5cda4",hoof:"#c49358",tuft:"#e5cda4"}),zzwolf:()=>Ua("#7f7b74",{L:.64,H:.46,W:.155,neck:2.7,ear:-1,tail:1.1,c2:"#bdb5a8",hoof:"#5f5a54",tuft:"#4a4642"}),zzboar:()=>zzAdd(Ua("#40342c",{L:.74,H:.32,W:.25,neck:1.45,ear:-.6,tail:.5,c2:"#5b4b40",hoof:"#241d19",tuft:"#241d19"}),e=>{for(let h of[-1,1])W(e,zo,"#f1e8d2",h*.1,.6,.97,[.018,.11,.018],[-.5,0,h*-.35]);for(let t=0;t<11;t++)W(e,it,"#1f1814",0,.845-Math.abs(t-7)*.008,-.34+t*.075,[.035,.1,.05],[-.35,0,0])}),zzleo:()=>zzAdd(Ua("#d69c46",{L:.95,H:.45,W:.18,neck:2.05,ear:-.8,tail:.8,c2:"#f1dfb6",hoof:"#d69c46",tuft:"#2b1c10"}),e=>{for(let t=0;t<64;t++){let a=t*2.399%3.9-1.95,z=-.6+t*.0197;W(e,Le,"#3a2412",Math.sin(a)*.178,.621+Math.cos(a)*.178,z,[.03,.03,.036])}}),dogb:()=>Ua("#352a25",{L:.42,H:.3,W:.1,neck:3,ear:-1.1,tail:2.3,c2:"#caa074",hoof:"#caa074",tuft:"#caa074"})});var zzAdd=(o,f)=>{let g=Fr(f).attributes,b=o.body;for(let k in g){let u=b.attributes[k].array,v=g[k].array,n=new Float32Array(u.length+v.length);n.set(u),n.set(v,u.length),b.setAttribute(k,new He(n,g[k].itemSize))}return o},Mc=(e,t,r)=>({body:Fr(i=>{W(i,Le,e,0,.17,0,[.075,.08,.12],[-.2,0,0]),W(i,Le,t,0,.2,.1,[.045,.08,.05],[.5,0,0]),W(i,Le,t,0,.29,.13,[.032,.034,.036]),W(i,zo,"#e2a02a",0,.285,.175,[.012,.035,.012],[Math.PI/2,0,0]),W(i,Le,"#d3231c",0,.325,.13,[.008,.026,.03]),W(i,Le,"#d3231c",0,.255,.155,[.008,.02,.01]);for(let a=-1;a<=1;a++)W(i,Le,r?"#14363a":e,a*.02,.26+(r?.06:0),-.13,[.012,.1,.05],[.7,0,0]);for(let a of[-1,1])W(i,Le,e,a*.07,.18,-.01,[.018,.055,.09]),W(i,Je,"#d79a35",a*.03,.055,0,[.007,.11,.007]),W(i,it,"#d79a35",a*.03,.006,.015,[.03,.008,.06])}),arm:null});Object.assign(xc,{hen:()=>Mc("#a5532a","#c27a3c"),cock:()=>Mc("#8c2f1b","#e08a24",1),henw:()=>Mc("#f0ebe0","#f7f3ea")});var Pd=(e,t)=>/^w/.test(e)?t:t-.32,zr=class{constructor(e,t){Object.assign(this,{t:e,x:0,z:0,y:0,yaw:0,s:1,ph:Z(0,6.28),gait:0,sw:0,home:null,mode:"stand",v:0,first:1},t),/^(me|pal\d)$/.test(e)&&(yc[e]||={list:[]}).list.push(this),/cow|buf|goat|dog|hen|cock/.test(e)}};function Hy(e){let t=Vy();for(let[r,i]of Object.entries(yc)){let a=i.d=HD.folk(r,xc[r]),n=i.list.length,s=o=>{let l=new cn(o,o.attributes.rm?HD.M.V:t,n);return l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,e.add(l),l};i.body=s(a.body),i.near=0,i.limbs=a.quad?[0,1,2,3].map(()=>s(a.arm)):a.arm?[s(a.arm),s(a.arm),s(a.leg),s(a.leg)]:[];{const pre=HD.G["p_"+r+"_b"]?"p_":HD.G["c_"+r+"_b"]?"c_":"";if(pre){const q=x=>HD.geo(pre+r+x+"_lo"),b=q("_b"),l=q("_l");i.F={d:a,n:0,body:s(b),limbs:a.quad?[0,1,2,3].map(()=>s(l)):[q("_a"),q("_a"),l,l].map(s)}}}}}var Sc=new wt,Cd=new wt,Gy=new wt,Ix=Or(1,1,1),Wy=Or(0,1,0);function Ld(e,t,r,i){let a=t.d,n=e.mode=="sit",s=Math.abs(Math.sin(e.gait))*.022*e.sw;vs.set(e.lean||0,e.yaw,e.roll||0,"YXZ"),Sc.compose(Or(e.x,e.y-(n?.4*e.s:0)+s,e.z),Bo.setFromEuler(vs),Or(e.s,e.s,e.s)),t.body.setMatrixAt(r,Sc);let o=(d,u,m,_,y,g=0)=>{Cd.makeRotationFromEuler(vs.set(y,0,g)).setPosition(u,m,_),d.setMatrixAt(r,Gy.multiplyMatrices(Sc,Cd))},l=e.gait,h=e.sw,c=Math.sin(i*1.6+e.ph)*.03;if(a.quad)o(t.limbs[0],a.ax,a.H,a.lz,Math.sin(l)*.5*h),o(t.limbs[1],-a.ax,a.H,a.lz,-Math.sin(l)*.5*h),o(t.limbs[2],a.ax,a.H,-a.lz,-Math.sin(l)*.5*h),o(t.limbs[3],-a.ax,a.H,-a.lz,Math.sin(l)*.5*h);else if(e.mode=="ride"){const d=e.kind=="cycle"?Math.sin(e.gait)*.32:0;o(t.limbs[0],a.ax,a.ay,0,-.95,.12),o(t.limbs[1],-a.ax,a.ay,0,-.95,-.12),o(t.limbs[2],a.lx+.05,a.ly,0,(a.skirt?-.5:-.95)+d),o(t.limbs[3],-a.lx-.05,a.ly,0,(a.skirt?-.5:-.95)-d)}else if(t.limbs.length){let d=e.talk>0||e.gest?1:0,u=e.wave?-2.5+Math.sin(i*7+e.ph)*.25:0;o(t.limbs[0],a.ax,a.ay,0,d?-.9+Math.sin(i*5)*.3:n?-.75:u||-Math.sin(l)*.55*h+c,.07),o(t.limbs[1],-a.ax,a.ay,0,d?-.7+Math.sin(i*4.2+1)*.25:n?-.8:Math.sin(l)*.55*h-c,-.07);let m=n&&!a.skirt?-1.42:0,_=a.skirt?.5:1;o(t.limbs[2],a.lx,a.ly,a.skirt?Math.sin(l)*.13*h:0,m+(a.skirt?0:Math.sin(l)*.6*h)*_),o(t.limbs[3],-a.lx,a.ly,a.skirt?-Math.sin(l)*.13*h:0,m-(a.skirt?0:Math.sin(l)*.6*h)*_)}}function Br(e,t){let r=Mt(e,t);for(let i of Ss.get(Math.floor(e/20)+","+Math.floor(t/20))||[]){let a=Math.cos(i.a),n=Math.sin(i.a),s=e-i.x,o=t-i.z;Math.abs(s*a-o*n)<i.l/2&&Math.abs(s*n+o*a)<i.w/2&&(r=Math.max(r,i.y))}return r}var bc=(e,t,r)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*r,Nd=0;function Xy(e,t){Nd++;let r=Kt.cam.value.x,i=Kt.cam.value.z;for(let a of Object.values(yc)){let n=0;a.F&&(a.F.n=0),a.list.forEach((s,o)=>{let l=Math.hypot(s.x-r,s.z-i),h=(l<175||s.pal)&&!s.hide;if(!s.first&&s.t!="me"&&!s.pal&&(l>420||l>90&&(Nd+o)%4)){h&&(a.F&&l>24?Ld(s,a.F,a.F.n++,e):Ld(s,a,n++,e));return}let c=l>90?t*4:t;if(s.first=0,s.talk>0)s.talk-=c,s.sw*=1-Math.min(1,c*6),s.yaw=bc(s.yaw,Math.atan2(tr.x-s.x,tr.z-s.z),Math.min(1,c*6));else if(s.mode=="path")if(tr.on&&Math.hypot(tr.x-s.x,tr.z-s.z)<.95)s.sw*=.85;else{s.sw+=(1-s.sw)*Math.min(1,c*4),s.d+=s.v*s.dir*c;let d=(s.p.length-2)*3;s.d>d&&(s.d=d,s.dir=-1),s.d<0&&(s.d=0,s.dir=1);let u=Math.min(Math.floor(s.d/3),s.p.length-2),m=s.d/3-u,_=s.p[u],y=s.p[u+1],g=y[0]-_[0],f=y[1]-_[1],x=Math.hypot(g,f)||1;s.x=_[0]+g*m+f/x*s.off*s.dir,s.z=-(_[1]+f*m-g/x*s.off*s.dir),s.yaw=bc(s.yaw,Math.atan2(g*s.dir,-f*s.dir),Math.min(1,c*5)),s.y=Br(s.x,s.z),s.gait+=c*s.v*5.2/s.s}else if(s.mode=="roam"){if(s.w=(s.w||0)-c,s.w<0)if(s.w=Z(1.5,7),Rt()<.6){let d=Z(0,6.28),u=Z(1,s.rad),m=s.hx+Math.cos(d)*u,_=s.hz+Math.sin(d)*u;!Kr(m,_,.6)&&!Ia(m,_)&&(s.go=[m,_])}else s.go=null;if(tr.on&&Math.hypot(tr.x-s.x,tr.z-s.z)<(s.shy||.9)){let d=Math.atan2(s.x-tr.x,s.z-tr.z),u=s.x+Math.sin(d)*2.4,m=s.z+Math.cos(d)*2.4;Kr(u,m,.5)||(s.go=[u,m])}if(s.go){let d=s.go[0]-s.x,u=s.go[1]-s.z,m=Math.hypot(d,u);if(m<.15)s.go=null;else{let _=s.v*c,y=s.x+d/m*_,g=s.z+u/m*_;Kr(y,g,.3)?s.go=null:(s.x=y,s.z=g),s.yaw=bc(s.yaw,Math.atan2(d,u),Math.min(1,c*6)),s.gait+=c*s.v*(s.fast||6),s.sw+=(1-s.sw)*Math.min(1,c*6),s.y=Br(s.x,s.z)}}else s.sw*=1-Math.min(1,c*5),s.peck&&(s.lean=Math.max(0,Math.sin(e*3+s.ph)*2-1)*.8);s.go&&s.peck&&(s.lean=0)}h&&(a.F&&l>24&&!s.pal&&s.t!="me"?Ld(s,a.F,a.F.n++,e):Ld(s,a,n++,e))}),a.body.count=n;for(let s of a.limbs)s.count=n;if(a.F)for(let s of[a.F.body,...a.F.limbs])s.count=a.F.n,a.F.n&&(s.instanceMatrix.needsUpdate=!0);if(n){a.body.instanceMatrix.needsUpdate=!0;for(let s of a.limbs)s.instanceMatrix.needsUpdate=!0}}}var Ud=[],xn={},Wi=(e,t,r,i,a={})=>{(xn[e]||=[]).push([t,a.y??Br(t,r),r,i,a.s||1]),a.r&&$t({x:t,z:r,rad:a.r,y0:-99,y1:(a.y??Br(t,r))+(a.h||1),t:"prop"}),ys.push([t,r,a.r||.4])},ys=[],kr=(e,t,r)=>{if(Ia(e,t)||Kr(e,t,r)||PLACE.busy?.(e,t,r))return!1;for(let[i,a]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]])if(Sn(e+i,t+a))return!1;for(let i of ys)if(Math.abs(i[0]-e)<6&&Math.hypot(i[0]-e,i[1]-t)<i[2]+r)return!1;return!0},Dd={tulsi:e=>{W(e,it,"#c9482e",0,.1,0,[.78,.2,.78]),W(e,it,"#f3d9a0",0,.45,0,[.55,.55,.55]),W(e,it,"#c9482e",0,.77,0,[.68,.1,.68]);for(let t=0;t<4;t++){let r=t*Math.PI/2;W(e,it,"#f7efe0",Math.sin(r)*.28,.45,Math.cos(r)*.28,[.2,.26,.02],[0,r,0])}for(let t=0;t<46;t++){let r=Z(0,6.28),i=Z(0,.26);W(e,ko,st(["#3f7a2f","#58933a","#2f6328"]),Math.cos(r)*i,Z(.9,1.55),Math.sin(r)*i,[Z(.03,.08),Z(.02,.05),Z(.03,.08)],[Z(-1,1),r,0])}W(e,Je,"#5a3d22",0,1.05,0,[.02,.5,.02])},pots:e=>{let t=(r,i,a,n,s=0)=>{W(e,Le,n,r,s+.17*a,i,[.2*a,.17*a,.2*a]),W(e,Je,n,r,s+.335*a,i,[.09*a,.06*a,.09*a]),W(e,new er(.1*a,.02*a,6,16),n,r,s+.365*a,i,[1,1,1],[Math.PI/2,0,0])};t(0,0,1.15,"#a4532f"),t(.42,.1,1,"#8f4526"),t(.16,.38,.85,"#b8623a"),t(0,0,.75,"#c9ced4",.4),t(-.42,.16,.9,"#c79a3f")},drum:e=>{W(e,Je,"#1f5fb4",0,.45,0,[.29,.9,.29]);for(let t of[.02,.3,.6,.88])W(e,new er(.29,.016,6,20),"#174a90",0,t,0,[1,1,1],[Math.PI/2,0,0]);W(e,Je,"#7cc0d8",0,.84,0,[.26,.13,.26]),W(e,Je,"#e34a3a",.5,.15,.1,[.16,.3,.16]),W(e,Le,"#d8dde2",.1,.93,.24,[.1,.07,.1])},cot:e=>{for(let[t,r]of[[-.9,-.42],[.9,-.42],[-.9,.42],[.9,.42]])W(e,Je,"#6a4226",t,.25,r,[.035,.5,.035]);for(let t of[-.42,.42])W(e,Je,"#7a4c2c",0,.44,t,[.03,1.86,.03],[0,0,Math.PI/2]);for(let t of[-.9,.9])W(e,Je,"#7a4c2c",t,.44,0,[.03,.86,.03],[Math.PI/2,0,0]);for(let t=0;t<22;t++)W(e,it,t%2?"#e9dcc0":"#d9c69c",-.85+t*.081,.44,0,[.05,.012,.82]);for(let t=0;t<10;t++)W(e,it,"#cdb88c",0,.449,-.37+t*.082,[1.76,.01,.035]);W(e,Er(.09,.5),"#c33b4b",-.68,.53,0,[1,1,.75],[Math.PI/2,0,0])},wood:e=>{for(let t=0;t<7;t++)for(let r=0;r<9-t;r++)W(e,Je,st(["#7b5838","#8f6b46","#6a4a30"]),Z(-.12,.12),.08+t*.13,-.6+r*.15+t*.075,[.07,Z(1.1,1.5),.07],[0,Z(-.05,.05),Math.PI/2])},dung:e=>{for(let t=0;t<5;t++)for(let r=0;r<14;r++){let i=r/14*6.28,a=.62-t*.08;W(e,_c,st(["#6b5236","#7a6042","#5d452c"]),Math.cos(i)*a,.09+t*.17,Math.sin(i)*a,[.15,.1,.05],[0,-i+Math.PI/2,.2])}W(e,Le,"#6b5236",0,.5,0,[.45,.5,.45])},hay:e=>{yn(e,"#c9a653",[[1.5,0],[1.62,.6],[1.5,1.4],[1.05,2.2],[.35,2.85],[.02,3.05]],1,.02,30);for(let t=0;t<130;t++){let r=Z(0,6.28),i=Z(.05,2.5),a=1.62*Math.sqrt(1-(i/3.1)**2)+.02;W(e,it,st(["#e0c36f","#b8923f","#d6b55d"]),Math.cos(r)*a,i,Math.sin(r)*a,[.02,Z(.25,.6),.02],[Z(-.4,.4),r,Z(-.5,.5)])}W(e,Je,"#6a4a2c",0,3.1,0,[.04,.5,.04])},cart:e=>{let t="#7b4e2b";for(let r of[-1,1]){W(e,new er(.62,.055,8,28),"#5f3a20",r*.85,.67,0,[1,1,1],[0,Math.PI/2,0]),W(e,new er(.655,.018,6,28),"#3a3a3d",r*.85,.67,0,[1,1,1],[0,Math.PI/2,0]),W(e,Je,"#5f3a20",r*.85,.67,0,[.12,.22,.12],[0,0,Math.PI/2]);for(let i=0;i<6;i++)W(e,it,t,r*.85,.67,0,[.05,1.2,.06],[i*Math.PI/6,0,0]);W(e,it,t,r*.55,.95,.5,[.09,.09,3.6]);for(let i=0;i<6;i++)W(e,Je,t,r*.62,1.25,-1.1+i*.42,[.022,.6,.022]);W(e,it,t,r*.62,1.55,-.05,[.05,.05,2.3])}for(let r=0;r<9;r++)W(e,it,r%2?"#8a5a33":"#7b4e2b",0,1.02,-1.15+r*.28,[1.2,.04,.25]);W(e,it,t,0,.93,2.45,[1.5,.1,.1]),W(e,Je,t,0,.45,2.2,[.03,.9,.03])},bike:e=>{let t=r=>{W(e,new er(.27,.05,10,26),"#18181a",0,.32,r,[1,1,1],[0,Math.PI/2,0]),W(e,Je,"#c8ccd0",0,.32,r,[.055,.12,.055],[0,0,Math.PI/2]);for(let i=0;i<5;i++)W(e,it,"#c8ccd0",0,.32,r,[.018,.5,.03],[i*Math.PI/5,0,0])};t(.62),t(-.62),W(e,Le,"#a81414",0,.82,.16,[.13,.13,.27]),W(e,Le,"#17171a",0,.84,-.32,[.12,.06,.4]),W(e,Le,"#a81414",0,.68,-.42,[.1,.12,.24]),W(e,it,"#6f7378",0,.46,.08,[.2,.28,.32]),W(e,Je,"#aeb4ba",.1,.3,-.35,[.04,.75,.04],[Math.PI/2,0,0]);for(let r of[-1,1])W(e,Je,"#c8ccd0",r*.07,.62,.56,[.02,.68,.02],[-.28,0,0]),W(e,Je,"#17171a",r*.25,1.02,.38,[.02,.18,.02],[0,0,Math.PI/2]),W(e,Je,"#c8ccd0",r*.2,1.12,.4,[.008,.2,.008]),W(e,Le,"#17171a",r*.2,1.24,.4,[.05,.035,.012]);W(e,Je,"#c8ccd0",0,1,.4,[.015,.5,.015],[0,0,Math.PI/2]),W(e,Le,"#f4f1e2",0,.9,.55,[.09,.09,.06]),W(e,it,"#a81414",0,.66,.62,[.12,.03,.34]),W(e,it,"#f6f6f6",0,.62,-.86,[.18,.1,.012])},cycle:e=>{for(let i of[.52,-.52]){W(e,new er(.32,.018,8,28),"#1b1b1d",0,.34,i,[1,1,1],[0,Math.PI/2,0]);for(let a=0;a<8;a++)W(e,it,"#c9ced2",0,.34,i,[.004,.62,.004],[a*Math.PI/8,0,0])}let t=(i,a,n,s)=>{let o=Or(...i),l=Or(...a),h=l.clone().sub(o),c=h.length(),d=new Ht(n,n,c,7).applyQuaternion(new vr().setFromUnitVectors(Or(0,1,0),h.normalize()));W(e,d,s,(i[0]+a[0])/2,(i[1]+a[1])/2,(i[2]+a[2])/2)},r="#1d3b2a";t([0,.34,-.52],[0,.34,-.05],.013,r),t([0,.34,-.52],[0,.8,-.18],.012,r),t([0,.34,-.05],[0,.88,-.2],.015,r),t([0,.34,-.05],[0,.82,.36],.015,r),t([0,.82,-.18],[0,.85,.35],.015,r),t([0,.34,.52],[0,.98,.33],.015,r),t([-.24,1,.28],[.24,1,.28],.012,"#c9ced2"),W(e,Le,"#5a3018",0,.92,-.22,[.08,.035,.14]),W(e,it,"#9aa0a5",0,.72,-.55,[.16,.02,.36])},chair:e=>{let t="#b9201f";W(e,it,t,0,.42,0,[.42,.04,.42]),W(e,it,t,0,.7,-.2,[.42,.44,.035],[-.15,0,0]);for(let r of[-.18,.18]){for(let i of[-.18,.18])W(e,it,t,r,.21,i,[.045,.42,.045]);W(e,it,t,r*1.2,.62,0,[.04,.03,.4])}},pump:e=>{let t="#2a6d9a";W(e,Je,"#a9a294",0,.05,0,[.85,.1,.85]),W(e,Je,t,0,.6,0,[.085,1.05,.085]),W(e,it,t,0,1.2,0,[.22,.28,.3]),W(e,Je,t,0,.92,.24,[.04,.4,.04],[Math.PI/2-.2,0,0]),W(e,Je,"#8b9298",0,1.18,-.55,[.022,1,.022],[Math.PI/2-.35,0,0]),W(e,Le,"#c9ced4",.05,.2,.45,[.17,.14,.17])},line:e=>{for(let i of[-2,2])W(e,Je,"#7a5a3a",i,.95,0,[.035,1.9,.035]);W(e,Je,"#ddd",0,1.8,0,[.006,4,.006],[0,0,Math.PI/2]);let t=["#d8305e","#f0b429","#2a8f86","#f5f2ea","#4567b8","#e2712a"],r=-1.75;for(let i=0;i<6;i++){let a=Z(.35,.72),n=Z(.6,1.2),s=5;for(let o=0;o<s;o++){let l=r+a*o/s,h=r+a*(o+1)/s,c=Math.sin(o*1.7+i)*.05,d=Math.sin((o+1)*1.7+i)*.05;e.quad([l,1.8-n,c],[h,1.8-n,d],[h,1.8,0],[l,1.8,0],0,0,1,1,Ue(t[(i+2)%6]))}if(r+=a+.04,r>1.5)break}},chilli:e=>{W(e,it,"#d9cba6",0,.015,0,[1.9,.03,1.3]);for(let t=0;t<240;t++)W(e,it,st(["#b3161a","#d32a1c","#8f1014"]),Z(-.85,.85),.045,Z(-.55,.55),[.1,.022,.026],[0,Z(0,3),0])},sacks:e=>{for(let[t,r,i,a]of[[0,.2,0,0],[.55,.2,.1,.3],[.26,.52,.05,.1]])W(e,Le,"#cdb68c",t,r,i,[.33,.2,.24],[0,a,0]),W(e,Le,"#b89d6e",t+.3*Math.cos(a),r+.02,i-.3*Math.sin(a),[.06,.07,.06])},wallseg:e=>{for(let t=0;t<5;t++)for(let r=0;r<9;r++){let i=st(["#7d6a5a","#8f7a66","#6b5a4d","#94674d"]);W(e,_c,i,-1.4+r*.35+t%2*.15+Z(-.03,.03),.1+t*.175,Z(-.05,.05),[.2,.115,Z(.16,.22)],[Z(-.2,.2),Z(-.3,.3),Z(-.15,.15)])}},shrub:e=>{for(let t=0;t<90;t++){let r=Z(0,6.28),i=Math.sqrt(Rt())*.42,a=Z(.12,.72);W(e,ko,st(["#3c7030","#4f8a3a","#2f5d28"]),Math.cos(r)*i,a,Math.sin(r)*i,[Z(.05,.1),.015,Z(.03,.06)],[Z(-.7,.7),r,Z(-.6,.6)])}for(let t=0;t<22;t++){let r=Z(0,6.28),i=Z(.1,.45);W(e,Le,st(["#f59a1b","#f6c12a","#ef7a16"]),Math.cos(r)*i,Z(.4,.85),Math.sin(r)*i,[.045,.035,.045])}},hibis:e=>{for(let t=0;t<150;t++){let r=Z(0,6.28),i=Z(-.6,1.5),a=Z(.5,.72);W(e,ko,st(["#2f6328","#417a33","#275522"]),Math.cos(r)*Math.cos(i)*a,1.05+Math.sin(i)*a,Math.sin(r)*Math.cos(i)*a,[Z(.07,.13),.018,Z(.05,.08)],[Z(-1,1),r,Z(-.8,.8)])}for(let t=0;t<14;t++){let r=Z(0,6.28),i=Z(-.2,1.3);W(e,Le,"#e01f3a",Math.cos(r)*Math.cos(i)*.74,1.05+Math.sin(i)*.74,Math.sin(r)*Math.cos(i)*.74,[.065,.05,.065])}for(let t=0;t<3;t++)W(e,Je,"#5d452c",Z(-.1,.1),.35,Z(-.1,.1),[.025,.8,.025],[Z(-.2,.2),0,Z(-.2,.2)])},banana:e=>{W(e,Je,"#8f9a56",0,.95,0,[.09,1.9,.09]);for(let t=0;t<8;t++){let r=t*.785+Z(-.2,.2),i=Z(1.5,2),a=Z(.35,1.05),n=.22,s;for(let o=0;o<=5;o++){let l=o/5,h=i*l,c=1.85+Math.sin(a)*h-l*l*1.05,d=Math.cos(a)*h+.04,u=n*Math.sin(Math.min(1,l*1.15+.12)*2.8),m=[Math.cos(r)*d,c,Math.sin(r)*d],_=[[m[0]-Math.sin(r)*u,c-.05,m[2]+Math.cos(r)*u],m,[m[0]+Math.sin(r)*u,c-.05,m[2]-Math.cos(r)*u]];if(s){let y=Ue(st(["#6fa03c","#5f9234","#7fae48"]));e.quad(s[0],s[1],_[1],_[0],0,0,1,1,y),e.quad(s[1],s[2],_[2],_[1],0,0,1,1,y)}s=_}}},dish:e=>{W(e,Je,"#9aa0a5",0,.3,0,[.02,.6,.02]);let t=new qr(.34,18,6,0,6.29,0,.8);W(e,t,"#d5d9dc",0,.5,.1,[1,1,1],[-2,0,0]),W(e,Je,"#9aa0a5",0,.62,.28,[.008,.4,.008],[1.1,0,0])},toran:e=>{for(let t=0;t<13;t++){let r=-.6+t*.1;if(W(e,Le,t%2?"#f5a01c":"#ef6f14",r,-.03,0,[.045,.04,.035]),t%2)W(e,Le,"#4c8a35",r,-.13,0,[.028,.09,.008]);else for(let i=1;i<(t%4?3:5);i++)W(e,Le,"#f6bb27",r,-.03-i*.055,0,[.03,.028,.025])}},bench:e=>{W(e,it,"#a9a196",0,.43,0,[1.7,.08,.42]);for(let t of[-.6,.6])W(e,it,"#8f887c",t,.2,0,[.14,.4,.38])},stall:e=>{W(e,it,"#7a4c2c",0,.45,0,[2.2,.9,.75]),W(e,it,"#d9c9a4",0,.92,0,[2.35,.05,.9]);for(let t of[-1.2,1.2])for(let r of[-.9,.9])W(e,Je,"#6a4a2c",t,1.15,r,[.035,2.3,.035]);W(e,it,"#2f79c4",0,2.33,0,[2.8,.03,2.3],[.12,0,0]),W(e,Je,"#30343a",-.6,1.02,0,[.17,.16,.17]),W(e,Le,"#c9ced4",-.6,1.2,0,[.16,.13,.16]),W(e,zo,"#c9ced4",-.4,1.24,0,[.03,.18,.03],[0,0,-1]);for(let t=0;t<5;t++)W(e,Je,t%2?"#e6d2a6":"#d9a64e",.1+t*.2,1.05,-.12,[.075,.22,.075]),W(e,Je,"#d1322a",.1+t*.2,1.17,-.12,[.078,.03,.078]);for(let t=0;t<6;t++)W(e,Je,"#8a4a22",.1+t*.13,.99,.25,[.032,.09,.028])},handcart:e=>{W(e,it,"#2c7d6e",0,.8,0,[1.7,.1,.95]);for(let t of[-.6,.6])for(let r of[-.5,.5])W(e,new er(.3,.03,7,20),"#1b1b1d",t,.33,r);for(let t=0;t<90;t++){let r=Math.floor(t/30);W(e,Le,[["#d8361f","#c22a1c"],["#4f9a3a","#6fb04a"],["#e9a32b","#f1bd45"]][r][t%2],-.62+r*.6+Z(-.2,.2),.9+Z(0,.16),Z(-.36,.36),[.06,.055,.06])}}};function Id(e,t,r){t=rx(),HD.temple(e,r);let i=Ue("#fbf4e2"),a=Ue("#f0a22e"),n=Ue("#f2eee4"),s=9.6,o=12.4,l=4.4,h=.35,c=s/2,d=o/2,u=(F,z,j,G,K,ie,we,Ae="wall")=>{if(ze(t[Ae],r,F,z,j,G,K,ie,we),z<1.2){let Ke=r.P((F+G)/2,0,(j+ie)/2);$t({x:Ke[0],z:Ke[2],l:G-F,w:ie-j,a:r.a,y0:r.y+z-.5,y1:r.y+K,t:"the temple"})}};ze(t.conc,r,-c-.8,-2.5,-d-.8,c+.8,h-.02,d+.8,Ue("#b9a58a")),ze(t.floor,r,-c-.8,h-.02,-d-.8,c+.8,h,d+.8,i,.5);{let F=r.P(0,0,0);Xi({x:F[0],z:F[2],l:s+1.6,w:o+1.6,a:r.a,y:r.y+h})}for(let F=1;F<=5;F++){let z=d+.8+(F-.5)*.36,j=h-F*.19,G=r.P(0,0,z);ze(t.conc,r,-2,-3,z-.18,2,j,z+.18,Ue("#c9b8a0")),Xi({x:G[0],z:G[2],l:4,w:.38,a:r.a,y:r.y+j})}u(-c,h,-d,c,l,-d+.25,i),u(-c,h,d-.25,-1.5,l,d,i),u(1.5,h,d-.25,c,l,d,i),ze(t.wall,r,-1.5,3,d-.25,1.5,l,d,i);for(let F of[-1,1]){let z=F>0?c-.25:-c,j=F>0?c:-c+.25;u(z,h,-d,j,l,-2.2,i),u(z,h,-2.2,j,1.25,d,i),ze(t.wall,r,z,3,-2.2,j,l,d,i);for(let G=0;G<=4;G++)ze(t.wall,r,z-.06,h,-2.2+G*2.05-.16,j+.06,l,-2.2+G*2.05+.16,a);for(let G=-2;G<d-.3;G+=.16)ze(t.conc,r,F*(c-.14)-.012,1.25,G,F*(c-.14)+.012,3,G+.024,Ue("#f4f0e6"),.33,!1);for(let G of[1.8,2.4])ze(t.conc,r,F*(c-.14)-.015,G,-2.2,F*(c-.14)+.015,G+.03,d,Ue("#f4f0e6"))}u(-c,h,-2.45,-.85,l,-2.2,n),u(.85,h,-2.45,c,l,-2.2,n),ze(t.wall,r,-.85,2.35,-2.45,.85,l,-2.2,n);for(let F of[-1,1])ze(t.conc,r,F*.85-.09,h,-2.52,F*.85+.09,2.45,-2.12,Ue("#2a2523"));ze(t.conc,r,-.95,2.35,-2.52,.95,2.52,-2.12,Ue("#2a2523")),u(-2.1,h,-d,-1.9,l,-2.45,Ue("#c9c2b6")),u(1.9,h,-d,2.1,l,-2.45,Ue("#c9c2b6"));for(let F of[-2.4,2.4])for(let z of[.6,3.6])u(F-.2,h,z-.2,F+.2,l,z+.2,a),ze(t.wall,r,F-.22,h,z-.22,F+.22,1.35,z+.22,i);ze(t.wall,r,-c-.35,l-.2,-d-.35,c+.35,l+.12,d+.35,a);for(let F of[.6,3.6])ze(t.wall,r,-c,l-.5,F-.14,c,l-.18,F+.14,a);let m=-d+2.1,_=2.3,y=l+.1;for(let F=0;F<10;F++){let z=_*Math.pow(1-F/10.6,.74),j=.98-F*.02;if(ze(t.wall,r,-z,y,m-z,z,y+j*.72,m+z,F%2?i:a),ze(t.wall,r,-z*1.05,y+j*.72,m-z*1.05,z*1.05,y+j,m+z*1.05,F%2?a:i),z>.8)for(let G of[-1,1])ze(t.wall,r,G*z*.5-.13,y+.1,m+z,G*z*.5+.13,y+j*.6,m+z+.1,F%2?a:i),ze(t.wall,r,z,y+.1,m+G*z*.5-.13,z+.1,y+j*.6,m+G*z*.5+.13,F%2?a:i),ze(t.wall,r,-z-.1,y+.1,m+G*z*.5-.13,-z,y+j*.6,m+G*z*.5+.13,F%2?a:i);y+=j}Tr(t.conc,r,0,y,m,.7,.85,.3,16,a),Tr(t.conc,r,0,y+.3,m,.34,.5,.35,14,Ue("#e8b530")),Tr(t.conc,r,0,y+.65,m,.5,.05,.75,14,Ue("#e8b530"));{let F=r.P(0,0,0);$t({x:F[0],z:F[2],l:s,w:o,a:r.a,y0:r.y+l-.1,y1:r.y+l+1,t:"the temple"});let z=r.P(0,0,m);$t({x:z[0],z:z[2],l:4.6,w:4.6,a:r.a,y0:r.y+l,y1:r.y+y,t:"the temple"})}let g=new rr,f=-4.25;W(g,Je,"#3a3634",0,h+.12,f,[.62,.24,.62]),W(g,Je,"#2c2927",0,h+.32,f,[.46,.16,.46]),W(g,it,"#2c2927",.5,h+.34,f,[.42,.1,.2]),W(g,Er(.17,.3),"#1f1c1b",0,h+.56,f),W(g,new er(.2,.035,8,20),"#f59a1b",0,h+.5,f,[1,1,1],[Math.PI/2,0,0]);for(let F=0;F<3;F++)W(g,it,"#efe9dc",0,h+.62+F*.035,f+.168,[.17,.012,.01]);W(g,Je,"#c79a3f",.95,h+.8,f-.3,[.018,1.6,.018]);for(let F of[-1,0,1])W(g,zo,"#c79a3f",.95+F*.11,h+1.72+(F?0:.06),f-.3,[.02,.3,.02]);let x="#2b2725",w=1;W(g,it,"#8f877a",0,h+.12,w,[.8,.24,1.3]),W(g,Le,x,0,h+.48,w+.08,[.3,.28,.52]),W(g,Le,x,0,h+.72,w-.16,[.13,.15,.17]),W(g,Le,x,0,h+.72,w-.46,[.16,.24,.18],[-.4,0,0]),W(g,Le,x,0,h+.94,w-.62,[.13,.13,.21],[.25,0,0]);for(let F of[-1,1])W(g,zo,"#6a6058",F*.1,h+1.1,w-.55,[.03,.17,.03],[0,0,-F*.5]),W(g,Le,x,F*.18,h+.95,w-.52,[.09,.035,.05]),W(g,Er(.07,.3),x,F*.24,h+.3,w-.3,[1,1,1],[Math.PI/2,0,0]);W(g,new er(.2,.03,7,18),"#f59a1b",0,h+.72,w-.42,[1,1,1],[.9,0,0]);for(let F of[-1.35,1.35])W(g,Je,"#c79a3f",F,h+.5,-1.8,[.02,1,.02]),W(g,Je,"#c79a3f",F,h+.03,-1.8,[.16,.05,.16]),W(g,Je,"#c79a3f",F,h+1,-1.8,[.12,.035,.12]);for(let F=0;F<9;F++)for(let z of[-1,1])F>2&&W(g,Je,"#c9ced2",z*(.2+F*.13),h+.45,-1.45,[.012,.9,.012]);for(let F of[-1,1])for(let z of[.5,.9])W(g,Je,"#c9ced2",F*.92,h+z,-1.45,[.014,.85,.014],[0,0,Math.PI/2]);let S=new $e(g.geo(),new ct({vertexColors:!0,roughness:.38,metalness:.15}));S.position.set(r.x,r.y,r.z),S.rotation.y=r.a,S.castShadow=S.receiveShadow=!0;{let F=r.P(0,0,w);$t({x:F[0],z:F[2],rad:.55,y0:r.y,y1:r.y+1.4,t:"prop"})}let P=new At,R=r.P(0,l-.5,4.7);P.position.set(...R);let M=new ct({color:"#c8932f",metalness:.85,roughness:.28}),p=new $e(new ec([[.001,-.62],[.02,-.62],[.06,-.66],[.1,-.75],[.13,-.95],[.21,-1.12],[.215,-1.15],[.17,-1.13]].map(F=>new ye(...F)),24),M);M.side=pt,P.add(p);let v=new $e(new Ht(.012,.012,.64,6),M);v.position.y=-.32,P.add(v);let A=new $e(new qr(.045,12,8),M);A.position.y=-1.14,P.add(A),e.add(P);let T=0,C=0;gs.push({x:R[0],z:R[2],r:1.7,label:"घंटा वाजवा",en:"Ring the bell",fn:F=>{T=.5,C=Kt.time.value,F.ring(.34)}}),bi.push((F,z)=>{T*=Math.exp(-z*.9),P.rotation.x=Math.sin((F-C)*5.4)*T});let O=[-1.35,1.35].map(F=>{let z=new ao(new Yn({map:ut.glow,color:"#ffb347",transparent:!0,depthWrite:!1,blending:Ni})),j=r.P(F,h+1.1,-1.8);return z.position.set(j[0],j[1],j[2]),z.scale.set(.42,.5,1),e.add(z),z}),N=new Xu("#ffb469",9,11,1.6);N.position.set(...r.P(0,2.9,-1)),e.add(N);let B=new Xu("#ffa552",5,5,1.6);return B.position.set(...r.P(0,2.1,-3.4)),e.add(B),bi.push(F=>{let z=1+.12*Math.sin(F*11)+.08*Math.sin(F*23);O.forEach((j,G)=>j.scale.set(.4*z,.5*(2-z),1)),N.intensity=(6+6*Kt.night.value)*z}),{y:r.y+y+1.3,p:r.P(0,0,m)}}var Od=[["राम राम! कसं काय?","Ram Ram! How are you?"],["या, बसा. चहा घेणार का?","Come, sit. Will you have tea?"],["ऊस तोडणी सुरू झाली बघा.","The sugarcane harvest has begun, look."],["रामलिंग मंदिरात घंटा वाजवून या.","Go and ring the bell in Ramling Mandir."],["टेकडीवर पिवळं विमान उभं आहे!","There is a yellow plane standing on the hill!"],["नदीकडं जायचं तर पूल सरळ पुढं आहे.","For the river, the bridge is straight ahead."],["कधी आलात गावाला?","When did you arrive in the village?"],["जेवायला थांबा, भाकरी आणि पिठलं आहे.","Stay for a meal, there is bhakri and pithla."],["एसटी आत्ता येईलच बघा.","The ST bus will be here any minute."],["यंदा पाऊस चांगला झाला.","The rains were good this year."]],jy=[["आमच्या शाळेत चला ना!","Come and see our school!"],["दादा, विमानात बसायचं आहे!","I want to sit in the plane!"]],Fd=e=>e.t=="boy"?(PLACE.kids||jy)[e.n=((e.n??Math.floor(e.ph))+1)%2]:(PLACE.lines||Od)[e.n=((e.n??Math.floor(e.ph*1.5))+1)%(PLACE.lines||Od).length];function zd(e,t){let r=zt.lane.filter(M=>PLACE.custom?M.length>6&&M.some(q=>Math.hypot(q[0],q[1])<240):Math.hypot(M[0][0],M[0][1])<260),i=["w1","w2","w3","w4","w5"],a=["m1","m2","m3","m4","m5"],n=()=>st(Rt()<.5?i:a),s="position";r.length||(r=[PLACE.lane||zt.lane[0]]);{let M,p,v=1e9;for(let A=PLACE.tree[0]-30;A<PLACE.tree[0]+40;A+=2)for(let T=PLACE.tree[1]-26;T<PLACE.tree[1]+59;T+=2){let C=Math.hypot(A-PLACE.tree[0],T-PLACE.tree[1]);C<v&&kr(A,T,3.4)&&(v=C,M=A,p=T)}if(M){let A=bt(M,p),T=new rr,C=new Lr(M,A,p,0);Tr(T,C,0,-1.5,0,2.7,2.7,2.05,28,Ue("#c9b79c")),Tr(T,C,0,.5,0,2.85,2.85,.1,28,Ue("#d8644a"));let O=new $e(T.geo(),xr.conc);O.castShadow=O.receiveShadow=!0,e.add(O),Xi({x:M,z:p,l:4.6,w:4.6,a:0,y:A+.6}),Xi({x:M,z:p,l:4.6,w:4.6,a:.785,y:A+.6}),$t({x:M,z:p,rad:.85,y0:A-1,y1:A+9,t:"the peepal tree"});let N=Cc(new ct({map:ut.leaf,vertexColors:!0,alphaTest:.42,side:pt,roughness:.85,envMapIntensity:.5}),".004"),B=new ct({color:"#7d6a56",map:ut.conc,bumpMap:ut.conc,bumpScale:3,roughness:.95}),F=(z,j,G,K,ie,we=1,Ae=[0,0,0])=>{let Ke=new cn(z,j,1);Ke.setMatrixAt(0,vc.compose(Or(M+G,A+K,p+ie),Bo.setFromEuler(vs.set(...Ae,"XYZ")),Or(we,we,we))),Ke.castShadow=Ke.receiveShadow=!0,Ke.frustumCulled=!1,e.add(Ke)};FL.tree(4,M,p,A+.6,1,1,1,.6);for(let z=0;z<0;z++){let j=z*.9;F(sa(5,.28,.1,9,.8),B,0,4.2,0,1,[Math.sin(j)*.85,j,Math.cos(j)*.85]),F(sa(1.5,.3,.1,8),B,Math.cos(j)*.55,.55,Math.sin(j)*.55,1,[Math.sin(j)*.7,0,-Math.cos(j)*.7])}ys.push([M,p,3.4]);for(let[z,j]of[[.6,"m3"],[1.5,"m1"],[2.4,"m4"],[4.4,"w2"]])new zr(j,{x:M+Math.sin(z)*2.45,z:p+Math.cos(z)*2.45,y:Pd(j,A+.6),yaw:z,mode:"sit"});gs.push({x:M,z:p,r:3.6,tree:1})}}let o=new rr,l=0,h=["tulsi","pots","cot","drum","wood","bike","shrub","hibis","chair","sacks","chilli","cycle","dung","line","banana"],c={tulsi:.5,pots:.5,cot:.95,drum:.45,wood:.75,bike:.5,shrub:.5,hibis:.7,chair:.3,sacks:.5,chilli:1,cycle:.4,dung:.7,line:1.2,banana:.6,hay:1.9,cart:1.3,pump:.9},d={chilli:.05};for(let M of bs){let p=M.f,v=M.o.porch,A=p.a,T=p.P(M.x,2.02,M.w+.1);if(Wi("toran",T[0],T[2],A,{y:T[1]+.06}),l++,v){let O=p.P(M.x,0,M.w+2.6),N=p.y-bt(O[0],O[2]);if(N>.42){let B=Math.ceil(N/.27);for(let F=1;F<B;F++){let z=M.w+2.1+(F-.5)*.3,j=-F*N/B,G=p.P(M.x,0,z);ze(o,p,M.x-.75,j-1,z-.15,M.x+.75,j,z+.15,Ue("#c4b196")),Xi({x:G[0],z:G[2],l:1.5,w:.32,a:A,y:p.y+j}),ys.push([G[0],G[2],.8])}}}if(v){let O=p.P(M.x,0,M.w+1.15);if(xn.rangoli||=[],xn.rangoli.push([O[0],p.y+.035,O[2],A+Z(0,1),1.05]),Rt()<.4){let N=p.P(M.x+st([-1,1])*Z(1.2,Math.max(1.3,M.L/2-.5)),0,M.w+1.75),B=n();new zr(B,{x:N[0],z:N[2],y:Pd(B,p.y+.02),yaw:A+Z(-.3,.3),mode:"sit"})}if(Rt()<.35){let N=p.P(-M.L/2+1.1,0,M.w+.7);Wi("cot",N[0],N[2],A,{y:p.y+.02,r:.75,h:.5})}}let C=3+Math.floor(Rt()*4);for(let O=0;O<C;O++){let N=st(h),B=c[N];for(let F=0;F<7;F++){let z=Rt(),j=z<.6?Z(-M.L/2-1,M.L/2+1):(M.L/2+B+Z(.3,2))*st([-1,1]),G=z<.6?M.w+(v?2.2:.3)+B+Z(.1,2.2):Z(-M.w,M.w),K=p.P(j,0,G);if(!(z<.6&&Math.abs(j-M.x)<1&&N!="tulsi")&&kr(K[0],K[2],B)){Wi(N,K[0],K[2],A+(N=="bike"?Z(-.4,.4)+1.2:N=="cycle"?1.57:Z(-.25,.25)),{r:d[N]?0:B*.8,h:N=="cot"?.5:1.2,s:Z(.92,1.08)});break}}}if(Rt()<.16)for(let O=0;O<12;O++){let N=st(["hay","cart"]),B=Z(0,6.28),F=[p.x+Math.cos(B)*(M.L/2+Z(4,11)),p.z+Math.sin(B)*(M.L/2+Z(4,11))];if(kr(F[0],F[1],c[N]+.4)){Wi(N,F[0],F[1],Z(0,6.28),{r:c[N],h:3});break}}if(Rt()<.22){let O=Z(0,6.28),N=[p.x+Math.cos(O)*(M.L/2+3),p.z+Math.sin(O)*(M.L/2+3)];if(kr(N[0],N[1],.8)){let B=N[0],F=N[1];for(let z=0;z<4;z++)new zr(st(["hen","hen","henw","cock"]),{x:B+Z(-1,1),z:F+Z(-1,1),y:Mt(B,F),hx:B,hz:F,rad:3.5,mode:"roam",v:.55,peck:1,shy:1.8,s:Z(.95,1.15)})}}if(Rt()<.2){let O=Z(0,6.28),N=p.x+Math.cos(O)*(M.L/2+3.5),B=p.z+Math.sin(O)*(M.L/2+3.5);if(kr(N,B,1.4)){let F=st(["cow","cowb","buf","buf","goat","goatw"]);ys.push([N,B,1.4]),new zr(F,{x:N,z:B,y:Mt(N,B),hx:N,hz:B,rad:/goat/.test(F)?3:.8,mode:"roam",v:.35,shy:.6,s:Z(.95,1.08)})}}}{let M=new $e(o.geo(),xr.conc);M.castShadow=M.receiveShadow=!0,e.add(M)}for(let M of r)for(let p=2;p<M.length-2;p++){if(Math.hypot(M[p][0]-PLACE.mid[0],-M[p][1]-PLACE.mid[1])>330)continue;let v=M[p+1],A=M[p-1],T=Math.hypot(v[0]-A[0],v[1]-A[1]),C=(v[1]-A[1])/T,O=-(v[0]-A[0])/T,N=Math.atan2(v[1]-A[1],v[0]-A[0]);for(let B of[-1,1]){let F=Rt(),z=M[p][0]+C*B*3.5,j=-(M[p][1]+O*B*3.5);Math.sin(p*.16+B*2)>.35&&kr(z,j,.7)?Wi("wallseg",z,j,N,{r:.5,h:.9}):F<.3&&kr(z,j,.55)&&Wi(st(["shrub","hibis","shrub","banana"]),z,j,Z(0,6),{s:Z(.7,1.15)})}}{let M=st(r),p=M.find(v=>kr(v[0]+4.4,-v[1],1.1)&&Math.hypot(v[0],v[1])<130);p&&(Wi("pump",p[0]+4.4,-p[1],1,{r:.8,h:1.2}),new zr("w4",{x:p[0]+4.5,z:-p[1]+1.25,y:Mt(p[0]+4.5,-p[1]+1.25),yaw:Math.PI}))}let u=zt.hwy,m=0,_=1e9;u.forEach((M,p)=>{let v=Math.hypot(M[0]-PLACE.lm.bus.near[0],M[1]-PLACE.lm.bus.near[1]);v<_&&(_=v,m=p)});let y=(M,p)=>{M=Math.max(0,Math.min(u.length-2,M));let v=u[M],A=u[M+1],T=Math.hypot(A[0]-v[0],A[1]-v[1])||1;return[v[0]+(A[1]-v[1])/T*p,-(v[1]-(A[0]-v[0])/T*p),Math.atan2(A[1]-v[1],A[0]-v[0])]},g=(M,p,v,A,T=0)=>{for(let C=0;C<26;C++)for(let O of[1,-1])for(let N of[v,v+1.2]){let[B,F,z]=y(m+p+(C%2?1:-1)*Math.ceil(C/2),O*N);if(kr(B,F,A)){let j=z+(O>0?Math.PI:0)+T;return Wi(M,B,F,j,{r:A*.8,h:1.6}),[B,F,j]}}},f=(M,p,v)=>[M[0]+Math.cos(M[2])*p+Math.sin(M[2])*v,M[1]-Math.sin(M[2])*p+Math.cos(M[2])*v],x=(M,p,v,A={})=>new zr(M,{x:p[0],z:p[1],y:Br(...p),yaw:v,...A});{let M=g("stall",6,7.4,1.4);if(M){x("m5",f(M,-.4,-.75),M[2]);let v=Br(M[0],M[1]);Si(e,new Lr(M[0],v,M[1],M[2]),0,2.02,.98,2.3,.42,PLACE.t("चहा · वडापाव"),{bg:"#b3261e",fg:"#ffe9a8"});for(let A of[-1,1]){let T=f(M,A*2.3,1);kr(T[0],T[1],.5)&&(Wi("bench",T[0],T[1],M[2]+A*.3,{r:.5,h:.5}),x(st(a),T,M[2]+A*.3,{mode:"sit",y:Br(...T)+.15}))}gs.push({x:M[0],z:M[1],r:3,label:"चहा घ्या",en:"Have a tea",tea:1})}let p=g("handcart",-7,7,1.1);p&&x("w5",f(p,0,-1),p[2])}let w=PLACE.shops||["किराणा दुकान","सलून","कृषी सेवा केंद्र","मोबाईल सेंटर","जनरल स्टोअर्स","शिलाई मशीन · टेलर","सायकल दुरुस्ती"],S=0,named=new Set;for(let[q,v,A]of PLACE.lm.shops||[]){let B=null,F=26;for(let M of bs){let z=Math.hypot(M.f.x-q,M.f.z+v);z<F&&!named.has(M)&&(F=z,B=M)}B&&(named.add(B),Si(e,B.f,B.x,2.62,B.w+.32,Math.min(3.6,B.L*.8),.62,A,{bg:["#17507f","#8a1c1c","#1c6b3a","#5b2a86","#a3551a"][named.size%5]}))}for(let M of bs)S>=w.length||named.has(M)||M.t<2||Math.min(...u.filter(p=>Math.abs(p[0]-M.f.x)<40).map(p=>Math.hypot(p[0]-M.f.x,-p[1]-M.f.z)),99)>22||(Si(e,M.f,M.x,2.62,M.w+.32,Math.min(3.4,M.L*.7),.62,w[S],{bg:["#17507f","#8a1c1c","#1c6b3a","#5b2a86","#a3551a"][S%5]}),S++);for(let M=0;M<40;M++){let p=st(r);new zr(n(),{mode:"path",p,d:Z(0,1)**1.3*(p.length-3)*3,dir:st([-1,1]),off:Z(.5,1.45),v:Z(.75,1.25),s:Z(.94,1.05)})}for(let M=0;M<12;M++)new zr("boy",{mode:"path",p:st(r),d:Z(0,240),dir:st([-1,1]),off:Z(-.8,1.3),v:Z(1.2,2),s:Z(.66,.82)});for(let M=0;M<24;M++){let[p,v,A]=y(m+Math.floor(Z(-34,34)),st([-1,1])*Z(6,7.6));kr(p,v,.35)&&x(n(),[p,v],Z(0,6.28))}for(let M of zt.ter)for(let p=0;p<4;p++)if(M.length>5&&Math.hypot(M[0][0],M[0][1])<900&&(M.walk=(zd.walks=(zd.walks||0)+1)<14)){let v=M.filter((A,T)=>T%1==0);new zr(n(),{mode:"path",p:v.map(A=>A),d:Z(0,M.length*3),dir:st([-1,1]),off:1.6,v:1})}{let M=Ms();for(let p=0;p<22;p++){let v=-30+p*2.2+Z(-.6,.6),A=-14.6-Z(0,3),T=M.x+M.dx*v-M.dz*A,C=M.z+M.dz*v+M.dx*A;x(p%5==2?"boy":n(),[T,C],Math.atan2(-M.dz,M.dx)+Math.PI/2+Z(-.3,.3),{s:p%5==2?.74:1,wave:p%4==0})}}for(let M=0;M<46;M++){let p=Z(-800,800),v=Z(-300,850);kr(p,v,1)&&x(n(),[p,v],Z(0,6.28))}for(let[M,p]of[[150,-330],[230,-160],[-120,-40],[330,-60],[90,150],[170,100]])for(let v=0;v<6;v++){let A=M+Z(-22,22),T=p+Z(-22,22),C=st(["cow","cowb","buf","goat","goatw","goatw"]);kr(A,T,1.3)&&Math.hypot(A-(PLACE.custom?Ho.x:91),T-(PLACE.custom?Ho.z:-252))>40&&new zr(C,{x:A,z:T,y:Mt(A,T),hx:A,hz:T,rad:6,mode:"roam",v:.5,shy:1,s:Z(.94,1.06)})}for(let M=0;M<9;M++){let p=st(st(r).filter(v=>Math.hypot(v[0]-PLACE.mid[0],-v[1]-PLACE.mid[1])<260))||r[0][0];new zr(st(["dog","dogb"]),{x:p[0],z:-p[1],y:Mt(p[0],-p[1]),hx:p[0],hz:-p[1],rad:9,mode:"roam",v:1.3,fast:9,shy:.5})}for(let M of t)if(M.k=="well"){let[p,v]=M.p[0],A=new Lr(p,bt(p,-v),-v,0),T=new rr;Tr(T,A,0,-.6,0,2.6,2.6,1.4,26,Ue("#a8937c"),!1),Tr(T,A,0,.8,0,2.6,2.2,.01,26,Ue("#c9b79c"),!1);let C=new $e(T.geo(),xr.conc);C.castShadow=!0,e.add(C);let O=new $e(new rs(2.3,26).rotateX(-Math.PI/2),new ct({color:"#16332e",roughness:.06}));O.position.set(p,A.y+.12,-v),e.add(O),$t({x:p,z:-v,rad:2.5,y0:-99,y1:A.y+1,t:"prop"})}La=new zr("me",{hide:!0,mode:"me"}),window.palBodies=[0,1,2,3,4,5].map(k=>Array.from({length:8},()=>new zr("pal"+k,{hide:!0,mode:"me",pal:1}))),window.wildBeasts=[].map(k=>new zr(k,{hide:!0,mode:"me",pal:1}));let P=new ct({vertexColors:!0,roughness:.78,envMapIntensity:.5,side:pt}),R=new ct({map:ut.rangoli,transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});for(let M in xn){let hd2=M=="bike"?"mp":M=="cycle"?"cp":null,fp2=FL.pot(M),p=hd2?HD.geo(hd2):fp2||(M=="rangoli"?new jr(1.1,1.1).rotateX(-Math.PI/2):Fr(Dd[M])),v={};for(let A of xn[M])(v[Math.floor(A[0]/70)+","+Math.floor(A[2]/70)]||=[]).push(A);for(let A of Object.values(v)){let T=new cn(p,hd2?HD.M.V:fp2?FL.potMat():M=="rangoli"?R:P,A.length);A.forEach(([C,O,N,B,F],z)=>(M=="bike"||M=="cycle")&&Pt.park(M,T,z,C,O,N,B,F)),A.forEach(([C,O,N,B,F],z)=>T.setMatrixAt(z,vc.compose(Or(C,O,N),Bo.setFromAxisAngle(Wy,B),Or(F,F,F)))),T.computeBoundingSphere(),T.castShadow=T.receiveShadow=M!="rangoli",T.visible=!1,hd2&&HD.lod(T,p,HD.loGeo(hd2,"V"),T.boundingSphere.radius+22,T.boundingSphere.center),e.add(T),Ud.push([T,T.boundingSphere.center,T.boundingSphere.radius+(/toran|rangoli|chilli|pots|chair|dish/.test(M)?55:/hay|banana|cart/.test(M)?190:95)])}}bi.push(()=>{let M=Kt.cam.value;for(let[p,v,A]of Ud)p.visible=Math.hypot(v.x-M.x,v.y-M.y,v.z-M.z)<A}),Hy(e),bi.push(Xy),console.info("street",bs.length,"doors",Ca.length,"people",Object.values(xn).reduce((M,p)=>M+p.length,0),"things")}var Kt={time:{value:0},night:{value:0},cam:{value:new V}},Bd=e=>{let t=atob(e),r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return new Int16Array(r.buffer)},Yr,Vo,Mn,Ho,Da=new Map,wc=[],Xt=[],xs;function kd(e,t,r,i){let a=e.n,n=e.step,s=(r+t)/n,o=(-i+t)/n;s=Math.min(Math.max(s,0),a-1.001),o=Math.min(Math.max(o,0),a-1.001);let l=Math.floor(s),h=Math.floor(o),c=s-l,d=o-h,u=e.h,m=h*a+l,_=u[m],y=u[m+a+1];return c>d?_+c*(u[m+1]-_)+d*(y-u[m+1]):_+d*(u[m+a]-_)+c*(y-u[m+a])}var bt=(e,t)=>Math.max(Math.abs(e),Math.abs(t))<1999.9?kd(Yr,2e3,e,t):kd(Vo,6e3,e,t),WL=(e,t)=>PLACE.wl?PLACE.wl(e,t):Mn,Vr=(e,t)=>Math.max(bt(e,t),WL(e,t));function Ia(e,t){return bt(e,t)<WL(e,t)-.1}var Ms=()=>Ho,Ss=new Map,bs=[],tr={x:1e6,z:1e6,on:!1},Jr=2400,Vd=new Uint8Array(Jr*Jr),Sn=(e,t)=>{let r=Math.floor(e+Jr/2),i=Math.floor(t+Jr/2);return r>=0&&i>=0&&r<Jr&&i<Jr?Vd[i*Jr+r]:0},Ec=(e,t,r)=>{for(let i=Math.floor(-r);i<=r;i++)for(let a=Math.floor(-r);a<=r;a++)if(a*a+i*i<=r*r){let n=Math.floor(e+a+Jr/2),s=Math.floor(t+i+Jr/2);n>=0&&s>=0&&n<Jr&&s<Jr&&(Vd[s*Jr+n]=1)}},Mt=(e,t)=>bt(e,t)+(Sn(e,t)?.14:0),Xi=e=>{let t=Math.hypot(e.l,e.w)/2;for(let r=Math.floor((e.x-t)/20);r<=Math.floor((e.x+t)/20);r++)for(let i=Math.floor((e.z-t)/20);i<=Math.floor((e.z+t)/20);i++){let a=r+","+i;(Ss.get(a)||Ss.set(a,[]).get(a)).push(e)}},bn=(e,t,r)=>{let i=Math.cos(e.a),a=Math.sin(e.a),n=t-e.x,s=r-e.z;return[n*i-s*a,n*a+s*i]},Tc=new Map,Kr=(e,t,r,i)=>{let a=Math.floor(e/30),n=Math.floor(t/30);for(let s=-1;s<=1;s++)for(let o=-1;o<=1;o++)for(let l of Tc.get(a+s+","+(n+o))||[]){if(l===i)continue;let[h,c]=bn(l,e,t);if(Math.abs(h)<l.l/2+r&&Math.abs(c)<l.w/2+r)return l}return null},$t=e=>{let t=Math.floor(e.x/40)+","+Math.floor(e.z/40);(Da.get(t)||Da.set(t,[]).get(t)).push(e)},rr=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}tri(e,t,r,i,a,n,s){let o=t[0]-e[0],l=t[1]-e[1],h=t[2]-e[2],c=r[0]-e[0],d=r[1]-e[1],u=r[2]-e[2],m=l*u-h*d,_=h*c-o*u,y=o*d-l*c,g=Math.hypot(m,_,y)||1;m/=g,_/=g,y/=g,this.p.push(...e,...t,...r),this.n.push(m,_,y,m,_,y,m,_,y),this.u.push(...i,...a,...n);for(let f=0;f<3;f++)this.c.push(s.r,s.g,s.b)}quad(e,t,r,i,a,n,s,o,l){this.tri(e,t,r,[a,n],[s,n],[s,o],l),this.tri(e,r,i,[a,n],[s,o],[a,o],l)}geo(){let e=new St;return e.setAttribute("position",new He(this.p,3)),e.setAttribute("normal",new He(this.n,3)),e.setAttribute("uv",new He(this.u,2)),e.setAttribute("color",new He(this.c,3)),e}},Hd={},Ue=e=>Hd[e]||(Hd[e]=new et(e)),Mi=Ue("#ffffff"),Lr=class{constructor(e,t,r,i,k=1){this.x=e,this.y=t,this.z=r,this.c=Math.cos(i)*k,this.s=Math.sin(i)*k,this.a=i,this.k=k}P(e,t,r){return[this.x+e*this.c+r*this.s,this.y+t*this.k,this.z-e*this.s+r*this.c]}};function ze(e,t,r,i,a,n,s,o,l,h=.33,c=!0){let d=(g,f,x)=>t.P(g,f,x),u=(n-r)*h,m=(o-a)*h,_=i*h,y=s*h;e.quad(d(r,i,o),d(n,i,o),d(n,s,o),d(r,s,o),0,_,u,y,l),e.quad(d(n,i,a),d(r,i,a),d(r,s,a),d(n,s,a),0,_,u,y,l),e.quad(d(n,i,o),d(n,i,a),d(n,s,a),d(n,s,o),0,_,m,y,l),e.quad(d(r,i,a),d(r,i,o),d(r,s,o),d(r,s,a),0,_,m,y,l),c&&e.quad(d(r,s,o),d(n,s,o),d(n,s,a),d(r,s,a),0,0,u,m,l)}function Tr(e,t,r,i,a,n,s,o,l,h,c=!0){for(let d=0;d<l;d++){let u=d/l*6.2832,m=(d+1)/l*6.2832,_=(y,g,f)=>t.P(r+Math.cos(y)*g,f,a+Math.sin(y)*g);e.quad(_(m,n,i),_(u,n,i),_(u,s,i+o),_(m,s,i+o),d/l*2,0,(d+1)/l*2,o*.3,h),c&&s>.01&&e.tri(_(m,s,i+o),_(u,s,i+o),t.P(r,i+o,a),[0,0],[1,0],[.5,1],h)}}function yr(e,t,r,i,a,n,s,o,l,h){let c=h%4/4+.004,d=c+.242,u=h<4?.505:.005,m=u+.49,_=.04,y=(g,f,x)=>t.P(g,f,x);if(a<2){let g=(i/2+_)*(a?-1:1),f=a?-1:1;e.quad(y(n-f*o/2,s,g),y(n+f*o/2,s,g),y(n+f*o/2,s+l,g),y(n-f*o/2,s+l,g),c,u,d,m,Mi)}else{let g=(r/2+_)*(a==3?-1:1),f=a==3?-1:1;e.quad(y(g,s,n+f*o/2),y(g,s,n-f*o/2),y(g,s+l,n-f*o/2),y(g,s+l,n+f*o/2),c,u,d,m,Mi)}}function ws(e,t,r,i,a,n,s,o,l,h,c=.3){let d=i/2+o*.7,u=a/2+o,m=s/(a/2)*o,_=(g,f,x)=>r.P(g,f,x),y=Math.hypot(a/2+o,s+m);for(let g of[1,-1])e.quad(_(-d*g,n-m,u*g),_(d*g,n-m,u*g),_(d*g,n+s,0),_(-d*g,n+s,0),0,0,i*c,y*c,l);ze(e,r,-d,n+s-.06,-.14,d,n+s+.1,.14,qy(l),c);for(let g of[1,-1])t.tri(_(i/2*g,n,a/2*g),_(i/2*g,n,-a/2*g),_(i/2*g,n+s,0),[0,0],[a*.33,0],[a*.16,s*.33],h)}var qy=e=>e.clone().multiplyScalar(.72),Gd=["#f4e3b8","#f0c9a8","#cfe3e0","#bcd6ea","#f3efe2","#e9b9b0","#cfe0b4","#f6d27a","#e7ddcf","#d9c6e6"].map(Ue),Wd=["#e9dfcc","#d9c8ac","#c9ad8a","#efe6d6","#b98f6b"].map(Ue),Go=["#ffffff","#e2cdbf","#ffe2cc","#c4aa9c","#d9b8a4","#a98f84"].map(Ue),Xd=["#ffffff","#d9dcdc","#a9c0cc","#d8b09a","#e6e2d8"].map(Ue),Yy=["#2f7fd0","#2a6fb8","#e8a92e"].map(Ue),HD=(()=>{const T={},G={},M={},ex2={},own={value:0},homes=[],lamps=[],lin=new Float32Array(256).map((_,i)=>Math.pow(i/255,2.2)),bytes=s=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};async function load(say){const D=window.SULAMBI_HD;window.SULAMBI_HD=null,await say("Unpacking the Blender models");const buf=await new Response(new Blob([bytes(D.models)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();D.models="";const n=new DataView(buf).getUint32(0,!0),J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),base=4+n+(4-n%4)%4;for(const[k,prims]of Object.entries(J.models))G[k]=prims.map(q=>({q,buf,base}));Object.assign(ex2,J),delete ex2.models,await say("Preparing brick, stone, tiles and wood"),await Promise.all(Object.entries(D.tex).map(async([k,s])=>{const type=k=="leaf"?"image/webp":"image/jpeg",im2=await createImageBitmap(new Blob([bytes(s)],{type}),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),t=new Pr(im2);t.flipY=!1,t.wrapS=t.wrapT=k=="leaf"||/^open/.test(k)?ci:Us,t.anisotropy=8,/_c$|^leaf$/.test(k)&&(t.colorSpace=mr),t.needsUpdate=!0,T[k]=t}));const tex=(k,o={})=>new ct({map:T[k+"_c"],normalMap:T[k+"_n"],...T[k+"_r"]?{roughnessMap:T[k+"_r"]}:{},vertexColors:!0,roughness:1,envMapIntensity:.8,...o});for(const k of["wall","lime","brick","stone","conc","floor","wood","bark"])M[k]=tex(k);M.floor.envMapIntensity=1;const shine=m=>(m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 rm; varying vec2 vRM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRM=rm;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vRM;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vRM.y;")},m.customProgramCacheKey=()=>"rm",m);M.V=shine(new ct({vertexColors:!0,envMapIntensity:1.35})),M.paint=c=>shine(new ct({vertexColors:!0,envMapIntensity:1.05,color:c})),M.VD=shine(new ct({vertexColors:!0,envMapIntensity:1.05,side:pt})),M.wall.normalScale.set(.55,.55),M.lime.normalScale.set(.6,.6),M.E=new oi({vertexColors:!0}),M.E.color.setScalar(3.2),M.H=new oi({vertexColors:!0}),M.G=new ct({color:"#0b1418",roughness:.04,metalness:0,transparent:!0,opacity:.42,envMapIntensity:2.2,side:pt}),M.leaf=Cc(new ct({map:T.leaf,vertexColors:!0,alphaTest:.4,side:pt,roughness:.78,envMapIntensity:.55}),".012"),HD.on=!0}function geo(k,i=0){const e=G[k][i];if(e.g)return e.g;const{q,buf,base}=e,g=new St,N=q.n,P=new Uint16Array(buf,base+q.o,N*3),U=new Uint16Array(buf,base+q.o+N*6,N*2),io2=base+q.io,I=q.b?new Uint32Array(buf.slice(io2,io2+q.i*4)):new Uint16Array(buf.slice(io2,io2+q.i*2));let o=io2+q.i*(q.b?4:2);const nn2=new Int8Array(buf,o,N*3),cc2=new Uint8Array(buf,o+N*3,N*3),rr2=new Uint8Array(buf,o+N*6,N*2),p=new Float32Array(N*3),n=new Float32Array(N*3),c=new Float32Array(N*3),u=new Float32Array(N*2),r=new Float32Array(N*2);for(let j=0;j<N;j++){for(let a=0;a<3;a++){const f=j*3+a;p[f]=q.lo[a]+P[f]/65535*q.s[a],n[f]=nn2[f]/127,c[f]=lin[cc2[f]]}for(let a=0;a<2;a++){const f=j*2+a;u[f]=q.ul[a]+U[f]/65535*q.us[a],r[f]=rr2[f]/255}}return g.setAttribute("position",new He(p,3)),g.setAttribute("normal",new He(n,3)),g.setAttribute("color",new He(c,3)),g.setAttribute("uv",new He(u,2)),g.setAttribute("rm",new He(r,2)),g.setIndex(Array.from(I)),e.g=g}const parts=(k,paint)=>G[k].map((e,i)=>{const m=new $e(geo(k,i),e.q.m=="V"&&paint||M[e.q.m]);return m.castShadow=m.receiveShadow=!/[EGH]/.test(e.q.m),m}),lods=[],at2=new V,loGeo=(k,m)=>{const i=(G[k+"_lo"]||[]).findIndex(e=>e.q.m==m);return i<0?null:geo(k+"_lo",i)},lod=(o,hi2,lo2,r,c)=>{G&&lods.push({o,hi:hi2,lo:lo2,r,c})};function swap(cam){const v=cam.position,z=[.55,.8,1][HD.level()];for(const L of lods){const c=L.c||at2.setFromMatrixPosition(L.o.matrixWorld),g=Math.hypot(c.x-v.x,c.y-v.y,c.z-v.z)>L.r*z?L.lo:L.hi;g?(L.o.geometry!==g&&(L.o.geometry=g),L.off&&(L.off=0,L.o.scale.x=1)):L.off||(L.off=1,L.o.scale.x=1e-6)}}const put=(into,k,paint)=>(parts(k,paint).forEach(m=>into.add(m)),into),far=(g,k,r)=>G[k].forEach((e,i)=>lod(g.children[i],geo(k,i),loGeo(k,e.q.m),r,g.position));function surfaces(){for(const[k,m]of Object.entries(xr)){const t=k=="lit"?"open":k;T[t+"_c"]&&(m.map=T[t+"_c"],m.normalMap=T[t+"_n"],m.roughnessMap=T[t+"_r"]||null,m.bumpMap=null,m.roughness=T[t+"_r"]?1:.5,m.needsUpdate=!0,k=="lit"&&(m.emissiveMap=T.openLit_c),k=="tin"&&(m.metalness=.55,m.envMapIntensity=1))}ut.leaf=T.leaf}function road(m){const t=T.asph_n.clone();t.needsUpdate=!0,t.repeat.set(3,6),m.bumpMap=null,m.normalMap=t,m.normalScale.set(.9,.9)}function folk(k,old){if(G["p_"+k+"_b"]){const f=/^w|pal[45]/.test(k);return{body:geo("p_"+k+"_b"),arm:geo("p_"+k+"_a"),leg:geo("p_"+k+"_l"),...f?{ax:.185,ay:1.28,lx:.07,ly:.055,skirt:1}:{ax:.213,ay:1.305,lx:.082,ly:.8}}}if(G["c_"+k+"_b"]){const[L,H3,W3]={cow:[1,.72,.29],cowb:[.95,.7,.28],buf:[1.12,.64,.36]}[k];return{body:geo("c_"+k+"_b"),arm:geo("c_"+k+"_l"),quad:1,ax:W3*.58,H:H3+W3*.2,lz:L*.47}}return old()}function bike(kind,g){const b=kind=="bike"?"m":"c",bare=o=>{for(const c of o.children.slice())c.isMesh&&o.remove(c)};for(const[o,k]of[[g.tilt,"b"],[g.steer,"s"],[g.front,"w"],[g.rear,"w"]])bare(o),put(o,b+k);return g}const turned={};function traffic(k,paint){const flat=/^(bus|car|tractor)$/.test(k);turned[k]||(turned[k]=G[k].map((e,i)=>{let g=geo(k,i);flat||(g=g.clone(),g.rotateY(Math.PI/2));let l=flat||!loGeo(k,e.q.m)?loGeo(k,e.q.m):loGeo(k,e.q.m).clone();return l&&!flat&&l.rotateY(Math.PI/2),[g,e.q.m,l]}));const m=paint?M.paint(paint):M.V,[a,...b]=turned[k].map(([g,n,lo2])=>({g,lo:lo2,mt:n=="V"?m:M[n]}));return{...a,extra:b}}const PICK=[[58.1,-201.9,0],[53.4,-152.6,1]];function home(e,n,u,y02){const h=PICK.find(p=>Math.hypot(n[0]-p[0],n[1]-p[1])<2.5);if(!h)return!1;u+=Math.PI;const H3=ex2.homes[h[2]],F=new Lr(n[0],y02,-n[1],u),g=new At;g.position.set(F.x,F.y,F.z),g.rotation.y=u,put(g,h[2]?"homeB":"homeA",M.VD),far(g,h[2]?"homeB":"homeA",48),e.add(g);for(const[x,z,l,w,a,b]of H3.col){const p=F.P(x,0,z);$t({x:p[0],z:p[2],l,w,a:u,y0:F.y+a,y1:F.y+b,t:"house"})}const top=F.y+H3.floor,[X02,Z02]=H3.size;{const p=F.P(0,0,H3.front/2);Xi({x:p[0],z:p[2],l:2*X02+.2,w:2*Z02+H3.front+.2,a:u,y:top})}const s=new rr,zf2=Z02+H3.front+.05,foot=F.P(H3.door,0,zf2+.5),drop=top-bt(foot[0],foot[2]),k=Math.max(1,Math.ceil(drop/.22));for(let i=1;i<k;i++){const z=zf2+(i-.5)*.34,y=H3.floor-i*drop/k,p=F.P(H3.door,0,z);ze(s,F,H3.door-.95,y-1.2,z-.17,H3.door+.95,y,z+.17,Mi,.42),Xi({x:p[0],z:p[2],l:1.9,w:.36,a:u,y:F.y+y})}if(s.p.length){const m=new $e(s.geo(),M.stone);m.castShadow=m.receiveShadow=!0,e.add(m)}for(const l of H3.lamps)lamps.push(new V(...F.P(...l)));homes.push({F,H:H3});const d=F.P(H3.door,0,Z02+.6);return Xt.push({id:"home"+h[2],name:h[2]?"जाधव वाडा":"पाटील घर",en:h[2]?"Open home, yellow":"Open home, brick",x:d[0],z:d[2],y:top+3.2,r:0}),!0}const inside=(x,z)=>homes.some(({F,H:H3})=>{const[a,b]=bn({x:F.x,z:F.z,a:F.a},x,z);return Math.abs(a)<H3.size[0]&&Math.abs(b)<H3.size[1]});function temple(e,r){const g=new At;g.position.set(r.x,r.y,r.z),g.rotation.y=r.a,put(g,"temple",M.VD),far(g,"temple",62),e.add(g),HD.shrine=r}const mirror={on:{value:0},tex:{value:null},mat:{value:new wt},near:[]};let mcam,mrt,water;function river(m,feats){water=m;const old=m.onBeforeCompile;m.onBeforeCompile=s=>{old(s),Object.assign(s.uniforms,{mOn:mirror.on,mT:mirror.tex,mM:mirror.mat}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mM; varying vec4 vM; varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 wq=modelMatrix*vec4(position,1.); vM=mM*wq; vWp=wq.xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float mOn; uniform sampler2D mT; varying vec4 vM; varying vec3 vWp;`).replace("#include <opaque_fragment>",`if(mOn>.5){ vec3 ey=normalize(cameraPosition-vWp); vec2 wv=(inverseTransformDirection(normal,viewMatrix)).xz; float ds=length(cameraPosition-vWp); vec2 u=vM.xy/vM.w+wv*mix(.10,.035,smoothstep(10.,160.,ds)); vec3 rf=texture2D(mT,clamp(u,.002,.998)).rgb; float fr=.05+.95*pow(1.-clamp(ey.y,0.,1.),4.); outgoingLight=mix(outgoingLight*vec3(.8,.95,.9),rf,clamp(fr*.96,0.,.94)); }
#include <opaque_fragment>`)},m.customProgramCacheKey=()=>"river";for(const f of feats)f.k=="water"&&f.p.forEach((p,i)=>i%3||mirror.near.push([p[0],-p[1]]))}const v12=new V,v22=new V,v3=new V,up2=new V,hide=[];function reflect(scene,cam){let want=HD.level()>1&&water;if(want=want&&Mr.shadow.map,want){let d=1e9;for(const p of mirror.near)d=Math.min(d,Math.hypot(p[0]-cam.position.x,p[1]-cam.position.z));want=d<260+Math.max(0,cam.position.y-Mn)*2&&cam.position.y>Mn+.2}if(HD.warm||(HD.warm=1,want=!1),mirror.on.value=want?1:0,!want)return;const R=$r,sz=R.getDrawingBufferSize(new ye),w=Math.min(1024,sz.x>>1),h=Math.max(2,Math.round(w*sz.y/sz.x));mrt||(mrt=new ri(w,h,{type:di}),mcam=new Cr,mirror.tex.value=mrt.texture),(mrt.width!=w||mrt.height!=h)&&mrt.setSize(w,h),cam.updateMatrixWorld(),v12.setFromMatrixPosition(cam.matrixWorld),v22.set(0,0,-1).transformDirection(cam.matrixWorld),up2.set(0,1,0).transformDirection(cam.matrixWorld),mcam.position.set(v12.x,2*Mn-v12.y,v12.z),v3.set(v12.x+v22.x,2*Mn-v12.y-v22.y,v12.z+v22.z),mcam.up.set(-up2.x,up2.y,-up2.z),mcam.lookAt(v3),mcam.near=cam.near,mcam.far=cam.far,mcam.projectionMatrix.copy(cam.projectionMatrix),mcam.projectionMatrixInverse.copy(cam.projectionMatrixInverse),cam.view?.enabled&&(mcam.projectionMatrix.elements[8]*=1),mcam.updateMatrixWorld(),mirror.mat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mcam.projectionMatrix).multiply(mcam.matrixWorldInverse),hide.length=0,scene.traverse(o=>{o.visible&&(o.material===water||o===FL.crops||o.isSprite)&&hide.push(o)});for(const o of hide)o.visible=!1;const sh2=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=!1,R.setRenderTarget(mrt),R.clear(),R.render(scene,mcam),R.setRenderTarget(null),R.shadowMap.autoUpdate=sh2;for(const o of hide)o.visible=!0}let post;const VS="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",MOOD=[[0,[.86,.95,1.22],[.92,.98,1.12],.86,1.08,1.25],[5.5,[.9,.95,1.16],[1.06,.98,.96],.95,1.05,1],[7.6,[.95,1,1.09],[1.06,1.01,.93],1.05,1.06,.8],[11.6,[.97,1,1.05],[1.02,1.01,.98],1.06,1.07,.55],[16.9,[.93,.99,1.09],[1.09,1.01,.88],1.1,1.09,.85],[18,[.9,.93,1.15],[1.13,.98,.86],1.13,1.1,1.1],[19.3,[.86,.94,1.22],[.95,.97,1.1],.9,1.08,1.25],[24,[.86,.95,1.22],[.92,.98,1.12],.86,1.08,1.25]];function mood(h){h=(h%24+24)%24;let i=0;for(;i<MOOD.length-2&&MOOD[i+1][0]<h;)i++;const a=MOOD[i],b=MOOD[i+1],k=(h-a[0])/(b[0]-a[0]),m=(x,y)=>x+(y-x)*k;return[a[1].map((x,j)=>m(x,b[1][j])),a[2].map((x,j)=>m(x,b[2][j])),m(a[3],b[3]),m(a[4],b[4]),m(a[5],b[5])]}function make(){const pass=(fs2,u,o={})=>new li({uniforms:u,vertexShader:VS,fragmentShader:fs2,depthTest:!1,depthWrite:!1,toneMapped:!1,...o}),g=new St;g.setAttribute("position",new He([-1,-1,0,3,-1,0,-1,3,0],3)),g.setAttribute("uv",new He([0,0,2,0,0,2],2));const m=new $e(g,null),s=new q0,c=new Cr;m.frustumCulled=!1,s.add(m),post={m,s,c,w:0,h:0,eye:1,bright:pass("varying vec2 vUv; uniform sampler2D t; uniform float ex; void main(){ vec3 c=min(texture2D(t,vUv).rgb,vec3(24.))*ex; float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.05,2.6,l); gl_FragColor=vec4(c,1.); }",{t:{value:null},ex:{value:1}}),down:pass("varying vec2 vUv; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture2D(t,vUv).rgb*.25; for(int i=0;i<4;i++){ float a=float(i)*1.5708+.785; vec2 d=vec2(cos(a),sin(a)); c+=texture2D(t,vUv+d*px*1.4).rgb*.125; c+=texture2D(t,vUv+d.yx*px*2.8).rgb*.0625; } gl_FragColor=vec4(c,1.); }",{t:{value:null},px:{value:new ye}}),up:pass("varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture2D(t,vUv).rgb*.25; for(int i=0;i<4;i++){ float a=float(i)*1.5708; vec2 d=vec2(cos(a),sin(a)); c+=texture2D(t,vUv+d*px).rgb*.125; c+=texture2D(t,vUv+(d+d.yx*vec2(-1.,1.))*px).rgb*.0625; } gl_FragColor=vec4(c*k,1.); }",{t:{value:null},px:{value:new ye},k:{value:1}},{blending:Ni,transparent:!0}),out:pass(`varying vec2 vUv; uniform sampler2D t,b; uniform float day,bk,sat,con,asp,eye; uniform vec3 lo,hi;
          float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
          void main(){ vec3 c=texture2D(t,vUv).rgb+texture2D(b,vUv).rgb*bk; vec2 q=(vUv-.5)*vec2(asp,1.); c*=eye*(1.-.30*smoothstep(.35,1.15,length(q)));
            c=toneMapping(c); float l=dot(c,vec3(.2126,.7152,.0722)); c*=mix(lo,hi,smoothstep(.0,.62,l)); c=mix(vec3(l),c,sat); c=clamp(c,0.,1.); c=pow(c,vec3(mix(1./2.2,1./2.5,day))); c=clamp((c-.5)*con+.5,0.,1.); c=mix(c,c*c*(3.-2.*c),.14); c+=(hash(gl_FragCoord.xy)-.5)/255.*1.5; gl_FragColor=vec4(c,1.); }`,{t:{value:null},b:{value:null},bk:{value:.1},day:{value:1},sat:{value:1},con:{value:1},asp:{value:1},eye:{value:1},lo:{value:new V(1,1,1)},hi:{value:new V(1,1,1)}},{toneMapped:!0})}}function sizes(w,h,n){if(!(post.w==w&&post.h==h&&post.n==n)){post.w=w,post.h=h,post.n=n,post.main?.depthTexture?.dispose(),post.main?.dispose(),post.mips?.forEach(r=>r.dispose()),post.main=new ri(w,h,{type:di,samples:n}),post.mips=[];for(let i=1;i<7;i++)post.mips.push(new ri(Math.max(2,w>>i),Math.max(2,h>>i),{type:di,depthBuffer:!1}))}}const q22=new ye;let lastT=0;function draw(scene,cam){const R=$r;if(FL.update(cam,window.rec4k?.busy?2:0),!HD.on||HD.plain)return R.render(scene,cam);post||make(),R.getDrawingBufferSize(q22);const lv2=HD.level();sizes(q22.x,q22.y,lv2?4:2);const now=performance.now(),dt=Math.min(.1,(now-lastT)/1e3);lastT=now;const dark=inside(cam.position.x,cam.position.z)?1.9:HD.shrine&&Math.hypot(cam.position.x-HD.shrine.x,cam.position.z-HD.shrine.z)<5.2?1.45:TN.deep(cam.position)?1.25:1;if(post.eye+=(dark-post.eye)*(HD.snap||window.rec4k?.busy?1:1-Math.exp(-dt*2.2)),HD.lamp){let b=null,d=14;for(const p of lamps){const e=p.distanceTo(cam.position);e<d&&(d=e,b=p)}HD.lamp.visible=!0,HD.lamp.intensity=b?9:0,b&&HD.lamp.position.copy(b)}M.H.color.setScalar(.9+Kt.night.value*9),swap(cam),reflect(scene,cam),R.setRenderTarget(post.main),R.clear(),R.render(scene,cam);const go2=(mat,to2)=>{post.m.material=mat,R.setRenderTarget(to2),R.render(post.s,post.c)},P=post,A=R.autoClear;R.autoClear=!1;const sh2=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=!1,P.bright.uniforms.t.value=P.main.texture,P.bright.uniforms.ex.value=R.toneMappingExposure*P.eye,go2(P.bright,P.mips[0]);for(let i=1;i<P.mips.length;i++)P.down.uniforms.t.value=P.mips[i-1].texture,P.down.uniforms.px.value.set(1/P.mips[i-1].width,1/P.mips[i-1].height),go2(P.down,P.mips[i]);for(let i=P.mips.length-1;i>0;i--)P.up.uniforms.t.value=P.mips[i].texture,P.up.uniforms.px.value.set(1.2/P.mips[i].width,1.2/P.mips[i].height),P.up.uniforms.k.value=.85,go2(P.up,P.mips[i-1]);const[lo2,hi2,sat,con,bl2]=mood(Ei),u=P.out.uniforms;u.t.value=P.main.texture,u.b.value=P.mips[0].texture,u.bk.value=.11*bl2/R.toneMappingExposure/P.eye,u.sat.value=sat,u.day.value=1-Kt.night.value,u.con.value=con,u.asp.value=q22.x/q22.y,u.eye.value=P.eye,u.lo.value.set(...lo2),u.hi.value.set(...hi2),go2(P.out,null),R.autoClear=A,R.shadowMap.autoUpdate=sh2}return{on:!1,mirror,wl:()=>Mn,settle:()=>{lastT=0,HD.snap=1},load,geo,lod,loGeo,parts,put,surfaces,road,folk,bike,traffic,home,temple,river,draw,T,G,M,ex:ex2,homes,inside,level:()=>HD.fixed??qi,light(e){HD.lamp=new Xu("#ffcf94",0,8,1.7),e.add(HD.lamp)}}})(),FL=(()=>{let seed=1;const R=()=>{seed=seed+1831565813|0;let t=Math.imul(seed^seed>>>15,1|seed);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},rz=(a,b)=>a+(b-a)*R(),col={},C=h=>col[h]||=new et(h),mixc=(a,b,k)=>{const x=C(a),y=C(b);return[x.r+(y.r-x.r)*k,x.g+(y.g-x.g)*k,x.b+(y.b-x.b)*k]},norm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],lean=(d,az,an2)=>{const u=norm(Math.abs(d[1])>.95?cross(d,[1,0,0]):cross(d,[0,1,0])),v=cross(d,u),c=Math.cos(an2),s=Math.sin(an2),x=Math.cos(az)*s,y=Math.sin(az)*s;return norm([d[0]*c+u[0]*x+v[0]*y,d[1]*c+u[1]*x+v[1]*y,d[2]*c+u[2]*x+v[2]*y])};class B{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.i=[]}v(p,n,c,u=0,w=0){return this.p.push(p[0],p[1],p[2]),this.n.push(n[0],n[1],n[2]),this.c.push(c[0],c[1],c[2]),this.u.push(u,w),this.p.length/3-1}tube(P,r,k,c,us2=1,vs2=.5){const base=[];let len=0,U3=null;for(let a=0;a<P.length;a++){const d=norm(add(P[Math.min(a+1,P.length-1)],P[Math.max(a-1,0)],-1));U3=norm(U3?add(U3,d,-(U3[0]*d[0]+U3[1]*d[1]+U3[2]*d[2])):Math.abs(d[1])>.9?cross(d,[0,0,1]):cross(d,[0,1,0]));const W3=cross(d,U3);a&&(len+=Math.hypot(...add(P[a],P[a-1],-1))),base.push(this.p.length/3);const cc2=c(a/(P.length-1));for(let j=0;j<=k;j++){const q=j/k*6.28319,n=add([U3[0]*Math.cos(q),U3[1]*Math.cos(q),U3[2]*Math.cos(q)],W3,Math.sin(q));this.v(add(P[a],n,r[a]),n,cc2,j/k*us2,len*vs2)}}for(let a=0;a<P.length-1;a++)for(let j=0;j<k;j++){const x=base[a]+j,y=base[a+1]+j;this.i.push(x,x+1,y,y,x+1,y+1)}}blade(o,d,L,W3,droop,seg,ca2,cb,up2=.55,tipw=.02){let p=o,e=d;const side=norm(cross(d,[0,1,.001]));let last=null;for(let a=0;a<=seg;a++){const t=a/seg,w=(a==seg?tipw:W3*Math.sin(Math.min(1,.3+t*.95)*2.75))*.5,nn2=norm(add(cross(side,e),[0,1,0],up2)),n=nn2[1]<0?nn2.map(x=>-x):nn2,c=[0,1,2].map(q=>ca2[q]+(cb[q]-ca2[q])*t),now=a==seg?[this.v(p,n,c)]:[this.v(add(p,side,-w),n,c),this.v(add(p,side,w),n,c)];last&&(now.length==1?this.i.push(last[0],last[1],now[0]):this.i.push(last[0],last[1],now[0],now[0],last[1],now[1])),last=now,p=add(p,e,L/seg),e=norm(add(e,[0,-1,0],droop/seg))}}card(o,d,S,nn2,c,cs2=1){const s=norm(cross(d,[R()-.5,R()-.5,R()-.5])),a=[add(add(o,s,-S),d,-S*.35),add(add(o,s,S),d,-S*.35),add(add(o,s,S),d,S*1.65),add(add(o,s,-S),d,S*1.65)],b=this.p.length/3;a.forEach((p,j)=>this.v(p,nn2,c,j==1||j==2?1:0,j>1?1:0)),this.i.push(b,b+1,b+2,b,b+2,b+3)}blob(o,r,ry2,k,h,c02,c12){const b=this.p.length/3;for(let a=0;a<=h;a++)for(let j=0;j<k;j++){const f=a/h*3.1416,q=j/k*6.2832,n=[Math.sin(f)*Math.cos(q),Math.cos(f),Math.sin(f)*Math.sin(q)];this.v([o[0]+n[0]*r,o[1]+n[1]*ry2,o[2]+n[2]*r],n,a<h/2?c02:c12)}for(let a=0;a<h;a++)for(let j=0;j<k;j++){const x=b+a*k+j,y=b+a*k+(j+1)%k;a&&this.i.push(x,y,x+k),a<h-1&&this.i.push(y,y+k,x+k)}}geo(){const g=new St;return g.setAttribute("position",new He(this.p,3)),g.setAttribute("normal",new He(this.n,3)),g.setAttribute("color",new He(this.c,3)),g.setAttribute("uv",new He(this.u,2)),g.setIndex(this.i),g}}const dirOf=(az,el2)=>[Math.cos(az)*Math.cos(el2),Math.sin(el2),Math.sin(az)*Math.cos(el2)],dk=(c,k)=>c.map(x=>x*k),GA=2.39996,CROPS={cane(t,plume){const b=new B,N=[5,3,2][t],lf2=[6,4,3][t],W3=[.055,.1,.2][t];for(let s=0;s<N;s++){const a=s*GA,r=s?rz(.12,.3):.03,o=[Math.cos(a)*r,-.05,Math.sin(a)*r],tl2=dirOf(a+rz(-.4,.4),1.571-rz(.03,.16)),H3=rz(1.45,1.8),seg=[5,2,1][t],P=[],cane=["#7d8a3c","#8b6b45","#94924a"][s%3];for(let k=0;k<=seg;k++)P.push(add(add(o,tl2,H3*k/seg),[0,0,0]));b.tube(P,P.map((_,k)=>[.021,.026,.045][t]*(1-.25*k/seg)),t?3:5,k=>dk(mixc("#6b4a34",cane,Math.min(1,k*2)),t==2?.5:.35+.6*k));for(let k=0;k<lf2;k++){const q=k/(lf2-1),az=k%2*3.14+a*1.7+rz(-.5,.5),y=add(o,tl2,H3*(.5+.5*q));b.blade(y,dirOf(az,rz(.95,1.2)+q*.18),rz(.95,1.25),W3,rz(1.5,2.3)-q*.6,[5,3,2][t],dk(mixc("#4d7a2a","#5f8f34",R()),.55+.4*q),mixc("#7fae48","#b3bf62",R()*.8))}if(t<2)for(let k=0;k<(t?1:3);k++)b.blade(add(o,tl2,rz(.25,.8)),dirOf(rz(0,6.3),rz(.1,.7)),rz(.5,.85),W3*.8,2.2,[3,2][t],dk(mixc("#8a6f42","#b99e63",R()),.6),mixc("#a98d55","#c9b27a",R()));if(plume){const top=add(o,tl2,H3);b.tube([top,add(top,tl2,.75)],[.01,.007],3,()=>mixc("#a3a55d","#b9b070",.5));for(let k=0;k<[26,9,4][t];k++)b.blade(add(top,tl2,.55+k*[.025,.07,.16][t]),dirOf(k*GA,rz(.6,1.1)),rz(.24,.36),[.016,.055,.13][t],1.5,2,mixc("#a5958c","#bfaea4",R()),mixc("#d8cabf","#e6dcd2",R()))}}return b},jowar(t){const b=new B,N=[2,2,1][t];for(let s=0;s<N;s++){const o=[(s-(N-1)/2)*.16+rz(-.03,.03),-.04,rz(-.08,.08)],tl2=dirOf(rz(0,6),1.571-rz(.02,.09)),H3=rz(1.25,1.5),top=add(o,tl2,H3);b.tube([o,add(o,tl2,H3*.5),top],[.014,.012,.007].map(x=>x*[1,1.5,2.6][t]),t?3:4,k=>dk(mixc("#6f8a3a","#93a24e",k),.4+.6*k));const lf2=[7,5,4][t];for(let k=0;k<lf2;k++){const q=k/lf2;b.blade(add(o,tl2,H3*(.16+.68*q)),dirOf(k%2*3.14+s+rz(-.35,.35),rz(.75,1.05)),rz(.5,.68)*(1-.25*q),[.06,.09,.17][t],rz(1.7,2.4),[4,2,2][t],dk(mixc("#4f7f2e","#5c8a34",R()),.5+.5*q),mixc("#86ab4c","#a9b45c",R()))}{const h02=mixc("#e6d6a0","#cfae70",R()),hc2=add(top,tl2,.08);if(t)b.blob(hc2,[0,.036,.055][t],.095,4,3,h02,dk(h02,.6));else{b.blob(hc2,.021,.085,5,4,dk(h02,.6),dk(h02,.42));for(let k=0;k<30;k++){const q=(k+.5)/30,a=k*GA,rr2=.024*Math.sin(.35+q*2.5),n=dirOf(a,.75);b.blade(add(add(hc2,tl2,-.075+q*.15),[Math.cos(a),0,Math.sin(a)],rr2*.6),n,.034,.02,0,1,dk(h02,.62),dk(h02,.85+.35*R()),.2,.012)}}}}return b},wheat(t){const b=new B,N=[11,6,5][t],w=[.012,.026,.06][t];for(let s=0;s<N;s++){const a=s*GA,r=Math.sqrt(s/N)*[.17,.2,.3][t],o=[Math.cos(a)*r,-.03,Math.sin(a)*r],H3=rz(.6,.74),d=dirOf(a,1.571-rz(.03,.2)),g=mixc("#7f9a3e","#b9a650",R());b.blade(o,d,H3,w,.1,t?1:2,dk(g,.45),g,.8,w*.7);const e=add(o,d,H3*.94),ed2=norm(add(d,dirOf(a,0),.35));if(b.blade(e,ed2,.13,[.03,.05,.1][t],.5,t?1:2,mixc("#c9b45c","#d8c06c",R()),mixc("#ead89a","#dfc77c",R())),!t)for(const k of[-.25,.25])b.blade(add(e,ed2,.09),norm(add(ed2,dirOf(a+1.57,0),k)),.09,.006,0,1,mixc("#ead89a","#dfc77c",.5),mixc("#f0e4b4","#dfc77c",.2));(t<2||s%2)&&b.blade(add(o,d,H3*rz(.2,.5)),dirOf(a+rz(-1,1),rz(.5,1)),rz(.2,.3),[.016,.03,.07][t],1.8,[3,1,1][t],dk(mixc("#6e9136","#8da046",R()),.7),mixc("#a8ac54","#c4b365",R()))}return b},bean(t){const b=new B,N=[46,18,9][t],S=[.046,.075,.125][t];for(let k=0;k<N;k++){const q=(k+.5)/N,f=Math.acos(1-q*1.05),a=k*GA,n=[Math.sin(f)*Math.cos(a),Math.cos(f),Math.sin(f)*Math.sin(a)],o=[n[0]*.21,.14+n[1]*.2,n[2]*.21];b.blade(o,norm(add(n,[0,.05,0])),S*1.8,S*1.5,.9,t?1:2,dk(mixc("#3f7230","#4c8238",R()),.5+.5*n[1]),mixc("#6d9c46","#84ad52",R()),.9),!t&&k<8&&b.tube([[0,0,0],[o[0]*.9,o[1]*.9,o[2]*.9]],[.006,.003],3,()=>mixc("#5c7a3a","#4c6a30",.5))}return b},zendu(t){const b=CROPS.bean(t);for(let i=1;i<b.p.length;i+=3)b.p[i]*=1.35;const N=[13,9,6][t];for(let k=0;k<N;k++){const a=k*GA,r=.05+.17*Math.sqrt(k/N),o=[Math.cos(a)*r,.57-r*.42+rz(0,.05),Math.sin(a)*r],h=["#f28a12","#f6b51c","#ee6d10"][k%3],n=norm([o[0],.35,o[2]]);if(t)b.blob(o,[0,.056,.085][t],.038,4,2,mixc(h,"#ffd64a",.3),dk(mixc(h,h,0),.6));else{b.tube([add(o,n,-.12),o],[.004,.009],3,()=>mixc("#5c8a3a","#6d9c46",.4));for(let ring=0;ring<3;ring++)for(let j=0;j<10-ring*2;j++){const z=j/(10-ring*2)*6.283+ring*.4;b.blade(add(o,n,ring*.006),norm(add(lean(n,z,1.25-ring*.42),n,.1)),.054,.036,.2,1,dk(mixc(h,h,0),.7),mixc(h,"#ffe27a",.25+ring*.12),.6,.026)}}}return b},grass(t){const b=new B,N=[9,5,4][t];for(let k=0;k<N;k++){const a=k*GA,r=.09*Math.sqrt(k/N)*[1,1.5,3][t];b.blade([Math.cos(a)*r,-.02,Math.sin(a)*r],dirOf(a+rz(-.6,.6),rz(.9,1.4)),rz(.75,1.15),[.045,.09,.22][t],rz(.5,1.6),[3,2,1][t],[.34,.34,.34],[1,1,1],1.1)}return b},weed(t){const b=new B,N=[5,3,2][t];for(let k=0;k<N;k++){const a=k*GA,d=dirOf(a,rz(1.1,1.45)),H3=rz(.22,.38),o=[Math.cos(a)*.05,-.02,Math.sin(a)*.05],p=add(o,d,H3);if(b.blade(o,d,H3,[.008,.016,.03][t],0,1,mixc("#4c7030","#5c8a3a",R()),mixc("#6d9c46","#7aa84e",R()),.8,.006),t<2)for(let j=0;j<(t?1:3);j++)b.blade(add(o,d,H3*(.2+.2*j)),dirOf(a+j*GA,.5),.09,.03,1,1,dk(mixc("#4c7a30","#5c8a3a",R()),.7),mixc("#7aa84e","#5c8a3a",R()));for(let j=0;j<[5,4,3][t];j++)b.blade(p,norm(add(dirOf(j/[5,4,3][t]*6.283,.35),d,.2)),[.035,.045,.06][t],[.028,.045,.07][t],.3,1,mixc("#d9c24a","#e8d58a",.3),[.95,.95,.95],.8,.018)}return b}},KIND={mango:{len:[2.1,2.7,1.55,.8],r:.23,n:[6,5,4],start:[.72,.35,.3],ang:[.95,.75,.7],sec:[4,5,3,2],gn:[.05,.13,.16,.2],trop:[0,.1,.05,.03],sides:[10,6,4,3],S:.6,cards:2,dome:1,tint:["#a9bd86","#d9e3b4"],top:.72},neem:{len:[2.5,2.9,1.7,.95],r:.2,n:[5,5,4],start:[.66,.3,.25],ang:[.7,.72,.8],sec:[4,5,3,2],gn:[.06,.15,.2,.22],trop:[0,.13,.06,-.05],sides:[9,6,4,3],S:.52,cards:2,tint:["#c2cf8e","#ecefb6"],top:.8},oak:{len:[9.2,1.75,.75],r:.17,n:[38,4],start:[.2,.25],ang:[1,.7],sec:[8,3,2],gn:[.018,.12,.2],trop:[.03,.09,.02],sides:[8,4,3],S:.46,cards:1,cone:1,tint:["#a8b48c","#dbe2bc"],top:.96},shrub:{stems:7,len:[1.15,.55,.3],r:.032,n:[4,3],start:[.25,.3],ang:[.65,.8],sec:[4,2,1],gn:[.12,.2,.2],trop:[.05,.05,0],sides:[4,3,3],S:.27,cards:1,tint:["#a9bd86","#dfe6b4"],top:1},pipal:{len:[4.6,4.6,2.6,1.15],r:.72,n:[9,6,5],start:[.62,.3,.25],ang:[.95,.75,.75],sec:[6,6,4,2],gn:[.04,.12,.17,.2],trop:[0,.09,.04,-.02],sides:[18,9,5,3],S:.8,cards:2,tint:["#b2c884","#e4ecb2"],top:.7,roots:9}},TIER=[{keep:1,rs:1,ps:1,minR:0},{keep:.38,rs:.62,ps:2,minR:.022},{keep:.15,rs:.4,ps:9,minR:.075}];function grow(name,sd2,tier){const K=KIND[name],Q=TIER[tier],wood=new B,leaf=new B,tw=[],N=K.len.length-1;seed=sd2;const go2=(lv2,p,d,L,r)=>{const n=K.sec[lv2],P=[p],D=[d],rr2=[r];for(let k=0;k<n;k++)d=norm([d[0]+rz(-1,1)*K.gn[lv2],d[1]+rz(-1,1)*K.gn[lv2]*.6+K.trop[lv2],d[2]+rz(-1,1)*K.gn[lv2]]),p=add(p,d,L/n),P.push(p),D.push(d),rr2.push(r*(1-(k+1)/n*(lv2==0&&!K.cone?.35:.72)));if(lv2==0&&!K.stems&&(P[0]=add(P[0],[0,1,0],-.35),rr2[0]=r*1.55,P.splice(1,0,add(P[0],norm(add(P[1],P[0],-1)),.7)),rr2.splice(1,0,r*1.08),D.unshift(D[0])),r>=Q.minR||lv2==0){const id2=P.map((_,k)=>k).filter(k=>k%Q.ps==0||k==P.length-1);wood.tube(id2.map(k=>P[k]),id2.map(k=>rr2[k]),Math.max(3,Math.round(K.sides[lv2]*Q.rs)),t=>dk([1,1,1],lv2?.72:.9),Math.max(1,Math.round(r*9)),.6)}if(lv2==N){for(let k=0;k<K.cards;k++)tw.push([add(P[P.length-1],D[D.length-1],-L*.5*k),D[D.length-1],R(),R()]);return}const m=K.n[lv2];for(let c=0;c<m;c++){const t=K.start[lv2]+(1-K.start[lv2])*((c+rz(.15,.85))/m),f=t*(P.length-1),k=Math.min(P.length-2,Math.floor(f)),q=add(P[k],add(P[k+1],P[k],-1),f-k),az=c*GA+rz(-.35,.35)+lv2*1.3,sh2=K.cone&&!lv2?1.12-.72*t:1;go2(lv2+1,q,lean(D[k],az,K.ang[lv2]*rz(.8,1.2)*(K.dome&&!lv2?1.18-.5*t:1)),K.len[lv2+1]*rz(.78,1.18)*sh2,Math.max(.006,rr2[k]*Math.sqrt(1/Math.min(m,6))*1.12))}!K.stems&&lv2<N&&go2(N,P[P.length-1],D[D.length-1],K.len[N],.012)};if(K.stems)for(let s=0;s<K.stems;s++)go2(0,[Math.cos(s*GA)*.07,-.05,Math.sin(s*GA)*.07],dirOf(s*GA,rz(.95,1.45)),K.len[0]*rz(.75,1.15),K.r);else go2(0,[0,0,0],[rz(-.05,.05),1,rz(-.05,.05)],K.len[0],K.r);if(K.roots&&tier<2)for(let s=0;s<K.roots;s++){const a=s*GA,o=[Math.cos(a),0,Math.sin(a)],w=rz(.8,1.25),sd22=[-o[2],0,o[0]],bend=rz(-.35,.35);wood.tube([[.35,1.5],[.72,.62],[1.2,.2],[1.95*w,-.12]].map(([q,y],k)=>add([o[0]*q,y,o[2]*q],sd22,bend*k*k*.12)),[.13,.2,.14,.05],tier?5:8,()=>[.86,.86,.86],2,.6)}const need=Math.max(8,Math.round(tw.length*Q.keep)),sz=K.S*Math.pow(tw.length/need,.47),cc2=[0,0,0];let lo2=1e9,hi2=-1e9;for(const t of tw)cc2[0]+=t[0][0]/tw.length,cc2[2]+=t[0][2]/tw.length,lo2=Math.min(lo2,t[0][1]),hi2=Math.max(hi2,t[0][1]);cc2[1]=lo2+(hi2-lo2)*.4;let far=.1;for(const t of tw)far=Math.max(far,Math.hypot(...add(t[0],cc2,-1)));return tw.sort((a,b)=>a[2]-b[2]).slice(0,need).forEach(t=>{const o=add(t[0],cc2,-1),q=Math.hypot(...o)/far,n=norm(add(norm(o),[0,1,0],.45)),k=(.42+.58*q)*(.78+.22*(t[0][1]-lo2)/(hi2-lo2+.01));leaf.card(t[0],norm(add(t[1],n,.5)),sz*(.85+.3*t[3]),n,dk(mixc(K.tint[0],K.tint[1],t[3]),k))}),[wood.geo(),leaf.geo()]}function palm(tier){seed=77;const b=new B,P=[],r=[],n=[16,6,2][tier],F=[20,15,10][tier],K=[17,8,4][tier];for(let k=0;k<=n;k++){const t=k/n;P.push([.75*t*t,9.4*t-.2,.12*Math.sin(t*3)]),r.push((.21-.1*Math.pow(t,.6))*(tier?1:1+k%2*.07)+(k?0:.1))}b.tube(P,r,[9,6,3][tier],t=>dk(mixc("#8a7a66","#a5967e",Math.floor(t*16)%2),.85));const top=P[n];for(let f=0;f<F;f++){const az=f*GA,old=f/F,el2=1.25-old*1.75,L=rz(2.9,3.6),sg2=[7,5,3][tier];let p=add(top,[0,.05,0]),d=dirOf(az,el2);const path=[p],dirs=[d];for(let k=0;k<sg2;k++)p=add(p,d,L/sg2),d=norm(add(d,[0,-1,0],(.55+old*.5)/sg2*1.6)),path.push(p),dirs.push(d);const g02=old>.9?mixc("#8a7440","#a88d52",R()):mixc("#3d6a2a","#5a8a36",R()),g12=old>.9?mixc("#b99b60","#a88d52",R()):mixc("#7ba345","#93b554",R());tier<2&&b.tube(path,path.map((_,k)=>.032*(1-k/(sg2+.6))*(tier?1.4:1)),3,()=>mixc("#8a9a4c","#a3a55d",.4));for(let k=0;k<K;k++){const t=(k+.7)/K,h=Math.min(sg2-.001,t*sg2),a=Math.floor(h),o=add(path[a],add(path[a+1],path[a],-1),h-a),e=dirs[a],s=norm(cross(e,[0,1,0])),l=.78*Math.sin(.35+t*2.45)+.1;for(const q of[-1,1])b.blade(o,norm(add(add(dk(s,q),e,.75),[0,1,0],.1-old*.5)),l,[.085,.17,.42][tier],tier?.7:1.1,[3,2,1][tier],dk(g02,.75),g12,.7)}}if(tier<2)for(let k=0;k<(tier?4:8);k++){const a=k*GA;b.blob(add(top,[Math.cos(a)*.24,-.28-k%3*.12,Math.sin(a)*.24]),.125,.155,tier?5:9,tier?3:6,mixc("#7d9a3c","#a88a3c",R()),dk(mixc("#6a7a34","#8a7040",R()),.6))}return b.geo()}const POT={banana(){seed=5;const b=new B;for(const[x,z,H3]of[[0,0,1.9],[.34,.22,1.15],[-.3,.26,.75]]){b.tube([[x,-.1,z],[x,H3*.5,z],[x+.03,H3,z]],[.115,.095,.06].map(r=>r*(.45+H3*.29)),9,t=>mixc(t<.3?"#7a6a3c":"#8f9a56","#a9b566",t));const N=H3>1.5?10:5;for(let k=0;k<N;k++){const az=k*GA,old=k/N,L=rz(1.35,1.8)*(.2+H3*.42),dry=H3>1.5&&k>7;let p=[x+.03,H3-.05,z],d=dirOf(az,dry?-.9:1.2-old*.85),prev=null;const sg2=9,s=[-Math.sin(az),0,Math.cos(az)],g=dry?"#8a6a3a":k%3?"#3f7426":"#528a2e";for(let a=0;a<=sg2;a++){const t=a/sg2,w=(t<.14?.018:.2*Math.pow(Math.sin(Math.min(1,(t-.1)*1.13)*3.02),.6))*(.15+H3*.45)*(dry?.4:1),n=norm(add(cross(s,d),[0,1,0],.5)),up2=n[1]<0?dk(n,-1):n,fold=w*.35,tear=a%3==2?.8:1,mr2=Math.min(.014,w*.4),q=[add(add(p,s,-w*tear),up2,fold),add(p,s,-mr2),add(p,s,mr2),add(add(p,s,w*(a%4==1?.78:1)),up2,fold)],e=mixc(g,dry?"#b8965a":"#6f9f3e",t),i=q.map((v,j)=>b.v(v,up2,j==1||j==2?mixc(g,"#c3cf7c",.45):e));if(prev)for(const j of[0,1,2])b.i.push(prev[j],prev[j+1],i[j],i[j],prev[j+1],i[j+1]);prev=i,p=add(p,d,L/sg2),d=norm(add(d,[0,-1,0],(.75+old*.5)/sg2*1.5))}}}b.tube([[.03,1.85,0],[.3,1.95,.05],[.5,1.6,.08],[.52,1.2,.08]],[.03,.028,.024,.016],6,()=>mixc("#7f9a4a","#93a854",.5));for(let k=0;k<26;k++){const a=k*.95,y=1.72-Math.floor(k/6.6)*.1;b.blade([.5+Math.cos(a)*.04,y,.08+Math.sin(a)*.04],dirOf(a,.5),.15,.042,-.9,3,mixc("#7fa03a","#a8b848",R()),mixc("#93ac44","#c4c250",R()),.4)}return b.blob([.52,1.1,.08],.05,.11,7,5,mixc("#7a2f4a","#8f3a52",.5),mixc("#5a2038","#7a2f4a",.5)),b},hibis(){return bush(9,1.25,.075,["#2f6a2a","#3f7d33"],["#5c9a42","#74ad4e"],210,(b,o,n)=>{for(let j=0;j<5;j++)b.blade(add(o,n,.01),norm(add(lean(n,j*1.2566,1),n,.15)),.085,.075,.55,2,mixc("#8f0f28","#b3142f",.4),mixc("#ea2a48","#f2586a",R()*.7),.5,.045);b.tube([o,add(o,n,.095)],[.005,.004],4,t=>mixc("#e8506a","#f6d04a",t))},15)},shrub(){return bush(3,.72,.045,["#3a6b2c","#4a7d34"],["#6a9c42","#80b04e"],230,(b,o,n)=>{const h=["#f28a12","#f6b51c","#ee6d10"][Math.floor(R()*3)];for(let r=0;r<3;r++)for(let j=0;j<9-r*2;j++)b.blade(add(o,n,r*.008),norm(add(lean(n,j/(9-r*2)*6.283+r*.4,1.3-r*.42),n,.1)),.047,.03,.2,1,dk(mixc(h,h,0),.62),mixc(h,"#ffe27a",.2+r*.14),.6,.018)},24)}};function bush(sd2,H3,S,dark,light,N,flower,F){seed=sd2;const b=new B,tips=[],St2=9,per=Math.round(N/St2/3);for(let s=0;s<St2;s++){let p=[Math.cos(s*GA)*.05,-.05,Math.sin(s*GA)*.05],d=dirOf(s*GA,s?rz(.85,1.35):1.5),L=H3*rz(.7,1);const P=[p];for(let k=0;k<4;k++)p=add(p,d,L/4),d=norm(add(d,[rz(-1,1),.4,rz(-1,1)],.16)),P.push(p);b.tube(P,[.016,.013,.01,.007,.004].map(r=>r*(.5+H3*.5)),5,()=>mixc("#5d452c","#6b7a40",.35));for(let c=0;c<3;c++){let q=P[1+c],e=lean(d,c*GA+s,.75),l=H3*rz(.26,.4);const T=[q,add(q,e,l*.5),add(add(q,e,l),[0,.03,0])];b.tube(T,[.007,.005,.003],3,()=>mixc("#5d6a34","#6b7a40",.35));for(let k=0;k<per;k++){const t=(k+.6)/per,o=add(q,e,l*t),a=k*GA,n=norm(add(lean(e,a,1),[0,.25,0])),h=Math.min(1,o[1]/H3);b.blade(o,n,S*rz(1.5,2.1),S*1.25,.8,2,dk(mixc(dark[0],dark[1],R()),.45+.5*h),mixc(light[0],light[1],R()),.8)}tips.push([T[2],norm(add(e,[0,.6,0]))])}tips.push([P[4],d])}for(let k=0;k<F;k++){const t=tips[k*7%tips.length];flower(b,add(t[0],[rz(-.05,.05),rz(0,.05),rz(-.05,.05)]),t[1])}return b}const U={sun:{value:new V(0,1,0)},sunC:{value:new et(0,0,0)},sunW:{value:new V(0,1,0)}},HEAD=`#include <common>
attribute vec4 aA,aB; uniform float uT; uniform vec3 uC; uniform vec4 uBand; uniform vec4 uW;
float fnShow(){ float d=distance(aA.xyz,uC), h=fract(aB.w); float a=uBand.x<0.?1.:smoothstep(uBand.x,uBand.y,d), c=smoothstep(uBand.z,uBand.w,d); return (h<a||a>=1.)&&h>=c&&c<1.?1.:0.; }`,MOVE=`#include <begin_vertex>
 float cs=cos(aA.w), sn=sin(aA.w); transformed*=vec3(aB.x,aB.y,aB.x)*fnShow(); transformed.xz=vec2(cs*transformed.x+sn*transformed.z,-sn*transformed.x+cs*transformed.z);
 { float gu=.5+.5*sin(dot(aA.xz,vec2(.071,.047))-uT*1.05+1.7*sin(dot(aA.xz,vec2(-.019,.031))+uT*.21)); float k=clamp(position.y/uW.x,0.,1.); float am=uW.y*(.3+.7*gu*gu)*k*k; transformed.xz+=vec2(.82,.57)*am*(1.+.28*sin(uT*2.3+aB.w*40.)); transformed.y-=am*am*.35/max(uW.x,.1); vec3 fp=position*uW.w; transformed+=vec3(sin(uT*4.1+fp.x+aB.w*9.),sin(uT*3.3+fp.z),cos(uT*3.7+fp.y+aB.w*5.))*uW.z*k*(.35+.65*gu); }
 transformed+=aA.xyz;`;function dress(m,band,w,key,light=1){const un2={uBand:{value:band},uW:{value:new ro4(...w)}};return m.onBeforeCompile=s=>{Object.assign(s.uniforms,un2,{uT:Kt.time,uC:Kt.cam,uSun:U.sun,uSunC:U.sunC}),s.vertexShader=s.vertexShader.replace("#include <common>",HEAD).replace("#include <begin_vertex>",MOVE).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 { float c0=cos(aA.w), s0=sin(aA.w); objectNormal.xz=vec2(c0*objectNormal.x+s0*objectNormal.z,-s0*objectNormal.x+c0*objectNormal.z); }`).replace("#include <color_vertex>",`#include <color_vertex>
 vColor.rgb*=`+(key=="grass"?"mix(vec3(.60,.45,.20),vec3(.25,.37,.10),smoothstep(.25,.8,aB.z))":key.endsWith("leaf")?"mix(vec3(2.25,2.05,1.1),vec3(1.6,1.95,1.35),aB.z)":"mix(vec3(1.),mix(vec3(1.16,1.,.72),vec3(.8,.95,.86),aB.z),.8)")+"*(.84+.32*fract(aB.w*7.31));"),key.startsWith("depth")&&(s.uniforms.uL=U.sunW,s.vertexShader=s.vertexShader.replace("uniform float uT;","uniform float uT; uniform vec3 uL;").replace("transformed+=aA.xyz;","transformed+=aA.xyz-uL*.09;")),light&&(s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSun,uSunC;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`).replace("#include <opaque_fragment>","{ float th=pow(max(dot(-normalize(vViewPosition),uSun),0.),3.); outgoingLight+=diffuseColor.rgb*diffuseColor.rgb*vec3(1.1,1.25,.5)*uSunC*th*"+light.toFixed(2)+`; }
#include <opaque_fragment>`))},m.customProgramCacheKey=()=>"plant"+key+light,m}const ro4=Jt,sets={},crops=new At,woods=new At;let scale=1;function set(name,geos,tiers,wind,o={}){sets[name]={name,tiers:tiers.map((T,t)=>{const S={t:T,n:0,cap:256,a:null,m:[],band:new ro4};S.band0=[t?tiers[t-1].r*.8:-1,t?tiers[t-1].r:0,T.r*.8,T.r],S.keep=T.k;for(const[g,mk]of geos[t]){const G=new Eg;for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);G.setIndex(g.index),G.instanceCount=0;const mat=dress(mk(),S.band,wind,name.replace(/\d/,"")+(mk.key||""),mk.light??1),M=new $e(G,mat);if(M.frustumCulled=!1,M.receiveShadow=!!T.rec,M.castShadow=!!T.cast,T.cast){const d=new ng;mat.map&&mat.alphaTest&&(d.map=mat.map,d.alphaTest=mat.alphaTest),d.side=pt,M.customDepthMaterial=dress(d,S.band,wind,"depth"+(d.map?"m":""),0)}(o.tree?woods:crops).add(M),S.m.push(M)}return room(S,256),S}),far:tiers[tiers.length-1].r,tree:o.tree}}function room(S,n){S.cap=n;const old=S.a;S.a=new Float32Array(n*8),old&&S.a.set(old.subarray(0,Math.min(old.length,n*8)));const I=new lm(S.a,8);I.isInstancedInterleavedBuffer=!0,I.meshPerAttribute=1,I.setUsage(35048),S.I=I;for(const M of S.m){const G=M.geometry;G.dispose(),G.setAttribute("aA",new $0(I,4,0)),G.setAttribute("aB",new $0(I,4,4))}}const TS=16,tiles=new Map;let px2=null,trees=[],ttiles=new Map,ready=!1;const h22=(x,y,s)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s,1274126177)|0;return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)/4294967296},at2=(x,z)=>{const a=Math.floor((x+2e3)/4),b=Math.floor((z+2e3)/4);return a<0||b<0||a>999||b>999?-1:(b*1e3+a)*4},ROW={cane:[1.15,.85],jowar:[.8,.62],wheat:[.42,.42],bean:[.52,.42],zendu:[.66,.52]},crop=(c,v)=>c>=153?v<5?"plume":"cane":v<5?"jowar":v<9?"wheat":v<13?"bean":"zendu";function fill(T,lim){const L={},put=(k,r,...a)=>(L[k]||=[]).push([r,a]),codes=new Set,x02=T.x,z02=T.z;let gr2=0;for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){const o=at2(x02+i*4,z02+j*4);o<0||(px2[o]>38&&codes.add(px2[o+2]|(px2[o]>=153?1:0)<<8),gr2=Math.max(gr2,px2[o+1]))}for(const cd2 of codes){const v=(cd2&255)>>4,th2=(cd2&15)*Math.PI/16,tall=cd2>>8,sp2=tall?v<5?"plume":"cane":crop(50,v),[rw,st2]=ROW[sp2=="plume"?"cane":sp2],c=Math.cos(th2),s=Math.sin(th2),cx2=x02+8,cz=z02+8,u02=cx2*c+cz*s,v02=-cx2*s+cz*c;for(let iv2=Math.floor((v02-11.4)/rw);iv2*rw<v02+11.4;iv2++)for(let iu2=Math.floor((u02-11.4)/st2);iu2*st2<u02+11.4;iu2++){const r=h22(iu2,iv2,1+cd2);if(r>lim)continue;const a=(iu2+.5+(h22(iu2,iv2,2)-.5)*.5)*st2,b=(iv2+.5+(h22(iu2,iv2,3)-.5)*.16)*rw,x=a*c-b*s,z=a*s+b*c;if(x<x02||z<z02||x>=x02+TS||z>=z02+TS||TN.cut(x,z))continue;const o=at2(x,z);if(o<0||px2[o]<=38||(px2[o+2]|(px2[o]>=153?1:0)<<8)!=cd2)continue;const q=h22(iu2,iv2,4),hgt=tall?.72+.32*(px2[o]/255):.72+.5*Math.min(1,px2[o]/100),y=(hgt+(q-.5)*.26)*(.9+.2*h22(v,cd2,9));put(sp2,r,x,TN.raw(x,z)-.02,z,h22(iu2,iv2,5)*6.283,.9+.3*h22(iu2,iv2,6),y,.25+.5*h22(v,cd2,8)+.25*q,h22(iu2,iv2,7))}}if(gr2>12)for(let a=Math.floor(x02/.4);a*.4<x02+TS;a++)for(let b=Math.floor(z02/.4);b*.4<z02+TS;b++){const r=h22(a,b,21);if(r>lim)continue;const x=(a+h22(a,b,22))*.4,z=(b+h22(a,b,23))*.4,o=at2(x,z);if(o<0||px2[o]>38||TN.cut(x,z))continue;const n=.5+.5*Math.sin(x*.11+2*Math.sin(z*.07))*Math.cos(z*.13),k=h22(a,b,24);if(k>px2[o+1]/255*(.35+.95*n))continue;const y=TN.raw(x,z);h22(a,b,25)<.02+.03*n?put("weed",r,x,y,z,k*40,.9+.5*n,.8+.5*k,.6,h22(a,b,26)):put("grass",r,x,y,z,k*40,.42+.3*n,.14+.3*h22(a,b,27)*(.5+n),.15+.75*n*(px2[o+1]>150?.45:1),h22(a,b,26))}T.lim=lim,T.L=null;for(const k in L){const l=L[k].sort((p,q)=>p[0]-q[0]),f=new Float32Array(l.length*8),rk=new Float32Array(l.length);l.forEach((e,i)=>{f.set(e[1],i*8),rk[i]=e[0]}),(T.L||={})[k]=[f,rk]}}const count=(rk,k)=>{let a=0,b=rk.length;for(;a<b;){const m=a+b>>1;rk[m]<k?a=m+1:b=m}return a};let lx2=1e9,ly2=0,lz=0,fx2=0,fy2=0,fz=0,wait=[],lastLv=-1;const dir=new V,pos=new V;function push(S,f,n){if(n){if(S.n+n>S.cap){if(S.n+n>6e4)return;room(S,Math.max(S.cap*2,S.n+n))}S.a.set(n*8==f.length?f:f.subarray(0,n*8),S.n*8),S.n+=n}}function update(cam,force){if(!ready)return;trees.length&&settle();const lv2=HD.level();if(lv2!=lastLv){lastLv=lv2,scale=[.55,.8,1][lv2],force=1;for(const s of Object.values(sets))s.tiers.forEach(S=>{S.keepNow=S.keep*(s.tree?1:[.6,.85,1][lv2]),S.band.set(...S.band0.map(x=>x<0?x:x*(s.tree?[.7,.9,1][lv2]:scale))),S.m.forEach(M=>M.castShadow=!!S.t.cast&&lv2>=S.t.cast)})}cam.updateMatrixWorld(),pos.setFromMatrixPosition(cam.matrixWorld),dir.set(0,0,-1).transformDirection(cam.matrixWorld);{const l=Mr.position.clone().sub(Mr.target.position).normalize();U.sunW.value.copy(l),GUT.sun.value.copy(l),U.sun.value.copy(l).transformDirection(cam.matrixWorldInverse),U.sunC.value.copy(Mr.color).multiplyScalar(Mr.intensity*.32)}if(!force&&!wait.length&&Math.hypot(pos.x-lx2,pos.y-ly2,pos.z-lz)<1.5&&dir.x*fx2+dir.y*fy2+dir.z*fz>.9992)return;lx2=pos.x,ly2=pos.y,lz=pos.z,fx2=dir.x,fy2=dir.y,fz=dir.z;for(const s of Object.values(sets))for(const S of s.tiers)S.n=0;const tan=Math.tan(cam.fov*Math.PI/360),half=Math.atan(Math.hypot(tan,tan*cam.aspect))+.07,sees=(x,y,z,r)=>{const a=x-lx2,b=y-ly2,c=z-lz,d=Math.hypot(a,b,c);return d<r+4?!0:(a*fx2+b*fy2+c*fz)/d>Math.cos(Math.min(3.1,half+Math.asin(Math.min(1,r/d))))};let again=!1;const RG=210*scale,a0=Math.floor((lx2-RG)/TS),a12=Math.floor((lx2+RG)/TS),b02=Math.floor((lz-RG)/TS),b12=Math.floor((lz+RG)/TS),busy=force==2||window.rec4k?.busy;wait.length=0;for(let a=a0;a<=a12;a++)for(let b=b02;b<=b12;b++){const cx2=a*TS+8,cz=b*TS+8,id2=a*4096+b;let T=tiles.get(id2);T||tiles.set(id2,T={x:a*TS,z:b*TS,y:TN.raw(cx2,cz),lim:0,L:null});const dx2=Math.max(Math.abs(cx2-lx2)-8,0),dz=Math.max(Math.abs(cz-lz)-8,0),d=Math.hypot(dx2,dz,Math.max(0,Math.abs(T.y-ly2)-5));if(d>RG)continue;const lim=d<30*scale?1.01:d<84*scale?.42:.16;if(!(T.lim<lim&&(wait.push([sees(cx2,T.y+1,cz,12.5)?d:d+500,T,lim]),!T.lim))&&!(!T.L||!sees(cx2,T.y+1,cz,12.5)))for(const k in T.L){const[f,rk]=T.L[k],s=sets[k];for(const S of s.tiers){const B3=S.band;d>B3.w||B3.x>0&&d+24<B3.x||push(S,f,count(rk,S.keepNow))}}}if(wait.length){wait.sort((p,q)=>p[0]-q[0]);const t02=performance.now();let n=0;for(const[,T,lim]of wait){if(!busy&&performance.now()-t02>(n?3:1e9))break;fill(T,lim),n++}if(wait.splice(0,n),busy){wait.length=0,force!=3&&update(cam,3);return}again=!0}for(const T of ttiles.values()){const d=Math.hypot(Math.max(Math.abs(T.x-lx2)-32,0),Math.max(Math.abs(T.z-lz)-32,0),Math.max(0,Math.abs(T.y-ly2)-12));if(!(d>3600||!(d<70||sees(T.x,T.y+4,T.z,48))))for(const k in T.L)for(const S of sets[k].tiers){const B3=S.band;d>B3.w||B3.x>0&&d+92<B3.x||push(S,T.L[k],T.L[k].length/8)}}for(const s of Object.values(sets))for(const S of s.tiers){S.I.clearUpdateRanges(),S.n&&(S.I.addUpdateRange(0,S.n*8),S.I.needsUpdate=!0);for(const M of S.m)M.geometry.instanceCount=S.n}if(again&&(lx2=1e9),tiles.size>6e3)for(const[k,T]of tiles)Math.hypot(T.x-pos.x,T.z-pos.z)>400&&tiles.delete(k)}const plain=()=>new hs({vertexColors:!0,side:pt}),leafy=()=>new hs({map:HD.T.leaf,vertexColors:!0,alphaTest:.4,side:pt}),barky=()=>new hs({map:HD.T.bark_c,normalMap:HD.T.bark_n,vertexColors:!0});leafy.key="leaf",barky.key="bark",barky.light=0;let peep=null;function tree(k,x,z,y,a,s,h,t){const sp2=k==0?(h22(x*10,z*10,3)<.55?"mango":"neem")+(h22(x*10,z*10,4)<.5?0:1):k==1?"palm":k==2?"shrub":k==3?"oak":"pipal";trees.push([sp2,x,y,z,a,s,h,t])}function settle(){for(const[k,x,y,z,a,s,h,t]of trees){const i=Math.floor(x/64),j=Math.floor(z/64),id2=i+","+j;let T=ttiles.get(id2);T||ttiles.set(id2,T={x:i*64+32,z:j*64+32,y,L:{}}),T.L[k]=[...T.L[k]||[],x,y-.03,z,a,s,h,t,h22(x*7,z*7,5)]}for(const T of ttiles.values())for(const k in T.L)T.L[k]=new Float32Array(T.L[k]);trees.length=0}function fields(e,t){const c=document.createElement("canvas");c.width=c.height=1e3;const g=c.getContext("2d",{willReadFrequently:!0});g.drawImage(t.image,0,0,1e3,1e3),px2=g.getImageData(0,0,1e3,1e3).data;const crp=(n,w,T,f=n,arg)=>{seed=31,set(n,[0,1,2].map(q=>(seed=31,[[CROPS[f](q,arg).geo(),plain]])),T,w)},tall=[{r:30,k:1.01,cast:2,rec:1},{r:86,k:.4,rec:1},{r:205,k:.15}];crp("cane",[2.7,.34,.012,3],[{r:34,k:1.01,cast:2,rec:1},{r:92,k:.42,rec:1},{r:208,k:.16}]),crp("plume",[2.9,.36,.012,3],[{r:34,k:1.01,cast:2,rec:1},{r:92,k:.42,rec:1},{r:208,k:.16}],"cane",1),crp("jowar",[1.6,.2,.01,4],tall),crp("wheat",[.8,.13,.006,6],[{r:24,k:1.01,rec:1},{r:74,k:.4,rec:1},{r:170,k:.13}]),crp("bean",[.45,.03,.006,9],[{r:24,k:1.01,rec:1},{r:74,k:.4,rec:1},{r:170,k:.14}]),crp("zendu",[.6,.04,.006,9],[{r:26,k:1.01,rec:1},{r:78,k:.42,rec:1},{r:180,k:.15}]),crp("grass",[1,.16,.012,5],[{r:20,k:1.01,rec:1},{r:58,k:.36,rec:1},{r:125,k:.1}]),crp("weed",[.4,.07,.006,9],[{r:24,k:1.01,rec:1},{r:60,k:.42},{r:90,k:.15}]);const T3=[{r:48,k:1,cast:1,rec:1},{r:165,k:1,cast:1,rec:1},{r:3600,k:1}],T3s=[{r:34,k:1,cast:1,rec:1},{r:100,k:1,cast:2,rec:1},{r:1100,k:1}],tr2=(n,f,sd2,T,w)=>set(n,[0,1,2].map(q=>{const[a,b]=grow(f,sd2,q);return[[a,barky],[b,leafy]]}),T,w,{tree:1});tr2("mango0","mango",11,T3,[7,.05,.035,2]),tr2("mango1","mango",23,T3,[7,.05,.035,2]),tr2("neem0","neem",5,T3,[8,.07,.045,2]),tr2("neem1","neem",19,T3,[8,.07,.045,2]),tr2("oak","oak",8,T3,[10,.09,.035,2]),tr2("shrub","shrub",4,T3s,[1.6,.05,.02,3]),tr2("pipal","pipal",14,[{r:75,k:1,cast:1,rec:1},{r:200,k:1,cast:1,rec:1},{r:3600,k:1}],[13,.06,.05,1.5]),set("palm",[0,1,2].map(q=>[[palm(q),plain]]),T3,[10,.16,.05,1.3],{tree:1}),e.add(crops,woods),ready=!0}const pots={};let potM=null;function pot(k){return POT[k]?pots[k]||=POT[k]().geo():null}return{update,fields,tree,pot,potMat:()=>potM||=(()=>{const m=Cc(new hs({vertexColors:!0,side:pt}),".03"),o=m.onBeforeCompile;return m.onBeforeCompile=s=>{o(s),s.vertexShader=s.vertexShader.replace("max(position.y-1.,0.)","position.y*position.y*.4"),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal=normalize(vNormal);`)},m.customProgramCacheKey=()=>"pot",m})(),crops,woods,sets,grow,get wait(){return wait.length}}})(),V3v=V,TN=(()=>{const A=[-138.1,-469.1],U=[.95551,-.29495],V3=[-.29495,-.95551],ANG=Math.atan2(.29495,.95551),HW=17,SPR=54,RISE=14,CROWN=68,BANK=46.1,WATER=45.4,C02=-34,P02=36,P12=222,C12=332,TOP=73.6,N=1200,HALF=1200,code=new Uint8Array(N*N),idx=new Int16Array(N*N),sdf=new Uint8Array(N*N),paths=[];let raw=null,live=!1,on2=!1;const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),sm2=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)},S=(x,z)=>[(x-A[0])*U[0]+(z-A[1])*U[1],(x-A[0])*V3[0]+(z-A[1])*V3[1]],W3=(s,v)=>[A[0]+U[0]*s+V3[0]*v,A[1]+U[1]*s+V3[1]*v],cell=(x,z)=>{const i=Math.floor((x+HALF)/2),j=Math.floor((z+HALF)/2);return i<0||j<0||i>=N||j>=N?-1:j*N+i},at2=(x,z)=>{const c=cell(x,z);return c<0?0:code[c]},VC=[[-60,28],[-43,12.3],[-28,4],[0,0],[262,0],[326,1.2],[352,.4]],vc2=s=>{for(let i=1;i<VC.length;i++)if(s<=VC[i][0]||i==VC.length-1){const[a,b]=[VC[i-1],VC[i]];return a[1]+(b[1]-a[1])*clamp((s-a[0])/(b[0]-a[0]),0,1)}},hw=s=>4.2+1.8*sm2(C02,4,s)*(1-sm2(290,C12,s)),vault=v=>SPR+RISE*Math.sqrt(Math.max(0,1-(v/HW)**2));function floor(s,v){const h=hw(s),a=Math.abs(v-vc2(s)),ch2=44+2.1*clamp((a-h+1.1)/2,0,1);if(s>C02+11&&s<312)return ch2;const p=W3(s,v),g=raw(p[0],p[1]),k=s<100?1-sm2(C02,C02+11,s):sm2(312,C12,s);return ch2+(g-ch2)*k*sm2(h+1.5,h+5,a)}const smooth=p=>{for(let k=0;k<2;k++){const q=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}q.push(p[p.length-1]),p=q}return p};function lay(pts,level,slope){const q=Wo(smooth(pts),4),st2=q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,t=[(b[0]-a[0])/l,-(b[1]-a[1])/l];return{x:p[0],z:-p[1],tx:t[0],tz:t[1],nx:t[1],nz:-t[0],L:level+slope*i*4}});for(const s of st2)s.R=[-1,1].map(q3=>{let R=10.5;for(let k=0;k<3;k++)R=6.4+clamp(1.5*Math.abs(raw(s.x+s.nx*q3*R,s.z+s.nz*q3*R)-s.L-.8),3.4,15);return R});for(let k=0;k<3;k++)for(const e of[0,1]){const o=st2.map(s=>s.R[e]);st2.forEach((s,i)=>s.R[e]=(o[Math.max(0,i-2)]+o[Math.max(0,i-1)]+o[i]+o[Math.min(st2.length-1,i+1)]+o[Math.min(st2.length-1,i+2)])/5)}const id2=paths.length;paths.push(st2),st2.forEach((s,i)=>{s.n=id2<<12|i;const r=Math.ceil((Math.max(...s.R)+4)/2),c=[Math.floor((s.x+HALF)/2),Math.floor((s.z+HALF)/2)];for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const I=c[0]+a,J=c[1]+b;if(I<0||J<0||I>=N||J>=N)continue;const x=I*2+1-HALF,z=J*2+1-HALF,dx2=x-s.x,dz=z-s.z,t=dx2*s.tx+dz*s.tz,v=dx2*s.nx+dz*s.nz;if(Math.abs(t)>3)continue;const al2=S(x,z);if(al2[0]>C02+.8&&al2[0]<C12-.8&&Math.abs(al2[1])<70)continue;const k=J*N+I,d=s.R[v<0?0:1]-.5-Math.abs(v),e=clamp(127+d*32,0,255);e>sdf[k]&&(sdf[k]=e),d>-.6&&code[k]<2&&(code[k]=1,idx[k]=s.n)}})}const PV=(s,v)=>{const a=Math.abs(v),R=s.R[v<0?0:1];if(a<3.1)return s.L-1.4;if(a<4.9)return s.L-1.4+2.2*(a-3.1)/1.8;if(a<6.4)return s.L+.8;const q=v<0?-1:1,g=raw(s.x+s.nx*q*R,s.z+s.nz*q*R);return s.L+.8+(g-s.L-.8)*clamp((a-6.4)/(R-6.4),0,1)};function bankY(x,z,k){const st2=paths[idx[k]>>12];let i=idx[k]&4095,s=st2[i];const t=(x-s.x)*s.tx+(z-s.z)*s.tz,o=st2[clamp(i+(t<0?-1:1),0,st2.length-1)],f=clamp(Math.abs(t)/4,0,1),y=q=>{const d=(x-q.x)*q.nx+(z-q.z)*q.nz;return Math.abs(d)>q.R[d<0?0:1]?raw(x,z):PV(q,d)};return y(s)*(1-f)+y(o)*f}function actor(){return nt=="walk"?X:H.pos}function below(){if(!live)return!1;const a=actor(),c=at2(a.x,a.z);return c==2?a.y<CROWN+1:c==3&&a.y<Math.min(CROWN+1,raw(a.x,a.z)-1.2)}function ground(x,z){const k=cell(x,z),c=k<0?0:code[k];if(!c||!on2)return raw(x,z);if(c==1)return bankY(x,z,k);const[s,v]=S(x,z);return c==2||below()?floor(s,clamp(v,-HW,HW)):raw(x,z)}function solid(x,y,z){const c=at2(x,z);if(c<2&&!(c==0&&nearby(x,z)))return!1;const[s,v]=S(x,z),a=Math.abs(v);return s<C02||s>C12||a>60?!1:s>=P02-.6&&s<=P12+.6?a<HW&&y<vault(v)?!1:y<Math.max(raw(x,z),(s<P02+1.4||s>P12-1.4)&&a<HW+9?TOP:0):a>HW&&y<raw(x,z)}const nearby=(x,z)=>{const[s,v]=S(x,z);return s>C02&&s<C12&&Math.abs(v)<60};function plane(){if(H.ground||!nearby(H.pos.x,H.pos.z))return!1;const p=new V3v;for(const q of[[5,.6,0],[-5,.6,0],[0,1.6,0],[0,0,-3.4]])if(p.set(...q).applyQuaternion(H.q).add(H.pos),solid(p.x,p.y,p.z))return!0;return!1}function hold(T,y,x02,z02,y02){if(!nearby(T.x,T.z))return y;const lim=HW-3.2;let[s,v]=S(T.x,T.z);const was=S(x02,z02);if(s>P02-3&&s<P12+3&&y02<CROWN+1&&Math.abs(was[1])<HW){v=clamp(v,-lim,lim);const p=W3(s,v);return T.x=p[0],T.z=p[1],Math.min(y,vault(Math.abs(v)+2.4)-1.6)}if(s>C02+10&&s<C12-20&&Math.abs(was[1])<HW&&y02<raw(...W3(s,v<0?-HW:HW))+.6&&Math.abs(v)>lim){v=clamp(v,-lim,lim);const p=W3(s,v);return T.x=p[0],T.z=p[1],y}return solid(T.x,y+.6,T.z)&&!solid(x02,y02+.6,z02)&&y02<TOP&&(T.x=x02,T.z=z02),y}function plan(feats){raw=bt;const c=feats.filter(f=>f.k=="canal").map(f=>f.p);if(PLACE.custom||c.length<3)return;const west=c.find(p=>Math.hypot(p.at(-1)[0]+138.1,p.at(-1)[1]-469.1)<2),east=c.find(p=>Math.hypot(p[0][0]-112,p[0][1]-546.3)<2),far=c.find(p=>Math.hypot(p[0][0]-452.5,p[0][1]-798.8)<2);if(!west||!east||!far)return;const en2=(s,v)=>{const p=W3(s,v);return[p[0],-p[1]]},k02=west.findIndex((p,i)=>west.slice(i).every(q=>Math.hypot(...q)<1160));TN.rest=[west.slice(0,k02+1),far.filter(p=>Math.hypot(...p)>1150)],lay([...west.slice(k02,-2),en2(C02,vc2(C02)),en2(C02+9,vc2(C02+9))].reverse(),WATER,9e-4),lay([en2(C12-9,vc2(C12-9)),...east.slice(2)],WATER,-4e-4);const fc2=far.filter(p=>Math.hypot(...p)<=1240);lay(fc2,WATER-.2,-4e-4);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i*2+1-HALF,z=j*2+1-HALF;if(x<-200||x>220||z>-400||z<-640)continue;const[s,v]=S(x,z),a=Math.abs(v),k=j*N+i;if(!(s<C02-3||s>C12+3||a>60)){for(const[s0,s12]of[[C02+.4,P02+.5],[P12-.5,C12-.4]]){const d=Math.min(HW+.3-a,s-s0,s12-s);sdf[k]=Math.max(sdf[k],clamp(127+d*32,0,255)),a<=HW+.8&&s>=s0-.6&&s<=s12&&(code[k]=2)}s>P02&&s<P12&&(code[k]=a<=HW?3:4)}}on2=!0,bt=ground}const grid=rows=>{const p=[],u=[],i=[],w=rows[0].length;for(const r of rows)for(const q of r)p.push(q[0],q[1],q[2]),u.push(q[3]??0,q[4]??0);for(let a=0;a<rows.length-1;a++)for(let b=0;b<w-1;b++){const k=a*w+b;i.push(k,k+1,k+w,k+1,k+w+1,k+w)}const g=new St;return g.setAttribute("position",new He(p,3)),g.setAttribute("uv",new He(u,2)),g.setIndex(i),g},tint=(g,c)=>{const k=new et(c),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a[i*3]=k.r,a[i*3+1]=k.g,a[i*3+2]=k.b;return g.setAttribute("color",new He(a,3)),g},U22={map:{value:null},uT:null,uN:null,uC:null},lampY=56.2,lamps=[];for(let s=P02+7;s<P12-4;s+=12)lamps.push(s);const lit=(s,v,y)=>{let l=0;for(const q of lamps)if(!(Math.abs(q-s)>34))for(const e of[-1,1]){const d=(q-s)**2+(e*(HW-.9)-v)**2+(lampY-y)**2;l+=9/(5+d)}return[Math.min(1.5,l*.9),Math.exp(-Math.min(s-P02,P12-s)/20)*(.55+.45*clamp((y-44)/14,0,1))]},glsl=(fs2,vs2="")=>new li({uniforms:{map:U22.map,uT:Kt.time,uN:Kt.night,uC:Kt.cam},vertexShader:"attribute vec2 lit; varying vec2 vU,vL; varying vec3 vP,vC; attribute vec3 color; void main(){ vU=uv; vL=lit; vP=position; vC=color; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float uT,uN; uniform vec3 uC; varying vec2 vU,vL; varying vec3 vP,vC;
vec3 lamp=vec3(1.,.74,.42); vec3 sky(){ return mix(vec3(.78,.82,.86),vec3(.015,.022,.045),uN); }
void main(){ `+fs2+`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,side:pt}),shade=g=>{const p=g.attributes.position.array,l=[];for(let i=0;i<p.length;i+=3){const[s,v]=S(p[i],p[i+2]);l.push(...lit(clamp(s,P02,P12),v,p[i+1]))}return g.setAttribute("lit",new He(l,2)),g};function build(e){if(!on2)return;const water=TN.water,M=HD.M,put=(g,m3,c,cast)=>{c!==void 0&&tint(g,c),g.attributes.normal||g.computeVertexNormals();const o=new $e(g,m3);return o.receiveShadow=!0,o.castShadow=!!cast,e.add(o),o},two=m3=>{const q=m3.clone();return q.side=pt,q},conc=two(M.conc),stone=two(M.stone),soil=new ct({map:Ac.map,roughness:1,envMapIntensity:.55,side:pt});soil.onBeforeCompile=Ac.plain,soil.customProgramCacheKey=()=>"bank",stone.color.setScalar(2.1);const wet=new ct({color:"#2f5f58",roughness:.09,metalness:.12,normalMap:ut.waterN,normalScale:new ye(.16,.16),envMapIntensity:1.2,side:pt});wet.onBeforeCompile=water,wet.customProgramCacheKey=()=>"canal";const guv=(x,z)=>[(x+2e3)/4e3,(z+2e3)/4e3];for(const st2 of paths){const row=f=>st2.map((s,i)=>f(s,i*4)),P=(s,v,y)=>{const x=s.x+s.nx*v,z=s.z+s.nz*v,al2=S(x,z);if(al2[0]>C02+6&&al2[0]<C12-6&&Math.abs(al2[1])>=HW&&Math.abs(al2[1])<70)return[x,42,z];if(at2(x,z)==2){const q=al2;y=Math.min(y-.16,Math.abs(q[1]-vc2(q[0]))>hw(q[0])+1?floor(q[0],clamp(q[1],-HW,HW))-.12:1e9)}return[x,y,z]};put(grid(row((s,d)=>[-6.4,-4.9,-3.1,3.1,4.9,6.4].map(v=>[...P(s,v,PV(s,v+(v<0?.001:-.001))),d*.11,v*.11]))),conc,"#c2baa6"),put(grid(row(s=>[[...P(s,-4.4,s.L),s.x-s.nx*4.4,s.z-s.nz*4.4],[...P(s,4.4,s.L),s.x+s.nx*4.4,s.z+s.nz*4.4]])),wet);for(const q of[-1,1])put(grid(st2.map(s=>{const R=s.R[q<0?0:1];return[0,.33,.66,1].map(k=>{const v=q*(6.35+(R-6.35)*k),p=P(s,v,k==1?raw(s.x+s.nx*v,s.z+s.nz*v)-.04:PV(s,v));return[...p,...guv(p[0],p[2])]})})),soil)}const F=new Lr(A[0],0,A[1],ANG),trim=new rr,rng=(a,b,k)=>{const n=Math.max(1,Math.round((b-a)/k));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)},cols=s=>{const h=hw(s),c=vc2(s);return[-HW,c-h-5<-HW+1?-HW+.6:c-h-5,c-h-.9,c-h+1.1,c+h-1.1,c+h+.9,Math.min(HW-.6,c+h+5),HW]};for(const[a,b]of[[C02,P02],[P12,C12]]){const ss2=rng(a,b,3);put(grid(ss2.map(s=>cols(s).map(v=>{const p=W3(s,v);return[p[0],floor(s,v),p[1],...guv(p[0],p[1])]}))),soil),put(grid(ss2.map(s=>[-1,-.45,.45,1].map(q=>{const h=hw(s)+1,v=vc2(s)+q*h,p=W3(s,v);return[p[0],floor(s,v)+.05,p[1],s*.11,v*.11]}))),conc,"#c2baa6"),put(grid(ss2.map(s=>[-1,1].map(q=>{const p=W3(s,vc2(s)+q*(hw(s)+.3));return[p[0],WATER,p[1],p[0],p[1]]}))),wet);for(const q of[-1,1]){const top=s=>{const p=W3(s,q*(HW+.3));return raw(p[0],p[1])};put(grid(rng(a,b,2).map(s=>{const p=W3(s,q*HW),y02=floor(s,q*HW)-1.5,y12=Math.max(top(s)+.35,y02+1.5);return[0,.25,.5,.75,1].map(k=>{const y=y02+(y12-y02)*k;return[p[0],y,p[1],s*.42,y*.42]})})),stone,"#b7a48e",1);for(let s=a;s<b-1;s+=2){const h02=top(s),h12=top(s+2),f02=floor(s+1,q*HW);if(Math.max(h02,h12)-f02<.5)continue;const z=-q,w=(S02,v,y)=>F.P(S02,y,-v),i=HW-.25,o=HW+.75,col=Ue("#c9c2b2");trim.quad(w(s,q*i,h02+.75),w(s+2,q*i,h12+.75),w(s+2,q*o,h12+.75),w(s,q*o,h02+.75),0,0,.66,.33,col),trim.quad(w(s,q*i,h02-.1),w(s+2,q*i,h12-.1),w(s+2,q*i,h12+.75),w(s,q*i,h02+.75),0,0,.66,.3,col),trim.quad(w(s,q*o,h02-.6),w(s+2,q*o,h12-.6),w(s+2,q*o,h12+.75),w(s,q*o,h02+.75),0,0,.66,.4,col)}for(let s=a;s<b;s+=8){const h=Math.min(top(s),top(s+8)),f02=floor(s+4,q*HW);if(h-f02<1.4)continue;const p=W3(s+4,q*(HW+.6));$t({x:p[0],z:p[1],l:8.2,w:1.2,a:ANG,y0:40,y1:h-.6,t:"the canal wall"})}}}for(const[s,d]of[[P02,-1],[P12,1]]){for(const off of[0,-1.4]){const vs2=[-26,-21,-17.001,...Array.from({length:41},(_,i)=>-HW*Math.cos(i/40*Math.PI)),17.001,21,26],S12=s+d*off;put(grid(vs2.map(v=>{const p=W3(S12,v),y02=Math.abs(v)<=HW?vault(v)+.02:43;return[0,.34,.67,1].map(k=>{const y=y02+(TOP-y02)*k;return[p[0],y,p[1],v*.42,y*.42]})})),stone,"#a8957f",1)}const arch=[];for(let i=0;i<=6;i++)arch.push([-HW,46+i*(SPR-46)/6]);for(let i=1;i<=28;i++){const q=Math.PI-i/28*Math.PI;arch.push([Math.cos(q)*HW,SPR+Math.sin(q)*RISE])}for(let i=1;i<=6;i++)arch.push([HW,SPR-i*(SPR-46)/6]);arch.slice(1).forEach((b,i)=>{const a=arch[i],n=p=>{const x=p[0]/HW,y=Math.max(0,p[1]-SPR)/RISE,l=Math.hypot(x,y)||1;return[p[0]+x/l*1.5,p[1]+y/l*1.5]},A12=n(a),B12=n(b),w=(p,o)=>F.P(s+d*o,p[1],-p[0]),c=Ue(i%2?"#d8cfbd":"#c4b9a4");trim.quad(w(a,.35),w(b,.35),w(B12,.35),w(A12,.35),0,0,.5,.5,c),trim.quad(w(A12,0),w(B12,0),w(B12,.35),w(A12,.35),0,0,.5,.12,c),trim.quad(w(a,-.06),w(b,-.06),w(b,.35),w(a,.35),0,0,.5,.2,c)});const[x02,x12]=d<0?[s-.4,s+1.8]:[s-1.8,s+.4];ze(trim,F,x02,TOP,-HW-9.4,x12,TOP+.7,HW+9.4,Ue("#d8cfbd"),.33);for(const v of[-HW-4,HW+4])ze(trim,F,d<0?s-.7:s,44,v-1.3,d<0?s:s+.7,TOP+1.8,v+1.3,Ue("#bcae98"),.33)}const tm2=new $e(trim.geo(),conc);tm2.castShadow=tm2.receiveShadow=!0,e.add(tm2),U22.map.value=HD.T.conc_c;const ring=[[-HW,46]];for(const y of[49,52])ring.push([-HW,y]);for(let i=0;i<=26;i++){const q=Math.PI-i/26*Math.PI;ring.push([Math.cos(q)*HW,SPR+Math.sin(q)*RISE])}for(const y of[52,49,46])ring.push([HW,y]);let L=0;const rl2=ring.map((p,i)=>(i&&(L+=Math.hypot(p[0]-ring[i-1][0],p[1]-ring[i-1][1])),L)),sl2=rng(P02,P12,2),wall=glsl("vec3 b=texture2D(map,vU*.16).rgb*texture2D(map,vU*.047+.3).g*1.7; float j=smoothstep(.0,.05,abs(fract(vU.x/12.)-.5)*12.-.0)*smoothstep(0.,.035,abs(fract(vU.x/3.)-.5)*3.); b*=mix(.55,1.,j); b*=mix(vec3(.62,.60,.52),vec3(1.),smoothstep(46.2,49.5,vP.y)); gl_FragColor=vec4(b*vC*(lamp*vL.x*1.15+sky()*vL.y+vec3(.012,.013,.016)),1.);");put(shade(tint(grid(sl2.map(s=>ring.map((r,i)=>{const p=W3(s,r[0]);return[p[0],r[1],p[1],s-P02+6,rl2[i]]}))),"#ffffff")),wall,void 0,1),put(shade(tint(grid(sl2.map(s=>rng(-HW,HW,1.7).concat([-5,5,-6.9,6.9]).sort((a,b)=>a-b).map(v=>{const p=W3(s,v);return[p[0],floor(s,v),p[1],s-P02+6,v+40]}))),"#e8e0d0")),wall);const wt2=glsl("vec3 v=normalize(vP-uC); vec2 q=vU; float w1=sin(q.x*1.3+uT*1.6+sin(q.y*.9+uT*.7)*1.4), w2=sin(q.x*2.9-q.y*2.1+uT*2.3), w3=sin(q.y*3.7+q.x*.8-uT*1.9); vec2 n=vec2(w1*.55+w2*.35,w3*.5+w2*.25)*.035; vec2 a=vec2("+U[0].toFixed(5)+","+U[1].toFixed(5)+"),c=vec2("+V3[0].toFixed(5)+","+V3[1].toFixed(5)+"); vec3 l=vec3(dot(v.xz,a),v.y,dot(v.xz,c)); vec3 r=normalize(vec3(l.x+n.x*2.*abs(l.y)+n.x*.6,abs(l.y)+.02,l.z+n.y*1.6)); float side=r.z<0.?-1.:1.; float t=(side*16.1-q.y)/(abs(r.z)<.001?.001*side:r.z); float hy="+WATER.toFixed(1)+"+r.y*t, hs=q.x+r.x*t; float ls=abs(fract((hs-1.)/12.)-.5)*12.; float g=exp(-pow((hy-56.2)/1.1,2.)-ls*ls*.55)*step(hs,186.)*step(0.,hs); vec3 roof=lamp*.10*exp(-abs(hy-56.)*.10); float toE=r.x>0.?186.-q.x:q.x; float hm="+WATER.toFixed(1)+"+r.y*toE/max(abs(r.x),.02), zm=q.y+r.z*toE/max(abs(r.x),.02); float mouth=step(abs(zm),16.5)*step(hm,54.+14.*sqrt(max(0.,1.-zm*zm/289.))); float f=.04+.96*pow(1.-max(-l.y,0.),4.); vec3 rf=mix(roof+lamp*g*3.2,sky()*.85,mouth); gl_FragColor=vec4(mix(vec3(.03,.075,.07)*(lamp*vL.x+sky()*vL.y*1.2+.05),rf,clamp(f,0.,.95)),1.);");put(shade(tint(grid(sl2.map(s=>rng(-6.3,6.3,2.1).map(v=>{const p=W3(s,v);return[p[0],WATER,p[1],s-P02,v]}))),"#ffffff")),wt2);const lb=new rr,lf2=new rr;for(const s of lamps)for(const q of[-1,1]){const z=-q*HW;ze(lf2,F,s-.75,lampY-.35,Math.min(z,z+q*.35),s+.75,lampY+.35,Math.max(z,z+q*.35),Ue("#5c5a55"),.33),ze(lb,F,s-.6,lampY-.18,Math.min(z+q*.35,z+q*.55),s+.6,lampY+.18,Math.max(z+q*.35,z+q*.55),Ue("#ffd9a0"),.33)}e.add(new $e(lf2.geo(),conc),new $e(lb.geo(),M.E));for(let s=P02-2;s<P12+3;s+=8)for(const q of[-1,1]){const p=W3(s+4,q*(HW+.6));s+4<P12&&s+4>P02&&$t({x:p[0],z:p[1],l:8.2,w:1.2,a:ANG,y0:40,y1:60,t:"the tunnel wall"})}for(const s of[paths[1].at(-1),paths[2][0]]){const q=s===paths[2][0]?1:-1,f=new Lr(s.x,s.L,s.z,Math.atan2(-s.tz*q,s.tx*q)),b=new rr,h=Math.max(raw(s.x,s.z)-s.L+1.4,6.2),w=Math.max(...s.R)+1;ze(b,f,-1.2,-2,-w,-.1,h,w,Ue("#a8957f"),.42),ze(b,f,-1.4,h,-w-.3,.15,h+.5,w+.3,Ue("#d8cfbd"),.33),e.add(new $e(b.geo(),stone));const k=new rr;for(let i=0;i<12;i++){const a=i/12*Math.PI,c=(i+1)/12*Math.PI,p=a3=>f.P(0,.8+Math.sin(a3)*3.2,Math.cos(a3)*4.4);k.quad(f.P(0,-1.6,Math.cos(a)*4.4),f.P(0,-1.6,Math.cos(c)*4.4),p(c),p(a),0,0,1,1,Ue("#050607"))}e.add(new $e(k.geo(),new oi({color:"#050607",side:pt})))}const m=W3(P02-30,11);Xt.push({id:"tunnel",name:"कालवा बोगदा",en:"Canal tunnel to Naratwade",x:m[0],z:m[1],y:CROWN+8,r:0,spot:[...W3(P02-40,11.5),...W3(P02+60,2)]})}return{plan,build,hole:(m,plain)=>{m.plain=plain,m.onBeforeCompile=P=>{plain(P);const t=new Fh(sdf,N,N,1028,1009);t.minFilter=t.magFilter=1006,t.needsUpdate=!0,P.uniforms.tH={value:t},P.fragmentShader=P.fragmentShader.replace("uniform sampler2D tD;","uniform sampler2D tD,tH;").replace("#include <map_fragment>",`if(max(abs(vW.x),abs(vW.z))<1199. && texture2D(tH,(vW.xz+1200.)/2400.).r>.5) discard;
#include <map_fragment>`)},m.customProgramCacheKey=()=>"ground-hole"},solid,plane,hold,S,W:W3,floor,vault,deep:p=>at2(p.x,p.z)==3&&p.y<CROWN,cut:(x,z)=>{const c=at2(x,z);return c==1||c==2},get raw(){return raw||bt},get on(){return on2},wet:(x,z)=>{const c=at2(x,z),[s,v]=S(x,z);return(c==2||c==3&&below())&&Math.abs(v-vc2(s))<hw(s)},set live(v){live=v},box:{P0:P02,P1:P12,C0:C02,C1:C12,HW,CROWN,WATER,BANK},paths}})(),GUT=(()=>{function build(e,lanes){const roads=[[zt.hwy,3.9],...(zt.ter||[]).map(p=>[p,2.5]),...lanes.map(p=>[p,2.05])].filter(r=>r[0]?.length>1).map(([p,w])=>({p,w,x0:Math.min(...p.map(q=>q[0]))-8,x1:Math.max(...p.map(q=>q[0]))+8,y0:Math.min(...p.map(q=>q[1]))-8,y1:Math.max(...p.map(q=>q[1]))+8})),near=(x,n,p)=>{let m3=1e9;for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[c,d]=p[i+1],u=c-a,v=d-b,t=Math.min(1,Math.max(0,((x-a)*u+(n-b)*v)/(u*u+v*v||1))),k=Math.hypot(a+u*t-x,b+v*t-n);k<m3&&(m3=k)}return m3},P=[],T=[],G=[],E=[],I=[],slab=new rr;let runs=0;for(const lane of lanes){const mid=lane[lane.length>>1];if(lane.length<3||Math.hypot(...mid)>520)continue;const pts=Wo(lane,1);if(pts.length<4)continue;const st2=pts.map((p,i)=>{const a=pts[Math.max(0,i-2)],b=pts[Math.min(pts.length-1,i+2)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return{x:p[0],n:p[1],tx:(b[0]-a[0])/l,tn:(b[1]-a[1])/l}});let S=0;st2.forEach((s,i)=>{i&&(S+=Math.hypot(s.x-st2[i-1].x,s.n-st2[i-1].n)),s.s=S});for(const q of[-1,1]){const at2=(s,d)=>[s.x-s.tn*q*d,s.n+s.tx*q*d],ok=st2.map(s=>{for(const d of[2.06,2.74]){const[x,n]=at2(s,d);if(Kr(x,-n,.12)||near(x,n,lane)<d-.35||TN.cut(x,-n))return!1;for(const r of roads)if(r.p!==lane&&x>r.x0&&x<r.x1&&n>r.y0&&n<r.y1&&near(x,n,r.p)<r.w+.25)return!1}return!0});for(let i=0;i<st2.length;i++){if(!ok[i])continue;let j=i;for(;j+1<st2.length&&ok[j+1];)j++;if(j-i<3){i=j;continue}runs++;const base=P.length/3,s0=st2[i].s+.12,s12=st2[j].s-.12;for(let k=i;k<=j;k++){const s=st2[k];for(const d of[1.86,2.06-.02,2.58+.02,2.74,3.05]){const[x,n]=at2(s,d),y=bt(x,-n)+(d==3.05?-.05:.128);P.push(x,y,-n),G.push(d,s.s),E.push(s0,s12);const a=st2[Math.max(i,k-1)],b=st2[Math.min(j,k+1)],pa2=at2(a,d),pb=at2(b,d);T.push(pb[0]-pa2[0],bt(pb[0],-pb[1])-bt(pa2[0],-pa2[1]),-(pb[1]-pa2[1]),q)}}for(let k=0;k<j-i;k++)for(let c=0;c<4;c++){const a=base+k*5+c;q>0?I.push(a,a+5,a+1,a+1,a+5,a+6):I.push(a,a+1,a+5,a+1,a+6,a+5)}for(let k=i+3;k<j-3;){const s=st2[k],[x,n]=at2(s,4.6);if(Kr(x,-n,.6)||k%23==5){const[cx2,cn2]=at2(s,2.3200000000000003),f=new Lr(cx2,bt(cx2,-cn2)+.128,-cn2,Math.atan2(s.tn,s.tx)),w=.45+k%4*.12;ze(slab,f,-w,-.02,-.41,w,.055,.41,Ue(["#a39a8b","#8d8579","#b0a592"][k%3]),.4),k+=7+k%5}else k++}i=j}}}if(!P.length)return;const g=new St;g.setAttribute("position",new He(P,3)),g.setAttribute("aT",new He(T,4)),g.setAttribute("aG",new He(G,2)),g.setAttribute("aE",new He(E,2)),g.setAttribute("uv",new He(G.map(v=>v*.4),2)),g.setIndex(I),g.computeVertexNormals();const m=new ct({map:HD.T.conc_c,color:"#cfc6b4",roughness:.92,envMapIntensity:.7,side:pt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});m.onBeforeCompile=s=>{s.uniforms.uT=Kt.time,s.uniforms.uS=GUT.sun,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aT; attribute vec2 aG,aE; varying vec4 gT; varying vec2 gG,gE; varying vec3 gP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 gT=vec4(normalize(aT.xyz),aT.w); gG=aG; gE=aE; gP=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT; uniform vec3 uS; varying vec4 gT; varying vec2 gG,gE; varying vec3 gP; float gVis=1.,gAo=1.,gWet=0.; vec3 gN=vec3(0.,1.,0.);`).replace("#include <map_fragment>",`{
 const float A=${2.06.toFixed(2)}, B=${2.58.toFixed(2)}, D=.40, W=.31; vec3 T=normalize(gT.xyz), L=normalize(vec3(T.z,0.,-T.x))*gT.w, N=normalize(cross(T,L)); if(N.y<0.) N=-N;
 float v=gG.x, s=gG.y; vec3 col; gN=N; vec3 o=vec3(s,v,0.), h=o; float soilK=smoothstep(${2.74.toFixed(2)},${3.05.toFixed(2)},v);
 bool open=v>A&&v<B&&s>gE.x&&s<gE.y;
 if(!open){ col=texture2D(map,vec2(s,v)*.55).rgb*diffuse*mix(.95,.7,smoothstep(.05,0.,min(abs(v-A),abs(v-B)))); col=mix(col,vec3(.42,.30,.19)*texture2D(map,vec2(s,v)*.21).g*1.5,soilK); }
 else {
  vec3 w=normalize(gP-cameraPosition), d=vec3(dot(w,T),dot(w,L),dot(w,N)); d.z=min(d.z,-.012);
  float tf=-W/d.z, tw=((d.y>0.?B:A)-v)/(abs(d.y)<1e-4?1e-4:d.y), te=((d.x>0.?gE.y:gE.x)-s)/(abs(d.x)<1e-4?1e-4:d.x), t=min(tf,min(tw,te)); h=o+d*t; float dep=-h.z;
  if(t>=tf){ float r=sin(h.x*9.+uT*2.2+sin(h.y*23.)*1.3)*.5+.5; float fr=pow(1.+d.z,4.); vec2 lc=vec2(h.x*5.,h.y*9.), li=floor(lc); float lr=fract(sin(dot(li,vec2(12.99,78.23)))*43758.5); vec2 lp=(fract(lc)-.5-vec2(lr-.5,fract(lr*7.)-.5)*.5)*mat2(cos(lr*40.),sin(lr*40.),-sin(lr*40.),cos(lr*40.)); float leaf=step(.955,lr)*smoothstep(.2,.16,length(lp*vec2(1.,2.2))); float edge=min(h.y-A,B-h.y); col=mix(vec3(.045,.05,.038),vec3(.07,.075,.055),r*.5); col=mix(col,vec3(.13,.115,.085),smoothstep(.07,.0,edge)); col=mix(col,vec3(.20,.17,.07),leaf*.8); gN=normalize(N+T*(r-.5)*.10); gWet=(1.-leaf)*smoothstep(.02,.08,edge); col+=vec3(.30,.36,.42)*fr*gWet*.55; }
  else { vec2 q=t==tw||tw<te?vec2(h.x,dep):vec2(h.y*2.,dep); gN=tw<te?(d.y>0.?-L:L):(d.x>0.?-T:T); col=texture2D(map,q*vec2(.55,.8)).rgb*diffuse; float damp=smoothstep(.06,.29,dep+(texture2D(map,q*.35).r-.5)*.16); col*=mix(vec3(1.),vec3(.34,.36,.26),damp); }
  gAo=mix(1.,.34,smoothstep(0.,D,dep)); vec3 l=vec3(dot(uS,T),dot(uS,L),max(dot(uS,N),.02)); float up=dep/l.z, side=h.y+l.y*up; gVis=smoothstep(-.012,.012,min(side-A,B-side)); if(l.z<.03) gVis=0.;
 }
 diffuseColor.rgb=col; }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.12,gWet);").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(gN,0.)).xyz);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.directDiffuse*=gVis; reflectedLight.directSpecular*=gVis; reflectedLight.indirectDiffuse*=gAo; reflectedLight.indirectSpecular*=gAo*.8;`)},m.customProgramCacheKey=()=>"gutter";const o=new $e(g,m);if(o.receiveShadow=!0,o.renderOrder=1,e.add(o),slab.p.length){const k=new $e(slab.geo(),HD.M.conc);k.castShadow=k.receiveShadow=!0,e.add(k)}GUT.runs=runs}return{build,sun:{value:new V(0,1,0)},runs:0}})();async function jd(e,t,r){let[i,a,n,s,o]=await t();HD.rows=n,xs={features:a,buildings:n,trees:s},Yr={...i.near,h:i.near.h||Float32Array.from(Bd(i.near.cm),h=>h/20)},Vo={...i.far,h:i.far.h||Float32Array.from(Bd(i.far.cm),h=>h/20)},Mn=i.level,Ia.level=Mn;let l=i.strip;Ho={x:l.x,z:-l.n,dx:l.dx,dz:-l.dn,s0:l.s0,s1:l.s1},Iy(),TN.plan(a),await HD.load(r),HD.light(e),await r("Raising the hills"),Jy(e,o.ground),await r(PLACE.custom?"Filling the rivers":"Filling the Dudhaganga"),Ky(e,a),$y(e,a),TN.build(e),await r("Building the houses"),ex(e,n),ax(e),GUT.build(e,zt.lane||[]),await r("Planting trees"),nx(e,s),sx(e,o.crop),await r("Stringing the power lines"),ox(e,a),lx(e,a),hx(e,a),await r("Setting out the street"),zd(e,a)}var Ac;function Jy(e,t){t.colorSpace=mr,t.anisotropy=8,t.flipY=!1,Ac=new ct({map:t,roughness:1,metalness:0,envMapIntensity:.55}),Ac.onBeforeCompile=P=>{P.uniforms.tD={value:ut.detail},P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform sampler2D tD;`).replace("#include <map_fragment>",`#include <map_fragment>
      float dd=distance(vW,cameraPosition); float a=texture2D(tD,vW.xz*.31).r, b=texture2D(tD,vW.xz*.061).r, c=texture2D(tD,vW.zx*.011).r;
      float e2=texture2D(tD,vW.zx*1.37).r; float k=mix(1.,.55+a*.9,1.-smoothstep(20.,150.,dd)); k*=mix(1.,.6+e2*.8,1.-smoothstep(4.,45.,dd)); k*=mix(1.,.62+b*.76,1.-smoothstep(120.,700.,dd)); k*=.8+c*.4; diffuseColor.rgb*=k;`).replace("#include <normal_fragment_maps>","{ float fd=1.-smoothstep(3.,38.,distance(vW,cameraPosition)); if(fd>0.){ vec2 q=vW.xz*.31, qx=dFdx(q), qy=dFdy(q); float h0=texture2D(tD,q).r, hx=(texture2D(tD,q+qx).r-h0)*.05*fd, hy=(texture2D(tD,q+qy).r-h0)*.05*fd; vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float det=dot(sx,r1); normal=normalize(abs(det)*normal-sign(det)*(hx*r1+hy*r2)); } }")},TN.on&&TN.hole(Ac,Ac.onBeforeCompile);let r=Yr.n,i=Yr.step,a=50,n=new Float32Array(r*r*3);for(let P=0;P<r;P++)for(let R=0;R<r;R++){let M=Math.max(R-1,0),p=Math.min(R+1,r-1),v=Math.max(P-1,0),A=Math.min(P+1,r-1),T=(Yr.h[P*r+p]-Yr.h[P*r+M])/((p-M)*i),C=(Yr.h[A*r+R]-Yr.h[v*r+R])/((A-v)*i),O=Math.hypot(T,1,C),N=(P*r+R)*3;n[N]=-T/O,n[N+1]=1/O,n[N+2]=C/O}let s=[];for(let P=0;P<a;P++)for(let R=0;R<a;R++){let M=P*(a+1)+R,p=M+1,v=M+a+1,A=v+1;s.push(M,p,A,M,A,v)}for(let P=0;P<8;P++)for(let R=0;R<8;R++){let M=[],p=[],v=[];for(let C=0;C<=a;C++)for(let O=0;O<=a;O++){let N=R*a+O,B=P*a+C,F=B*r+N;M.push(-2e3+N*i,Yr.h[F],2e3-B*i),p.push(n[F*3],n[F*3+1],n[F*3+2]),v.push(N/(r-1),1-B/(r-1))}let A=new St;A.setAttribute("position",new He(M,3)),A.setAttribute("normal",new He(p,3)),A.setAttribute("uv",new He(v,2)),A.setIndex(s);let T=new $e(A,Ac);T.receiveShadow=!0,e.add(T)}let o=Vo.n,l=[],h=[],c=[],d=new et,u=Ue("#5f7d3c"),m=Ue("#83784a"),_=Ue("#a08a58"),y=Ue("#96714b"),g=Ue("#4a6a35"),f=(P,R)=>Math.sin(P*.011+Math.sin(R*.007)*2)*Math.cos(R*.013+Math.sin(P*.009)*2);for(let P=0;P<o;P++)for(let R=0;R<o;R++){let M=-6e3+R*50,p=6e3-P*50,v=Vo.h[P*o+R],A=f(M,p),T=f(M*5.3,p*4.7),C=Math.min(1,Math.max(0,(v-PLACE.scrubH)/14+A*.25));d.copy(u).lerp(T>0?m:g,Math.abs(T)*.8).lerp(new et().copy(_).lerp(y,.5+.5*T).lerp(g,Math.min(.8,Math.max(0,A*.9+T*.5))),C),l.push(M,v,p),h.push(d.r,d.g,d.b)}for(let P=0;P<o-1;P++)for(let R=0;R<o-1;R++){if(R>=80&&R<160&&P>=80&&P<160)continue;let M=P*o+R,p=M+1,v=M+o,A=v+1;c.push(M,p,A,M,A,v)}let x=new St;x.setAttribute("position",new He(l,3)),x.setAttribute("color",new He(h,3)),x.setIndex(c),x.computeVertexNormals();let w=new $e(x,new hs({vertexColors:!0}));e.add(w);let S=new $e(new $m(5900,3e4,48,1).rotateX(-Math.PI/2),new hs({color:"#77804f"}));S.position.y=PLACE.rim,e.add(S)}function Ky(e,t){ut.waterN.repeat.set(1/14,1/14);let r=new ct({color:"#2c5a50",roughness:.1,metalness:.15,normalMap:ut.waterN,normalScale:new ye(.22,.22),envMapIntensity:1.25});if(r.onBeforeCompile=i=>{i.uniforms.uT=Kt.time,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <normal_fragment_maps>","vec3 m1=texture2D(normalMap,vNormalMapUv+vec2(uT*.012,uT*.02)).xyz*2.-1.; vec3 m2=texture2D(normalMap,vNormalMapUv*2.7-vec2(uT*.03,uT*.011)).xyz*2.-1.; vec3 mapN=normalize(vec3((m1.xy+m2.xy)*normalScale,1.)); normal=normalize(tbn*mapN);")},PLACE.surf?.i.length){let q=new St;q.setAttribute("position",new He(PLACE.surf.p,3)),q.setAttribute("uv",new He(PLACE.surf.uv,2)),q.setIndex(PLACE.surf.i),q.computeVertexNormals();let w=new $e(q,r);w.receiveShadow=!0,e.add(w)}TN.water=r.onBeforeCompile,HD.river(r,t);for(let i of t)if(i.k=="water"||i.k=="waterfar"){let a=new To(i.p.map(o=>new ye(o[0],o[1])));(i.h||[]).forEach(o=>a.holes.push(new $h(o.map(l=>new ye(l[0],l[1])))));let n=new Zm(a).rotateX(-Math.PI/2),s=new $e(n,r);s.position.y=Mn+(i.k=="waterfar"?1.5:0),s.receiveShadow=!0,e.add(s)}}var Wo=(e,t)=>{let r=[],i=0;for(let a=0;a<e.length-1;a++){let[n,s]=e[a],[o,l]=e[a+1],h=Math.hypot(o-n,l-s),c=i;for(;c<h;)r.push([n+(o-n)*c/h,s+(l-s)*c/h]),c+=t;i=c-h}return r.push(e[e.length-1]),r},zt={lane:[],ter:[]};function Xo(e,t,r,i,a,n){let s=0,o,l=r/2;for(let h=0;h<t.length;h++){let c=t[Math.max(h-1,0)],d=t[Math.min(h+1,t.length-1)],u=d[0]-c[0],m=d[1]-c[1],_=Math.hypot(u,m)||1;u/=_,m/=_;let y=[];h&&(s+=Math.hypot(t[h][0]-t[h-1][0],t[h][1]-t[h-1][1]));for(let g=-1;g<=1;g++){let f=t[h][0]-m*g*l,x=-(t[h][1]+u*g*l);y.push([f,n?n(f,x,s):bt(f,x)+i,x])}if(o)for(let g=0;g<2;g++)e.quad(o.r[g+1],y[g+1],y[g],o.r[g],o.d*a,(g+1)/2,s*a,g/2,Mi);o={r:y,d:s}}}function $y(e,t){let r=new rr,i=new rr,a=new rr,n=l=>{for(let h=0;h<l.u.length;h+=2){let c=l.u[h];l.u[h]=l.u[h+1],l.u[h+1]=c}return l},s=(l,h,c=.95)=>{let d=new $e(n(l).geo(),new ct({map:h,roughness:c,side:pt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,envMapIntensity:.5,transparent:!0,bumpMap:h,bumpScale:.6}));HD.road(d.material),d.renderOrder=1,d.receiveShadow=!0,e.add(d)};for(let l of t){if(l.k=="primary"){let h=Wo(l.p,4);Xo(r,h,l.w||7.8,.16,1/14),h.forEach(c=>Ec(c[0],-c[1],(l.w||7.8)/2+.1)),(!zt.hwy||h.length>zt.hwy.length)&&(zt.hwy=h)}if(l.k=="tertiary"){let h=Wo(l.p,4);Xo(l.road?r:i,h,l.w||4.8,.15,l.road?1/14:1/9),h.forEach(c=>Ec(c[0],-c[1],(l.w||4.8)/2)),(zt.ter||=[]).push(h)}if(l.k=="unclassified"||l.k=="residential"){let h=Wo(l.p,3);Xo(i,h,3.9,.14,1/8),h.forEach(c=>Ec(c[0],-c[1],2)),(zt.lane||=[]).push(h)}if(l.k=="canal")for(const p of TN.on?TN.rest.splice(0):[l.p]){let h=Wo(p,5);h.length>1&&Xo(a,h,4,.55,1/8)}if(l.k=="stream"){let h=Wo(l.p,5);h.length>1&&Xo(a,h,l.w,.1,1/8)}l.k=="bridge"&&Zy(e,l.p,l)}s(r,ut.road),s(i,ut.lane);let o=new $e(a.geo(),new ct({color:"#4b6a5c",roughness:.15,metalness:.1,side:pt,envMapIntensity:1.2}));e.add(o)}function Zy(e,t,X3){let[r,i]=t,a=Math.hypot(i[0]-r[0],i[1]-r[1]),n=Math.atan2(i[1]-r[1],i[0]-r[0]),s=X3.s??Math.max(bt(r[0],-r[1]),bt(i[0],-i[1]),Mn+3.6)+.15,o=new Lr((r[0]+i[0])/2,0,-(r[1]+i[1])/2,n),l=new rr,h=Ue("#d8d2c4"),c=a/2+9;ze(l,o,-c,s-.9,-3.2,c,s,3.2,h);for(let u of[-1,1]){ze(l,o,-c,s,u*3.05-.12,c,s+.25,u*3.05+.12,h);for(let m=-c;m<=c;m+=2.6)ze(l,o,m-.1,s,u*3.05-.1,m+.1,s+1,u*3.05+.1,Ue("#f2ead6"));ze(l,o,-c,s+.85,u*3.05-.07,c,s+1,u*3.05+.07,Ue("#f2ead6"))}for(let u=-3;u<=3;u++){let m=u*a/7;ze(l,o,m-.7,-3,-2.8,m+.7,s-.8,2.8,Ue("#b7ab98"))}let d=new $e(l.geo(),new ct({map:ut.conc,vertexColors:!0,roughness:.95}));d.castShadow=d.receiveShadow=!0,e.add(d),$t({x:o.x,z:o.z,l:a+18,w:6.6,a:n,y0:-5,y1:s+.5,t:"bridge"});{let u={x:o.x,z:o.z,l:2*c,w:6.4,a:n,y:s,ramp:1};Xi(u),(!PLACE.custom||X3.lm)&&(zt.bridge=u);for(let m of[-1,1])for(let _=-c+4;_<c;_+=8){let y=o.P(_,0,m*3.05);$t({x:y[0],z:y[2],l:8.2,w:.25,a:n,y0:s-.5,y1:s+1,t:"rail"})}}(!PLACE.custom||X3.lm)&&Xt.push({id:"river",name:X3.lm?.name||"दूधगंगा पूल",en:X3.lm?.en||"Dudhaganga bridge",x:o.x,z:o.z,y:s+9,r:130})}var xr={};function Qy(){let e=(t,r)=>new ct({map:t,vertexColors:!0,roughness:.92,envMapIntensity:.6,bumpMap:t,bumpScale:1.2,...r});xr.tile=e(ut.tile,{side:pt}),xr.tin=e(ut.tin,{side:pt,roughness:.6,metalness:.12,envMapIntensity:.7}),xr.wall=e(ut.wall),xr.brick=e(ut.brick),xr.conc=e(ut.conc,{side:pt}),xr.floor=e(ut.floor,{roughness:.28,envMapIntensity:.8}),xr.open=e(ut.open,{bumpScale:2}),xr.lit=e(ut.open,{emissive:"#ffb45e",emissiveMap:ut.openLit,emissiveIntensity:0}),HD.surfaces()}var qd=e=>{xr.lit&&(xr.lit.emissiveIntensity=e*1.7)};function ex(e,t){Qy();let r=new Map,i=["tile","tin","wall","brick","conc","open","lit"],a=[...zt.lane,...zt.ter,zt.hwy].flat().filter(n=>Math.abs(n[0])<1e3&&Math.abs(n[1])<1e3),grid=new Map;for(let n of a){let q=Math.floor(n[0]/45)+","+Math.floor(n[1]/45);(grid.get(q)||grid.set(q,[]).get(q)).push(n)}for(let n of t){let s={x:n[0],z:-n[1],l:n[2]*.94,w:n[3]*.94,a:n[4]},o=Math.floor(s.x/30)+","+Math.floor(s.z/30);if(Math.hypot(n[0],n[1])<1150){let l=45,h,near=[];for(let q=-1;q<2;q++)for(let v=-1;v<2;v++)near.push(...grid.get(Math.floor(n[0]/45)+q+","+(Math.floor(n[1]/45)+v))||[]);for(let c of near){let d=Math.hypot(c[0]-n[0],c[1]-n[1]);d<l&&(l=d,h=c)}h&&Math.sin(s.a)*(h[0]-s.x)+Math.cos(s.a)*(-h[1]-s.z)<0&&(s.a+=Math.PI)}n.o=s,(Tc.get(o)||Tc.set(o,[]).get(o)).push(s)}for(let n of t){let[s,o,l,h,,c,d]=n,u=n.o.a,m=-o,_=Math.hypot(s-PLACE.mid[0],m-PLACE.mid[1])<PLACE.detail,y=Math.hypot(s,m)<1150,g=Math.floor(s/400)+","+Math.floor(m/400),f=r.get(g);f||r.set(g,f=Object.fromEntries(i.map(T=>[T,new rr])));let x=Math.max(l*.94,2),w=Math.max(h*.94,1.8),S=1e9,P=-1e9,R=new Lr(s,0,m,u);for(let T of[[-1,-1],[1,-1],[1,1],[-1,1]]){let C=R.P(T[0]*x/2,0,T[1]*w/2),O=bt(C[0],C[2]);S=Math.min(S,O),P=Math.max(P,O)}if(R.y=Math.min(P,S+1.4)+.15,HD.home(e,n,u,R.y))continue;let M=Rt()<.62?f.lit:f.open,p=2.6+Z(0,.5),v,A=(T,C,O)=>{let N=Math.max(1,Math.floor(x/3.1)),B=Math.floor(Rt()*N);for(let F of[0,1])for(let z=0;z<N;z++){let j=-x/2+(z+.5)*x/N;if(F==0&&z==B&&!T)yr(f.open,R,x,w,0,j,0,1.15,2.05,st([3,4,5])),_&&(ze(f.conc,R,j-.75,-1.4,w/2,j+.75,-.02,w/2+.5,Ue("#b5a48c")),bs.push({f:R,x:j,w:w/2,L:x,W:w,t:c,o:n.o}));else if(O&&F==0&&!T)yr(M,R,x,w,0,j,0,2.2,2.3,6);else if(Rt()<.72&&(yr(Rt()<.7?M:f.open,R,x,w,F,j,C+.85,1.1,1.15,st([0,1,2])),_)){let G=F?-1:1,K=w/2;ze(f.conc,R,j-.72,C+2.06,G>0?K:-K-.34,j+.72,C+2.13,G>0?K+.34:-K,Ue("#d6cfc0")),ze(f.conc,R,j-.64,C+.78,G>0?K:-K-.1,j+.64,C+.85,G>0?K+.1:-K,Ue("#d6cfc0"))}}if(y&&w>4)for(let F of[2,3])Rt()<.6&&yr(M,R,x,w,F,Z(-w/5,w/5),C+.9,1,1.05,st([0,1,2]))};if(c==4){p=2+Z(0,.4);let T=Rt()<.5;ze(T?f.brick:f.wall,R,-x/2,-1.6,-w/2,x/2,p,w/2,T?Mi:st(Wd),.33,!1);let C=Rt()<.6?f.tin:f.tile,O=.3;C.quad(R.P(-x/2-O,p+.05,w/2+O),R.P(x/2+O,p+.05,w/2+O),R.P(x/2+O,p+.7,-w/2-O),R.P(-x/2-O,p+.7,-w/2-O),0,0,x*.3,w*.3,C==f.tin?st(Xd):st(Go)),yr(f.open,R,x,w,0,0,0,Math.min(1,x*.4),1.7,7),v=p+.8}else if(c<2){let T=Rt()<.3,C=T?Mi:st(Rt()<.35?Gd:Wd),O=T?f.brick:f.wall;ze(O,R,-x/2,-2,-w/2,x/2,p,w/2,C,.33,!1),T||ze(f.wall,R,-x/2-.03,-.2,-w/2-.03,x/2+.03,.7,w/2+.03,st([Ue("#8c5a3c"),Ue("#6f7f86"),Ue("#a4553c")]),.33,!1);let N=Math.min(w/2*.55,2.7),B=st(c?Xd:Go);ws(c?f.tin:f.tile,O,R,x,w,p,N,.55,B,C),A(0,0,!1);let F=()=>{for(let z=-x/2;z<=x/2+.1;z+=x/6)for(let j of[1,2.5]){let G=R.P(z,0,w/2+j);if(Sn(G[0],G[2])||Kr(G[0],G[2],.2,n.o))return!1}return!0};if(x>7&&Rt()<.7&&F()){n.o.porch=1;{let j=R.P(0,0,w/2+1.05);Xi({x:j[0],z:j[2],l:x,w:2.1,a:u,y:R.y+.02})}let z=2.1;(c?f.tin:f.tile).quad(R.P(-x/2-.3,p-1.05,w/2+z),R.P(x/2+.3,p-1.05,w/2+z),R.P(x/2+.3,p-.2,w/2),R.P(-x/2-.3,p-.2,w/2),0,0,x*.3,.7,B);for(let j=0;j<=Math.floor(x/2.8);j++)ze(f.conc,R,-x/2+.1+j*(x-.2)/Math.floor(x/2.8)-.07,-1,w/2+z-.25,-x/2+.1+j*(x-.2)/Math.floor(x/2.8)+.07,p-1,w/2+z-.11,Ue("#7a5238"));ze(f.conc,R,-x/2,-1.2,w/2,x/2,.02,w/2+z,Ue("#b98f6b"))}y&&Rt()<.1&&f.conc.quad(R.P(-1.6,p+N*.18+.12,w/2*.85),R.P(1.6,p+N*.18+.12,w/2*.85),R.P(1.6,p+N*.8+.12,w/2*.2),R.P(-1.6,p+N*.8+.12,w/2*.2),0,0,1,1,st(Yy)),v=p+N}else{let T=c>9?c-10:c-1,C=3.05,O=st(Gd),N=Rt()<.22,B=N?f.brick:f.wall,F=Rt()<.35;ze(B,R,-x/2,-2,-w/2,x/2,T*C,w/2,N?Mi:O,.33,!1);for(let K=0;K<T;K++)A(K,K*C,F),ze(f.conc,R,-x/2-.25,(K+1)*C-.14,-w/2-.25,x/2+.25,(K+1)*C,w/2+(Rt()<.5?1.1:.3),Ue("#d6cfc0"));v=T*C;let z=.85,j=N?Ue("#c9b8a4"):O,G=.14;if(ze(f.wall,R,-x/2,v,w/2-G,x/2,v+z,w/2,j),ze(f.wall,R,-x/2,v,-w/2,x/2,v+z,-w/2+G,j),ze(f.wall,R,-x/2,v,-w/2,-x/2+G,v+z,w/2,j),ze(f.wall,R,x/2-G,v,-w/2,x/2,v+z,w/2,j),y){if(Rt()<.6&&x>5&&(ze(f.conc,R,x/2-1.9,v,-w/2+.3,x/2-.5,v+.8,-w/2+1.6,Ue("#c9c2b4")),Tr(f.conc,R,x/2-1.2,v+.8,-w/2+.95,.55,.55,1.15,10,Ue("#1c1c1f"))),Rt()<.4)for(let K of[[-1,-1],[1,-1],[1,1],[-1,1]])for(let ie=0;ie<3;ie++)ze(f.conc,R,K[0]*(x/2-.15)+ie*.1-.1,v+z,K[1]*(w/2-.15),K[0]*(x/2-.15)+ie*.1-.06,v+z+1.1,K[1]*(w/2-.15)+.04,Ue("#6b3a24"));Rt()<.3&&ze(f.wall,R,-x/2+.3,v,-w/2+.3,-x/2+2.6,v+2.4,-w/2+2.4,O)}v+=z}$t({x:s,z:m,l:x,w,a:u,y0:R.y-3,y1:R.y+v,t:"house"})}for(let n of r.values())for(let s of i)if(n[s].p.length){let o=new $e(n[s].geo(),xr[s]);o.castShadow=s!="open"&&s!="lit",o.receiveShadow=!0,e.add(o)}}function tx(e,t){for(let r in t)if(t[r].p.length){let i=new $e(t[r].geo(),xr[r]);i.castShadow=i.receiveShadow=!0,e.add(i)}}var rx=()=>Object.fromEntries(["tile","tin","wall","brick","conc","open","lit","floor"].map(e=>[e,new rr]));function Si(e,t,r,i,a,n,s,o,l){n*=t.k,s*=t.k;let h=new $e(new jr(n,s),new ct({map:gc(o,l),roughness:.7,side:pt,emissive:"#fff",emissiveMap:gc(o,l),emissiveIntensity:.06}));return h.position.set(...t.P(r,i,a)),h.rotation.y=t.a+(l?.ry||0),e.add(h),h}var Rc=[];function Pc(e,t,r,i,a,n){let s=new $e(new Ht(.04,.06,a,6),new ct({color:"#d9d9d9",metalness:.6,roughness:.4}));s.position.set(t,r+a/2,i),s.castShadow=!0,e.add(s);let o=n=="bhagwa"?new jr(1.5,1,10,6):new jr(1.8,1.2,12,6);o.translate(n=="bhagwa"?.75:.9,0,0);let l=o.attributes.position;if(n=="bhagwa")for(let d=0;d<l.count;d++)l.setY(d,l.getY(d)*(1-l.getX(d)/1.5*.95));let h=n=="bhagwa"?null:gc("",{w:360,h:240,border:0,bg:"#fff"});if(h){let d=h.image.getContext("2d");d.fillStyle="#ff9933",d.fillRect(0,0,360,80),d.fillStyle="#138808",d.fillRect(0,160,360,80),d.strokeStyle="#000080",d.lineWidth=4,d.beginPath(),d.arc(180,120,34,0,7),d.stroke(),d.lineWidth=1.6;for(let u=0;u<24;u++)d.beginPath(),d.moveTo(180,120),d.lineTo(180+34*Math.cos(u*Math.PI/12),120+34*Math.sin(u*Math.PI/12)),d.stroke();h.needsUpdate=!0}let c=new $e(o,new ct({color:h?"#fff":"#ff7a1a",map:h,side:pt,roughness:.8}));c.position.set(t,r+a-.6,i),c.rotation.y=.6,c.castShadow=!0,e.add(c),Rc.push({p:l,b:l.array.slice()})}function ix(e,t,r,i,a,n,s){let o=Ue("#fbf3df");ze(e.conc,t,-r/2-.8,-2,-i/2-.8,r/2+.8,.35,i/2+.8,Ue("#b9a58a")),ze(e.wall,t,-r/2,.3,-i/2,r/2,a,i/2,o),ze(e.wall,t,-r/2-.35,a-.25,-i/2-.35,r/2+.35,a+.1,i/2+.35,n);for(let d of[-1,-.33,.33,1])for(let u of[-1,1])ze(e.wall,t,d*(r/2)-.22,.3,u*(i/2+.1)-.22,d*(r/2)+.22,a,u*(i/2+.1)+.22,n);let l=-i/2+s,h=s,c=a;for(let d=0;d<9;d++){let u=h*Math.pow(1-d/9.6,.72),m=h*.42;ze(e.wall,t,-u,c,l-u,u,c+m*.72,l+u,d%2?o:n),ze(e.wall,t,-u*1.05,c+m*.72,l-u*1.05,u*1.05,c+m,l+u*1.05,d%2?n:o),c+=m}return Tr(e.conc,t,0,c,l,h*.34,h*.4,.35,12,n),Tr(e.conc,t,0,c+.35,l,h*.3,.08,1,10,Ue("#e8b530")),{y:t.y+(c+1.3)*t.k,p:t.P(0,0,l)}}function shrineOf(t,r,k){let w=Ue("#f7f3e8"),c={muslim:Ue("#2f8f63"),christian:Ue("#a9432f"),sikh:Ue("#e2b43c"),buddhist:Ue("#e0a53a")}[k],dome=(x,y,z,R,col,n=7)=>{for(let q=0;q<n;q++){let a=q/n*1.45,b=(q+1)/n*1.45;Tr(t.conc,r,x,y+Math.sin(a)*R,z,Math.cos(a)*R,Math.cos(b)*R,(Math.sin(b)-Math.sin(a))*R,18,col,!1)}Tr(t.conc,r,x,y+R*.98,z,.07,.03,R*.42,8,Ue("#e8b530"))},tall=k=="christian"?5:4.6;ze(t.conc,r,-6,-2,-8,6,.25,8.4,Ue("#b9a58a")),ze(t.wall,r,-5,.2,-7,5,tall,7,w),yr(t.open,r,10,14,0,0,.25,1.9,2.6,4);for(let z of[-4.6,-1.5,1.6,4.7])yr(t.lit,r,10,14,2,z,1.2,1.1,1.9,0),yr(t.lit,r,10,14,3,z,1.2,1.1,1.9,0);if(k=="christian"){ws(t.tile,t.wall,new Lr(r.x,r.y,r.z,r.a+Math.PI/2,r.k),14,10,tall,3,.4,Go[2],w),ze(t.wall,r,-1.6,0,5.4,1.6,9.6,8,w);for(let q=0;q<8;q++)ze(t.conc,r,-1.7*(1-q/8),9.6+q*.4,6.7-1.5*(1-q/8),1.7*(1-q/8),10+q*.4,6.7+1.5*(1-q/8),c);return ze(t.conc,r,-.08,12.7,6.62,.08,14.4,6.78,w),ze(t.conc,r,-.5,13.6,6.62,.5,13.76,6.78,w),r.y+14}if(ze(t.wall,r,-5.3,tall-.1,-7.3,5.3,tall+.3,7.3,c),k=="buddhist"){for(let q=0;q<3;q++)ze(t.wall,r,-4+q,tall+.3+q*1.5,-4.6+q,4-q,tall+1.5+q*1.5,4.6-q,w),ze(t.conc,r,-4.5+q,tall+1.5+q*1.5,-5.1+q,4.5-q,tall+1.8+q*1.5,5.1-q,c);return dome(0,tall+4.8,0,1.5,c),r.y+tall+7.5}Tr(t.wall,r,0,tall+.3,-1,2.9,2.9,1,20,w),dome(0,tall+1.3,-1,2.95,k=="sikh"?c:w);for(let[x,z]of[[-4.4,6.3],[4.4,6.3],...k=="sikh"?[[-4.4,-6.3],[4.4,-6.3]]:[]]){let h=k=="muslim"?10:tall+1.6;Tr(t.wall,r,x,0,z,.62,.5,h,12,w),Tr(t.conc,r,x,h,z,.85,.85,.22,12,c),dome(x,h+.2,z,.62,c,5)}return r.y+tall+5}function ax(e){let t=rx(),r=(g,f,x,...v)=>{let w=v.pop(),S=new Lr(g,0,-f,x,v[0]||1);return S.y=bt(g,-f)+w,S},Q=PLACE.lm,i=Q.gp&&r(...Q.gp.at,.45);if(i){let g=Ue("#f7e2a0"),f=Ue("#b4502f");ze(t.conc,i,-9.6/2-1,-2,-8/2-.6,9.6/2+1,.1,8/2+3,Ue("#c3b196")),ze(t.wall,i,-9.6/2,0,-8/2,9.6/2,6.3,8/2,g),ze(t.wall,i,-9.6/2-.05,0,-8/2-.05,9.6/2+.05,.9,8/2+.05,f,.33,!1),ze(t.conc,i,-9.6/2-.4,3.1,-8/2-.3,9.6/2+.4,3.3,8/2+2.4,Ue("#efe6d2")),ze(t.conc,i,-9.6/2-.4,6.3,-8/2-.4,9.6/2+.4,6.5,8/2+.6,Ue("#efe6d2"));for(let w=0;w<5;w++){let S=-4.5+w*9/4;ze(t.wall,i,S-.16,0,8/2+1.9,S+.16,3.1,8/2+2.2,f)}for(let w=0;w<4;w++){let S=-3.3+w*2.7;yr(w==1?t.open:t.lit,i,9.6,8,0,S,w==1?0:1,1.2,w==1?2.2:1.2,w==1?4:0),yr(t.lit,i,9.6,8,0,S,4.2,1.2,1.3,1),yr(t.lit,i,9.6,8,1,S,4.2,1.2,1.3,1)}ws(t.tin,t.wall,i,9.6,8,6.5,1.5,.6,Ue("#8fb3c9"),g),Si(e,i,0,3.85,8/2+.07,7.6,1,Q.gp.sign,{bg:"#7a1f1f",fg:"#ffe9a8"});let x=i.P(-9.6/2-1.6,0,8/2+1.2);Pc(e,x[0],bt(x[0],x[2]),x[2],9,"tri"),$t({x:i.x,z:i.z,l:9.6*i.k,w:8*i.k,a:i.a,y0:i.y-3,y1:i.y+8*i.k,t:"the Grampanchayat"});{let w=i.P(0,0,1.2);Xi({x:w[0],z:w[2],l:11.6*i.k,w:11*i.k,a:i.a,y:i.y+.1})}Xt.push({id:"gp",name:Q.gp.name,en:Q.gp.en,x:i.x,z:i.z,y:i.y+15,r:90})}if(i=Q.ram&&r(...Q.ram.at,.3),i){let g=Id(e,t,i);Si(e,i,0,3.75,6.6,5.6,.8,Q.ram.sign,{bg:"#fff3cf",fg:"#a3261b"}),Pc(e,g.p[0]+1.1,g.y-2.6,g.p[2],4,"bhagwa"),Xt.push({id:"ram",name:Q.ram.name,en:Q.ram.en,x:i.x,z:i.z,y:g.y+5,r:80})}for(let q of Q.shrine||[]){i=r(...q.at,.3);let y12=i.y+(shrineOf(t,i,q.kind)-i.y)*i.k;Si(e,i,0,q.kind=="muslim"?4.55:3.45,7.35,5,.75,q.sign,{bg:{muslim:"#0f5b3c",christian:"#27466e",sikh:"#c26a10",buddhist:"#7a5a10"}[q.kind]}),$t({x:i.x,z:i.z,l:10.5*i.k,w:14.6*i.k,a:i.a,y0:i.y-3,y1:y12,t:"the building"}),Xt.push({id:q.id,name:q.name,en:q.en,x:i.x,z:i.z,y:y12+3,r:75})}for(let q of Q.spots||[]){i=r(...q.at.slice(0,3),0);for(let g of[-1.7,1.7])ze(t.conc,i,g-.06,-.4,-.06,g+.06,2.6,.06,Ue("#5f6a72"));for(let g of[0,Math.PI])Si(e,i,0,2.1,g?-.09:.09,3.9,.95,q.sign,{bg:"#1d4f7c",ry:g});Xt.push({id:q.id,name:q.name,en:q.en,x:i.x,z:i.z,y:i.y+5,r:70})}for(let q of Q.han){i=r(...q.at,.3);let g=ix(t,i,5.6,6.4,3.1,Ue("#e8641f"),1.6);Si(e,i,0,2.55,3.65,3.4,.55,q.sign,{bg:"#fff3cf",fg:"#c23a10"}),yr(t.lit,i,5.6,6.4,0,0,.35,1.5,1.9,4),Pc(e,g.p[0]+.6,g.y-1.6,g.p[2],3,"bhagwa"),$t({x:i.x,z:i.z,l:7*i.k,w:7.6*i.k,a:i.a,y0:i.y-3,y1:g.y,t:"the temple"}),PLACE.custom&&!Q.ram&&gs.push({x:i.P(0,0,4.6)[0],z:i.P(0,0,4.6)[2],r:2.2,label:"घंटा वाजवा",en:"Ring the bell",fn:F=>F.ring(.34)}),Xt.push({id:q.id,name:q.name,en:q.en,x:i.x,z:i.z,y:g.y+4,r:0})}if(i=Q.school&&r(...Q.school.at,.3),i){let g=Ue("#f3cf7c");ze(t.wall,i,-25/2,-2,-8/2,25/2,3.3,8/2,g,.33,!1),ze(t.wall,i,-25/2-.04,-.1,-8/2-.04,25/2+.04,1,8/2+.04,Ue("#2f6f78"),.33,!1),ws(t.tile,t.wall,i,25,8,3.3,2.2,.7,Go[2],g);for(let f=0;f<6;f++){let x=-10.3+f*4.1;yr(t.open,i,25,8,0,x-.9,0,1.1,2.1,3),yr(t.lit,i,25,8,0,x+.9,1,1.2,1.2,1),yr(t.lit,i,25,8,1,x,1,1.3,1.2,1)}t.tile.quad(i.P(-25/2-.4,2.2,8/2+2.4),i.P(25/2+.4,2.2,8/2+2.4),i.P(25/2+.4,3.1,8/2),i.P(-25/2-.4,3.1,8/2),0,0,7,.8,Go[2]);for(let f=0;f<=8;f++)ze(t.wall,i,-25/2+f*25/8-.1,-1,8/2+2.1,-25/2+f*25/8+.1,2.3,8/2+2.3,Ue("#fff4d8"));Si(e,i,0,4.15,8/2+.55,8,1,Q.school.sign,{bg:"#143f73"}),$t({x:i.x,z:i.z,l:26*i.k,w:10*i.k,a:i.a,y0:i.y-3,y1:i.y+5.6*i.k,t:"the school"}),Xt.push({id:"school",name:Q.school.name,en:Q.school.en,x:i.x,z:i.z,y:i.y+13,r:85})}if(i=Q.hall&&r(...Q.hall.at,.3),i){let g=Ue("#f2b8b4");ze(t.wall,i,-32/2,-2,-21.5/2,32/2,5,21.5/2,g,.33,!1),ws(t.tin,t.wall,i,32,21.5,5,3,.7,Ue("#e79a94"),g,.3);for(let x=0;x<7;x++)yr(t.lit,i,32,21.5,0,-13.5+x*4.5,1,1.6,2,0),yr(t.lit,i,32,21.5,1,-13.5+x*4.5,1,1.6,2,0);yr(t.lit,i,32,21.5,2,0,0,4,3.4,6);let f=Si(e,i,32/2+.75,5.4,0,11,1.4,Q.hall.sign,{bg:"#7a1552",fg:"#ffe27a",ry:Math.PI/2});$t({x:i.x,z:i.z,l:32*i.k,w:21.5*i.k,a:i.a,y0:i.y-3,y1:i.y+8,t:"the hall"}),Xt.push({id:"hall",name:Q.hall.name,en:Q.hall.en,x:i.x,z:i.z,y:i.y+16,r:110})}{let g=zt.hwy,f=0,x=1e9;g.forEach((M,p)=>{let v=Math.hypot(M[0]-Q.bus.near[0],M[1]-Q.bus.near[1]);v<x&&(x=v,f=p)}),f=Math.min(f,g.length-2);let w=g[f],S=g[f+1],P=Math.atan2(S[1]-w[1],S[0]-w[0]);i=new Lr(w[0],0,-w[1],P);let R=i.P(0,0,-7.6);i.x=R[0],i.z=R[2],i.y=bt(R[0],R[2])+.15,ze(t.wall,i,-3.2,0,-1.4,3.2,2.7,-1.2,Ue("#f6d27a"));for(let M of[-3.2,3])ze(t.wall,i,M,0,-1.4,M+.2,2.7,1.2,Ue("#f6d27a"));ze(t.conc,i,-3.6,2.7,-1.7,3.6,2.85,1.6,Ue("#d8d2c4")),ze(t.conc,i,-2.8,0,-1.1,2.8,.5,-.6,Ue("#a8a196")),Si(e,i,0,3.3,1.5,5.4,.8,Q.bus.sign,{bg:"#b3261e"}),Xt.push({id:"bus",name:Q.bus.name,en:Q.bus.en,x:i.x,z:i.z,y:i.y+9,r:85})}Q.tank&&(i=r(...Q.tank,0,0),Tr(t.wall,i,0,-1,0,3.1,3.1,3.6,22,Ue("#f2f0ea")),Tr(t.wall,i,0,2.6,0,3.3,3.2,.25,22,Ue("#7fb3d0")),$t({x:i.x,z:i.z,l:6,w:6,a:0,y0:i.y-1,y1:i.y+3,t:"the water tank"}));let a=Ho,n=-a.dz,s=a.dx,o=(g,f)=>[a.x+a.dx*g+n*f,a.z+a.dz*g+s*f],l=Math.atan2(-a.dz,a.dx),h=new rr,c=Ue("#f4efe2"),d=Ue("#e4622a");for(let g=a.s0;g<=a.s1;g+=17)for(let f of[-10.5,10.5]){let x=o(g,f),w=new Lr(x[0],bt(x[0],x[1]),x[1],l);ze(h,w,-.7,-.1,-.28,.7,.26,.28,Math.round((g-a.s0)/17)%2?d:c)}for(let g of[a.s0+6,a.s1-6])for(let f=-4;f<=4;f++)if(f){let x=o(g,f*1.75),w=new Lr(x[0],bt(x[0],x[1])+.02,x[1],l);h.quad(w.P(-4,.05,.5),w.P(4,.05,.5),w.P(4,.05,-.5),w.P(-4,.05,-.5),0,0,1,1,c)}let u=new $e(h.geo(),new ct({vertexColors:!0,roughness:.9}));u.receiveShadow=!0,e.add(u);let m=o(-8,-19);i=new Lr(m[0],bt(m[0],m[1]),m[1],l+Math.PI);for(let g of[-2.6,2.6])ze(t.conc,i,g-.1,-.4,-.1,g+.1,3.2,.1,Ue("#7a5238"));for(let g of[0,Math.PI])Si(e,i,0,2.5,g?-.13:.13,6.4,1.6,PLACE.stripSign,{bg:"#f7c51f",fg:"#1d2a4d",h:256,ry:g});m=o(-46,-27),i=new Lr(m[0],bt(m[0],m[1])+.1,m[1],l);{for(let g of[-13/2,13/2-.2])ze(t.tin,i,g,-1,-9/2,g+.2,3.6,9/2,Ue("#c9d6de"));ze(t.tin,i,-13/2,-1,-9/2,13/2,3.6,-9/2+.2,Ue("#c9d6de")),ws(t.tin,t.tin,i,13,9,3.6,1.7,.4,Ue("#e8c33a"),Ue("#c9d6de")),$t({x:i.x,z:i.z,l:13,w:9,a:l,y0:i.y-1,y1:i.y+5.3,t:"the hangar"})}m=o(38,20);let _=bt(m[0],m[1]);Tr(t.conc,new Lr(m[0],_,m[1],0),0,0,0,.07,.05,5.4,6,Ue("#e9e9e9"));let y=new At;for(let g=0;g<5;g++){let f=new $e(new Ht(.36-g*.05,.41-g*.05,.5,10,1,!0).rotateZ(-Math.PI/2),new ct({color:g%2?"#fff":"#ef5a24",side:pt}));f.position.x=.3+g*.5,f.castShadow=!0,y.add(f)}y.position.set(m[0],_+5.2,m[1]),y.rotation.set(0,.5,-.18),e.add(y),bi.push(g=>{y.rotation.y=.5+.16*Math.sin(g*.7),y.rotation.z=-.2+.07*Math.sin(g*2.1)}),Xt.push({id:"strip",name:PLACE.t("धावपट्टी"),en:"Airstrip and yellow plane",x:a.x,z:a.z,y:bt(a.x,a.z)+14,r:0}),tx(e,t)}var Cc=(e,t)=>(e.customProgramCacheKey=()=>"sway"+t,e.onBeforeCompile=r=>{r.uniforms.uT=Kt.time,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17; float hh=max(position.y-1.,0.)*${t}; transformed.x+=sin(uT*1.3+ph)*hh; transformed.z+=cos(uT*1.1+ph*1.3)*hh;
#endif`)},e);function na(e,t,r,i,a){let n=new rr;for(let s=0;s<e;s++){let o=s*2.39996,l=1-2*(s+.5)/e,h=Math.sqrt(1-l*l),c=Z(.62,.95),d=[Math.cos(o)*h*t*c,i+l*r*c,Math.sin(o)*h*t*c],u=a*Z(.8,1.2),m=new V(Z(-1,1),Z(-1,1),Z(-1,1)).normalize(),_=new V(d[0]+Z(-.5,.5),d[1]-i+Z(0,1),d[2]+Z(-.5,.5)).normalize(),y=new V().crossVectors(_,m).normalize(),g=new V().crossVectors(_,y),f=(P,R)=>[d[0]+(y.x*P+g.x*R)*u,d[1]+(y.y*P+g.y*R)*u,d[2]+(y.z*P+g.z*R)*u],x=.62+.38*(l*.5+.5),w=n.n.length;n.quad(f(-1,-1),f(1,-1),f(1,1),f(-1,1),0,0,1,1,new et(x,x,x));let S=new V(d[0]/t,(d[1]-i)/r+.35,d[2]/t).normalize();for(let P=w;P<n.n.length;P+=3)n.n[P]=S.x,n.n[P+1]=S.y,n.n[P+2]=S.z}return n}var sa=(e,t,r,i=6,a=0)=>{let n=new rr,s=4;for(let o=0;o<s;o++)for(let l=0;l<i;l++){let h=(c,d)=>{let u=l+d,m=c/s,_=t+(r-t)*m;return[Math.cos(u/i*6.2832)*_+a*m*m,e*m-.3,Math.sin(u/i*6.2832)*_]};n.quad(h(o,1),h(o,0),h(o+1,0),h(o+1,1),0,0,1,1,Mi)}return n.geo()},Yd=[];function nx(e,t){t=t.filter(q=>!TN.cut(q[0],-q[1]));let r=x=>Cc(new ct({map:x,vertexColors:!0,alphaTest:.42,side:pt,roughness:.9,envMapIntensity:.5}),".012"),i=new hs({color:"#6d5342"}),a=new hs({color:"#8f7a62"}),n=r(ut.leaf),s=r(ut.bush),o=r(ut.frond),l=x=>{let w=new rr,S=9.4;for(let P=0;P<x;P++){let R=P/x*6.2832+Z(-.15,.15),M=Z(3,3.8),p=Z(-.1,.75),v=Math.cos(R),A=Math.sin(R),T=.72,C;for(let O=0;O<=3;O++){let N=O/3,B=M*N,F=S+Math.sin(p)*B-N*N*1.9,z=B*Math.cos(p)+1,j=[v*z+0,F,A*z],G=T*(1-N*.35),K=[[j[0]-A*G,F-.25,j[2]+v*G],j,[j[0]+A*G,F-.25,j[2]-v*G]];C&&(w.quad(C.q[0],C.q[1],K[1],K[0],0,C.t,.5,N,Mi),w.quad(C.q[1],C.q[2],K[2],K[1],.5,C.t,1,N,Mi)),C={q:K,t:N}}}return w.geo()},h=[{hi:[[sa(3.4,.24,.13),i],[na(58,3.25,2.5,4.5,1.3).geo(),n]],lo:[[na(15,2.8,2.15,4.4,2.2).geo(),n]]},{hi:[[sa(9.8,.19,.11,6,1),a],[l(15),o]],lo:[[sa(9.8,.16,.1,3,1),a],[l(8),o]]},{hi:[[na(20,1.35,.95,.75,.72).geo(),s]],lo:[[na(7,1.2,.8,.7,1.1).geo(),s]]},{hi:[[sa(5,.17,.08),i],[na(40,1.7,3.7,6.6,.95).geo(),n]],lo:[[na(12,1.5,3.3,6.2,1.6).geo(),n]]}],c=new Map,d=400;for(let[x,w,S,P]of t){let R=Math.floor((x+2e3)/d)+","+Math.floor((2e3-w)/d)+","+S;(c.get(R)||c.set(R,[]).get(R)).push([x,-w,P]),S!=2&&$t({x,z:-w,rad:[1.7,.5,0,1][S]*P,y0:-9,y1:bt(x,-w)+[6.4,10,0,9.4][S]*P,t:"a tree"})}let u=new wt,m=new vr,_=new V(0,1,0),y=new V,g=new V,f=new et;for(let[x,w]of c){let[S,P,R]=x.split(",").map(Number),M=w.map(([A,T,C])=>(m.setFromAxisAngle(_,Z(0,6.28)),u.compose(y.set(A,bt(A,T),T),m,g.set(C*Z(.9,1.12),C*Z(.85,1.2),C*Z(.9,1.12))).clone())),p=w.map(()=>f.setHSL(Z(.17,.3),Z(.12,.4),Z(.8,1))&&Rt());M.forEach((N,B)=>{const e3=N.elements;FL.tree(R,e3[12],e3[14],e3[13],Math.atan2(e3[8],e3[0]),Math.hypot(e3[0],e3[1],e3[2]),e3[5],p[B])})}}function Jd(e,t){let r=[330,480,640][t];for(let i of Yd){let a=Math.hypot(Math.max(Math.abs(e.x-i.x)-200,0),Math.max(Math.abs(e.z-i.z)-200,0)),n=a<r*(i.t==2?.5:1),s=!n&&a<(i.t==2?1500:4200);for(let o of i.hi)o.visible=n;for(let o of i.lo)o.visible=s}}var Kd,jo;function sx(e,t){Kd={geometry:{},userData:{max:1}},jo={geometry:{},userData:{max:1}},FL.fields(e,t)}var qo=e=>{jo.visible=e};function $d(e,t,r,i,a,n,s){t.minFilter=t.magFilter=hr,t.generateMipmaps=!1,t.flipY=!1,t.colorSpace=Di;let o=new Fh(Yr.h,Yr.n,Yr.n,Is,Wr);o.needsUpdate=!0;let l=new rr;for(let y=0;y<6;y++){let g=y*1.05+Z(-.3,.3),f=Z(.05,.5),x=Math.cos(g*2.1)*f,w=Math.sin(g*2.1)*f,S=Math.cos(g),P=Math.sin(g),R=Z(.25,.5),M=.055,p=Z(.75,1.1),v=(A,T)=>[x+S*R*A*A-P*M*T*(1.1-A),p*A*(1-.18*A*A),w+P*R*A*A+S*M*T*(1.1-A)];for(let A=0;A<2;A++){let T=new et().setScalar(.45+.5*(A+.5)/2);l.quad(v(A/2,-1),v(A/2,1),v((A+1)/2,1),v((A+1)/2,-1),0,0,1,1,T)}}let h=l.geo(),c=new Eg;for(let y of["position","normal","uv","color"])c.setAttribute(y,h.attributes[y]);let d=c.attributes.normal;for(let y=0;y<d.count;y++)d.setXYZ(y,d.getX(y)*.3,.95,d.getZ(y)*.3);let u=[];for(let y=0;y<r/2;y++)for(let g=-y;g<=y;g++)for(let f=-y;f<=y;f++)Math.max(Math.abs(g),Math.abs(f))==y&&g*g+f*f<r*r/4&&u.push(g,f);c.setAttribute("cell",new zh(new Float32Array(u),2)),c.instanceCount=u.length/2;let m=new hs({vertexColors:!0,side:pt});m.onBeforeCompile=y=>{Object.assign(y.uniforms,{uT:Kt.time,uC:Kt.cam,tC:{value:t},tH:{value:o}}),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 cell; uniform float uT; uniform vec3 uC; uniform sampler2D tC; uniform highp sampler2D tH;
      float hh(ivec2 p){return texelFetch(tH,clamp(p,ivec2(0),ivec2(400)),0).r;}
      float gh(vec2 w){vec2 u=vec2(w.x+2000.,2000.-w.y)/10.; ivec2 i=ivec2(floor(u)); vec2 f=fract(u); float a=hh(i),d=hh(i+ivec2(1,1)); if(f.x>f.y){float b=hh(i+ivec2(1,0)); return a+f.x*(b-a)+f.y*(d-b);} float e=hh(i+ivec2(0,1)); return a+f.y*(e-a)+f.x*(d-e);}
      float rn(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}`).replace("#include <color_vertex>",`#include <color_vertex>
      float SP=${i.toFixed(2)}; vec2 id=cell+floor(uC.xz/SP); vec2 wp=(id+vec2(rn(id),rn(id+7.7)))*SP; vec4 cr=texture2D(tC,(wp+2000.)/4000.); float ca=cr.r, gr=cr.g; float r1=rn(id+3.1); float dist=length(wp-uC.xz);
      float isC=step(.15,ca); float sz=isC>.5?ca*2.7*(.8+.4*r1):(r1<gr*1.1?.16+.34*rn(id+1.7):0.); ${s?"if(isC>.5) sz*=step(r1,.42)*(.75+.6*rn(id+9.)); else sz=(rn(id+2.2)<gr*1.25)?.06+.2*rn(id+1.7)*rn(id+4.):0.;":""} sz*=1.-smoothstep(${a.toFixed(1)},${n.toFixed(1)},dist); if(max(abs(wp.x),abs(wp.y))>1990.) sz=0.;
      vColor.rgb*=isC>.5?mix(vec3(.30,.46,.12),vec3(.47,.58,.20),r1):mix(vec3(.62,.50,.27),vec3(.42,.42,.18),rn(id+5.));`).replace("#include <begin_vertex>",`float an=r1*6.28; mat2 ro=mat2(cos(an),sin(an),-sin(an),cos(an)); vec3 lp=position; lp.xz=ro*lp.xz; float wide=isC>.5?.85:${s?"(.12+sz*1.1)":".55"}; vec3 transformed=vec3(lp.x*wide*(sz>0.?1.:0.),lp.y*sz,lp.z*wide*(sz>0.?1.:0.)); float bend=lp.y*lp.y*(isC>.5?.22:.05); transformed.x+=sin(uT*1.7+wp.x*.15+wp.y*.1)*bend; transformed+=vec3(wp.x,sz>0.?gh(wp)-.05:-50.,wp.y);`)},m.customProgramCacheKey=()=>"ring"+i;let _=new $e(c,m);return _.frustumCulled=!1,_.receiveShadow=!0,e.add(_),_.userData.max=c.instanceCount,_}var Lc=e=>{for(let t of[Kd,jo])t.geometry.instanceCount=Math.floor(t.userData.max*e)},bi=[];function ox(e,t){let r=new rr,i=Ue("#9aa3a8"),a=24,n=[],s=[],o=(_,y,g=.05)=>{let f=new V(..._),x=new V(...y).sub(f),w=new V(x.z,0,-x.x);w.length()<.01&&w.set(1,0,0),w.normalize().multiplyScalar(g);let S=new V().crossVectors(x,w).normalize().multiplyScalar(g),P=f.clone().add(x),R=(M,p,v)=>[M.x+w.x*p+S.x*v,M.y+w.y*p+S.y*v,M.z+w.z*p+S.z*v];r.quad(R(f,-1,0),R(f,1,0),R(P,1,0),R(P,-1,0),0,0,1,1,i),r.quad(R(f,0,-1),R(f,0,1),R(P,0,1),R(P,0,-1),0,0,1,1,i)},l=_=>2.3*(1-_/30)+.1,h=[0,4.5,8.5,12,15,18,21,24];for(let _=0;_<h.length-1;_++){let y=l(h[_]),g=l(h[_+1]),f=h[_],x=h[_+1];for(let[w,S]of[[1,1],[1,-1],[-1,-1],[-1,1]])o([w*y,f,S*y],[w*g,x,S*g],.08);for(let w of[-1,1])o([-y,f,w*y],[g,x,w*g]),o([y,f,w*y],[-g,x,w*g]),o([w*y,f,-y],[w*g,x,g]),o([w*y,f,y],[w*g,x,-g])}for(let[_,y]of[[16,3.6],[19.5,3],[23,2.4]])for(let g of[-1,1])o([0,_,0],[g*y,_,0],.08),o([0,_+1.1,0],[g*y,_,0]),o([g*y,_,0],[g*y,_-1.2,0],.09);for(let _ of t)if(_.k=="power"){let y;_.p.forEach(([g,f],x)=>{let w=_.p[Math.min(x+1,_.p.length-1)],S=_.p[Math.max(x-1,0)],P=Math.atan2(w[1]-S[1],w[0]-S[0])+Math.PI/2,R=bt(g,-f);n.push([g,R,-f,P]),$t({x:g,z:-f,rad:1.6,y0:R-2,y1:R+a,t:"a pylon"});let M=[[-3.6,14.8],[3.6,14.8],[-3,18.3],[3,18.3],[-2.4,21.8],[2.4,21.8],[0,24]].map(([p,v])=>new V(g+Math.cos(P)*p,R+v,-f-Math.sin(P)*p));y&&M.forEach((p,v)=>{let A;for(let T=0;T<=12;T++){let C=y[v].clone().lerp(p,T/12);C.y-=y[v].distanceTo(p)*.032*4*(T/12)*(1-T/12),A&&(s.push(A.x,A.y,A.z,C.x,C.y,C.z),Math.abs(C.x)<1300&&Math.abs(C.z)<1300&&wc.push([A,C])),A=C}}),y=M})}let c=new cn(r.geo(),new ct({vertexColors:!0,side:pt,metalness:.5,roughness:.5}),n.length),d=new vr,u=new wt;n.forEach(([_,y,g,f],x)=>c.setMatrixAt(x,u.compose(new V(_,y-.3,g),d.setFromAxisAngle(new V(0,1,0),f),new V(1,1,1)))),c.computeBoundingSphere(),c.castShadow=!0,e.add(c);let m=new St;m.setAttribute("position",new He(s,3)),e.add(new Vh(m,new _o({color:"#50575c",transparent:!0,opacity:.5})))}var Yo,Nc,Jo;function lx(e,t){let r=new rr,i=[],a=[],n=Ue("#a9a294"),s=(m,_,y,g)=>{let f;for(let x=0;x<m.length;x+=_){let w=m[x];if(Math.hypot(w[0]-(PLACE.custom?40:0),w[1]+(PLACE.custom?0:60))>g||Ia(w[0],-w[1])){f=null;continue}let S=m[Math.min(x+1,m.length-1)],P=m[Math.max(x-1,0)],R=Math.atan2(S[1]-P[1],S[0]-P[0]),M=new Lr(w[0],0,-w[1],R),p=M.P(0,0,y);M.x=p[0],M.z=p[2],M.y=bt(p[0],p[2]),Tr(r,M,0,-.4,0,.11,.08,7.2,6,n),ze(r,M,-.06,6,y>0?-1.5:0,.06,6.1,y>0?0:1.5,n),ze(r,M,-.7,6.5,-.05,.7,6.6,.05,n);let v=M.P(0,5.9,y>0?-1.5:1.5);i.push(...v);let A=[M.P(-.6,6.7,0),M.P(.6,6.7,0)];if(f)for(let T=0;T<2;T++)for(let C=0;C<6;C++)for(let O of[C,C+1])a.push(...f[T].map((N,B)=>N+(A[T][B]-N)*O/6-(B==1?1.6*O/6*(1-O/6)*1.4:0)));f=A}};for(let m of zt.lane)s(m,11,2.7,330);s(zt.hwy,9,5.4,420);for(let m of zt.ter)s(m,11,3.4,260);let o=new $e(r.geo(),new ct({vertexColors:!0,roughness:.9}));o.castShadow=!0,e.add(o);let l=new St;l.setAttribute("position",new He(a,3)),e.add(new Vh(l,new _o({color:"#33302c",transparent:!0,opacity:.6})));let h=(m,_,y)=>{let g=new St;g.setAttribute("position",new He(m,3));let f=new Hh({map:ut.glow,size:_,color:y,transparent:!0,depthWrite:!1,blending:Ni,opacity:0}),x=new uu(g,f);return x.frustumCulled=!1,e.add(x),f};Yo=h(i,13,"#ffd08a"),Jo=new oi({map:ut.glow,color:"#ffab4a",transparent:!0,depthWrite:!1,blending:Ni,opacity:0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});{let m=i.length/3,_=new cn(new jr(24,24).rotateX(-Math.PI/2),Jo,m),y=new wt,g=new vr,f=new V(0,1,0),x=new V;for(let w=0;w<m;w++){let S=i[w*3],P=i[w*3+2];x.set(bt(S-6,P)-bt(S+6,P),12,bt(S,P-6)-bt(S,P+6)).normalize(),_.setMatrixAt(w,y.compose(new V(S,bt(S,P)+.5,P),g.setFromUnitVectors(f,x),new V(1,1,1)))}_.computeBoundingSphere(),e.add(_)}let c=Ho,d=[];for(let m=c.s0;m<=c.s1;m+=17)for(let _ of[-10.5,10.5]){let y=c.x+c.dx*m-c.dz*_,g=c.z+c.dz*m+c.dx*_;d.push(y,bt(y,g)+.5,g)}Nc=h(d,5,"#ffb03a");let u=[];for(let m of xs.buildings)Rt()<.3&&Math.hypot(m[0],m[1])>350&&u.push(m[0],bt(m[0],-m[1])+2.4,-m[1]);Uc=h(u,7,"#ffc070")}var Uc;function hx(e,t){let r=(p,v,A,T,C,O,N=[1,1,1],B=[0,0,0])=>{let F=v.clone().toNonIndexed().applyMatrix4(new wt().compose(new V(T,C,O),new vr().setFromEuler(new mi(...B)),new V(...N))),z=F.attributes.position.array,j=F.attributes.normal.array,G=F.attributes.uv.array;for(let ie of z)p.p.push(ie);for(let ie of j)p.n.push(ie);for(let ie of G)p.u.push(ie);let K=Ue(A);for(let ie=0;ie<z.length/3;ie++)p.c.push(K.r,K.g,K.b)},i=new Gi(1,1,1),a=new qr(1,8,6),n=new Ht(1,1,1,10),s=new gu(1,1,9),o=new ct({vertexColors:!0,roughness:.75}),l=new ct({vertexColors:!0,roughness:.35,metalness:.15}),h=(p,v=o)=>{let A=new rr;return p(A),{g:A.geo(),mt:v}},c=(p,v,A,T,C=.22)=>{r(p,n,"#1b1b1d",v,T,A,[T,C,T],[Math.PI/2,0,0]),r(p,n,"#b8b8b8",v,T,A,[T*.5,C+.03,T*.5],[Math.PI/2,0,0])},d=h(p=>{r(p,i,"#c9271f",0,1.55,0,[10,1.5,2.4]),r(p,i,"#f3ead8",0,2.95,0,[10,.28,2.4]),r(p,i,"#22303a",0,2.5,0,[9.8,.75,2.42]),r(p,i,"#c9271f",0,3.15,0,[9.7,.15,2.2]),r(p,i,"#f3ead8",0,1.35,0,[10.02,.2,2.43]),r(p,i,"#fff3c0",5.01,1.1,.8,[.05,.25,.35]),r(p,i,"#fff3c0",5.01,1.1,-.8,[.05,.25,.35]);for(let v=-4;v<=4;v++)r(p,i,"#c9271f",v*1.08,2.5,0,[.1,.75,2.45]);for(let v of[3.3,-3])for(let A of[1.1,-1.1])c(p,v,A,.5,.3)},l),u=h(p=>{r(p,i,"#d8301f",.7,1.15,0,[1.9,.65,.7]),r(p,i,"#2b2b2b",-.7,1,0,[1,.5,.9]),r(p,i,"#d8301f",-.75,1.45,.75,[1.1,.1,.4]),r(p,i,"#d8301f",-.75,1.45,-.75,[1.1,.1,.4]),r(p,a,"#f2efe6",-.7,1.95,0,[.28,.42,.28]),r(p,a,"#8a5a3c",-.7,2.5,0,[.15,.18,.15]),r(p,a,"#f6f1e4",-.7,2.63,0,[.2,.1,.2]),c(p,-.75,.75,.78,.35),c(p,-.75,-.75,.78,.35),c(p,1.35,.6,.4),c(p,1.35,-.6,.4),r(p,i,"#3b6aa0",-4.2,1.2,0,[4.4,.6,2.1]),c(p,-4.2,1,.55,.3),c(p,-4.2,-1,.55,.3);for(let v=0;v<26;v++)r(p,i,st(["#6f8f3a","#8aa24a","#a7a35a","#5d7d30"]),-4.2+Z(-.4,.4),1.55+v%9*.13,-.95+(v/9|0)*.8+Z(-.2,.2),[4.8,.12,.3],[0,Z(-.08,.08),Z(-.05,.05)])}),m=p=>h(v=>{r(v,i,p,0,.72,0,[3.9,.55,1.65]),r(v,i,"#27333b",-.15,1.2,0,[2.1,.5,1.5]),r(v,i,p,-.15,1.47,0,[1.9,.07,1.5]),r(v,i,"#fff3c0",1.96,.78,.6,[.04,.18,.3]),r(v,i,"#fff3c0",1.96,.78,-.6,[.04,.18,.3]);for(let A of[1.2,-1.25])for(let T of[.75,-.75])c(v,A,T,.32)},l),_=(p,v)=>h(A=>{c(A,.65,0,.31,.1),c(A,-.65,0,.31,.1),r(A,i,p,0,.75,0,[1.1,.28,.22]),r(A,i,"#222",-.3,.95,0,[.8,.12,.26]),r(A,i,v,-.15,1.35,0,[.3,.65,.42]),r(A,a,"#8a5a3c",-.1,1.82,0,[.14,.17,.14]),r(A,a,"#1f1f22",-.12,1.88,0,[.16,.15,.16]),r(A,i,v,.2,1.4,0,[.6,.1,.5],[0,0,-.35])}),y=h(p=>{r(p,i,"#f4c21f",1.6,1.25,0,[1.3,1.5,1.7]),r(p,i,"#22303a",2.1,1.6,0,[.35,.6,1.6]),r(p,i,"#e8e2d2",-.7,1.15,0,[3.3,.6,1.8]),r(p,i,"#7d9a3f",-.7,1.7,0,[3,.6,1.6]);for(let v of[1.6,-1.5])for(let A of[.75,-.75])c(p,v,A,.36)},l),g=[],f=(p,v,A,T,C)=>{if(!v||v.length<4)return;if(!p){Z(0,1);return}let O=new $e(p.g,p.mt);for(let q of p.extra||[]){let w3=new $e(q.g,q.mt);O.add(w3),HD.lod(w3,q.g,q.lo,45,O.position)}p.lo&&HD.lod(O,p.g,p.lo,45),O.castShadow=O.receiveShadow=!0,e.add(O);let N=v.length,B=Z(0,N*4),F=C,z=new ao(new Yn({map:ut.glow,color:"#fff0c8",transparent:!0,opacity:0,depthWrite:!1,blending:Ni}));z.scale.set(5,5,1),e.add(z),g.push(z),bi.push((j,G)=>{{let dt=tr.on?Math.hypot(tr.x-O.position.x,tr.z-O.position.z):99,ne=(tr.x-O.position.x)*Math.cos(O.rotation.y)-(tr.z-O.position.z)*Math.sin(O.rotation.y);O.userData.v=(O.userData.v??1)+((dt<11&&ne>0&&dt<ne+3.2?0:1)-(O.userData.v??1))*Math.min(1,G*4)}B+=T*F*G*O.userData.v;let K=(N-2)*4;B>K&&(B=K,F=-1),B<0&&(B=0,F=1);let ie=Math.min(Math.floor(B/4),N-2),we=B/4-ie,Ae=v[ie],Ke=v[ie+1],Ze=Ke[0]-Ae[0],de=Ke[1]-Ae[1],ve=Math.hypot(Ze,de)||1,xe=Ae[0]+Ze*we+de/ve*A*F,Ve=Ae[1]+de*we-Ze/ve*A*F,Qe=(PLACE.custom?Math.max(bt(xe,-Ve),Br(xe,-Ve)):bt(xe,-Ve))+.2;O.position.set(xe,Qe,-Ve);let Ce=Math.atan2(de*F,Ze*F);O.rotation.y=Ce,z.position.set(xe+Math.cos(Ce)*3,Qe+1.1,-Ve-Math.sin(Ce)*3),z.material.opacity=Kt.night.value*.9})},x=zt.hwy;d=HD.traffic("bus"),u=null,m=c3=>HD.traffic("car",c3);let rn2=0;_=c3=>c3=="#8a1c1c"||rn2++%2?null:HD.traffic("car",["#8fa9bd","#7d2f2a","#d8d2c4"][(rn2>>1)%3]),f(d,x,-1.9,13,1),f(d,x,-1.9,12,-1),f(u,x,-1.9,5.5,1),f(m("#d9a520"),x,-1.9,11,-1),f(m("#e9e9ec"),x,-1.9,16,1),f(m("#5c6066"),x,-1.9,15,-1),f(m("#7a1f2a"),x,-1.9,14,1),f(_("#b01919","#dfe7ef"),x,-2.4,13,-1),f(_("#222","#c46a2a"),x,-2.4,12,1);for(let p of zt.ter.slice(0,4))f(_("#1d3c78","#efe3c8"),p,-1,9,1);f(u,zt.ter.slice().sort((p,v)=>v.length-p.length)[1],-1,4,1);for(let p of zt.lane.filter(v=>Math.hypot(v[0][0],v[0][1])<260).slice(0,9))f(_("#8a1c1c","#5b7fa8"),p,-.6,5,1);let w=new St;w.setAttribute("position",new He([0,0,-.5,0,0,.35,0,0,0,0,0,-.25,0,0,.25,1,0,.05,0,0,.25,0,0,-.25,-1,0,.05],3));let S=new oi({color:"#ffffff",side:pt}),P=[];for(let p=0;p<3;p++)for(let v=0;v<11;v++){let A=w.clone(),T=new $e(A,S);T.scale.setScalar(.8),e.add(T),P.push({b:T,f:p,i:v,g:A})}let R=[[-40,420,170,34],[430,520,210,42],[-300,-120,190,62]];bi.push(p=>{S.color.setScalar(1-.85*Kt.night.value);for(let{b:v,f:A,i:T,g:C}of P){let[O,N,B,F]=R[A],z=Math.ceil(T/2),j=T%2?1:-1,G=p*.05*(A%2?-1:1)+A*2-z*.022*(A%2?-1:1),K=B+j*z*2.6;v.position.set(O+Math.cos(G)*K,F+Math.sin(p*.3+A)*5+Math.sin(p+T)*.5,N+Math.sin(G)*K),v.rotation.y=-G+(A%2?0:Math.PI);let ie=Math.sin(p*6+T*.7)*.55,we=C.attributes.position;we.setY(5,ie),we.setY(8,ie),we.needsUpdate=!0}});let M=[];for(let p=0;p<9;p++){let v=st(xs.buildings.filter(A=>Math.hypot(A[0],A[1])<260))||[0,0];for(let A=0;A<6;A++){let T=new ao(new Yn({map:ut.puff,transparent:!0,depthWrite:!1,opacity:.2,color:"#d9d6d0"}));e.add(T),M.push({s:T,x:v[0],z:-v[1],y:bt(v[0],-v[1])+4.4,k:A/6+p*.13})}}bi.push(p=>{for(let{s:v,x:A,y:T,z:C,k:O}of M){let N=(p*.07+O)%1;v.position.set(A+N*9,T+N*17,C+Math.sin(N*5+A)*1.3),v.scale.setScalar(1+N*6.5),v.material.opacity=.26*(1-N)*(1-.6*Kt.night.value)}})}function Zd(e,t){Kt.time.value=e;for(let r of bi)r(e,t);for(let r of Rc){let i=r.p.array,a=r.b;for(let n=0;n<i.length;n+=3){let s=a[n];i[n+2]=Math.sin(s*3.2-e*6)*.13*s,i[n+1]=a[n+1]-s*s*.06}r.p.needsUpdate=!0}}var _t=(e,t,r)=>new V(e,t,r),Qd="#f5b80e",Dc="#16213f";function cx(){let e=new At,t=new At,r=new At,i=new At;e.add(t,r,i);let a=Wt(512,512,(D,Y,q)=>{D.fillStyle="#fff",D.fillRect(0,0,Y,q);for(let L=0;L<9e3;L++)D.fillStyle=`rgba(90,50,0,${Math.random()*.05})`,D.fillRect(Math.random()*Y,Math.random()*q,1+Math.random()*3,1)}),n=Wt(1024,256,(D,Y,q)=>{D.fillStyle="#fff",D.fillRect(0,0,Y,q);for(let L=0;L<26;L++){let he=(L+.5)*Y/26,ue=D.createLinearGradient(he-16,0,he+16,0);ue.addColorStop(0,"rgba(120,70,0,.0)"),ue.addColorStop(.3,"rgba(120,70,0,.26)"),ue.addColorStop(.5,"rgba(255,255,230,.5)"),ue.addColorStop(.7,"rgba(120,70,0,.26)"),ue.addColorStop(1,"rgba(120,70,0,0)"),D.fillStyle=ue,D.fillRect(he-16,0,32,q)}}),s={fab:new ct({color:Qd,map:a,roughness:.55,side:pt}),wing:new ct({color:Qd,map:n,roughness:.55,side:pt}),cowl:new Iu({color:"#f2ac05",roughness:.28,metalness:.25,clearcoat:.8,clearcoatRoughness:.2,side:pt}),navy:new ct({color:Dc,roughness:.4,metalness:.2}),wood:new ct({color:"#5a2415",roughness:.4}),prop:new ct({color:"#7a3f1c",roughness:.3}),steel:new ct({color:"#c3c9ce",metalness:.95,roughness:.22}),dark:new ct({color:"#23262a",metalness:.6,roughness:.45}),cop:new ct({color:"#c8703a",metalness:.95,roughness:.28}),rub:new ct({color:"#17171a",roughness:.9}),leather:new ct({color:"#4a2a18",roughness:.65}),wire:new ct({color:"#30343a",metalness:.8,roughness:.3}),glass:new Iu({color:"#dff0f5",transparent:!0,opacity:.16,roughness:.05,side:pt,depthWrite:!1}),inner:new ct({color:"#8a6a3c",roughness:.85,side:pt})},o=(D,Y,q=t)=>{let L=new $e(D,Y);return L.castShadow=L.receiveShadow=!0,q.add(L),L},l=(D,Y,q,L,he=t,ue=8,pe=1)=>{let E=Y.clone().sub(D),b=o(new Ht(q,q,E.length(),ue),L,he);return b.scale.x=pe,b.position.copy(D).addScaledVector(E,.5),b.quaternion.setFromUnitVectors(_t(0,1,0),E.normalize()),b},h=(D,Y,q=.11,L=.035,he=s.wood,ue=t)=>{let pe=Y.clone().sub(D),E=pe.length(),b=pe.clone().normalize(),k=_t(0,0,1).addScaledVector(b,-b.z).normalize(),J=new V().crossVectors(b,k),le=o(new Ht(1,1,E,10),he,ue);return le.scale.set(L,1,q),le.position.copy(D).addScaledVector(pe,.5),le.quaternion.setFromRotationMatrix(new wt().makeBasis(J,b,k)),le},c=[[-1.75,.54,.54,-.54,2],[-1.2,.55,.55,-.56,2.3],[-.5,.5,.56,-.6,3],[.3,.47,.56,-.6,3.4],[1.3,.45,.54,-.56,3.4],[2.3,.34,.43,-.4,3],[3.3,.2,.32,-.18,2.6],[4.25,.06,.24,.02,2.2]],d=D=>{let Y=0;for(;Y<c.length-2&&D>c[Y+1][0];)Y++;let q=c[Y],L=c[Y+1],he=Math.min(1,Math.max(0,(D-q[0])/(L[0]-q[0]))),ue=he*he*(3-2*he)*.35+he*.65;return q.map((pe,E)=>pe+(L[E]-pe)*ue)},u=(D,Y,q=0)=>{let[,L,he,ue,pe]=d(D),E=Math.cos(Y),b=Math.sin(Y),k=2/pe,J=Math.sign(E)*Math.pow(Math.abs(E),k)*L,le=Math.sign(b)*Math.pow(Math.abs(b),k);return[J+E*q,(he+ue)/2+le*(he-ue)/2+b*q,D]},m=(D,Y,q,L,he,ue,pe=0,E)=>{let b=[],k=[],J=[];for(let _e=0;_e<=he;_e++)for(let be=0;be<=ue;be++){let Q=D+(Y-D)*_e/he,Ee=q+(L-q)*be/ue;b.push(...u(Q,Ee,pe)),k.push(_e/he,be/ue)}for(let _e=0;_e<he;_e++)for(let be=0;be<ue;be++){let Q=D+(Y-D)*(_e+.5)/he,Ee=q+(L-q)*(be+.5)/ue;if(E&&E(Q,Ee))continue;let Re=_e*(ue+1)+be,Oe=Re+1,fe=Re+ue+1,De=fe+1;J.push(Re,Oe,De,Re,De,fe)}let le=new St;return le.setAttribute("position",new He(b,3)),le.setAttribute("uv",new He(k,2)),le.setIndex(J),le.computeVertexNormals(),le},_=(D,Y)=>D>.42&&D<1.38&&Y>.92&&Y<2.22,y=m(-.72,4.25,0,6.28319,84,48,0,_);o(y,s.fab),o(m(-1.75,-.7,0,6.28319,14,48,.006),s.cowl),o(m(.05,1.9,0,6.28319,30,32,-.02,_),s.inner);for(let D of[-.71,-1.74]){let Y=[];for(let q=0;q<=48;q++)Y.push(_t(...u(D,q/48*6.28319,.012)));o(new Nu(new Kh(Y),64,D<-1?.034:.013,8),D<-1?s.cop:s.steel)}let g=(D,Y={})=>{let q=Wt(1024,Y.h||256,(L,he,ue)=>{L.clearRect(0,0,he,ue),L.font=`800 ${Y.s||190}px "Baloo 2", "Arial Black", sans-serif`,L.textAlign="center",L.textBaseline="middle",L.fillStyle=Y.c||Dc,L.lineJoin="round",Y.edge&&(L.strokeStyle=Y.edge,L.lineWidth=14,L.strokeText(D,he/2,ue*.54)),L.fillText(D,he/2,ue*.54),Y.sub&&(L.font='700 58px "Baloo 2", sans-serif',L.fillText(Y.sub,he/2,ue*.9))},{clamp:1});return new ct({map:q,transparent:!0,alphaTest:.05,roughness:.5})},f=g("Sato-92",{edge:"#fff6dc"}),x=(D,Y,q,L,he)=>{for(let ue of[1,-1]){let pe=ue>0?L:Math.PI-L,E=ue>0?he:Math.PI-he,b=m(D,Y,pe,E,14,8,.014),k=b.attributes.uv;if(ue>0)for(let le=0;le<k.count;le++)k.setX(le,1-k.getX(le));let J=o(b,q);q.side=pt,J.castShadow=!1,J.renderOrder=2}};x(1.5,3.25,f,-.62,.62),x(-1.62,-.8,g("Sato-92",{s:200}),-.3,.22);let w=new At;w.position.z=-1.82,t.add(w),o(new Ht(.24,.29,.34,24).rotateX(Math.PI/2),s.dark,w),o(new Ht(.13,.2,.26,20).rotateX(-Math.PI/2),s.steel,w).position.z=-.26,o(new rs(.52,40).rotateY(Math.PI),s.dark,w).position.z=.12;let S=[];for(let D=0;D<9;D++)S.push(new ye(.098,D*.032),new ye(.098,D*.032+.012),new ye(.078,D*.032+.014),new ye(.078,D*.032+.03));let P=new ec(S,16);for(let D=0;D<9;D++){let Y=new At;Y.rotation.z=D/9*6.28319,w.add(Y),o(P,s.dark,Y).position.y=.25;let q=o(new Ht(.09,.105,.1,14),s.steel,Y);q.position.y=.58;for(let L of[-1,1])l(_t(L*.055,.22,-.13),_t(L*.055,.62,-.1),.012,s.steel,Y,6),o(new Gi(.045,.05,.13),s.dark,Y).position.set(L*.055,.64,-.05);l(_t(.09,.53,.06),_t(.12,.5,.14),.03,s.cop,Y,8)}o(new er(.53,.045,10,48),s.cop,w).position.z=.13;for(let D of[-1,1])l(_t(D*.36,-.4,.15),_t(D*.47,-.56,.6),.05,s.cop,w),l(_t(D*.47,-.56,.6),_t(D*.5,-.6,1.15),.05,s.cop,w);let R=new At;R.position.z=-2.24,t.add(R);{let D=[],Y=[],q=[];for(let ue of[1,-1]){let pe=Y.length/3;for(let b=0;b<=16;b++){let k=b/16,J=.06+k*1.19,le=.075+.085*Math.sin(Math.min(1,k*1.25)*2.2)*(1-.55*Math.pow(k,5)),_e=.95*(1-k)+.26,be=.055*(1-k*.8);for(let[Q,Ee]of[[-1,0],[0,1],[1,0],[0,-.6]]){let Re=Q*le,Oe=Ee*be;Y.push((Re*Math.cos(_e)-Oe*Math.sin(_e))*ue,J*ue,Re*Math.sin(_e)+Oe*Math.cos(_e))}}for(let b=0;b<16;b++)for(let k=0;k<4;k++){let J=pe+b*4+k,le=pe+b*4+(k+1)%4;q.push(J,le,le+4,J,le+4,J+4)}let E=pe+64;q.push(E,E+1,E+2,E,E+2,E+3)}let L=new St;L.setAttribute("position",new He(Y,3)),L.setIndex(q),L.computeVertexNormals();let he=s.prop.clone();he.side=pt,o(L,he,R),o(new Ht(.1,.12,.16,18).rotateX(Math.PI/2),s.steel,R),o(new qr(.105,18,12),s.navy,R).position.z=-.09}let M=new $e(new rs(1.26,48),new oi({map:Wt(256,256,(D,Y)=>{let q=D.createRadialGradient(128,128,6,128,128,128);q.addColorStop(0,"rgba(60,40,25,.6)"),q.addColorStop(.4,"rgba(60,50,45,.16)"),q.addColorStop(.93,"rgba(70,60,50,.10)"),q.addColorStop(.95,"rgba(250,190,20,.4)"),q.addColorStop(1,"rgba(250,190,20,0)"),D.fillStyle=q,D.fillRect(0,0,Y,Y),D.globalCompositeOperation="destination-out";for(let L=0;L<2;L++)D.fillStyle="rgba(0,0,0,.45)",D.beginPath(),D.moveTo(128,128),D.arc(128,128,128,L*Math.PI+.5,L*Math.PI+2.2),D.fill()},{clamp:1}),transparent:!0,depthWrite:!1,side:pt}));M.position.z=-2.26,t.add(M);let p=[[1,0],[.85,.035],[.65,.078],[.42,.108],[.22,.108],[.09,.078],[.02,.035],[0,0],[.03,-.016],[.15,-.004],[.4,.018],[.7,.016],[1,-.004]],v=(D,Y,q,L,he,ue,pe,E=0,b=1)=>{let k=[],J=[],le=[],_e=p.map(([fe,De])=>[E+fe*(b-E),(b<1||E>0,De)]),be=(fe,De)=>{let je=0,rt=De?p.slice(0,8):p.slice(7);for(let yt=0;yt<rt.length-1;yt++){let[ee,me]=[rt[yt],rt[yt+1]],Se=Math.min(ee[0],me[0]),ke=Math.max(ee[0],me[0]);if(fe>=Se&&fe<=ke)return ee[1]+(me[1]-ee[1])*((fe-ee[0])/(me[0]-ee[0]||1))}return je},Q=9,Ee=[];for(let fe=0;fe<=Q;fe++){let De=b+(E-b)*fe/Q;Ee.push([De,be(De,!0)])}for(let fe=0;fe<=Q;fe++){let De=E+(b-E)*fe/Q;Ee.push([De,be(De,!1)])}let Re=Ee.length;for(let fe=0;fe<=26;fe++){let De=D+(Y-D)*fe/26,je=Math.max(0,(De-(A-.62))/.62),rt=Math.sqrt(Math.max(.02,1-je*je*.96));for(let yt=0;yt<Re;yt++){let ee=Ee[yt][0];k.push(pe*De,he+De*ue+Ee[yt][1]*q*rt,L+q*(.42+(ee-.42)*rt)),J.push(De/4.9,ee)}}for(let fe=0;fe<26;fe++)for(let De=0;De<Re;De++){let je=fe*Re+De,rt=fe*Re+(De+1)%Re;le.push(je,rt,rt+Re,je,rt+Re,je+Re)}let Oe=new St;return Oe.setAttribute("position",new He(k,3)),Oe.setAttribute("uv",new He(J,2)),Oe.setIndex(le),Oe.computeVertexNormals(),Oe},A=4.9,T=1.36,C=-.5,O=1.42,N=-1.42,B=-.95,F=[];for(let D of[1,-1]){A=4.9,o(v(0,2.7,O,N,T,.02,D),s.wing),o(v(2.7,4.2,O,N,T,.02,D,0,.76),s.wing),o(v(4.2,4.9,O,N,T,.02,D),s.wing),A=4.55,o(v(.38,2.5,O,B,C,.045,D),s.wing),o(v(2.5,3.9,O,B,C,.045,D,0,.76),s.wing),o(v(3.9,4.55,O,B,C,.045,D),s.wing);for(let[Y,q,L,he,ue]of[[2.72,4.18,N,T,.02],[2.52,3.88,B,C,.045]]){A=9;let pe=v(Y,q,O,L,he,ue,D,.775,1),E=new At,b=he+(Y+q)/2*ue+.05,k=L+O*.775;pe.translate(0,-b,-k),E.position.set(0,b,k),o(pe,s.wing,E),t.add(E),F.push({h:E,s:D})}}let z=g("Sato-92",{edge:"#fff6dc",s:200});z.side=pt;let j=(D,Y,q,L,he,ue,pe)=>{let E=new $e(new jr(L,he),z);E.position.set(D,Y,q),E.rotation.set(ue,0,pe),t.add(E)};{let D=new jr(3.4,.84,40,8),Y=D.attributes.position;for(let q of[1,-1]){let L=D.clone(),he=L.attributes.position;for(let pe=0;pe<he.count;pe++){let E=he.getX(pe)+q*2.35,b=he.getY(pe),k=.4-b/O*.86,J=k>.22?.108-Math.pow(Math.max(0,k-.3)/.7,1.6)*.108:.108;he.setXYZ(pe,E,T+Math.abs(E)*.02+J*O+.012,N+k*O)}L.computeVertexNormals();let ue=new $e(L,z);t.add(ue)}}for(let D of[1,-1])j(D*2.5,C+2.5*.045-.035,B+.66,2.6,.64,Math.PI/2,D*0);let G=(D,Y)=>_t(D,T+Math.abs(D)*.02+.02,N+O*Y),K=(D,Y)=>_t(D,C+Math.abs(D)*.045+.13,B+O*Y);for(let D of[1,-1]){for(let q of[.18,.74])h(K(D*3.15,q),G(D*3.2,q)),h(_t(D*.43,.42,N+O*q+.28),G(D*.72,q),.085,.03);let Y=(q,L)=>l(q,L,.0065,s.wire,t,5);for(let q of[.18,.74])Y(K(D*3.15,q),G(D*.72,q)),Y(K(D*.5,q),G(D*3.2,q)),Y(_t(D*.4,.2,N+O*q+.28),G(D*.72,q));Y(K(D*3.15,.18),G(D*3.2,.74)),Y(K(D*3.15,.74),G(D*3.2,.18))}let ie=(D,Y,q,L,he)=>{let ue=new To;ue.moveTo(...D[0]),ue.splineThru(D.slice(1).map(E=>new ye(...E)));let pe=new qm(ue,{depth:Y,bevelEnabled:!0,bevelSize:.025,bevelThickness:.018,bevelSegments:2,curveSegments:24});return pe.translate(0,0,-Y/2),he?pe.rotateX(Math.PI/2):pe.rotateY(-Math.PI/2),o(pe,q,L)},we=s.fab.clone();we.map=null,we.clone().color.set(Dc),ie([[2.9,.3],[3.3,.55],[3.65,1.05],[3.98,1.32],[4.02,.8],[4.02,.1],[3.4,.28],[2.9,.3]],.035,we,t);let Ae=new At;Ae.position.set(0,0,4.06),t.add(Ae),ie([[0,1.36],[.3,1.36],[.62,1.08],[.7,.62],[.52,.12],[.14,-.16],[0,-.12],[0,1.36]],.035,we,Ae);{let D=g("92",{s:215});D.side=pt;for(let Y of[1,-1]){let q=new $e(new jr(1.3,.4),D);q.position.set(Y*.042,.66,.33),q.rotation.y=Y*Math.PI/2,Ae.add(q)}}let Ke=new At;Ke.position.set(0,.22,4),t.add(Ke);for(let D of[1,-1])ie([[D*.05,3.05],[D*.7,3.18],[D*1.35,3.62],[D*1.5,3.97],[D*.05,3.97],[D*.05,3.05]],.04,we,t,1).position.y=.22,ie([[D*.09,.03],[D*1.52,.03],[D*1.5,.3],[D*1.1,.55],[D*.5,.56],[D*.16,.3],[D*.09,.03]],.035,we,Ke,1),l(_t(D*1,.24,3.75),_t(0,.98,3.8),.006,s.wire,t,5),l(_t(D*1,.2,3.75),_t(0,-.02,3.75),.006,s.wire,t,5);h(_t(0,.05,3.7),_t(0,-.42,4.12),.05,.025),o(new Gi(.05,.04,.2),s.steel).position.set(0,-.44,4.14);let Ze=[];for(let D of[1,-1]){h(_t(D*.4,-.52,-1.25),_t(D*.84,-1.33,-.95),.06,.026),h(_t(D*.42,-.56,-.15),_t(D*.84,-1.33,-.9),.06,.026),l(_t(D*.3,-.55,-.7),_t(D*.84,-1.33,-.92),.018,s.steel);let Y=new At;Y.position.set(D*.97,-1.35,-.92),t.add(Y),Ze.push(Y),o(new er(.295,.068,14,36).rotateY(Math.PI/2),s.rub,Y),o(new er(.225,.018,8,36).rotateY(Math.PI/2),s.cop,Y),o(new Ht(.05,.05,.16,14).rotateZ(Math.PI/2),s.cop,Y);for(let q=0;q<18;q++){let L=q/18*6.283;l(_t(q%2?.06:-.06,Math.cos(L+.2)*.04,Math.sin(L+.2)*.04),_t(0,Math.cos(L)*.22,Math.sin(L)*.22),.004,s.steel,Y,4)}}l(_t(-.97,-1.35,-.92),_t(.97,-1.35,-.92),.024,s.steel);{let D=o(new Ht(1,1,1.66,10).rotateZ(Math.PI/2),s.wood);D.scale.set(1,.03,.1),D.position.set(0,-1.31,-.92)}o(new Ht(.11,.07,.13,18).rotateX(-Math.PI/2),s.dark).position.set(-3.17,.28,-.86);let de=new $e(new rs(.1,20).rotateY(Math.PI),new oi({color:"#fff3d2"}));de.position.set(-3.17,.28,-.93),t.add(de);let ve=new Wu("#ffedc4",0,260,.34,.7,1.1);ve.position.set(-1.2,0,-2.6),ve.target.position.set(-.3,-6,-40),e.add(ve,ve.target);let xe=[];for(let[D,Y,q,L]of[[4.86,T+.15,-.85,"#19ff6a"],[-4.86,T+.15,-.85,"#ff2a20"],[0,1.34,4.5,"#ffffff"]]){let he=new $e(new qr(.035,10,8),new oi({color:L}));he.position.set(D,Y,q),t.add(he);let ue=new ao(new Yn({map:ut.glow,color:L,transparent:!0,depthWrite:!1,blending:Ni,opacity:0}));ue.scale.set(1.1,1.1,1),ue.position.copy(he.position),t.add(ue),xe.push(ue)}{let D=[],Y=[.42,1.38];for(let q=0;q<=10;q++)D.push(_t(...u(Y[0],.92+1.3*q/10,.016)));for(let q=1;q<10;q++)D.push(_t(...u(Y[0]+.96*q/10,2.22,.016)));for(let q=0;q<=10;q++)D.push(_t(...u(Y[1],2.22-1.3*q/10,.016)));for(let q=1;q<10;q++)D.push(_t(...u(Y[1]-.96*q/10,.92,.016)));o(new Nu(new Kh(D,!0),120,.032,8,!0),s.leather,e)}{let D=new At;e.add(D);let Y=(pe,E)=>_t(pe,.53+E,.3+(E>0?.1:0)+Math.abs(pe)*.45),q=[[-.3,-.03],[-.24,.27],[.24,.27],[.3,-.03]].map(pe=>Y(...pe)),L=Y(0,-0),he=new St().setFromPoints([q[0],q[3],q[2],q[1]]);he.setIndex([0,1,2,0,2,3]),he.computeVertexNormals();let ue=new $e(he,s.glass);D.add(ue);for(let pe=0;pe<3;pe++)l(q[pe],q[pe+1],.009,s.steel,D,6)}{let D=(q,L,he,ue,pe,E,b=[0,0,0])=>{let k=o(q,new ct({color:L,roughness:.7}),r);return k.position.set(he,ue,pe),k.scale.set(...E),k.rotation.set(...b),k},Y=new qr(1,20,16);D(Y,"#4a2c1a",0,.42,1.02,[.27,.3,.2]),D(Y,"#b9764b",0,.86,.96,[.105,.135,.125]),D(Y,"#3f2414",0,.895,.985,[.125,.135,.135]),D(new Ht(1,1,1,16),"#b88a3a",0,.905,.865,[.115,.035,.05],[Math.PI/2-.1,0,0]);for(let q of[1,-1])D(new Ht(1,1,1,16),"#11161c",q*.046,.905,.842,[.036,.02,.036],[Math.PI/2,0,0]),D(Y,"#3f2414",q*.115,.85,.97,[.03,.065,.05]);D(Y,"#1d120c",0,.815,.853,[.045,.012,.02]),D(Y,"#9b5f3b",0,.855,.835,[.018,.03,.025]),D(Y,"#f4f0e4",0,.7,.98,[.12,.06,.12])}let Ve=new jr(1.1,.17,14,1).rotateY(-Math.PI/2).translate(0,0,.55),Qe=new $e(Ve,new ct({color:"#f6f1e2",side:pt,roughness:.8}));Qe.position.set(.05,.72,1.08),Qe.castShadow=!0,r.add(Qe);let Ce=Ve.attributes.position.array.slice(),dt=bd(1024,512,()=>{}),ne=dt.getContext("2d"),ge=new fu(dt);ge.colorSpace=mr,ge.anisotropy=8;let I=new $e(new jr(.78,.39),new ct({map:ge,roughness:.5,emissive:"#ffffff",emissiveMap:ge,emissiveIntensity:.25}));I.position.set(0,.35,.4),I.rotation.x=-.42,i.add(I);{let D=new ct({color:"#6d3518",roughness:.35}),Y=o(new Gi(.84,.42,.02),D,i);Y.position.set(0,.34,.385),Y.rotation.x=-.42;let q=new At;q.position.set(0,-.42,.78),i.add(q),l(_t(0,0,0),_t(0,.5,0),.014,s.steel,q),o(new Wh(.026,.1,6,12),s.leather,q).position.y=.54,i.userData.stick=q;let L=new At;L.position.set(-.38,.16,.7),i.add(L),l(_t(0,0,0),_t(0,.16,0),.009,s.steel,L),o(new qr(.026,14,10),new ct({color:"#c9261d",roughness:.3}),L).position.y=.17,i.userData.th=L,o(new Gi(.52,.08,.46),s.leather,i).position.set(0,-.36,1.12);for(let he of[-1,1]){let ue=o(new Wh(.075,.42,6,12),new ct({color:"#6b5a3c",roughness:.9}),i);ue.position.set(he*.14,-.22,.86),ue.rotation.x=Math.PI/2+.1}}let re=(D,Y,q,L,he,ue,pe,E,b,k=J=>J)=>{let J=ne,le=be=>(-225+270*Math.min(1,Math.max(0,(be-ue)/(pe-ue))))*Math.PI/180;J.save(),J.translate(D,Y),J.beginPath(),J.arc(0,0,q+9,0,7),J.fillStyle="#c79a4b",J.fill(),J.beginPath(),J.arc(0,0,q,0,7),J.fillStyle="#14161a",J.fill(),J.strokeStyle=J.fillStyle="#f4ead2",J.textAlign="center",J.textBaseline="middle",J.font=`700 ${q*.21}px "Baloo 2",sans-serif`;for(let be=ue;be<=pe+.01;be+=E){let Q=le(be);J.lineWidth=3,J.beginPath(),J.moveTo(Math.cos(Q)*q*.95,Math.sin(Q)*q*.95),J.lineTo(Math.cos(Q)*q*.82,Math.sin(Q)*q*.82),J.stroke(),J.fillText(k(be),Math.cos(Q)*q*.64,Math.sin(Q)*q*.64)}J.font=`600 ${q*.17}px "Baloo 2",sans-serif`,J.fillText(L,0,q*.36),J.fillText(b,0,q*.56);let _e=le(he);J.strokeStyle="#ffb21e",J.lineWidth=6,J.lineCap="round",J.beginPath(),J.moveTo(-Math.cos(_e)*q*.16,-Math.sin(_e)*q*.16),J.lineTo(Math.cos(_e)*q*.8,Math.sin(_e)*q*.8),J.stroke(),J.fillStyle="#ffb21e",J.beginPath(),J.arc(0,0,q*.08,0,7),J.fill(),J.restore()},$=0,oe=0;return{root:e,ext:t,pilot:r,cab:i,spot:ve,nav:xe,update(D,Y,q){let L=D.rpm/60;$+=L*6.283*q,R.rotation.z=$;let he=Math.min(1,Math.max(0,(D.rpm-350)/500));M.material.opacity=he,M.rotation.z=$*.13,R.children[0].visible=he<.98,R.children[0].material.transparent=he>0,R.children[0].material.opacity=1-he*.85;for(let E of F)E.h.rotation.x=-E.s*D.cr*.38;Ke.rotation.x=-D.cp*.4,Ae.rotation.y=D.cy*.42;for(let E of Ze)E.rotation.x-=D.wheel*q/.36;i.userData.stick.rotation.set(D.cp*.28,0,-D.cr*.3),i.userData.th.rotation.x=.5-D.thr;let ue=Ve.attributes.position.array,pe=Math.min(1,D.v/18);for(let E=0;E<ue.length;E+=3){let b=Ce[E+2];ue[E]=Math.sin(b*7-Y*19)*.09*b*pe,ue[E+1]=Ce[E+1]-b*b*.5*(1-pe)-b*(1-pe)*.4+Math.sin(b*5-Y*15)*.06*b*pe}if(Ve.attributes.position.needsUpdate=!0,i.visible&&oe++%3==0){ne.fillStyle="#5a2b13",ne.fillRect(0,0,1024,512);for(let b=0;b<40;b++)ne.fillStyle=`rgba(30,10,0,${.05+b*37%10/90})`,ne.fillRect(0,b*13,1024,4+b*7%6);re(170,190,132,"SPEED",D.v*3.6,0,200,40,"km/h"),re(854,190,132,"HEIGHT",D.agl,0,500,100,"m"),re(118,420,70,"RPM",D.rpm/100,0,24,8,"×100"),re(906,420,70,"CLIMB",D.vs,-10,10,5,"m/s"),ne.save(),ne.translate(512,200),ne.beginPath(),ne.arc(0,0,151,0,7),ne.fillStyle="#c79a4b",ne.fill(),ne.beginPath(),ne.arc(0,0,142,0,7),ne.clip(),ne.rotate(-D.bank);let E=D.pitch*57.3*3.4;ne.fillStyle="#4b9ad6",ne.fillRect(-300,-400+E,600,400),ne.fillStyle="#8a5a34",ne.fillRect(-300,E,600,400),ne.fillStyle="#fff",ne.fillRect(-300,E-2,600,4);for(let b of[-20,-10,10,20])ne.fillRect(-30,E-b*3.4-1.5,60,3);ne.restore(),ne.strokeStyle="#ffb21e",ne.lineWidth=8,ne.beginPath(),ne.moveTo(420,200),ne.lineTo(475,200),ne.lineTo(512,224),ne.lineTo(549,200),ne.lineTo(604,200),ne.stroke(),ne.fillStyle="#14161a",ne.fillRect(332,398,360,74),ne.strokeStyle="#c79a4b",ne.lineWidth=7,ne.strokeRect(332,398,360,74),ne.save(),ne.beginPath(),ne.rect(336,402,352,66),ne.clip(),ne.fillStyle="#f4ead2",ne.textAlign="center",ne.font='700 34px "Baloo 2",sans-serif';for(let b=-60;b<=60;b+=15){let k=Math.round(D.hdg/15)*15+b,J=512+(k-D.hdg)*5,le=(k%360+360)%360;ne.fillText({0:"N",90:"E",180:"S",270:"W"}[le]??le,J,450),ne.fillRect(J-1.5,404,3,12)}ne.fillStyle="#ffb21e",ne.fillRect(510,400,4,24),ne.restore(),ne.fillStyle="#ffdf8a",ne.textAlign="center",ne.font='800 32px "Baloo 2",sans-serif',ne.fillText("Sato-92",512,502),ge.needsUpdate=!0}}}}var ux=class{muted=!1;start(){if(this.c){this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e,r=this.m=t.createGain();r.gain.value=1e-4,r.gain.linearRampToValueAtTime(this.muted?0:.8,t.currentTime+1.2);let i=t.createDynamicsCompressor();r.connect(i).connect(t.destination),this.out=i;let a=t.createBuffer(1,t.sampleRate*3,t.sampleRate),n=a.getChannelData(0);for(let d=0;d<n.length;d++)n[d]=Math.random()*2-1;let s=()=>{let d=t.createBufferSource();return d.buffer=a,d.loop=!0,d.start(),d};this.nb=a;let o=8192,l=t.createBuffer(1,o,t.sampleRate),h=l.getChannelData(0);for(let d=0;d<9;d++){let u=Math.floor((d+d%3*.05)/9*o),m=.8+Math.sin(d*5.1)*.22;for(let _=0;_<900;_++){let y=_/900,g=(u+_)%o;h[g]+=m*Math.exp(-y*7)*(Math.sin(y*34)*.8+Math.sin(y*91+d)*.3+(Math.random()-.5)*.35)}}this.en=t.createBufferSource(),this.en.buffer=l,this.en.loop=!0,this.elp=t.createBiquadFilter(),this.elp.type="lowpass",this.elp.frequency.value=700,this.eg=t.createGain(),this.eg.gain.value=0,this.en.connect(this.elp).connect(this.eg).connect(r),this.en.start(),this.wf=t.createBiquadFilter(),this.wf.type="bandpass",this.wf.Q.value=.6,this.wg=t.createGain(),this.wg.gain.value=0,s().connect(this.wf).connect(this.wg).connect(r),this.rg=t.createGain(),this.rg.gain.value=0;let c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=190,s().connect(c).connect(this.rg).connect(r),this.next=0,this.bell=0}mute(e){this.muted=e,this.c&&this.m.gain.setTargetAtTime(e?0:.8,this.c.currentTime,.05)}pause(e){this.c&&(e?this.c.suspend():this.c.resume())}tone(e,t,r,i="sine",a=e,n=0){if(!this.c)return;let s=this.c,o=s.currentTime+n,l=s.createOscillator(),h=s.createGain();l.type=i,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,a),o+t),h.gain.setValueAtTime(0,o),h.gain.linearRampToValueAtTime(r,o+.008),h.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(h).connect(this.m),l.start(o),l.stop(o+t+.02)}hiss(e,t,r){if(!this.c)return;let i=this.c,a=i.createBufferSource(),n=i.createBiquadFilter(),s=i.createGain(),o=i.currentTime;a.buffer=this.nb,n.type="lowpass",n.frequency.value=r,s.gain.setValueAtTime(t,o),s.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(n).connect(s).connect(this.m),a.start(o,Math.random()),a.stop(o+e)}thud(e){this.tone(95,.25,e*.5,"sine",45),this.hiss(.3,e*.4,700)}crash(){this.hiss(1.1,.7,1500),this.tone(120,.6,.5,"triangle",35)}ding(){[0,.1].forEach((e,t)=>this.tone([880,1320][t],.7,.13,"sine",[880,1320][t],e))}cheer(){[523,659,784,1047].forEach((e,t)=>this.tone(e,.6,.13,"triangle",e,t*.11)),this.hiss(1.6,.1,2600)}ring(e){[[620,3.4,1],[1240,2.2,.5],[1705,1.6,.4],[2480,1,.25]].forEach(([t,r,i])=>this.tone(t,r,e*i))}step(e,t){this.c&&(this.hiss(e=="stone"?.07:.12,.13*t,e=="stone"?1900:850),this.tone(e=="stone"?130:85,.06,.07*t,"sine",55))}voice(e){if(this.c)for(let t=0;t<6;t++){let r=e*(.9+Math.random()*.3);this.tone(r,.13,.05,"triangle",r*.92,t*.13),this.tone(r*4.2,.1,.012,"sine",r*3.6,t*.13)}}village(e,t){if(e<(this.v||0))return;this.v=e+2.5+Math.random()*6;let r=Math.random();if(t>.5){if(r<.4)for(let i=0;i<3;i++)this.tone(420,.12,.03,"sawtooth",260,i*.22);return}if(r<.22)[620,830,780,640].forEach((i,a)=>this.tone(i,[.12,.16,.5,.2][a],.022,"sawtooth",i*.94,[0,.14,.32,.8][a]));else if(r<.42)for(let i=0;i<2;i++)this.tone(430,.11,.028,"sawtooth",250,i*.24);else if(r<.58)this.tone(128,1.1,.05,"sawtooth",102);else if(r<.8)for(let i=0;i<4;i++)this.tone(760,.07,.013,"square",560,i*.15);else for(let i=0;i<3;i++)this.tone(690,.2,.014,"sawtooth",610,i*.32)}update(e){if(!this.c)return;let t=this.c.currentTime,r=.06,i=(a,n)=>a.setTargetAtTime(n,t,r);i(this.en.playbackRate,e.rpm/120*8192/this.c.sampleRate),i(this.elp.frequency,(e.inside?520:900)+e.thr*1500),i(this.eg.gain,e.menu?.1:(.24+e.thr*.34)*(e.rpm>200?1:0)),i(this.wf.frequency,260+e.v*24),i(this.wg.gain,e.foot?.012:Math.min(.34,e.v*e.v/5200)),i(this.rg.gain,e.ground?Math.min(.7,e.v*.035):0),t>this.bell&&e.ram<230&&e.agl<130&&(this.ring(.11*(1-e.ram/230)),this.bell=t+1.7+Math.random())}},Me=e=>document.querySelector(e),ft=(e,t,r)=>Math.min(r,Math.max(t,e)),Hr=(e,t,r)=>e+(t-e)*r,oa=(e,t,r)=>(r=ft((r-e)/(t-e),0,1),r*r*(3-2*r)),la=1e3,Ic=9.81,Oc=new V(0,-1.71,-.92),Ko=.215,ji=Me("#view"),$r;try{$r=new Dy({canvas:ji,antialias:!0,powerPreference:"high-performance",reversedDepthBuffer:!0})}catch(e){throw Me("#load").textContent="This device could not start 3D graphics. Please try a recent Chrome, Edge, Firefox or Safari.",e}$r.shadowMap.enabled=!0,$r.shadowMap.type=Fn,$r.toneMapping=xl,$r.outputColorSpace=mr;var Vt=new q0,Xe=new Cr(62,1,.1,26e3);Vt.fog=new am("#cfe0ea",13e-5);var qi=matchMedia("(pointer:coarse)").matches?1:2,ep=1;function Fc(){ep=Math.min(devicePixelRatio||1,[1,1.25,1.75][qi]);let R=window.rec4k;if(R&&(R.on||R.busy)){let[w,h]=R.fit(ep);$r.setPixelRatio(1),$r.setSize(w,h,!1),Xe.aspect=R.w/R.h}else R&&(R.vw=innerWidth,R.vh=innerHeight),$r.setPixelRatio(ep),$r.setSize(innerWidth,innerHeight,!1),Xe.aspect=innerWidth/innerHeight;Xe.updateProjectionMatrix()}addEventListener("resize",Fc);var Oa={sun:{value:new V(0,1,0)},top:{value:new et},hor:{value:new et},glow:{value:new et},night:Kt.night,t:Kt.time,cl:{value:.5}},tp=new li({side:Sr,depthWrite:!1,fog:!1,uniforms:Oa,vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p; }",fragmentShader:`
  varying vec3 d; uniform vec3 sun,top,hor,glow; uniform float night,t,cl;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float a=.5,s=0.; for(int i=0;i<6;i++){s+=a*n(p); p=p*2.03+vec2(7.1,3.3); a*=.5;} return s;}
  void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(hor,top,pow(y,.48)); float m=max(dot(v,sun),0.); c+=glow*(pow(m,6.)*.28+pow(m,60.)*.5); 
    c+=vec3(1.,.93,.78)*smoothstep(.99955,.9998,m)*9.*(1.-night); vec3 mo=normalize(vec3(-.45,.62,-.5)); float q=dot(v,mo); c+=night*(vec3(.95,.95,.88)*smoothstep(.9997,.99978,q)*1.6+vec3(.25,.3,.42)*pow(max(q,0.),180.)*.5);
    if(night>.01&&v.y>0.){ vec2 g=v.xz/(v.y+.35)*150.; vec2 i=floor(g); float r=h(i); float s=step(.985,r)*smoothstep(.42,.0,length(fract(g)-.5-(vec2(h(i+3.),h(i+5.))-.5)*.5)); c+=night*s*(.5+.5*sin(t*3.+r*900.))*vec3(.9,.95,1.)*smoothstep(.0,.25,v.y); }
    if(v.y>.015){ vec2 p=v.xz/(v.y+.09)*1.15+t*.0022; float a=fb(p), b=fb(p+sun.xz*.12); float k=smoothstep(.54-.1*cl,.86-.1*cl,a)*smoothstep(.015,.14,v.y); float li=clamp(.72+(a-b)*3.2,0.,1.3); vec3 cc=mix(hor*.82+.05,vec3(1.)*(.35+.65*(1.-night))+glow*.35,li)*mix(1.,.12,night); c=mix(c,cc,k*.86); }
    if(v.y<0.) c=hor; gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`}),zc=new $e(new qr(9e3,48,24),tp);zc.renderOrder=-10,zc.frustumCulled=!1,Vt.add(zc);var Bc=new q0,dx=new $e(new qr(50,32,16),tp);Bc.add(dx);var kc=new $e(new rs(48,32).rotateX(-Math.PI/2),new oi);kc.position.y=-4,Bc.add(kc);var px=new uc($r),Vc,wi,Mr=new wg("#fff",3),$o=new xg("#bcd9f2","#8a6a48",.5);Mr.castShadow=!0,Mr.shadow.bias=-4e-4,Mr.shadow.normalBias=.06,Vt.add(Mr,Mr.target,$o),wi=new Wu("#fff0cf",0,42,.5,.75,1.5),Vt.add(wi,wi.target);var Es=(e,t,r)=>new et(e).lerp(new et(t),r),Ei=16.9,Fa=16.9,rp=-9;function Hc(e){let t=(Ei-6)/12*Math.PI,r=Math.sin(t)*.88,i=Math.cos(t),a=oa(-.09,.16,r),n=oa(-.12,.04,r)*(1-oa(.12,.46,r)),s=1-oa(-.17,.02,r),o=new V(i*.9,r,.55*Math.max(.3,Math.sin(t))).normalize();Oa.sun.value.copy(o),Kt.night.value=s,Oa.top.value.copy(Es("#0a1330","#2f74c9",a)).lerp(new et("#3f86d0"),n*.55),Oa.hor.value.copy(Es("#1a2546","#c4dff0",a)).lerp(new et("#ffc47c"),n*.88),Oa.glow.value.set("#ffb067").multiplyScalar(n*1.35+a*.22);let l=new V(-.45,.62,-.5).normalize(),h=s>.75;if(Zo.copy(h?l:o),!h&&Zo.y<.06&&Zo.setY(.06).normalize(),Mr.color.copy(h?new et("#9db6e8"):Es("#fff0dc","#ffa65a",n)),Mr.intensity=h?1.15:Hr(0,3.5,oa(-.06,.12,r))*(1-n*.16)+.02,$o.intensity=Hr(.62,.95,a),$o.color.copy(Oa.top.value).lerp(new et("#fff2dd"),Hr(.35,.62,a)+.2*n),$o.groundColor.copy(Es("#1a1c26","#a0794c",a)),Vt.fog.color.copy(Oa.hor.value).multiplyScalar(.96),Vt.fog.density=Hr(17e-5,125e-6,a)+n*6e-5,$r.toneMappingExposure=Hr(1.25,.92,a)+n*.06,qd(s),Yo&&(Yo.opacity=s*.95,Jo.opacity=s*.5,Nc.opacity=Math.max(s,n*.35),Uc.opacity=s*.5),wi&&(wi.intensity=s*26),Ti&&(Ti.spot.intensity=nt=="fly"?s*5200:0,Ti.nav.forEach(c=>c.material.opacity=.25+s*.7)),e||Math.abs(Ei-rp)>.22){kc.material.color.copy(Es("#10131c","#8f7648",a));let c=Vc;Vc=px.fromScene(Bc,.02,.1,100),Vt.environment=Vc.texture,Vt.environmentIntensity=Hr(.5,.4,a),c?.dispose(),rp=Ei}}var Zo=new V(0,1,0),Ti,Lt=new ux,H={pos:new V,vel:new V,q:new vr,yaw:0,pitch:Ko,bank:0,w:new V,thr:0,rpm:0,ground:!0,air:!1,maxAgl:0,touch:0,wheel:0,down:0},Ai={p:0,r:0,y:0,brake:!1},Zr=new Set,nt="menu",wn=!0,Ts=!1,pr=0,As=!0,Ri=!1,ha=0,Ar=new Set,Qo=0,qt={x:0,y:0,on:!1,t:0},Rs=0,En=!1,ip=["Cockpit","Chase","Wing","Fly-by","Orbit"],Tn=new mi(0,0,0,"YXZ"),mt=new V,Nr=new V,An=new V,Yi=new vr,el=()=>H.q.setFromEuler(Tn.set(H.pitch,H.yaw,-H.bank));function Rn(){let e=Ms();H.yaw=Math.atan2(-e.dx,-e.dz),H.pitch=Ko,H.bank=0,el(),H.vel.set(0,0,0),H.w.set(0,0,0),H.pos.set(e.x,bt(e.x,e.z),e.z),mt.copy(Oc).applyQuaternion(H.q),H.pos.sub(mt).setY(bt(H.pos.x+mt.x,H.pos.z+mt.z)-mt.y),H.thr=0,H.rpm=700,H.ground=!0,H.air=!1,H.maxAgl=0,En=!1,Ji.copy(H.pos).add(Nr.set(0,4,14)),Pn=!0}function Pk(){H.vel.set(0,0,0),H.w.set(0,0,0),H.thr=0,H.rpm=700,H.ground=!0,H.air=!1,H.maxAgl=0,En=!1,Ji.copy(H.pos).add(Nr.set(0,4,14)),Pn=!0}var Pn=!0,fx,Ji=new V,Ox=new V;function ap(e){let t=mt.set(0,0,-1).applyQuaternion(H.q).clone(),r=Nr.set(0,1,0).applyQuaternion(H.q).clone(),i=An.set(1,0,0).applyQuaternion(H.q).clone(),a=Math.max(H.vel.length(),.01),n=H.vel.clone().divideScalar(a),s=H.vel.dot(t),o=a>2?Math.atan2(-H.vel.dot(r),Math.max(s,.5)):0,l=H.vel.dot(i)/Math.max(a,6),h=.5*1.1*a*a*24,c=.27,d=o<c?.35+4.6*o:Math.max(.55,.35+4.6*c-(o-c)*5.5);o<-.3&&(d=-.8);let u=H.pos.y+Oc.y-Vr(H.pos.x,H.pos.z),m=1-.28*Math.exp(-Math.max(u,0)/3.2),_=.05+.062*d*d*m+(o>c?(o-c)*2:0)+(wn&&H.thr<.12?.055:.012*(1-H.thr));H.rpm+=(680+H.thr*1420+a*4-H.rpm)*Math.min(1,e*2.2);let y=Math.max(0,(H.rpm-760)/1340)*3050*Math.max(0,1-s/66),g=t.clone().multiplyScalar(y);if(g.y-=700*Ic,a>1){let T=r.clone().addScaledVector(n,-r.dot(n));T.lengthSq()>1e-4&&g.addScaledVector(T.normalize(),h*d),g.addScaledVector(n,-h*_),g.addScaledVector(i,-h*.55*l)}if(!H.ground){let T=Math.sin(ha*1.7)*Math.sin(ha*.63+1)*160*ft(u/60,0,1);g.y+=T}H.vel.addScaledVector(g,e/700);let f=Math.hypot(H.pos.x,H.pos.z),x=Ai.p,w=Ai.r,S=Ai.y,P=(H.pos.x*H.vel.x+H.pos.z*H.vel.z)/Math.max(f,1);if(f+Math.max(P,0)*3.2>la&&!H.ground&&(En=!0),En&&(H.ground||P<-5&&f<la-60)&&(En=!1),En){let T=Math.atan2(H.pos.x,H.pos.z)-H.yaw;T=Math.atan2(Math.sin(T),Math.cos(T)),w=ft(-T*1.6,-1,1)*.85,x=ft((40-u)/60,0,.5),H.thr=Math.max(H.thr,.72)}H.cr=Hr(H.cr||0,w,Math.min(1,e*7)),H.cp=Hr(H.cp||0,x,Math.min(1,e*7)),H.cy=Hr(H.cy||0,S+(wn?w*.25:0),Math.min(1,e*7));let R=ft((a-5)/17,0,1),M=Tn.setFromQuaternion(H.q,"YXZ");if(H.ground){H.yaw=M.y;let T=2.5,C=-Math.sin(H.yaw),O=-Math.cos(H.yaw),N=Math.atan2(Vr(H.pos.x+C*T,H.pos.z+O*T)-Vr(H.pos.x-C*T,H.pos.z-O*T),2*T);H.yaw-=(S*1+w*.8)*e*ft(a/5,0,1)*Hr(.9,.42,ft(a/26,0,1));let B=Ko*(1-oa(9,17,a)),F=N+ft(B+.05*oa(9,17,a)+x*.17*R,-.03,Ko);H.pitch+=(F-M.x)*Math.min(1,e*3.2)+(M.x-H.pitch),H.bank+=(0-H.bank)*Math.min(1,e*8),el()}else if(wn){H.yaw=M.y,H.pitch=M.x,H.bank=-M.z;let T=Math.max(.45,Math.cos(H.bank)),C=ft((700*Ic/Math.max(h*T,1)-.35)/4.6,-.06,.235),O=oa(22,17,a),N=w*.98*(u<6?.35:1),B=ft(C+x*(x>0?.36:.42)-O*.1,-.55,.5);H.bank+=ft((N-H.bank)*2.6,-1.5,1.5)*e*R,H.pitch+=ft((B-H.pitch)*2.4,-.8,.8)*e*R,H.yaw-=(Ic*Math.tan(ft(H.bank,-1.2,1.2))/Math.max(a,14)+S*.22)*e,el()}else{let T=H.w,C=R*(1+a/60);T.x+=(x*1.15*C-(o-.06)*1.5*R-T.x)*Math.min(1,e*3.6),T.z+=(-w*2.3*C-T.z)*Math.min(1,e*4.5),T.y+=(-S*.6*C-l*1.6*R-T.y)*Math.min(1,e*3),o>c&&(T.x-=e*1.6,T.z+=e*Math.sin(ha*2.3)*1.2),H.q.multiply(Yi.setFromAxisAngle(mt.set(1,0,0),T.x*e)).multiply(Yi.setFromAxisAngle(mt.set(0,1,0),T.y*e)).multiply(Yi.setFromAxisAngle(mt.set(0,0,1),T.z*e)).normalize();let O=Tn.setFromQuaternion(H.q,"YXZ");H.pitch=O.x,H.yaw=O.y,H.bank=-O.z}if(H.pos.addScaledVector(H.vel,e),H.pos.y>560&&(H.pos.y=560,H.vel.y=Math.min(H.vel.y,0)),TN.on&&TN.plane())return za("You hit the wall of the canal tunnel.");let p=mt.copy(Oc).applyQuaternion(H.q).add(H.pos),v=Vr(p.x,p.z),A=v-p.y;if(A>=0){let T=(Vr(p.x-3,p.z)-Vr(p.x+3,p.z))/6,C=(Vr(p.x,p.z-3)-Vr(p.x,p.z+3))/6,O=Nr.set(T,1,C).normalize(),N=H.vel.dot(O);if(!H.ground){if(H.touch=Math.max(0,-N),Ia(p.x,p.z)||TN.wet(p.x,p.z))return za(TN.wet(p.x,p.z)?"Splash! That is the canal.":"Splash! That is the Dudhaganga.");if(-N>5.2)return za("That was too hard. Come down more gently.");if(Math.abs(H.bank)>.62)return za("A wing touched the ground.");if(H.pitch<-.3)return za("Nose first! Pull up before touching down.");if(Lt.thud(ft(-N/4,.15,1)),Rs=ft(-N/4,.1,1),H.maxAgl>12&&(H.down=1),-N>1.6){H.vel.addScaledVector(O,-N*1.22),H.pos.y+=A;return}}H.ground=!0,H.pos.y+=A,N<0&&H.vel.addScaledVector(O,-N);let B=An.set(-Math.sin(H.yaw),0,-Math.cos(H.yaw)),F=new V(Math.cos(H.yaw),0,-Math.sin(H.yaw)),z=H.vel.dot(F);H.vel.addScaledVector(F,-z*Math.min(1,e*7));let j=H.vel.dot(B),G=(Ai.brake?4.4:.38)*e;Math.abs(j)<G+(H.thr<.06&&Math.abs(j)<.9?.03:0)&&H.thr<.12?H.vel.set(0,0,0):H.vel.addScaledVector(B,-Math.sign(j)*G),H.wheel=j}else A<-.14&&(H.ground&&a>12||H.ground&&A<-.5?H.ground=!1:H.ground&&(H.pos.y+=A*Math.min(1,e*6)));H.wheel*=H.ground?1:1-e*.3,H.agl=Math.max(0,-A),H.agl>H.maxAgl&&(H.maxAgl=H.agl),!H.air&&H.agl>4&&(H.air=!0,or("उड्डाण! Airborne","Level the nose with the arrow keys and look down: that is your village.")),mx(),H.down&&H.ground&&H.vel.length()<1.2&&gx()}function mx(){let e=H.pos.x,t=H.pos.z,r=Math.floor(e/40),i=Math.floor(t/40),a=H.pos.y;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++)for(let o of Da.get(r+n+","+(i+s))||[]){if(a-1.2>o.y1||a+1<o.y0)continue;let l=e-o.x,h=t-o.z;if(o.rad!==void 0){if(l*l+h*h<(o.rad+1.3)**2)return za("You flew into "+(o.t=="prop"?"something in a yard":o.t)+".");continue}if(o.t=="bridge"||o.t=="rail")continue;let c=Math.cos(o.a),d=Math.sin(o.a),u=l*c-h*d,m=l*d+h*c;if(Math.abs(u)<o.l/2+1&&Math.abs(m)<o.w/2+1)return za("You flew into "+(o.t=="house"?"a house":o.t=="prop"?"something in a yard":o.t)+".")}if(H.agl>6)for(let[n,s]of wc){if(Math.abs(n.x-e)>60||Math.abs(n.z-t)>60)continue;mt.subVectors(s,n),Nr.subVectors(H.pos,n);let o=ft(Nr.dot(mt)/mt.lengthSq(),0,1);if(Nr.addScaledVector(mt,-o).length()<1.5)return za("You hit the 110 kV power line.")}}function za(e){nt=="fly"&&(nt="crash",Lt.crash(),Rs=1.6,fp("Back to the strip",e,"Try again"))}function gx(){H.down=0;let e=Ms(),t=H.pos.x-e.x,r=H.pos.z-e.z,i=t*e.dx+r*e.dz,a=Math.abs(-t*e.dz+r*e.dx),n=a<13&&i>e.s0-12&&i<e.s1+12,s=H.touch<.9?"Butter smooth":H.touch<2?"Nicely done":"A bit firm, but safe";H.maxAgl=0,H.air=!1,n?(Lt.cheer(),fp("शाब्बास! Landed at Sulambi",`${s}. Touchdown at ${H.touch.toFixed(1)} m/s, ${a.toFixed(0)} m from the centre line. Places visited: ${Ar.size} of ${Cn().length}.`,"Fly again"),nt="landed"):or("Safe on the ground","You are down away from the strip. Take off again, or press R to return.")}var Cn=()=>Xt.filter(e=>e.r);function np(){if(nt=="fly"&&!(H.ground&&H.vel.length()<2))return or("Land first","Come to a stop before you climb out.");Ps()}var Ba=new V,sp=0;function vx(e,t){let r=pr==0&&nt!="menu";Ti.pilot.visible=!r,Ti.cab.visible=pr==0||nt=="menu"||pr==2,Xe.up.set(0,1,0),Rs*=Math.exp(-e*4);let i=H.rpm/2100*.0016+(H.ground?H.vel.length()*55e-5:0)+Rs*.05;if(!qt.on&&!qt.keep&&(qt.x*=Math.exp(-e*2.4),qt.y*=Math.exp(-e*2.4)),nt=="walk")return yx(e);if(nt=="menu"){let n=fx||=PLACE.lane||zt.lane.find(c=>Math.hypot(c.at(-1)[0]-29,c.at(-1)[1]+186)<8),s=c=>{c=ft(c,0,n.length-2);let d=Math.floor(c),u=c-d;return[Hr(n[d][0],n[d+1][0],u),-Hr(n[d][1],n[d+1][1],u)]},o=PLACE.custom?Math.max(9,n.length-20-Math.min(16,n.length*.2)*(1-Math.cos(t*.035))):n.length-18-21*(1-Math.cos(t*.035)),l=s(o),h=s(o-7);Xe.position.set(l[0],Mt(...l)+1.95,l[1]),Xe.fov=56,Xe.lookAt(h[0],Mt(...h)+2.05,h[1]),innerWidth>900?Xe.setViewOffset(innerWidth,innerHeight,-innerWidth*.16,0,innerWidth,innerHeight):innerWidth<innerHeight?Xe.setViewOffset(innerWidth,innerHeight,0,innerHeight*.28,innerWidth,innerHeight):Xe.clearViewOffset(),Xe.updateProjectionMatrix();return}Xe.view?.enabled&&Xe.clearViewOffset();let a=62;if(pr==0)Xe.position.copy(mt.set((Math.random()-.5)*i,.87+(Math.random()-.5)*i,1.16)).applyQuaternion(H.q).add(H.pos),Xe.quaternion.copy(H.q).multiply(Yi.setFromEuler(Tn.set(-.13+qt.y,qt.x,0,"YXZ"))),a=74;else if(pr==1){let n=ft(H.vel.length()/35,0,1);mt.set(0,0,1).applyQuaternion(H.q),mt.y*=.55,mt.normalize().applyAxisAngle(Nr.set(0,1,0),qt.x);let s=An.copy(H.pos).addScaledVector(mt,9.6+n*2.4);s.y+=2.6-qt.y*8,Pn?Ji.copy(s):Ji.lerp(s,1-Math.exp(-e*5.5)),Ji.addScaledVector(H.vel,e*.82);let o=Vr(Ji.x,Ji.z)+1.1;Ji.y<o&&(Ji.y=o),Xe.position.copy(Ji),Nr.set(0,1,0).applyQuaternion(H.q).lerp(mt.set(0,1,0),.72).normalize(),Xe.up.copy(Nr),Xe.lookAt(An.copy(H.pos).add(mt.set(0,.9,0)).addScaledVector(Nr.set(0,0,-1).applyQuaternion(H.q),5)),a=60+n*8}else if(pr==2)Xe.position.copy(mt.set(4.3,1.02,1.7)).applyQuaternion(H.q).add(H.pos),Xe.quaternion.copy(H.q).multiply(Yi.setFromEuler(Tn.set(-.13+qt.y,.62+qt.x,0,"YXZ"))),a=68;else if(pr==3){if(Pn||Ba.distanceTo(H.pos)>210||t-sp>14){sp=t;let n=mt.copy(H.vel);n.length()<5&&n.set(0,0,-14).applyQuaternion(H.q),Ba.copy(H.pos).addScaledVector(n,3.6).add(Nr.set((Math.random()-.5)*30,0,(Math.random()-.5)*30)),Ba.y=Math.max(Vr(Ba.x,Ba.z)+2.2,H.pos.y-6+Math.random()*14)}Xe.position.copy(Ba),Xe.lookAt(H.pos),a=ft(1500/Math.max(12,Ba.distanceTo(H.pos)),14,62)}else{let n=qt.x*1.2+H.yaw*0+2.3,s=ft(.24-qt.y,-.2,1.35),o=13;Xe.position.copy(H.pos).add(mt.set(Math.cos(n)*Math.cos(s)*o,Math.sin(s)*o,Math.sin(n)*Math.cos(s)*o)),Xe.position.y=Math.max(Xe.position.y,Vr(Xe.position.x,Xe.position.z)+.8),Xe.lookAt(H.pos)}Xe.aspect<.8&&(a=Math.min(88,a*1.22)),Xe.fov=a,Xe.updateProjectionMatrix(),Pn=!1}var op={ArrowLeft:"l",ArrowRight:"r",ArrowUp:"u",ArrowDown:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"e",Space:"b",ShiftLeft:"w",ControlLeft:"s"};addEventListener("keydown",e=>{if(e.target.closest?.("input,select"))return;if(nt=="walk"){let r=lp[e.code];if(r){sr.add(r),e.preventDefault(),document.activeElement!=document.body&&document.activeElement.blur();return}if(e.repeat||e.metaKey)return;({KeyF:Pt.toggle,KeyQ:Pt.horn,KeyE:rl,Enter:rl,KeyC:il,KeyV:il,KeyT:$c,KeyM:Qc,KeyP:Cs,KeyG:pp,KeyR:()=>Ps(!0),KeyH:()=>Me("#help").toggleAttribute("hidden")})[e.code]?.();return}let t=op[e.code];if(t&&nt!="menu"&&(Zr.add(t),e.preventDefault()),!(e.repeat||e.metaKey)){if(e.code=="Enter"&&Me("#card").hidden===!1){nl();return}if(nt=="menu"){e.code=="Enter"&&!e.target.closest?.("button")&&sl();return}if(nt=="fly"&&e.code=="KeyG"){np();return}({KeyC:il,KeyT:$c,KeyM:Qc,KeyR:()=>{nl()},KeyP:Cs,KeyH:()=>Me("#help").toggleAttribute("hidden")})[e.code]?.()}}),addEventListener("keyup",e=>{Zr.delete(op[e.code]),sr.delete(lp[e.code])}),addEventListener("blur",()=>{Zr.clear(),sr.clear()});var Gr={x:0,y:0,on:!1},Gc=!1;function _x(e){let t=(Zr.has("r")?1:0)-(Zr.has("l")?1:0),r=(Zr.has("d")?1:0)-(Zr.has("u")?1:0),i=(Zr.has("e")?1:0)-(Zr.has("a")?1:0),a=(Zr.has("w")?1:0)-(Zr.has("s")?1:0);Ts&&(r=-r),Gr.on&&(t+=Gr.x,r+=Gr.y*(Ts?-1:1));let n=Zr.has("b")||Me("#brake").matches(":active"),s=[...navigator.getGamepads?.()||[]].find(Boolean);if(s){let o=l=>Math.abs(l)<.12?0:l;t+=o(s.axes[0]),r+=o(s.axes[1])*(Ts?-1:1),i+=o(s.axes[2]||0),a+=(s.buttons[7]?.value||0)-(s.buttons[6]?.value||0),n||=s.buttons[0]?.pressed}Ai.r=ft(t,-1,1),Ai.p=ft(r,-1,1),Ai.y=ft(i,-1,1),Ai.brake=n,a&&!Ri&&(H.thr=ft(H.thr+a*e*.55,0,1))}{let e=Me("#pad"),t=Me("#nub"),r=o=>{let l=e.getBoundingClientRect(),h=l.width/2,c=(o.clientX-l.left-h)/(h*.8),d=(o.clientY-l.top-h)/(h*.8),u=Math.hypot(c,d);u>1&&(c/=u,d/=u),Gr.x=c*Math.abs(c)*.4+c*.6,Gr.y=d*Math.abs(d)*.4+d*.6,t.style.transform=`translate(${c*h*.6}px,${d*h*.6}px)`};e.onpointerdown=o=>{e.setPointerCapture(o.pointerId),Gr.on=!0,r(o)},e.onpointermove=o=>Gr.on&&r(o),e.onpointerup=e.onpointercancel=()=>{Gr.on=!1,Gr.x=Gr.y=0,t.style.transform=""};let i=Me("#lever"),a=o=>{let l=i.getBoundingClientRect();H.thr=ft(1-(o.clientY-l.top-14)/(l.height-28),0,1)};i.onpointerdown=o=>{i.setPointerCapture(o.pointerId),Gc=!0,a(o)},i.onpointermove=o=>Gc&&a(o),i.onpointerup=i.onpointercancel=()=>Gc=!1;let n,s;ji.onpointerdown=o=>{nt=="walk"&&cp(),qt.on=!0,n=o.clientX,s=o.clientY,ji.setPointerCapture(o.pointerId)},ji.onpointermove=o=>{if(qt.on){if(nt=="walk"){if(document.pointerLockElement!=ji){let l=o.pointerType=="touch"?.0062:-.004;X.yaw-=(o.clientX-n)*Math.abs(l),X.pitch=ft(X.pitch-(o.clientY-s)*Math.abs(l)*.85,-1.35,1.35)}n=o.clientX,s=o.clientY;return}qt.x-=(o.clientX-n)*.0042,qt.y=ft(qt.y-(o.clientY-s)*.0036,-1.1,1.2),n=o.clientX,s=o.clientY}},ji.onpointerup=ji.onpointercancel=()=>qt.on=!1}var X={x:0,y:0,z:0,yaw:0,pitch:0,vx:0,vz:0,vy:0,gnd:!0,gait:0,sw:0,eye:0,third:!1,foot:0},sr=new Set,lp={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",KeyD:"r",ArrowLeft:"tl",ArrowRight:"tr",ShiftLeft:"run",ShiftRight:"run",ControlLeft:"down",Space:"jump"},dr=null,ca=null,tl=!1,Wc=(e,t)=>Ss.get(Math.floor(e/20)+","+Math.floor(t/20))||[],Xc=(e,t,r)=>{let[i,a]=bn(e,t,r);if(Math.abs(i)>e.l/2||Math.abs(a)>e.w/2)return null;if(!e.ramp)return e.y;let n=ft((e.l/2-Math.abs(i))/12,0,1),s=Mt(t,r);return Math.max(s,Hr(Math.min(s,e.y),e.y,n))};function jc(e,t,r){let i=Mt(e,t),a="soil";Sn(e,t)&&(a="stone");for(let n of Wc(e,t)){let s=Xc(n,e,t);s!==null&&s<=r+.55&&s>i-.02&&(i=s,a="stone")}return[i,a]}function Ki(e,t,r){for(let i of Wc(e,t)){let a=Xc(i,e,t);if(a!==null&&a>r+.55&&a<r+1.7&&Mt(e,t)<a-.5)return!0}return bt(e,t)<WL(e,t)-.5&&jc(e,t,r)[0]<WL(e,t)-.4}function qc(e,t,r,i){X.x=e,X.z=t,X.y=jc(e,t,1e4)[0],Wc(e,t).some(a=>Xc(a,e,t)!==null)||(X.y=Mt(e,t)),X.eye=X.y,X.vx=X.vz=X.vy=0,X.yaw=Math.atan2(-(r-e),-(i-t)),X.pitch=0,ca=null}var Yc=(e,t)=>{if(Kr(e,t,.5)||Ki(e,t,Mt(e,t)))return!1;let r=Mt(e,t);for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++)for(let n of Da.get(Math.floor(e/40)+i+","+(Math.floor(t/40)+a))||[])if(!(n.y0>r+1.6||n.y1<r+.5||n.t=="bridge"))if(n.rad!==void 0){if(Math.hypot(e-n.x,t-n.z)<(n.t=="a tree"?.4:n.rad)+.5)return!1}else{let[s,o]=bn(n,e,t);if(Math.abs(s)<n.l/2+.5&&Math.abs(o)<n.w/2+.5)return!1}return!0};function hp(e){if(Pt.off(),e.spot&&nt=="walk")return qc(...e.spot),void(Me("#places").hidden=!0);let t,r=1e9;for(let i=e.id=="river"?3:7;i<34;i+=1.5)for(let a=0;a<24;a++){let n=a/24*6.283,s=e.x+Math.sin(n)*i,o=e.z+Math.cos(n)*i;if(e.id=="river"?Math.abs(bn(zt.bridge,s,o)[1])<2:Yc(s,o)){let l=Math.abs(i-(e.id=="hall"?27:14))-(Sn(s,o)?7:0)-(PLACE.custom?e.id in PLACE.face?Math.cos(n-PLACE.face[e.id])*11:0:{ram:Math.cos(n)*9,school:Math.cos(n)*9,bus:0}[e.id]||0);l<r&&(r=l,t=[s,o])}}if(t&&!(nt=="fly"||nt=="crash"||nt=="landed")){if(qc(...t,e.x,e.z),e.id=="river"){let i=zt.bridge;X.y=X.eye=i.y,X.yaw+=1.2}Me("#places").hidden=!0,nt="walk"}}function Ps(e){if(Pt.off(),Me("#card").hidden=!0,Ri&&Cs(),qo(qi>0),nt!="menu"&&!e){let t=H.pos.x+3.4,r=H.pos.z+1.5;nt!="crash"&&H.ground?(Pk(),setTimeout(()=>or("Parked","The plane stays here. Walk up to it and press E to fly again."),60)):Rn(),qc(Yc(t,r)?t:H.pos.x+3.4,r,H.pos.x,H.pos.z)}else{nt=="walk"?Pk():Rn();let t=PLACE.lane||zt.lane.find(i=>Math.hypot(i.at(-1)[0]-29,i.at(-1)[1]+186)<8),r=Math.max(6,t.length-15);qc(t[r][0],-t[r][1],t[r-6][0],-t[r-6][1])}nt="walk",H.rpm=0,document.body.className="flying walking",Me("#bview").textContent=X.third?"View: From behind":"View: My eyes",Lt.start(),cp()}function Jc(){Pt.off(),wn=Me("#easy").value=="1",document.exitPointerLock?.(),tr.on=!1,qo(!1),La.hide=!0,nt=="walk"?Pk():Rn(),nt="fly",pr=0,document.body.className="flying inside",Me("#bview").textContent="View: Cockpit",Me("#say").hidden=Me("#act").hidden=Me("#places").hidden=!0,Lt.start(),or("Ready for take-off",matchMedia("(pointer:coarse)").matches?"Slide the throttle to full, then drag the stick down to climb. Shoot fires the guns.":"Hold W for full throttle. At about 80 km/h hold ↓ to lift the nose. X shoots.")}var cp=()=>{if(!matchMedia("(pointer:coarse)").matches)try{ji.requestPointerLock()?.catch?.(()=>{})}catch{}};document.addEventListener("mousemove",e=>{nt=="walk"&&document.pointerLockElement==ji&&(X.yaw-=ft(e.movementX,-120,120)*.0023,X.pitch=ft(X.pitch-ft(e.movementY,-120,120)*.002,-1.35,1.35))});function up(e){let t=(sr.has("f")?1:0)-(sr.has("b")?1:0),r=(sr.has("r")?1:0)-(sr.has("l")?1:0);X.yaw+=Pt.cur?0:((sr.has("tl")?1:0)-(sr.has("tr")?1:0))*e*1.9,Gr.on&&(t-=Gr.y,r+=Gr.x);let i=[...navigator.getGamepads?.()||[]].find(Boolean);if(i){let C=O=>Math.abs(O)<.15?0:O;r+=C(i.axes[0]),t-=C(i.axes[1]),X.yaw-=C(i.axes[2]||0)*e*2.4,X.pitch=ft(X.pitch-C(i.axes[3]||0)*e*1.8,-1.35,1.35)}if($i.legs&&([t,r]=$i.legs(X)),Qr.on)return dr=window.wild?.falling||X.y-Mt(X.x,X.z)>7?null:{label:"उतरा",en:"Land the saucer",fn:Qr.toggle},actNow(),window.wild?.falling?window.wild.fall(e,X):Qr.fly(e,t,r,sr,X);Pt.cur&&(r=ft(r+(sr.has("tr")?1:0)-(sr.has("tl")?1:0),-1,1));const a=t,n=r;let s=Math.hypot(t,r);s>1&&(t/=s,r/=s);let o=sr.has("run")||tl,l=o?5.4:2.1,h=Math.sin(X.yaw),c=Math.cos(X.yaw),d=(-h*t+c*r)*l,u=(-c*t-h*r)*l,m=1-Math.exp(-e*(X.gnd?11:2));Pt.cur?Pt.drive(e,a,ft(n,-1,1),o):(X.vx+=(d-X.vx)*m,X.vz+=(u-X.vz)*m,sr.has("jump")&&X.gnd&&(X.vy=4.1,X.gnd=!1));let _=X.x+X.vx*e,y=X.z+X.vz*e;Ki(_,y,X.y)&&(Ki(_,X.z,X.y)?Ki(X.x,y,X.y)?(_=X.x,y=X.z):_=X.x:y=X.z);let g=Pt.cur?.46:.32;for(let C=0;C<2;C++)for(let O=-1;O<=1;O++)for(let N=-1;N<=1;N++)for(let B of Da.get(Math.floor(_/40)+O+","+(Math.floor(y/40)+N))||[]){if(B.t=="bridge"||B.y1<X.y+.5||B.y0>X.y+1.65)continue;if(B.rad!==void 0){let K=(B.t=="a tree"?.3:B.t=="a pylon"?1.5:B.rad)+g,ie=_-B.x,we=y-B.z,Ae=Math.hypot(ie,we);Ae<K&&Ae>.001&&(_=B.x+ie/Ae*K,y=B.z+we/Ae*K);continue}let[F,z]=bn(B,_,y),j=B.l/2+g,G=B.w/2+g;if(Math.abs(F)<j&&Math.abs(z)<G){let K=j-Math.abs(F),ie=G-Math.abs(z),we=K<ie?Math.sign(F)*j:F,Ae=K<ie?z:Math.sign(z)*G,Ke=Math.cos(B.a),Ze=Math.sin(B.a);_=B.x+we*Ke+Ae*Ze,y=B.z-we*Ze+Ae*Ke}}{let C=_-H.pos.x,O=y-H.pos.z,N=Math.hypot(C,O);N<1.7&&N>.01&&Math.abs(X.y-H.pos.y)<4&&(_=H.pos.x+C/N*1.7,y=H.pos.z+O/N*1.7);for(let B of Ca){let F=_-B.x,z=y-B.z,j=F*F+z*z;if(j<.3&&j>1e-4&&Math.abs(B.y-X.y)<1.5){let G=.55/Math.sqrt(j);_=B.x+F*G,y=B.z+z*G}}}let f=Math.hypot(_,y);f>la&&(_*=la/f,y*=la/f,Qo<=0&&or("गावाची हद्द","This is the edge of the 1 km circle around the Grampanchayat.")),Ki(_,y,X.y)&&(_=X.x,y=X.z);let x=Math.hypot(_-X.x,y-X.z)/Math.max(e,.001);X.x=_,X.z=y;let[w,S]=jc(_,y,X.y);X.vy-=11*e;let P=X.y+X.vy*e;P<=w||X.gnd&&X.y-w<.5?(!X.gnd&&X.vy<-3&&Lt.step(S,1.6),X.y=w,X.vy=0,X.gnd=!0):(X.y=P,X.gnd=!1),X.eye+=(X.y-X.eye)*(1-Math.exp(-e*16)),X.sw+=(Math.min(1,x/1.8)-X.sw)*Math.min(1,e*9),X.gnd&&!Pt.cur&&(X.gait+=x*e*(x>3?2.5:4)),X.speed=x,Pt.cur&&Pt.settle(e,x);let R=Math.floor(X.gait/Math.PI);!Pt.cur&&R!=X.foot&&x>.4&&(X.foot=R,Lt.step(S,o?1.2:.8)),tr.x=X.x,tr.z=X.z,tr.on=!0;let M=La;if(M.hide=!X.third||Qr.on,M.x=X.x,M.z=X.z,M.y=X.eye,M.sw=X.sw,M.gait=X.gait,x>.3){let C=Math.atan2(X.vx,X.vz);M.yaw+=Math.atan2(Math.sin(C-M.yaw),Math.cos(C-M.yaw))*Math.min(1,e*10)}Pt.cur?Pt.pose(M):M.mode="me",dr=null;let p=2.5,v=-h,A=-c;for(let C of Ca){let O=C.x-X.x,N=C.z-X.z,B=Math.hypot(O,N);B<p&&(O*v+N*A)/Math.max(B,.01)>.45&&!(C.talk>0)&&(p=B,dr={label:"बोला",en:"Talk",person:C})}for(let C of gs)C.label&&Math.hypot(C.x-X.x,C.z-X.z)<C.r&&(dr=C);if(Math.hypot(H.pos.x-X.x,H.pos.z-X.z)<4.6&&(dr={label:"विमानात बसा",en:"Fly Sato-92",fn:Jc}),Pt.cur)dr=Math.abs(Pt.cur.v)<3?{label:"उतरा",en:"Get off",fn:Pt.off}:null;else{const C=Pt.nearest(2.4);C&&(!dr||dr.person&&Math.hypot(C.x-X.x,C.z-X.z)<p)&&(dr={label:"बसा",en:"Ride "+Pt.KIND[C.kind].en.toLowerCase(),fn:()=>Pt.mount(C)})}Qr.near&&!Pt.cur&&(dr={label:"तबकडीत बसा",en:"Fly the saucer",fn:Qr.toggle}),actNow()}function actNow(){let T=Me("#act");if(T.hidden=!dr,dr){let C=PLACE.t(dr.label)+(PLACE.t(dr.label)==dr.en?"":" · "+dr.en);T.firstChild.textContent!=C&&(T.firstChild.textContent=C)}}function rl(){if(!(nt!="walk"||!dr))if(dr.person){let e=dr.person,t=Fd(e);e.talk=5,ca={p:e,t:5},Me("#say b").textContent=t[0],Me("#say span").textContent=t[1],Me("#say").hidden=!1,Lt.voice(/^w/.test(e.t)?215:e.t=="boy"?290:125)}else dr.tea?(Lt.ding(),or("गरम चहा!","Hot tea in hand. Sit on the bench and watch SH116 go by.")):dr.fn(Lt)}function yx(e){const t=Pt.cur;t&&Pt.camera(e);let r=X.third||t?0:Math.sin(X.gait*2)*.022*X.sw,i=X.third||t?0:Math.cos(X.gait)*.016*X.sw;Xe.up.set(0,1,0),Xe.view?.enabled&&Xe.clearViewOffset(),Yi.setFromEuler(Tn.set(X.pitch,X.yaw,0,"YXZ"));let a=X.x,n=X.eye+(t?Pt.KIND[t.kind].seat:Qr.on?2.6:1.6)+r,s=X.z;if(!X.third)Xe.position.set(a+Math.cos(X.yaw)*i+(t?Math.sin(t.h+Math.PI)*.12:0),n,s-Math.sin(X.yaw)*i+(t?Math.cos(t.h+Math.PI)*.12:0)),Xe.quaternion.copy(Yi);else{let o=mt.set(t?.15:.45,t?.6:.35,t?4.3:Qr.on?9:3.3).applyQuaternion(Yi),l=.12;for(let h=2;h<=16;h++){let c=h/16,d=a+o.x*c,u=n+o.y*c,m=s+o.z*c,_=Kr(d,m,.25);if(Mt(d,m)>u-.25||_&&u<bt(_.x,_.z)+5)break;l=c}Xe.position.set(a+o.x*l,n+o.y*l,s+o.z*l),Xe.quaternion.copy(Yi)}Xe.fov=(Xe.aspect<.8?82:68)+(t?Math.min(10,Math.abs(t.v)*.5):0),Xe.updateProjectionMatrix(),wi.position.copy(Xe.position),wi.target.position.copy(Xe.position).add(mt.set(0,-.06,-1).applyQuaternion(Xe.quaternion)),wi.target.updateMatrixWorld()}function xx(e){if(ca){ca.t-=e;let t=ca.p;if(ca.t<=0||Math.hypot(t.x-X.x,t.z-X.z)>7)ca=null,Me("#say").hidden=!0;else{mt.set(t.x,t.y+(t.mode=="sit"?1.45:1.86)*t.s,t.z);let r=Nr.copy(mt).sub(Xe.position).dot(An.set(0,0,-1).applyQuaternion(Xe.quaternion));mt.project(Xe),Me("#say").style.visibility=r>0?"":"hidden",Me("#say").style.transform=`translate(-50%,-100%) translate(${ft(mt.x*.5*rec4k.vw+innerWidth/2,150,innerWidth-150)}px,${ft(-mt.y*.5*rec4k.vh+innerHeight/2,190,innerHeight-160)}px)`}}for(let t of Xt)if(!Ar.has(t.id)&&Math.hypot(X.x-t.x,X.z-t.z)<({river:60,hall:30,strip:40,bus:13,ufo:Qr.on?-1:6}[t.id]||19)){Ar.add(t.id);let r=Xt.length}}var Kc=[["Morning",7.6],["Noon",11.6],["Golden hour",16.9],["Sunset",17.95],["Night",20.5]],dp=2,pp=()=>{let e=Me("#places");e.hidden=!e.hidden,e.hidden||document.exitPointerLock?.()};function il(){if(nt=="walk"){X.third=!X.third,Me("#bview").textContent=X.third?"View: From behind":"View: My eyes";return}pr=(pr+1)%ip.length,Pn=!0,qt.x=qt.y=0,qt.keep=pr==4,Me("#bview").textContent="View: "+ip[pr],document.body.classList.toggle("inside",pr==0)}function al(e){dp=e;let t=Kc[e][1];for(;t<Ei-2;)t+=24;Fa=t,Me("#btime").textContent="Time: "+Kc[e][0],Me("#tsel").value=e}var $c=()=>{al((dp+1)%Kc.length),window.pals?.time(dp)},Zc=()=>{As=!As,Me("#blab").setAttribute("aria-pressed",As),As||(Me("#labels").replaceChildren(),Ln.length=0)},Qc=()=>{Lt.mute(!Lt.muted),Me("#bsnd").textContent=Lt.muted?"Sound: off":"Sound: on"},Cs=()=>{Ri=!Ri,Lt.pause(Ri),Me("#bpause").textContent=Ri?"Resume":"Pause",Me("#paused").hidden=!Ri};function nl(){if(nt=="walk")return Ps(!0);Me("#card").hidden=!0,Ri&&Cs(),Rn(),nt="fly"}function fp(e,t,r){Me("#card h2").textContent=PLACE.t(e),Me("#card p").textContent=t,Me("#card button").textContent=r,setTimeout(()=>{Me("#card").hidden=!1,Me("#card button").focus({preventScroll:!0})},700)}function or(e,t){Me("#toast b").textContent=PLACE.t(e),Me("#toast span").textContent=PLACE.t(t),Me("#toast").classList.add("on"),Qo=5.5}function sl(e){$i.fly=e===!0,wn=Me("#easy").value=="1",Ts=Me("#inv").checked;try{localStorage.sulambi=JSON.stringify({easy:wn,inv:Ts})}catch{}document.body.className="flying"+(pr?"":" inside"),Ar.clear(),al(+Me("#tsel").value),$i.fly?Jc():(Ps(!0),or("Welcome to Villageverse!",matchMedia("(pointer:coarse)").matches?"Left thumb walks, right thumb looks around.":"W A S D to walk, mouse to look, Shift to run, F to ride. Esc frees the mouse."))}var Ln=[],e0=Me("#map"),Pe=e0.getContext("2d"),mp,t0;function Mx(){let e=e0.width,t=e/300,r=e/2;Pe.save(),Pe.clearRect(0,0,e,e),Pe.beginPath(),Pe.arc(r,r,r-2,0,7),Pe.clip();let i=t0.width/4e3;Pe.fillStyle="#7d8748",Pe.fillRect(0,0,e,e),Pe.drawImage(t0,(X.x+2e3-150)*i,(X.z+2e3-150)*i,300*i,300*i,0,0,e,e);let a=(n,s)=>r+(n-s)*t;for(let n of xs.buildings){let s=n.o;!s||Math.abs(s.x-X.x)>170||Math.abs(s.z-X.z)>170||(Pe.save(),Pe.translate(a(s.x,X.x),a(s.z,X.z)),Pe.rotate(-s.a),Pe.fillStyle="#a8452b",Pe.strokeStyle="#ffe9c8",Pe.lineWidth=1.5,Pe.fillRect(-s.l/2*t,-s.w/2*t,s.l*t,s.w*t),Pe.strokeRect(-s.l/2*t,-s.w/2*t,s.l*t,s.w*t),Pe.restore())}if(TN.on){const B=TN.box,q=TN.W(B.P0,0),w=TN.W(B.P1,0);Pe.save(),Pe.strokeStyle="#8fd8e8",Pe.lineWidth=6,Pe.setLineDash([9,7]),Pe.beginPath(),Pe.moveTo(r+(q[0]-X.x)*t,r+(q[1]-X.z)*t),Pe.lineTo(r+(w[0]-X.x)*t,r+(w[1]-X.z)*t),Pe.stroke(),Pe.restore()}Pe.textAlign="center";for(let n of Xt){let s=(n.x-X.x)*t,o=(n.z-X.z)*t,l=Math.hypot(s,o),h=r-16;l>h&&(s*=h/l,o*=h/l),Pe.fillStyle=n.id=="ufo"?"#6dff6a":n.id=="strip"?"#ff9a2e":Ar.has(n.id)?"#ffd21e":"#fff",Pe.strokeStyle="#16213f",Pe.lineWidth=3,Pe.beginPath(),Pe.arc(r+s,r+o,8,0,7),Pe.fill(),Pe.stroke()}Pt.map(Pe,t,r),window.wild?.map(Pe,t,r,X.x,X.z),window.pals?.map(Pe,t,r,X.x,X.z),Pe.translate(r,r),Pe.rotate(-X.yaw),Pe.fillStyle="rgba(255,210,30,.35)",Pe.beginPath(),Pe.moveTo(0,0),Pe.lineTo(-46,-86),Pe.lineTo(46,-86),Pe.fill(),Pe.fillStyle="#f5b80e",Pe.strokeStyle="#16213f",Pe.lineWidth=3,Pe.beginPath(),Pe.moveTo(0,-17),Pe.lineTo(11,12),Pe.lineTo(0,6),Pe.lineTo(-11,12),Pe.closePath(),Pe.fill(),Pe.stroke(),Pe.restore()}function Sx(){if(nt=="walk")return Mx();let e=e0.width,t=1180,r=e/2/t;Pe.save(),Pe.clearRect(0,0,e,e),Pe.beginPath(),Pe.arc(e/2,e/2,e/2-2,0,7),Pe.clip();let i=4e3*r;Pe.drawImage(mp,e/2-i/2,e/2-i/2,i,i),Pe.fillStyle="rgba(10,18,40,.18)",Pe.fillRect(0,0,e,e);let a=s=>e/2+s*r;Pe.setLineDash([7,6]),Pe.lineWidth=2.5,Pe.strokeStyle="#fff",Pe.beginPath(),Pe.arc(e/2,e/2,la*r,0,7),Pe.stroke(),Pe.setLineDash([]);let n=Ms();Pe.strokeStyle="#ffd21e",Pe.lineWidth=6,Pe.beginPath(),Pe.moveTo(a(n.x+n.dx*n.s0),a(n.z+n.dz*n.s0)),Pe.lineTo(a(n.x+n.dx*n.s1),a(n.z+n.dz*n.s1)),Pe.stroke();for(let s of Cn())Pe.fillStyle=Ar.has(s.id)?"#ffd21e":"#fff",Pe.strokeStyle="#16213f",Pe.lineWidth=2,Pe.beginPath(),Pe.arc(a(s.x),a(s.z),5,0,7),Pe.fill(),Pe.stroke();window.wild?.map(Pe,r,e/2,0,0),window.pals?.map(Pe,r,e/2,0,0),Pe.translate(a(ft(H.pos.x,-1150,1150)),a(ft(H.pos.z,-1150,1150))),Pe.rotate(-H.yaw),Pe.fillStyle="#f5b80e",Pe.strokeStyle="#16213f",Pe.lineWidth=3,Pe.beginPath(),Pe.moveTo(0,-15),Pe.lineTo(10,11),Pe.lineTo(0,5),Pe.lineTo(-10,11),Pe.closePath(),Pe.stroke(),Pe.fill(),Pe.restore()}var bx=0;function wx(e){let t=nt=="walk",r=H.vel.length(),i=t?Math.hypot(X.x,X.z):Math.hypot(H.pos.x,H.pos.z),a=mt.set(0,0,-1).applyQuaternion(H.q),n=(Math.atan2(a.x,-a.z)*57.296+360)%360;if(H.hdg=n,bx++%4==0){Me("#spd").textContent=Math.round(r*3.6),Me("#alt").textContent=Math.round(H.agl||0),Me("#hd").textContent=String(Math.round(n)%360).padStart(3,"0")+"° "+["N","NE","E","SE","S","SW","W","NW"][Math.round(n/45)%8],Me("#lv").style.height=H.thr*100+"%",Me("#thr").textContent=Math.round(H.thr*100)+"%",Me("#dist").textContent=(i/1e3).toFixed(2)+" km",Sx();let s=!t&&!H.ground&&r<19.6&&H.agl>3,o=t?"":En?"Edge of the 1 km circle: turning you back to the village":i>la-230&&!H.ground?"Close to the 1 km edge. Turn back":s?"Too slow! Add power, lower the nose":"";Me("#warn").textContent=o,Me("#warn").hidden=!o}if(t)xx(e);else if(!H.ground||H.air){for(let s of Cn())if(!Ar.has(s.id)&&Math.hypot(H.pos.x-s.x,H.pos.z-s.z)<s.r&&H.agl<170){Ar.add(s.id);let o=Cn().length}}Me("#seen").textContent=t?`${Ar.size}/${Xt.length} places`:`${Cn().filter(s=>Ar.has(s.id)).length}/${Cn().length} places`,Qo>0&&(Qo-=e)<=0&&Me("#toast").classList.remove("on")}var Pt=(()=>{const e={bike:{mr:"मोटरसायकल",en:"Motorcycle",top:14,boost:20,acc:5.2,brake:12,coast:1.5,turn:1.9,seat:1.48,lift:.1,wheel:.32},cycle:{mr:"सायकल",en:"Bicycle",top:5.5,boost:8.5,acc:2.4,brake:7,coast:.6,turn:2.1,seat:1.56,lift:.19,wheel:.34}},t=[];let r=null,i=!1,a=9,n=0,s=null,o=0,l=null,h=null,c=0,d=0,u="";const m=I=>Math.atan2(Math.sin(I),Math.cos(I)),_=()=>new ct({vertexColors:!0,roughness:.55,metalness:.15,side:pt}),y=(I,re)=>{const $=new $e(Fr(I),re);return $.castShadow=$.receiveShadow=!0,$},g=(I,re,$,oe,D)=>{const Y=new V(...re),q=new V(...$).sub(Y),L=q.length(),he=new vr().setFromUnitVectors(new V(0,1,0),q.normalize()),ue=new Ht(oe,oe,L,8).applyQuaternion(he);W(I,ue,D,(re[0]+$[0])/2,(re[1]+$[1])/2,(re[2]+$[2])/2)};function f(I){return re=>{const $=I=="bike",oe=$?.27:.32;W(re,new er(oe,$?.055:.022,10,28),"#19191b",0,0,0,[1,1,1],[0,Math.PI/2,0]),W(re,new er(oe-($?.07:.035),.012,6,28),"#c8ccd0",0,0,0,[1,1,1],[0,Math.PI/2,0]),W(re,Je,"#aeb4ba",0,0,0,[.05,.13,.05],[0,0,Math.PI/2]);for(let D=0;D<($?6:10);D++)W(re,it,"#d5d9dc",0,0,0,[.008,(oe-.05)*2,.012],[D*Math.PI/($?6:10),0,0])}}function x(I){const re=_(),$=new At,oe=new At,D=new At,Y=new At,q=new At;$.add(oe),oe.add(D),D.position.set(0,0,.42);const L=I=="bike",he=e[I].wheel,ue=L?.62:.54,pe=Fr(f(I));for(const[E,b,k]of[[Y,D,ue-.42],[q,oe,-ue]]){E.position.set(0,he,k);const J=new $e(pe,re);J.castShadow=!0,E.add(J),b.add(E)}if(L)oe.add(y(E=>{W(E,Le,"#a81414",0,.82,.14,[.15,.14,.28]),W(E,it,"#f6f1e4",0,.87,.14,[.29,.02,.3]),W(E,Le,"#17171a",0,.83,-.28,[.13,.065,.38]),W(E,Le,"#a81414",0,.68,-.46,[.11,.13,.26]),W(E,it,"#6f7378",0,.46,.08,[.22,.28,.32]);for(let b=0;b<5;b++)W(E,it,"#aeb4ba",0,.37+b*.05,.08,[.25,.012,.35]);W(E,Je,"#c8ccd0",.15,.32,-.38,[.045,.8,.045],[Math.PI/2,0,0]),g(E,[0,.8,.38],[0,.45,.2],.03,"#222");for(const b of[-1,1])g(E,[b*.08,.32,-ue],[b*.08,.55,-.1],.018,"#333"),g(E,[b*.11,.34,-ue],[b*.11,.72,-.42],.022,"#c8ccd0"),W(E,Je,"#222",b*.19,.3,.12,[.025,.14,.025],[0,0,Math.PI/2]);W(E,it,"#e8442f",0,.72,-.73,[.1,.07,.03]),W(E,it,"#f6f6f6",0,.58,-.86,[.22,.12,.012]),g(E,[-.14,.82,-.55],[.14,.82,-.55],.012,"#c8ccd0")},re)),D.add(y(E=>{for(const b of[-1,1])g(E,[b*.075,he,ue-.42],[b*.075,1,-.03],.022,"#c8ccd0"),g(E,[b*.06,1.02,-.04],[b*.34,1.05,-.1],.015,"#c8ccd0"),g(E,[b*.25,1.047,-.082],[b*.36,1.052,-.105],.025,"#17171a"),g(E,[b*.18,1.03,-.07],[b*.26,1.2,-.08],.007,"#c8ccd0"),W(E,Le,"#20262c",b*.27,1.23,-.08,[.06,.04,.012]);W(E,Le,"#a81414",0,.94,.08,[.13,.12,.1]),W(E,Le,"#fff6cf",0,.94,.16,[.085,.085,.03]),W(E,Je,"#14161a",0,1.07,-.01,[.07,.04,.07],[-.5,0,0]),W(E,Je,"#f4ead2",0,1.093,-.022,[.052,.004,.052],[-.5,0,0]),W(E,it,"#a81414",0,.66,.2,[.13,.03,.36]);for(let b=0;b<9;b++)W(E,Le,b%2?"#f5a01c":"#ef6f14",-.12+b*.03,.99-Math.sin(b/8*Math.PI)*.06,.15,[.018,.018,.018])},re));else{const E="#1d6a4a";oe.add(y(b=>{g(b,[0,.34,-ue],[0,.34,-.05],.014,E),g(b,[0,.34,-ue],[0,.8,-.18],.013,E),g(b,[0,.34,-.05],[0,.9,-.2],.017,E),g(b,[0,.34,-.05],[0,.85,.38],.017,E),g(b,[0,.82,-.18],[0,.88,.37],.017,E),W(b,Le,"#5a3018",0,.93,-.22,[.085,.035,.15]),W(b,it,"#9aa0a5",0,.72,-.62,[.18,.02,.34]),W(b,new er(.09,.012,6,20),"#8b9298",.05,.34,-.05,[1,1,1],[0,Math.PI/2,0]),g(b,[-.15,.25,-.02],[.15,.43,-.08],.011,"#8b9298");for(const k of[-1,1])W(b,it,"#222",k*.17,k<0?.25:.43,k<0?-.02:-.08,[.09,.025,.06])},re)),D.add(y(b=>{g(b,[0,he,ue-.42],[0,1.02,-.09],.017,E),g(b,[-.27,1.05,-.12],[.27,1.05,-.12],.013,"#c9ced2");for(const k of[-1,1])g(b,[k*.2,1.05,-.12],[k*.3,1.04,-.14],.022,"#17171a");W(b,Le,"#e5c04a",.1,1.08,-.11,[.035,.025,.035]),W(b,it,"#8a6a3c",0,.9,.12,[.3,.16,.2]);for(let k=0;k<6;k++)W(b,Le,k%2?"#4f9a3a":"#f59a1b",-.1+k%3*.1,1,.08+(k>2?.08:0),[.045,.04,.045])},re))}return HD.bike(I,{root:$,tilt:oe,steer:D,front:Y,rear:q})}const w=I=>{I.ob={x:I.x,z:I.z,rad:.4,y0:-99,y1:I.y+1.2,t:"prop"},$t(I.ob)},S=I=>{for(const re of Da.values())for(let $=re.length-1;$>=0;$--)(re[$]===I.ob||re[$].t=="prop"&&Math.abs(re[$].x-I.x)<1e-6&&Math.abs(re[$].z-I.z)<1e-6)&&re.splice($,1);I.ob=null},P=I=>{I.g.root.position.set(I.x,I.y+.025,I.z),I.g.root.rotation.set(0,I.h,0)};function R(I,re,$){let oe=$,D=-1e9;for(let Y=0;Y<16;Y++){const q=(Y%2?1:-1)*Math.ceil(Y/2)*.392,L=$+q;let he=1;for(;he<14&&Yc(I+Math.sin(L)*he,re+Math.cos(L)*he);)he++;const ue=he-Math.abs(q)*1.2;ue>D&&(D=ue,oe=L)}return m(oe)}function M(I,re,$,oe,D,Y,q,L){t.push({kind:I,mesh:re,index:$,x:oe,y:D,z:Y,h:q,s:L,v:0,g:null})}function p(I){I.g||(I.mesh&&(I.mesh.setMatrixAt(I.index,new wt().makeScale(0,0,0)),I.mesh.instanceMatrix.needsUpdate=!0),I.g=x(I.kind),Vt.add(I.g.root),P(I))}const v=(I,re)=>!Kr(I,re,.5)&&!PLACE.busy?.(I,re,1)&&!Ki(I,re,Mt(I,re))&&Math.hypot(I,re)<la-5&&(!Qr.park||Math.hypot(Qr.park.x-I,Qr.park.z-re)>4.2)&&t.every($=>Math.hypot($.x-I,$.z-re)>1.4);function A(I,re,$,oe,D,Y){for(let q=Y;q<Y+14;q+=.8)for(let L=0;L<16;L++){const he=(oe===void 0?0:Math.atan2(oe-re,D-$))+(L%2?1:-1)*Math.ceil(L/2)*.39,ue=re+Math.sin(he)*q,pe=$+Math.cos(he)*q;if(!v(ue,pe))continue;const E={kind:I,mesh:null,x:ue,z:pe,y:Br(ue,pe),h:R(ue,pe,oe===void 0?he+Math.PI/2:he),v:0,s:1,g:null};return t.push(E),w(E),p(E),E}}function T(){if(i)return;i=!0;const I=X.x-Math.sin(X.yaw)*10,re=X.z-Math.cos(X.yaw)*10;A("bike",X.x,X.z,I-3,re,4),A("cycle",X.x,X.z,I+3,re,4);for(const $ of Xt)$.id!="ufo"&&(A($.id=="school"||$.id=="river"?"cycle":"bike",$.x,$.z,void 0,void 0,$.id=="hall"||$.id=="school"?17:8),($.id=="bus"||$.id=="ram"||$.id=="strip")&&A("cycle",$.x,$.z,void 0,void 0,10))}function C(I){let re=null,$=I;for(const oe of t){const D=Math.hypot(oe.x-X.x,oe.z-X.z);D<$&&Math.abs(oe.y-X.y)<2&&($=D,re=oe)}return re}function O(I){if(r||!I||nt!="walk")return;p(I),S(I),r=I,I.v=0,I.h=R(I.x,I.z,I.h),X.x=I.x,X.z=I.z,X.y=X.eye=Br(I.x,I.z),X.yaw=n=m(I.h+Math.PI),X.pitch=-.2,X.vx=X.vz=X.vy=0,ca=null,a=9,Me("#say").hidden=!0;const re=e[I.kind];or(re.mr+" · "+re.en,matchMedia("(pointer:coarse)").matches?"Left stick: up to go, down to brake, sideways to steer.":"W go, S brake, A D steer, Shift faster, Q horn, F get off."),Lt.ding()}function N(){if(Qr.abort(),!r)return;const I=r;r=null,I.v=0,I.x=X.x,I.z=X.z,I.y=Br(I.x,I.z),P(I),I.g.tilt.rotation.set(0,0,0),I.g.steer.rotation.y=0;for(const re of[1,-1,0]){const $=I.x+Math.cos(I.h)*re*.95,oe=I.z-Math.sin(I.h)*re*.95;if(!Kr($,oe,.35)&&!Ki($,oe,X.y)){X.x=$,X.z=oe;break}}w(I),X.vx=X.vz=0,La.mode="me",La.lean=0,La.roll=0,z(0,0)}const B=()=>{if(nt=="walk"){if(Qr.on||Qr.near)return Qr.toggle();if(r){if(Math.abs(r.v)>3)return or("Slow down first","Brake, then get off.");N()}else{const I=C(3);I?O(I):or("Nothing to ride here","Walk up to a motorcycle, a bicycle or the flying saucer, then press F. Or press Fly at the top.")}}};function F(){if(!(!r||nt!="walk")){r.kind=="cycle"?Lt.ring(.12):(Lt.tone(415,.32,.09,"square",415),Lt.tone(520,.32,.07,"square",520));for(const I of Ca){const re=I.x-X.x,$=I.z-X.z,oe=Math.hypot(re,$);oe<12&&oe>.1&&I.mode!="sit"&&!(I.talk>0)&&!I.wave&&(I.wv=1.6,I.wave=!0)}}}function z(I,re){const $=Lt.c;if(!$)return;if(!s){const L=$.createGain(),he=$.createBiquadFilter(),ue=$.createOscillator(),pe=$.createOscillator();L.gain.value=0,he.type="lowpass",he.frequency.value=500,ue.type="sawtooth",pe.type="square",ue.connect(he),pe.connect(he),he.connect(L).connect(Lt.m),ue.start(),pe.start(),s={g:L,f:he,a:ue,b:pe}}const oe=$.currentTime,D=Math.abs(I),Y=Math.min(3,Math.floor(D/5)),q=38+(D-Y*5)*9+Y*7;s.a.frequency.setTargetAtTime(q,oe,.06),s.b.frequency.setTargetAtTime(q*.503,oe,.06),s.f.frequency.setTargetAtTime(280+D*45,oe,.08),s.g.gain.setTargetAtTime(re?.045+Math.min(.05,D*.004):0,oe,.08)}function j(I,re,$,oe){const D=r,Y=e[D.kind],q=sr.has("jump")||sr.has("brake");let L=D.v;const he=Math.sin(D.h),ue=Math.cos(D.h),pe=ft((Mt(X.x+he,X.z+ue)-Mt(X.x-he,X.z-ue))/2,-.12,.12),E=oe?Y.boost:Y.top,b=(J,le)=>Math.abs(J)<=le?0:J-Math.sign(J)*le;q?L=b(L,Y.brake*I):re>.05?L=L<-.1?b(L,Y.brake*I):L<E*re?Math.min(E*re,L+Y.acc*(1-.6*Math.max(0,L)/Y.boost)*I):b(L,Y.coast*2*I):re<-.05?L=L>.3?b(L,Y.brake*-re*I):Math.max(-1.4,L-2*I):L=b(L,Y.coast*I),(Math.abs(L)>.3||re)&&(L-=pe*(D.kind=="cycle"?3.2:1.2)*I);const k=-$*Y.turn*ft(L/2.5,-1,1)/(1+Math.abs(L)/16);return D.h=m(D.h+k*I),X.yaw+=k*I,D.v=L,D.lean=ft(Math.atan(L*k/9.8),-.45,.45),D.st=-$*.42/(1+Math.abs(L)/6),X.vx=Math.sin(D.h)*L,X.vz=Math.cos(D.h)*L,[X.vx,X.vz]}function G(I,re){const $=r,oe=Math.abs($.v);oe>1.5&&re<oe*.55&&(oe>6&&(Lt.thud(.6),Rs=.4),$.v=Math.sign($.v)*re*.5),$.x=X.x,$.z=X.z,$.y=X.eye,P($);const D=$.g,Y=$.lean||0;D.tilt.rotation.z+=(-Y-D.tilt.rotation.z)*Math.min(1,I*7),D.steer.rotation.y+=(($.st||0)-D.steer.rotation.y)*Math.min(1,I*10);const q=Math.sin($.h),L=Math.cos($.h);D.tilt.rotation.x+=(-Math.atan2(Mt($.x+q*.6,$.z+L*.6)-Mt($.x-q*.6,$.z-L*.6),1.2)*.8-D.tilt.rotation.x)*Math.min(1,I*8);const he=$.v*I/e[$.kind].wheel;D.front.rotation.x+=he,D.rear.rotation.x+=he,X.gait+=$.kind=="cycle"?Math.min(9,oe*1.6)*I*(oe>.2):0,$.kind=="cycle"&&(o-=I*oe,o<0&&oe>.5&&(o=1.3,Lt.tone(1800,.025,.012,"square",1200))),z($.v,$.kind=="bike"&&!Ri)}function K(I){const re=r;I.mode="ride",I.kind=re.kind,I.x=X.x-Math.sin(re.h)*.2,I.z=X.z-Math.cos(re.h)*.2,I.y=X.eye+e[re.kind].lift,I.yaw=re.h,I.lean=.2+(re.kind=="bike"&&Math.abs(re.v)>14?.12:0),I.roll=re.g.tilt.rotation.z,I.gait=X.gait}const ie=[["दूध","Take the milk cans"],["डबा","Deliver the lunch tiffin"],["फुलांचे हार","Carry the marigold garlands"],["टपाल","Drop off the post"],["गूळ","Deliver fresh jaggery"],["औषध","Rush the medicine"]];let we=null;function Ae(){const I=Xt.filter(oe=>Math.hypot(oe.x-X.x,oe.z-X.z)>90&&oe!==h?.to&&oe.id!="ufo"&&oe.id!="strip"),re=I[(d*5+2)%I.length],$=ie[d%ie.length];if(d++,h={to:re,load:$,t:0,d0:Math.hypot(re.x-X.x,re.z-X.z)},!we){const oe=new oi({color:"#ffd21e",transparent:!0,opacity:.3,depthWrite:!1,blending:Ni,side:pt,fog:!1});we=new At;const D=new $e(new Ht(1.1,1.1,60,20,1,!0),oe);D.position.y=30;const Y=new $e(new er(4,.18,8,48).rotateX(Math.PI/2),oe);Y.position.y=.6,we.add(D,Y),Vt.add(we)}we.position.set(re.x,Mt(re.x,re.z),re.z),we.visible=!0,or(PLACE.t($[0])+" · Errand",`${$[1]} to ${re.en}.`)}function Ke(){nt=="walk"&&(h?(h=null,we.visible=!1,or("Errand dropped","Press J or Errands to take another.")):Ae())}const Ze=[];function de(){const I=zt.lane.filter(re=>re.length>30&&Math.hypot(re[0][0],re[0][1])<420).sort((re,$)=>Math.hypot(re[0][0]-PLACE.gate[0],re[0][1]-PLACE.gate[1])-Math.hypot($[0][0]-PLACE.gate[0],$[0][1]-PLACE.gate[1]));for(let re=0;re<Math.min(3,I.length);re++)Ze.push({p:I[re],d:8+re*20,dir:1,v:1.15,bulls:[-1,1].map(()=>new zr("cow",{mode:"me",s:.98})),g:null,x:0,z:0,y:0,h:0})}function ve(I,re){if(!I.g){I.g=y(Dd.cart,_());const E=y(b=>{for(let k=0;k<5;k++)W(b,Le,k%2?"#cdb68c":"#b89d6e",(k%2-.5)*.5,1.24+(k>3?.3:0),-.8+k%4*.45,[.36,.22,.27])},_());I.g.add(E),Vt.add(I.g)}const $=(I.p.length-2)*3,oe=Math.hypot(X.x-I.x,X.z-I.z)<6&&(X.x-I.x)*Math.sin(I.h)+(X.z-I.z)*Math.cos(I.h)>0;oe||(I.d+=I.v*I.dir*re),I.d>$&&(I.d=$,I.dir=-1),I.d<0&&(I.d=0,I.dir=1);const D=Math.min(Math.floor(I.d/3),I.p.length-2),Y=I.d/3-D,q=I.p[D],L=I.p[D+1],he=L[0]-q[0],ue=L[1]-q[1];I.x=q[0]+he*Y,I.z=-(q[1]+ue*Y),I.y=Br(I.x,I.z);const pe=Math.atan2(he*I.dir,-ue*I.dir);I.h=I.moved?I.h+m(pe-I.h)*Math.min(1,re*2):pe,I.moved=!0,I.g.position.set(I.x,I.y,I.z),I.g.rotation.y=I.h,I.bulls.forEach((E,b)=>{const k=b?.48:-.48;E.x=I.x+Math.sin(I.h)*2.7+Math.cos(I.h)*k,E.z=I.z+Math.cos(I.h)*2.7-Math.sin(I.h)*k,E.y=Br(E.x,E.z),E.yaw=I.h,E.sw=oe?0:.8,oe||(E.gait+=re*4.5)})}function xe(I,re){for(const $ of Ze)for(const oe of[-.3,1.2,2.7]){const D=$.x+Math.sin($.h)*oe,Y=$.z+Math.cos($.h)*oe,q=I-D,L=re-Y,he=Math.hypot(q,L);he<1.15&&he>.01&&(I=D+q/he*1.15,re=Y+L/he*1.15)}return[I,re]}function Ve(){const I=[],re=[],$=["#e8362b","#f5b80e","#2f79c4","#2a8f56","#d8305e","#f0701a","#6b3fa0"];for(let E=0;E<7;E++){const b=new St;b.setAttribute("position",new He([0,1,0,-.75,.15,0,0,-.9,0,0,1,0,0,-.9,0,.75,.15,0],3));const k=new $e(b,new oi({color:$[E],side:pt})),J=new St;J.setAttribute("position",new He(new Float32Array(27),3));const le=new Vh(J,new _o({color:"#f4f1e2",transparent:!0,opacity:.16}));le.frustumCulled=!1;const _e=20+(Math.random()-.5)*360,be=60+(Math.random()-.5)*360;Vt.add(k,le),I.push({o:k,le,lg:J,x:_e,z:be,y:bt(_e,be),h:26+Math.random()*30,ph:Math.random()*9})}const oe=new St;oe.setAttribute("position",new He([0,0,0,.09,0,.06,.07,0,-.05,0,0,0,-.09,0,.06,-.07,0,-.05],3));const D=["#ffd21e","#ffffff","#ff8a2a","#8fd0ff"];for(let E=0;E<0;E++){const b=new $e(oe,new oi({color:D[E%4],side:pt}));Vt.add(b),re.push({o:b,x:1e6,z:0,ph:Math.random()*20})}const Y=220,q=new Float32Array(Y*3),L=[];for(let E=0;E<Y;E++)L.push([Math.random()*60,.4+Math.random()*2.6,Math.random()*60,Math.random()*20]);const he=new St;he.setAttribute("position",new He(q,3));const ue=new Hh({map:ut.glow,size:.3,color:"#d9ff6a",transparent:!0,depthWrite:!1,blending:Ni,opacity:0}),pe=new uu(he,ue);return pe.frustumCulled=!1,Vt.add(pe),{kites:I,flies:re,pg:he,pm:ue,glow:pe,base:L}}function Qe(I,re){l||(l=Ve());const $=Kt.night.value,oe=Xe.position;for(const D of l.kites){const Y=D.x+Math.sin(I*.31+D.ph)*7+14,q=D.y+D.h+Math.sin(I*.83+D.ph)*2.5,L=D.z+Math.cos(I*.23+D.ph)*5;D.le.visible=D.o.visible=$<.5,D.o.position.set(Y,q,L),D.o.rotation.set(.25,-1.2+Math.sin(I*.7+D.ph)*.3,Math.sin(I*1.9+D.ph)*.25);const he=D.lg.attributes.position.array,ue=[];for(let E=0;E<=4;E++){const b=E/4;ue.push([D.x+(Y-D.x)*b,D.y+1.4+(q-.8-D.y-1.4)*b-Math.sin(b*Math.PI)*3,D.z+(L-D.z)*b])}let pe=0;for(let E=0;E<3;E++)for(const b of[ue[E],ue[E+1]])he[pe++]=b[0],he[pe++]=b[1],he[pe++]=b[2];D.lg.attributes.position.needsUpdate=!0}for(const D of l.flies)Math.hypot(D.x-oe.x,D.z-oe.z)>30&&(D.x=oe.x+(Math.random()-.5)*44,D.z=oe.z+(Math.random()-.5)*44),D.x+=Math.sin(I*.9+D.ph)*re*.8,D.z+=Math.cos(I*.7+D.ph*2)*re*.8,D.o.visible=$<.4,D.o.position.set(D.x,Mt(D.x,D.z)+.8+Math.sin(I*2+D.ph)*.35,D.z),D.o.rotation.y=Math.sin(I*.6+D.ph)*3,D.o.scale.x=.2+Math.abs(Math.sin(I*13+D.ph));if(l.glow.visible=!1,l.glow.visible){const D=l.pg.attributes.position.array;l.base.forEach((Y,q)=>{const L=oe.x+((Y[0]-oe.x)%60+60)%60-30+Math.sin(I*.5+Y[3]),he=oe.z+((Y[2]-oe.z)%60+60)%60-30+Math.cos(I*.4+Y[3]);D[q*3]=L,D[q*3+1]=Mt(L,he)+Y[1]+Math.sin(I+Y[3])*.3,D[q*3+2]=he}),l.pg.attributes.position.needsUpdate=!0,l.pm.opacity=$*(.55+.45*Math.sin(I*2.3))}}function Ce(){const I=Me("#spdo"),re=nt=="walk";if(I.hidden=!re,document.body.classList.toggle("riding",!!r),!re){Me("#errand").hidden=!0;return}const $=r?Math.abs(r.v):X.speed||0,oe=Qr.on?"Flying saucer":r?e[r.kind].en:$>3?"Running":"On foot",D=oe+"|"+Math.round($*3.6);D!=u&&(u=D,Me("#spdo b").textContent=Math.round($*3.6),Me("#spdo span").textContent=oe,Me("#spdo i").style.width=Math.min(100,$/20*100)+"%");const Y=Me("#run"),q=Me("#jump"),L=r?"Faster":"Run",he=r?"Horn":"Jump";Y.textContent!=L&&(Y.textContent=L),q.textContent!=he&&(q.textContent=he);const ue=Me("#errand");if(ue.hidden=!h,h){const pe=h.to.x-X.x,E=h.to.z-X.z,b=m(Math.atan2(-pe,-E)-X.yaw);Me("#errand i").style.transform=`rotate(${-b}rad)`,Me("#errand span").textContent=`${h.load[1]} to ${h.to.en}`,Me("#errand small").textContent=`${Math.round(Math.hypot(pe,E))} m · ${Math.floor(h.t/60)}:${String(Math.floor(h.t%60)).padStart(2,"0")} · ${c} done`}}function dt(I,re){if(nt!="menu"){Qe(I,re),r0.tick(I),Qr.tick(I);for(const $ of Ze)ve($,re);for(const $ of Ca)$.wv>0&&($.wv-=re)<=0&&($.wave=!1);for(const $ of t)$.g&&$!==r&&($.g.root.visible=Math.hypot($.x-Xe.position.x,$.z-Xe.position.z)<160);if(r&&(r.g.root.visible=!0),nt=="walk"){T();const $=r&&r.kind=="bike";if(wi.intensity=Kt.night.value*($?110:26),wi.distance=$?75:42,h){h.t+=re;const oe={river:60,hall:30,strip:40,bus:13}[h.to.id]||19;if(Math.hypot(X.x-h.to.x,X.z-h.to.z)<oe){c++,Lt.cheer(),Ar.add(h.to.id);const D=Math.round(h.t),Y=Math.round(h.d0/Math.max(1,h.t)*3.6);Ae(),or("शाब्बास! Delivered",`${D} s at about ${Y} km/h. Next: ${h.load[1].toLowerCase()} to ${h.to.en}.`)}}}Ce()}}function ne(I){if(a=Math.abs(m(X.yaw-n))>.004?0:a+I,a>1.1&&Math.abs(r.v)>.8){const re=m(r.h+Math.PI);X.yaw+=m(re-X.yaw)*Math.min(1,I*2.2),X.pitch+=(-.16-X.pitch)*Math.min(1,I*1.2)}n=X.yaw}function ge(I,re,$){I.fillStyle="#39a7ff",I.strokeStyle="#0b1b33",I.lineWidth=2;for(const oe of t){const D=(oe.x-X.x)*re,Y=(oe.z-X.z)*re;oe===r||Math.hypot(D,Y)>$-10||(I.beginPath(),I.arc($+D,$+Y,4.5,0,7),I.fill(),I.stroke())}if(h){let oe=(h.to.x-X.x)*re,D=(h.to.z-X.z)*re;const Y=Math.hypot(oe,D),q=$-16;Y>q&&(oe*=q/Y,D*=q/Y),I.strokeStyle="#ff3b2f",I.lineWidth=5,I.beginPath(),I.arc($+oe,$+D,13,0,7),I.stroke()}}return{list:t,carts:Ze,park:M,make:x,makeCarts:de,mount:O,off:N,toggle:B,horn:F,errands:Ke,nearest:C,drive:j,settle:G,pose:K,push:xe,tick:dt,camera:ne,map:ge,seed:T,KIND:e,get cur(){return r},get job(){return h},get vil(){return r0},get ufo(){return Qr}}})(),r0=(()=>{const e=()=>({p:[],i:[]}),t=(f,x,w,S,P)=>{const R=f.p.length/3;f.p.push(...x,...w,...S,...P),f.i.push(R,R+1,R+2,R,R+2,R+3)},r=(f,x,w)=>{const S=new St;S.setAttribute("position",new He(f.p,3)),S.setIndex(f.i),S.computeVertexNormals();const P=new $e(S,new ct({color:x,roughness:w,metalness:.05,side:pt}));return P.castShadow=P.receiveShadow=!0,P},i=new ct({vertexColors:!0,roughness:.6,metalness:.1,side:pt}),a=f=>{const x=new $e(Fr(f),i);return x.castShadow=x.receiveShadow=!0,x};let n=!1,s=null;const o=f=>[Math.sin(f),Math.cos(f)],l=f=>[Math.cos(f),-Math.sin(f)],h=(f,x)=>!Kr(f,x,3.5)&&!Ki(f,x,Mt(f,x));function c(f,x,w){const M=x.map((A,T)=>{const C=x[Math.max(0,T-1)],O=x[Math.min(x.length-1,T+1)];let N=O[0]-C[0],B=O[1]-C[1];const F=Math.hypot(N,B)||1;return N/=F,B/=F,[A[0],A[1],-B*w,N*w]}),p=(A,T,C)=>{const O=A[0]+A[2]*T,N=A[1]+A[3]*T;return[O,Mt(O,N)+C,N]},v=(A,T,C,O)=>{for(let N=0;N<M.length-1;N++)t(f,p(M[N],A,C),p(M[N+1],T,C),p(M[N+1],T,O),p(M[N],A,O))};v(4.5,4.5+.62,.05,.05),v(4.5,4.5,.05,.3),v(4.5+.62,4.5+.62,.05,.3)}function d(f){const x=e();for(const w of f){const S=w.map(([R,M])=>[R,-M]);if(S.length<2)continue;const P=S[S.length>>1];Math.hypot(P[0],P[1])>380||(c(x,S,1),c(x,S,-1))}x.p.length&&Vt.add(r(x,"#c9c4b6",.9))}function u(f,x){const w=new At,S="#d4d9de",P="#1d3f78",R="#8b9298";for(let M=0;M<2;M++)for(let p=0;p<4;p++){const v=f+(p-1.5)*3.7,A=x+(M-.5)*3.2,T=new At;T.position.set(v,Mt(v,A),A),w.add(T);const C=new At;C.position.y=2.1,C.rotation.x=-.5,T.add(C),C.add(a(O=>{W(O,it,S,0,0,0,[3.3,.09,2]),W(O,it,P,0,.05,0,[3.1,.03,1.8]);for(let N=-1;N<=1;N+=2)W(O,it,"#2a4f8f",N*.8,.07,0,[.02,.01,1.8])})),T.add(a(O=>{for(const N of[-1,1])W(O,Je,R,v+N*1.3-v,1.05,A-A,[.06,2.1,.06])}))}Vt.add(w)}function m(f,x,w){const S=new At,P=new At;S.add(P),P.add(a(p=>{W(p,it,f,0,.82,0,[.36,.46,.2]),W(p,Le,w,0,1.22,0,[.13,.14,.13]),W(p,Le,"#1b1410",0,1.29,-.02,[.14,.09,.14])}));const R=[],M=[];for(const p of[-1,1]){const v=new At;v.position.set(p*.1,.6,0),P.add(v),v.add(a(T=>W(T,Je,x,0,-.3,0,[.12,.6,.12]))),R.push(v);const A=new At;A.position.set(p*.24,1.02,0),P.add(A),A.add(a(T=>W(T,Je,f,0,-.3,0,[.09,.6,.09]))),M.push(A)}return M[1].add(a(p=>{W(p,Je,"#8a5a3c",0,-.66,.05,[.03,.22,.03]),W(p,it,"#d9b26a",0,-.95,.05,[.1,.5,.04])})),{root:S,body:P,legs:R,arms:M}}function _(){n=!0;for(let j=0;j<16;j++){const G=j/16*Math.PI*2,K=PLACE.sun[0]+Math.sin(G)*19,ie=PLACE.sun[1]+Math.cos(G)*19;if(h(K,ie)&&h(K+4,ie)&&h(K-4,ie)&&h(K,ie+3)&&h(K,ie-3)){u(K,ie);break}}const f=Xt.find(j=>j.id=="han")||Xt.find(j=>j.id=="school")||Xt.find(j=>j.id=="gp");if(!f)return;let x=null;for(let j=14;j<40&&!x;j+=3)for(let G=0;G<12&&!x;G++){const K=G/12*Math.PI*2,ie=f.x+Math.sin(K)*j,we=f.z+Math.cos(K)*j;h(ie,we)&&h(ie+10,we)&&h(ie-10,we)&&(x=[ie,we])}if(!x)return;const[w,S]=x,P=Math.atan2(f.x-w,f.z-S)+Math.PI/2-.9,R=o(P),M=l(P),p=new At;Vt.add(p);const v=e(),A=[];for(let j=0;j<=12;j++){const G=-10.5+21*j/12,K=[];for(const ie of[-1.4,1.4]){const we=w+R[0]*G+M[0]*ie,Ae=S+R[1]*G+M[1]*ie;K.push([we,Mt(we,Ae)+.05,Ae])}A.push(K)}for(let j=0;j<12;j++)t(v,A[j][0],A[j][1],A[j+1][1],A[j+1][0]);p.add(r(v,"#c8a870",.95)),p.add(a(j=>{for(const G of[-10,10])for(const K of[-.11,0,.11]){const ie=w+R[0]*G+M[0]*K,we=S+R[1]*G+M[1]*K;W(j,Je,"#efe6cf",ie,Mt(ie,we)+.35,we,[.02,.35,.02])}}));const T=(j,G,K,ie)=>(j.root.position.set(G,Mt(G,K),K),j.root.rotation.y=ie,j),C=T(m("#2f79c4","#e8e0c8","#7a4a2a"),w-R[0]*10.4,S-R[1]*10.4,P),O=T(m("#e8362b","#f3ead8","#8a5a3c"),w+R[0]*10.4+M[0]*.8,S+R[1]*10.4+M[1]*.8,P+Math.PI);T(m("#f5b80e","#2a3a55","#5a3a22"),w+R[0]*12.2+M[0]*.3,S+R[1]*12.2+M[1]*.3,P+Math.PI);const N=w-M[0]*8+R[0]*2,B=S-M[1]*8+R[1]*2,F=T(m("#2a8f56","#3a3f4a","#b9764b"),N,B,Math.atan2(M[0],M[1])),z=a(j=>W(j,Le,"#ffffff",0,0,0,[.08,.08,.08]));s={bowler:C,batter:O,field:F,ball:z,A:P,D:R,P:M,cx:w,cz:S}}const y=4.2;function g(f){if(!n){Xt.length&&_();return}if(!s)return;const{bowler:x,batter:w,field:S,ball:P,A:R,D:M,P:p,cx:v,cz:A}=s,T=f%y,C=T<1?-2.8+3.8*T:1-1.2*Math.min(1,T-1);x.arms[1].rotation.x=C,x.legs[0].rotation.x=Math.sin(T*4)*.15;const O=T>=2&&T<2.35?-1.2+3.6*((T-2)/.35):-1.2;w.arms[1].rotation.x=O,w.body.rotation.z=T>=2&&T<2.35?.1:0,S.body.rotation.z=Math.sin(f*1.3)*.08;const N=(T-1)/1.1;if(N>=0&&N<=1){const B=v-M[0]*10.4,F=A-M[1]*10.4,z=v+M[0]*10.4+p[0]*.8,j=A+M[1]*10.4+p[1]*.8,G=B+(z-B)*N,K=F+(j-F)*N,ie=Mt(G,K);P.visible=!0,P.position.set(G,ie+1.8*(1-N)+.04+.3*Math.sin(N*Math.PI),K)}else P.visible=!1}return{gutters:d,solar:u,tick:g,setup:_,get pitch(){return s}}})(),Qr=(()=>{const e=new ct({vertexColors:!0,roughness:.3,metalness:.55,side:pt}),t=M=>{const p=new $e(Fr(M),e);return p.castShadow=!0,p},r=.95;let i=null,a=null,n=!1,s=!1,o=null,l=0,h=0;const c=[0,0,0],d=(M,p)=>!Kr(M,p,3)&&!Ki(M,p,Mt(M,p));function u(){const M=new At;return M.add(t(p=>{W(p,Le,"#9aa6b2",0,0,0,[2.4,.3,2.4]),W(p,Le,"#d7dee6",0,.14,0,[1.8,.18,1.8]),W(p,Le,"#3b4450",0,-.22,0,[1.3,.16,1.3]),W(p,Le,"#5fe6ff",0,.42,0,[.84,.5,.84]),W(p,Le,"#8fe86b",0,.3,.1,[.2,.24,.2]),W(p,Le,"#101418",-.08,.36,.27,[.05,.07,.05]),W(p,Le,"#101418",.08,.36,.27,[.05,.07,.05]);for(let v=0;v<16;v++){const A=v/16*Math.PI*2;W(p,Le,v%2?"#7dff7a":"#58d9ff",Math.cos(A)*1.13,-.02,Math.sin(A)*1.13,[.1,.1,.1])}W(p,Le,"#7dff7a",0,-.34,0,[.55,.035,.55])})),M.add(t(p=>{for(let v=0;v<3;v++){const A=v/3*Math.PI*2+.5,T=Math.cos(A)*.95,C=Math.sin(A)*.95;W(p,Je,"#3b4450",T,-.55,C,[.05,.8,.05]),W(p,Le,"#2a3038",T,-.98,C,[.12,.05,.12])}})),M.children.slice().forEach(o3=>M.remove(o3)),HD.put(M,"ufo"),M.rotation.order="YXZ",Vt.add(M),M}function m(){const L=PLACE.lane||zt.lane.find(c3=>Math.hypot(c3.at(-1)[0]-29,c3.at(-1)[1]+186)<8),S02=L[Math.max(6,L.length-15)],ring=[0,1,2,3,4,5,6,7].map(q=>[Math.sin(q*.785)*3.6,Math.cos(q*.785)*3.6]);for(let p=15;p<420;p+=p<120?3:8)for(let v=0;v<28;v++){const A=v/28*Math.PI*2,T=S02[0]+Math.sin(A)*p,C=-S02[1]+Math.cos(A)*p,H02=bt(T,C);if(!(Math.hypot(T,C)>la-40||Kr(T,C,6.5)||Sn(T,C)||Ia(T,C)||PLACE.busy?.(T,C,4)||!Yc(T,C))&&ring.every(([q,w3])=>Yc(T+q,C+w3)&&!Sn(T+q,C+w3)&&Math.abs(bt(T+q,C+w3)-H02)<.7))return{x:T,z:C,yaw:A+Math.PI}}const M=Xt.find(p=>p.id=="strip")||Xt[0];for(let p=24;p<90;p+=6)for(let v=0;v<16;v++){const A=v/16*Math.PI*2,T=M.x+Math.sin(A)*p,C=M.z+Math.cos(A)*p;if(d(T,C))return{x:T,z:C,yaw:A+Math.PI}}return{x:M.x,z:M.z,yaw:0}}function _(){const M=Lt.c;if(!M||o)return;const p=M.createGain(),v=M.createBiquadFilter(),A=M.createOscillator(),T=M.createOscillator();p.gain.value=0,v.type="lowpass",v.frequency.value=900,A.type="sine",T.type="triangle",A.frequency.value=150,T.frequency.value=300,A.connect(v),T.connect(v),v.connect(p).connect(Lt.m),A.start(),T.start(),o={g:p,o1:A,o2:T}}function y(M,p){const v=Lt.c;if(!v||!o)return;const A=v.currentTime;o.o1.frequency.setTargetAtTime(150+M*3,A,.12),o.o2.frequency.setTargetAtTime(300+M*6+(p?40:0),A,.12),o.g.gain.setTargetAtTime(p?.05+Math.min(.05,M*.002):0,A,.12)}const g=()=>!!a&&Math.hypot(X.x-a.x,X.z-a.z)<5&&Math.abs(X.y-Mt(X.x,X.z))<2;function f(){i&&(_(),Ar.add("ufo"),n=!0,s=X.third,X.third=!0,X.x=a.x,X.z=a.z,X.y=X.eye=Mt(a.x,a.z),X.yaw=a.yaw,X.pitch=-.12,X.vx=X.vz=0,c[0]=c[1]=c[2]=0,Me("#say").hidden=!0,or("Flying saucer",matchMedia("(pointer:coarse)").matches?"Stick to fly. Hold Up or Down for height. Shoot fires. Come low and press Land.":"W forward, S back, A D turn, Space up, Ctrl down, Shift boost. Mouse looks. Click or X to shoot. F to land."),Lt.ding())}function x(){if(X.y-Mt(X.x,X.z)>1.6||Math.hypot(c[0],c[2])>4||Math.abs(c[1])>1.5)return or("Land first","Slow down and come down close to the ground, then press F.");let M=Pz(X.x,X.z,X.yaw);if(!M)return Math.hypot(X.x,X.z)>la-20?or("Too far from the village","Land inside the 1 km circle, so that you can walk back to your saucer."):or("No room here","Houses or water are in the way. Move to open ground and press F.");w(!0),mv2=!0,a=M,X.y=X.eye=Mt(X.x=M.x,X.z=M.z);for(let v=0;v<16;v++){let A=M.yaw+1.57+v*.3927,T=M.x+Math.sin(A)*3.6,C=M.z+Math.cos(A)*3.6;if(Yc(T,C)){qc(T,C,M.x,M.z);break}}or("Landed","Your saucer stays here. Walk up to it and press F to fly again.")}let mv2=!1;function Pz(M,p,v){if(Math.hypot(M,p)>la-20)return null;for(let A=0;A<=40;A+=1.5)for(let T=0;T<(A?20:1);T++){let C=M+Math.sin(T/20*6.283)*A,O=p+Math.cos(T/20*6.283)*A;if(d(C,O)&&Math.hypot(C,O)<la-10)return{x:C,z:O,yaw:v}}return null}function w(M){n&&(n=!1,X.third=s,y(0,!1),M||(mv2=!0,a=Pz(X.x,X.z,X.yaw)||a))}function S(M,p,v,A,T){const C=A.has("run")?2.2:1;v+=(A.has("tr")?1:0)-(A.has("tl")?1:0),T.yaw-=v*M*1.4;const O=Math.cos(T.pitch),N=Math.sin(T.pitch),B=-Math.sin(T.yaw)*O,F=N,z=-Math.cos(T.yaw)*O,j=30*C,G=(A.has("jump")?1:0)-(A.has("down")?1:0),K=[B*p*j,F*p*j+G*14*C,z*p*j],ie=Math.min(1,M*2.2);for(let Ke=0;Ke<3;Ke++)c[Ke]+=(K[Ke]-c[Ke])*ie;if(!A.size||!p&&!G)for(let Ke=0;Ke<3;Ke++)c[Ke]*=Math.exp(-M*1.2);const x02=T.x,z02=T.z;T.x+=c[0]*M,T.z+=c[2]*M;let we=T.y+c[1]*M;TN.on&&(we=TN.hold(T,we,x02,z02,T.y));const Ae=Mt(T.x,T.z);we<Ae+.02&&(we=Ae+.02,c[1]<0&&(c[1]=0)),T.y=we,T.eye=we,T.vx=T.vz=0,T.gait=0,T.speed=Math.hypot(c[0],c[1],c[2]),l+=(-v*.35-l)*Math.min(1,M*4),y(T.speed,A.has("jump")||p!==0||T.speed>2)}function P(M){if(!i){if(!Xt.length)return;a=m(),i=u()}const p=X;n?i.position.set(p.x,p.y+r,p.z):a&&(i.position.set(a.x,Mt(a.x,a.z)+r,a.z),i.rotation.set(0,a.yaw,0)),n&&i.rotation.set(-.12*(p.speed>0?Math.min(1,p.speed/30):0),p.yaw,l),i.visible=nt!="menu"}function R(){if(!((n||g())&&window.wild?.broken())){if(n)return x();if(g())return f();a&&or("Flying saucer","Walk up to it and press F to climb in.")}}return{fly:S,tick:P,toggle:R,abort:w,make:u,get near(){return!n&&g()},locate(){return i||(a=m(),i=u(),i.visible=!1),a},board(){n||window.wild?.broken()||(Pt.off(),f())},get mesh(){return i},get moved(){return mv2},crash(x3,z){w(!0),mv2=!0,a=x3!==null&&Pz(x3,z,X.yaw)||m()},get on(){return n},get park(){return a}}})(),gp=0,i0=0,Nn=[],vp=0,$i=window.sim={P:H,inp:Ai,World:Sd,get mode(){return nt},set mode(e){nt=e},set view(e){pr=e,Pn=!0},set hour(e){Ei=Fa=e,Hc(!0)},step:ap,cam:Xe,reset:Rn,W:X,wkeys:sr,toWalk:Ps,toFly:Jc,goPlace:hp,act:rl,walk:up,ride:Pt,Street:Td,get near(){return dr},start:sl,renderer:$r,scene:Vt,frame:(e,t=1)=>{for(let r=0;r<t;r++)_p(e,r<t-1)},auto:!0,look:qt,setQ:el,audio:Lt,toast:or,refit:Fc,setQuality:xp,get me(){return La},place:PLACE,hd:HD,flora:FL,tunnel:TN,draw:HD.draw,get pals(){return window.palBodies},get hourIndex(){return dp},setHourIndex:al,rec:{vec:new V,get strip(){return Ms()},wild:{Mesh:$e,Mat:ct,Group:At,build:Fr,part:W,ball:Le,tube:Je,cube:it,height:(e,t)=>bt(e,t),floor:Br,wall:Kr,free:Yc,people:()=>Ca},kit:{bike:k=>Pt.make(k),ufo:()=>Qr.make(),plane:()=>cx()},K:Kt,sun:Mr,linear:Di,get now(){return gp},get hour(){return Ei},get target(){return Fa},set target(v){Fa=v},setHour(v,f){Ei=v,Hc(f)},setShadow(n){Mr.shadow.mapSize.x!=n&&(Mr.shadow.mapSize.set(n,n),Mr.shadow.map?.dispose(),Mr.shadow.map=null)}}};function _p(e,t){if(ha+=e,!Ri){if(nt=="fly")for(_x(e),$i.pilot&&$i.pilot(Ai,H),i0+=e;i0>1/120;)nt=="fly"&&ap(1/120),i0-=1/120;else nt=="crash"?(H.thr=0,H.rpm*=1-e*2):nt=="landed"?(H.thr=0,H.rpm+=(680-H.rpm)*e,H.agl=0):nt=="walk"?(up(e),H.rpm=0,H.agl=0):nt=="menu"&&(H.rpm=0,H.agl=0);window.pals?.tick(e),Zd(ha,e),Pt.tick(ha,e),window.wild?.tick(e)}if(Math.abs(Fa-Ei)>.004&&(Ei+=(Fa-Ei)*Math.min(1,e*1.5),Math.abs(Fa-Ei)<=.004&&(Ei=Fa=Fa%24),Hc()),Ti.root.position.copy(H.pos),Ti.root.quaternion.copy(H.q),Ti.update({rpm:H.rpm,cr:H.cr||0,cp:H.cp||0,cy:H.cy||0,thr:H.thr,v:H.vel.length(),agl:H.agl||0,vs:H.vel.y,bank:H.bank,pitch:H.pitch,hdg:H.hdg||0,wheel:H.wheel},ha,e),vx(e,ha),t)return;Kt.cam.value.copy(Xe.position),Jd(Xe.position,qi);let r=nt=="walk"||nt=="menu",i=r?34:34+Math.min(130,(H.agl||0)*.9)+(pr==0?40:20),a=Mr.shadow.camera;Math.abs(a.right-i)>i*.08&&(a.left=a.bottom=-i,a.right=a.top=i,a.near=1,a.far=900,a.updateProjectionMatrix()),Xe.getWorldDirection(mt);let n=Nr.copy(r?Xe.position:H.pos).addScaledVector(mt.setY(0),r?21:i*.5);n.y=Vr(n.x,n.z);let s=2*i/Mr.shadow.mapSize.x;n.x=Math.round(n.x/s)*s,n.z=Math.round(n.z/s)*s,Mr.target.position.copy(n),Mr.position.copy(n).addScaledVector(Zo,420),nt!="menu"&&wx(e),Lt.update({rpm:H.rpm,thr:H.thr,v:H.vel.length(),agl:H.agl||0,inside:pr==0,foot:nt=="walk",x:X.x,z:X.z,night:Kt.night.value,menu:!1,dt:e,ram:nt=="fly"?Math.hypot(H.pos.x-PLACE.bell[0],H.pos.z-PLACE.bell[1]):999,ground:H.ground}),window.wild?.aim(),HD.draw(Vt,Xe),window.pals?.labels(),window.rec4k?.tick()}function yp(e){$i.auto&&requestAnimationFrame(yp);let t=ft((e-gp)/1e3,0,.05);if(gp=e,!(document.hidden||!t||window.rec4k?.busy)&&(_p(t),$i.auto&&(vp+=t)>1&&(Nn.push(t),Nn.length>70))){Nn.sort((i,a)=>i-a);let r=Nn[35];Nn=[],HD.fixed===void 0&&r>1/34&&qi>0?xp(qi-1):HD.fixed===void 0&&r>1/25&&qi==0&&Mr.castShadow&&(Mr.castShadow=!1,Lc(.12))}}function xp(e){qi=e;let t=[1024,1536,2048][e];Mr.shadow.mapSize.set(t,t),Mr.shadow.map?.dispose(),Mr.shadow.map=null,Lc([.3,.6,1][e]),qo(e>0&&nt!="fly"),Fc(),Nn=[],vp=-1}function Ex(){for(let e of Xt){let t=document.createElement("button"),r=document.createElement("b"),i=document.createElement("span");r.textContent=e.name,i.textContent=e.en,t.append(r,i),t.onclick=()=>hp(e),Me("#plist").append(t)}}var ol=async(e,t)=>{Me("#load").textContent=e,t!==void 0&&(Me("#bar i").style.width=t*100+"%"),await new Promise(r=>setTimeout(r,16))},Mp=[["data/terrain.json",570],["data/features.json",27],["data/buildings.json",142],["data/trees.json",413],["data/ground.jpg",3606],["data/crop.png",276]],Sp={};async function Tx([e]){let r=window.SULAMBI[e].trim();delete window.SULAMBI[e],await ol("Opening the village map");let i=atob(r),a=new Uint8Array(i.length);for(let n=0;n<i.length;n++)a[n]=i.charCodeAt(n);return Sp[e]=1,Me("#bar i").style.width=Object.keys(Sp).length/Mp.length*62+"%",new Blob([a],{type:e.endsWith("jpg")?"image/jpeg":e.endsWith("png")?"image/png":"application/json"})}(async()=>{try{await window.placeReady;try{let i=JSON.parse(localStorage.sulambi||"{}");i.easy===!1&&(Me("#easy").value="0"),Me("#inv").checked=!!i.inv}catch{}Fc();let e=Promise.race([document.fonts.load('800 60px "Baloo 2"',"सुळंबी Sato-92"),new Promise(i=>setTimeout(i,4e3))]).catch(()=>{}),t,r=.62;await jd(Vt,async()=>{if(PLACE.custom){let n3=document.createElement("canvas");n3.width=n3.height=1024,n3.getContext("2d").drawImage(PLACE.ground,0,0,1024,1024),mp=n3,t0=PLACE.ground;let s3=new Pr(PLACE.ground),l3=new Pr(PLACE.crop);return s3.needsUpdate=l3.needsUpdate=!0,await e,[PLACE.terrain,PLACE.features,PLACE.buildings,PLACE.trees,{ground:s3,crop:l3}]}let i=await Promise.all(Mp.map(Tx)),a=await Promise.all(i.slice(0,4).map(async h=>JSON.parse(await h.text())));t=await createImageBitmap(i[4]);let n=document.createElement("canvas");n.width=n.height=1024,n.getContext("2d").drawImage(t,0,0,1024,1024),mp=n,t0=t;let s=new Pr(qi<2?await createImageBitmap(i[4],{resizeWidth:2048,resizeHeight:2048}):t);s.needsUpdate=!0;let o=await createImageBitmap(i[5],{premultiplyAlpha:"none",colorSpaceConversion:"none"}),l=new Pr(o);return l.needsUpdate=!0,await e,[...a,{ground:s,crop:l}]},async i=>{r+=.05,await ol(i,r)}),(()=>{let q=Qr.locate(),y02=bt(q.x,q.z);Xt.push({id:"ufo",name:PLACE.t("उडती तबकडी"),en:"Flying saucer",get x(){return(Qr.park||q).x},get z(){return(Qr.park||q).z},get y(){return Mt(this.x,this.z)+3.4},r:0})})(),Ex(),await ol("Parking Sato-92 on the hill",.97),Ti=cx(),Vt.add(Ti.root),Rn(),xp(qi),Hc(!0),al(2),$r.compile(Vt,Xe),await ol("",1),Me("#loading").hidden=!0,Me("#go").disabled=!1,Me("#go").textContent=PLACE.t("फिरायला चला · Start walking"),Me("#gofly").disabled=Me("#goufo").disabled=Me("#gopals").disabled=!1,$i.ready=!0,TN.live=!0,PLACE.onready(),requestAnimationFrame(yp)}catch(e){console.error(e),PLACE.fail("This place could not be drawn. ("+e.message+")"),Me("#load").textContent="Something stopped the village from loading. Please reload the page, or choose another place. ("+e.message+")"}})(),Me("#go").onclick=()=>sl(),Me("#gofly").onclick=()=>sl(!0),Me("#goufo").onclick=()=>(sl(),Qr.board()),Me("#act").onclick=rl,Me("#bplace").onclick=pp,Me("#bout").onclick=np,Me("#run").onclick=()=>{tl=!tl,Me("#run").setAttribute("aria-pressed",tl)},Me("#jump").onclick=()=>{if(Pt.cur)return Pt.horn();sr.add("jump"),setTimeout(()=>sr.delete("jump"),90)},Me("#card button").onclick=nl,Me("#bview").onclick=il,Me("#btime").onclick=$c,Me("#bsnd").onclick=Qc,Me("#bpause").onclick=Cs,Me("#breset").onclick=nl,Me("#bhelp").onclick=()=>Me("#help").toggleAttribute("hidden"),Me("#tsel").onchange=e=>al(+e.target.value),document.querySelectorAll("#bar2 button").forEach(e=>e.addEventListener("pointerup",()=>e.blur()))})();
