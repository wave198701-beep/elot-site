/*! 3D office demo. Apache-2.0. Includes three.js (MIT), notice at the end of this file. */
(()=>{var gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bf=0,ru=1,Sf=2;var Zs=1,Ef=2,Hr=3,_s=0,un=1,tn=2,$s=0,vs=1,Js=2,ou=3,au=4,Vl=5;var Ks=100,wf=101,Af=102,Tf=103,Cf=104,Rf=200,Wl=201,Ff=202,Pf=203,lu=204,Jo=205,If=206,Df=207,Lf=208,Nf=209,Uf=210,Bf=211,Of=212,kf=213,zf=214,sl=0,rl=1,ol=2,Sr=3,al=4,ll=5,cl=6,hl=7,Xl=0,Hf=1,Gf=2,Li=0,cu=1,hu=2,uu=3,Ko=4,fu=5,du=6,pu=7,Wh="attached",Vf="detached",mu=300,Ji=301,ys=302,jo=303,Qo=304,Er=1e3,Fi=1001,ul=1002,$e=1003,ql=1004;var gu=1005;var Mn=1006,Wf=1007;var js=1008;var kn=1009,xu=1010,_u=1011,Gr=1012,Yl=1013,bi=1014,Un=1015,Si=1016,Zl=1017,$l=1018,Qs=1020,vu=35902,yu=35899,Mu=1021,bu=1022,li=1023,Ii=1026,Ni=1027,Jl=1028,Kl=1029,Ms=1030,jl=1031;var Ql=1033,ta=33776,ea=33777,na=33778,ia=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,oc=37496,ac=37488,lc=37489,sa=37490,cc=37491,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,xc=37815,_c=37816,vc=37817,yc=37818,Mc=37819,bc=37820,Sc=37821,Ec=36492,wc=36494,Ac=36495,Tc=36283,Cc=36284,ra=36285,Rc=36286;var _o=2300,fl=2301,nl=2302,Xh=2303,qh=2400,Yh=2401,Zh=2402;var Xf=3200;var oa=0,qf=1,Ki="",Dn="srgb",vo="srgb-linear",yo="linear",Pe="srgb";var il=7680;var Yf=519,Zf=512,$f=513,Jf=514,Su=515,Kf=516,jf=517,Eu=518,wu=519,Qf=35044;var Au="300 es",ri=2e3,wr=2001;function am(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var lm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lm.Float16Array=Float16Array);function cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function td(){let i=Mo("canvas");return i.style.display="block",i}var T0={},Ar=null;function Tu(...i){let t="THREE."+i.shift();Ar?Ar("log",t,...i):console.log(t,...i)}function ed(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=ed(i);let t="THREE."+i.shift();if(Ar)Ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=ed(i);let t="THREE."+i.shift();if(Ar)Ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pi(...i){let t=i.join(" ");t in T0||(T0[t]=!0,qt(...i))}function nd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var id={[sl]:sl,[ol]:cl,[al]:al,[Sr]:ll,[rl]:rl,[cl]:ol,[hl]:hl,[ll]:Sr},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],C0=1234567,po=Math.PI/180,Tr=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Cu(i,t){return(i%t+t)%t}function hm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function um(i,t,e){return i!==t?(e-i)/(t-i):0}function mo(i,t,e){return(1-e)*i+e*t}function fm(i,t,e,n){return mo(i,t,1-Math.exp(-e*n))}function dm(i,t=1){return t-Math.abs(Cu(i,t*2)-t)}function pm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function mm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function gm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xm(i,t){return i+Math.random()*(t-i)}function _m(i){return i*(.5-Math.random())}function vm(i){i!==void 0&&(C0=i);let t=C0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ym(i){return i*po}function Mm(i){return i*Tr}function bm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Sm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function aa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Em(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ru(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Fc={DEG2RAD:po,RAD2DEG:Tr,generateUUID:bs,clamp:ue,euclideanModulo:Cu,mapLinear:hm,inverseLerp:um,lerp:mo,damp:fm,pingpong:dm,smoothstep:pm,smootherstep:mm,randInt:gm,randFloat:xm,randFloatSpread:_m,seededRandom:vm,degToRad:ym,radToDeg:Mm,isPowerOfTwo:bm,ceilPowerOfTwo:Sm,floorPowerOfTwo:aa,setQuaternionFromProperEuler:Em,normalize:rd,denormalize:sd},Nu=class Nu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nu.prototype.isVector2=!0;var ct=Nu,Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||c!==f||l!==d||h!==m){let g=c*f+l*d+h*m+u*_;g<0&&(f=-f,d=-d,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){let v=Math.acos(g),E=Math.sin(v);p=Math.sin(p*v)/E,a=Math.sin(a*v)/E,c=c*p+f*a,l=l*p+d*a,h=h*p+m*a,u=u*p+_*a}else{c=c*p+f*a,l=l*p+d*a,h=h*p+m*a,u=u*p+_*a;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uu=class Uu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(R0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(R0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uu.prototype.isVector3=!0;var z=Uu,gh=new z,R0=new Ln,Bu=class Bu{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],v=s[1],E=s[4],y=s[7],b=s[2],S=s[5],x=s[8];return r[0]=o*_+a*v+c*b,r[3]=o*g+a*E+c*S,r[6]=o*p+a*y+c*x,r[1]=l*_+h*v+u*b,r[4]=l*g+h*E+u*S,r[7]=l*p+h*y+u*x,r[2]=f*_+d*v+m*b,r[5]=f*g+d*E+m*S,r[8]=f*p+d*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xh.makeScale(t,e)),this}rotate(t){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xh.makeRotation(-t)),this}translate(t,e){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bu.prototype.isMatrix3=!0;var ee=Bu,xh=new ee,F0=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),P0=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let i={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vo]:{primaries:t,whitePoint:n,transfer:yo,toXYZ:F0,fromXYZ:P0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:F0,fromXYZ:P0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}var Me=wm();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=Mo("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Am=0,Cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_h(s[o].image)):r.push(_h(s[o]))}else r=_h(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Tm=0,vh=new z,Nn=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=Mn,o=js,a=li,c=kn,l=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=bs(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Er:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Er:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=mu;Nn.DEFAULT_ANISOTROPY=1;var Ou=class Ou{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,y=(d+1)/2,b=(p+1)/2,S=(h+f)/4,x=(u+_)/4,M=(m+g)/4;return E>y&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=x/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ou.prototype.isVector4=!0;var xe=Ou,pl=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends pl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bo=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gl=class Gl{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,_,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Rm)}lookAt(t,e,n){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),as.crossVectors(n,$n),as.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),as.crossVectors(n,$n)),as.normalize(),Sa.crossVectors($n,as),s[0]=as.x,s[4]=Sa.x,s[8]=$n.x,s[1]=as.y,s[5]=Sa.y,s[9]=$n.y,s[2]=as.z,s[6]=Sa.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],E=n[7],y=n[11],b=n[15],S=s[0],x=s[4],M=s[8],A=s[12],w=s[1],D=s[5],L=s[9],I=s[13],T=s[2],P=s[6],R=s[10],N=s[14],U=s[3],O=s[7],Y=s[11],Z=s[15];return r[0]=o*S+a*w+c*T+l*U,r[4]=o*x+a*D+c*P+l*O,r[8]=o*M+a*L+c*R+l*Y,r[12]=o*A+a*I+c*N+l*Z,r[1]=h*S+u*w+f*T+d*U,r[5]=h*x+u*D+f*P+d*O,r[9]=h*M+u*L+f*R+d*Y,r[13]=h*A+u*I+f*N+d*Z,r[2]=m*S+_*w+g*T+p*U,r[6]=m*x+_*D+g*P+p*O,r[10]=m*M+_*L+g*R+p*Y,r[14]=m*A+_*I+g*N+p*Z,r[3]=v*S+E*w+y*T+b*U,r[7]=v*x+E*D+y*P+b*O,r[11]=v*M+E*L+y*R+b*Y,r[15]=v*A+E*I+y*N+b*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15],v=c*d-l*f,E=a*d-l*u,y=a*f-c*u,b=o*d-l*h,S=o*f-c*h,x=o*u-a*h;return e*(_*v-g*E+p*y)-n*(m*v-g*b+p*S)+s*(m*E-_*b+p*x)-r*(m*y-_*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],v=e*a-n*o,E=e*c-s*o,y=e*l-r*o,b=n*c-s*a,S=n*l-r*a,x=s*l-r*c,M=h*_-u*m,A=h*g-f*m,w=h*p-d*m,D=u*g-f*_,L=u*p-d*_,I=f*p-d*g,T=v*I-E*L+y*D+b*w-S*A+x*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=(a*I-c*L+l*D)*P,t[1]=(s*L-n*I-r*D)*P,t[2]=(_*x-g*S+p*b)*P,t[3]=(f*S-u*x-d*b)*P,t[4]=(c*w-o*I-l*A)*P,t[5]=(e*I-s*w+r*A)*P,t[6]=(g*y-m*x-p*E)*P,t[7]=(h*x-f*y+d*E)*P,t[8]=(o*L-a*w+l*M)*P,t[9]=(n*w-e*L-r*M)*P,t[10]=(m*S-_*y+p*v)*P,t[11]=(u*y-h*S-d*v)*P,t[12]=(a*A-o*D-c*M)*P,t[13]=(e*D-n*A+s*M)*P,t[14]=(_*E-m*b-g*v)*P,t[15]=(h*b-u*E+f*v)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,_=o*h,g=o*u,p=a*u,v=c*l,E=c*h,y=c*u,b=n.x,S=n.y,x=n.z;return s[0]=(1-(_+p))*b,s[1]=(d+y)*b,s[2]=(m-E)*b,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+E)*x,s[9]=(g-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=cr.set(s[0],s[1],s[2]).length(),a=cr.set(s[4],s[5],s[6]).length(),c=cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let l=1/o,h=1/a,u=1/c;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=ri,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===ri)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===wr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===ri)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===wr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Gl.prototype.isMatrix4=!0;var ie=Gl,cr=new z,mi=new ie,Cm=new z(0,0,0),Rm=new z(1,1,1),as=new z,Sa=new z,$n=new z,I0=new ie,D0=new Ln,oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return I0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(I0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return D0.setFromEuler(this),this.setFromQuaternion(D0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fm=0,L0=new z,hr=new Ln,Gi=new ie,Ea=new z,io=new z,Pm=new z,Im=new Ln,N0=new z(1,0,0),U0=new z(0,1,0),B0=new z(0,0,1),O0={type:"added"},Dm={type:"removed"},ur={type:"childadded",child:null},yh={type:"childremoved",child:null},Mh=!0,bh=!0,Oe=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new oi,n=new Ln,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new ee}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Mh,this.matrixWorldAutoUpdate=bh,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(N0,t)}rotateY(t){return this.rotateOnAxis(U0,t)}rotateZ(t){return this.rotateOnAxis(B0,t)}translateOnAxis(t,e){return L0.copy(t).applyQuaternion(this.quaternion),this.position.add(L0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(N0,t)}translateY(t){return this.translateOnAxis(U0,t)}translateZ(t){return this.translateOnAxis(B0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(io,Ea,this.up):Gi.lookAt(Ea,io,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Gi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(O0),ur.child=t,this.dispatchEvent(ur),ur.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dm),yh.child=t,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(O0),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,Pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh=t}};Oe.DEFAULT_UP=new z(0,1,0);var Ee=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lm={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Sh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=Cu(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sh(o,r,t+1/3),this.g=Sh(o,r,t),this.b=Sh(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let n=od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return Me.workingToColorSpace(Tn.copy(this),t),Math.round(ue(Tn.r*255,0,255))*65536+Math.round(ue(Tn.g*255,0,255))*256+Math.round(ue(Tn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Dn){Me.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Ls),gi.s===0&&(gi.h=Ls.h),Ls.s===0&&(Ls.h=gi.h);let n=mo(gi.h,Ls.h,e),s=mo(gi.s,Ls.s,e),r=mo(gi.l,Ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Rt;Rt.NAMES=od;var zs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hs=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new z,Vi=new z,Eh=new z,Wi=new z,fr=new z,dr=new z,k0=new z,wh=new z,Ah=new z,Th=new z,Ch=new xe,Rh=new xe,Fh=new xe,So=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),Vi.subVectors(n,e),Eh.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(Vi),c=xi.dot(Eh),l=Vi.dot(Vi),h=Vi.dot(Eh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(o,Wi.y),c.addScaledVector(a,Wi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ch.setScalar(0),Rh.setScalar(0),Fh.setScalar(0),Ch.fromBufferAttribute(t,e),Rh.fromBufferAttribute(t,n),Fh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ch,r.x),o.addScaledVector(Rh,r.y),o.addScaledVector(Fh,r.z),o}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),Vi.subVectors(t,e),xi.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),xi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fr.subVectors(s,n),dr.subVectors(r,n),wh.subVectors(t,n);let c=fr.dot(wh),l=dr.dot(wh);if(c<=0&&l<=0)return e.copy(n);Ah.subVectors(t,s);let h=fr.dot(Ah),u=dr.dot(Ah);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(fr,o);Th.subVectors(t,r);let d=fr.dot(Th),m=dr.dot(Th);if(m>=0&&d<=m)return e.copy(r);let _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(dr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return k0.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(k0,a);let p=1/(g+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(so),Aa.subVectors(this.max,so),pr.subVectors(t.a,so),mr.subVectors(t.b,so),gr.subVectors(t.c,so),!Ph(Nm,pr,mr,gr,Aa)))return!1;ls.subVectors(mr,pr),cs.subVectors(gr,mr),Ns.subVectors(pr,gr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ns.z,Ns.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ns.z,0,-Ns.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ns.y,Ns.x,0];return Ph(e,pr,mr,gr,Aa)?(Ta.crossVectors(ls,cs),e=[Ta.x,Ta.y,Ta.z],Ph(e,pr,mr,gr,Aa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new z,new z,new z,new z,new z,new z,new z,new z],_i=new z,wa=new Qn,pr=new z,mr=new z,gr=new z,ls=new z,cs=new z,Ns=new z,so=new z,Aa=new z,Ta=new z,Us=new z,Nm=[1,0,0,0,1,0,0,0,1];function Ph(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Us.fromArray(i,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),c=t.dot(Us),l=e.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var rn=new z,Ca=new ct,Um=0,Qe=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Ru(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ca.fromBufferAttribute(this,e),Ca.applyMatrix3(t),this.setXY(e,Ca.x,Ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rd(t,this.array)}};var Zi=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gs=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bm=new Qn,ro=new z,Ih=new z,On=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ro,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(Ih)),this.expandByPoint(ro.copy(t.center).sub(Ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Om=0,si=new ie,Dh=new Oe,xr=new z,Jn=new Qn,oo=new Qn,Ci=new z,Ra=new z,Fa=new z,Re=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(am(t)?Gs:Zi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ra.addVectors(this.boundingBox.min,Jn.min),Fa.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Ra),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ra.addVectors(Jn.min,oo.min),Fa.addVectors(Jn.max,oo.max),Jn.expandByPoint(Ra),Jn.expandByPoint(Fa)):(Jn.expandByPoint(oo.min),Jn.expandByPoint(oo.max))}Jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ci.fromBufferAttribute(a,l),c&&(xr.fromBufferAttribute(t,l),Ci.add(xr)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new z,c[A]=new z;let h=new z,u=new z,f=new z,d=new ct,m=new ct,_=new ct,g=new z,p=new z;function v(A,w,D){l[A]=l[w]=l[D]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,D),u.sub(h),f.sub(h),m.sub(d),_.sub(d);let L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(L),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(L),a[A].add(g),a[w].add(g),a[D].add(g),c[A].add(p),c[w].add(p),c[D].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let A=0,w=E.length;A<w;++A){let D=E[A],L=D.start,I=D.count;for(let T=L,P=Math.min(t.count,L+I);T<P;T+=3)v(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let y=new z,b=new z,S=new z,x=new z;function M(A){S.fromBufferAttribute(s,A),x.copy(S);let w=a[A];y.copy(w),y.sub(S.multiplyScalar(S.dot(w))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),b.crossVectors(x,w);let L=b.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,L)}for(let A=0,w=n.count;A<w;++A)l[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Qe(f,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lh=new z,km=new z,zm=new ee,Kn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lh.subVectors(n,e).cross(km.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zm.getNormalMatrix(t),s=this.coplanarPoint(Lh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hm=0,yi=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=vs,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=Jo,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qi=new z,Nh=new z,Pa=new z,Ia=new z,Di=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nh.copy(t).add(e).multiplyScalar(.5),Pa.copy(e).sub(t).normalize(),Ia.copy(this.origin).sub(Nh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pa),a=Ia.dot(this.direction),c=-Ia.dot(Pa),l=Ia.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nh).addScaledVector(Pa,f),d}intersectSphere(t,e){if(t.radius<0)return null;qi.subVectors(t.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,_=e.y-o.y,g=e.z-o.z,p=n.x-o.x,v=n.y-o.y,E=n.z-o.z,y=Math.abs(c),b=Math.abs(l),S=Math.abs(h),x,M,A,w,D,L,I,T,P,R,N,U;if(y>=b&&y>=S?(A=c,L=u,P=m,U=p,c>=0?(x=l,M=h,w=f,D=d,I=_,T=g,R=v,N=E):(x=h,M=l,w=d,D=f,I=g,T=_,R=E,N=v)):b>=S?(A=l,L=f,P=_,U=v,l>=0?(x=h,M=c,w=d,D=u,I=g,T=m,R=E,N=p):(x=c,M=h,w=u,D=d,I=m,T=g,R=p,N=E)):(A=h,L=d,P=g,U=E,h>=0?(x=c,M=l,w=u,D=f,I=m,T=_,R=p,N=v):(x=l,M=c,w=f,D=u,I=_,T=m,R=v,N=p)),A===0)return null;let O=x/A,Y=M/A,Z=1/A,V=w-O*L,W=D-Y*L,k=I-O*P,J=T-Y*P,et=R-O*U,at=N-Y*U,$=et*J-at*k,pt=V*at-W*et,Dt=k*W-J*V;if(s){if($<0||pt<0||Dt<0)return null}else if(($<0||pt<0||Dt<0)&&($>0||pt>0||Dt>0))return null;let _t=$+pt+Dt;if(_t===0)return null;let vt=Z*($*L+pt*P+Dt*U);return(_t>0?vt<0:vt>0)?null:this.at(vt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},z0=new ie,Bs=new Di,Da=new On,H0=new z,La=new z,Na=new z,Ua=new z,G0=new z,V0=new z,W0=new z,Ba=new ct,Oa=new ct,ka=new ct,Uh=new xe,za=new xe,X0=new z,Ha=new z,zt=class extends Oe{constructor(t=new Re,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){za.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(Uh.fromBufferAttribute(o[l],e),a?za.addScaledVector(Uh,u):za.addScaledVector(Uh.sub(n),u))}n.add(za)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(Da.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Da,H0)===null||Bs.origin.distanceToSquared(H0)>(t.far-t.near)**2))&&(z0.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(z0),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,b=E;y<b;y+=3){let S=a.getX(y),x=a.getX(y+1),M=a.getX(y+2);s=Ga(this,p,t,n,l,h,u,S,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let v=a.getX(g),E=a.getX(g+1),y=a.getX(g+2);s=Ga(this,o,t,n,l,h,u,v,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),E=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,b=E;y<b;y+=3){let S=y,x=y+1,M=y+2;s=Ga(this,p,t,n,l,h,u,S,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let v=g,E=g+1,y=g+2;s=Ga(this,o,t,n,l,h,u,v,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Gm(i,t,e,n,s,r,o,a){let c;if(t.side===un?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===_s,a),c===null)return null;Ha.copy(a),Ha.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ha);return l<e.near||l>e.far?null:{distance:l,point:Ha.clone(),object:i}}function Ga(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,La),i.getVertexAttribute("position",c,Na),i.getVertexAttribute("position",l,Ua);let h=Gm(i,t,e,n,La,Na,Ua,X0);if(h){let u=new z;So.getBarycoord(X0,La,Na,Ua,u),s&&(i.getVertexAttribute("uv",a,Ba),i.getVertexAttribute("uv",c,Oa),i.getVertexAttribute("uv",l,ka),h.uv=new ct().addScaledVector(Ba,u.x).addScaledVector(Oa,u.y).addScaledVector(ka,u.z)),r&&(i.getVertexAttribute("uv1",a,Ba),i.getVertexAttribute("uv1",c,Oa),i.getVertexAttribute("uv1",l,ka),h.uv1=new ct().addScaledVector(Ba,u.x).addScaledVector(Oa,u.y).addScaledVector(ka,u.z)),o&&(i.getVertexAttribute("normal",a,G0),i.getVertexAttribute("normal",c,V0),i.getVertexAttribute("normal",l,W0),h.normal=new z().addScaledVector(G0,u.x).addScaledVector(V0,u.y).addScaledVector(W0,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};So.getNormal(La,Na,Ua,f.normal),h.face=f,h.barycoord=u}return h}var ao=new xe,q0=new xe,Y0=new xe,Z0=new xe,lo=new xe,Va=new z,Bh=new On,$0=new ie,Oh=new Di,Eo=class extends zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Va),this.boundingBox.expandByPoint(Va)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Va),this.boundingSphere.expandByPoint(Va)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bh.copy(this.boundingSphere),Bh.applyMatrix4(s),t.ray.intersectsSphere(Bh)!==!1&&($0.copy(s).invert(),Oh.copy(t.ray).applyMatrix4($0),!(this.boundingBox!==null&&Oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Oh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(lo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,lo),n.x=lo.x,n.y=lo.y,n.z=lo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vf?this.bindMatrixInverse.copy(this.bindMatrix).invert():qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;q0.fromBufferAttribute(s.attributes.skinIndex,t),Y0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ao.copy(e),e.set(0,0,0,0)):(ao.set(e.x,e.y,e.z,1),e.set(0,0,0)),ao.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Y0.getComponent(r);if(o!==0){let a=q0.getComponent(r);Z0.copy(ao).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Z0,o)}}return e.isVector4&&(e.w=ao.w),e.applyMatrix4(this.bindMatrixInverse)}},Pr=class extends Oe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ir=class extends Nn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=$e,h=$e,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},J0=new ie,Vm=new ie,wo=class i{constructor(t=[],e=[]){this.uuid=bs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ie;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Vm;J0.multiplyMatrices(a,e[r]),J0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ir(e,t,t,li,Un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(qt("Skeleton: No bone found with UUID:",r),o=new Pr),this.bones.push(o),this.boneInverses.push(new ie().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Mi=class extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_r=new ie,K0=new ie,Wa=[],j0=new Qn,Wm=new ie,co=new zt,ho=new On,yn=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),j0.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(j0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),ho.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),K0.multiplyMatrices(n,_r),co.matrixWorld=K0,co.raycast(t,Wa);for(let o=0,a=Wa.length;o<a;o++){let c=Wa[o];c.instanceId=r,c.object=this,e.push(c)}Wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ir(new Float32Array(s*this.count),s,this.count,Jl,Un));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new On,Xm=new ct(.5,.5),Xa=new z,us=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],E=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,p-m,b-v).normalize(),s[1].setComponents(l+o,d+h,p+m,b+v).normalize(),s[2].setComponents(l+a,d+u,p+_,b+E).normalize(),s[3].setComponents(l-a,d-u,p-_,b-E).normalize(),n)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(l-c,d-f,p-g,b-y).normalize();else if(s[4].setComponents(l-c,d-f,p-g,b-y).normalize(),e===ri)s[5].setComponents(l+c,d+f,p+g,b+y).normalize();else if(e===wr)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=Xm.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Q0=new ie,gl=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Q0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(Q0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new us),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xl=class extends yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_l=new z,vl=new z,tf=new ie,uo=new Di,qa=new On,kh=new z,ef=new z,yl=class extends Oe{constructor(t=new Re,e=new xl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)_l.fromBufferAttribute(e,s-1),vl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=_l.distanceTo(vl);t.setAttribute("lineDistance",new se(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,t.ray.intersectsSphere(qa)===!1)return;tf.copy(s).invert(),uo.copy(t.ray).applyMatrix4(tf);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=l){let p=h.getX(_),v=h.getX(_+1),E=Ya(this,t,uo,c,p,v,_);E&&e.push(E)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(d),p=Ya(this,t,uo,c,_,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=l){let p=Ya(this,t,uo,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=Ya(this,t,uo,c,m-1,d,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ya(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(_l.fromBufferAttribute(a,s),vl.fromBufferAttribute(a,r),e.distanceSqToSegment(_l,vl,kh,ef)>n)return;kh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(kh);if(!(l<t.near||l>t.far))return{distance:l,point:ef.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var nf=new z,sf=new z,Ao=class extends yl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nf.fromBufferAttribute(e,s),sf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nf.distanceTo(sf);t.setAttribute("lineDistance",new se(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ml=class extends yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rf=new ie,$h=new Di,Za=new On,$a=new z,Dr=class extends Oe{constructor(t=new Re,e=new Ml){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,t.ray.intersectsSphere(Za)===!1)return;rf.copy(s).invert(),$h.copy(t.ray).applyMatrix4(rf);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,_=d;m<_;m++){let g=l.getX(m);$a.fromBufferAttribute(u,g),of($a,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)$a.fromBufferAttribute(u,m),of($a,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function of(i,t,e,n,s,r,o){let a=$h.distanceSqToPoint(i);if(a<e){let c=new z;$h.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var To=class extends Nn{constructor(t=[],e=Ji,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Co=class extends Nn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Nn{constructor(t,e,n=bi,s,r,o,a=$e,c=$e,l,h=Ii,u=1){if(h!==Ii&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ro=class extends $i{constructor(t,e=bi,n=Ji,s,r,o=$e,a=$e,c,l=Ii){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fo=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},je=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function m(_,g,p,v,E,y,b,S,x,M,A){let w=y/x,D=b/M,L=y/2,I=b/2,T=S/2,P=x+1,R=M+1,N=0,U=0,O=new z;for(let Y=0;Y<R;Y++){let Z=Y*D-I;for(let V=0;V<P;V++){let W=V*w-L;O[_]=W*v,O[g]=Z*E,O[p]=T,l.push(O.x,O.y,O.z),O[_]=0,O[g]=0,O[p]=S>0?1:-1,h.push(O.x,O.y,O.z),u.push(V/x),u.push(1-Y/M),N+=1}}for(let Y=0;Y<M;Y++)for(let Z=0;Z<x;Z++){let V=f+Z+P*Y,W=f+Z+P*(Y+1),k=f+(Z+1)+P*(Y+1),J=f+(Z+1)+P*Y;c.push(V,W,J),c.push(W,k,J),U+=6}a.addGroup(d,U,A),d+=U,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vs=class i extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,h=new ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ai=class i extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],g=n/2,p=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function v(){let y=new z,b=new z,S=0,x=(e-t)/n;for(let M=0;M<=r;M++){let A=[],w=M/r,D=w*(e-t)+t;for(let L=0;L<=s;L++){let I=L/s,T=I*c+a,P=Math.sin(T),R=Math.cos(T);b.x=D*P,b.y=-w*n+g,b.z=D*R,u.push(b.x,b.y,b.z),y.set(P,x,R).normalize(),f.push(y.x,y.y,y.z),d.push(I,1-w),A.push(m++)}_.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let w=_[A][M],D=_[A+1][M],L=_[A+1][M+1],I=_[A][M+1];(t>0||A!==0)&&(h.push(w,D,I),S+=3),(e>0||A!==r-1)&&(h.push(D,L,I),S+=3)}l.addGroup(p,S,0),p+=S}function E(y){let b=m,S=new ct,x=new z,M=0,A=y===!0?t:e,w=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;let D=m;for(let L=0;L<=s;L++){let T=L/s*c+a,P=Math.cos(T),R=Math.sin(T);x.x=A*R,x.y=g*w,x.z=A*P,u.push(x.x,x.y,x.z),f.push(0,w,0),S.x=P*.5+.5,S.y=R*.5*w+.5,d.push(S.x,S.y),m++}for(let L=0;L<s;L++){let I=b+L,T=D+L;y===!0?h.push(T,T+1,I):h.push(T+1,T,I),M+=3}l.addGroup(p,M,y===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ws=class i extends ai{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class i extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new z,y=new z,b=new z;for(let S=0;S<e.length;S+=3)d(e[S+0],E),d(e[S+1],y),d(e[S+2],b),c(E,y,b,v)}function c(v,E,y,b){let S=b+1,x=[];for(let M=0;M<=S;M++){x[M]=[];let A=v.clone().lerp(y,M/S),w=E.clone().lerp(y,M/S),D=S-M;for(let L=0;L<=D;L++)L===0&&M===S?x[M][L]=A:x[M][L]=A.clone().lerp(w,L/D)}for(let M=0;M<S;M++)for(let A=0;A<2*(S-M)-1;A++){let w=Math.floor(A/2);A%2===0?(f(x[M][w+1]),f(x[M+1][w]),f(x[M][w])):(f(x[M][w+1]),f(x[M+1][w+1]),f(x[M+1][w]))}}function l(v){let E=new z;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(v),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let v=new z;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let y=g(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(y,1-b)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let E=o[v+0],y=o[v+2],b=o[v+4],S=Math.max(E,y,b),x=Math.min(E,y,b);S>.9&&x<.1&&(E<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,E){let y=v*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function m(){let v=new z,E=new z,y=new z,b=new z,S=new ct,x=new ct,M=new ct;for(let A=0,w=0;A<r.length;A+=9,w+=6){v.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),S.set(o[w+0],o[w+1]),x.set(o[w+2],o[w+3]),M.set(o[w+4],o[w+5]),b.copy(v).add(E).add(y).divideScalar(3);let D=g(b);_(S,w+0,v,D),_(x,w+2,E,D),_(M,w+4,y,D)}}function _(v,E,y,b){b<0&&v.x===1&&(o[E]=v.x-1),y.x===0&&y.z===0&&(o[E]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ct:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new ie;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sl=class extends Lr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var af=new z,lf=new z,zh=new Fu,Hh=new Fu,Gh=new Fu,Xs=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(lf.subVectors(s[0],s[1]).add(s[0]),l=lf);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(af.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=af),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),zh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,_,g),Hh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,_,g),Gh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(zh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Hh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Gh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(zh.calc(c),Hh.calc(c),Gh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function qm(i,t){let e=1-i;return e*e*t}function Ym(i,t){return 2*(1-i)*i*t}function Zm(i,t){return i*i*t}function go(i,t,e,n){return qm(i,t)+Ym(i,e)+Zm(i,n)}function $m(i,t){let e=1-i;return e*e*e*t}function Jm(i,t){let e=1-i;return 3*e*e*i*t}function Km(i,t){return 3*(1-i)*i*i*t}function jm(i,t){return i*i*i*t}function xo(i,t,e,n,s){return $m(i,t)+Jm(i,e)+Km(i,n)+jm(i,s)}var Po=class extends ti{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},El=class extends ti{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y),xo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends ti{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends ti{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends ti{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends ti{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y),go(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(cf(a,c.x,l.x,h.x,u.x),cf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Jh=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:Xs,CubicBezierCurve:Po,CubicBezierCurve3:El,EllipseCurve:Lr,LineCurve:Io,LineCurve3:wl,QuadraticBezierCurve:Do,QuadraticBezierCurve3:Al,SplineCurve:Lo}),Tl=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qs=class extends Tl{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Io(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Do(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Po(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Lo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Lr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Nr=class extends qs{constructor(t){super(t),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new qs().fromJSON(s))}return this}};function Qm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ad(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=sg(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return No(r,o,e,a,c,l,0),o}function ad(i,t,e,n,s){let r;if(s===mg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=hf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=hf(o/n|0,i[o],i[o+1],r);return r&&Ur(r,r.next)&&(Bo(r),r=r.next),r}function Ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ur(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function No(i,t,e,n,s,r,o){if(!i)return;!o&&r&&cg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?eg(i,n,s,r):tg(i)){t.push(c.i,i.i,l.i),Bo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ng(Ys(i),t),No(i,t,e,n,s,r,2)):o===2&&ig(i,t,e,n,s,r):No(Ys(i),t,e,n,s,r,1);break}}}function tg(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&fo(s,a,r,c,o,l,m.x,m.y)&&Ze(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function eg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ze(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),_=Math.max(a,c,l),g=Math.max(h,u,f),p=Kh(d,m,t,e,n),v=Kh(_,g,t,e,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=p&&y&&y.z<=v;){if(E.x>=d&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&fo(a,h,c,u,l,f,E.x,E.y)&&Ze(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&fo(a,h,c,u,l,f,y.x,y.y)&&Ze(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=_&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&fo(a,h,c,u,l,f,E.x,E.y)&&Ze(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&fo(a,h,c,u,l,f,y.x,y.y)&&Ze(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ng(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ur(n,s)&&cd(n,e,e.next,s)&&Uo(n,s)&&Uo(s,n)&&(t.push(n.i,e.i,s.i),Bo(e),Bo(e.next),e=i=s),e=e.next}while(e!==i);return Ys(e)}function ig(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fg(o,a)){let c=hd(o,a);o=Ys(o,o.next),c=Ys(c,c.next),No(o,t,e,n,s,r,0),No(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ad(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ug(l))}s.sort(rg);for(let r=0;r<s.length;r++)e=og(s[r],e);return e}function rg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function og(i,t){let e=ag(i,t);if(!e)return t;let n=hd(e,i);return Ys(n,n.next),Ys(e,e.next)}function ag(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ur(i,e))return e;do{if(Ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&ld(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Uo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&lg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function lg(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function cg(i,t,e,n){let s=i;do s.z===0&&(s.z=Kh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hg(s)}function hg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Kh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ug(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ld(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function fo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ld(i,t,e,n,s,r,o,a)}function fg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dg(i,t)&&(Uo(i,t)&&Uo(t,i)&&pg(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||Ur(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ur(i,t){return i.x===t.x&&i.y===t.y}function cd(i,t,e,n){let s=Ka(Ze(i,t,e)),r=Ka(Ze(i,t,n)),o=Ka(Ze(e,n,i)),a=Ka(Ze(e,n,t));return!!(s!==r&&o!==a||s===0&&Ja(i,e,t)||r===0&&Ja(i,n,t)||o===0&&Ja(e,i,n)||a===0&&Ja(e,t,n))}function Ja(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ka(i){return i>0?1:i<0?-1:0}function dg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Uo(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function pg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hd(i,t){let e=jh(i.i,i.x,i.y),n=jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hf(i,t,e,n){let s=jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Qh=class{static triangulate(t,e,n=2){return Qm(t,e,n)}},ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];uf(t),ff(n,t);let o=t.length;e.forEach(uf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ff(n,e[c]);let a=Qh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function uf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ff(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Oo=class i extends Re{constructor(t=new Nr([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:gg,E,y=!1,b,S,x,M;if(p){E=p.getSpacedPoints(h),y=!0,f=!1;let it=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(h,it),S=new z,x=new z,M=new z}f||(g=0,d=0,m=0,_=0);let A=a.extractPoints(l),w=A.shape,D=A.holes;!ks.isClockWise(w)&&(w=w.reverse());for(let it=0,dt=D.length;it<dt;it++){let mt=D[it];ks.isClockWise(mt)&&(D[it]=mt.reverse())}function I(it){let mt=10000000000000001e-36,Ut=it[0];for(let Tt=1;Tt<=it.length;Tt++){let ae=Tt%it.length,Xt=it[ae],pe=Xt.x-Ut.x,ve=Xt.y-Ut.y,Ae=pe*pe+ve*ve,q=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Ut.x),Math.abs(Ut.y)),nn=mt*q*q;if(Ae<=nn){it.splice(ae,1),Tt--;continue}Ut=Xt}}I(w),D.forEach(I);let T=D.length,P=w;for(let it=0;it<T;it++){let dt=D[it];w=w.concat(dt)}function R(it,dt,mt){return dt||Kt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(dt,mt)}let N=w.length;function U(it,dt,mt){let Ut,Tt,ae,Xt=it.x-dt.x,pe=it.y-dt.y,ve=mt.x-it.x,Ae=mt.y-it.y,q=Xt*Xt+pe*pe,nn=Xt*Ae-pe*ve;if(Math.abs(nn)>Number.EPSILON){let me=Math.sqrt(q),Ue=Math.sqrt(ve*ve+Ae*Ae),yt=dt.x-pe/me,Je=dt.y+Xt/me,Jt=mt.x-Ae/Ue,ne=mt.y+ve/Ue,B=((Jt-yt)*Ae-(ne-Je)*ve)/(Xt*Ae-pe*ve);Ut=yt+Xt*B-it.x,Tt=Je+pe*B-it.y;let C=Ut*Ut+Tt*Tt;if(C<=2)return new ct(Ut,Tt);ae=Math.sqrt(C/2)}else{let me=!1;Xt>Number.EPSILON?ve>Number.EPSILON&&(me=!0):Xt<-Number.EPSILON?ve<-Number.EPSILON&&(me=!0):Math.sign(pe)===Math.sign(Ae)&&(me=!0),me?(Ut=-pe,Tt=Xt,ae=Math.sqrt(q)):(Ut=Xt,Tt=pe,ae=Math.sqrt(q/2))}return new ct(Ut/ae,Tt/ae)}let O=[];for(let it=0,dt=P.length,mt=dt-1,Ut=it+1;it<dt;it++,mt++,Ut++)mt===dt&&(mt=0),Ut===dt&&(Ut=0),O[it]=U(P[it],P[mt],P[Ut]);let Y=[],Z,V=O.concat();for(let it=0,dt=T;it<dt;it++){let mt=D[it];Z=[];for(let Ut=0,Tt=mt.length,ae=Tt-1,Xt=Ut+1;Ut<Tt;Ut++,ae++,Xt++)ae===Tt&&(ae=0),Xt===Tt&&(Xt=0),Z[Ut]=U(mt[Ut],mt[ae],mt[Xt]);Y.push(Z),V=V.concat(Z)}let W;if(g===0)W=ks.triangulateShape(P,D);else{let it=[],dt=[];for(let mt=0;mt<g;mt++){let Ut=mt/g,Tt=d*Math.cos(Ut*Math.PI/2),ae=m*Math.sin(Ut*Math.PI/2)+_;for(let Xt=0,pe=P.length;Xt<pe;Xt++){let ve=R(P[Xt],O[Xt],ae);pt(ve.x,ve.y,-Tt),Ut===0&&it.push(ve)}for(let Xt=0,pe=T;Xt<pe;Xt++){let ve=D[Xt];Z=Y[Xt];let Ae=[];for(let q=0,nn=ve.length;q<nn;q++){let me=R(ve[q],Z[q],ae);pt(me.x,me.y,-Tt),Ut===0&&Ae.push(me)}Ut===0&&dt.push(Ae)}}W=ks.triangulateShape(it,dt)}let k=W.length,J=m+_;for(let it=0;it<N;it++){let dt=f?R(w[it],V[it],J):w[it];y?(x.copy(b.normals[0]).multiplyScalar(dt.x),S.copy(b.binormals[0]).multiplyScalar(dt.y),M.copy(E[0]).add(x).add(S),pt(M.x,M.y,M.z)):pt(dt.x,dt.y,0)}for(let it=1;it<=h;it++)for(let dt=0;dt<N;dt++){let mt=f?R(w[dt],V[dt],J):w[dt];y?(x.copy(b.normals[it]).multiplyScalar(mt.x),S.copy(b.binormals[it]).multiplyScalar(mt.y),M.copy(E[it]).add(x).add(S),pt(M.x,M.y,M.z)):pt(mt.x,mt.y,u/h*it)}for(let it=g-1;it>=0;it--){let dt=it/g,mt=d*Math.cos(dt*Math.PI/2),Ut=m*Math.sin(dt*Math.PI/2)+_;for(let Tt=0,ae=P.length;Tt<ae;Tt++){let Xt=R(P[Tt],O[Tt],Ut);pt(Xt.x,Xt.y,u+mt)}for(let Tt=0,ae=D.length;Tt<ae;Tt++){let Xt=D[Tt];Z=Y[Tt];for(let pe=0,ve=Xt.length;pe<ve;pe++){let Ae=R(Xt[pe],Z[pe],Ut);y?pt(Ae.x,Ae.y+E[h-1].y,E[h-1].x+mt):pt(Ae.x,Ae.y,u+mt)}}}et(),at();function et(){let it=s.length/3;if(f){let dt=0,mt=N*dt;for(let Ut=0;Ut<k;Ut++){let Tt=W[Ut];Dt(Tt[2]+mt,Tt[1]+mt,Tt[0]+mt)}dt=h+g*2,mt=N*dt;for(let Ut=0;Ut<k;Ut++){let Tt=W[Ut];Dt(Tt[0]+mt,Tt[1]+mt,Tt[2]+mt)}}else{for(let dt=0;dt<k;dt++){let mt=W[dt];Dt(mt[2],mt[1],mt[0])}for(let dt=0;dt<k;dt++){let mt=W[dt];Dt(mt[0]+N*h,mt[1]+N*h,mt[2]+N*h)}}n.addGroup(it,s.length/3-it,0)}function at(){let it=s.length/3,dt=0;$(P,dt),dt+=P.length;for(let mt=0,Ut=D.length;mt<Ut;mt++){let Tt=D[mt];$(Tt,dt),dt+=Tt.length}n.addGroup(it,s.length/3-it,1)}function $(it,dt){let mt=it.length;for(;--mt>=0;){let Ut=mt,Tt=mt-1;Tt<0&&(Tt=it.length-1);for(let ae=0,Xt=h+g*2;ae<Xt;ae++){let pe=N*ae,ve=N*(ae+1),Ae=dt+Ut+pe,q=dt+Tt+pe,nn=dt+Tt+ve,me=dt+Ut+ve;_t(Ae,q,nn,me)}}}function pt(it,dt,mt){c.push(it),c.push(dt),c.push(mt)}function Dt(it,dt,mt){vt(it),vt(dt),vt(mt);let Ut=s.length/3,Tt=v.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Yt(Tt[0]),Yt(Tt[1]),Yt(Tt[2])}function _t(it,dt,mt,Ut){vt(it),vt(dt),vt(Ut),vt(dt),vt(mt),vt(Ut);let Tt=s.length/3,ae=v.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);Yt(ae[0]),Yt(ae[1]),Yt(ae[3]),Yt(ae[1]),Yt(ae[2]),Yt(ae[3])}function vt(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function Yt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jh[s.type]().fromJSON(s)),new i(n,t.options)}},gg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,c),new ct(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ct(o,1-c),new ct(l,1-u),new ct(f,1-m),new ct(_,1-p)]:[new ct(a,1-c),new ct(h,1-u),new ct(d,1-m),new ct(g,1-p)]}};function xg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ko=class i extends bl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var be=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let v=p*f-o;for(let E=0;E<l;E++){let y=E*u-r;m.push(y,-v,0),_.push(0,0,1),g.push(E/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let E=v+l*p,y=v+l*(p+1),b=v+1+l*(p+1),S=v+1+l*p;d.push(E,y,S),d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},zo=class i extends Re{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new z,m=new ct;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let v=p+g,E=v,y=v+n+1,b=v+n+2,S=v+1;a.push(E,y,S),a.push(y,b,S)}}this.setIndex(a),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var bn=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let v=[],E=p/n,y=o+E*a,b=t*Math.cos(y),S=Math.sqrt(t*t-b*b),x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let A=M/e,w=s+A*r;u.x=-S*Math.cos(w),u.y=b,u.z=S*Math.sin(w),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(A+x,1-E),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let E=h[p][v+1],y=h[p][v],b=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&d.push(E,y,S),(p!==n-1||c<Math.PI)&&d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fs=class i extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new z,d=new z,m=new z;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,E=(s+1)*(_-1)+g,y=(s+1)*_+g;c.push(p,v,y),c.push(v,E,y)}this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(df(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _g(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var ud={clone:tr,merge:Cn},vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=_g(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cl=class extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ie=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ho=class extends yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rl=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ja(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,a=2*e-n;break;case Zh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yh:o=t,c=2*n-e;break;case Zh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,v=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,E=(-1-d)*g+(1.5+d)*_+.5*m,y=d*g-d*_;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+v*o[l+b]+E*o[c+b]+y*o[u+b];return r}},Il=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Dl=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ll=class extends ds{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),_=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*_+o[c+g]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let _=o[l+m],g=o[c+m],p=d*f+m*2,v=u[p],E=u[p+1],y=t*f+m*2,b=h[y],S=h[y+1],x=bg(n,e,v,b,s);r[m]=fd(x,_,E,S,g)}return r}};function fd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=fd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Mg(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vr(e,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vr(t.times,Array),values:vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ja(t.settings)&&(n.settings={inTangents:vr(t.settings.inTangents,Array),outTangents:vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case nl:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return nl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ja(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ja(this.settings)&&(mf(this.settings.inTangents,t),mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Kt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&cm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=fl;var ps=class extends ei{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=_o;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="color";var Ul=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Ul.prototype.ValueTypeName="number";var Bl=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Go=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends ei{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=_o;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dd=new kl,zl=class{constructor(t){this.manager=t!==void 0?t:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vo=class extends Br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new ie,gf=new z,xf=new z,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qa=new z,tl=new Ln,Ri=new z,Xo=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qa,tl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,tl,Ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Qa,tl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,tl,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new z,_f=new ct,vf=new ct,vn=class extends Xo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,_f,vf),e.subVectors(vf,_f)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tu=class extends Wo{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},qo=class extends Br{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Yo=class extends Xo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eu=class extends Wo{constructor(){super(new Yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yr=-90,Mr=1,Or=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(yr,Mr,t,e);s.layers=this.layers,this.add(s);let r=new vn(yr,Mr,t,e);r.layers=this.layers,this.add(r);let o=new vn(yr,Mr,t,e);o.layers=this.layers,this.add(o);let a=new vn(yr,Mr,t,e);a.layers=this.layers,this.add(a);let c=new vn(yr,Mr,t,e);c.layers=this.layers,this.add(c);let l=new vn(yr,Mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Hl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Iu="\\[\\]\\.:\\/",Sg=new RegExp("["+Iu+"]","g"),Du="[^"+Iu+"]",Eg="[^"+Iu.replace("\\.","")+"]",wg=/((?:WC+[\/:])*)/.source.replace("WC",Du),Ag=/(WCOD+)?/.source.replace("WCOD",Eg),Tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),Cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),Rg=new RegExp("^"+wg+Ag+Tg+Cg+"$"),Fg=["material","materials","bones","map"],el=["__proto__","constructor","prototype"],nu=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(t){let e=Rg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(el.includes(n)||el.includes(e.objectIndex)||el.includes(s)||el.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=nu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q2=new Float32Array(1);var yf=new ie,kr=class{constructor(t,e,n=0,s=1/0){this.ray=new Di(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yf),this}intersectObject(t,e=!0,n=[]){return iu(t,this,n,e),n.sort(Mf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)iu(t[s],this,n,e);return n.sort(Mf),n}};function Mf(i,t){return i.distance-t.distance}function iu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)iu(r[o],t,e,!0)}}var zr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ku=class ku{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ku.prototype.isMatrix2=!0;var su=ku;var $o=class extends vi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Lu(i,t,e,n){let s=Pg(n);switch(e){case Mu:return i*t;case Jl:return i*t/s.components*s.byteLength;case Kl:return i*t/s.components*s.byteLength;case Ms:return i*t*2/s.components*s.byteLength;case jl:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case li:return i*t*4/s.components*s.byteLength;case Ql:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(i,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(i,8)*Math.max(t,8)/2;case sc:case rc:case ac:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oc:case sa:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case wc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ra:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pg(i){switch(i){case kn:case xu:return{byteLength:1,components:1};case Gr:case _u:case Si:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case bi:case Yl:case Un:return{byteLength:4,components:1};case vu:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Og(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let _=f[d],g=f[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,_=f.length;m<_;m++){let g=f[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yg=`#ifdef USE_BATCHING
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
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,c1=`vec3 transformedNormal = objectNormal;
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
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p1="gl_FragColor = linearToOutputTexel( gl_FragColor );",m1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S1=`#ifdef USE_FOG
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
#endif`,w1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,A1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,F1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,P1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I1=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N1=`PhysicalMaterial material;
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
#endif`,U1=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,B1=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,O1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,V1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X1=`#ifdef USE_MAP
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
#endif`,Z1=`#if defined( USE_POINTS_UV )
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
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j1=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sx=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,qx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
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
}`,o_=`#define PHONG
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
}`,a_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,h_=`#define TOON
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
}`,u_=`#define TOON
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
}`,f_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:kg,alphahash_pars_fragment:zg,alphamap_fragment:Hg,alphamap_pars_fragment:Gg,alphatest_fragment:Vg,alphatest_pars_fragment:Wg,aomap_fragment:Xg,aomap_pars_fragment:qg,batching_pars_vertex:Yg,batching_vertex:Zg,begin_vertex:$g,beginnormal_vertex:Jg,bsdfs:Kg,iridescence_fragment:jg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:t1,clipping_planes_pars_fragment:e1,clipping_planes_pars_vertex:n1,clipping_planes_vertex:i1,color_fragment:s1,color_pars_fragment:r1,color_pars_vertex:o1,color_vertex:a1,common:l1,defaultnormal_vertex:c1,displacementmap_pars_vertex:h1,displacementmap_vertex:u1,emissivemap_fragment:f1,emissivemap_pars_fragment:d1,colorspace_fragment:p1,colorspace_pars_fragment:m1,envmap_fragment:g1,envmap_common_pars_fragment:x1,envmap_pars_fragment:_1,envmap_pars_vertex:v1,envmap_physical_pars_fragment:F1,envmap_vertex:y1,fog_vertex:M1,fog_pars_vertex:b1,fog_fragment:S1,fog_pars_fragment:E1,gradientmap_pars_fragment:w1,lightmap_pars_fragment:A1,lights_lambert_fragment:T1,lights_lambert_pars_fragment:C1,lights_pars_begin:R1,lights_toon_fragment:P1,lights_toon_pars_fragment:I1,lights_phong_fragment:D1,lights_phong_pars_fragment:L1,lights_physical_fragment:N1,lights_physical_pars_fragment:U1,lights_fragment_begin:B1,lights_fragment_maps:O1,lights_fragment_end:k1,lightprobes_pars_fragment:z1,logdepthbuf_fragment:H1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:V1,logdepthbuf_vertex:W1,map_fragment:X1,map_pars_fragment:q1,map_particle_fragment:Y1,map_particle_pars_fragment:Z1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:J1,morphinstance_vertex:K1,morphcolor_vertex:j1,morphnormal_vertex:Q1,morphtarget_pars_vertex:tx,morphtarget_vertex:ex,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ox,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:fx,packing:dx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:Mx,shadowmap_vertex:bx,shadowmask_pars_fragment:Sx,skinbase_vertex:Ex,skinning_pars_vertex:wx,skinning_vertex:Ax,skinnormal_vertex:Tx,specularmap_fragment:Cx,specularmap_pars_fragment:Rx,tonemapping_fragment:Fx,tonemapping_pars_fragment:Px,transmission_fragment:Ix,transmission_pars_fragment:Dx,uv_pars_fragment:Lx,uv_pars_vertex:Nx,uv_vertex:Ux,worldpos_vertex:Bx,background_vert:Ox,background_frag:kx,backgroundCube_vert:zx,backgroundCube_frag:Hx,cube_vert:Gx,cube_frag:Vx,depth_vert:Wx,depth_frag:Xx,distance_vert:qx,distance_frag:Yx,equirect_vert:Zx,equirect_frag:$x,linedashed_vert:Jx,linedashed_frag:Kx,meshbasic_vert:jx,meshbasic_frag:Qx,meshlambert_vert:t_,meshlambert_frag:e_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:o_,meshphong_frag:a_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:f_,points_frag:d_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:x_},ha=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new To(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:$s});r.uniforms.tEquirect.value=e;let o=new zt(s,r),a=e.minFilter;return e.minFilter===js&&(e.minFilter=Mn),new Or(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Dc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Or(1,10,null),this._boxMesh=new zt(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ji||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=md(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lc(i,t,e){return new ha(i,{minFilter:js,generateMipmaps:t,type:Si,colorSpace:vo,depthBuffer:e})}function Xr(i,t,e){return new _e({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:un,blending:$s,depthTest:!1,depthWrite:!1})}function pd(i){return Xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function md(i){return Xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var __=256,gd=256,v_=512,Gu=class{constructor(t){this._cubeMapGenerator=new Dc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(aa(6/r),16),__),a=Math.min(2*o,gd),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Lc(o,!1,!1),n.texture.minFilter=Mn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=y_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ji||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(aa(s),gd),v_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function y_(){return Xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var It={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Bi={basic:{uniforms:Cn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Cn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Cn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Cn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Cn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Rt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Cn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Cn([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Cn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Cn([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Cn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Cn([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Cn([It.common,It.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Cn([It.lights,It.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Bi.physical={uniforms:Cn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Pc={r:0,b:0,g:0},M_=new ie,Ud=new ee;Ud.set(-1,0,0,0,1,0,0,0,1);function b_(i,t,e,n,s,r){let o=new Rt(0),a=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,m=null;function _(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Ji||x===ys||x===jo||x===Qo)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(b):S=t.get(S)}return S}function g(b){let S=b.background,x=d.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(b,x));let M=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;m===null&&(m=new Gu(i)),x.renderTarget=m.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function p(b){let S=!1,x=_(b);x===null?E(o,a):x&&x.isColor&&(E(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,S){let x=_(S);x&&x.isCubeTexture?(l===void 0&&(l=new zt(new je(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:tr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ud),l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Pe,(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new zt(new be(2,2),new _e({name:"BackgroundMaterial",uniforms:tr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function E(b,S){b.getRGB(Pc,Pu(i)),e.buffers.color.setClear(Pc.r,Pc.g,Pc.b,S,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,E(o,a)},render:p,addToRenderList:v,dispose:y}}function S_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(D,L,I,T,P){let R=!1,N=u(D,T,I,L);r!==N&&(r=N,l(r.object)),R=d(D,T,I,P),R&&m(D,T,I,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,y(D,L,I,T),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,L,I,T){let P=T.wireframe===!0,R=n[L.id];R===void 0&&(R={},n[L.id]=R);let N=D.isInstancedMesh===!0?D.id:0,U=R[N];U===void 0&&(U={},R[N]=U);let O=U[I.id];O===void 0&&(O={},U[I.id]=O);let Y=O[P];return Y===void 0&&(Y=f(c()),O[P]=Y),Y}function f(D){let L=[],I=[],T=[];for(let P=0;P<e;P++)L[P]=0,I[P]=0,T[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:T,object:D,attributes:{},index:null}}function d(D,L,I,T){let P=r.attributes,R=L.attributes,N=0,U=I.getAttributes();for(let O in U)if(U[O].location>=0){let Z=P[O],V=R[O];if(V===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),Z===void 0||Z.attribute!==V||V&&Z.data!==V.data)return!0;N++}return r.attributesNum!==N||r.index!==T}function m(D,L,I,T){let P={},R=L.attributes,N=0,U=I.getAttributes();for(let O in U)if(U[O].location>=0){let Z=R[O];Z===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor));let V={};V.attribute=Z,Z&&Z.data&&(V.data=Z.data),P[O]=V,N++}r.attributes=P,r.attributesNum=N,r.index=T}function _(){let D=r.newAttributes;for(let L=0,I=D.length;L<I;L++)D[L]=0}function g(D){p(D,0)}function p(D,L){let I=r.newAttributes,T=r.enabledAttributes,P=r.attributeDivisors;I[D]=1,T[D]===0&&(i.enableVertexAttribArray(D),T[D]=1),P[D]!==L&&(i.vertexAttribDivisor(D,L),P[D]=L)}function v(){let D=r.newAttributes,L=r.enabledAttributes;for(let I=0,T=L.length;I<T;I++)L[I]!==D[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function E(D,L,I,T,P,R,N){N===!0?i.vertexAttribIPointer(D,L,I,P,R):i.vertexAttribPointer(D,L,I,T,P,R)}function y(D,L,I,T){_();let P=T.attributes,R=I.getAttributes(),N=L.defaultAttributeValues;for(let U in R){let O=R[U];if(O.location>=0){let Y=P[U];if(Y===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let Z=Y.normalized,V=Y.itemSize,W=t.get(Y);if(W===void 0)continue;let k=W.buffer,J=W.type,et=W.bytesPerElement,at=J===i.INT||J===i.UNSIGNED_INT||Y.gpuType===Yl;if(Y.isInterleavedBufferAttribute){let $=Y.data,pt=$.isInterleavedBuffer===!0?$.stride:$.itemSize,Dt=Y.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let _t=0;_t<O.locationSize;_t++)p(O.location+_t,$.meshPerAttribute);D.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let _t=0;_t<O.locationSize;_t++)g(O.location+_t);i.bindBuffer(i.ARRAY_BUFFER,k);for(let _t=0;_t<O.locationSize;_t++)E(O.location+_t,V/O.locationSize,J,Z,pt*et,(Dt+V/O.locationSize*_t)*et,at)}else{if(Y.isInstancedBufferAttribute){for(let $=0;$<O.locationSize;$++)p(O.location+$,Y.meshPerAttribute);D.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let $=0;$<O.locationSize;$++)g(O.location+$);i.bindBuffer(i.ARRAY_BUFFER,k);for(let $=0;$<O.locationSize;$++)E(O.location+$,V/O.locationSize,J,Z,V*et,V/O.locationSize*$*et,at)}}else if(N!==void 0){let Z=N[U];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(O.location,Z);break;case 3:i.vertexAttrib3fv(O.location,Z);break;case 4:i.vertexAttrib4fv(O.location,Z);break;default:i.vertexAttrib1fv(O.location,Z)}}}}v()}function b(){A();for(let D in n){let L=n[D];for(let I in L){let T=L[I];for(let P in T){let R=T[P];for(let N in R)h(R[N].object),delete R[N];delete T[P]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let I in L){let T=L[I];for(let P in T){let R=T[P];for(let N in R)h(R[N].object),delete R[N];delete T[P]}}delete n[D.id]}function x(D){for(let L in n){let I=n[L];for(let T in I){let P=I[T];if(P[D.id]===void 0)continue;let R=P[D.id];for(let N in R)h(R[N].object),delete R[N];delete P[D.id]}}}function M(D){for(let L in n){let I=n[L],T=D.isInstancedMesh===!0?D.id:0,P=I[T];if(P!==void 0){for(let R in P){let N=P[R];for(let U in N)h(N[U].object),delete N[U];delete P[R]}delete I[T],Object.keys(I).length===0&&delete n[L]}}}function A(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function E_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function w_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==li&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==kn&&x!==Un&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:y,maxSamples:b,samples:S}}function A_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Kn,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,E=v*4,y=p.clippingState||null;c.value=y,y=h(m,f,E,d);for(let b=0;b!==E;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,y=d;E!==_;++E,y+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var xd=256,T_=3,C_=20,Bd=256,Od=16,R_=3,F_=new z,P_=new Rt,Wr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=F_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(P_));let g=new Or(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xd,aa(t))}_fromTexture(t,e){t.mapping===Ji||t.mapping===ys?this._setSize(t.image.length===0?xd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Lc(t,!1,!1),n=Math.log2(t)-T_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I_(),this._integrationMaterial=D_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Od);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-R_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Bd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=L_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function I_(){return Xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bd}u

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
	`)}function D_(){return Xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Od}},`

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
	`)}function L_(){return Xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C_}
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
	`)}function N_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===jo||d===Qo)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new ha(m.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===jo||d===Qo,_=d===Ji||d===ys;if(m||_){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Wr(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return m&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new Wr(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===jo?f.mapping=Ji:d===Qo&&(f.mapping=ys),f}function c(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function U_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pi("WebGLRenderer: "+n+" extension not supported."),s}}}function B_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,E=g.count>=65535?Gs:Zi,y=new E(Math.ceil(v/3)*6,1),b=y.array;if(_!==null){let x=_.array;p=_.version;for(let M=0,A=0;M<v;M+=3){let w=x[M+0],D=x[M+1],L=x[M+2];b[A++]=w,b[A++]=D,b[A++]=D,b[A++]=L,b[A++]=L,b[A++]=w}}else{p=g.version;for(let x=0,M=0;x<v;x+=3){let A=x+0,w=x+1,D=x+2;b[M++]=A,b[M++]=w,b[M++]=w,b[M++]=D,b[M++]=D,b[M++]=A}}y.version=p;let S=r.get(m);S&&t.remove(S),r.set(m,y)}function f(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function O_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function k_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function z_(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let A=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),_===!0&&(E=3);let y=a.attributes.position.count*E,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*u),x=new bo(S,y,b,u);x.type=Un,x.needsUpdate=!0;let M=E*4;for(let w=0;w<u;w++){let D=g[w],L=p[w],I=v[w],T=y*b*4*w;for(let P=0;P<D.count;P++){let R=P*M;d===!0&&(s.fromBufferAttribute(D,P),S[T+R+0]=s.x,S[T+R+1]=s.y,S[T+R+2]=s.z,S[T+R+3]=0),m===!0&&(s.fromBufferAttribute(L,P),S[T+R+4]=s.x,S[T+R+5]=s.y,S[T+R+6]=s.z,S[T+R+7]=0),_===!0&&(s.fromBufferAttribute(I,P),S[T+R+8]=s.x,S[T+R+9]=s.y,S[T+R+10]=s.z,S[T+R+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ct(y,b)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function H_(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var G_={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[Ko]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function V_(i,t,e,n,s,r){let o=new jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Re;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new zt(h,u),d=new Yo(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,v=null,E=[],y=!1,b=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),c!==null&&c.setSize(S,x);for(let M=0;M<E.length;M++){let A=E[M];A.setSize&&A.setSize(S,x)}},this.setEffects=function(S){E=S,y=E.length>0&&E[0].isRenderPass===!0;let x=o.width,M=o.height;E.length>0&&a===null&&(a=new jn(x,M,{type:Si,depthBuffer:!1,stencilBuffer:!1}),c=new jn(x,M,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&E.some(w=>w.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&l===null&&(l=new $i(x,M),r===!0&&(l.format=Ni,l.type=Qs)),o.dispose(),o.depthTexture=A?l:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let w=0;w<E.length;w++){let D=E[w];D.setSize&&D.setSize(x,M),A&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(S,x){if(g||S.toneMapping===Li&&E.length===0)return!1;if(v=x,x!==null){let M=x.width,A=x.height;(o.width!==M||o.height!==A)&&this.setSize(M,A)}return y===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=Li,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=p,g=!0;let x=performance.now(),M=(x-b)/1e3;b=x;let A=o,w=a;for(let D=0;D<E.length;D++){let L=E[D];L.enabled!==!1&&(L.render(S,w,A,M),L.needsSwap!==!1&&(A=w,w=w===a?c:a))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,u.defines={},Me.getTransfer(m)===Pe&&(u.defines.SRGB_TRANSFER="");let D=G_[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(v),S.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var kd=new Nn,zd=new $i(1,1),Hd=new Ro(1),Gd=new bo,Vd=new ml,Wd=new To,_d=[],vd=[],yd=new Float32Array(16),Md=new Float32Array(9),bd=new Float32Array(4);function qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_d[s];if(r===void 0&&(r=new Float32Array(s),_d[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Uc(i,t){let e=vd[t];e===void 0&&(e=new Int32Array(t),vd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function Z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),dn(e,n)}}function $_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Md.set(n),i.uniformMatrix3fv(this.addr,!1,Md),dn(e,n)}}function J_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;yd.set(n),i.uniformMatrix4fv(this.addr,!1,yd),dn(e,n)}}function K_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function Bc(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bc(zd):r=kd,e.setTexture2D(t||r,s)}function ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vd,s)}function av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bc(Hd):r=Wd,e.setTextureCube(t||r,s)}function lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gd,s)}function cv(i){switch(i){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return Y_;case 35674:return Z_;case 35675:return $_;case 35676:return J_;case 5124:case 35670:return K_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return lv}}function hv(i,t){i.uniform1fv(this.addr,t)}function uv(i,t){let e=qr(t,this.size,2);i.uniform2fv(this.addr,e)}function fv(i,t){let e=qr(t,this.size,3);i.uniform3fv(this.addr,e)}function dv(i,t){let e=qr(t,this.size,4);i.uniform4fv(this.addr,e)}function pv(i,t){let e=qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mv(i,t){let e=qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gv(i,t){let e=qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xv(i,t){i.uniform1iv(this.addr,t)}function _v(i,t){i.uniform2iv(this.addr,t)}function vv(i,t){i.uniform3iv(this.addr,t)}function yv(i,t){i.uniform4iv(this.addr,t)}function Mv(i,t){i.uniform1uiv(this.addr,t)}function bv(i,t){i.uniform2uiv(this.addr,t)}function Sv(i,t){i.uniform3uiv(this.addr,t)}function Ev(i,t){i.uniform4uiv(this.addr,t)}function wv(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bc(zd):o=kd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Av(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vd,r[o])}function Tv(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bc(Hd):o=Wd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Cv(i,t,e){let n=this.cache,s=t.length,r=Uc(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gd,r[o])}function Rv(i){switch(i){case 5126:return hv;case 35664:return uv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return _v;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return bv;case 36295:return Sv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Cv}}var Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cv(e.type)}},Wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}},Xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},zu=/(\w+)(\])?(\[|\.)?/g;function Sd(i,t){i.seq.push(t),i.map[t.id]=t}function Fv(i,t,e){let n=i.name,s=n.length;for(zu.lastIndex=0;;){let r=zu.exec(n),o=zu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sd(e,l===void 0?new Vu(a,i,t):new Wu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Xu(a),Sd(e,u)),e=u}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Fv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ed(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Pv=37297,Iv=0;function Dv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wd=new ee;function Lv(i){Me._getMatrix(wd,Me.workingColorSpace,i);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case yo:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Dv(i.getShaderSource(t),a)}else return r}function Nv(i,t){let e=Lv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Uv={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[Ko]:"ACESFilmic",[du]:"AgX",[pu]:"Neutral",[fu]:"Custom"};function Bv(i,t){let e=Uv[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ic=new z;function Ov(){Me.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),t=Ic.y.toFixed(4),e=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function zv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ca(i){return i!==""}function Td(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function qu(i){return i.replace(Gv,Vv)}function Vv(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qu(e)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(Wv,Xv)}function Xv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var qv={[Zs]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function Yv(i){return qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zv={[ys]:"ENVMAP_MODE_REFRACTION"};function $v(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jv={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[Hf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};function Kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jv[i.combine]||"ENVMAP_BLENDING_NONE"}function jv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Yv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$v(e),u=Kv(e),f=kv(e),d=zv(r),m=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ca).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ca).join(`
`),g.length>0&&(g+=`
`)):(_=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),g=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?de.tonemapping_pars_fragment:"",e.toneMapping!==Li?Bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Nv("linearToOutputTexel",e.outputColorSpace),Ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),o=qu(o),o=Td(o,e),o=Cd(o,e),a=qu(a),a=Td(a,e),a=Cd(a,e),o=Rd(o),a=Rd(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+_+o,E=p+g+a,y=Ed(s,s.VERTEX_SHADER,v),b=Ed(s,s.FRAGMENT_SHADER,E);s.attachShader(m,y),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(w){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(b)||"",T=D.trim(),P=L.trim(),R=I.trim(),N=!0,U=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,b);else{let O=Ad(s,y,"vertex"),Y=Ad(s,b,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+T+`
`+O+`
`+Y)}else T!==""?qt("WebGLProgram: Program Info Log:",T):(P===""||R==="")&&(U=!1);U&&(w.diagnostics={runnable:N,programLog:T,vertexShader:{log:P,prefix:_},fragmentShader:{log:R,prefix:g}})}s.deleteShader(y),s.deleteShader(b),x=new Vr(s,m),M=Hv(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,Pv)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}var Qv=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zu(t),e.set(t,n)),n}},Zu=class{constructor(t){this.id=Qv++,this.code=t,this.usedTimes=0}};function ty(i){return i===Ms||i===sa||i===ra}function ey(i,t,e,n,s,r){let o=new Rr,a=new Yu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,A,w,D,L){let I=w.fog,T=D.geometry,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||P,R),U=f[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&qt("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let Y=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Z=Y!==void 0?Y.length:0,V=0;T.morphAttributes.position!==void 0&&(V=1),T.morphAttributes.normal!==void 0&&(V=2),T.morphAttributes.color!==void 0&&(V=3);let W,k,J,et;if(U){let Pt=Bi[U];W=Pt.vertexShader,k=Pt.fragmentShader}else{W=x.vertexShader,k=x.fragmentShader;let Pt=a.getVertexShaderStage(x),fe=a.getFragmentShaderStage(x);a.update(x,Pt,fe),J=Pt.id,et=fe.id}let at=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),pt=D.isInstancedMesh===!0,Dt=D.isBatchedMesh===!0,_t=!!x.map,vt=!!x.matcap,Yt=!!N,it=Yt&&N.isPMREMTexture===!0,dt=!!x.aoMap,mt=!!x.lightMap,Ut=!!x.bumpMap&&x.wireframe===!1,Tt=!!x.normalMap,ae=!!x.displacementMap,Xt=!!x.emissiveMap,pe=!!x.metalnessMap,ve=!!x.roughnessMap,Ae=x.anisotropy>0,q=x.clearcoat>0,nn=x.diffuseRoughness>0,me=x.dispersion>0,Ue=x.retroreflectivity>0,yt=x.iridescence>0,Je=x.sheen>0,Jt=x.transmission>0,ne=Ae&&!!x.anisotropyMap,B=q&&!!x.clearcoatMap,C=q&&!!x.clearcoatNormalMap,K=q&&!!x.clearcoatRoughnessMap,ht=nn&&!!x.diffuseRoughnessMap,lt=yt&&!!x.iridescenceMap,Mt=yt&&!!x.iridescenceThicknessMap,St=Je&&!!x.sheenColorMap,rt=Je&&!!x.sheenRoughnessMap,ot=!!x.specularMap,bt=!!x.specularColorMap,Bt=!!x.specularIntensityMap,G=Jt&&!!x.transmissionMap,st=Jt&&!!x.thicknessMap,ut=!!x.gradientMap,gt=!!x.alphaMap,Ct=x.alphaTest>0,Ft=!!x.alphaHash,jt=!!x.extensions,ft=Li;x.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ft=i.toneMapping);let he=it?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Vt={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:W,fragmentShader:k,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Dt,batchingColor:Dt&&D._colorsTexture!==null,instancing:pt,instancingColor:pt&&D.instanceColor!==null,instancingMorph:pt&&D.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_t,matcap:vt,envMap:Yt,envMapMode:Yt&&N.mapping,envMapPMREM:it,envMapMaxLod:it?he.length-1:null,envMapSize:it?he[0].width:null,aoMap:dt,lightMap:mt,bumpMap:Ut,normalMap:Tt,displacementMap:ae,emissiveMap:Xt,normalMapObjectSpace:Tt&&x.normalMapType===qf,normalMapTangentSpace:Tt&&x.normalMapType===oa,packedNormalMap:Tt&&x.normalMapType===oa&&ty(x.normalMap.format),metalnessMap:pe,roughnessMap:ve,anisotropy:Ae,anisotropyMap:ne,clearcoat:q,clearcoatMap:B,clearcoatNormalMap:C,clearcoatRoughnessMap:K,diffuseRoughness:nn,diffuseRoughnessMap:ht,dispersion:me,retroreflection:Ue,iridescence:yt,iridescenceMap:lt,iridescenceThicknessMap:Mt,sheen:Je,sheenColorMap:St,sheenRoughnessMap:rt,specularMap:ot,specularColorMap:bt,specularIntensityMap:Bt,transmission:Jt,transmissionMap:G,thicknessMap:st,gradientMap:ut,opaque:x.transparent===!1&&x.blending===vs&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:Ct,alphaHash:Ft,combine:x.combine,mapUv:_t&&d(x.map.channel),aoMapUv:dt&&d(x.aoMap.channel),lightMapUv:mt&&d(x.lightMap.channel),bumpMapUv:Ut&&d(x.bumpMap.channel),normalMapUv:Tt&&d(x.normalMap.channel),displacementMapUv:ae&&d(x.displacementMap.channel),emissiveMapUv:Xt&&d(x.emissiveMap.channel),metalnessMapUv:pe&&d(x.metalnessMap.channel),roughnessMapUv:ve&&d(x.roughnessMap.channel),anisotropyMapUv:ne&&d(x.anisotropyMap.channel),clearcoatMapUv:B&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:rt&&d(x.sheenRoughnessMap.channel),specularMapUv:ot&&d(x.specularMap.channel),specularColorMapUv:bt&&d(x.specularColorMap.channel),specularIntensityMapUv:Bt&&d(x.specularIntensityMap.channel),transmissionMapUv:G&&d(x.transmissionMap.channel),thicknessMapUv:st&&d(x.thicknessMap.channel),alphaMapUv:gt&&d(x.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Tt||Ae),vertexNormals:!!T.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!T.attributes.uv&&(_t||gt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||T.attributes.normal===void 0&&Tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:V,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:_t&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Pe,decodeVideoTextureEmissive:Xt&&x.emissiveMap.isVideoTexture===!0&&Me.getTransfer(x.emissiveMap.colorSpace)===Pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===tn,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&x.extensions.multiDraw===!0||Dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)M.push(A),M.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(M,x),p(M,x)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=f[x.type],A;if(M){let w=Bi[M];A=ud.clone(w.uniforms)}else A=x.uniforms;return A}function E(x,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new jv(i,M,x,s),l.push(A),h.set(M,A)),A}function y(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:b,programs:l,dispose:S}}function ny(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,_,g,p){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:p},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=g,v.group=p),t++,v}function c(f,d,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);let E=a(f,d,m,_,g,p);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):e.push(E)}function l(f,d,m,_,g,p){let v=a(f,d,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||iy),n.length>1&&n.sort(d||Pd),s.length>1&&s.sort(d||Pd)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function sy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Id,i.set(n,[o])):s>=r.length?(o=new Id,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ry(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Rt};break;case"SpotLight":e={position:new z,direction:new z,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function oy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ay=0;function ly(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cy(i){let t=new ry,e=oy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new ie,o=new ie;function a(l){let h=0,u=0,f=0,d=0,m=0,_=0,g=0,p=0,v=0,E=0,y=0,b=0,S=0,x=0,M=0,A=0;l.sort(ly);for(let D=0,L=l.length;D<L;D++){let I=l[D],T=I.color,P=I.intensity,R=I.distance,N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ms?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=T.r*P,u+=T.g*P,f+=T.b*P;else if(I.isSunLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,Y=e.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=N;let Z=O.getViewportCount();for(let V=0;V<Z;V++)n.sunShadowMatrix[_+V]=O.getMatrix(V),n.sunShadowCascade[_+V]=O._cascadeData[V];_+=Z,m++}n.sun[d]=U,d++}else if(I.isDirectionalLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,Y=e.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=N,n.directionalShadowMatrix[g]=I.shadow.matrix,b++}n.directional[g]=U,g++}else if(I.isSpotLight){let U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(T).multiplyScalar(P),U.distance=R,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[v]=U;let O=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,O.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=O.matrix,I.castShadow){let Y=e.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=N,x++}v++}else if(I.isRectAreaLight){let U=t.get(I);U.color.copy(T).multiplyScalar(P),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=U,E++}else if(I.isPointLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let O=I.shadow,Y=e.get(I);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=I.shadow.matrix,S++}n.point[p]=U,p++}else if(I.isHemisphereLight){let U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(P),U.groundColor.copy(I.groundColor).multiplyScalar(P),n.hemi[y]=U,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==p||w.spotLength!==v||w.rectAreaLength!==E||w.hemiLength!==y||w.numSunShadows!==m||w.numDirectionalShadows!==b||w.numPointShadows!==S||w.numSpotShadows!==x||w.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=E,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,w.sunLength=d,w.directionalLength=g,w.pointLength=p,w.spotLength=v,w.rectAreaLength=E,w.hemiLength=y,w.numSunShadows=m,w.numDirectionalShadows=b,w.numPointShadows=S,w.numSpotShadows=x,w.numSpotMaps=M,n.version=ay++)}function c(l,h){let u=0,f=0,d=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let v=0,E=l.length;v<E;v++){let y=l[v];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(y.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function Dd(i){let t=new cy(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function hy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dd(i),t.set(s,[a])):r>=o.length?(a=new Dd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dy=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],py=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Ld=new ie,la=new z,Hu=new z;function my(i,t,e){let n=new us,s=new ct,r=new ct,o=new xe,a=new Rl,c=new Fl,l={},h=e.maxTextureSize,u={[_s]:un,[un]:_s,[tn]:tn},f=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:uy,fragmentShader:fy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Re;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new zt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let p=this.type;this.render=function(S,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Ef&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending($s),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=p!==this.type;I&&x.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(P=>P.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,P=S.length;T<P;T++){let R=S[T],N=R.shadow;if(N===void 0){qt("WebGLShadowMap:",R,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let U=N.getFrameExtents();s.multiply(U),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,N.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=O,N.map===null||I===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Hr){if(R.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new jn(s.x,s.y,{format:Ms,type:Si,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),N.map.texture.name=R.name+".shadowMap",N.map.depthTexture=new $i(s.x,s.y,Un),N.map.depthTexture.name=R.name+".shadowMapDepth",N.map.depthTexture.format=Ii,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=$e,N.map.depthTexture.magFilter=$e}else R.isPointLight?(N.map=new ha(s.x),N.map.depthTexture=new Ro(s.x,bi)):(N.map=new jn(s.x,s.y),N.map.depthTexture=new $i(s.x,s.y,bi)),N.map.depthTexture.name=R.name+".shadowMap",N.map.depthTexture.format=Ii,this.type===Zs?(N.map.depthTexture.compareFunction=O?Eu:Su,N.map.depthTexture.minFilter=Mn,N.map.depthTexture.magFilter=Mn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=$e,N.map.depthTexture.magFilter=$e);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Y=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();R.isPointLight!==!0&&N.updateMatrices(R,M);let Z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:M.layers;for(let V=0;V<Y;V++){let W=N.getCamera(V);if(R.isPointLight){let k=N.camera,J=N.matrix,et=R.distance||k.far;et!==k.far&&(k.far=et,k.updateProjectionMatrix()),la.setFromMatrixPosition(R.matrixWorld),k.position.copy(la),Hu.copy(k.position),Hu.add(dy[V]),k.up.copy(py[V]),k.lookAt(Hu),k.updateMatrixWorld(),J.makeTranslation(-la.x,-la.y,-la.z),Ld.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Ld,k.coordinateSystem,k.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,V),i.clear();else{V===0&&(i.setRenderTarget(N.map),i.clear());let k=N.getViewport(V);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),L.viewport(o)}n=N.getFrustum(V),y(x,M,W,R,Z,this.type)}N.isPointLightShadow!==!0&&this.type===Hr&&v(N,M),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(A,w,D)};function v(S,x){let M=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new jn(s.x,s.y,{format:Ms,type:Si}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,d,_,null)}function E(S,x,M,A){let w=null,D=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)w=D;else if(w=M.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=w.uuid,I=x.uuid,T=l[L];T===void 0&&(T={},l[L]=T);let P=T[I];P===void 0&&(P=w.clone(),T[I]=P,x.addEventListener("dispose",b)),w=P}if(w.visible=x.visible,w.wireframe=x.wireframe,A===Hr?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:u[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=M}return w}function y(S,x,M,A,w,D){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Hr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let T=t.update(S),P=S.material;if(Array.isArray(P)){let R=T.groups;for(let N=0,U=R.length;N<U;N++){let O=R[N],Y=P[O.materialIndex];if(Y&&Y.visible){let Z=E(S,Y,A,D);S.onBeforeShadow(i,S,x,M,T,Z,O),i.renderBufferDirect(M,null,T,Z,S,O),S.onAfterShadow(i,S,x,M,T,Z,O)}}}else if(P.visible){let R=E(S,P,A,D);S.onBeforeShadow(i,S,x,M,T,R,null),i.renderBufferDirect(M,null,T,R,S,null),S.onAfterShadow(i,S,x,M,T,R,null)}}let I=S.children;for(let T=0,P=I.length;T<P;T++)y(I[T],x,M,A,w,D)}function b(S){S.target.removeEventListener("dispose",b);for(let M in l){let A=l[M],w=S.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function gy(i,t){function e(){let G=!1,st=new xe,ut=null,gt=new xe(0,0,0,0);return{setMask:function(Ct){ut!==Ct&&!G&&(i.colorMask(Ct,Ct,Ct,Ct),ut=Ct)},setLocked:function(Ct){G=Ct},setClear:function(Ct,Ft,jt,ft,he){he===!0&&(Ct*=ft,Ft*=ft,jt*=ft),st.set(Ct,Ft,jt,ft),gt.equals(st)===!1&&(i.clearColor(Ct,Ft,jt,ft),gt.copy(st))},reset:function(){G=!1,ut=null,gt.set(-1,0,0,0)}}}function n(){let G=!1,st=!1,ut=null,gt=null,Ct=null;return{setReversed:function(Ft){if(st!==Ft){let jt=t.get("EXT_clip_control");Ft?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),st=Ft;let ft=Ct;Ct=null,this.setClear(ft)}},getReversed:function(){return st},setTest:function(Ft){Ft?$(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(Ft){ut!==Ft&&!G&&(i.depthMask(Ft),ut=Ft)},setFunc:function(Ft){if(st&&(Ft=id[Ft]),gt!==Ft){switch(Ft){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Ft}},setLocked:function(Ft){G=Ft},setClear:function(Ft){Ct!==Ft&&(Ct=Ft,st&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){G=!1,ut=null,gt=null,Ct=null,st=!1}}}function s(){let G=!1,st=null,ut=null,gt=null,Ct=null,Ft=null,jt=null,ft=null,he=null;return{setTest:function(Vt){G||(Vt?$(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Vt){st!==Vt&&!G&&(i.stencilMask(Vt),st=Vt)},setFunc:function(Vt,Pt,fe){(ut!==Vt||gt!==Pt||Ct!==fe)&&(i.stencilFunc(Vt,Pt,fe),ut=Vt,gt=Pt,Ct=fe)},setOp:function(Vt,Pt,fe){(Ft!==Vt||jt!==Pt||ft!==fe)&&(i.stencilOp(Vt,Pt,fe),Ft=Vt,jt=Pt,ft=fe)},setLocked:function(Vt){G=Vt},setClear:function(Vt){he!==Vt&&(i.clearStencil(Vt),he=Vt)},reset:function(){G=!1,st=null,ut=null,gt=null,Ct=null,Ft=null,jt=null,ft=null,he=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],_=null,g=!1,p=null,v=null,E=null,y=null,b=null,S=null,x=null,M=new Rt(0,0,0),A=0,w=!1,D=null,L=null,I=null,T=null,P=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,U=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=U>=1):O.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=U>=2);let Y=null,Z={},V=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),k=new xe().fromArray(V),J=new xe().fromArray(W);function et(G,st,ut,gt){let Ct=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(G,Ft),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<ut;jt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(st+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Ft}let at={};at[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Sr),Tt(!1),ae(ru),$(i.CULL_FACE),mt($s);function $(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function pt(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Dt(G,st){return G===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===st&&f[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),f[i.DRAW_FRAMEBUFFER]=st,f[i.READ_FRAMEBUFFER]=st,!0):f[G]===st?!1:(i.bindFramebuffer(G,st),f[G]=st,!0)}function _t(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),f[G]||null}function vt(G,st){let ut=m,gt=!1;if(G){ut=d.get(st),ut===void 0&&(ut=[],d.set(st,ut));let Ct=G.textures;if(ut.length!==Ct.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,jt=Ct.length;Ft<jt;Ft++)ut[Ft]=i.COLOR_ATTACHMENT0+Ft;ut.length=Ct.length,gt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ut)}function Yt(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let it={[Ks]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Af]:i.FUNC_REVERSE_SUBTRACT};it[Tf]=i.MIN,it[Cf]=i.MAX;let dt={[Rf]:i.ZERO,[Wl]:i.ONE,[Ff]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[If]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Jo]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(G,st,ut,gt,Ct,Ft,jt,ft,he,Vt){if(G===$s){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&($(i.BLEND),g=!0),G!==Vl){if(G!==p||Vt!==w){if((v!==Ks||b!==Ks)&&(i.blendEquation(i.FUNC_ADD),v=Ks,b=Ks),Vt)switch(G){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",G);break}else switch(G){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",G);break}E=null,y=null,S=null,x=null,M.set(0,0,0),A=0,p=G,w=Vt}return}Ct=Ct||st,Ft=Ft||ut,jt=jt||gt,(st!==v||Ct!==b)&&(i.blendEquationSeparate(it[st],it[Ct]),v=st,b=Ct),(ut!==E||gt!==y||Ft!==S||jt!==x)&&(i.blendFuncSeparate(dt[ut],dt[gt],dt[Ft],dt[jt]),E=ut,y=gt,S=Ft,x=jt),(ft.equals(M)===!1||he!==A)&&(i.blendColor(ft.r,ft.g,ft.b,he),M.copy(ft),A=he),p=G,w=!1}function Ut(G,st){G.side===tn?pt(i.CULL_FACE):$(i.CULL_FACE);let ut=G.side===un;st&&(ut=!ut),Tt(ut),G.blending===vs&&G.transparent===!1?mt($s):mt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let gt=G.stencilWrite;a.setTest(gt),gt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),pe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(G){D!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),D=G)}function ae(G){G!==bf?($(i.CULL_FACE),G!==L&&(G===ru?i.cullFace(i.BACK):G===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),L=G}function Xt(G){G!==I&&(N&&i.lineWidth(G),I=G)}function pe(G,st,ut){G?($(i.POLYGON_OFFSET_FILL),(T!==st||P!==ut)&&(T=st,P=ut,o.getReversed()&&(st=-st,ut=-ut),i.polygonOffset(st,ut))):pt(i.POLYGON_OFFSET_FILL)}function ve(G){G?$(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function Ae(G){G===void 0&&(G=i.TEXTURE0+R-1),Y!==G&&(i.activeTexture(G),Y=G)}function q(G,st,ut){ut===void 0&&(Y===null?ut=i.TEXTURE0+R-1:ut=Y);let gt=Z[ut];gt===void 0&&(gt={type:void 0,texture:void 0},Z[ut]=gt),(gt.type!==G||gt.texture!==st)&&(Y!==ut&&(i.activeTexture(ut),Y=ut),i.bindTexture(G,st||at[G]),gt.type=G,gt.texture=st)}function nn(){let G=Z[Y];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function yt(){try{i.texSubImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Je(){try{i.texSubImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function B(){try{i.texStorage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function C(){try{i.texStorage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function K(){try{i.texImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function ht(){try{i.texImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function lt(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function Mt(G,st){u[G]!==st&&(i.pixelStorei(G,st),u[G]=st)}function St(G){k.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),k.copy(G))}function rt(G){J.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function ot(G,st){let ut=l.get(st);ut===void 0&&(ut=new WeakMap,l.set(st,ut));let gt=ut.get(G);gt===void 0&&(gt=i.getUniformBlockIndex(st,G.name),i.uniformBlockBinding(st,gt,gt),ut.set(G,gt))}function bt(G,st,ut){let Ct=l.get(st).get(G);c[Ct]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,ut),c[Ct]=ut)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Z={},f={},c={},d=new WeakMap,m=[],_=null,g=!1,p=null,v=null,E=null,y=null,b=null,S=null,x=null,M=new Rt(0,0,0),A=0,w=!1,D=null,L=null,I=null,T=null,P=null,k.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:pt,bindFramebuffer:Dt,getBoundFramebuffer:_t,drawBuffers:vt,useProgram:Yt,setBlending:mt,setMaterial:Ut,setFlipSided:Tt,setCullFace:ae,setLineWidth:Xt,setPolygonOffset:pe,setScissorTest:ve,activeTexture:Ae,bindTexture:q,unbindTexture:nn,compressedTexImage2D:me,compressedTexImage3D:Ue,texImage2D:K,texImage3D:ht,pixelStorei:Mt,getParameter:lt,updateUBOMapping:ot,uniformBlockBinding:bt,texStorage2D:B,texStorage3D:C,texSubImage2D:yt,texSubImage3D:Je,compressedTexSubImage2D:Jt,compressedTexSubImage3D:ne,scissor:St,viewport:rt,reset:Bt}}function xy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,_=new FinalizationRegistry(B=>m.delete(B)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(B,C){return g?new OffscreenCanvas(B,C):Mo("canvas")}function v(B,C,K){let ht=1,lt=ne(B);if((lt.width>K||lt.height>K)&&(ht=K/Math.max(lt.width,lt.height)),ht<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Mt=Math.floor(ht*lt.width),St=Math.floor(ht*lt.height);f===void 0&&(f=p(Mt,St));let rt=C?p(Mt,St):f;return rt.width=Mt,rt.height=St,rt.getContext("2d").drawImage(B,0,0,Mt,St),qt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Mt+"x"+St+")."),rt}else return"data"in B&&qt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),B;return B}function E(B){return B.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function y(B){i.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(B,C,K,ht,lt,Mt=!1){if(B!==null){if(i[B]!==void 0)return i[B];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let St;ht&&(St=t.get("EXT_texture_norm16"),St||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=C;if(C===i.RED&&(K===i.FLOAT&&(rt=i.R32F),K===i.HALF_FLOAT&&(rt=i.R16F),K===i.UNSIGNED_BYTE&&(rt=i.R8),K===i.UNSIGNED_SHORT&&St&&(rt=St.R16_EXT),K===i.SHORT&&St&&(rt=St.R16_SNORM_EXT)),C===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.R8UI),K===i.UNSIGNED_SHORT&&(rt=i.R16UI),K===i.UNSIGNED_INT&&(rt=i.R32UI),K===i.BYTE&&(rt=i.R8I),K===i.SHORT&&(rt=i.R16I),K===i.INT&&(rt=i.R32I)),C===i.RG&&(K===i.FLOAT&&(rt=i.RG32F),K===i.HALF_FLOAT&&(rt=i.RG16F),K===i.UNSIGNED_BYTE&&(rt=i.RG8),K===i.UNSIGNED_SHORT&&St&&(rt=St.RG16_EXT),K===i.SHORT&&St&&(rt=St.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RG8UI),K===i.UNSIGNED_SHORT&&(rt=i.RG16UI),K===i.UNSIGNED_INT&&(rt=i.RG32UI),K===i.BYTE&&(rt=i.RG8I),K===i.SHORT&&(rt=i.RG16I),K===i.INT&&(rt=i.RG32I)),C===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),K===i.UNSIGNED_INT&&(rt=i.RGB32UI),K===i.BYTE&&(rt=i.RGB8I),K===i.SHORT&&(rt=i.RGB16I),K===i.INT&&(rt=i.RGB32I)),C===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),K===i.UNSIGNED_INT&&(rt=i.RGBA32UI),K===i.BYTE&&(rt=i.RGBA8I),K===i.SHORT&&(rt=i.RGBA16I),K===i.INT&&(rt=i.RGBA32I)),C===i.RGB&&(K===i.UNSIGNED_SHORT&&St&&(rt=St.RGB16_EXT),K===i.SHORT&&St&&(rt=St.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),C===i.RGBA){let ot=Mt?yo:Me.getTransfer(lt);K===i.FLOAT&&(rt=i.RGBA32F),K===i.HALF_FLOAT&&(rt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(rt=ot===Pe?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&St&&(rt=St.RGBA16_EXT),K===i.SHORT&&St&&(rt=St.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function x(B,C){let K;return B?C===null||C===bi||C===Qs?K=i.DEPTH24_STENCIL8:C===Un?K=i.DEPTH32F_STENCIL8:C===Gr&&(K=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===bi||C===Qs?K=i.DEPTH_COMPONENT24:C===Un?K=i.DEPTH_COMPONENT32F:C===Gr&&(K=i.DEPTH_COMPONENT16),K}function M(B,C){return E(B)===!0||B.isFramebufferTexture&&B.minFilter!==$e&&B.minFilter!==Mn?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function A(B){let C=new WeakRef(B);n.get(B).__ref=C,m.add(C),_.register(B,C,C)}function w(B){let C=n.get(B).__ref;C!==void 0&&(m.delete(C),_.unregister(C))}function D(B){I(B.target)}function L(B){T(B.target)}function I(B){B.removeEventListener("dispose",D),w(B),R(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&u.delete(B)}function T(B){B.removeEventListener("dispose",L),w(B),U(B)}function P(){for(let B of m){let C=B.deref();C!==void 0&&(C.isRenderTarget===!0?T(C):I(C))}m.clear(),u.clear()}function R(B){let C=n.get(B);if(C.__webglInit===void 0)return;let K=B.source,ht=d.get(K);if(ht){let lt=ht[C.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&N(B),Object.keys(ht).length===0&&d.delete(K)}n.remove(B)}function N(B){let C=n.get(B);i.deleteTexture(C.__webglTexture);let K=B.source,ht=d.get(K);delete ht[C.__cacheKey],o.memory.textures--}function U(B){let C=n.get(B);C.__depthDisposeCallback&&C.__depthDisposeCallback();let K=B.depthTexture;if(K&&K.renderTarget===B&&I(K),B.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(C.__webglFramebuffer[lt]))for(let Mt=0;Mt<C.__webglFramebuffer[lt].length;Mt++)i.deleteFramebuffer(C.__webglFramebuffer[lt][Mt]);else i.deleteFramebuffer(C.__webglFramebuffer[lt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[lt])}else{if(Array.isArray(C.__webglFramebuffer))for(let lt=0;lt<C.__webglFramebuffer.length;lt++)i.deleteFramebuffer(C.__webglFramebuffer[lt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let lt=0;lt<C.__webglColorRenderbuffer.length;lt++)C.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[lt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ht=B.textures;for(let lt=0,Mt=ht.length;lt<Mt;lt++){let St=n.get(ht[lt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ht[lt])}n.remove(B)}let O=0;function Y(){O=0}function Z(){return O}function V(B){O=B}function W(){let B=O;return B>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,B}function k(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.mipmapsAutoUpdate),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function J(B,C){let K=n.get(B);if(B.isVideoTexture&&Je(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&K.__version!==B.version){let ht=B.image;if(ht===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(K,B,C);return}}else B.isExternalTexture&&(K.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+C)}function et(B,C){let K=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){mt(K,B,C);return}else B.isExternalTexture&&(K.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+C)}function at(B,C){let K=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){mt(K,B,C);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+C)}function $(B,C){let K=n.get(B);if(B.version>0&&K.__version!==B.version){Ut(K,B,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+C)}let pt={[Er]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[ul]:i.MIRRORED_REPEAT},Dt={[$e]:i.NEAREST,[ql]:i.NEAREST_MIPMAP_NEAREST,[gu]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Wf]:i.LINEAR_MIPMAP_NEAREST,[js]:i.LINEAR_MIPMAP_LINEAR},_t={[Zf]:i.NEVER,[wu]:i.ALWAYS,[$f]:i.LESS,[Su]:i.LEQUAL,[Jf]:i.EQUAL,[Eu]:i.GEQUAL,[Kf]:i.GREATER,[jf]:i.NOTEQUAL};function vt(B,C){let K=C.magFilter,ht=C.minFilter;if(C.type===Un&&C.format!==Ii&&C.format!==Ni&&t.has("OES_texture_float_linear")===!1&&((K!==$e||ht!==$e&&ht!==ql)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=$e,ht=ht!==$e&&ht!==Mn&&C.mipmaps.length>0?ql:$e),i.texParameteri(B,i.TEXTURE_WRAP_S,pt[C.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,pt[C.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,pt[C.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Dt[K]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Dt[ht]),C.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,_t[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===$e||C.minFilter!==gu&&C.minFilter!==js||C.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Yt(B,C){let K=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",D),A(C));let ht=C.source,lt=d.get(ht);lt===void 0&&(lt={},d.set(ht,lt));let Mt=k(C);if(Mt!==B.__cacheKey){lt[Mt]===void 0&&(lt[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),lt[Mt].usedTimes++;let St=lt[B.__cacheKey];St!==void 0&&(lt[B.__cacheKey].usedTimes--,St.usedTimes===0&&N(C)),B.__cacheKey=Mt,B.__webglTexture=lt[Mt].texture}return K}function it(B,C,K){return Math.floor(Math.floor(B/K)/C)}function dt(B,C,K,ht){let Mt=B.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,K,ht,C.data);else{Mt.sort((Bt,G)=>Bt.start-G.start);let St=0;for(let Bt=1;Bt<Mt.length;Bt++){let G=Mt[St],st=Mt[Bt],ut=G.start+G.count,gt=it(st.start,C.width,4),Ct=it(G.start,C.width,4);st.start<=ut+1&&gt===Ct&&it(st.start+st.count-1,C.width,4)===gt?G.count=Math.max(G.count,st.start+st.count-G.start):(++St,Mt[St]=st)}Mt.length=St+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Bt=0,G=Mt.length;Bt<G;Bt++){let st=Mt[Bt],ut=Math.floor(st.start/4),gt=Math.ceil(st.count/4),Ct=ut%C.width,Ft=Math.floor(ut/C.width),jt=gt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Ft,jt,ft,K,ht,C.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function mt(B,C,K){let ht=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ht=i.TEXTURE_3D);let lt=Yt(B,C),Mt=C.source;e.bindTexture(ht,B.__webglTexture,i.TEXTURE0+K);let St=n.get(Mt);if(Mt.version!==St.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ft=Me.getPrimaries(Me.workingColorSpace),he=C.colorSpace===Ki?null:Me.getPrimaries(C.colorSpace),Vt=C.colorSpace===Ki||ft===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let ot=v(C.image,!1,s.maxTextureSize);ot=Jt(C,ot);let bt=r.convert(C.format,C.colorSpace),Bt=r.convert(C.type),G=S(C.internalFormat,bt,Bt,C.normalized,C.colorSpace,C.isVideoTexture);vt(ht,C);let st,ut=C.mipmaps,gt=C.isVideoTexture!==!0,Ct=St.__version===void 0||lt===!0,Ft=Mt.dataReady,jt=M(C,ot);if(C.isDepthTexture)G=x(C.format===Ni,C.type),Ct&&(gt?e.texStorage2D(i.TEXTURE_2D,1,G,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,G,ot.width,ot.height,0,bt,Bt,null));else if(C.isDataTexture)if(ut.length>0){gt&&Ct&&e.texStorage2D(i.TEXTURE_2D,jt,G,ut[0].width,ut[0].height);for(let ft=0,he=ut.length;ft<he;ft++)st=ut[ft],gt?Ft&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,st.width,st.height,bt,Bt,st.data):e.texImage2D(i.TEXTURE_2D,ft,G,st.width,st.height,0,bt,Bt,st.data);C.generateMipmaps=!1}else gt?(Ct&&e.texStorage2D(i.TEXTURE_2D,jt,G,ot.width,ot.height),Ft&&dt(C,ot,bt,Bt)):e.texImage2D(i.TEXTURE_2D,0,G,ot.width,ot.height,0,bt,Bt,ot.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){gt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,G,ut[0].width,ut[0].height,ot.depth);for(let ft=0,he=ut.length;ft<he;ft++)if(st=ut[ft],C.format!==li)if(bt!==null)if(gt){if(Ft)if(C.layerUpdates.size>0){let Vt=Lu(st.width,st.height,C.format,C.type);for(let Pt of C.layerUpdates){let fe=st.data.subarray(Pt*Vt/st.data.BYTES_PER_ELEMENT,(Pt+1)*Vt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Pt,st.width,st.height,1,bt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,st.width,st.height,ot.depth,bt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,G,st.width,st.height,ot.depth,0,st.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,st.width,st.height,ot.depth,bt,Bt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,G,st.width,st.height,ot.depth,0,bt,Bt,st.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{gt&&Ct&&e.texStorage2D(i.TEXTURE_2D,jt,G,ut[0].width,ut[0].height);for(let ft=0,he=ut.length;ft<he;ft++)st=ut[ft],C.format!==li?bt!==null?gt?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,st.width,st.height,bt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,G,st.width,st.height,0,st.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Ft&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,st.width,st.height,bt,Bt,st.data):e.texImage2D(i.TEXTURE_2D,ft,G,st.width,st.height,0,bt,Bt,st.data)}else if(C.isDataArrayTexture)if(gt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,G,ot.width,ot.height,ot.depth),Ft)if(C.layerUpdates.size>0){let ft=Lu(ot.width,ot.height,C.format,C.type);for(let he of C.layerUpdates){let Vt=ot.data.subarray(he*ft/ot.data.BYTES_PER_ELEMENT,(he+1)*ft/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ot.width,ot.height,1,bt,Bt,Vt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,bt,Bt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,ot.width,ot.height,ot.depth,0,bt,Bt,ot.data);else if(C.isData3DTexture)gt?(Ct&&e.texStorage3D(i.TEXTURE_3D,jt,G,ot.width,ot.height,ot.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,bt,Bt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,G,ot.width,ot.height,ot.depth,0,bt,Bt,ot.data);else if(C.isFramebufferTexture){if(Ct)if(gt)e.texStorage2D(i.TEXTURE_2D,jt,G,ot.width,ot.height);else{let ft=ot.width,he=ot.height;for(let Vt=0;Vt<jt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,G,ft,he,0,bt,Bt,null),ft>>=1,he>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==ft){ft.appendChild(ot),u.add(C),ft.onpaint=fe=>{let sn=fe.changedElements;for(let di of u)sn.includes(di.image)&&(di.needsUpdate=!0)},ft.requestPaint();return}let he;try{he=ft.getElementImageDefaultSize(ot)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;ft.requestPaint();return}let Vt=Math.ceil(he.width),Pt=Math.ceil(he.height);if(Vt===0||Pt===0)return;(Ct||B.__width!==Vt||B.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),B.__width=Vt,B.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:Vt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(gt&&Ct){let ft=ne(ut[0]);e.texStorage2D(i.TEXTURE_2D,jt,G,ft.width,ft.height)}for(let ft=0,he=ut.length;ft<he;ft++)st=ut[ft],gt?Ft&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt,Bt,st):e.texImage2D(i.TEXTURE_2D,ft,G,bt,Bt,st);C.generateMipmaps=!1}else if(gt){if(Ct){let ft=ne(ot);e.texStorage2D(i.TEXTURE_2D,jt,G,ft.width,ft.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Bt,ot)}else e.texImage2D(i.TEXTURE_2D,0,G,bt,Bt,ot);E(C)&&C.mipmapsAutoUpdate===!0&&y(ht),St.__version=Mt.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Ut(B,C,K){if(C.image.length!==6)return;let ht=Yt(B,C),lt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+K);let Mt=n.get(lt);if(lt.version!==Mt.__version||ht===!0){e.activeTexture(i.TEXTURE0+K);let St=Me.getPrimaries(Me.workingColorSpace),rt=C.colorSpace===Ki?null:Me.getPrimaries(C.colorSpace),ot=C.colorSpace===Ki||St===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let bt=C.isCompressedTexture||C.image[0].isCompressedTexture,Bt=C.image[0]&&C.image[0].isDataTexture,G=[];for(let Pt=0;Pt<6;Pt++)!bt&&!Bt?G[Pt]=v(C.image[Pt],!0,s.maxCubemapSize):G[Pt]=Bt?C.image[Pt].image:C.image[Pt],G[Pt]=Jt(C,G[Pt]);let st=G[0],ut=r.convert(C.format,C.colorSpace),gt=r.convert(C.type),Ct=S(C.internalFormat,ut,gt,C.normalized,C.colorSpace),Ft=C.isVideoTexture!==!0,jt=Mt.__version===void 0||ht===!0,ft=lt.dataReady,he=M(C,st);vt(i.TEXTURE_CUBE_MAP,C);let Vt;if(C.isDepthTexture){if(Ct=x(C.format===Ni,C.type),jt)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,st.width,st.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,st.width,st.height,0,ut,gt,null)}else if(bt){Ft&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ct,st.width,st.height);for(let Pt=0;Pt<6;Pt++){Vt=G[Pt].mipmaps;for(let fe=0;fe<Vt.length;fe++){let sn=Vt[fe];C.format!==li?ut!==null?Ft?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,0,0,sn.width,sn.height,ut,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,Ct,sn.width,sn.height,0,sn.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,0,0,sn.width,sn.height,ut,gt,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,Ct,sn.width,sn.height,0,ut,gt,sn.data)}}}else{if(Vt=C.mipmaps,Ft&&jt){Vt.length>0&&he++;let Pt=ne(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ct,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Bt){Ft?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,G[Pt].width,G[Pt].height,ut,gt,G[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,G[Pt].width,G[Pt].height,0,ut,gt,G[Pt].data);for(let fe=0;fe<Vt.length;fe++){let di=Vt[fe].image[Pt].image;Ft?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,0,0,di.width,di.height,ut,gt,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,Ct,di.width,di.height,0,ut,gt,di.data)}}else{Ft?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ut,gt,G[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,ut,gt,G[Pt]);for(let fe=0;fe<Vt.length;fe++){let sn=Vt[fe];Ft?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,0,0,ut,gt,sn.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,Ct,ut,gt,sn.image[Pt])}}}E(C)&&C.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Mt.__version=lt.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Tt(B,C,K,ht,lt,Mt){let St=r.convert(K.format,K.colorSpace),rt=r.convert(K.type),ot=S(K.internalFormat,St,rt,K.normalized,K.colorSpace),bt=n.get(C),Bt=n.get(K);if(Bt.__renderTarget=C,!bt.__hasExternalTextures){let G=Math.max(1,C.width>>Mt),st=Math.max(1,C.height>>Mt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Mt,ot,G,st,C.depth,0,St,rt,null):e.texImage2D(lt,Mt,ot,G,st,0,St,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),yt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,lt,Bt.__webglTexture,0,Ue(C)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,lt,Bt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(B,C,K){if(i.bindRenderbuffer(i.RENDERBUFFER,B),C.depthBuffer){let ht=C.depthTexture,lt=ht&&ht.isDepthTexture?ht.type:null,Mt=x(C.stencilBuffer,lt),St=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(C),Mt,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(C),Mt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,B)}else{let ht=C.textures;for(let lt=0;lt<ht.length;lt++){let Mt=ht[lt],St=r.convert(Mt.format,Mt.colorSpace),rt=r.convert(Mt.type),ot=S(Mt.internalFormat,St,rt,Mt.normalized,Mt.colorSpace);yt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(C),ot,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(C),ot,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ot,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xt(B,C,K){let ht=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(C.depthTexture);lt.__renderTarget=C;let Mt=ht?C.depthTexture.image[0]:C.depthTexture.image;(!lt.__webglTexture||Mt.width!==C.width||Mt.height!==C.height)&&(Mt.width=C.width,Mt.height=C.height,C.depthTexture.needsUpdate=!0),ht?$(C.depthTexture,0):J(C.depthTexture,0);let St=lt.__webglTexture,rt=Ue(C),ot=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,bt=C.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ii)yt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,ot,St,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,ot,St,0);else if(C.depthTexture.format===Ni)yt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,ot,St,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,ot,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(B){let C=n.get(B),K=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let ht=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ht){let lt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ht.removeEventListener("dispose",lt)};ht.addEventListener("dispose",lt),C.__depthDisposeCallback=lt}C.__boundDepthTexture=ht}if(B.depthTexture&&!C.__autoAllocateDepthBuffer)if(K)for(let ht=0;ht<6;ht++)Xt(C.__webglFramebuffer[ht],B,ht);else B.texture.mipmaps.length>0?Xt(C.__webglFramebuffer[0],B,0):Xt(C.__webglFramebuffer,B,0);else if(K){C.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ht]),C.__webglDepthbuffer[ht]===void 0)C.__webglDepthbuffer[ht]=i.createRenderbuffer(),ae(C.__webglDepthbuffer[ht],B,!1);else{let lt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=C.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Mt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ae(C.__webglDepthbuffer,B,!1);else{let lt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(B,C,K){let ht=n.get(B);C!==void 0&&Tt(ht.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&pe(B)}function Ae(B){let C=B.texture,K=n.get(B),ht=n.get(C);B.addEventListener("dispose",L),A(B);let lt=B.textures,Mt=B.isWebGLCubeRenderTarget===!0,St=lt.length>1;if(St||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=C.version,o.memory.textures++),Mt){K.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(C.mipmaps.length>0){K.__webglFramebuffer[rt]=[];for(let ot=0;ot<C.mipmaps.length;ot++)K.__webglFramebuffer[rt][ot]=i.createFramebuffer()}else K.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(C.mipmaps.length>0){K.__webglFramebuffer=[];for(let rt=0;rt<C.mipmaps.length;rt++)K.__webglFramebuffer[rt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(St)for(let rt=0,ot=lt.length;rt<ot;rt++){let bt=n.get(lt[rt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&yt(B)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let rt=0;rt<lt.length;rt++){let ot=lt[rt];K.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[rt]);let bt=r.convert(ot.format,ot.colorSpace),Bt=r.convert(ot.type),G=S(ot.internalFormat,bt,Bt,ot.normalized,ot.colorSpace,B.isXRRenderTarget===!0),st=Ue(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,G,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,K.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(K.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),vt(i.TEXTURE_CUBE_MAP,C);for(let rt=0;rt<6;rt++)if(C.mipmaps.length>0)for(let ot=0;ot<C.mipmaps.length;ot++)Tt(K.__webglFramebuffer[rt][ot],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ot);else Tt(K.__webglFramebuffer[rt],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);E(C)?y(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(St){for(let rt=0,ot=lt.length;rt<ot;rt++){let bt=lt[rt],Bt=n.get(bt),G=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(G=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Bt.__webglTexture),vt(G,bt),Tt(K.__webglFramebuffer,B,bt,i.COLOR_ATTACHMENT0+rt,G,0),E(bt)&&y(G)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(rt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,ht.__webglTexture),vt(rt,C),C.mipmaps.length>0)for(let ot=0;ot<C.mipmaps.length;ot++)Tt(K.__webglFramebuffer[ot],B,C,i.COLOR_ATTACHMENT0,rt,ot);else Tt(K.__webglFramebuffer,B,C,i.COLOR_ATTACHMENT0,rt,0);E(C)?y(rt):C.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&pe(B)}function q(B){let C=B.textures;for(let K=0,ht=C.length;K<ht;K++){let lt=C[K];if(E(lt)&&lt.mipmapsAutoUpdate===!0){let Mt=b(B),St=n.get(lt).__webglTexture;e.bindTexture(Mt,St),y(Mt),e.unbindTexture()}}}let nn=[];function me(B){if(B.samples>0){if(yt(B)===!1){let C=B.textures,K=B.width,ht=B.height,lt=i.COLOR_BUFFER_BIT,Mt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(B),rt=C.length>1;if(rt)for(let bt=0;bt<C.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let bt=0;bt<C.length;bt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let Bt=n.get(C[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,K,ht,0,0,K,ht,lt,i.NEAREST),c===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+bt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&nn.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let bt=0;bt<C.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let Bt=n.get(C[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&c){let C=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ue(B){return Math.min(s.maxSamples,B.samples)}function yt(B){let C=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Je(B){let C=o.render.frame;h.get(B)!==C&&(h.set(B,C),B.update())}function Jt(B,C){let K=B.colorSpace,ht=B.format,lt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||K!==vo&&K!==Ki&&(Me.getTransfer(K)===Pe?(ht!==li||lt!==kn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",K)),C}function ne(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=Y,this.getTextureUnits=Z,this.setTextureUnits=V,this.setTexture2D=J,this.setTexture2DArray=et,this.setTexture3D=at,this.setTextureCube=$,this.rebindTextures=ve,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=yt,this.dispose=P}function _y(i,t){function e(n,s=Ki){let r,o=Me.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===_u)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===bu)return i.RGB;if(n===li)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===Ql)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===oc||n===ac||n===lc||n===sa||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sa)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===wc||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Cc||n===ra||n===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _e({vertexShader:vy,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",g=new $u,p={},v=e.getContextAttributes(),E=null,y=null,b=[],S=[],x=new ct,M=null,A=null,w=new vn;w.viewport=new xe;let D=new vn;D.viewport=new xe;let L=[w,D],I=new Hl,T=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=b[k];return J===void 0&&(J=new Fr,b[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=b[k];return J===void 0&&(J=new Fr,b[k]=J),J.getGripSpace()},this.getHand=function(k){let J=b[k];return J===void 0&&(J=new Fr,b[k]=J),J.getHandSpace()};function R(k){let J=S.indexOf(k.inputSource);if(J===-1)return;let et=b[J];et!==void 0&&(et.update(k.inputSource,k.frame,l||o),et.dispatchEvent({type:k.type,data:k.inputSource}))}function N(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",U);for(let k=0;k<b.length;k++){let J=S[k];J!==null&&(S[k]=null,b[k].disconnect(J))}T=null,P=null,g.reset();for(let k in p)delete p[k];if(t.setRenderTarget(E),d=null,f=null,u=null,s=null,y=null,W.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),A!==null){let k=A.camera;k.fov=A.fov,k.zoom=A.zoom,k.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",N),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,at=null,$=null;v.depth&&($=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=v.stencil?Ni:Ii,at=v.stencil?Qs:bi);let pt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new jn(f.textureWidth,f.textureHeight,{format:li,type:kn,depthTexture:new $i(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new jn(d.framebufferWidth,d.framebufferHeight,{format:li,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(k){for(let J=0;J<k.removed.length;J++){let et=k.removed[J],at=S.indexOf(et);at>=0&&(S[at]=null,b[at].disconnect(et))}for(let J=0;J<k.added.length;J++){let et=k.added[J],at=S.indexOf(et);if(at===-1){for(let pt=0;pt<b.length;pt++)if(pt>=S.length){S.push(et),at=pt;break}else if(S[pt]===null){S[pt]=et,at=pt;break}if(at===-1)break}let $=b[at];$&&$.connect(et)}}function O(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let J=k.near,et=k.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(et=g.depthFar)),I.near=D.near=w.near=J,I.far=D.far=w.far=et,(T!==I.near||P!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),T=I.near,P=I.far),I.layers.mask=k.layers.mask|6,w.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let at=k.parent,$=I.cameras;O(I,at);for(let pt=0;pt<$.length;pt++)O($[pt],at);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&k.isPerspectiveCamera&&(A={camera:k,fov:k.fov,zoom:k.zoom}),Y(k,I,at)};function Y(k,J,et){et===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(et.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Tr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(k){return p[k]};let Z=null;function V(k,J){if(h=J.getViewerPose(l||o),m=J,h!==null){let et=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let at=!1;et.length!==I.cameras.length&&(I.cameras.length=0,at=!0);for(let _t=0;_t<et.length;_t++){let vt=et[_t],Yt=null;if(d!==null)Yt=d.getViewport(vt);else{let dt=u.getViewSubImage(f,vt);Yt=dt.viewport,_t===0&&(t.setRenderTargetTextures(y,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(y))}let it=L[_t];it===void 0&&(it=new vn,it.layers.enable(_t),it.viewport=new xe,L[_t]=it),it.matrix.fromArray(vt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(vt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),_t===0&&(I.matrix.copy(it.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),at===!0&&I.cameras.push(it)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let _t=u.getDepthInformation(et[0]);_t&&_t.isValid&&_t.texture&&g.init(_t,s.renderState)}if($&&$.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let _t=0;_t<et.length;_t++){let vt=et[_t].camera;if(vt){let Yt=p[vt];Yt||(Yt=new Fo,p[vt]=Yt);let it=u.getCameraImage(vt);Yt.sourceTexture=it}}}}for(let et=0;et<b.length;et++){let at=S[et],$=b[et];at!==null&&$!==void 0&&$.update(at,J,l||o)}Z&&Z(k,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let W=new Nd;W.setAnimationLoop(V),this.setAnimationLoop=function(k){Z=k},this.dispose=function(){}}},My=new ie,Xd=new ee;Xd.set(-1,0,0,0,1,0,0,0,1);function by(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Pu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,E,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,v,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),E=v.envMap,y=v.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sy(i,t,e,n){let s={},r={};function o(v,E){let y=E.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,E){let y=s[v.id];y===void 0&&(m(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",g));let b=E.program;n.updateUBOMapping(v,b);let S=t.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function c(v){let E=i.createBuffer(),y=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(v){let E=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,x=y.length;S<x;S++){let M=y[S];if(Array.isArray(M))for(let A=0,w=M.length;A<w;A++)h(M[A],S,A,b);else h(M,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,y,b){if(f(v,E,y,b)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let A=0;A<x.length;A++){let w=x[A],D=_(w,!0);u(w,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,E,y){typeof v=="number"||typeof v=="boolean"?E[y]=v:v.isMatrix3?(E[y]=v.elements[0],E[y+1]=v.elements[1],E[y+2]=v.elements[2],E[y+3]=0,E[y+4]=v.elements[3],E[y+5]=v.elements[4],E[y+6]=v.elements[5],E[y+7]=0,E[y+8]=v.elements[6],E[y+9]=v.elements[7],E[y+10]=v.elements[8],E[y+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-y),y):v.toArray(E,y)}function f(v,E,y,b){let S=v.value,x=E+"_"+y;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let M=b[x],A=!1;for(let w=0;w<S.length;w++)d(S[w],M,w)===!0&&(A=!0);return A}return d(S,b,x)}function d(v,E,y){if(E[y]===void 0)return typeof v=="number"||typeof v=="boolean"?E[y]=v:ArrayBuffer.isView(v)?E[y]=v.slice():E[y]=v.clone(),!0;{let b=E[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return E[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function m(v){let E=v.uniforms,y=0,b=16;for(let x=0,M=E.length;x<M;x++){let A=Array.isArray(E[x])?E[x]:[E[x]];for(let w=0,D=A.length;w<D;w++){let L=A[w],I=Array.isArray(L.value)?L.value:[L.value],T=Array.isArray(E[x])||Array.isArray(L.value),P=y;for(let N=0,U=I.length;N<U;N++){let O=I[N],Y=_(O,T),Z=y%b,V=Z%Y.boundary,W=Z+V;y+=V,W!==0&&b-W<Y.storage&&(y+=b-W),N===0&&(P=y),y+=Y.storage}let R=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new R((y-P)/Float32Array.BYTES_PER_ELEMENT),L.__offset=P}}let S=y%b;return S>0&&(y+=b-S),v.__size=y,v.__cache={},this}function _(v,E){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let E=v.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var Ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function wy(){return Ui===null&&(Ui=new Ir(Ey,16,16,Ms,Si),Ui.name="DFG_LUT",Ui.minFilter=Mn,Ui.magFilter=Mn,Ui.wrapS=Fi,Ui.wrapT=Fi,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Nc=class{constructor(t={}){let{canvas:e=td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=kn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=d,g=new Set([Ql,jl,Kl]),p=new Set([kn,bi,Gr,Qs,Zl,$l]),v=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,x=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,L=null,I=null,T=null,P=null;this._outputColorSpace=Dn;let R=0,N=0,U=null,O=-1,Y=null,Z=new xe,V=new xe,W=null,k=new Rt(0),J=0,et=e.width,at=e.height,$=1,pt=null,Dt=null,_t=new xe(0,0,et,at),vt=new xe(0,0,et,at),Yt=!1,it=new us,dt=new gl,mt=!1,Ut=!1,Tt=new ie,ae=new z,Xt=new xe,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Ae(){return U===null?$:1}let q=n;function nn(F,X){return e.getContext(F,X)}let me,Ue,yt,Je,Jt,ne,B,C,K,ht,lt,Mt,St,rt,ot,bt,Bt,G,st,ut,gt,Ct,Ft;try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),q===null){let X="webgl2";if(q=nn(X,F),q===null)throw nn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(F){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Kt("WebGLRenderer: "+F.message),F}function jt(){me=new U_(q),me.init(),gt=new _y(q,me),Ue=new w_(q,me,t,gt),yt=new gy(q,me),Ue.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),I=q.createFramebuffer(),T=q.createFramebuffer(),P=q.createFramebuffer(),Je=new k_(q),Jt=new ny,ne=new xy(q,me,yt,Jt,Ue,gt,Je),B=new N_(w),C=new Og(q),Ct=new S_(q,C),K=new B_(q,C,Je,Ct),ht=new H_(q,K,C,Ct,Je),G=new z_(q,Ue,ne),ot=new A_(Jt),lt=new ey(w,B,me,Ue,Ct,ot),Mt=new by(w,Jt),St=new sy,rt=new hy(me),Bt=new b_(w,B,yt,ht,m,c),bt=new my(w,ht,Ue),Ft=new Sy(q,Je,Ue,yt),st=new E_(q,me,Je),ut=new O_(q,me,Je),Je.programs=lt.programs,w.capabilities=Ue,w.extensions=me,w.properties=Jt,w.renderLists=St,w.shadowMap=bt,w.state=yt,w.info=Je}_!==kn&&(A=new V_(_,e.width,e.height,a,s,r));let ft=new Ju(w,q);this.xr=ft,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let F=me.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=me.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(F){F===void 0||F===$||($=F,this.setSize(et,at,!1))},this.getSize=function(F){return F.set(et,at)},this.setSize=function(F,X,tt=!0){if(ft.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}et=F,at=X,e.width=Math.floor(F*$),e.height=Math.floor(X*$),tt===!0&&(e.style.width=F+"px",e.style.height=X+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,F,X)},this.getDrawingBufferSize=function(F){return F.set(et*$,at*$).floor()},this.setDrawingBufferSize=function(F,X,tt){et=F,at=X,$=tt,e.width=Math.floor(F*tt),e.height=Math.floor(X*tt),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,F,X)},this.setEffects=function(F){if(_===kn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let X=0;X<F.length;X++)if(F[X].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(Z)},this.getViewport=function(F){return F.copy(_t)},this.setViewport=function(F,X,tt,j){F.isVector4?_t.set(F.x,F.y,F.z,F.w):_t.set(F,X,tt,j),yt.viewport(Z.copy(_t).multiplyScalar(Ae()).round())},this.getScissor=function(F){return F.copy(vt)},this.setScissor=function(F,X,tt,j){F.isVector4?vt.set(F.x,F.y,F.z,F.w):vt.set(F,X,tt,j),yt.scissor(V.copy(vt).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(F){yt.setScissorTest(Yt=F)},this.setOpaqueSort=function(F){pt=F},this.setTransparentSort=function(F){Dt=F},this.getClearColor=function(F){return F.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(F=!0,X=!0,tt=!0){let j=0;if(F){let Q=!1;if(U!==null){let Et=U.texture.format;Q=g.has(Et)}if(Q){let Et=U.texture.type,Ot=p.has(Et),wt=Bt.getClearColor(),Lt=Bt.getClearAlpha(),Zt=wt.r,te=wt.g,ye=wt.b;Ot?(v[0]=Zt,v[1]=te,v[2]=ye,v[3]=Lt,q.clearBufferuiv(q.COLOR,0,v)):(E[0]=Zt,E[1]=te,E[2]=ye,E[3]=Lt,q.clearBufferiv(q.COLOR,0,E))}else j|=q.COLOR_BUFFER_BIT}X&&(j|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),L=F},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),A!==null&&A.dispose(),Bt.dispose(),St.dispose(),rt.dispose(),ne.dispose(),Jt.dispose(),B.dispose(),ht.dispose(),K.dispose(),Ct.dispose(),Ft.dispose(),lt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",x0),ft.removeEventListener("sessionend",_0),Ps.stop()};function he(F){F.preventDefault(),Tu("WebGLRenderer: Context Lost."),D=!0}function Vt(){Tu("WebGLRenderer: Context Restored."),D=!1;let F=Je.autoReset,X=bt.enabled,tt=bt.autoUpdate,j=bt.needsUpdate,Q=bt.type;jt(),Je.autoReset=F,bt.enabled=X,bt.autoUpdate=tt,bt.needsUpdate=j,bt.type=Q}function Pt(F){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function fe(F){let X=F.target;X.removeEventListener("dispose",fe),sn(X)}function sn(F){di(F),Jt.remove(F)}function di(F){let X=Jt.get(F).programs;X!==void 0&&(X.forEach(function(tt){lt.releaseProgram(tt)}),(F.isShaderMaterial||F.isNodeMaterial)&&lt.releaseShaderCache(F))}this.renderBufferDirect=function(F,X,tt,j,Q,Et){X===null&&(X=pe);let Ot=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,wt=sm(F,X,tt,j,Q);yt.setMaterial(j,Ot);let Lt=tt.index,Zt=1;if(j.wireframe===!0){if(Lt=K.getWireframeAttribute(tt),Lt===void 0)return;Zt=2}let te=tt.drawRange,ye=tt.attributes.position,Gt=te.start*Zt,ge=(te.start+te.count)*Zt;Et!==null&&(Gt=Math.max(Gt,Et.start*Zt),ge=Math.min(ge,(Et.start+Et.count)*Zt)),Lt!==null?(Gt=Math.max(Gt,0),ge=Math.min(ge,Lt.count)):ye!=null&&(Gt=Math.max(Gt,0),ge=Math.min(ge,ye.count));let Ke=ge-Gt;if(Ke<0||Ke===1/0)return;Ct.setup(Q,j,wt,tt,Lt);let ze,Be=st;if(Lt!==null&&(ze=C.get(Lt),Be=ut,Be.setIndex(ze)),Q.isMesh)j.wireframe===!0?(yt.setLineWidth(j.wireframeLinewidth*Ae()),Be.setMode(q.LINES)):Be.setMode(q.TRIANGLES);else if(Q.isLine){let En=j.linewidth;En===void 0&&(En=1),yt.setLineWidth(En*Ae()),Q.isLineSegments?Be.setMode(q.LINES):Q.isLineLoop?Be.setMode(q.LINE_LOOP):Be.setMode(q.LINE_STRIP)}else Q.isPoints?Be.setMode(q.POINTS):Q.isSprite&&Be.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Be.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let En=Q._multiDrawStarts,kt=Q._multiDrawCounts,In=Q._multiDrawCount,Ce=Lt?C.get(Lt).bytesPerElement:1,Is=Jt.get(j).currentProgram.getUniforms();for(let wn=0;wn<In;wn++)Is.setValue(q,"_gl_DrawID",wn),Be.render(En[wn]/Ce,kt[wn])}else if(Q.isInstancedMesh)Be.renderInstances(Gt,Ke,Q.count);else if(tt.isInstancedBufferGeometry){let En=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,kt=Math.min(tt.instanceCount,En);Be.renderInstances(Gt,Ke,kt)}else Be.render(Gt,Ke)};function g0(F,X,tt,j){L!==null&&F.isNodeMaterial&&L.setObject(j,F),mt===!0&&ot.setState(F,tt,!1),F.transparent===!0&&F.side===tn&&F.forceSinglePass===!1?(F.side=un,F.needsUpdate=!0,no(F,X,j),F.side=_s,F.needsUpdate=!0,no(F,X,j),F.side=tn):no(F,X,j)}this.compile=function(F,X,tt=null){tt===null&&(tt=F),L!==null&&L.renderStart(F,X,tt),S=rt.get(tt),S.init(X),M.push(S),tt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),F!==tt&&F.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Ut=this.localClippingEnabled,mt=ot.init(this.clippingPlanes,Ut),mt===!0&&ot.setGlobalState(this.clippingPlanes,X),L!==null&&bt.render(S.state.shadowsArray,tt,X);let j=new Set;return F.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Et=Q.material;if(Et)if(Array.isArray(Et))for(let Ot=0;Ot<Et.length;Ot++){let wt=Et[Ot];g0(wt,tt,X,Q),j.add(wt)}else g0(Et,tt,X,Q),j.add(Et)}),S=M.pop(),L!==null&&L.renderEnd(),j},this.compileAsync=function(F,X,tt=null){let j=this.compile(F,X,tt);return new Promise(Q=>{function Et(){if(j.forEach(function(Ot){let Lt=Jt.get(Ot).currentProgram;(Lt===void 0||Lt.isReady())&&j.delete(Ot)}),j.size===0){Q(F);return}setTimeout(Et,10)}me.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ph=null;function nm(F){ph&&ph(F)}function x0(){Ps.stop()}function _0(){Ps.start()}let Ps=new Nd;Ps.setAnimationLoop(nm),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(F){ph=F,ft.setAnimationLoop(F),F===null?Ps.stop():Ps.start()},ft.addEventListener("sessionstart",x0),ft.addEventListener("sessionend",_0),this.render=function(F,X){if(X!==void 0&&X.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(F,X);let tt=ft.enabled===!0&&ft.isPresenting===!0,j=A!==null&&(U===null||tt)&&A.begin(w,U);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(X),X=ft.getCamera()),F.isScene===!0&&F.onBeforeRender(w,F,X,U),S=rt.get(F,M.length),S.init(X),S.state.textureUnits=ne.getTextureUnits(),M.push(S),Tt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?dt.setFromArrayCamera(X):it.setFromProjectionMatrix(Tt,ri,X.reversedDepth),Ut=this.localClippingEnabled,mt=ot.init(this.clippingPlanes,Ut),b=St.get(F,x.length),b.init(),x.push(b),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ot=w.xr.getDepthSensingMesh();Ot!==null&&mh(Ot,X,-1/0,w.sortObjects)}mh(F,X,0,w.sortObjects),b.finish(),L!==null&&L.updateLights(S.state.lightsArray),w.sortObjects===!0&&b.sort(pt,Dt),ve=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ve&&Bt.addToRenderList(b,F),this.info.autoReset===!0&&this.info.reset(),mt===!0&&ot.beginShadows();let Q=S.state.shadowsArray;if(bt.render(Q,F,X),mt===!0&&ot.endShadows(),(j&&A.hasRenderPass())===!1){let Ot=b.opaque,wt=b.transmissive;if(S.setupLights(),X.isArrayCamera){let Lt=X.cameras;if(wt.length>0)for(let Zt=0,te=Lt.length;Zt<te;Zt++){let ye=Lt[Zt];y0(Ot,wt,F,ye)}ve&&Bt.render(F);for(let Zt=0,te=Lt.length;Zt<te;Zt++){let ye=Lt[Zt];v0(b,F,ye,ye.viewport)}}else wt.length>0&&y0(Ot,wt,F,X),ve&&Bt.render(F),v0(b,F,X)}U!==null&&N===0&&(ne.updateMultisampleRenderTarget(U),ne.updateRenderTargetMipmap(U)),j&&A.end(w),F.isScene===!0&&F.onAfterRender(w,F,X),Ct.resetDefaultState(),O=-1,Y=null,M.pop(),M.length>0?(S=M[M.length-1],ne.setTextureUnits(S.state.textureUnits),mt===!0&&ot.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,L!==null&&L.renderEnd()};function mh(F,X,tt,j){if(F.visible===!1)return;if(F.layers.test(X.layers)){if(F.isGroup)tt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(X);else if(F.isLight)S.pushLight(F),F.castShadow&&S.pushShadow(F);else if(F.isSprite){let Ot=X.isArrayCamera?dt:it;if(!F.frustumCulled||F.intersectsFrustum(Ot)){j&&Xt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Tt);let wt=ht.update(F),Lt=F.material;Lt.visible&&b.push(F,wt,Lt,tt,Xt.z,null,X)}}else if(F.isMesh||F.isLine||F.isPoints){let Ot=X.isArrayCamera?dt:it;if(!F.frustumCulled||F.intersectsFrustum(Ot)){let wt=ht.update(F),Lt=F.material;if(j&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Xt.copy(F.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Xt.copy(wt.boundingSphere.center)),Xt.applyMatrix4(F.matrixWorld).applyMatrix4(Tt)),Array.isArray(Lt)){let Zt=wt.groups;for(let te=0,ye=Zt.length;te<ye;te++){let Gt=Zt[te],ge=Lt[Gt.materialIndex];ge&&ge.visible&&b.push(F,wt,ge,tt,Xt.z,Gt,X)}}else Lt.visible&&b.push(F,wt,Lt,tt,Xt.z,null,X)}}}let Et=F.children;for(let Ot=0,wt=Et.length;Ot<wt;Ot++)mh(Et[Ot],X,tt,j)}function v0(F,X,tt,j){let{opaque:Q,transmissive:Et,transparent:Ot}=F;S.setupLightsView(tt),mt===!0&&ot.setGlobalState(w.clippingPlanes,tt),j&&yt.viewport(Z.copy(j)),Q.length>0&&Ma(Q,X,tt),Et.length>0&&Ma(Et,X,tt),Ot.length>0&&Ma(Ot,X,tt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function y0(F,X,tt,j){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let Gt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new jn(1,1,{generateMipmaps:!0,type:Gt?Si:kn,minFilter:js,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Et=S.state.transmissionRenderTarget[j.id],Ot=j.viewport||Z;Et.setSize(Ot.z*w.transmissionResolutionScale,Ot.w*w.transmissionResolutionScale);let wt=w.getRenderTarget(),Lt=w.getActiveCubeFace(),Zt=w.getActiveMipmapLevel();w.setRenderTarget(Et),w.getClearColor(k),J=w.getClearAlpha(),J<1&&w.setClearColor(16777215,.5),w.clear(),ve&&Bt.render(tt);let te=w.toneMapping;w.toneMapping=Li;let ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),mt===!0&&ot.setGlobalState(w.clippingPlanes,j),Ma(F,tt,j),ne.updateMultisampleRenderTarget(Et),ne.updateRenderTargetMipmap(Et),me.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ge=0,Ke=X.length;ge<Ke;ge++){let ze=X[ge],{object:Be,geometry:En,material:kt,group:In}=ze;if(kt.side===tn&&Be.layers.test(j.layers)){let Ce=kt.side;kt.side=un,kt.needsUpdate=!0,M0(Be,tt,j,En,kt,In),kt.side=Ce,kt.needsUpdate=!0,Gt=!0}}Gt===!0&&(ne.updateMultisampleRenderTarget(Et),ne.updateRenderTargetMipmap(Et))}w.setRenderTarget(wt,Lt,Zt),w.setClearColor(k,J),ye!==void 0&&(j.viewport=ye),w.toneMapping=te}function Ma(F,X,tt){let j=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,Et=F.length;Q<Et;Q++){let Ot=F[Q],{object:wt,geometry:Lt,group:Zt}=Ot,te=Ot.material;te.allowOverride===!0&&j!==null&&(te=j),wt.layers.test(tt.layers)&&M0(wt,X,tt,Lt,te,Zt)}}function M0(F,X,tt,j,Q,Et){L!==null&&Q.isNodeMaterial&&L.setObject(F,Q),F.onBeforeRender(w,X,tt,j,Q,Et),F.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Q.onBeforeRender(w,X,tt,j,F,Et),Q.transparent===!0&&Q.side===tn&&Q.forceSinglePass===!1?(Q.side=un,Q.needsUpdate=!0,w.renderBufferDirect(tt,X,j,Q,F,Et),Q.side=_s,Q.needsUpdate=!0,w.renderBufferDirect(tt,X,j,Q,F,Et),Q.side=tn):w.renderBufferDirect(tt,X,j,Q,F,Et),F.onAfterRender(w,X,tt,j,Q,Et)}function b0(F){let X=0;for(let tt of F)tt.texture!==null&&X++;return X}function no(F,X,tt){X.isScene!==!0&&(X=pe);let j=Jt.get(F),Q=S.state.lights,Et=S.state.shadowsArray,Ot=Q.state.version,wt=lt.getParameters(F,Q.state,Et,X,tt,S.state.lightProbeGridArray),Lt=lt.getProgramCacheKey(wt),Zt=j.programs;j.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let te=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;j.envMap=B.get(F.envMap||j.environment,te),j.envMapRotation=j.environment!==null&&F.envMap===null?X.environmentRotation:F.envMapRotation,Zt===void 0&&(F.addEventListener("dispose",fe),Zt=new Map,j.programs=Zt,j.programVariants=new Map);let ye=Zt.get(Lt);if(ye!==void 0){if(j.currentProgram===ye&&j.lightsStateVersion===Ot)return E0(F,wt),ye}else wt.uniforms=lt.getUniforms(F),L!==null&&F.isNodeMaterial&&L.build(F,tt,wt),F.onBeforeCompile(wt,w),ye=lt.acquireProgram(wt,Lt),Zt.set(Lt,ye),j.uniforms=wt.uniforms;let Gt=j.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Gt.clippingPlanes=ot.uniform),E0(F,wt),j.needsLights=om(F),j.lightsStateVersion=Ot,j.needsLights&&(Gt.ambientLightColor.value=Q.state.ambient,Gt.sunLights.value=Q.state.sun,Gt.sunLightShadows.value=Q.state.sunShadow,Gt.directionalLights.value=Q.state.directional,Gt.directionalLightShadows.value=Q.state.directionalShadow,Gt.spotLights.value=Q.state.spot,Gt.spotLightShadows.value=Q.state.spotShadow,Gt.rectAreaLights.value=Q.state.rectArea,Gt.ltc_1.value=Q.state.rectAreaLTC1,Gt.ltc_2.value=Q.state.rectAreaLTC2,Gt.pointLights.value=Q.state.point,Gt.pointLightShadows.value=Q.state.pointShadow,Gt.hemisphereLights.value=Q.state.hemi,Gt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Gt.sunShadowCascade.value=Q.state.sunShadowCascade,Gt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Gt.spotLightMatrix.value=Q.state.spotLightMatrix,Gt.spotLightMap.value=Q.state.spotLightMap,Gt.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=b0(S.state.lightProbeGridArray),j.currentProgram=ye,j.uniformsList=null,ye}function im(F,X,tt,j,Q){let Et=Jt.get(F),Ot=Et.currentProgram.id+","+j+","+Q,wt=Et.programVariants.get(Ot);return wt===void 0?(wt=no(F,X,tt),Et.programVariants.set(Ot,wt)):(Et.currentProgram=wt,Et.uniformsList=null,Et.outputColorSpace=j,Et.toneMapping=Q),wt}function S0(F){if(F.uniformsList===null){let X=F.currentProgram.getUniforms();F.uniformsList=Vr.seqWithValue(X.seq,F.uniforms)}return F.uniformsList}function E0(F,X){let tt=Jt.get(F);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.batchingColor=X.batchingColor,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.instancingMorph=X.instancingMorph,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function sm(F,X,tt,j,Q){X.isScene!==!0&&(X=pe),ne.resetTextureUnits();let Et=X.fog,Ot=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,wt=U===null?w.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Me.workingColorSpace,Lt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Zt=B.get(j.envMap||Ot,Lt),te=j.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ye=!!tt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Gt=!!tt.morphAttributes.position,ge=!!tt.morphAttributes.normal,Ke=!!tt.morphAttributes.color,ze=Li;j.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ze=w.toneMapping);let Be=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,En=Be!==void 0?Be.length:0,kt=Jt.get(j),In=S.state.lights;if(mt===!0&&(Ut===!0||F!==Y)){let Ge=F===Y&&j.id===O;ot.setState(j,F,Ge)}let Ce=!1,Is=!1;j.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==In.state.version||Q.isBatchedMesh&&kt.batching===!1||!Q.isBatchedMesh&&kt.batching===!0||Q.isBatchedMesh&&kt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&kt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&kt.instancing===!1||!Q.isInstancedMesh&&kt.instancing===!0||Q.isSkinnedMesh&&kt.skinning===!1||!Q.isSkinnedMesh&&kt.skinning===!0||Q.isInstancedMesh&&kt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&kt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&kt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&kt.instancingMorph===!1&&Q.morphTexture!==null||kt.envMap!==Zt||j.fog===!0&&kt.fog!==Et||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ot.numPlanes||kt.numIntersection!==ot.numIntersection)||kt.vertexAlphas!==te||kt.vertexTangents!==ye||kt.morphTargets!==Gt||kt.morphNormals!==ge||kt.morphColors!==Ke||kt.morphTargetsCount!==En||kt.numLightProbeGrids!==b0(S.state.lightProbeGridArray)?Ce=!0:(kt.outputColorSpace!==wt||kt.toneMapping!==ze)&&(Is=!0):(Ce=!0,kt.__version=j.version);let wn=kt.currentProgram;(Ce===!0||Is===!0)&&(wn=Is===!0?im(j,X,Q,wt,ze):no(j,X,Q),L&&j.isNodeMaterial&&L.onUpdateProgram(j,wn,kt));let ba=!1,os=!1,Ds=!1,Se=wn.getUniforms(),_n=kt.uniforms;if(yt.useProgram(wn.program)&&(ba=!0,os=!0,Ds=!0),j.id!==O&&(O=j.id,os=!0),ba||Y!==F){yt.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Se.setValue(q,"projectionMatrix",F.projectionMatrix),Se.setValue(q,"viewMatrix",F.matrixWorldInverse);let hn=Se.map.cameraPosition;hn!==void 0&&hn.setValue(q,ae.setFromMatrixPosition(F.matrixWorld)),Ue.logarithmicDepthBuffer&&Se.setValue(q,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Se.setValue(q,"isOrthographic",F.isOrthographicCamera===!0),Y!==F&&(Y=F,os=!0,Ds=!0)}if(kt.needsLights&&(In.state.sunShadowMap.length>0&&Se.setValue(q,"sunShadowMap",In.state.sunShadowMap,ne),In.state.directionalShadowMap.length>0&&Se.setValue(q,"directionalShadowMap",In.state.directionalShadowMap,ne),In.state.spotShadowMap.length>0&&Se.setValue(q,"spotShadowMap",In.state.spotShadowMap,ne),In.state.pointShadowMap.length>0&&Se.setValue(q,"pointShadowMap",In.state.pointShadowMap,ne)),Q.isSkinnedMesh){Se.setOptional(q,Q,"bindMatrix"),Se.setOptional(q,Q,"bindMatrixInverse");let Ge=Q.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Se.setValue(q,"boneTexture",Ge.boneTexture,ne))}Q.isBatchedMesh&&(Se.setOptional(q,Q,"batchingTexture"),Se.setValue(q,"batchingTexture",Q._matricesTexture,ne),Se.setOptional(q,Q,"batchingIdTexture"),Se.setValue(q,"batchingIdTexture",Q._indirectTexture,ne),Se.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Se.setValue(q,"batchingColorTexture",Q._colorsTexture,ne));let pi=tt.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&G.update(Q,tt,wn),(os||kt.receiveShadow!==Q.receiveShadow)&&(kt.receiveShadow=Q.receiveShadow,Se.setValue(q,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(_n.envMapIntensity.value=X.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=wy()),os){if(Se.setValue(q,"toneMappingExposure",w.toneMappingExposure),kt.needsLights&&rm(_n,Ds),Et&&j.fog===!0&&Mt.refreshFogUniforms(_n,Et),Mt.refreshMaterialUniforms(_n,j,$,at,S.state.transmissionRenderTarget[F.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Ge=y,hn=0;for(let Ti of S.state.lightProbeGridArray)Ti.texture!==null&&(Ge.textures[hn]=Ti.texture,Ge.min[hn]=Ti.boundingBox.min,Ge.max[hn]=Ti.boundingBox.max,Ge.resolution[hn]=Ti.resolution,Ge.intensity[hn]=Ti.intensity,hn++);for(let Ti in Ge)Ge[Ti].length=hn;_n.probesSH.value=Ge.textures,_n.probesMin.value=Ge.min,_n.probesMax.value=Ge.max,_n.probesResolution.value=Ge.resolution,_n.probesIntensity.value=Ge.intensity}Vr.upload(q,S0(kt),_n,ne)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Vr.upload(q,S0(kt),_n,ne),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Se.setValue(q,"center",Q.center),Se.setValue(q,"modelViewMatrix",Q.modelViewMatrix),Se.setValue(q,"normalMatrix",Q.normalMatrix),Se.setValue(q,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let Ge=j.uniformsGroups;for(let hn=0,Ti=Ge.length;hn<Ti;hn++){let A0=Ge[hn];Ft.update(A0,wn),Ft.bind(A0,wn)}}return wn}function rm(F,X){F.ambientLightColor.needsUpdate=X,F.sunLights.needsUpdate=X,F.sunLightShadows.needsUpdate=X,F.directionalLights.needsUpdate=X,F.directionalLightShadows.needsUpdate=X,F.pointLights.needsUpdate=X,F.pointLightShadows.needsUpdate=X,F.spotLights.needsUpdate=X,F.spotLightShadows.needsUpdate=X,F.rectAreaLights.needsUpdate=X,F.hemisphereLights.needsUpdate=X}function om(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(F,X,tt){let j=Jt.get(F);j.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Jt.get(F.texture).__webglTexture=X,Jt.get(F.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:tt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,X){let tt=Jt.get(F);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(F,X=0,tt=0){U=F,R=X,N=tt;let j=null,Q=!1,Et=!1;if(F){let wt=Jt.get(F);if(wt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(q.FRAMEBUFFER,wt.__webglFramebuffer),Z.copy(F.viewport),V.copy(F.scissor),W=F.scissorTest,yt.viewport(Z),yt.scissor(V),yt.setScissorTest(W),O=-1;return}else if(wt.__webglFramebuffer===void 0)ne.setupRenderTarget(F);else if(wt.__hasExternalTextures)ne.rebindTextures(F,Jt.get(F.texture).__webglTexture,Jt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let te=F.depthTexture;if(wt.__boundDepthTexture!==te){if(te!==null&&Jt.has(te)&&(F.width!==te.image.width||F.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(F)}}let Lt=F.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Et=!0);let Zt=Jt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Zt[X])?j=Zt[X][tt]:j=Zt[X],Q=!0):F.samples>0&&ne.useMultisampledRTT(F)===!1?j=Jt.get(F).__webglMultisampledFramebuffer:Array.isArray(Zt)?j=Zt[tt]:j=Zt,Z.copy(F.viewport),V.copy(F.scissor),W=F.scissorTest}else Z.copy(_t).multiplyScalar($).round(),V.copy(vt).multiplyScalar($).round(),W=Yt;if(tt!==0&&(j=I),yt.bindFramebuffer(q.FRAMEBUFFER,j)&&yt.drawBuffers(F,j),yt.viewport(Z),yt.scissor(V),yt.setScissorTest(W),Q){let wt=Jt.get(F.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,wt.__webglTexture,tt)}else if(Et){let wt=X;for(let Lt=0;Lt<F.textures.length;Lt++){let Zt=Jt.get(F.textures[Lt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Lt,Zt.__webglTexture,tt,wt)}}else if(F!==null&&tt!==0){let wt=Jt.get(F.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,wt.__webglTexture,tt)}O=-1};function w0(F){let X=Jt.get(F);return(X.__readFormat!==F.format||X.__readType!==F.type)&&(X.__readFormat=F.format,X.__readType=F.type,X.__formatReadable=Ue.textureFormatReadable(F.format),X.__typeReadable=Ue.textureTypeReadable(F.type)),X}this.readRenderTargetPixels=function(F,X,tt,j,Q,Et,Ot,wt=0){if(!(F&&F.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Jt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Zt=yt.getBoundFramebuffer(q.READ_FRAMEBUFFER);yt.bindFramebuffer(q.READ_FRAMEBUFFER,Lt);try{let te=F.textures[wt],ye=te.format,Gt=te.type;F.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+wt);let ge=w0(te);if(ge.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=F.width-j&&tt>=0&&tt<=F.height-Q&&q.readPixels(X,tt,j,Q,gt.convert(ye),gt.convert(Gt),Et)}finally{yt.bindFramebuffer(q.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(F,X,tt,j,Q,Et,Ot,wt=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Jt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(X>=0&&X<=F.width-j&&tt>=0&&tt<=F.height-Q){let Zt=yt.getBoundFramebuffer(q.READ_FRAMEBUFFER);yt.bindFramebuffer(q.READ_FRAMEBUFFER,Lt);let te=F.textures[wt],ye=te.format,Gt=te.type;F.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+wt);let ge=w0(te);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ke),q.bufferData(q.PIXEL_PACK_BUFFER,Et.byteLength,q.STREAM_READ),q.readPixels(X,tt,j,Q,gt.convert(ye),gt.convert(Gt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(q.READ_FRAMEBUFFER,Zt);let ze=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await nd(q,ze,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ke),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Et),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ke),q.deleteSync(ze),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,X=null,tt=0){let j=Math.pow(2,-tt),Q=Math.floor(F.image.width*j),Et=Math.floor(F.image.height*j),Ot=X!==null?X.x:0,wt=X!==null?X.y:0;ne.setTexture2D(F,0),yt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,tt,0,0,Ot,wt,Q,Et),yt.unbindTexture()},this.copyTextureToTexture=function(F,X,tt=null,j=null,Q=0,Et=0){let Ot,wt,Lt,Zt,te,ye,Gt,ge,Ke,ze=F.isCompressedTexture?F.mipmaps[Et]:F.image;if(tt!==null)Ot=tt.max.x-tt.min.x,wt=tt.max.y-tt.min.y,Lt=tt.isBox3?tt.max.z-tt.min.z:1,Zt=tt.min.x,te=tt.min.y,ye=tt.isBox3?tt.min.z:0;else{let Se=Math.pow(2,-Q);Ot=Math.floor(F.width*Se),wt=Math.floor(F.height*Se),F.isDataArrayTexture?Lt=ze.depth:F.isData3DTexture?Lt=Math.floor(ze.depth*Se):Lt=1,Zt=0,te=0,ye=0}j!==null?(Gt=j.x,ge=j.y,Ke=j.z):(Gt=0,ge=0,Ke=0);let Be=gt.convert(X.format),En=gt.convert(X.type),kt;X.isData3DTexture?(ne.setTexture3D(X,0),kt=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ne.setTexture2DArray(X,0),kt=q.TEXTURE_2D_ARRAY):(ne.setTexture2D(X,0),kt=q.TEXTURE_2D),yt.activeTexture(q.TEXTURE0),yt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),yt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),yt.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);let In=yt.getParameter(q.UNPACK_ROW_LENGTH),Ce=yt.getParameter(q.UNPACK_IMAGE_HEIGHT),Is=yt.getParameter(q.UNPACK_SKIP_PIXELS),wn=yt.getParameter(q.UNPACK_SKIP_ROWS),ba=yt.getParameter(q.UNPACK_SKIP_IMAGES);yt.pixelStorei(q.UNPACK_ROW_LENGTH,ze.width),yt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ze.height),yt.pixelStorei(q.UNPACK_SKIP_PIXELS,Zt),yt.pixelStorei(q.UNPACK_SKIP_ROWS,te),yt.pixelStorei(q.UNPACK_SKIP_IMAGES,ye);let os=F.isDataArrayTexture||F.isData3DTexture,Ds=X.isDataArrayTexture||X.isData3DTexture;if(F.isDepthTexture){let Se=Jt.get(F),_n=Jt.get(X),pi=Jt.get(Se.__renderTarget),Ge=Jt.get(_n.__renderTarget);yt.bindFramebuffer(q.READ_FRAMEBUFFER,pi.__webglFramebuffer),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let hn=0;hn<Lt;hn++)os&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Jt.get(F).__webglTexture,Q,ye+hn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Jt.get(X).__webglTexture,Et,Ke+hn)),q.blitFramebuffer(Zt,te,Zt+Ot,te+wt,Gt,ge,Gt+Ot,ge+wt,q.DEPTH_BUFFER_BIT,q.NEAREST);yt.bindFramebuffer(q.READ_FRAMEBUFFER,null),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||F.isRenderTargetTexture||Jt.has(F)){let Se=Jt.get(F),_n=Jt.get(X);yt.bindFramebuffer(q.READ_FRAMEBUFFER,T),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,P);for(let pi=0;pi<Lt;pi++)os?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Se.__webglTexture,Q,ye+pi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Se.__webglTexture,Q),Ds?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,_n.__webglTexture,Et,Ke+pi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,_n.__webglTexture,Et),Q!==0?q.blitFramebuffer(Zt,te,Zt+Ot,te+wt,Gt,ge,Gt+Ot,ge+wt,q.COLOR_BUFFER_BIT,q.NEAREST):Ds?q.copyTexSubImage3D(kt,Et,Gt,ge,Ke+pi,Zt,te,Ot,wt):q.copyTexSubImage2D(kt,Et,Gt,ge,Zt,te,Ot,wt);yt.bindFramebuffer(q.READ_FRAMEBUFFER,null),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ds?F.isDataTexture||F.isData3DTexture?q.texSubImage3D(kt,Et,Gt,ge,Ke,Ot,wt,Lt,Be,En,ze.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(kt,Et,Gt,ge,Ke,ze.width,ze.height,Lt,Be,ze.data):q.texSubImage3D(kt,Et,Gt,ge,Ke,Ot,wt,Lt,Be,En,ze):F.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Et,Gt,ge,Ot,wt,Be,En,ze.data):F.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Et,Gt,ge,ze.width,ze.height,Be,ze.data):q.texSubImage2D(q.TEXTURE_2D,Et,Gt,ge,Ot,wt,Be,En,ze);yt.pixelStorei(q.UNPACK_ROW_LENGTH,In),yt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ce),yt.pixelStorei(q.UNPACK_SKIP_PIXELS,Is),yt.pixelStorei(q.UNPACK_SKIP_ROWS,wn),yt.pixelStorei(q.UNPACK_SKIP_IMAGES,ba),Et===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(kt),yt.unbindTexture()},this.initRenderTarget=function(F){Jt.get(F).__webglFramebuffer===void 0&&ne.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?ne.setTextureCube(F,0):F.isData3DTexture?ne.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?ne.setTexture2DArray(F,0):ne.setTexture2D(F,0),yt.unbindTexture()},this.resetState=function(){R=0,N=0,U=null,yt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Oc=class extends Hs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new je;t.deleteAttribute("uv");let e=new Ie({side:un}),n=new Ie,s=new qo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new zt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new yn(t,n,6),a=new Oe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new zt(t,Yr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new zt(t,Yr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new zt(t,Yr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new zt(t,Yr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new zt(t,Yr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new zt(t,Yr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Yr(i){return new Ho({color:0,emissive:16777215,emissiveIntensity:i})}function Sn(i=1){let t=i>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.int=n=>Math.floor(e()*n),e.pick=n=>n[Math.floor(e()*n.length)],e.chance=n=>e()<n,e}var Rn='"PingFang SC","Microsoft YaHei","HarmonyOS Sans SC","Noto Sans CJK SC","Noto Sans SC","Hiragino Sans GB",sans-serif';function We(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}var Ay={aniso:8};function Ye(i,{repeat:t=!1,srgb:e=!0,aniso:n=8,mip:s=!0}={}){n=Math.min(n,Ay.aniso);let r=new Co(i);return e&&(r.colorSpace=Dn),t&&(r.wrapS=r.wrapT=Er),r.anisotropy=n,s||(r.generateMipmaps=!1,r.minFilter=Mn),r}var qd=i=>{let t=parseInt(i.slice(1),16);return[t>>16,t>>8&255,t&255]},ji=(i,t)=>{let[e,n,s]=qd(i),r=o=>Math.max(0,Math.min(255,Math.round(o*t)));return`rgb(${r(e)},${r(n)},${r(s)})`};function ci(i,t,e,n,s){let r=i.getImageData(0,0,t,e),o=r.data;for(let a=0;a<o.length;a+=4){let c=(s()-.5)*n;o[a]+=c,o[a+1]+=c,o[a+2]+=c}i.putImageData(r,0,0)}var Ty={carpet(i,t,e,n){let r=t/4;for(let o=0;o<4;o++)for(let a=0;a<4;a++){i.fillStyle=ji(e,.975+n()*.05),i.fillRect(o*r,a*r,r,r),i.globalAlpha=.045,i.strokeStyle=(o+a)%2?"#fff":"#000",i.lineWidth=2;for(let c=4;c<r;c+=8)i.beginPath(),(o+a)%2?(i.moveTo(o*r+c,a*r),i.lineTo(o*r+c,a*r+r)):(i.moveTo(o*r,a*r+c),i.lineTo(o*r+r,a*r+c)),i.stroke();i.globalAlpha=1}ci(i,t,t,16,n)},wood(i,t,e,n){let r=t/16;for(let o=0;o<16;o++){let a=-n()*t*.4;for(;a<t;){let c=t*(.28+n()*.3);i.fillStyle=ji(e,.86+n()*.24),i.fillRect(a,o*r,c-1.5,r-1.5),i.globalAlpha=.07,i.strokeStyle="#3A2410";for(let l=0;l<4;l++){let h=o*r+n()*r;i.beginPath(),i.moveTo(a,h),i.bezierCurveTo(a+c*.3,h+n()*5-2,a+c*.6,h-n()*5+2,a+c,h),i.stroke()}i.globalAlpha=1,a+=c}}ci(i,t,t,7,n)},plank(i,t,e,n){let r=t/12;for(let o=0;o<12;o++){let a=-(o*.37%1)*t*.5;for(;a<t;){let c=t*.5;i.fillStyle=ji(e,.93+n()*.12),i.fillRect(a,o*r,c-1,r-1);for(let l=0;l<7;l++){i.globalAlpha=.05+n()*.05,i.strokeStyle=n()>.5?"#7a5230":"#fff3dd",i.lineWidth=1+n();let h=o*r+3+n()*(r-6);i.beginPath(),i.moveTo(a+2,h),i.bezierCurveTo(a+c*.3,h+(n()-.5)*5,a+c*.6,h+(n()-.5)*5,a+c-3,h),i.stroke()}i.globalAlpha=1,i.strokeStyle="rgba(80,50,26,.34)",i.lineWidth=1,i.strokeRect(a,o*r,c,r),a+=c}}ci(i,t,t,5,n)},terrazzo(i,t,e,n){i.fillStyle=e,i.fillRect(0,0,t,t);let s=["#C8A27C","#8D8A86","#B9BDB4","#D9B9A2","#6F7F83","#FFFFFF","#A8643F"];for(let r=0;r<1500;r++){i.fillStyle=s[n()*s.length|0],i.globalAlpha=.5+n()*.4;let o=n()*t,a=n()*t,c=1.5+n()*n()*7;i.beginPath();for(let l=0;l<5;l++){let h=l/5*6.28+n();i.lineTo(o+Math.cos(h)*c*(.6+n()*.6),a+Math.sin(h)*c*(.6+n()*.6))}i.fill()}i.globalAlpha=1,i.strokeStyle="rgba(150,130,105,.55)",i.lineWidth=2,i.strokeRect(0,0,t,t),ci(i,t,t,6,n)},concrete(i,t,e,n){i.fillStyle=e,i.fillRect(0,0,t,t);for(let s=0;s<90;s++){let r=n()*t,o=n()*t,a=30+n()*110;for(let c of[0,t,-t])for(let l of[0,t,-t]){let h=i.createRadialGradient(r+c,o+l,0,r+c,o+l,a),u=n()>.5?"255,255,255":"60,60,60";h.addColorStop(0,`rgba(${u},.045)`),h.addColorStop(1,`rgba(${u},0)`),i.fillStyle=h,i.fillRect(0,0,t,t)}}i.strokeStyle="rgba(60,60,60,.16)",i.lineWidth=2,i.strokeRect(0,0,t,t),ci(i,t,t,8,n)},dark(i,t,e,n){i.fillStyle=e,i.fillRect(0,0,t,t),ci(i,t,t,7,n),i.strokeStyle="rgba(120,200,190,.20)",i.lineWidth=2;for(let s=0;s<=4;s++)i.beginPath(),i.moveTo(s*t/4,0),i.lineTo(s*t/4,t),i.moveTo(0,s*t/4),i.lineTo(t,s*t/4),i.stroke();i.fillStyle="rgba(140,230,215,.45)";for(let s=0;s<4;s++)for(let r=0;r<4;r++)i.beginPath(),i.arc(s*t/4,r*t/4,3,0,7),i.fill()},tech(i,t,e,n){i.fillStyle=e,i.fillRect(0,0,t,t);for(let s=0;s<4;s++)for(let r=0;r<4;r++)i.fillStyle=ji(e,.92+n()*.16),i.fillRect(s*t/4+1,r*t/4+1,t/4-2,t/4-2);ci(i,t,t,5,n),i.strokeStyle="rgba(90,200,255,.30)",i.lineWidth=1.5;for(let s=0;s<2;s++)i.strokeRect(s*t/2,s*t/2,t/2,t/2);i.strokeStyle="rgba(160,190,220,.10)";for(let s=0;s<=4;s++)i.beginPath(),i.moveTo(s*t/4,0),i.lineTo(s*t/4,t),i.moveTo(0,s*t/4),i.lineTo(t,s*t/4),i.stroke()},check(i,t,e,n){let r=t/6;for(let o=0;o<6;o++)for(let a=0;a<6;a++)i.fillStyle=ji((o+a)%2?e:"#D9CDC6",.94+n()*.1),i.fillRect(o*r,a*r,r-1,r-1);ci(i,t,t,7,n)},marble(i,t,e,n){i.fillStyle=e,i.fillRect(0,0,t,t);for(let s=0;s<16;s++){i.strokeStyle=`rgba(150,160,172,${.05+n()*.12})`,i.lineWidth=1+n()*3;let r=n()*t,o=-10;for(i.beginPath(),i.moveTo(r,o);o<t+10;)r+=(n()-.45)*46,o+=14+n()*30,i.lineTo(r,o);i.stroke()}i.strokeStyle="rgba(150,160,172,.35)",i.lineWidth=1.5,i.strokeRect(0,0,t/2,t/2),i.strokeRect(t/2,t/2,t/2,t/2),ci(i,t,t,4,n)},panel(i,t,e,n){let r=t/4;for(let o=0;o<4;o++)for(let a=0;a<4;a++){i.fillStyle=ji(e,.93+n()*.12),i.fillRect(o*r,a*r,r,r),i.strokeStyle="rgba(40,50,62,.42)",i.lineWidth=2,i.strokeRect(o*r+1,a*r+1,r-2,r-2),i.fillStyle="rgba(40,50,62,.35)";for(let c of[9,r-9])for(let l of[9,r-9])i.beginPath(),i.arc(o*r+c,a*r+l,2.4,0,7),i.fill();if(n()<.2){i.fillStyle="rgba(255,176,32,.6)";for(let c=0;c<5;c++)i.fillRect(o*r+22+c*14,a*r+r-18,7,6)}}ci(i,t,t,6,n)},grass(i,t,e,n){i.fillStyle=e,i.fillRect(0,0,t,t);for(let s=0;s<5200;s++)i.fillStyle=ji(e,.82+n()*.42),i.fillRect(n()*t,n()*t,1.5,3+n()*5);ci(i,t,t,12,n)},paving(i,t,e,n){let r=t/8;i.fillStyle=ji(e,.8),i.fillRect(0,0,t,t);for(let o=-1;o<=8;o++)for(let a=0;a<8;a++)i.fillStyle=ji(e,.93+n()*.13),i.fillRect(o*r+a%2*r/2+1,a*r+1,r-2,r-2);ci(i,t,t,9,n)}},Cy={carpetBlue:["carpet","#7C93B2",4],carpetTeal:["carpet","#7FA8A2",4],carpetSand:["carpet","#D2B48F",4],carpetPlum:["carpet","#A396BC",4],oak:["wood","#B98455",4],pine:["wood","#DDB98A",4],terrazzo:["terrazzo","#EEF0EC",3],plank:["plank","#D9B382",4],deck:["wood","#B08A66",4],epoxy:["concrete","#C9CEC6",4],concrete:["concrete","#8E9396",5],dark:["dark","#3B504D",4],corridor:["concrete","#E2DACC",3],grass:["grass","#7E9A58",8],paving:["paving","#D8CCB9",4],asphalt:["concrete","#63666B",8],tech:["tech","#4A5B6E",4],slab:["concrete","#6B7987",5],darkwood:["wood","#6A4436",4],check:["check","#4E3A48",3],wet:["concrete","#2F2B36",5],marble:["marble","#F3F4F5",4],whitedeck:["wood","#EAE4DA",4],panel:["panel","#A9B2BC",4]},Ku={};function er(i){if(Ku[i])return Ku[i];let[t,e,n]=Cy[i],s=512,r=We(s,s),o=r.getContext("2d",{willReadFrequently:!0});Ty[t](o,s,e,Sn(i.length*977+e.charCodeAt(2)));let a=Ye(r,{repeat:!0,aniso:16});return a.userData.size=n,Ku[i]=a}function Yd(i,t){let[e,n,s,r]=i,o=Math.min(90,2048/s),a=Math.round(s*o),c=Math.round(r*o),l=We(a,c),h=l.getContext("2d");h.fillStyle="#fff",h.fillRect(0,0,a,c);let u=(f,d,m)=>{let _=We(a,c),g=_.getContext("2d");g.fillStyle="rgb(38,26,24)";for(let p of t)g.fillRect((p.x0-d-e)*o,(p.z0-d-n)*o,(p.x1-p.x0+d*2)*o,(p.z1-p.z0+d*2)*o);h.filter=`blur(${f}px)`,h.globalAlpha=m,h.drawImage(_,0,0),h.globalAlpha=1};return u(o*.26,.06,.42),u(o*.07,-.02,.36),h.filter="none",Ye(l,{srgb:!1,aniso:4})}function Zd(i,t,e){let[n,s,r,o]=i,a=Math.min(48,1024/r),c=Math.round(r*a),l=Math.round(o*a),h=We(c,l),u=h.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,c,l),u.fillStyle="rgb(112,94,78)",u.fillRect((e.x0-n)*a,(e.z0-s)*a,(e.x1-e.x0)*a,(e.z1-e.z0)*a),u.globalCompositeOperation="lighter";for(let f of t){let[d,m,_]=qd(f.color),g=f.i??1,p=f.long||0;for(let v of p?[-.35,0,.35]:[0]){let E=(f.x+v*p-n)*a,y=(f.z-s)*a,b=u.createRadialGradient(E,y,0,E,y,f.r*a),S=x=>`rgba(${d},${m},${_},${x*g*(p?.5:.92)})`;b.addColorStop(0,S(.62)),b.addColorStop(.3,S(.4)),b.addColorStop(.65,S(.13)),b.addColorStop(1,S(0)),u.fillStyle=b,u.fillRect(0,0,c,l)}}return Ye(h,{srgb:!0,aniso:1})}function $d(){let e=We(2048,1280),n=e.getContext("2d"),s=Sn(42),r=(l,h)=>{n.save(),n.translate(l%4*512,(l/4|0)*320),n.beginPath(),n.rect(0,0,512,320),n.clip(),h(),n.restore()},o=l=>{n.fillStyle=l,n.fillRect(0,0,512,320)},a=(l,h,u,f,d)=>{n.fillStyle=d,n.fillRect(l,h,u,f)},c=(l,h)=>{o(l);let u=0;for(let f=10;f<320;f+=16){u=Math.max(0,Math.min(5,u+(s()*3|0)-1)),a(10,f,14,7,"rgba(140,160,180,.35)");let d=40+u*22,m=1+(s()*5|0);for(let _=0;_<m;_++){let g=18+s()*74;if(d+g>496)break;a(d,f,g,7,h[s()*h.length|0]),d+=g+9}}};return r(0,()=>c("#14202B",["#7CC7FF","#E6C07B","#98D8AA","#D7DEE6","#D7DEE6","#F08A9B"])),r(1,()=>c("#10261F",["#8CF0C0","#CFF5E2","#5FB892","#F4E3A1"])),r(2,()=>{o("#F4F1EC"),a(0,0,512,26,"#2C2F36"),a(0,26,74,320,"#E6E1D8"),a(420,26,92,320,"#ECE8E0");for(let l=0;l<8;l++)a(12,42+l*32,50,18,l===2?"#E4577B":"#CFC8BC");a(108,58,122,220,"#fff"),a(250,58,122,220,"#fff"),a(116,66,106,84,"#F3A7B8"),a(116,160,80,9,"#444"),a(116,178,100,6,"#BBB"),a(116,192,92,6,"#BBB"),a(116,236,106,26,"#E4577B"),a(258,66,106,50,"#8FC1C9"),a(258,124,50,60,"#F4C95D"),a(314,124,50,60,"#5E7CE2"),a(258,194,106,9,"#444"),a(258,212,80,6,"#BBB");for(let l=0;l<6;l++)a(432,44+l*40,68,24,["#E4577B","#F4C95D","#5E7CE2","#8FC1C9","#2C2F36","#F3A7B8"][l])}),r(3,()=>{o("#26282E");let l=n.createLinearGradient(60,30,440,290);l.addColorStop(0,"#F6B78E"),l.addColorStop(1,"#E4577B"),n.fillStyle=l,n.fillRect(70,34,372,236),n.fillStyle="#FCE9D7",n.beginPath(),n.arc(330,110,44,0,7),n.fill(),n.fillStyle="#8C3355",n.beginPath(),n.moveTo(70,270),n.lineTo(170,150),n.lineTo(250,230),n.lineTo(320,170),n.lineTo(442,270),n.fill(),a(0,0,40,320,"#1B1D22");for(let h=0;h<9;h++)a(9,14+h*32,22,20,"#4B4F59");a(456,0,60,320,"#1B1D22")}),r(4,()=>{o("#FFF9F2");let l=[70,110,90,150,130,180,165,205];l.forEach((h,u)=>a(24+u*38,270-h,24,h,u>5?"#EE6C3A":"#F7C3A6")),n.strokeStyle="#1F8F8A",n.lineWidth=5,n.beginPath(),l.forEach((h,u)=>n.lineTo(36+u*38,240-h*.7)),n.stroke();for(let h=0;h<4;h++)a(350,54+h*58,140,44,"#FBE8DB"),a(360,64+h*58,50+s()*60,10,"#EE6C3A"),a(360,82+h*58,90,6,"#D8B9A6")}),r(5,()=>{o("#F7F3EE"),a(0,0,512,30,"#EE6C3A");for(let l=0;l<7;l++)for(let h=0;h<4;h++)a(14+l*70,44+h*68,62,60,"#fff"),s()>.45&&a(18+l*70,66+h*68,54,12,["#F4C95D","#EE6C3A","#8FC1C9","#C9C2FF"][s()*4|0]),s()>.6&&a(18+l*70,84+h*68,40,12,"#A7C7B7")}),r(6,()=>{o("#FBFCFA"),a(0,0,512,24,"#1F8F8A");for(let l=0;l<17;l++)for(let h=0;h<7;h++)n.strokeStyle="#DDE5E1",n.strokeRect(h*73,24+l*18,73,18),a(h*73+(h?26:8),30+l*18,h?20+s()*22:50,6,l===0?"#1F8F8A":h===6&&s()>.7?"#D9694F":"#8C9A95")}),r(7,()=>{o("#0F2B2A");for(let l=0;l<3;l++){n.strokeStyle=["#5FE0C9","#F4C95D","#7C9EA0"][l],n.lineWidth=4,n.beginPath();let h=200-l*34;for(let u=20;u<492;u+=26)h+=(s()-.55)*26,n.lineTo(u,h);n.stroke()}for(let l=0;l<12;l++)a(26+l*40,294-s()*40,20,40,"rgba(95,224,201,.3)")}),r(8,()=>{o("#F6F3FB");for(let l=8,h=0;l<300;h++){let u=h%2===0,f=120+s()*200,d=26+(s()>.6?16:0);a(u?16:496-f,l,f,d,u?"#fff":"#8A63D2"),a((u?16:496-f)+12,l+10,f*.7,6,u?"#B9AFCB":"#E6DBFA"),l+=d+12}}),r(9,()=>{o("#231B33");for(let l=0;l<9;l++)a(12,10+l*35,488,28,"#32274A"),a(22,18+l*35,12,12,["#7FE3B0","#F4C95D","#F08A9B"][s()*3|0]),a(48,20+l*35,100+s()*160,8,"#CFC2EA"),a(400,20+l*35,70,8,"#8A63D2")}),r(10,()=>{o("#12301F"),n.strokeStyle="#D6B24A",n.lineWidth=3;for(let l=0;l<26;l++){let h=s()*512,u=s()*320;n.beginPath(),n.moveTo(h,u);for(let f=0;f<4;f++)s()>.5?h+=(s()-.5)*160:u+=(s()-.5)*120,n.lineTo(h,u);n.stroke()}for(let l=0;l<12;l++)a(30+s()*420,20+s()*250,28+s()*40,20+s()*26,"#1C1F22");a(210,120,90,90,"#1C1F22");for(let l=0;l<9;l++)a(214+l*9.5,112,5,8,"#E9E2C8"),a(214+l*9.5,210,5,8,"#E9E2C8")}),r(11,()=>{o("#0B1D1B"),n.strokeStyle="rgba(120,200,170,.25)",n.lineWidth=1;for(let l=0;l<12;l++)n.beginPath(),n.moveTo(l*43,0),n.lineTo(l*43,320),n.moveTo(0,l*32),n.lineTo(512,l*32),n.stroke();["#C8F05A","#6FE7E0"].forEach((l,h)=>{n.strokeStyle=l,n.lineWidth=4,n.beginPath();for(let u=0;u<=512;u+=4){let f=(u+h*50)%170/170,d=h?230+Math.sin(u/16)*34:100-(f>.4&&f<.44?60:f>=.44&&f<.49?-30:Math.sin(f*9)*7);n.lineTo(u,d)}n.stroke()})}),r(12,()=>{o("#1D2126"),a(100,10,312,150,"#35506B"),a(100,100,312,60,"#D98C5F"),n.fillStyle="#F7E3B5",n.beginPath(),n.arc(320,70,24,0,7),n.fill();for(let l=0;l<5;l++){let h=8;for(;h<502;){let u=30+s()*110;a(h,178+l*27,u-3,22,["#22A0C4","#3E7A8D","#7AB98F","#B58A4A","#5F6B78"][l]),h+=u+(s()>.8?24:0)}}a(230,170,3,150,"#FF5D5D")}),r(13,()=>{o("#16181C");let l=n.createLinearGradient(0,20,0,190);l.addColorStop(0,"#2C4F78"),l.addColorStop(.6,"#E8A877"),l.addColorStop(1,"#3B2C33"),n.fillStyle=l,n.fillRect(110,16,292,164);for(let h=0;h<3;h++){let u=100+h*156,f=254,d=n.createRadialGradient(u,f,4,u,f,44);d.addColorStop(0,"#888"),d.addColorStop(1,["#C4504A","#4AA36A","#4A6FC4"][h]),n.fillStyle=d,n.beginPath(),n.arc(u,f,44,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(u+s()*20-10,f+s()*20-10,5,0,7),n.fill()}}),r(14,()=>{o("#2A2118");for(let l=0;l<3;l++)a(20+l*160,54,148,76,"#3B2F22"),a(32+l*160,70,60+s()*40,16,"#E8C88A"),a(32+l*160,100,90,8,"#8A755A");n.strokeStyle="#E8C88A",n.lineWidth=5,n.beginPath();for(let l=0;l<9;l++)n.lineTo(26+l*56,280-l*9-s()*50);n.stroke()}),r(15,()=>{o("#0C1514"),n.strokeStyle="rgba(140,230,215,.28)",n.lineWidth=2,n.strokeRect(16,16,480,288),n.textAlign="center",n.textAlign="left"}),Ye(e,{aniso:8})}function Jd(i,t){let e=We(i,t),n=Ye(e,{aniso:8});return{c:e,x:e.getContext("2d"),t:n,w:i,h:t,done(){n.needsUpdate=!0}}}var ju={loft:{light:null,color:"#2F7F86"},tower:{light:21.5,color:"#19C3FF"},neon:{light:21.5,color:"#FF4FA3"},cloud:{light:18.35,color:"#F2784B"},moon:{light:9.2,color:"#FFB020"}},jd=i=>({...i,color:i.color||ju[i.style]?.color||"#2F7F86"}),Qu={loft:{},tower:{wall:"#46566A",trim:"#6B7E95",steel:"#0E151D",oak:"#46566A",oakD:"#2C3948",oakL:"#C9D4E0",teal:"#2C4A66",navy:"#1B2C40",mustard:"#FFC24A",coral:"#7C5CFF",white:"#DDE6EF",grey:"#7F90A3",back:"#32435A",owner:"#33465E",owner2:"#28384C",owner3:"#40566F",sofa:"#3D4F9E",sofa2:"#5063BC",lead:"#AEBBC9",booth:"#4B6C96",rug:.55,floor:"tech",kitchen:"slab",deck:"slab",lamp:"#E4F1FF"},neon:{wall:"#4A3340",trim:"#2E222C",steel:"#1B1520",oak:"#7A5140",oakD:"#4E3328",oakL:"#A9745A",teal:"#2B4B5E",navy:"#2A1F3D",mustard:"#FFB13D",coral:"#FF4FA3",white:"#EADFE2",grey:"#8E7F8B",back:"#33252F",owner:"#6B4030",owner2:"#4C2C22",owner3:"#80513D",sofa:"#8C2F5C",sofa2:"#A63E70",lead:"#8E5F49",booth:"#4F63A8",rug:.7,floor:"darkwood",kitchen:"check",deck:"wet",lamp:"#FFC98A"},cloud:{wall:"#FBFCFD",trim:"#FFFFFF",steel:"#B9C4CC",oak:"#EFE6DA",oakD:"#D8C7B2",oakL:"#FAF5EC",teal:"#8CC5D6",navy:"#5F7FA8",mustard:"#F7B84B",coral:"#F2784B",white:"#FFFFFF",grey:"#C9D2D8",back:"#EAF1F4",owner:"#F3E3CF",owner2:"#E3CDB3",owner3:"#FBEFE0",sofa:"#F3A58A",sofa2:"#F8BCA6",lead:"#F4E8D8",booth:"#A9CBE6",rug:1,floor:"marble",kitchen:"terrazzo",deck:"whitedeck",lamp:"#FFF1DC"},moon:{wall:"#D9DDE2",trim:"#F2F4F6",steel:"#39424D",oak:"#AEB7C1",oakD:"#6F7A86",oakL:"#E8ECEF",teal:"#F08A24",navy:"#2B3947",mustard:"#FFB020",coral:"#E85D3A",white:"#F5F7F9",grey:"#98A3AE",back:"#C5CCD3",owner:"#55616E",owner2:"#434E5A",owner3:"#687684",sofa:"#E07B2E",sofa2:"#F0934A",lead:"#C9D0D7",booth:"#7A8FA8",rug:.8,floor:"panel",kitchen:"slab",deck:"panel",lamp:"#F4F8FF"}};var Ry=i=>{let t=parseInt(i.slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11<150},le={look:{name:"\u6211\u7684\u516C\u53F8",slogan:"",color:"#19C3FF",logo:""},img:null,rev:0};async function Qd(i,t){let e=null;t&&(e=await new Promise(n=>{let s=new Image;s.onload=()=>n(s.naturalWidth?s:null),s.onerror=()=>n(null),s.src=t})),le.look=jd(i),le.img=e,le.rev++}function t0(i,t,e,n,s,r){if(le.img){let c=Math.min(n/le.img.naturalWidth,n/le.img.naturalHeight),l=le.img.naturalWidth*c,h=le.img.naturalHeight*c;return i.drawImage(le.img,t-l/2,e-h/2,l,h),l}let o=[...le.look.name][0]||"\u6211";i.save(),i.fillStyle=s,i.beginPath(),i.roundRect(t-n/2,e-n/2,n,n,n*.24),i.fill(),i.globalCompositeOperation=r?"destination-out":"source-over",i.fillStyle=r?"#000":Ry(s)?"#fff":"#13202A",i.font=`800 ${n*.62}px ${Rn}`,i.textAlign="center",i.textBaseline="alphabetic";let a=i.measureText(o);return i.fillText(o,t-(a.actualBoundingBoxRight-a.actualBoundingBoxLeft)/2,e+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2),i.restore(),n}function nr({h:i=220,ink:t="#FFFFFF",pad:e=24,tint:n=null,neon:s=!1}={}){let r=We(8,8),o=r.getContext("2d"),a=i*.78;o.font=`800 ${a}px ${Rn}`;let c=le.look.name,l=o.measureText(c).width,h=le.img?i*Math.min(2.2,le.img.naturalWidth/le.img.naturalHeight):i*.92,u=i*.24,f=Math.ceil(h+u+l+e*2),d=Math.ceil(i+e*2),m=We(f,d),_=m.getContext("2d");if(s&&!le.img){_.lineJoin="round";let E=i*.86,y=e+i*.06,b=e+(i-E)/2;for(let[M,A,w]of[[i*.075,n,i*.12],[i*.05,n,i*.05],[i*.022,"#FFFFFF",0]])_.lineWidth=M,_.strokeStyle=A,_.shadowColor=n,_.shadowBlur=w,_.beginPath(),_.roundRect(y,b,E,E,E*.26),_.stroke();_.shadowBlur=0,_.font=`800 ${E*.6}px ${Rn}`,_.textAlign="center",_.fillStyle="#FFFFFF",_.shadowColor=n,_.shadowBlur=i*.1;let S=[...c][0]||"\u6211",x=_.measureText(S);_.fillText(S,y+E/2-(x.actualBoundingBoxRight-x.actualBoundingBoxLeft)/2,b+E/2+(x.actualBoundingBoxAscent-x.actualBoundingBoxDescent)/2),_.shadowBlur=0}else t0(_,e+h/2,e+i/2,i*.92,n||t,!0);_.font=`800 ${a}px ${Rn}`,_.textAlign="left",_.textBaseline="alphabetic";let g=_.measureText(c),p=e+i/2+(g.actualBoundingBoxAscent-g.actualBoundingBoxDescent)/2,v=e+h+u;if(s){_.lineJoin="round";for(let[E,y,b]of[[i*.055,t,i*.13],[i*.035,t,i*.05],[i*.016,"#FFFFFF",0]])_.lineWidth=E,_.strokeStyle=y,_.shadowColor=t,_.shadowBlur=b,_.strokeText(c,v,p);_.shadowBlur=0}else _.fillStyle=t,_.fillText(c,v,p);return m}function Ss(i=512,t=le.look.color,e=!0){let n=We(i,i);return t0(n.getContext("2d"),i/2,i/2,i*.9,t,e),n}function Fy(i,{res:t=300,cut:e=118.5,eps:n=.5}={}){let s=t/i.height,r=Math.ceil(i.width*s)+2,o=t+2,a=We(r,o),c=a.getContext("2d",{willReadFrequently:!0});c.imageSmoothingQuality="high",c.drawImage(i,1,1,r-2,o-2);let l=c.getImageData(0,0,r,o).data,h=(y,b)=>y<0||b<0||y>=r||b>=o?0:l[(b*r+y)*4+3],u=new Map,f=y=>Math.round(y[0]*512)*1048576+Math.round(y[1]*512),d=(y,b)=>(e-y)/(b-y);for(let y=-1;y<o;y++)for(let b=-1;b<r;b++){let S=h(b,y),x=h(b+1,y),M=h(b+1,y+1),A=h(b,y+1),w=(S>e?8:0)|(x>e?4:0)|(M>e?2:0)|(A>e?1:0);if(!w||w===15)continue;let D=[b+d(S,x),y],L=[b+1,y+d(x,M)],I=[b+d(A,M),y+1],T=[b,y+d(S,A)],P=(R,N)=>{u.set(f(R),[R,N])};switch(w){case 1:P(I,T);break;case 2:P(L,I);break;case 3:P(L,T);break;case 4:P(D,L);break;case 5:P(D,T),P(I,L);break;case 6:P(D,I);break;case 7:P(D,T);break;case 8:P(T,D);break;case 9:P(I,D);break;case 10:P(T,I),P(L,D);break;case 11:P(L,D);break;case 12:P(T,L);break;case 13:P(I,L);break;case 14:P(T,I)}}let m=[];for(;u.size;){let[y]=u.keys(),b=[],S=y,x=0;for(;u.has(S)&&x++<6e4;){let[M,A]=u.get(S);u.delete(S),b.push(M),S=f(A)}b.length>8&&m.push(b)}let _=y=>{let b=y.length,S=new Uint8Array(b),x=[],M=0,A=0;for(let w=1;w<b;w++){let D=Math.hypot(y[w][0]-y[0][0],y[w][1]-y[0][1]);D>A&&(A=D,M=w)}for(S[0]=S[M]=1,x.push([0,M],[M,b]);x.length;){let[w,D]=x.pop(),L=y[w],I=y[D%b],T=I[0]-L[0],P=I[1]-L[1],R=Math.hypot(T,P)||1,N=-1,U=n;for(let O=w+1;O<D;O++){let Y=Math.abs((y[O][0]-L[0])*P-(y[O][1]-L[1])*T)/R;Y>U&&(U=Y,N=O)}N>0&&(S[N]=1,x.push([w,N],[N,D]))}return y.filter((w,D)=>S[D])},g=y=>{let b=0;for(let S=0;S<y.length;S++){let x=y[S],M=y[(S+1)%y.length];b+=x[0]*M[1]-M[0]*x[1]}return b/2},p=(y,b)=>{let S=!1;for(let x=0,M=b.length-1;x<b.length;M=x++)b[x][1]>y[1]!=b[M][1]>y[1]&&y[0]<(b[M][0]-b[x][0])*(y[1]-b[x][1])/(b[M][1]-b[x][1])+b[x][0]&&(S=!S);return S},v=m.map(_).filter(y=>y.length>2&&Math.abs(g(y))>1.5).map(y=>({l:y,a:Math.abs(g(y))})).sort((y,b)=>b.a-y.a),E=[];for(let y of v){let b=v.filter(S=>S!==y&&S.a>y.a&&p(y.l[0],S.l));y.deep=b.length,y.up=b[b.length-1]}for(let y of v)if(y.deep%2===0){let b=x=>new ct((x[0]-r/2)/t,(o/2-x[1])/t),S=new Nr(y.l.map(b));for(let x of v)x.deep===y.deep+1&&x.up===y&&S.holes.push(new qs(x.l.map(b)));E.push(S)}return{shapes:E,w:(r-2)/t,h:1}}function tp(i,t,e="led"){let n=new Ee,s=le.look.color,r=[],o=24,a=e==="solid"||e==="neon"?s:"#FFFFFF",c=nr({ink:a,tint:s,pad:e==="neon"?60:o,neon:e==="neon"}),l=c.width/c.height,h=Math.min(t,i/l),u=h*l,f=We(c.width,c.height),d=f.getContext("2d");if(e!=="neon")for(let x=0;x<12;x++)d.drawImage(c,Math.cos(x*.5236)*5,Math.sin(x*.5236)*5);d.drawImage(c,0,0);let m=Ye(f,{aniso:4});r.push(m);let _=We(Math.round(c.width/3)+80,Math.round(c.height/3)+80),g=_.getContext("2d");g.filter="blur(15px)";let p=We(c.width,c.height),v=p.getContext("2d");v.drawImage(c,0,0),v.globalCompositeOperation="source-atop",v.fillStyle=s,v.globalAlpha=.75,v.fillRect(0,0,c.width,c.height),g.drawImage(p,40,40,c.width/3,c.height/3),g.drawImage(p,40,40,c.width/3,c.height/3);let E=Ye(_,{aniso:1}),y=new qe({map:E,transparent:!0,depthWrite:!1,blending:Js,toneMapped:!1,opacity:e==="solid"?0:.95,fog:!1}),b=new zt(new be(u*(c.width/3+80)/(c.width/3),h*(c.height/3+80)/(c.height/3)),y);b.renderOrder=6,r.push(E,y,b.geometry);let S;if(e==="neon")S=new zt(new be(u,h),new qe({map:m,transparent:!0,side:tn,depthWrite:!1,fog:!1,toneMapped:!1})),S.renderOrder=7,S.position.z=.05,b.position.z=-.02,r.push(S.geometry,S.material),n.add(b,S);else{let x=Fy(c),M=new Oo(x.shapes,{depth:.13,bevelEnabled:!1,curveSegments:1}),A=M.attributes.position,w=M.attributes.uv;for(let D=0;D<A.count;D++)w.setXY(D,A.getX(D)/x.w+.5,A.getY(D)+.5);S=new zt(M,[e==="solid"?new Ie({map:m,roughness:.5,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:.28}):new qe({map:m,toneMapped:!1,fog:!1}),new Ie({color:e==="solid"?"#FFFFFF":new Rt(s).multiplyScalar(.35),emissive:e==="solid"?"#000000":s,emissiveIntensity:.35,roughness:.6})]),S.scale.set(h,h,h),S.castShadow=e==="solid",b.position.z=.02,r.push(M,...S.material),n.add(b,S)}return n.userData={w:u,h,face:S,gm:y,own:r,kind:e},n}function ep(i,t,{bg:e=null}={}){let n=We(i,t),s=n.getContext("2d"),r=le.look.color,o=t>i;if(e!=="none"){let h=s.createLinearGradient(0,0,i*.4,t);h.addColorStop(0,e||"#07111C"),h.addColorStop(1,new Rt(r).multiplyScalar(.28).getStyle()),s.fillStyle=h,s.fillRect(0,0,i,t)}let a=o?i*.56:t*.5;t0(s,o?i/2:t*.44,o?t*.3:t/2,a,le.img?"#fff":r,!1);let c=o?i*.2:t*.28,l=(h,u,f)=>{let d=u;do s.font=`800 ${d}px ${Rn}`,d-=2;while(s.measureText(h).width>f&&d>10)};return s.fillStyle="#FFFFFF",s.textAlign=o?"center":"left",l(le.look.name,c,o?i*.88:i-t*.92),s.fillText(le.look.name,o?i/2:t*.82,o?t*.62:t*(le.look.slogan?.52:.6)),le.look.slogan&&(l(le.look.slogan,c*.5,o?i*.84:i-t*.92),s.fillStyle=new Rt(r).lerp(new Rt("#fff"),.45).getStyle(),s.fillText(le.look.slogan,o?i/2:t*.82,o?t*.71:t*.72)),n}function kc(i,t){let e=i==="mark"?Ss(120,"#fff"):nr({h:60,ink:"#fff",tint:"#fff",pad:2}),n=e.getContext("2d",{willReadFrequently:!0}),s=n.getImageData(0,0,e.width,e.height).data,r=[];for(let l=0;l<e.height;l++)for(let h=0;h<e.width;h++)s[(l*e.width+h)*4+3]>130&&r.push([h,l]);let o=new Float32Array(t*3),a=1/e.height,c=new Float32Array(t*3);for(let l=0;l<t;l++){let h=r[Math.floor(l*.61803399%1*r.length)]||[0,0],u=Math.sin(l*12.9898)*43758.5453,f=u-Math.floor(u);o[l*3]=(h[0]-e.width/2+f-.5)*a,o[l*3+1]=(e.height/2-h[1]+f*7%1-.5)*a;let d=(h[1]*e.width+h[0])*4;c[l*3]=s[d]/255,c[l*3+1]=s[d+1]/255,c[l*3+2]=s[d+2]/255}return{p:o,col:c,w:e.width*a}}var np={type:"change"},n0={type:"start"},sp={type:"end"},zc=new Di,ip=new Kn,Py=Math.cos(70*Fc.DEG2RAD),mn=new z,zn=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},e0=1e-6,Hc=class extends $o{constructor(t,e=null){super(t,e),this.state=Fe.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gs.ROTATE,MIDDLE:gs.DOLLY,RIGHT:gs.PAN},this.touches={ONE:xs.ROTATE,TWO:xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Ln,this._lastTargetPosition=new z,this._quat=new Ln().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zr,this._sphericalDelta=new zr,this._scale=1,this._panOffset=new z,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new z,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dy.bind(this),this._onPointerDown=Iy.bind(this),this._onPointerUp=Ly.bind(this),this._onContextMenu=Hy.bind(this),this._onMouseWheel=By.bind(this),this._onKeyDown=Oy.bind(this),this._onTouchStart=ky.bind(this),this._onTouchMove=zy.bind(this),this._onMouseDown=Ny.bind(this),this._onMouseMove=Uy.bind(this),this._interceptControlDown=Gy.bind(this),this._interceptControlUp=Vy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(np),this.update(),this.state=Fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;mn.copy(e).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=zn:n>Math.PI&&(n-=zn),s<-Math.PI?s+=zn:s>Math.PI&&(s-=zn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),e.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=mn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(zc.origin.copy(this.object.position),zc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zc.direction))<Py?this.object.lookAt(this.target):(ip.setFromNormalAndCoplanarPoint(this.object.up,this.target),zc.intersectPlane(ip,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>e0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>e0||this._lastTargetPosition.distanceToSquared(this.target)>e0?(this.dispatchEvent(np),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?zn/60*this.autoRotateSpeed*t:zn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){mn.setFromMatrixColumn(e,0),mn.multiplyScalar(-t),this._panOffset.add(mn)}_panUp(t,e){this.screenSpacePanning===!0?mn.setFromMatrixColumn(e,1):(mn.setFromMatrixColumn(e,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(t),this._panOffset.add(mn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;mn.copy(s).sub(this.target);let r=mn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(zn*this._rotateDelta.x/e.clientHeight),this._rotateUp(zn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Iy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Dy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ly(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sp),this.state=Fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ny(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Fe.DOLLY;break;case gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Fe.ROTATE}break;case gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(n0)}function Uy(i){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function By(i){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(i.preventDefault(),this.dispatchEvent(n0),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(sp))}function Oy(i){this.enabled!==!1&&this._handleKeyDown(i)}function ky(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case xs.ROTATE:if(this.enableRotate===!1){this.state=Fe.NONE;break}this._handleTouchStartRotate(i),this.state=Fe.TOUCH_ROTATE;break;case xs.PAN:if(this.enablePan===!1){this.state=Fe.NONE;break}this._handleTouchStartPan(i),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Fe.TOUCH_DOLLY_PAN;break;case xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(n0)}function zy(i){switch(this._trackPointer(i),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Fe.NONE}}function Hy(i){this.enabled!==!1&&i.preventDefault()}function Gy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Vy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var hi=(i,t,e)=>new z(i,t,e),Wy=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Gc=class{constructor(t,e){this.w=t,this.cam=t.camera,this.mode="in",this.fly=null,this.tour=null,this.moved=!1;let n=this.c=new Hc(this.cam,e);n.enableDamping=!0,n.dampingFactor=.08,n.minDistance=2.5,n.maxDistance=60,n.maxPolarAngle=1.45,n.screenSpacePanning=!1,n.enableZoom=!1,n.addEventListener("start",()=>{this.moved=!0,this.fly=null})}#t(){let{w:t,d:e}=this.w.sim.plan,n=hi(0,.55,-.35),s=hi(.2,.8,1).normalize(),r=this._c||=new vn;r.fov=this.cam.fov,r.aspect=this.cam.aspect,r.updateProjectionMatrix();let o=[];for(let c of[-t/2-.2,t/2+.2])o.push([c,0,e/2+.2],[c*.6,4.1,-e/2-1.1],[c,2.35,-e/2-.1]);let a=hi(0,0,0);for(let c=6;c<90;c*=1.02){r.position.copy(n).addScaledVector(s,c),r.lookAt(n),r.updateMatrixWorld();let l=0,h=9,u=-9;for(let f of o)a.set(...f).project(r),l=Math.max(l,Math.abs(a.x)),h=Math.min(h,a.y),u=Math.max(u,a.y);if(l<.97&&u<.99&&h>-.99)break}return{pos:r.position.clone(),target:n}}resized(){this.mode==="in"&&!this.moved&&!this.fly&&this.home(0)}home(t=1.1){this.#e("in"),this.moved=!1;let e=this.#t();this.#n(e.pos,e.target,t)}outside(t=1.8){this.#e("out");let e=this.w.site.view();this.#n(e.pos,e.target,t)}look(t){this.mode!=="in"&&this.#e("in"),this.moved=!0;let e=this.cam.position.clone().sub(this.c.target).setY(0);e.lengthSq()<.01&&e.set(.3,0,1),e.normalize(),this.#n(hi(t.x,0,t.z).addScaledVector(e,5.2).setY(3.6),hi(t.x,.75,t.z),.9)}startTour(t){this.#e("tour");let{w:e,d:n}=this.w.sim.plan,s=this.#t(),r=[...this.w.site.tour(),[hi(e*.62,5.2,n*1.15+5),hi(0,1.6,-n*.3),4],[hi(e*.2,2.7,n*.5+2.6),hi(-e*.12,.8,-n*.1),4],[hi(-e*.3,2.3,n*.5+.6),hi(e*.1,.8,-n*.12),5],[s.pos,s.target,4]];this.fly=null,this.tour={p:new Xs(r.map(o=>o[0]),!1,"centripetal"),q:new Xs(r.map(o=>o[1]),!1,"centripetal"),d:r.slice(1).map(o=>o[2]),t:0,onEnd:t}}stopTour(){if(!this.tour)return;let t=this.tour.onEnd;this.tour=null,this.home(.9),t?.()}#e(t){this.mode=t,this.tour=null;let e=this.c;e.enabled=t!=="tour",e.maxPolarAngle=t==="in"?1.45:3,e.maxDistance=t==="in"?60:160}#n(t,e,n){if(!n||this.w.sim.still){this.fly=null,this.cam.position.copy(t),this.c.target.copy(e),this.c.update();return}this.fly={p0:this.cam.position.clone(),t0:this.c.target.clone(),p1:t.clone(),t1:e.clone(),k:0,dur:n}}update(t){let e=this.c;if(this.tour){this.#r(t);return}if(this.fly){let n=this.fly;n.k=Math.min(1,n.k+t/n.dur);let s=Wy(n.k);this.cam.position.lerpVectors(n.p0,n.p1,s),e.target.lerpVectors(n.t0,n.t1,s),n.k>=1&&(this.fly=null)}if(this.mode==="in"){let n=this.w.sim.plan,s=e.target,r=n.w/2+1,o=n.d/2+1,a=Math.max(-r,Math.min(r,s.x))-s.x,c=Math.max(-o,Math.min(o,s.z))-s.z;s.x+=a,s.z+=c,this.cam.position.x+=a,this.cam.position.z+=c,s.y=Math.max(0,Math.min(2.2,s.y))}e.update(),this.mode==="in"&&this.cam.position.y<.4&&(this.cam.position.y=.4),this.#s(e.target,this.cam.position.distanceTo(e.target)*.5)}#r(t){let e=this.tour,n=e.d.length,s=e.d.reduce((u,f)=>u+f,0);e.t+=t;let r=1.8,o=s/(s-r),a=Math.min(e.t,s),c=a<r?o*a*a/(2*r):a<s-r?o*(a-r/2):s-o*(s-a)**2/(2*r);c=Math.min(c,s-1e-4);let l=0;for(;l<n-1&&c>e.d[l];)c-=e.d[l++];let h=Math.min(1,(l+Math.min(1,c/e.d[l]))/n);e.p.getPoint(h,this.cam.position),e.q.getPoint(h,this.c.target),this.cam.lookAt(this.c.target),this.#s(hi(0,0,0),99),!(e.t<s)&&(this.tour=null,this.#e("in"),this.moved=!1,e.onEnd?.())}#s(t,e){let n=this.w.sim.plan,s=Math.max(n.w,n.d*1.2)/2+2.2,r=e>=s*.8?s:Math.max(5,Math.ceil(e));this.w.focus.set(r===s?0:t.x,0,r===s?0:t.z),this.w.extent=r}dispose(){this.c.dispose()}};var xt={uNight:{value:0},uTime:{value:0},uLampMap:{value:null},uAO:{value:null},uRect:{value:new xe(-9,-8,1/18,1/16)},uSky:{value:new Rt},uSun:{value:new z},uSunCol:{value:new Rt},uAmb:{value:new Rt},uHor:{value:new Rt}},Xy=`varying vec3 vWPos; varying float vGlow; varying vec3 vWNor;
#ifdef HAS_GLOW
attribute float aGlow;
#endif
`,qy=`
vec4 wp_ = vec4(transformed, 1.0); vec3 wn_ = objectNormal;
#ifdef USE_INSTANCING
wp_ = instanceMatrix * wp_; wn_ = mat3(instanceMatrix) * wn_;
#endif
vWPos = (modelMatrix * wp_).xyz; vWNor = mat3(modelMatrix) * wn_;
#ifdef HAS_GLOW
vGlow = aGlow;
#else
vGlow = 0.0;
#endif
`,Yy=`varying vec3 vWPos; varying float vGlow; varying vec3 vWNor; uniform float uNight; uniform float uTime; uniform sampler2D uLampMap; uniform sampler2D uAO; uniform vec4 uRect;
`,Zy=`
vec2 luv_ = (vWPos.xz - uRect.xy) * uRect.zw; luv_.y = 1.0 - luv_.y;
#ifdef IS_FLOOR
diffuseColor.rgb *= mix(1.0, texture2D(uAO, luv_).r, 0.85);
#else
diffuseColor.rgb *= 0.80 + 0.20 * smoothstep(0.0, 0.55, vWPos.y);
#endif
`,$y=`
vec3 lamp_ = texture2D(uLampMap, luv_).rgb; float ny_ = normalize(vWNor).y;
float hf_ = 1.0 - 0.55 * smoothstep(1.2, 3.6, vWPos.y);
totalEmissiveRadiance += diffuseColor.rgb * lamp_ * (0.10 + 1.30 * uNight) * (0.55 + 0.45 * ny_) * hf_ * LAMP_GAIN;
totalEmissiveRadiance += vColorGlow_ * vGlow * (0.35 + 0.9 * uNight);
`;function Hn(i,{glow:t=!1,floor:e=!1,gain:n=1,person:s=!1}={}){return i.defines={...i.defines,LAMP_GAIN:n.toFixed(2)},t&&(i.defines.HAS_GLOW=1),e&&(i.defines.IS_FLOOR=1),i.onBeforeCompile=r=>{for(let o of["uNight","uTime","uLampMap","uAO","uRect"])r.uniforms[o]=xt[o];r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+Xy).replace("#include <project_vertex>",qy+"#include <project_vertex>"),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Yy).replace("#include <color_fragment>",`#include <color_fragment>
vec3 vColorGlow_ = diffuseColor.rgb;
`+Zy).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+$y)},i.customProgramCacheKey=()=>`inj${t}${e}${n}${s}`,i}var Vc=[[0,46,-40,"#8FA9E0",.55,"#4A5C90","#262E44",.95,"#070C1E","#1B2747",1,1.05],[4.8,30,40,"#8FA9E0",.45,"#4A5C90","#262E44",.95,"#0A1128","#2A3658",1,1.05],[5.8,9,84,"#FFB184",.9,"#8D93B8","#5A4A48",1.1,"#33508A","#F0A987",.6,1.05],[7,20,72,"#FFD2A0",2.4,"#B9CDE8","#8A7A6A",1.45,"#5C93CF","#F7D9B8",.12,1],[9.5,42,46,"#FFF0D8",3.2,"#CFE2F5","#A79A86",1.5,"#4E90D6","#D7E8F2",0,.98],[13,60,8,"#FFF8EA",3.4,"#D6E6F6","#AFA28D",1.5,"#3F86D2","#D3E6F3",0,.98],[16.5,36,-46,"#FFE3B4",3.1,"#CBDDF0","#A5937B",1.4,"#4C8ACB","#F0E2C8",.02,1],[18.2,13,-66,"#FFA25E",2.6,"#B0A9C4","#8A6A58",1.2,"#4B66A6","#FFB07A",.3,1.03],[19.2,7,-78,"#FF8A66",.9,"#7D7FAE","#4C4048",1,"#263A72","#D97F7A",.78,1.05],[20.3,26,-60,"#8FA9E0",.5,"#50629A","#2A3148",.95,"#0D1734","#34406B",1,1.05],[24,46,-40,"#8FA9E0",.55,"#4A5C90","#262E44",.95,"#070C1E","#1B2747",1,1.05]],Jy=new Rt,Ky=new Rt,ua=(i,t,e,n)=>n.copy(Jy.set(i)).lerp(Ky.set(t),e),Wc=class{constructor(t){this.sun=new Zo(16777215,3),this.sun.castShadow=!0,this.hemi=new Vo(16777215,8947848,1.4),t.add(this.sun,this.sun.target,this.hemi);let e=this.sun.shadow;e.mapSize.set(4096,4096),e.bias=-35e-5,e.normalBias=.05,e.camera.near=10,e.camera.far=260,e.radius=2.2,this.scene=t,t.fog=new zs(16777215,120,420),this.sky=this.#t(),t.add(this.sky),this.dir=new z,this.exposure=1,this.extent=0}#t(){this.skyU={top:{value:new Rt},hor:{value:new Rt},sunDir:{value:new z(0,1,0)},sunCol:{value:new Rt},night:xt.uNight,time:xt.uTime,space:{value:0}};let t=new _e({side:un,depthWrite:!1,fog:!1,uniforms:this.skyU,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 top, hor, sunDir, sunCol; uniform float night, time, space;
      float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
      void main(){ vec3 d = normalize(vD); float y = max(d.y, 0.0); vec3 c = mix(hor, top, pow(smoothstep(0.0, 0.62, y), 0.72));
        float sd = max(dot(d, sunDir), 0.0); c += sunCol * (pow(sd, 900.0) * 3.0 * (1.0 - night * 0.55) + pow(sd, 24.0) * 0.18 * (1.0 - night * 0.8));
        if (y > 0.02) { vec2 u = d.xz / (y + 0.16) * 1.1 + time * 0.004; float n = vn(u) * 0.55 + vn(u * 2.3) * 0.28 + vn(u * 5.1) * 0.17; float cl = smoothstep(0.52, 0.86, n) * smoothstep(0.02, 0.22, y); c = mix(c, mix(vec3(1.0), hor * 1.15, 0.45) * mix(1.0, 0.16, night), cl * 0.62);
          vec2 gu = d.xz / (y + 0.3) * 90.0; vec2 g = floor(gu); float s = step(0.9965, h21(g)) * smoothstep(0.42, 0.1, length(fract(gu) - 0.5)) * 1.5; c += s * night * (1.0 - cl) * 0.8 * smoothstep(0.05, 0.3, y); }
        if (space > 0.5) { c = vec3(0.004, 0.006, 0.013) + sunCol * pow(sd, 1600.0) * 6.0 + sunCol * pow(sd, 60.0) * 0.06; vec3 q = d * 70.0; vec2 a = abs(d.y) > 0.7 ? q.xz : abs(d.x) > 0.7 ? q.yz + 31.0 : q.xy + 67.0; vec2 g = floor(a); float z = h21(g), f = length(fract(a) - 0.5 - (vec2(h21(g + 3.0), h21(g + 7.0)) - 0.5) * 0.7); c += vec3(0.85, 0.92, 1.0) * step(0.955, z) * smoothstep(0.12, 0.0, f) * (0.5 + 1.6 * fract(z * 91.0)); float mw = smoothstep(0.35, 0.0, abs(dot(d, normalize(vec3(0.3, 0.8, -0.5))))); c += vec3(0.05, 0.055, 0.085) * mw * (0.4 + vn(d.xz * 9.0) * 0.9); }
        gl_FragColor = vec4(c, 1.0); #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`.replace("gl_FragColor = vec4(c, 1.0); #include",`gl_FragColor = vec4(c, 1.0);
#include`)}),e=new zt(new bn(400,32,20),t);return e.frustumCulled=!1,e.renderOrder=50,e}update(t,e,n){let s=0;for(;s<Vc.length-2&&t>=Vc[s+1][0];)s++;let r=Vc[s],o=Vc[s+1],a=(t-r[0])/(o[0]-r[0]);a=Math.min(1,Math.max(0,a));let c=g=>r[g]+(o[g]-r[g])*a,l=t>4.8&&t<5.8||t>19.2&&t<20.3,h=c(1)*Math.PI/180,u=c(2)*Math.PI/180;this.dir.set(Math.cos(h)*Math.sin(u),Math.sin(h),Math.cos(h)*Math.cos(u)),ua(r[3],o[3],a,this.sun.color),this.sun.intensity=.8*c(4)*(l?Math.max(.12,Math.abs(a*2-1)):1),ua(r[5],o[5],a,this.hemi.color),ua(r[6],o[6],a,this.hemi.groundColor),this.hemi.intensity=.42*c(7),this.scene.environmentIntensity=.14+.2*(1-c(10)),ua(r[8],o[8],a,this.skyU.top.value),ua(r[9],o[9],a,this.skyU.hor.value),xt.uNight.value=c(10),this.exposure=c(11)*(this.boost||1),this.scene.fog.color.copy(this.skyU.hor.value),this.skyU.sunDir.value.copy(this.dir),this.skyU.sunCol.value.copy(this.sun.color),xt.uSky.value.copy(this.skyU.hor.value).lerp(this.skyU.top.value,.35),xt.uSun.value.copy(this.dir),xt.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity*.3),xt.uAmb.value.copy(this.hemi.color).lerp(this.hemi.groundColor,.4).multiplyScalar(this.hemi.intensity*.36),xt.uHor.value.copy(this.skyU.hor.value);let f=this.sun.shadow.camera;n!==this.extent&&(f.left=-n,f.right=n,f.top=n*.86,f.bottom=-n*.86,f.updateProjectionMatrix(),this.extent=n);let d=n*2/this.sun.shadow.mapSize.x*4,m=Math.round(e.x/d)*d,_=Math.round(e.z/d)*d;this.sun.target.position.set(m,0,_),this.sun.position.set(m+this.dir.x*120,this.dir.y*120,_+this.dir.z*120)}};var At={hips:0,spine:1,chest:2,neck:3,head:4,uaL:5,faL:6,haL:7,uaR:8,faR:9,haR:10,thL:11,shL:12,ftL:13,thR:14,shR:15,ftR:16,eyL:17,eyR:18,liL:19,liR:20,brL:21,brR:22,tail:23},fa=24,Bn=[0,1.205,0],Gn={x:.088,y:1.194,z:.137,r:.064},Qi=i=>[i*.5,-.8660254,0],en={ua:.185,fa:.175,th:.265,sh:.25};function i0(i){let t=[];t[0]=[0,.6,0],t[1]=[0,.7,0],t[2]=[0,.8,0],t[3]=[0,.945,0],t[4]=[0,.985,0];for(let[e,n]of[[5,1],[8,-1]]){let s=Qi(n),r=[n*i,.888,0];t[e]=r,t[e+1]=r.map((o,a)=>o+s[a]*en.ua),t[e+2]=r.map((o,a)=>o+s[a]*(en.ua+en.fa))}for(let[e,n]of[[11,1],[14,-1]])t[e]=[n*.072,.585,0],t[e+1]=[n*.072,.32,0],t[e+2]=[n*.072,.07,0];return t[17]=t[19]=[Gn.x,Gn.y,Gn.z],t[18]=t[20]=[-Gn.x,Gn.y,Gn.z],t[21]=[.09,1.272,.178],t[22]=[-.09,1.272,.178],t[23]=[0,1.28,-.2],t}var H={hx:0,hy:1,hz:2,lean:3,twist:4,roll:5,nod:6,turn:7,tilt:8,lx:9,ly:10,lz:11,rx:12,ry:13,rz:14,lpx:15,lpy:16,lpz:17,rpx:18,rpy:19,rpz:20,ltw:21,rtw:22,lwr:23,rwr:24,flx:25,fly:26,flz:27,frx:28,fry:29,frz:30,flp:31,frp:32,toe:33,hroll:34,shrug:35,knee:36},da=37,pa=()=>new Float64Array(9),Es=(i,t)=>{let e=Math.cos(t),n=Math.sin(t);return i.set([1,0,0,0,e,-n,0,n,e]),i},Zr=(i,t)=>{let e=Math.cos(t),n=Math.sin(t);return i.set([e,0,n,0,1,0,-n,0,e]),i},$r=(i,t)=>{let e=Math.cos(t),n=Math.sin(t);return i.set([e,-n,0,n,e,0,0,0,1]),i},gn=(i,t,e)=>{let n=jy;for(let s=0;s<3;s++)for(let r=0;r<3;r++)n[s*3+r]=t[s*3]*e[r]+t[s*3+1]*e[3+r]+t[s*3+2]*e[6+r];return i.set(n),i},jy=pa(),Fn=pa(),Xc=pa(),rp=pa(),ir=(i,t,e,n,s,r=0,o=0,a=0)=>(s[0]=i[0]*t+i[1]*e+i[2]*n+r,s[1]=i[3]*t+i[4]*e+i[5]*n+o,s[2]=i[6]*t+i[7]*e+i[8]*n+a,s),sr=()=>new Float64Array(3),Jr=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return i[0]/=t,i[1]/=t,i[2]/=t,i};function qc(i,t,e,n,s){let r=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],o=e[0]-t[0]*r,a=e[1]-t[1]*r,c=e[2]-t[2]*r,l=Math.hypot(o,a,c)||1;o/=l,a/=l,c/=l;let h=t[1]*c-t[2]*a,u=t[2]*o-t[0]*c,f=t[0]*a-t[1]*o,d=n[1]*s[2]-n[2]*s[1],m=n[2]*s[0]-n[0]*s[2],_=n[0]*s[1]-n[1]*s[0],g=[t[0],o,h,t[1],a,u,t[2],c,f],p=[n,s,[d,m,_]];for(let v=0;v<3;v++)for(let E=0;E<3;E++)i[v*3+E]=g[v*3]*p[0][E]+g[v*3+1]*p[1][E]+g[v*3+2]*p[2][E];return i}var Yc=class{constructor(t,e){this.k=t,this.h=e,this.J=i0(t),this.R=Array.from({length:fa},pa),this.P=Array.from({length:fa},sr),this.q=new Float32Array(da),this.lookX=0,this.lookY=0,this.blink=0,this.browY=0,this.browA=0,this.tail=[0,0],this.tv=[0,0],this.data=new Float32Array(fa*16+640),this.bones=[],this.first=!0,this.pole=[sr(),sr()],this.el=sr(),this.dir=sr(),this.dir2=sr(),this.tmp=sr()}skeleton(){let t=Array.from({length:fa},()=>new Pr),e=new wo(t,t.map(()=>new ie));return e.update=()=>{e.boneTexture&&(e.boneTexture.needsUpdate=!0)},this.sk=e,e}solve(t,e,n,s,r){let o=this.q,{R:a,P:c}=this,l=H,h=o[l.hx],u=o[l.hy],f=o[l.hz];gn(a[0],Zr(Fn,o[l.twist]*-.25),Es(Xc,o[l.lean]*.25)),gn(a[0],a[0],$r(rp,o[l.hroll])),c[0][0]=h,c[0][1]=u,c[0][2]=f,ir(a[0],0,.1,0,c[1],h,u,f),gn(a[1],a[0],Es(Fn,o[l.lean]*.4)),gn(a[1],a[1],Zr(Fn,o[l.twist]*.6)),ir(a[1],0,.1,0,c[2],...c[1]),gn(a[2],a[1],Es(Fn,o[l.lean]*.35)),gn(a[2],a[2],Zr(Fn,o[l.twist]*.65)),gn(a[2],a[2],$r(Fn,o[l.roll]-o[l.hroll])),ir(a[2],0,.145,0,c[3],...c[2]),gn(a[4],Zr(Fn,o[l.turn]+o[l.twist]*.7),Es(Xc,o[l.nod])),gn(a[4],a[4],$r(rp,o[l.tilt]));for(let y=0;y<9;y++)a[3][y]=a[2][y]*.6+a[4][y]*.4;ir(a[3],0,.04,0,c[4],...c[3]);for(let y=0;y<2;y++){let b=y?-1:1,S=y?8:5,x=y?3:0,M=ir(a[2],b*this.k,.088+o[l.shrug],0,c[S],...c[2]),A=o[l.lx+x],w=o[l.ly+x],D=o[l.lz+x],L=this.dir;L[0]=A-M[0],L[1]=w-M[1],L[2]=D-M[2];let I=Math.hypot(L[0],L[1],L[2]),T=en.ua+en.fa-.004;I>T&&(L[0]*=T/I,L[1]*=T/I,L[2]*=T/I,I=T),I=Math.max(I,.05);let P=this.dir2;P[0]=L[0]/I,P[1]=L[1]/I,P[2]=L[2]/I;let R=this.pole[y];R[0]=o[l.lpx+x],R[1]=o[l.lpy+x],R[2]=o[l.lpz+x];let N=R[0]*P[0]+R[1]*P[1]+R[2]*P[2];R[0]-=P[0]*N,R[1]-=P[1]*N,R[2]-=P[2]*N,Jr(R);let U=(en.ua**2+I*I-en.fa**2)/(2*I),O=Math.sqrt(Math.max(0,en.ua**2-U*U)),Y=c[S+1],Z=c[S+2];for(let $=0;$<3;$++)Y[$]=M[$]+P[$]*U+R[$]*O,Z[$]=M[$]+L[$];let V=Qi(b),W=[0,0,-1],k=this.tmp;for(let $=0;$<3;$++)k[$]=Y[$]-M[$];Jr(k),qc(a[S],k,R,V,W);for(let $=0;$<3;$++)k[$]=Z[$]-Y[$];Jr(k),qc(a[S+1],k,R,V,W);let J=o[l.ltw+y]*b,et=o[l.lwr+y],at=($,pt)=>{let Dt=Math.cos(pt),_t=Math.sin(pt),vt=V[0],Yt=V[1],it=V[2],dt=1-Dt;return $.set([Dt+vt*vt*dt,vt*Yt*dt-it*_t,vt*it*dt+Yt*_t,Yt*vt*dt+it*_t,Dt+Yt*Yt*dt,Yt*it*dt-vt*_t,it*vt*dt-Yt*_t,it*Yt*dt+vt*_t,Dt+it*it*dt]),$};gn(a[S+2],a[S+1],at(Fn,J)),gn(a[S+2],a[S+2],$r(Xc,b*et)),gn(a[S+1],a[S+1],at(Fn,J*.45))}for(let y=0;y<2;y++){let b=y?-1:1,S=y?14:11,x=y?3:0,M=ir(a[0],b*.072,-.015,0,c[S],...c[0]),A=this.dir;A[0]=o[l.flx+x]-M[0],A[1]=o[l.fly+x]-M[1],A[2]=o[l.flz+x]-M[2];let w=Math.hypot(A[0],A[1],A[2]),D=en.th+en.sh-.002;w>D&&(A[0]*=D/w,A[1]*=D/w,A[2]*=D/w,w=D);let L=this.dir2;L[0]=A[0]/w,L[1]=A[1]/w,L[2]=A[2]/w;let I=this.pole[y];I[0]=b*(.05+o[l.knee]),I[1]=.25,I[2]=1;let T=I[0]*L[0]+I[1]*L[1]+I[2]*L[2];I[0]-=L[0]*T,I[1]-=L[1]*T,I[2]-=L[2]*T,Jr(I);let P=(en.th**2+w*w-en.sh**2)/(2*w),R=Math.sqrt(Math.max(0,en.th**2-P*P)),N=c[S+1],U=c[S+2];for(let V=0;V<3;V++)N[V]=M[V]+L[V]*P+I[V]*R,U[V]=M[V]+A[V];let O=[0,-1,0],Y=[0,0,1],Z=this.tmp;for(let V=0;V<3;V++)Z[V]=N[V]-M[V];Jr(Z),qc(a[S],Z,I,O,Y);for(let V=0;V<3;V++)Z[V]=U[V]-N[V];Jr(Z),qc(a[S+1],Z,I,O,Y),gn(a[S+2],Zr(Fn,b*o[l.toe]),Es(Xc,o[l.flp+y]))}let d=this.J,m=d[4],_=(y,b=0)=>ir(a[4],d[y][0]-m[0],d[y][1]-m[1]+b,d[y][2]-m[2],c[y],...c[4]);for(let y=0;y<2;y++)_(17+y),gn(a[17+y],a[4],Zr(Fn,this.lookX)),gn(a[17+y],a[17+y],Es(Fn,this.lookY)),_(19+y),gn(a[19+y],a[4],Es(Fn,this.blink*.98+this.lookY*.55)),_(21+y,this.browY),gn(a[21+y],a[4],$r(Fn,(y?-1:1)*this.browA));{let y=Math.min(.05,r),b=this.pf||[t,n,s],S=(t-b[0])/Math.max(.001,r),x=(n-b[1])/Math.max(.001,r);this.pf=[t,n,s];let M=Math.max(-2,Math.min(2,S*Math.sin(s)+x*Math.cos(s))),A=M*.16+Math.sin(this.ph=(this.ph||0)+y*(2+Math.abs(M)*5))*.05*(.3+Math.abs(M)),w=Math.cos(this.ph*.5)*.09*Math.min(1,Math.abs(M));this.tail[0]+=(A-this.tail[0])*Math.min(1,y*7),this.tail[1]+=(w-this.tail[1])*Math.min(1,y*7),_(23),gn(a[23],a[4],Es(Fn,this.tail[0]-o[l.nod]*.6)),gn(a[23],a[23],$r(Fn,this.tail[1]))}let g=Math.cos(s),p=Math.sin(s),v=this.h,E=this.sk.boneMatrices;for(let y=0;y<fa;y++){let b=a[y],S=c[y],x=d[y],M=[g*b[0]+p*b[6],g*b[1]+p*b[7],g*b[2]+p*b[8],b[3],b[4],b[5],-p*b[0]+g*b[6],-p*b[1]+g*b[7],-p*b[2]+g*b[8]],A=(g*S[0]+p*S[2])*v+t,w=S[1]*v+e,D=(-p*S[0]+g*S[2])*v+n,L=y*16;E[L]=M[0]*v,E[L+1]=M[3]*v,E[L+2]=M[6]*v,E[L+3]=0,E[L+4]=M[1]*v,E[L+5]=M[4]*v,E[L+6]=M[7]*v,E[L+7]=0,E[L+8]=M[2]*v,E[L+9]=M[5]*v,E[L+10]=M[8]*v,E[L+11]=0,E[L+12]=A-(M[0]*x[0]+M[1]*x[1]+M[2]*x[2])*v,E[L+13]=w-(M[3]*x[0]+M[4]*x[1]+M[5]*x[2])*v,E[L+14]=D-(M[6]*x[0]+M[7]*x[1]+M[8]*x[2])*v,E[L+15]=1}}matrix(t,e){let n=this.sk.boneMatrices,s=t*16;return e.fromArray(n,s)}};var op=new Map,As=i=>{if(i.isColor)return i;let t=op.get(i);return t||op.set(i,t=new Rt(i)),t},Qt=(i,t,e)=>As(i).clone().lerp(As(t),Math.max(0,Math.min(1,e))),oe=(i,t)=>As(i).clone().multiplyScalar(t),Le=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ht=(i,t,e)=>(e=Le((e-i)/(t-i)),e*e*(3-2*e)),$t=(i,t,e)=>i+(t-i)*e,He=(i,t)=>Math.exp(-i*i/(2*t*t));var we=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Vn=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Wn=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ap=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Te=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},ma=i=>t=>{if(t<=i[0][0])return i[0].slice(1);let e=i.length;if(t>=i[e-1][0])return i[e-1].slice(1);let n=0;for(;t>i[n+1][0];)n++;let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(e-1,n+2)],c=o[0]-r[0],l=(t-r[0])/c,h=[];for(let u=1;u<r.length;u++){let f=o[0]===s[0]?0:(o[u]-s[u])/(o[0]-s[0])*c,d=a[0]===r[0]?0:(a[u]-r[u])/(a[0]-r[0])*c,m=l*l,_=m*l;h.push((2*_-3*m+1)*r[u]+(_-2*m+l)*f+(-2*_+3*m)*o[u]+(_-m)*d)}return h},Qy={plain:0,skin:1,cloth:2,hair:3,denim:4,knit:5,plaid:6,eye:7,lamp:8},ws=1,s0=i=>{ws=i},lp=["open","smile","frown","round"],Zc=class{constructor(){this.pos=[],this.nor=[],this.col=[],this.mat=[],this.si=[],this.sw=[],this.ix=[],this.mor=[],this.w=4,this.m=[.8,0],this.n=0}as(t,e){return this.m=[e??{skin:.52,cloth:.92,hair:.62,denim:.95,knit:1,plaid:.92,plain:.6,eye:.08,lamp:.5}[t],Qy[t]],this}grid(t,e,n,s={}){if(s.wrap&&t>17&&(t=Math.round(t*.8)),ws<1&&!s.raw){if(n.length<3)t=Math.max(Math.min(t,5),Math.round(t*ws)),e=Math.max(Math.min(e,3),Math.round(e*ws));else if(t=Math.max(Math.min(t,7),Math.round(t*Math.max(ws,.42))),e>11){let p=[],v=e,E=n;for(let y=0;y<=v;y++)(y<3||y>v-3||y%2===0)&&p.push(y);e=p.length-1,n=(y,b,S,x)=>E(y,p[x]/v,S,p[x])}}let r=[],o=[],a=[],c=this.n,l=s.wrap?t:t+1;for(let p=0;p<=e;p++)for(let v=0;v<l;v++){let E=n(v/t,p/e,v,p);r.push([E[0],E[1],E[2]]),o.push(As(E[3])),a.push(E[4]??this.w)}let h=[];for(let p=0;p<e;p++)for(let v=0;v<t;v++){let E=p*l+v,y=p*l+(v+1)%l,b=E+l,S=y+l;h.push([E,y,S],[E,S,b])}let u=s.about||r.reduce((p,v)=>we(p,v,1/r.length),[0,0,0]),f=h.map(p=>Wn(Vn(r[p[1]],r[p[0]]),Vn(r[p[2]],r[p[0]]))),d=0;h.forEach((p,v)=>{d+=ap(f[v],Vn(r[p[0]],u))});let m=(d<0?-1:1)*(s.flip?-1:1),_=r.map(()=>[0,0,0]);h.forEach((p,v)=>{for(let E of p)_[E][0]+=f[v][0]*m,_[E][1]+=f[v][1]*m,_[E][2]+=f[v][2]*m});let g=new Map;s.sharp||r.forEach((p,v)=>{let E=`${Math.round(p[0]*2e4)},${Math.round(p[1]*2e4)},${Math.round(p[2]*2e4)}`,y=g.get(E);y?(y.n=we(y.n,_[v]),y.l.push(v)):g.set(E,{n:_[v],l:[v]})});for(let p of g.values())if(p.l.length>1)for(let v of p.l)_[v]=p.n;r.forEach((p,v)=>{let E=Math.hypot(..._[v])>1e-12?Te(_[v]):Te(Vn(p,u));this.pos.push(...p),this.nor.push(...E),this.col.push(o[v].r,o[v].g,o[v].b),this.mat.push(...this.m),this.#t(a[v])});for(let p of h){let[v,E]=m>0?[p[1],p[2]]:[p[2],p[1]];this.ix.push(c+p[0],c+v,c+E)}if(s.morph)for(let[p,v]of Object.entries(s.morph)){let E=[];for(let y=0;y<=e;y++)for(let b=0;b<l;b++){let S=v(b/t,y/e,b,y),x=r[y*l+b];E.push(S[0]-x[0],S[1]-x[1],S[2]-x[2])}this.mor.push([lp.indexOf(p),c,E])}return this.n+=r.length,this}#t(t){let e=typeof t=="number"?[[t,1]]:t.filter(s=>s[1]>.001).slice(0,4),n=0;for(let s of e)n+=s[1];for(let s=0;s<4;s++)this.si.push(e[s]?.[0]??0),this.sw.push((e[s]?.[1]??0)/n)}ball(t,e,n,s={}){let r=s.basis||[[1,0,0],[0,1,0],[0,0,1]],o=Math.max(5,Math.round((s.nu||12)*.84)),a=Math.max(4,Math.round((s.nv||8)*.82)),c=s.p||1,l=h=>Math.sign(h)*Math.abs(h)**c;return this.grid(o,a,(h,u)=>{let f=h*Math.PI*2,d=(u-.5)*Math.PI,m=e[0]*l(Math.cos(d))*l(Math.sin(f)),_=e[1]*l(Math.sin(d)),g=e[2]*l(Math.cos(d))*l(Math.cos(f)),p=s.bump?1+s.bump(f,d):1;return[t[0]+(r[0][0]*m+r[1][0]*_+r[2][0]*g)*p,t[1]+(r[0][1]*m+r[1][1]*_+r[2][1]*g)*p,t[2]+(r[0][2]*m+r[1][2]*_+r[2][2]*g)*p,typeof n=="function"?n(f,d):n,s.w]},{wrap:!0,about:t})}tube(t,e,n,s,r={}){let o=ws<1?Math.max(.5,ws):1,a=Math.max(3,Math.round((r.n||t.length*3)*.7*o)),c=Math.max(ws<1?4:5,Math.round((r.nu||8)*.8*o)),l=t.map((d,m)=>[m/(t.length-1),...d]),h=ma(l),u=[];for(let d=0;d<=a;d++){let m=d/a,_=h(m),g=h(Math.max(0,m-.02)),p=h(Math.min(1,m+.02)),v=Te(Vn(p,g)),E=r.up?r.up(_,m):[0,0,1];E=Te(we(E,v,-ap(E,v))),(!isFinite(E[0])||Math.hypot(...E)<.5)&&(E=[1,0,0]),u.push({p:_,U:E,B:Wn(v,E),t:m})}let f=n||e;return this.grid(c,a,(d,m,_,g)=>{let p=u[g],v=d*Math.PI*2,E=e(p.t),y=f(p.t),b=we(we(p.p,p.B,Math.sin(v)*E),p.U,Math.cos(v)*y);return[...b,typeof s=="function"?s(p.t,v):s,typeof r.w=="function"?r.w(b,p.t):r.w]},{wrap:!0,about:r.about,raw:!0})}geometry(){let t=new Re,e=(n,s)=>new se(n,s);return t.setAttribute("position",e(this.pos,3)),t.setAttribute("normal",e(this.nor,3)),t.setAttribute("color",e(this.col,3)),t.setAttribute("aMat",e(this.mat,2)),t.setAttribute("aRest",e(this.pos,3)),t.setAttribute("skinIndex",new Zi(this.si,4)),t.setAttribute("skinWeight",e(this.sw,4)),t.setIndex(this.ix),t.morphTargetsRelative=!0,t.morphAttributes.position=lp.map((n,s)=>{let r=new Float32Array(this.pos.length);for(let[o,a,c]of this.mor)o===s&&r.set(c,a*3);return new Qe(r,3)}),t.boundingSphere=new On(new z(0,.8,0),60),t}};var t2=Math.PI,ke=t2/180,[e2,n2,i2]=Bn,ts=i=>Math.atan2(Math.sin(i),Math.cos(i));function on(i,t,e=0,n={}){let s=Math.cos(t),r=Math.sin(i)*s,o=Math.sin(t),a=Math.cos(i)*s,c=Math.abs(ts(i)),l=Ht(.05,-1,o),h=Ht(1.6,.5,c),u=.213*r*(1-(n.jaw??.15)*l*l-.03*Ht(.3,1,o)),f=(o<0?.212:.224)*o,d=.204*a*(1-.08*l*h)-.006*l,m=0;m+=.02*He(c-43*ke,19*ke)*He(t+25*ke,15*ke),m+=.012*He(c,15*ke)*He(t+55*ke,11*ke),m-=.013*He(c-25*ke,13*ke)*He(t+1*ke,11*ke),m+=.005*He(c-20*ke,15*ke)*He(t-17*ke,7*ke);let _=n.nose??1;return m+=.031*_*He(c,5.6*ke)*He(t+11.5*ke,5.2*ke)+.012*_*He(c,4.4*ke)*He(t-0,9*ke)+.009*_*He(c-6.4*ke,3.2*ke)*He(t+13*ke,3.4*ke),m+=.004*He(c,14*ke)*He(t+28*ke,7*ke),m+=e,[e2+u+r*m,n2+f+o*m,i2+d+a*m]}var Oi=Math.PI,Xe=Oi/180,[,s2]=Bn,cp=ma([[0,33],[28,35],[50,31],[66,14],[78,-6],[88,-4],[100,14],[118,-8],[140,-33],[180,-39]]);function hp(i,t,e,n,s){i.as("hair").w=At.head;let r=(f=.5)=>{let d=$t(.7,1.42,Le(f)),m=As(s).clone().multiplyScalar(d),_=.004*Le(f);return m.r+=_,m.g+=_,m.b+=_,m},o=t.hair,a=(f,d={})=>{let m=d.line||cp,_=d.clump??13,g=d.amp??.006;i.grid(64,22,(p,v,E,y)=>{let b=p*Oi*2,S=Math.abs(ts(b))/Xe,x=m(S)[0]*Xe+(d.side?d.side(ts(b)/Xe)*Xe:0);if(y===22)return[...on(b,x-2*Xe,-.02),oe(s,.6)];let M=v*22/21,A=$t(90*Xe,x,M),w=Ht(1,.8,M),D=(typeof f=="function"?f(S,M,ts(b)/Xe):f)*$t(d.edge??.45,1,w)+g*Math.abs(Math.sin(_*.5*(ts(b-(d.part||0))+M*(d.swirl??.35))))*Ht(.08,.35,M)*$t(1,.6,M);return[...on(b,A,D+.004),Qt(r(.25+.6*(1-M)),r(.9),.35*Math.abs(Math.sin(_*.5*(b+M*.35))))]},{wrap:!0,about:Bn})},c=(f,d,m={})=>{let g=m.th??.026,p=m.top??30,v=(E,y,b)=>{let S=p*Xe;if(y<.3)return on(E,$t(S,0,y/.3),b);let x=(y-.3)/.7,M=on(E,0,b),A=typeof d=="function"?d(E/Xe):d,w=$t(M[1],A,x),D=1+(m.flare?m.flare(x,E/Xe):0),L=(m.wave||0)*Math.sin(x*9+E*3)*x,I=(Math.hypot(M[0],M[2])+L)/Math.hypot(M[0],M[2]);return[M[0]*D*I,w,M[2]*D*I]};i.grid(38,37,(E,y,b,S)=>{let x=$t(f,360-f,E)*Xe,M=Math.min(E,1-E)*38,A=Ht(0,4,M),w=S>18,D=w?1-(S-18-1)/18:S/18,L=.0065*Math.abs(Math.sin(x*(m.n||9)+D*1.2)),I=.012+(w?0:(.004+g*A*Ht(0,.24,D))*(1-.35*Ht(.75,1,D))+L*A),T=v(x,D,I),P=r(Le(.75-D*.45+.35*Math.abs(Math.sin(x*(m.n||9)+D*1.2))));return[...T,t.tip?Qt(P,t.tip,Ht(.62,.9,D)):P,D>.6&&m.body?[[At.head,1-Ht(.6,1,D)*.55],[At.chest,Ht(.6,1,D)*.55]]:At.head]},{about:[0,s2,0]})},l=(f,d,m=.012,_=.5,g={})=>i.tube(f.map(p=>on(p[0]*Xe,p[1]*Xe,p[2])),p=>d*Math.pow(Math.sin(Oi*Le(.16+p*.84)),.8)+6e-4,p=>m*Math.pow(Math.sin(Oi*Le(.2+p*.8)),.8)+4e-4,(p,v)=>r(Le(_+.35*Math.cos(v)-.18*p)),{n:g.n||14,nu:10,up:p=>Te(Vn(p,Bn)),...g}),h=(f,d,m,_=.5,g={})=>i.tube(f,p=>d*Math.pow(Math.sin(Oi*Le(.18+p*.82)),.75)+6e-4,p=>m*Math.pow(Math.sin(Oi*Le(.2+p*.8)),.75)+4e-4,(p,v)=>{let E=r(Le(_+.35*Math.cos(v)-.15*p));return g.tip?Qt(E,g.tip,Ht(.55,.9,p)):E},{n:16,nu:10,up:p=>Te(Vn(p,Bn)),...g}),u=(f,d,m,_,g,p,v={})=>{for(let E=0;E<f;E++){let y=f===1?.5:E/(f-1),b=$t(d,m,y),S=(v.sweep||0)+(e()-.5)*3,x=g+(v.arc||0)*Math.abs(y-.5)*2+(e()-.5)*3;l([[b*.55+(v.root||0),_,.018],[b*.85+S*.3,$t(_,x,.45),.034],[b+S*.7,$t(_,x,.8),.026],[b+S,x,.013]],p,v.h||.012,.35+.5*e())}};switch(o){case"swept":a((f,d)=>.02+.014*Ht(110,40,f)*(1-d),{swirl:.7,clump:17});for(let f=0;f<9;f++){let d=f/8;l([[26-d*4,36+d*26,.014],[14-d*14,50+d*14,.05-d*.01],[-14-d*10,52+d*10,.055-d*.014],[-42-d*8,42+d*10,.026],[-60-d*10,28+d*8,.014]],.026,.016,.45+.4*e())}for(let f=0;f<4;f++)l([[28+f*3,38+f*9,.013],[46+f*3,38+f*6,.028],[62+f*2,24+f*6,.018],[72,8+f*5,.01]],.022,.012,.5);break;case"curly":a(.024,{amp:0});for(let f=0;f<120;f++){let d=(f+.5)/120,m=1-d*1.15,_=Math.asin(Le(m,-.99,.99))/Xe,g=f*137.508%360,p=Math.abs(ts(g*Xe))/Xe;if(_<cp(p)[0]+3)continue;let v=.027+e()*.014,E=on(g*Xe,_*Xe,.022+e()*.022);i.ball(E,[v,v*.92,v],(y,b)=>r(Le(.45+.4*Math.sin(b)+.2*Math.sin(y*2+f))),{nu:9,nv:6,bump:(y,b)=>.09*Math.sin(y*2+b*4+f)})}for(let f=0;f<11;f++){let d=-44+f*8.6,m=on(d*Xe,(31+e()*7)*Xe,.024+e()*.01);i.ball(m,[.027,.026,.024],(_,g)=>r(Le(.5+.4*Math.sin(g))),{nu:9,nv:6,bump:(_,g)=>.1*Math.sin(_*2+g*4+f)})}break;case"messy":a(.03,{clump:11,amp:.012});for(let f=0;f<30;f++){let d=e()*360-180,m=40+e()*42,_=d+(e()-.5)*70;Math.abs(d)<40&&m<50||l([[d,m,.018],[(d+_)/2,m-9,.052],[_,m-20,.056+e()*.02]],.026,.015,.35+e()*.5,{n:10})}u(8,-46,46,60,24,.026,{sweep:9,arc:-3,h:.015});for(let f of[1,-1])l([[f*50,40,.02],[f*66,18,.03],[f*74,-2,.02],[f*76,-14,.01]],.024,.012,.5);break;case"pony":case"highpony":{let f=o==="highpony";a(.016,{clump:26,amp:.004,swirl:0});let d=f?1.385:1.27,m=f?-.155:-.215;i.as("cloth"),i.ball([0,d,m-.012],[.032,.032,.026],f?"#F2C14A":"#F4F0E4",{nu:12,nv:8}),i.as("hair").w=At.tail;for(let _=0;_<9;_++){let g=_/9*Oi*2,p=_===0?0:.026,v=f?.34:.27;h([[Math.sin(g)*p*.5,d+Math.cos(g)*p*.4,m-.015],[Math.sin(g)*p*1.6,d+.028+Math.cos(g)*p,m-.075],[Math.sin(g)*p*1.9,d-v*.36,m-(f?.13:.1)-Math.cos(g)*p],[Math.sin(g)*p*1.6,d-v*.75,m-(f?.115:.085)-Math.cos(g)*p*.8],[Math.sin(g)*p*.7,d-v,m-(f?.075:.055)]],.03,.026,.3+e()*.5,{up:()=>[0,0,-1]})}if(i.w=At.head,f){for(let _ of[1,-1])l([[_*12,48,.014],[_*36,40,.028],[_*56,18,.024],[_*62,-8,.02],[_*59,-28,.016]],.014,.01,.6);l([[4,52,.014],[20,44,.04],[36,28,.03],[44,18,.014]],.02,.012,.6)}else u(6,8,-48,58,22,.024,{root:14,sweep:-8,arc:-4}),l([[18,56,.016],[38,42,.03],[54,18,.024],[60,-8,.018]],.022,.012,.55)}break;case"knot":a((f,d)=>.012+.014*Ht(70,40,f)+.012*(1-d),{clump:24,amp:.005,swirl:0});for(let f=0;f<9;f++)l([[-40+f*10,38+4*Math.sin(f),.012],[-34+f*8.5,56,.032],[-26+f*6.5,74,.026]],.024,.012,.4+.4*e(),{n:10});{let f=[0,1.452,-.075];for(let d=0;d<6;d++){let m=d/6*Oi*2;i.ball(we(f,[Math.sin(m)*.028,Math.cos(m*2)*.008,Math.cos(m)*.028]),[.038,.034,.038],(_,g)=>r(Le(.5+.4*Math.sin(g)+.15*Math.sin(_*3))),{nu:10,nv:7})}i.ball(we(f,[0,.02,0]),[.04,.032,.04],r(.7),{}),i.as("cloth"),i.ball([0,1.422,-.07],[.04,.012,.04],"#2F4E57",{}),i.as("hair")}break;case"buns":a(.024,{clump:17});for(let f of[1,-1]){let d=[f*.165,1.41,-.045];i.ball(d,[.07,.066,.066],(m,_)=>r(Le(.45+.35*Math.sin(_)+.22*Math.sin(m*3+_*4))),{nu:18,nv:12,bump:(m,_)=>.045*Math.sin(m*3+_*5)}),i.as("cloth"),i.ball([f*.135,1.375,-.037],[.034,.03,.036],"#F6C445",{nu:12,nv:8}),i.as("hair")}u(8,-46,46,62,18,.026,{arc:-3});for(let f of[1,-1])l([[f*34,52,.018],[f*54,32,.03],[f*64,4,.026],[f*66,-20,.022],[f*60,-36,.012]],.02,.012,.6);break;case"straight":a(.024,{clump:22,amp:.004}),c(66,f=>.735-.05*Math.sin((f-66)/228*Oi)+.012*Math.sin(f*.35),{th:.028,top:36,body:1,n:14,wave:.006,flare:f=>.03*Math.sin(f*Oi)-.13*f*f}),u(10,-46,46,66,17.5,.024,{arc:-2});for(let f of[1,-1])h([on(f*56*Xe,34*Xe,.028),on(f*65*Xe,0,.034),on(f*66*Xe,-30*Xe,.034),[f*.17,.92,.095],[f*.165,.76,.1]],.03,.017,.55,{tip:t.tip,w:d=>d[1]<1?[[At.head,.6],[At.chest,.4]]:At.head});break;case"parted":a(.022,{clump:24,amp:.004,part:.5});for(let f=0;f<8;f++){let d=f/7;l([[30,38+d*34,.012],[14-d*4,46+d*24,.042],[-14-d*6,44+d*22,.042],[-38-d*10,34+d*16,.022],[-54-d*12,22+d*10,.012]],.024,.013,.45+.3*e())}for(let f=0;f<4;f++)l([[32,40+f*9,.011],[48,36+f*7,.022],[64,20+f*5,.014]],.02,.01,.5,{n:9});break}}var r2=Math.PI,r0=i=>Qt(i,"#E8545A",.4);function up(i,t,e){for(let n of[0,1]){let s=n?-1:1,r=Qi(s),o=e[7+n*3],a=Wn([0,0,1],r).map(u=>u*-s),c=n?At.haR:At.haL,l=[[0,0,1],r,a],h=(u,f,d)=>we(we(we(o,r,u),[0,0,1],f),a,d);i.as("skin").w=c,i.ball(h(.03,.001,.001),[.031,.038,.017],()=>Qt(t.skin,r0(t.skin),.2),{basis:l,p:.86,nu:14,nv:10,w:c}),i.ball(h(-.002,0,0),[.026,.022,.021],t.skin,{basis:l,w:[[c,.6],[c-1,.4]]}),[[-.021,.03,.0088],[-.0075,.0365,.0094],[.0075,.036,.0094],[.021,.031,.0088]].forEach(([u,f,d])=>i.tube([h(.05,u,.001),h(.056+f*.5,u*1.08,.004),h(.055+f,u*1.1,.0125)],m=>d*(m>.8?Math.sqrt(Math.max(.02,1-((m-.8)/.2)**2)):1),null,m=>Qt(t.skin,r0(t.skin),.15+.4*Ht(.7,1,m)),{n:10,nu:8,up:()=>a,w:c})),i.tube([h(.014,.02,.004),h(.03,.039,.01),h(.049,.044,.017)],u=>.0104*(u>.8?Math.sqrt(Math.max(.02,1-((u-.8)/.2)**2)):1),null,u=>Qt(t.skin,r0(t.skin),.15+.4*Ht(.7,1,u)),{n:10,nu:8,up:()=>a,w:c})}}function fp(i,t){for(let e of[0,1]){let n=e?-1:1,s=n*.075,r=e?At.ftR:At.ftL,o=t.c4,a=t.shoe;i.w=r;let c=a==="sneaker"?"#FBFAF5":a==="boot"?"#3A2C22":oe(o,.55);if(i.as("plain",.7),i.ball([s,.015,.028],[.049,.016,.092],c,{p:.55,nu:22,nv:8}),i.as(a==="sneaker"?"cloth":"plain",a==="loafer"?.35:a==="boot"?.6:void 0),i.grid(24,16,(l,h)=>{let u=l*r2*2,f=h,d=$t(.018,a==="boot"?.125:.092,f),m=Ht(.15,1,f),_=$t(.112,.036,Math.pow(m,.72)),g=$t(-.056,-.043,m),p=$t(.046,.041,m),v=(_+g)/2,E=(_-g)/2,y=Math.cos(u),b=Math.sin(u);return[s+Math.sign(b)*Math.abs(b)**.85*p,d,v+Math.sign(y)*Math.abs(y)**.9*E,a==="sneaker"&&y>.45&&d<.05?Qt(o,"#fff",.35):o]},{wrap:!0,about:[s,.05,.02]}),i.ball([s,a==="boot"?.122:.09,-.003],[.04,.012,.039],a==="boot"?Qt(o,"#fff",.15):oe(o,.8),{nu:16,nv:6}),a!=="loafer"){i.as("cloth");for(let l=0;l<3;l++){let h=.062+l*.014,u=.083-l*.016;i.tube([[s-.019,h-.003,u-.004],[s,h+.004,u+.003],[s+.019,h-.003,u-.004]],()=>.0036,null,a==="boot"?"#E9DDBE":"#FFFFFF",{n:6,nu:6,up:()=>[0,1,.4]})}}else i.tube([[s-.036,.055,.052],[s,.071,.062],[s+.036,.055,.052]],()=>.009,()=>.004,oe(o,.8),{n:8,nu:6,up:()=>[0,1,.5]})}}var xn=Math.PI,Ne=xn/180;function dp(i,t,e,n,s,r,o){let a=ma(n?[[.53,.118,.1],[.575,.132,.108],[.62,.126,.1],[.685,.108,.086],[.76,.117,.094],[.82,.127,.106],[.87,.13,.1],[.905,.122,.086],[.93,.094,.07],[.95,.064,.056],[.97,.05,.05]]:[[.53,.118,.1],[.575,.128,.104],[.62,.126,.1],[.685,.123,.097],[.76,.132,.102],[.82,.143,.106],[.87,.147,.1],[.905,.136,.088],[.93,.104,.074],[.95,.072,.062],[.97,.056,.056]]),c=P=>$t(1,s,Ht(.93,.8,P)),l=P=>Math.max(0,s-1.04)*.55*He(P-.7,.07),h=P=>{let R=Ht(.64,.74,P),N=Ht(.75,.86,P);return[[At.hips,1-R],[At.spine,R*(1-N)],[At.chest,R*N]]},u=(P,R,N=0)=>{let[U,O]=a(R),Y=c(R),Z=Math.cos(P),V=.86,W=k=>Math.sign(k)*Math.pow(Math.abs(k),V);return[W(Math.sin(P))*(U*Y+N),R,W(Z)*(O*Y+N+(Z>0?l(R):0))-.004]},f=(P,R,N,U,O={})=>{let Y=O.ny||20,Z=O.ys||Array.from({length:Y+1},(k,J)=>$t(P,R,J/Y)),V=[[Z[0]+.012,N-.012],[Z[0],N-.004],...Z.map(k=>[k,N+(O.off?O.off(k):0)]),[Z[Z.length-1]+.001,N-.012]],W=O.gap||0;if(i.grid(O.nu||36,V.length-1,(k,J,et,at)=>{let[$,pt]=V[at],Dt=typeof W=="function"?W($):W,_t=Dt?$t(Dt,xn*2-Dt,k):k*xn*2,vt=O.pleat?O.pleat(_t,$):0;return[...u(_t,$,pt+vt),typeof U=="function"?U(_t,$,at):U,O.w?O.w($,_t):h($)]},{wrap:!O.gap,about:[0,.75,0]}),O.gap)for(let k of[1,-1])i.tube(Z.filter((J,et)=>et%2===0||et===Z.length-1).map(J=>u(k*(typeof W=="function"?W(J):W),J,N-.001)),()=>.0075,()=>.007,typeof U=="function"?J=>U(0,$t(Z[0],Z[Z.length-1],J),0):U,{n:20,nu:7,w:J=>h(J[1]),up:J=>Te([J[0],0,J[2]])})},d=(P,R,N,U,O)=>i.grid(36,8,(Y,Z)=>{let V=Y*xn*2,W=Z*xn*2;return[...u(V,P+Math.cos(W)*U,R+Math.sin(W)*N),O,h(P)]},{wrap:!0}),m=(P,R,N,U,O,Y={})=>i.tube(P.map(Z=>u(Z[0]*Ne,Z[1],U+(Z[2]||0))),typeof R=="function"?R:()=>R,typeof N=="function"?N:()=>N,O,{n:Y.n||P.length*4,nu:Y.nu||8,w:Z=>h(Z[1]),up:Z=>Te([Z[0],.05,Z[2]]),...Y}),_=(P,R,N,U,O)=>i.ball(u(P*Ne,R,N),[U,U,U*.6],O,{nu:9,nv:6,w:h(R)}),g=(P,R)=>{let N=P?At.uaR:At.uaL,U=N+1,O=Ht(.4,.62,R),Y=Ht(.17,-.09,R);return[[At.chest,Y],[N,(1-O)*(1-Y)],[U,O]]},p=(P,R,N,U,O,Y={})=>{let Z=P?-1:1,V=Qi(Z),W=o[5+P*3],k=en.ua+en.fa,J=Wn(V,[0,0,1]),et=Y.n||16,at=[[R,.05],...Array.from({length:et+1},($,pt)=>{let Dt=$t(R,N,pt/et);return[Dt,R<0?Math.sqrt(Le(1-Math.pow(Le((.06-Dt)/(.06-R)),2)*.97)):1]}),[N+.002,.86],[N-.02,.6],[N-.02,.1]];i.grid(18,at.length-1,($,pt,Dt,_t)=>{let[vt,Yt]=at[_t],it=$*xn*2,dt=U(Le((vt-R)/(N-R)),vt)*Yt*(Y.fold?1+.045*Math.sin(vt*60)*Ht(.35,.5,vt)*Ht(.75,.6,vt)+.04*Math.sin(vt*75)*Ht(.78,.95,vt):1),mt=we(W,V,vt*k);return[...we(we(mt,J,Math.cos(it)*dt),[0,0,1],Math.sin(it)*dt*.96),typeof O=="function"?O(vt,it,_t):O,g(P,vt)]},{wrap:!0})},v=(P,R,N,U,O)=>{let Y=P?-1:1,Z=Qi(Y),V=Wn(Z,[0,0,1]),W=we(o[5+P*3],Z,R*(en.ua+en.fa));i.grid(18,8,(k,J)=>{let et=k*xn*2,at=J*xn*2,$=N+Math.sin(at)*.006,pt=Math.cos(at)*U;return[...we(we(we(W,Z,pt),V,Math.cos(et)*$),[0,0,1],Math.sin(et)*$),O,g(P,R)]},{wrap:!0})},E=$t(1,s,.6)*(n?.86:1),y=P=>{i.as("skin");for(let R of[0,1])p(R,P,1.03,(N,U)=>E*$t(.042,.031,Ht(.2,1,U))*(1-.5*Ht(.99,1.03,U)),t.skin,{n:20})},b=(P,R,N,U,O,Y={})=>{i.as(P);for(let Z of[0,1])p(Z,-.12,U,(V,W)=>E*$t(R,N,Ht(0,.95,W))*(W<.05?$t(.86,1,Ht(-.12,.05,W)):1),O,{fold:!0,n:17,...Y})},S=(P,R,N,U,O,Y={})=>{i.as(P),i.w=At.hips;{let Z=[[.672,.86],[.668,1],[.64,1],[.61,1],[.585,1],[.565,.985],[.548,.93],[.532,.8],[.52,.58],[.512,.3],[.51,.02]];i.grid(36,Z.length-1,(V,W,k,J)=>{let[et,at]=Z[J],$=V*xn*2,pt=u($,Math.max(.545,et),Y.po??.0065),Dt=Ht(.61,.54,et)*.6,_t=Le(.5+Math.sin($)*1.2);return[pt[0]*at,et,pt[2]*at,Y.pel||O,[[At.hips,1-Dt],[At.thL,Dt*_t],[At.thR,Dt*(1-_t)]]]},{wrap:!0})}for(let Z of[0,1]){let V=Z?-1:1,W=V*.067,k=16,J=[[.606,.1],...Array.from({length:k+1},(et,at)=>{let $=$t(.605,U,at/k);return[$,Math.sqrt(Le(1-Math.pow(Le(($-.55)/.06),2)*.9))]}),[U+.004,.86],[U+.03,.75]];i.grid(20,J.length-1,(et,at,$,pt)=>{let[Dt,_t]=J[pt],vt=et*xn*2,Yt=Ht(.6,U,Dt),it=$t(R*$t(1,s,.8),N,Yt)*_t;it*=1+.035*Math.sin(Dt*120)*Ht(.42,.33,Dt)*Ht(.22,.3,Dt)+(Y.bunch?.05*Math.sin(Dt*170)*Ht(.2,.1,Dt):0);let dt=Ht(.37,.27,Dt);return[W+V*.008*Yt+Math.sin(vt)*it,Dt,Math.cos(vt)*it*1.04,typeof O=="function"?O(vt,Dt):O,[[At.hips,.45*Ht(.55,.61,Dt)],[Z?At.thR:At.thL,(1-dt)*(1-.45*Ht(.55,.61,Dt))],[Z?At.shR:At.shL,dt]]]},{wrap:!0}),Y.cuff&&i.grid(20,8,(et,at)=>{let $=et*xn*2,pt=at*xn*2,Dt=N+.004+Math.sin(pt)*.006,_t=U+.018+Math.cos(pt)*.02;return[W+V*.008+Math.sin($)*Dt,_t,Math.cos($)*Dt*1.04,Y.cuff,Z?At.shR:At.shL]},{wrap:!0}),Y.pocket&&i.ball([W+V*(R*.93),.45,0],[.012,.045,.036],oe(O,.88),{p:.6,w:Z?At.thR:At.thL})}i.w=At.hips},x=t.c3;t.leg==="trouser"&&S("cloth",.076,.052,.082,x),t.leg==="jean"&&S("denim",.076,.056,.1,x,{cuff:Qt(x,"#fff",.35)}),t.leg==="jogger"&&S("cloth",.08,.048,.105,x,{bunch:1,cuff:oe(x,.8)}),t.leg==="cargo"&&S("cloth",.082,.058,.088,x,{pocket:1}),["skirt","legging","short"].includes(t.leg)&&S(t.leg==="short"?"skin":"cloth",.064,.038,.075,t.leg==="legging"?"#3A3540":t.leg==="short"?t.skin:Qt(oe(x,.3),"#2A2328",.6),{pel:t.leg==="short"?x:void 0,po:t.leg==="short"?.0065:.001});let M=(P,R,N,U,O,Y)=>{i.as(U);let Z=14;i.grid(48,Z+2,(V,W,k,J)=>{let et=V*xn*2,at=J>Z,$=at?1:J/Z,pt=$t(P,R,$)+(J===Z+1?.004:J===Z+2?.05:0),Dt=u(et,Math.max(.575,pt),.0065),_t=1+N*Math.pow($,1.1)+.03*Math.sin(et*Y)*$-(J===Z+2?.1:0),vt=Ht(-.05,.5,$)*(.8+.19*Ht(-.06,.06,Dt[2])),Yt=Le(.5+Dt[0]*9);return[Dt[0]*_t,pt,Dt[2]*_t,typeof O=="function"?O(et,pt):Qt(O,oe(O,.8),.5+.5*Math.sin(et*Y+xn)),[[At.hips,1-vt],[At.thL,vt*Yt],[At.thR,vt*(1-Yt)]]]},{wrap:!0,about:[0,.55,0]})};t.leg==="skirt"&&M(.67,.385,.42,"cloth",x,14);let A=t.c1,w=t.c2,D=(P,R,N,U,O=.008)=>d(P,N,O,R,U),L=(P,R=.006)=>{for(let N of[1,-1])i.grid(12,6,(U,O)=>{let Y=N*$t(8,176,U)*Ne,Z=.95+Math.sin(O*xn)*.026-.004*U,V=R+.006+(O-.5)*.022*(O>.5?1:.4)+.004,W=u(Y,Z,V);return[W[0],W[1]-(O>.5?(O-.5)*.03:0),W[2],P,h(.95)]}),i.tube([u(N*7*Ne,.958,R+.012),u(N*20*Ne,.942,R+.02),u(N*17*Ne,.913,R+.011)],U=>.021*(1-U*.85),()=>.0045,P,{n:8,nu:8,w:h(.93),up:()=>Te([N*.3,.2,1])})},I=(P,R,N)=>{for(let U of[1,-1])i.grid(8,14,(O,Y)=>{let Z=$t(.95,.755,Y),V=R(Z)/Ne,W=25*Math.sin(xn*Le(.22+Y*.78))**.8*(Y>.28&&Y<.33?.78:1),k=U*(V-1+W*O)*Ne;return[...u(k,Z,N+.011+.005*Math.sin(O*xn)),Qt(P,oe(P,.82),O>.9?.5:0),h(Z)]},{flip:!1,about:[0,.85,0]})},T=(P,R,N,U,O,Y)=>{i.grid(8,6,(Z,V)=>{let W=(Z-.5)*2,k=(V-.5)*2,J=Math.max(Math.abs(W),Math.abs(k));return[...u(P*Ne+W*N,R+k*U,O+(J>.98?-.002:.005)),V>.8?oe(Y,.82):oe(Y,.94),h(R)]},{about:[0,R,0]})};switch(t.top){case"hoodie":i.as("cloth"),f(.6,.95,.014,A),d(.608,.013,.009,.018,oe(A,.88)),i.grid(30,10,(R,N)=>{let U=R*xn*2,O=N*xn*2,Y=Ht(60*Ne,150*Ne,Math.abs(ts(U))),Z=.012+Y*.02,V=u(U,.945+Y*.004,.012+Y*.02),W=Te([V[0],0,V[2]]);return[V[0]+W[0]*Math.sin(O)*Z,V[1]+Math.cos(O)*Z*(1.1+Y*.7)+Y*.012,V[2]+W[2]*Math.sin(O)*Z,Qt(A,oe(A,.85),.5-.5*Math.cos(O)),h(.95)]},{wrap:!0}),i.ball([0,.92,-.115],[.09,.06,.036],Qt(A,"#fff",.05),{w:At.chest,nu:16,nv:10}),i.grid(14,8,(R,N)=>{let U=(R-.5)*2,O=N,Y=$t(48,30,O),Z=Math.max(Math.abs(U),Math.abs(O-.5)*2),V=$t(.632,.72,O);return[...u(U*Y*Ne,V,Z>.98?.013:.023),oe(A,.93),h(V)]},{about:[0,.68,0]});for(let R of[1,-1])m([[R*9,.938],[R*10,.9],[R*(9+R),.86-(R>0?.012:0)]],.0035,.0035,.021,w,{nu:6}),_(R*(9+R),.857-(R>0?.012:0),.021,.0052,w);b("cloth",.064,.05,.95,A),i.as("cloth");for(let R of[0,1])v(R,.94,E*.049,.015,oe(A,.88));break;case"blouse":i.as("cloth",.6),f(.62,.95,.0115,A,{pleat:(R,N)=>.002*Math.sin(R*16)*Ht(.95,.8,N)}),i.ball(u(0,.945,.016),[.016,.014,.012],oe(A,.9),{w:h(.94)});for(let R of[1,-1])i.ball(u(R*15*Ne,.948,.018),[.03,.02,.011],Qt(A,"#fff",.1),{w:h(.94),basis:[Te([1,R*.3,0]),Te([-R*.3,1,0]),[0,0,1]]}),m([[R*3,.94],[R*6,.9],[R*9,.86]],N=>.009+N*.006,.003,.014,Qt(A,"#fff",.06));d(.952,.006,.008,.01,oe(A,.9)),b("cloth",.058,.056,.86,A),i.as("cloth");for(let R of[0,1])v(R,.87,E*.044,.014,oe(A,.92));y(.8);break;case"blazer":case"jacket":{i.as("cloth"),f(.65,.95,.002,w),D(.947,.008,.004,oe(w,.92),.006);let R=t.top==="blazer"?U=>(8+24*Ht(.74,.95,U)+10*Ht(.7,.57,U))*Ne:U=>(13+12*Ht(.75,.95,U))*Ne,N=t.top==="jacket"?"denim":"cloth";if(i.as(N),f(t.top==="blazer"?.545:.6,.945,.015,A,{gap:R,nu:36,off:U=>.006*Ht(.65,.55,U)}),t.top==="blazer"){I(Qt(A,"#fff",.05),R,.014),i.tube([u(-160*Ne,.968,.014),u(180*Ne,.972,.014),u(160*Ne,.968,.014)],()=>.018,()=>.007,A,{n:8,w:h(.95),up:U=>Te([U[0],.1,U[2]])}),i.tube([-150,-100,-60,-34].map(U=>u(U*Ne,.956+.012*Ht(-60,-150,U),.018)),()=>.017,()=>.006,A,{n:12,w:h(.95),up:U=>Te([U[0],.15,U[2]])}),i.tube([150,100,60,34].map(U=>u(U*Ne,.956+.012*Ht(60,150,U),.018)),()=>.017,()=>.006,A,{n:12,w:h(.95),up:U=>Te([U[0],.15,U[2]])}),i.as("plain",.35),_(9.5,.735,.02,.008,n?"#E9C36A":"#C9CDD2"),i.as("cloth");for(let U of[1,-1])m([[U*32,.64],[U*45,.643],[U*58,.64]],.011,.004,.02,oe(A,.88));n||i.ball(u(38*Ne,.862,.018),[.018,.012,.006],"#F3F1EA",{w:At.chest})}else{d(.612,.018,.008,.018,oe(A,.88));for(let U of[1,-1])i.tube([u(U*165*Ne,.968,.017),u(U*100*Ne,.966,.02),u(U*50*Ne,.952,.024),u(U*25*Ne,.915,.02)],O=>.023*(1-.35*O),()=>.0065,Qt(A,"#fff",.08),{n:16,nu:8,w:h(.94),up:O=>Te([O[0],.15,O[2]])}),T(U*42,.838,.22,.028,.017,A),m([[U*34,.863],[U*42,.862],[U*50,.863]],.009,.004,.021,Qt(A,"#fff",.08));i.as("plain",.35);for(let U=0;U<5;U++)_(17,.63+U*.062,.021,.006,"#D9B566")}b(N,.063,.05,.93,A),i.as(N);for(let U of[0,1])v(U,.925,E*.05,.016,t.top==="jacket"?Qt(A,"#fff",.1):oe(A,.92))}break;case"vest":i.as("cloth"),f(.61,.95,.005,w),L(Qt(w,"#fff",.4),.006),b("cloth",.058,.046,.9,w),i.as("cloth");for(let R of[0,1])v(R,.92,E*.044,.016,Qt(w,"#fff",.4));i.as("knit"),f(.585,.905,.014,A,{nu:40,gap:R=>(1.5+36*Ht(.8,.92,R))*Ne}),i.as("plain",.4);for(let R=0;R<4;R++)_(3.5,.63+R*.05,.02,.0065,"#D9B566");i.as("knit");for(let R of[1,-1])m([[R*32,.655],[R*44,.658],[R*56,.655]],.01,.004,.019,oe(A,.85));break;case"cardigan":i.as("cloth"),f(.65,.95,.002,w),d(.948,.006,.008,.009,oe(w,.95));let P=t.leg==="skirt"?.615:.56;i.as("knit"),f(P,.94,.017,A,{gap:R=>(12+18*Ht(.78,.94,R))*Ne,nu:36});for(let R of[1,-1])m([[R*12,P+.005],[R*12,.7],[R*15,.8],[R*24,.89],[R*32,.94],[R*90,.962],[R*176,.968]],.0135,.008,.02,Qt(A,"#fff",.14),{n:34});d(P+.006,.019,.008,.016,oe(A,.9)),i.as("plain",.5);for(let R=0;R<4;R++)_(12,P+.04+R*.05,.031,.007,"#FFF3DC");i.as("knit");for(let R of[1,-1])T(R*46,P+.08,.24,.032,.019,A);b("knit",.064,.052,.94,A),i.as("knit");for(let R of[0,1])v(R,.93,E*.051,.017,oe(A,.9));break;case"overall":i.as("cloth"),f(.6,.95,.004,w),d(.95,.008,.008,.01,oe(w,.94)),b("cloth",.057,.056,.45,w),i.as("cloth");for(let R of[0,1])v(R,.45,E*.057,.01,oe(w,.93));y(.4),i.as("denim"),f(.575,.7,.012,A,{ny:8}),d(.7,.012,.005,.008,Qt(A,"#fff",.14)),i.grid(16,12,(R,N)=>{let U=(R-.5)*2,O=N,Y=$t(62,40,Ht(0,.6,O)),Z=Math.max(Math.abs(U),O),V=$t(.69,.86,O);return[...u(U*Y*Ne,V,Z>.99?.006:.014),Z>.9?Qt(A,"#fff",.16):A,h(V)]},{about:[0,.77,0]}),T(0,.79,.3,.03,.013,A);for(let R of[1,-1])m([[R*33,.848],[R*38,.9],[R*60,.944],[R*120,.945],[R*150,.88],[R*165,.7]],.0135,.0045,.014,A,{n:34}),i.as("plain",.3),_(R*33,.848,.021,.009,"#E5BE62"),i.as("denim");break}up(i,t,o),fp(i,t)}var Xn=Math.PI,rr=Xn/180;function pp(i,t,e,n,s,r,o){for(let a of t.acc){if(a==="crown"){i.as("plain",.3).w=At.head;let c=(h,u,f)=>on(h*rr,u*rr,f),l=Array.from({length:13},(h,u)=>c(-60+u*10,50,.05));i.tube(l,()=>.007,()=>.012,"#F5B83D",{n:40,nu:8,up:()=>[0,1,0]});for(let[h,u]of[-52,-26,0,26,52].entries()){let f=c(u,51,.05),d=[f[0]*1.12,f[1]+(h===2?.095:.075),f[2]*1.02];i.tube([f,d],m=>.024*(1-m)+.002,()=>.006,"#F5B83D",{n:6,nu:8,up:()=>[0,0,1]}),i.ball(d,[.012,.012,.012],h%2?"#378ADD":"#E24B4A",{})}}if(a==="round"||a==="square"){i.as("plain",.3).w=At.head;let c=a==="round"?t.hair==="balding"?"#B78A3E":t.hair==="greybob"?"#8F2F45":"#2A2A30":"#23262C",l=.066,h=a==="square"?.45:1,u=(f,d,m)=>{let _=Math.sin(d),g=Math.cos(d),p=f*.09+Math.sign(_)*Math.abs(_)**h*m*1.02,v=1.19+Math.sign(g)*Math.abs(g)**h*m*(a==="square"?.82:.98);return[p,v,.222-Math.abs(p)*Math.abs(p)*1.35]};for(let f of[1,-1]){i.grid(36,8,(m,_)=>{let g=m*Xn*2,p=_*Xn*2,v=u(f,g,l+Math.cos(p)*.0058);return v[2]+=Math.sin(p)*.005,[...v,c]},{wrap:!0});let d=u(f,f*Xn/2,l+.004);i.tube([d,[f*.196,1.2,.1],[f*.214,1.2,0],[f*.213,1.175,-.03]],()=>.0042,null,c,{n:14,nu:6,up:()=>[0,1,0]})}i.tube([[-.026,1.202,.222],[0,1.212,.228],[.026,1.202,.222]],()=>.0046,null,c,{n:8,nu:6,up:()=>[0,1,0]})}if(a==="lanyard"){i.as("cloth").w=At.chest;for(let c of[1,-1])i.tube([[c*.062,.955,0],[c*.06,.925,.075],[c*.03,.84,.122],[0,.765,.118]],()=>.0065,()=>.0022,"#2A7FB8",{n:16,nu:6,up:l=>Te([l[0],.2,l[2]+.02])});i.as("plain",.4),i.ball([0,.725,.12],[.028,.038,.004],"#FBFAF6",{p:.4,nu:16,nv:8,w:[[At.chest,.4],[At.spine,.6]]}),i.ball([0,.738,.124],[.012,.013,.002],"#7FB2D0",{w:[[At.chest,.4],[At.spine,.6]]}),i.ball([0,.709,.124],[.018,.003,.002],"#6A7478",{p:.5,w:[[At.chest,.4],[At.spine,.6]]})}if(a==="watch"){i.w=At.faL;let c=Qi(1),l=we(o[5],c,.955*(en.ua+en.fa)),h=Wn(c,[0,0,1]);i.as("plain",.45),i.grid(18,6,(u,f)=>{let d=u*Xn*2,m=f*Xn*2,_=.04+Math.sin(m)*.003;return[...we(we(we(l,c,Math.cos(m)*.008),h,Math.cos(d)*_),[0,0,1],Math.sin(d)*_),"#4B3326"]},{wrap:!0}),i.as("plain",.2),i.ball(we(l,h,-.042),[.005,.016,.016],"#E9ECEE",{basis:[h,c,[0,0,1]]})}if(a==="headset"){i.as("plain",.4).w=At.head,i.tube(Array.from({length:11},(c,l)=>{let h=$t(-88,88,l/10)*rr;return[Math.sin(h)*.243,1.205+Math.cos(h)*.262,-.004]}),()=>.016,()=>.0065,"#F5F3F0",{n:30,nu:8,up:c=>Te(Vn(c,Bn))});for(let c of[1,-1])i.ball([c*.24,1.19,-.004],[.024,.048,.046],"#F5F3F0",{nu:16,nv:10}),i.ball([c*.256,1.19,-.004],[.014,.03,.029],"#8E6FD0",{nu:14,nv:8});i.tube([[.25,1.165,.02],[.235,1.1,.12],[.13,1.075,.225],[.075,1.083,.245]],()=>.0052,null,"#F5F3F0",{n:16,nu:6}),i.ball([.068,1.084,.247],[.014,.01,.01],"#2F2B38",{})}if(a==="beret"){i.as("cloth").w=At.head;let c=t.c5;i.grid(48,18,(l,h)=>{let u=l*Xn*2,f=h*Xn,d=Math.sin(f)**.8*(f<Xn*.55?.25:$t(.25,.185,Ht(.55,1,h))),m=1.392+Math.cos(f)*(f<Xn/2?.075:.05),_=Math.sin(u)*d,g=Math.cos(u)*d;return[_*1.02+.03-.02*(m-1.4),m+_*.2-g*.24-.012,g-.03,Qt(c,oe(c,.7),Ht(.55,.95,h))]},{wrap:!0}),i.tube([[.035,1.478,-.03],[.038,1.5,-.034],[.046,1.518,-.032]],()=>.007,null,oe(c,.8),{n:6,nu:6})}if(a==="earring"){i.as("plain",.25).w=At.head;for(let c of[1,-1]){let l=[c*.222,1.125,.006];t.top==="dress"?i.grid(18,6,(h,u)=>{let f=h*Xn*2,d=u*Xn*2,m=.024+Math.cos(d)*.0036;return[l[0]+Math.sin(d)*.0036,l[1]-.012+Math.cos(f)*m,l[2]+Math.sin(f)*m,"#E3B34A"]},{wrap:!0}):i.ball(l,[.009,.013,.009],t.top==="blouse"?"#F3EFE6":"#E3B34A",{})}}if(a==="goggles"){i.as("plain",.3).w=At.head,i.tube(Array.from({length:15},(c,l)=>on($t(-178,178,l/14)*rr,$t(41,16,Math.abs(l/7-1))*rr,.052)),()=>.013,()=>.004,"#3A3F44",{n:50,nu:6,up:c=>Te(Vn(c,Bn))});for(let c of[1,-1]){let l=on(c*17*rr,41*rr,.066),h=Te(Vn(l,Bn)),u=Te(Wn([0,1,0],h)),f=Wn(h,u);i.ball(l,[.05,.036,.02],"#F1A63B",{basis:[u,f,h],p:.7}),i.ball(we(l,h,.013),[.038,.026,.012],"#BFE6EE",{basis:[u,f,h],p:.7})}}if(a==="scarf"){i.as("cloth",.7).w=[[At.chest,.6],[At.neck,.4]];let c=t.c5;i.grid(32,10,(l,h)=>{let u=l*Xn*2,f=h*Xn*2,d=.073+Math.cos(f)*.02+.004*Math.sin(u*5+f);return[Math.sin(u)*d,.957+Math.sin(f)*.021-.01*Math.cos(u),Math.cos(u)*d,Qt(c,oe(c,.78),.5+.5*Math.sin(u*5+f))]},{wrap:!0}),i.ball([.045,.94,.083],[.02,.018,.016],c,{});for(let[l,h]of[[.03,.1],[.062,.08]])i.tube([[.045,.935,.088],[l+.008,.9,.112],[l+.01,.93-h,.118]],u=>.01+.012*u,()=>.004,u=>Qt(c,"#fff",u>.88?.7:0),{n:10,nu:8,w:At.chest,up:()=>[0,0,1]})}}}var es=Math.PI,re=es/180,[,mp]=Bn;function o0(i){let t=i.look,e=new Zc,n=Sn(i.id.split("").reduce((g,p)=>g*31+p.charCodeAt(0)>>>0,7)),s=t.b==="f",r=t.g,o=t.skin,a=t.hc,c=(s?.134:.15)*(.6+.4*r),l=i0(c),h=Qt(o,"#F0525A",.34),u=Qt(o,"#B23A48",s?.62:.4),f=g=>{let p=g*2-1;return es*(.42*p+.58*p*p*p)},d=s?.86:1.06,m=s?.17:.09;e.as("skin").w=At.head,e.grid(62,46,(g,p)=>{let v=f(g),E=(p-.5)*es*.995,y=on(v,E,0,{nose:d,jaw:m}),b=Math.abs(v),S=Qt(o,h,.62*He(b-42*re,12*re)*He(E+20*re,9*re)+.3*He(b,6*re)*He(E+11*re,5*re));return S=Qt(S,oe(o,.72),.4*Ht(-50*re,-82*re,E)),S=Qt(S,Qt(o,"#A85A50",.5),.16*He(b-25*re,15*re)*He(E-6*re,11*re)),[...y,S,E<-62*re?[[At.head,1-Ht(-62*re,-88*re,E)*.5],[At.neck,Ht(-62*re,-88*re,E)*.5]]:At.head]},{about:Bn}),e.w=[[At.neck,.7],[At.chest,.3]],e.grid(16,6,(g,p)=>{let v=g*es*2,E=$t(.9,1.035,p),y=$t(.056,.05,p)*(s?.9:1.08);return[Math.sin(v)*y,E,Math.cos(v)*y-.004,Qt(oe(o,.8),o,1-p*.7),[[At.chest,1-p],[At.neck,.35+p*.4],[At.head,p*.6]]]},{wrap:!0}),e.w=At.head;for(let g of[1,-1]){let p=[g*.21,mp-.012,-.008];e.ball(p,[.03,.05,.016],()=>Qt(o,h,.35),{basis:[[0,0,1],Te([g*.12,1,-.1]),Te([g,-.1,.25])],nu:14,nv:10}),e.ball(we(p,[g*.011,.002,.006]),[.017,.032,.01],Qt(oe(o,.82),"#C4574E",.3),{basis:[[0,0,1],Te([g*.12,1,-.1]),Te([g,-.1,.25])],nu:12,nv:8})}let _=As(t.eye);for(let g of[1,-1]){let p=g>0?0:1,v=[g*Gn.x,Gn.y,Gn.z],E=g*9*re,y=(I,T,P)=>[v[0]+I*Math.cos(E)+P*Math.sin(E),v[1]+T,v[2]-I*Math.sin(E)+P*Math.cos(E)],b=[[0,"#0B0A0C"],[19,"#0B0A0C"],[19.01,oe(_,1.5)],[27,_],[38,oe(_,.6)],[41,oe(_,.16)],[41.01,"#FBFAF7"],[60,"#F4F0EC"],[100,"#CFC4BF"]];e.as("eye").w=p?At.eyR:At.eyL,e.grid(28,b.length-1,(I,T,P,R)=>{let N=b[R][0]*re,U=I*es*2,O=Gn.r*(R<6?1.012:1);return[...y(Math.sin(N)*Math.sin(U)*O,Math.sin(N)*Math.cos(U)*O*1.1,Math.cos(N)*O),b[R][1]]},{wrap:!0,about:v,flip:!1}),e.as("lamp");for(let[I,T,P]of[[-15,15,.0125],[13,-13,.006]]){let R=Math.sin(I*re),N=Math.sin(T*re),U=Gn.r*1.035,O=Te([R,N,Math.sqrt(1-R*R-N*N)]),Y=Te(Wn([0,1,0],O)),Z=Wn(O,Y);e.grid(12,1,(V,W)=>{let k=V*es*2,J=W*P,et=we(we(O.map(at=>at*U),Y,Math.sin(k)*J),Z,Math.cos(k)*J);return[...y(et[0],et[1]*1.1,et[2]),"#FFFFFF"]},{wrap:!0,about:v})}let S=(I,T,P)=>y(Math.sin(T)*P*1.02,Math.cos(T)*Math.sin(I)*P*1.1,Math.cos(T)*Math.cos(I)*P),x=(s?41:35)*re,M=Gn.r*1.075;e.as("skin").w=p?At.liR:At.liL;let A=Qt(o,s?"#B5605E":"#9C5B46",s?.34:.2);e.grid(18,8,(I,T)=>{let P=$t(-86,86,I)*re,R=x-.12*Math.pow(Math.abs(P)/(86*re),2),N=$t(R,128*re,T);return[...S(N,P,M*(T===0?.985:1)),Qt(A,o,Ht(0,.6,T))]},{about:v}),e.as("hair",.5);let w=s?"#1D1315":Qt(a,"#1D1315",.7);if(e.tube(Array.from({length:9},(I,T)=>{let P=$t(-80,80,T/8)*re;return S(x-.12*Math.pow(Math.abs(P)/(86*re),2)-.02,P,M*1.02)}),I=>{let T=g>0?I:1-I;return(s?.0052:.0034)*(.35+.95*Math.sin(es*Le(T*.86+.04)))},null,w,{n:18,nu:6,about:void 0}),s)for(let[I,T]of[[.86,.02],[.95,.024]]){let P=g>0?I:1-I,R=$t(-80,80,P)*re,N=x-.12*Math.pow(Math.abs(R)/(86*re),2),U=S(N,R,M*1.02);e.tube([U,we(U,[g*T*.55,T*.18,.004]),we(U,[g*T*.95,T*.62,-.001])],O=>.0034*(1-O*.9),null,w,{n:6,nu:5})}e.as("skin").w=At.head,e.grid(16,4,(I,T)=>{let P=$t(-84,84,I)*re,R=$t(-49,-100,T)*re+.1*Math.pow(Math.abs(P)/(84*re),2);return[...S(R,P,Gn.r*1.03),Qt(Qt(o,A,.3),o,Ht(0,.35,T))]},{about:v}),e.as("hair").w=p?At.brR:At.brL;let D=t.brow||(["#8E9296","#B8BCC4","#B9B7B2"].includes(a)?"#7F8388":a==="#E8788A"?"#A8505E":oe(a,.8)),L=s?.0072:.0105;e.tube([0,.25,.5,.75,1].map(I=>{let T=$t(10.5,41,I)*re*g,P=(s?22.5:21)*re+Math.sin(I*es*.82)*4.6*re-I*3.2*re;return on(T,P,.006)}),I=>L*(.42+.72*Math.sin(es*Le(.18+I*.8))),()=>.0055,D,{n:14,nu:8,up:I=>Te(Vn(I,Bn))})}e.as("plain",.45).w=At.head;{let g=-29.5*re,p=20,v=[0,.1,.1,.36,.36,.62,.62,.92,.92,1],E=[u,oe(u,.8),"#FFFDF8","#F4EFE8","#5A1820","#4A1219","#D9606A","#E47A80",oe(u,.85),u],y=(S,x,M,A)=>(w,D,L,I)=>{let T=w*2-1,P=Math.pow(1-T*T,.55),R=T*S*re,N=v[I];A&&(N=N<.5?I<=1?N*5:.5:I>=8?1-(1-N)*5:.5);let U=g+x*re*(T*T-.35),O=U+M*re*.34*P+.55*re*P,Y=U-M*re*.66*P-.55*re*P;return[...on(R,$t(O,Y,N),.0045-(I>1&&I<8&&!A?.0015:0),{nose:d,jaw:m})]},b=y(11.5,5.2,.3,!0);e.grid(p,9,(S,x,M,A)=>[...b(S,x,M,A),E[A]],{sharp:!0,about:[0,mp,0],morph:{open:y(9.5,4,11,!1),smile:y(15.5,9.5,8.5,!1),frown:y(9.5,-5,.25,!0),round:y(5.2,0,9,!1)}})}if(t.freckle){e.as("skin");for(let g=0;g<26;g++){let p=g%2?1:-1,v=p*(18+n()*34)*re,E=(-19+n()*15)*re,y=on(v,E,.0012),b=.0022+n()*.0018;e.ball(y,[b,b,b*.5],Qt(o,"#A5552F",.55),{nu:6,nv:4})}}return hp(e,t,n,s,a),dp(e,t,n,s,r,c,l),pp(e,t,n,s,r,c,l),{geo:e.geometry(),k:c,verts:e.n}}function gp(){let i=new Ie({vertexColors:!0,metalness:0});Hn(i,{gain:1,person:!0});let t=i.onBeforeCompile;return i.onBeforeCompile=e=>{t(e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aMat; attribute vec3 aRest; varying vec2 vMat; varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMat = aMat; vRest = aRest;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vMat; varying vec3 vRest;
float h31(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
#define IS(k) (abs(vMat.y - k) < 0.25)`).replace("#include <color_fragment>",`#include <color_fragment>
{ float fd_ = 1.0 - smoothstep(2.2, 6.5, length(vViewPosition)); vec3 q_ = vRest; float a_ = atan(q_.x, q_.z);
 if (fd_ <= 0.0 && !IS(6.0)) { } else if (IS(3.0)) { float s_ = n3(vec3(a_ * 26.0, q_.y * 7.0, q_.z * 9.0)) * 0.6 + n3(vec3(q_.x * 150.0, q_.y * 16.0, q_.z * 150.0)) * 0.4; diffuseColor.rgb *= 1.0 + (s_ - 0.5) * 0.42 * fd_; }
 else if (IS(2.0)) { diffuseColor.rgb *= 1.0 + (n3(q_ * 420.0) - 0.5) * 0.13 * fd_; }
 else if (IS(4.0)) { diffuseColor.rgb *= 1.0 + (n3(vec3(q_.x + q_.y, q_.y - q_.x, q_.z) * vec3(520.0, 130.0, 420.0)) - 0.5) * 0.34 * fd_; }
 else if (IS(5.0)) { float k_ = sin(q_.y * 620.0) * 0.5 + 0.5; float l_ = sin(a_ * 74.0 + step(0.5, fract(q_.y * 98.7)) * 3.14) * 0.5 + 0.5; diffuseColor.rgb *= 1.0 + (k_ * l_ - 0.28) * 0.24 * fd_; }
 else if (IS(6.0)) { float x_ = abs(fract(q_.x * 15.0 + q_.z * 4.0) - 0.5), y_ = abs(fract(q_.y * 15.0) - 0.5); float d_ = smoothstep(0.19, 0.16, x_) * 0.5 + smoothstep(0.19, 0.16, y_) * 0.5; diffuseColor.rgb *= 1.0 - 0.52 * d_; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95, 0.85, 0.7), 0.5 * max(smoothstep(0.025, 0.012, abs(x_ - 0.34)), smoothstep(0.025, 0.012, abs(y_ - 0.34)))); }
}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vMat.x;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float nv_ = saturate(dot(normal, normalize(vViewPosition))); float rim_ = pow(1.0 - nv_, 3.0); vec3 amb_ = reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * 0.35;
 if (IS(1.0)) { float lum_ = dot(reflectedLight.directDiffuse, vec3(0.33)); reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.30, 0.085, 0.045) * (0.35 + 0.65 * (1.0 - smoothstep(0.0, 0.5, lum_))) * dot(amb_ + 0.05, vec3(0.6)); reflectedLight.indirectDiffuse += amb_ * rim_ * vec3(0.34, 0.19, 0.15); }
 else if (IS(2.0) || IS(4.0) || IS(5.0) || IS(6.0)) reflectedLight.indirectDiffuse += amb_ * rim_ * 0.4;
 else if (IS(3.0)) reflectedLight.indirectDiffuse += amb_ * rim_ * 0.16; }`).replace("#include <opaque_fragment>",`if (IS(8.0)) outgoingLight = vec3(1.6) * (0.35 + 0.65 * clamp(dot(ambientLightColor, vec3(0.5)) + 0.35, 0.0, 1.0));
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"toon3",i}var ga=new z;function ui(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ga.copy(t),ga[n]=0,ga.normalize();let l=.5*o/(o+a),h=1-ga.angleTo(i)/c;return Math.sign(ga[e])===1?h*l:a/(o+a)+l+l*(1-h)}var $c=class i extends je{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,_=new z,g=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),d[v+0]=ui(_,l,"z","y",r,n),d[v+1]=1-ui(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[v+0]=1-ui(_,l,"z","y",r,n),d[v+1]=1-ui(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[v+0]=1-ui(_,l,"x","z",r,t),d[v+1]=ui(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-ui(_,l,"x","z",r,t),d[v+1]=1-ui(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-ui(_,l,"x","y",r,t),d[v+1]=1-ui(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[v+0]=ui(_,l,"x","y",r,t),d[v+1]=1-ui(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var vp=new Float64Array(1),xp=new Int32Array(vp.buffer);function yp(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,o=e?e.count:r,a=t*.5,c=Math.pow(10,Math.log10(1/t)),l=a*c,h=new Float64Array(r*s),u=0;for(let S of n){let x=S.itemSize;for(let M=0;M<r;M++)for(let A=0;A<x;A++){let w=Math.trunc(S.getComponent(M,A)*c+l)+0;h[M*s+u+A]=w===w?w:.5}u+=x}let f=1;for(;f<r*2;)f<<=1;let d=f-1,m=new Uint32Array(f).fill(4294967295),_=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),p=new Uint32Array(o),v=0;for(let S=0;S<o;S++){let x=e?e.getX(S):S,M=_[x];if(M===4294967295){let A=x*s,w=-2128831035;for(let L=0;L<s;L++)vp[0]=h[A+L],w^=xp[0]^xp[1],w=Math.imul(w,2654435761),w^=w>>>16;w=Math.imul(w,2246822507),w^=w>>>13,w=Math.imul(w,3266489909),w^=w>>>16;let D=w&d;for(;;){let L=m[D];if(L===4294967295){g[v]=x,M=v++,m[D]=x;break}let I=L*s,T=!0;for(let P=0;P<s;P++)if(h[I+P]!==h[A+P]){T=!1;break}if(T){M=_[L];break}D=D+1&d}_[x]=M}p[S]=M}let E=g.subarray(0,v),y=new Map,b=i.clone();for(let S in i.attributes)b.setAttribute(S,_p(i.attributes[S],E,y));for(let S in i.morphAttributes)b.morphAttributes[S]=i.morphAttributes[S].map(x=>_p(x,E,y));return b.setIndex(v>65535?new Gs(p.buffer,1):new Zi(p,1)),b}function _p(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let c=new s.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let h=0;h<r;h++)c[l*r+h]=s.array[t[l]*r+h];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var Mp=new Map,Jc=new ie,bp=new Ln,Sp=new oi,Ep=new z,wp=new z,Kc=new Rt,jc=new z,Qc=new z,Ap=new ee,Kr=(i,t)=>{let e=Mp.get(i);return e||(e=t(),e.deleteAttribute("uv"),e=yp(e,1e-5),Mp.set(i,e)),e},ce=class{constructor(){this.pos=[],this.nor=[],this.col=[],this.glow=[],this.ix=[],this.stack=[new ie]}get m(){return this.stack[this.stack.length-1]}push(t=0,e=0,n=0,s=0,r=1){return Jc.compose(Ep.set(t,e,n),bp.setFromEuler(Sp.set(0,s,0)),wp.set(r,r,r)),this.stack.push(this.m.clone().multiply(Jc)),this}pop(){return this.stack.pop(),this}geo(t,e,n,s,r,o,a,c,l={}){Jc.compose(Ep.set(e,n,s),bp.setFromEuler(Sp.set(l.rx||0,l.ry||0,l.rz||0,l.order||"YXZ")),wp.set(r,o,a));let h=this.m.clone().multiply(Jc);Ap.getNormalMatrix(h),Kc.set(c);let u=t.attributes.position,f=t.attributes.normal,d=l.glow||0,m=this.pos.length/3,_=t.index;for(let g=0,p=_?_.count:u.count;g<p;g++)this.ix.push(m+(_?_.getX(g):g));for(let g=0;g<u.count;g++)jc.fromBufferAttribute(u,g).applyMatrix4(h),Qc.fromBufferAttribute(f,g).applyMatrix3(Ap).normalize(),this.pos.push(jc.x,jc.y,jc.z),this.nor.push(Qc.x,Qc.y,Qc.z),this.col.push(Kc.r,Kc.g,Kc.b),this.glow.push(d);return this}box(t,e,n,s,r,o,a,c={}){let l=c.r||0;if(l<.004)return this.geo(Kr("box",()=>new je(1,1,1)),t,e+r/2,n,s,r,o,a,c);let h=`rb${s.toFixed(3)},${r.toFixed(3)},${o.toFixed(3)},${l},${c.seg||0}`;return this.geo(Kr(h,()=>new $c(s,r,o,c.seg||(l>.03&&Math.max(s,r,o)>.45?2:1),l)),t,e+r/2,n,1,1,1,a,c)}cyl(t,e,n,s,r,o,a,c={}){let l=c.seg||14,h=`cy${(s/Math.max(r,.001)).toFixed(2)},${l},${c.open?1:0}`,u=Math.max(r,.001);return this.geo(Kr(h,()=>new ai(s/u,1,1,l,1,!!c.open)),t,e+(c.center?0:o/2),n,u,o,u,a,c)}ball(t,e,n,s,r,o={}){let a=o.det??1,c=o.smooth?Kr("sp"+(o.seg||12),()=>new bn(1,o.seg||12,Math.round((o.seg||12)*.7))):Kr("ico"+a,()=>new ko(1,a));return this.geo(c,t,e,n,s*(o.sx||1),s*(o.sy||1),s*(o.sz||1),r,o)}torus(t,e,n,s,r,o,a={}){return this.geo(Kr(`to${(r/s).toFixed(3)},${a.arc||6.2832}`,()=>new fs(1,r/s,a.ts||8,a.seg||24,a.arc||Math.PI*2)),t,e,n,s,s,s,o,a)}build(t,{cast:e=!0,receive:n=!0}={}){let s=new Re;s.setAttribute("position",new se(this.pos,3)),s.setAttribute("normal",new se(this.nor,3)),s.setAttribute("color",new se(this.col,3)),s.setAttribute("aGlow",new se(this.glow,1)),s.setIndex(this.ix),s.computeBoundingSphere();let r=new zt(s,t);return r.castShadow=e,r.receiveShadow=n,r.matrixAutoUpdate=!1,r}geometry(){return this.build(null).geometry}};var xa={lead:{color:"#534AB7"},data:{color:"#378ADD"},care:{color:"#1D9E75"},goods:{color:"#E08A2B"}},Ts=(i,t,e)=>({id:i,team:t,look:e}),a0=[Ts("manager","lead",{b:"m",h:1.05,g:1.03,skin:"#EDBE9B",hair:"swept",hc:"#3B2F2F",eye:"#4B2E1C",top:"blazer",c1:"#534AB7",c2:"#F4F3FC",leg:"trouser",c3:"#2E2A52",shoe:"loafer",c4:"#3A2A24",acc:["watch","crown"]}),Ts("analyst","data",{b:"f",h:.99,g:.96,skin:"#F6D3BA",hair:"straight",hc:"#5A3E2B",eye:"#3E6F8E",top:"cardigan",c1:"#378ADD",c2:"#F3F8FD",leg:"trouser",c3:"#24405E",shoe:"loafer",c4:"#F2F2F0",acc:["round"]}),Ts("competitor","data",{b:"m",h:1.02,g:.98,skin:"#E3AD84",hair:"messy",hc:"#1F1F24",eye:"#3B2A20",top:"hoodie",c1:"#D85A30",c2:"#FFF1E6",leg:"jogger",c3:"#33363E",shoe:"sneaker",c4:"#F2EFEA",acc:["goggles"]}),Ts("service","care",{b:"f",h:.95,g:1,skin:"#F7D6BF",hair:"buns",hc:"#7A4A2A",eye:"#6A4526",top:"cardigan",c1:"#1D9E75",c2:"#F6FFF9",leg:"skirt",c3:"#0F5C47",shoe:"sneaker",c4:"#F7F7F4",acc:["headset"]}),Ts("finance","care",{b:"m",h:1,g:1.06,skin:"#F0C4A4",hair:"parted",hc:"#4A3426",eye:"#4B2E1C",top:"vest",c1:"#639922",c2:"#F4F8EC",leg:"trouser",c3:"#4C4A52",shoe:"loafer",c4:"#3A2A24",acc:["square"]}),Ts("ops","goods",{b:"f",h:.98,g:1,skin:"#EDBB94",hair:"highpony",hc:"#2E2420",eye:"#4B2E1C",top:"overall",c1:"#BA7517",c2:"#FFF4DF",leg:"jean",c3:"#BA7517",shoe:"sneaker",c4:"#F4F2EC",acc:[]}),Ts("price","goods",{b:"f",h:.99,g:.95,skin:"#F2C8A8",hair:"pony",hc:"#3B2A2A",eye:"#5A3A22",top:"blouse",c1:"#D4537E",c2:"#D4537E",leg:"trouser",c3:"#3A2230",shoe:"loafer",c4:"#72243E",acc:["earring"]}),Ts("design","goods",{b:"m",h:1.01,g:.96,skin:"#EFC3A0",hair:"curly",hc:"#6B4A2E",eye:"#4F7E63",top:"jacket",c1:"#5E5E5E",c2:"#F1EDE4",leg:"jean",c3:"#2F3338",shoe:"boot",c4:"#4A3A30",acc:["beret","scarf"],c5:"#D9574F"})],l0=Object.fromEntries(a0.map(i=>[i.id,i]));var ns=.54;var Cp=.372,Nt=Math.sin,or=Math.cos,Rp=new Float32Array(da),De=(i,t,e,n,s,r,o)=>{i[H.lx]=t,i[H.ly]=e,i[H.lz]=n,i[H.rx]=s,i[H.ry]=r,i[H.rz]=o},an=(i,t,e,n)=>{i[H.lpx]=t,i[H.lpy]=e,i[H.lpz]=n,i[H.rpx]=-t,i[H.rpy]=e,i[H.rpz]=n},jr=(i,t,e,n=.07)=>{i[H.flx]=t,i[H.fly]=n,i[H.flz]=e,i[H.frx]=-t,i[H.fry]=n,i[H.frz]=e};function ni(i){i.fill(0),i[H.hy]=.594,De(i,.212,.568,.03,-.212,.568,.03),an(i,.35,0,-1),jr(i,.082,0),i[H.toe]=.22,i[H.ltw]=i[H.rtw]=.9}function Ei(i){i.fill(0),i[H.hy]=Cp,i[H.lean]=.04,De(i,.1,.47,.17,-.1,.47,.17),an(i,.8,-.6,-.5),jr(i,.085,.235),i[H.toe]=.12,i[H.ltw]=i[H.rtw]=1.2,i[H.knee]=.05}function c0(i,t,e,n){let s=i.phase,r=Nt(e*1.7+s)*.004;switch(t){case"walk":{ni(n);let o=i.gait||0,a=.135,c=.085,l=(u,f)=>{let d=(u/(Math.PI*2)%1+1)%1,m,_,g;if(d<.56){let p=d/.56;m=a*(1-2*p),_=.07+Math.max(0,p-.72)*.09,g=Math.max(0,p-.62)*1.5-Math.max(0,.14-p)*1.8}else{let p=(d-.56)/.44;m=-a+2*a*(.5-.5*or(Math.PI*p)),_=.07+Nt(Math.PI*p)*c+.022*(1-p),g=.6*(1-p)-.22*p}f?(n[H.frx]=-.066,n[H.fry]=_,n[H.frz]=m,n[H.frp]=g):(n[H.flx]=.066,n[H.fly]=_,n[H.flz]=m,n[H.flp]=g)};l(o,0),l(o+Math.PI,1),n[H.hy]=.572+Math.abs(Nt(o+.7))*.022,n[H.hx]=or(o)*.012,n[H.hroll]=or(o)*.05,n[H.lean]=.07,n[H.twist]=-or(o)*.16,n[H.roll]=-or(o)*.03,n[H.turn]=or(o)*.08,n[H.nod]=.02,n[H.toe]=.08;let h=or(o)*.15;De(n,.225,.6+Math.abs(h)*.25,.035-h,-.225,.6+Math.abs(h)*.25,.035+h),an(n,.45,-.1,-1),n[H.ltw]=n[H.rtw]=.1,i.carry==="folder"&&Tp(n),i.carry==="cup"&&(n[H.rx]=-.15,n[H.ry]=.8,n[H.rz]=.22,n[H.rpx]=-.8,n[H.rpy]=-1,n[H.rtw]=.1);break}case"tread":{let o=i.gait;i.gait=e*5.6+s;let a=i.carry;i.carry=null,c0(i,"walk",e,n),i.carry=a,i.gait=o;break}case"rise":ni(n),n[H.hy]=.5,n[H.lean]=.35,n[H.hz]=-.05,jr(n,.085,.06),De(n,.17,.52,.16,-.17,.52,.16);break;case"type":{Ei(n);let o=Nt(e*11+s),a=Nt(e*13.3+s*2),c=Nt(e*.23+s);n[H.lean]=.14;let l=ns+.052;De(n,.088+Nt(e*.9+s)*.016,l+Math.max(0,o)*.012,.325,-.088+Nt(e*1.1+s)*.02,l+Math.max(0,a)*.012,.325),an(n,.9,-.8,-.25),n[H.ltw]=n[H.rtw]=1.45,n[H.lwr]=n[H.rwr]=0,n[H.nod]=.06+Nt(e*.7+s)*.035,n[H.turn]=Nt(e*.31+s)*.16,n[H.tilt]=Nt(e*.21+s*2)*.05,c>.84?(n[H.rx]=-.045,n[H.ry]=.835,n[H.rz]=.2,n[H.rpx]=-.6,n[H.rpy]=-1,n[H.rpz]=.1,n[H.rtw]=.4,n[H.nod]=.1,n[H.tilt]=-.12):c<-.9?(n[H.lean]=-.14,n[H.hz]=-.02,De(n,.13,1.18,-.16,-.13,1.18,-.16),an(n,1,.2,.2),n[H.nod]=-.1):Nt(e*.17+s*3)>.8&&(De(n,.09,l,.325,-.24,l-.004,.34),n[H.rtw]=1.5);break}case"read":Ei(n),n[H.lean]=.1,De(n,.1,ns+.17,.27,-.1,ns+.17,.27),an(n,.9,-.9,-.2),n[H.ltw]=n[H.rtw]=.35,n[H.nod]=.24+Nt(e*.8+s)*.03,n[H.turn]=Nt(e*.9+s)*.1;break;case"check":{Ei(n),n[H.lean]=.2;let o=(e*.22+s)%1,a=ns+.05,c=o>.78?Nt((o-.78)/.22*Math.PI):0;De(n,.12,a,.27,-.06+Nt(e*.9)*.05,a+.03+c*.14,.31),an(n,.9,-.7,-.3),n[H.ltw]=1.45,n[H.rtw]=.9,n[H.nod]=.3+Nt(e*1.1+s)*.04,n[H.turn]=Nt(e*.6+s)*.12;break}case"sitmeet":case"sitlisten":Ei(n),n[H.lean]=.1,De(n,.1,ns+.045,.27,-.075,ns+.045,.285),an(n,.9,-.7,-.3),n[H.ltw]=n[H.rtw]=1.2,n[H.nod]=.02+Nt(e*.9+s)*.05,n[H.turn]=Nt(e*.27+s)*.3,i.talk?(n[H.lean]=.16,De(n,.17+Nt(e*2.1+1)*.04,.74+Nt(e*3.1)*.05,.25,-.16-Nt(e*2.6)*.05,.77+Nt(e*3.7)*.06,.26),n[H.ltw]=n[H.rtw]=.2,n[H.nod]=Nt(e*4.1)*.06,n[H.tilt]=Nt(e*1.3)*.07):Nt(e*.4+s*2)>.7&&(n[H.rx]=-.05,n[H.ry]=.83,n[H.rz]=.2,n[H.rpx]=-.6,n[H.rpy]=-1,n[H.rtw]=.4);break;case"sitidle":Ei(n),n[H.lean]=-.04,n[H.turn]=Nt(e*.4+s)*.4,De(n,.09,.47,.19,-.09,.47,.19);break;case"sleep":{Ei(n),n[H.lean]=.52,n[H.hz]=-.02,De(n,.07,ns+.04,.33,-.09,ns+.045,.31),an(n,1,-.3,0),n[H.ltw]=n[H.rtw]=1.3,n[H.nod]=.72+Nt(e*.9+s)*.02,n[H.tilt]=.35,n[H.turn]=.35;break}case"raise":Ei(n),De(n,.1,ns+.05,.27,-.33+Nt(e*5)*.02,1.13,.07),n[H.ltw]=1.4,n[H.rpx]=-1,n[H.rpy]=-.2,n[H.rpz]=.3,n[H.rtw]=-1,n[H.roll]=-.06,n[H.tilt]=.08;break;case"stuck":Ei(n),n[H.lean]=.24,De(n,.13,1.03,.19,-.13,1.03,.19),an(n,.8,-1,.2),n[H.nod]=.3,n[H.turn]=Nt(e*1.4+s)*.1,n[H.ltw]=n[H.rtw]=.4;break;case"lounge":Ei(n),n[H.hy]=.33,n[H.lean]=-.24,n[H.hz]=-.04,jr(n,.1,.3),De(n,.12,.46,.16,-.12,.46,.16),n[H.nod]=.05,n[H.turn]=Nt(e*.3+s)*.45,i.talk&&(De(n,.12,.46,.16,-.19+Nt(e*2.4)*.05,.72+Nt(e*3.3)*.05,.2),n[H.nod]=Nt(e*3.9)*.06,n[H.rtw]=0);break;case"tablet":Ei(n),n[H.hy]=.33,n[H.lean]=-.1,n[H.hz]=-.04,jr(n,.09,.28),De(n,.095,.58,.225,-.095,.58,.225),an(n,.9,-.9,-.2),n[H.ltw]=n[H.rtw]=.5,n[H.nod]=.3+Nt(e*.7+s)*.03;break;case"drink":{Ei(n);let o=(e*.15+s)%1,a=o<.26?Nt(o/.26*Math.PI)**.8:0;n[H.lean]=.06-a*.06,De(n,.12,i.seatTop?.62:.47,.2,-.13+a*.075,(i.seatTop?.66:.56)+a*(i.seatTop?.2:.3),.24-a*.01),an(n,.8,-.9,-.3),n[H.ltw]=1.2,n[H.rtw]=.1,n[H.nod]=.02-a*.14,n[H.turn]=Nt(e*.33+s)*.4*(1-a),i.seatTop&&(n[H.hy]=Cp+.17,jr(n,.075,.17,.225)),i.talk&&!a&&(n[H.lx]=.18,n[H.ly]=.78+Nt(e*3.2)*.05,n[H.lz]=.23,n[H.ltw]=.1);break}case"order":ni(n),n[H.hy]=.59+r,n[H.lean]=.1,De(n,.13,.66,.27,-.13+Nt(e*1.9+s)*.04,.7+Nt(e*2.3+s)*.03,.29),an(n,.8,-1,-.3),n[H.ltw]=n[H.rtw]=.7,n[H.nod]=.2,n[H.turn]=Nt(e*.6+s)*.25;break;case"talk":ni(n),n[H.hy]+=r,De(n,.17+Nt(e*1.9+s)*.03,.72,.17,-.17-Nt(e*2.3+s)*.05,.78+Nt(e*3.1+s)*.06,.2),an(n,.7,-.8,-.6),n[H.ltw]=n[H.rtw]=0,n[H.nod]=Nt(e*2.7+s)*.05,n[H.twist]=Nt(e*.8+s)*.12,n[H.tilt]=Nt(e*1.1+s)*.06;break;case"listen":ni(n),n[H.hy]+=r,De(n,.075,.72,.14,-.05,.73,.155),an(n,1,-.7,-.4),n[H.ltw]=n[H.rtw]=.8,n[H.nod]=.03+Math.max(0,Nt(e*2.1+s))*.07,n[H.tilt]=Nt(e*.5+s)*.08;break;case"write":ni(n),n[H.hy]+=r,De(n,.12,.7,.13,-.09+Nt(e*1.1+s)*.09,1.08+Nt(e*.7+s)*.08+Nt(e*5.1)*.012,.27),an(n,.8,-.7,-.4),n[H.rpx]=-1,n[H.rpy]=-.6,n[H.rtw]=.7,n[H.ltw]=.7,n[H.nod]=-.08,n[H.turn]=Nt(e*.9+s)*.12;break;case"shelf":ni(n);{let o=.5+.5*Nt(e*.8+s);De(n,.12,.72,.15,-.1,.9+o*.24,.25),an(n,.8,-.7,-.4),n[H.rtw]=.4,n[H.ltw]=.5,n[H.nod]=-.12*o,n[H.turn]=Nt(e*.5+s)*.25,n[H.hy]=.594-.01*(1-o)}break;case"bench":ni(n),n[H.lean]=.22,De(n,.12+Nt(e*2.1)*.02,.63,.29,-.12+Nt(e*2.9)*.03,.64,.3),an(n,.8,-.8,-.4),n[H.ltw]=n[H.rtw]=1.2,n[H.nod]=.24,n[H.turn]=Nt(e*.5+s)*.2;break;case"give":ni(n),i.carry==="folder"?(Tp(n),n[H.lz]=n[H.rz]=.31+Nt(e*1.6)*.012,n[H.ly]=n[H.ry]=.78,n[H.lean]=.14):(De(n,.21,.58,.05,-.17,.82+Nt(e*2.5)*.05,.22),n[H.rtw]=0,n[H.nod]=Nt(e*3)*.07);break;case"phone":ni(n),n[H.hy]+=r,De(n,.13,.7,.16,-.215,1.13,.06),n[H.lpx]=.8,n[H.lpy]=-.8,n[H.rpx]=-.7,n[H.rpy]=-1,n[H.rpz]=.4,n[H.rtw]=-.4,n[H.tilt]=-.14,n[H.nod]=Nt(e*1.8)*.05,n[H.turn]=Nt(e*.5)*.25;break;case"cheer":ni(n);{let o=Math.abs(Nt(e*6));n[H.hy]=.56+o*.05,n[H.fly]=n[H.fry]=.07+Math.max(0,o-.72)*.18,De(n,.35,1.08+o*.05,.08,-.35,1.08+o*.05,.08),an(n,.6,-1,.1),n[H.ltw]=n[H.rtw]=-.8,n[H.nod]=-.08}break;case"wave":ni(n),n[H.hy]+=r,n[H.rx]=-.37-Nt(e*7)*.045,n[H.ry]=1.07,n[H.rz]=.12,n[H.rpx]=-.8,n[H.rpy]=-.8,n[H.rpz]=.1,n[H.rtw]=-1.35,n[H.tilt]=.1,n[H.hroll]=.03;break;default:ni(n),n[H.hy]+=r,n[H.turn]=Nt(e*.4+s)*.35,n[H.hx]=Nt(e*.35+s)*.014,n[H.hroll]=Nt(e*.35+s)*.03}return n}function Tp(i){De(i,.135,.72,.185,-.135,.72,.185),an(i,.8,-.9,-.5),i[H.ltw]=i[H.rtw]=.15}var ki=Math.sin,Fp=Math.cos,o2=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),a2={calm:[0,.25,0,0,0,0,0],happy:[0,.95,0,0,.006,.02,-.06],talk:null,focus:[0,.1,0,0,-.007,-.12,.12],worry:[0,0,.8,0,.004,.24,0],think:[0,0,.15,.25,.006,.1,.02],sleep:[0,.35,0,0,.002,.05,1]},th=class{constructor(t){this.g=new Ee,t.add(this.g),this.mat=gp(),this.cache=new Map,this.list=[],this.#t()}#t(){let t=Hn(new Ie({vertexColors:!0,roughness:.6}),{glow:!0});this.pm=t;let e=r=>{let o=new ce;return r(o),o.geometry()};this.cupG=e(r=>{r.cyl(0,-.03,0,.036,.029,.082,"#FFFFFF",{seg:20}),r.cyl(0,.049,0,.032,.032,.004,"#6B4024",{seg:20}),r.torus(-.036,.004,0,.018,.005,"#FFFFFF",{seg:16,ts:8,arc:Math.PI,rz:Math.PI/2}),r.cyl(0,-.02,0,.0358,.0318,.024,"#2AA6A0",{seg:20})}),this.folderG={};for(let[r,o]of Object.entries(xa))this.folderG[r]=e(a=>{a.box(0,-.09,0,.235,.175,.016,o.color,{r:.013}),a.box(-.05,.08,0,.09,.022,.014,o.color,{r:.013}),a.box(.004,-.076,0,.215,.17,.0165,"#FFFDF7",{r:.013}),a.box(0,-.09,-.008,.235,.16,.006,o.color),a.box(.02,-.03,-.0125,.12,.045,.002,"#FFFDF7")});this.tabG=e(r=>{r.box(0,-.075,0,.21,.15,.012,"#2B3138",{r:.013}),r.box(0,-.065,-.0072,.19,.13,.002,"#BFE3EC",{glow:.7})}),this.paperG=e(r=>{r.box(0,-.08,0,.15,.2,.004,"#FFFDF6");for(let o=0;o<6;o++)r.box(-.008*(o%2),.085-o*.027,-.0032,.11-.02*(o%3),.006,.001,"#9AA8B0")});let n=new Vs(.24,28);n.rotateX(-Math.PI/2),this.shG=n,this.shM=new _e({transparent:!0,depthWrite:!1,uniforms:{uNight:xt.uNight},vertexShader:"varying vec2 vU; void main(){ vU = uv - 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vU; void main(){ float d = length(vU) * 2.0; gl_FragColor = vec4(0.09, 0.07, 0.08, 0.42 * pow(max(0.0, 1.0 - d), 1.4)); }"});let s=new zo(.27,.32,48);s.rotateX(-Math.PI/2),this.sel=new zt(s,new qe({color:"#FFC83D",transparent:!0,depthWrite:!1,toneMapped:!1})),this.sel.renderOrder=4,this.sel.visible=!1,this.g.add(this.sel)}body(t){let e=this.cache.get(t.id);if(e)return e;s0(.34);let{geo:n,k:s,verts:r}=o0(t);s0(1);let o=new Eo(n,this.mat);o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,o.matrixAutoUpdate=!1,o.renderOrder=-3;let a=new Yc(s,t.look.h);o.bind(a.skeleton(),new ie),o.morphTargetInfluences=[0,0,0,0];let c=h=>{let u=new zt(h,this.pm);return u.castShadow=!0,u.visible=!1,this.g.add(u),u},l=new zt(this.shG,this.shM);return l.renderOrder=1,e={role:t,mesh:o,lo:n,hi:null,rig:a,verts:r,cup:c(this.cupG),folder:c(this.folderG[t.team]),tablet:c(this.tabG),paper:c(this.paperG),sh:l,mood:new Float32Array(7),look:[0,0],first:!0},this.g.add(o,l),this.cache.set(t.id,e),e}shadows(t){this.cast=t;for(let e of this.cache.values())e.mesh.castShadow=t}detail(t,e,n){let s=e*1.25/(2*Math.tan(t.fov*Math.PI/360)),r=1;for(let o of this.list){let a=o.a,c=s/Math.max(.3,Math.hypot(a.x-t.position.x,.8-t.position.y,a.z-t.position.z)),l=c>(o.mesh.geometry===o.hi?n*.8:n);l&&!o.hi&&r&&(r=0,o.hi=o0(o.role).geo);let h=l&&o.hi?o.hi:o.lo;o.mesh.geometry!==h&&(o.mesh.geometry=h)}}setAgents(t){for(let e of this.cache.values())for(let n of["mesh","cup","folder","tablet","paper","sh"])e[n].visible=!1;this.list=t.map(e=>{let n=this.body(e.role);return n.a=e,n.first=!0,e.view=n,n})}moodOf(t){let e=t.vis;return t.mood&&t.mood!=="auto"?t.mood:e==="sleep"?"sleep":e==="stuck"||e==="raise"?"worry":t.talk||e==="talk"||e==="present"||e==="phone"?"talk":e==="cheer"||e==="tread"||e==="wave"||e==="drink"||e==="lounge"||e==="give"?"happy":(e==="type"||e==="check"||e==="read"||e==="bench"||e==="write")&&ki(this.t*.21+t.phase*3)>.1?"focus":"calm"}update(t,e,{hidden:n=null,selected:s=null,eye:r=null}={}){this.t=t;let o=this._m||=new ie,a=this._v||=new z;for(let c of this.list){let l=c.a,h=l.visible!==!1&&l!==n&&!(r&&Math.hypot(l.x-r.x,l.z-r.z)<.5);if(c.mesh.visible=c.sh.visible=h,!h){c.cup.visible=c.folder.visible=c.tablet.visible=c.paper.visible=!1;continue}let u=c.rig.q,f=c0(l,l.vis,t,Rp),d=c.first?1:1-Math.exp(-e*(l.vis==="walk"?22:8));for(let U=0;U<da;U++)u[U]+=(f[U]-u[U])*d;let m=c.first?1:1-Math.exp(-e*7),_=0;if(l.lookAt){let U=Math.atan2(l.lookAt.x-l.x,l.lookAt.z-l.z)-l.yaw;U=Math.atan2(ki(U),Fp(U)),_=o2(U,-1.2,1.2)}l.look=(l.look||0)+(_-(l.look||0))*m;let g=u[H.turn],p=u[H.twist];u[H.turn]=g*(1-Math.min(1,Math.abs(l.look)*2))+l.look*.75,u[H.twist]=p+l.look*.22;let v=this.moodOf(l),E=a2[v];if(v==="talk"){let U=Math.max(0,ki(t*13+l.phase)*.55+ki(t*7.3+l.phase*2)*.45);E=[U*.85,.35,0,Math.max(0,ki(t*5.1+l.phase))*.35*(1-U),.004+ki(t*2.3)*.003,.02,0]}for(let U=0;U<7;U++)c.mood[U]+=(E[U]-c.mood[U])*(c.first?1:1-Math.exp(-e*(U<4&&v==="talk"?26:9)));let y=c.mesh.morphTargetInfluences;for(let U=0;U<4;U++)y[U]=c.mood[U];c.rig.browY=c.mood[4],c.rig.browA=c.mood[5];let b=(t*.27+l.phase*.63)%1,S=b<.03?ki(b/.03*Math.PI):b>.5&&b<.525&&l.phase%1>.5?ki((b-.5)/.025*Math.PI):0;c.rig.blink=Math.max(c.mood[6],S);let x=Math.floor(t*.8+l.phase*3),M=Math.sin(x*12.9898)*43758.5453%1*.16,A=Math.sin(x*78.233)*12543.123%1*.07,w=l.vis==="type"?.08:["check","read","tablet"].includes(l.vis)?.24:0;c.look[0]+=(M+l.look*.12-c.look[0])*(1-Math.exp(-e*24)),c.look[1]+=(A+w-c.look[1])*(1-Math.exp(-e*24)),c.rig.lookX=c.look[0],c.rig.lookY=c.look[1];let D=l.x+(l.ox||0),L=l.z+(l.oz||0),I=l.y||0;c.rig.solve(D,I,L,l.yaw,e),u[H.turn]=g,u[H.twist]=p,c.first=!1,c.mesh.skeleton.update(),c.sh.position.set(D,.022,L),c.sh.scale.setScalar(["type","check","read","sleep","raise","stuck","sitmeet","sitidle","lounge","tablet","drink"].includes(l.vis)?1.5:1);let T=c.role.look.h,P=Fp(l.yaw),R=ki(l.yaw),N=(U,O,Y,Z,V)=>{U.position.set(D+(P*O+R*Z)*T,I+Y*T,L+(-R*O+P*Z)*T),U.rotation.set(V,l.yaw,0,"YXZ"),U.scale.setScalar(T),U.visible=!0};if((c.folder.visible=l.carry==="folder")&&N(c.folder,(u[H.lx]+u[H.rx])/2,(u[H.ly]+u[H.ry])/2+.045,(u[H.lz]+u[H.rz])/2+.036,-.28),(c.tablet.visible=l.vis==="tablet")&&N(c.tablet,0,(u[H.ly]+u[H.ry])/2+.03,u[H.lz]+.04,-.9),(c.paper.visible=l.vis==="read")&&N(c.paper,0,(u[H.ly]+u[H.ry])/2+.03,u[H.lz]+.045,-.45),c.cup.visible=l.carry==="cup"||l.vis==="drink"){c.rig.matrix(At.haR,o);let U=c.rig.J[At.haR];a.set(U[0]-0+.5*-.048+.034,U[1]-.866*.048-0,U[2]+.004).applyMatrix4(o),c.cup.position.copy(a),c.cup.rotation.set(l.vis==="drink"?-Math.max(0,u[H.ry]-.72)*2.2:0,l.yaw,0,"YXZ"),c.cup.scale.setScalar(T)}}if(s&&s.visible!==!1&&s!==n){this.sel.visible=!0,this.sel.position.set(s.x+(s.ox||0),.03,s.z+(s.oz||0));let c=1+ki(t*4)*.05;this.sel.scale.set(c,1,c)}else this.sel.visible=!1}};var nt={wall:"#F1F4F2",trim:"#FFFFFF",steel:"#2E3A42",oak:"#DDB684",oakD:"#B98A58",oakL:"#EBCFA5",teal:"#2F7F86",navy:"#24425C",mustard:"#E9B44C",coral:"#E2656B",white:"#F8FAF9",grey:"#AEB9BD",leaf:["#4E8F52","#5FA25E","#3F7C4B","#79B567"],pot:["#E9EDEC","#D9764F","#2F7F86","#E9B44C"],back:"#CFDCDA",owner:"#B9783F",owner2:"#A86A36",owner3:"#C08348",sofa:"#DD7A5C",sofa2:"#E58D70",lead:"#C68E58",booth:"#7FA6C9",door:"#36909A",rug:1,floor:"plank",kitchen:"terrazzo",lamp:null},l2={...nt};function Pp(i){Object.assign(nt,l2,Qu[i]||{}),Qu[i]?.teal&&(nt.door="#"+new Rt(nt.teal).lerp(new Rt("#ffffff"),.16).getHexString())}var wi=2.3,Wt=.54,zi=["#D9574F","#E9B44C","#2F7F86","#24425C","#8A6BB5","#F0EBDD","#5FA25E","#E08A4A","#C7D3D8"];function Ip(i,t,e,n){let s=(l,h)=>{i.fillStyle=l,i.beginPath(),h.forEach(([u,f],d)=>d?i.lineTo(u*t,f*e):i.moveTo(u*t,f*e)),i.fill()},r=(l,h,u,f)=>{i.fillStyle=l,i.beginPath(),i.arc(h*t,u*e,f*e,0,7),i.fill()},o=(l,h,u,f,d)=>{i.fillStyle=l,i.fillRect(h*t,u*e,f*t,d*e)},a="#FFF6EC";{o("#F2A541",0,0,1,1),r("#F7C36F",.72,.62,.52);for(let[l,h,u,f,d]of[[.5,.62,.22,"#C9834A","#E0A066"],[.73,.56,.28,"#B96F3B","#D18F54"],[.6,.34,.2,"#D99556","#EDB47C"]]){let m=u*e/t;o(f,l,h,m,u),s(d,[[l,h],[l+m*.18,h-u*.2],[l+m*1.18,h-u*.2],[l+m,h]]),s("#9A5A2D",[[l+m,h],[l+m*1.18,h-u*.2],[l+m*1.18,h+u*.8],[l+m,h+u]]),o("#F6E3C5",l+m*.42,h,m*.16,u)}o("#2B4A6B",0,.9,1,.1);for(let l=0;l<12;l++)o("#FFF6EC",l/12+.02,.94,.045,.02);a="#23303B"}i.fillStyle=a,i.textAlign="left";let c=(l,h,u,f,d)=>{let m=h;do i.font=`${f} ${Math.round(e*m)}px ${Rn}`,m-=.004;while(i.measureText(l).width>t*d&&m>.03);i.fillText(l,t*.07,e*u)};c(n.a||"",.13,.27,800,.6),c(n.b||"",.062,.385,600,.56)}var _a=(i,t,e,n,s,r,o,a=0)=>{let c=["#C98F55","#B97B45","#D6A06A"][a%3];i.box(t,e,n,s,r,o,c,{r:.008}),i.box(t,e+r,n,s*.18,.002,o,"#EAD9BC"),i.box(t,e+r*.35,n+o/2+.001,s*.34,r*.3,.002,"#F6F1E6")},Dp=(i,t)=>{let e=t.w;i.box(0,Wt-.04,0,e,.04,t.d,nt.white,{r:.015});for(let n of[-1,1])i.box(n*(e/2-.08),0,0,.05,Wt-.04,t.d-.1,nt.oak,{r:.012});i.box(0,.16,0,e-.2,.025,t.d-.12,nt.oak,{r:.008})},eh={big(i){for(let t of[-.72,.72])for(let e of[-.2,.2])i.box(t,0,e,.035,1.3,.035,nt.steel);[.1,.5,.9,1.28].forEach((t,e)=>{if(i.box(0,t,0,1.5,.025,.46,"#8FA3AB",{r:.004}),e>2)return;let n=-.62,s=e;for(;n<.6;){let r=.2+s*7%3*.06,o=.17+s*5%3*.05;_a(i,n+r/2-.05,t+.025,0,r,o,.32,s++),n+=r+.035}})},top(i,t){_a(i,-t*.3,Wt,0,.24,.15,.22,1),_a(i,-t*.3,Wt+.152,.01,.17,.1,.16,2),i.box(t*.02,Wt,-.03,.2,.12,.18,"#3A454C",{r:.015}),i.box(t*.02,Wt+.045,.075,.12,.004,.09,"#FFFFFF"),i.torus(t*.26,Wt+.055,.04,.05,.02,"#D9A24B",{seg:20}),i.box(t*.38,Wt,-.06,.16,.05,.2,nt.grey,{r:.01});for(let e=0;e<3;e++)_a(i,-t*.28+e*t*.26,.185,0,.2,.12+e%2*.04,.24,e)},low(i){for(let e of[-.2,0,.2])i.box(0,.02,e,1.36,.05,.1,"#B98A55");i.box(0,.07,0,1.36,.025,.54,"#C99A63");let t=0;for(let[e,n,s,r]of[[-.42,.095,.44,.3],[.08,.095,.46,.26],[.5,.095,.32,.22],[-.36,.395,.38,.24],[.1,.355,.36,.2]])_a(i,e,n,0,s,r,.42,t++)}},h0;function u0(){if(h0)return h0;let i=new bn(.5,8,8),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e)+.5,s=t.getX(e),r=t.getZ(e);t.setXYZ(e,s*(1-.35*n),n,r*.16+.22*n*n)}return i.computeVertexNormals(),h0=i.toNonIndexed()}var Qr=Math.PI;function Lp(i,t){let e=i.b,n=i.gl,s=i.r;switch(e.push(t.x,0,t.z,t.rot),n.push(t.x,0,t.z,t.rot),t.type){case"taskwall":{let r=t.w,o=.82,a=1.06;e.box(0,o-.04,-.02,r+.1,a+.08,.05,nt.trim,{r:.015}),e.box(0,o-.075,.05,r*.7,.02,.1,nt.trim,{r:.006});for(let c=0;c<6;c++)e.cyl(-r*.3+c*.09,o-.045,.06,.009,.009,.09,zi[c],{seg:8,rz:Qr/2,center:1});e.box(0,o+a+.13,.09,r,.03,.05,nt.steel,{r:.01}),e.box(0,o+a+.124,.09,r-.08,.008,.032,"#FFF1DC",{glow:1.8}),i.wall={x:t.x,y:o+a/2,z:t.z+.012,w:r,h:a};break}case"library":{let r=t.w,o=1.62,a=Math.round(r/.62),c=r/a;e.box(0,0,-t.d/2+.015,r,o,.02,nt.back);for(let l=0;l<=a;l++)e.box(-r/2+l*c,0,.01,.03,o,t.d,nt.oak,{r:.006});for(let l=0;l<=5;l++)e.box(0,l*(o-.03)/5,.01,r,.03,t.d,nt.oak,{r:.006});i.books=[];for(let l=0;l<a;l++)for(let h=0;h<5;h++){let u=-r/2+l*c+.03,f=h*(o-.03)/5+.03,d=-r/2+(l+1)*c-.03,m=h===2;if(s()<.16&&!m){e.push((u+d)/2,f,.06),i.pot(e,.06,.08,(l+h)%4),e.pop();continue}for(;u<d-.05;){let _=.024+s()*.024,g=.17+s()*.09;if(m)i.books.push({x:t.x+u+.016,y:f,z:t.z+.13,w:.03,h:.2+i.books.length%3*.02}),u+=.035;else{if(s()<.08){u+=.08;continue}e.box(u+_/2,f,.11,_-.003,g,.17,s.pick(zi),{r:.004,rz:s()<.05?.12:0}),u+=_}}}e.box(0,o,0,r+.03,.03,t.d+.02,nt.oak,{r:.008});for(let l=0;l<Math.floor(r/1.1);l++)e.push(-r/2+.45+l*1.1,o+.03,0),i.pot(e,.085,.11,l,["fern","snake"][l%2]),e.pop();break}case"meettable":{let r=t.w,o=t.d;e.box(0,Wt-.04,0,r,.04,o,nt.oakL,{r:.018});for(let a of[-1,1])e.box(a*(r/2-.28),0,0,.07,Wt-.04,o*.5,nt.white,{r:.02}),e.box(a*(r/2-.28),0,0,.09,.025,o*.72,nt.white,{r:.01});e.push(0,Wt,0),i.pot(e,.06,.07,1,"fern"),e.pop();for(let a=0;a<4;a++){let c=(a-1.5)*r*.24,l=(a%2?1:-1)*o*.24;e.box(c,Wt,l,.14,.008,.19,a%2?"#FFFFFF":s.pick(zi),{ry:(s()-.5)*.5})}i.mug(e,r*.16,-o*.12,nt.mustard),i.mug(e,-r*.2,o*.1,nt.coral);break}case"chair":{e.push(0,0,0,0);let r=t.c;e.box(0,.255,0,.35,.045,.34,r,{r:.021}),e.box(0,.4,.17,.34,.24,.035,r,{r:.017,rx:.14});for(let o of[-1,1])e.box(o*.14,0,-.13,.022,.26,.022,nt.oakD,{r:.005,rz:o*.06}),e.box(o*.14,0,.15,.022,.42,.022,nt.oakD,{r:.005,rx:.06});e.pop();break}case"stool":{e.cyl(0,.47-.035,0,.145,.135,.035,nt.oak,{seg:24});for(let o=0;o<4;o++){let a=Qr/4+o*Qr/2;e.box(Math.sin(a)*.115,0,Math.cos(a)*.115,.02,.47-.03,.02,nt.steel,{rz:-Math.sin(a)*.09,rx:Math.cos(a)*.09})}e.torus(0,.17,0,.13,.008,nt.steel,{rx:Qr/2,seg:24});break}case"longtable":{e.box(0,.74-.045,0,t.w,.045,t.d,nt.oak,{r:.018});for(let a of[-1,1])e.box(a*(t.w/2-.2),0,0,.05,.74-.045,t.d*.7,nt.steel,{r:.01});e.box(0,.16,0,t.w-.4,.03,.04,nt.steel);let o=Math.floor(t.w/.9);for(let a=0;a<o;a++){let c=(a-(o-1)/2)*.9;if(a%2===0)e.push(c,.74,.1),i.pot(e,.055,.09,a,"flower"),e.pop();else{e.cyl(c,.74,.08,.13,.08,.05,nt.white,{seg:24});for(let l=0;l<6;l++)e.ball(c+Math.sin(l*1.05)*.06,.74+.065,.08+Math.cos(l*1.05)*.06,.036,l%2?"#F2A03D":"#E9C53F",{smooth:1,seg:10})}}break}case"counter":{let r=t.w,o=.68;e.box(0,.05,0,r,o-.09,t.d-.06,nt.teal,{r:.008}),e.box(0,0,0,r-.08,.05,t.d-.14,nt.steel);let a=Math.round(r/.55);for(let c=0;c<a;c++){let l=-r/2+(c+.5)*r/a;for(let h of[-1,1])e.box(l,.08,h*(t.d/2-.029),r/a-.03,o-.16,.008,nt.door,{r:.004}),e.box(l,o-.14,h*(t.d/2-.021),.1,.012,.014,nt.mustard)}e.box(0,o-.04,0,r+.05,.04,t.d+.03,"#FFFFFF",{r:.012});{let c=-r/2+.55;e.box(c,o,.03,.42,.05,.3,"#D9434E",{r:.015}),e.box(c,o+.05,.1,.4,.22,.15,"#D9434E",{r:.02}),e.box(c,o+.22,0,.42,.09,.3,"#D9434E",{r:.03}),e.box(c,o+.31,.02,.38,.012,.24,nt.grey);for(let l of[-1,1])e.cyl(c+l*.09,o+.17,-.07,.03,.03,.05,nt.grey,{seg:14}),e.box(c+l*.09,o+.18,-.15,.02,.02,.11,"#2B2522",{r:.008}),e.cyl(c+l*.09,o+.05,-.07,.026,.022,.05,nt.white,{seg:14});for(let l=0;l<5;l++)e.cyl(c-.14+l*.07,o+.322,.02,.026,.023,.05,nt.white,{seg:12});e.cyl(c+.32,o,.02,.05,.06,.12,nt.steel,{seg:14}),e.cyl(c+.32,o+.12,.02,.06,.04,.1,"#8A5A3A",{seg:14})}e.push(r/2-.3,o,0),i.pot(e,.075,.09,1,"fern"),e.pop(),e.cyl(r/2-.62,o,.02,.09,.09,.012,nt.oakD,{seg:22});for(let c=0;c<4;c++)e.ball(r/2-.66+c%2*.075,o+.035,0+(c>1?.06:-.01),.035,"#C98B4E",{smooth:1,sy:.7,seg:10});break}case"sofa":{let r=t.w,o=nt.sofa;e.box(0,.07,.02,r,.14,.66,o,{r:.05}),e.box(0,.12,-.29,r,.44,.17,o,{r:.07,rx:-.12});for(let c of[-1,1])e.box(c*(r/2-.07),.07,.02,.17,.36,.68,o,{r:.07});let a=Math.round((r-.4)/.66);for(let c=0;c<a;c++){let l=(c-(a-1)/2)*((r-.32)/a);e.box(l,.19,.05,(r-.32)/a-.02,.1,.54,nt.sofa2,{r:.04}),e.box(l,.28,-.19,(r-.32)/a-.04,.27,.12,nt.sofa2,{r:.05,rx:-.2})}e.box(-r/2+.27,.29,-.1,.25,.22,.09,nt.mustard,{r:.04,rx:-.3,rz:.12}),e.box(r/2-.29,.29,-.1,.23,.21,.09,nt.teal,{r:.04,rx:-.3,rz:-.16});for(let c of[-1,1])for(let l of[-.24,.27])e.cyl(c*(r/2-.12),0,l,.018,.012,.08,nt.oakD,{seg:8});break}case"coffeetable":e.box(0,.24,0,t.w,.035,t.d,nt.oakL,{r:.016});for(let r of[-1,1])for(let o of[-1,1])e.cyl(r*(t.w/2-.09),0,o*(t.d/2-.08),.014,.01,.24,nt.steel,{seg:8});e.box(-.2,.275,.02,.17,.014,.22,nt.coral,{ry:.3}),e.box(-.19,.289,.02,.15,.012,.2,nt.white,{ry:.1}),e.push(.2,.275,0),i.pot(e,.05,.06,2,"cactus"),e.pop();break;case"rug":{let r="#"+new Rt(t.c).lerp(new Rt(nt.wall),(1-nt.rug)*.9).getHexString();e.box(0,.004,0,t.w,.012,t.d,r,{r:.005});let o=new Rt(r).lerp(new Rt("#fff"),.42);if(t.style)for(let a=0;a<7;a++)e.box(0,.0165,-t.d/2+(a+.5)*t.d/7,t.w-.12,.0015,.05,o);else for(let a of[-1,1])e.box(0,.0165,a*(t.d/2-.12),t.w-.2,.0015,.035,o),e.box(a*(t.w/2-.12),.0165,0,.035,.0015,t.d-.24,o);break}case"owner":{let r=t.w,o=t.d;e.box(0,Wt-.045,0,r,.045,o,nt.owner,{r:.02});for(let a of[-1,1]){e.box(a*(r/2-.3),0,0,.5,Wt-.05,o-.16,nt.owner2,{r:.015});for(let c=0;c<3;c++)e.box(a*(r/2-.3),.04+c*.15,o/2-.077,.44,.13,.012,nt.owner3,{r:.005}),e.box(a*(r/2-.3),.1+c*.15,o/2-.068,.13,.014,.016,nt.mustard)}e.box(0,.12,-o/2+.1,r-1,.36,.02,nt.owner2),i.lampDesk(e,-r/2+.24,-.16,nt.teal),e.box(0,Wt,.18,.46,.012,.28,nt.navy,{r:.005}),e.box(0,Wt+.012,.18,.3,.012,.2,"#C9D2D5",{r:.005}),e.box(0,Wt+.02,.075,.3,.19,.01,"#C9D2D5",{r:.005,rx:-.24}),i.inbox={x:t.x+r*.27,y:Wt,z:t.z-.02},e.box(r*.27,Wt,-.02,.34,.014,.26,nt.mustard,{r:.005}),e.box(-r*.2,Wt,-o/2+.12,.5,.1,.05,nt.white,{r:.01,rx:.2}),i.plate={x:t.x-r*.2,y:Wt+.057,z:t.z-o/2+.09,w:.48,h:.095},e.push(0,0,o/2+.28,0,1.12),i.chair(e,"#7A4B35",{arms:1}),e.box(0,.62,.245,.26,.12,.05,"#7A4B35",{r:.024,rx:.13}),e.pop();break}case"booth":{let r=t.w,o=t.d,a=1.95,c=t.kind==="phone"?nt.mustard:nt.booth,l=.07;e.box(0,.004,0,r,.02,o,"#5C6C74",{r:.005}),e.box(0,a,0,r,.08,o,c,{r:.02}),e.box(0,0,-o/2+l/2,r,a,l,c,{r:.012});for(let h of[-1,1])e.box(h*(r/2-l/2),0,-o*.16,l,a,o*.66,c,{r:.012}),e.box(h*(r/2-l/2),0,o/2-.04,l,a,.08,c,{r:.012}),n.box(h*(r/2-l/2),.1,o*.32,.015,a-.15,o*.26,"#fff"),e.box(h*r*.375,0,o/2-.03,r*.26,.07,.05,c),e.box(h*r*.255,0,o/2-.03,.04,a,.05,nt.steel),n.box(h*r*.37,.07,o/2-.03,r*.22,a-.12,.012,"#fff");e.box(0,a-.13,o/2-.03,r,.13,.05,c);for(let h=0;h<7;h++)e.box((h-3)*r*.12,.3,-o/2+l+.012,r*.1,a-.5,.025,h%2?"#4B5B63":"#566870",{r:.01});t.kind==="phone"?(e.box(0,.62,-o/2+.2,r*.62,.03,.24,nt.oakL,{r:.01}),e.box(-.12,.65,-o/2+.18,.13,.045,.1,nt.steel,{r:.012}),e.box(-.12,.695,-o/2+.18,.17,.03,.04,nt.steel,{r:.014}),i.phone={x:t.x,y:a-.065,z:t.z+o/2-.002}):(e.box(0,.05,-.16,.56,.24,.4,"#3F5A73",{r:.05}),e.box(0,.26,-.36,.56,.36,.1,"#3F5A73",{r:.045})),i.boothSigns||=[],i.boothSigns.push({x:t.x,y:a-.065,z:t.z+o/2-.0035,w:r*.8,text:i.labels.booth}),e.cyl(0,a-.01,-.05,.13,.13,.012,"#FFE6C2",{seg:24,glow:1.4});break}case"plant":{let r=t.s||1;e.push(0,0,0,s()*6,r);let o=nt.pot[(Math.abs(Math.round(t.x*3))+(t.v==="olive"?0:1))%4];if(t.v==="olive"){e.cyl(0,0,0,.17,.13,.28,o,{seg:24}),e.cyl(0,.265,0,.155,.155,.01,"#4B3A2C",{seg:20}),e.cyl(0,.27,0,.018,.028,.5,"#8A6D50",{seg:8,rz:.06}),e.cyl(-.02,.6,0,.01,.016,.3,"#8A6D50",{seg:7,rz:.4}),e.cyl(.02,.62,.01,.01,.016,.28,"#8A6D50",{seg:7,rz:-.45});for(let a=0;a<70;a++){let c=s()*6.28,l=Math.acos(1-2*s()),h=.29*Math.cbrt(.25+.75*s());e.ball(Math.sin(c)*Math.sin(l)*h,1.03+Math.cos(l)*h*.95,Math.cos(c)*Math.sin(l)*h,.05+s()*.022,s.pick(["#7FA077","#6B9068","#93B189","#5C8260"]),{smooth:1,seg:6,sy:.5,ry:c,rx:s()*2})}}else if(t.v==="snake"){e.cyl(0,0,0,.15,.12,.24,o,{seg:24}),e.cyl(0,.225,0,.135,.135,.01,"#4B3A2C",{seg:20});for(let a=0;a<15;a++){let c=a*2.4,l=.02+.09*Math.sqrt(a/15),h=.42+s()*.42;e.geo(u0(),Math.sin(c)*l,.22,Math.cos(c)*l,.055,h,.055,a%3?"#4B8A55":"#8DBB63",{ry:c,rx:.1+l*.9})}}else{e.cyl(0,0,0,.17,.14,.26,o,{seg:24}),e.cyl(0,.245,0,.155,.155,.01,"#4B3A2C",{seg:20});for(let a=0;a<17;a++){let c=a*2.4,l=.3+.55*(1-a/17)+s()*.1,h=.1+.24*(a/17)+s()*.05,u=Math.sin(c)*h,f=Math.cos(c)*h;e.geo(new ai(.006,.009,1,5).toNonIndexed(),u/2,.24+l/2,f/2,1,Math.hypot(l,h),1,"#5B8A4E",{ry:c,rx:Math.atan2(h,l)}),e.geo(u0(),u,.24+l,f,.17+s()*.05,.3+s()*.07,.17,s.pick(nt.leaf),{ry:c,rx:1.15+s()*.5})}}e.pop();break}case"arrow":{let r=t.w;e.box(-.09,.012,0,r-.18,.006,.09,t.c);for(let o of[-1,1])e.box(r/2-.13,.012,o*.075,.27,.006,.085,t.c,{ry:o*.72});break}case"treadmill":eh.big(e);break;case"gadgets":Dp(e,t),eh.top(e,t.w);break;case"mat":eh.low(e);break;case"backdrop":{let r=t.w;e.box(0,.12,.03,r,1.95,.05,nt.white,{r:.015});for(let o of[-1,1])e.box(o*(r/2-.2),0,.05,.3,.12,.14,nt.steel,{r:.01});i.stage={x:t.x,y:1.095,z:t.z+.058,w:r-.08,h:1.87};break}case"standdesk":e.box(0,.66,0,1,.04,.36,nt.white,{r:.018}),e.box(0,0,0,.8,.66,.26,nt.coral,{r:.02}),e.box(0,.28,.135,.5,.05,.006,"#FFF6EC"),e.box(-.28,.7,0,.09,.17,.014,"#20282E",{r:.006,rx:-.15}),e.box(-.28,.715,.009,.075,.14,.003,"#BFEBE2",{rx:-.15,glow:.9}),e.push(.34,.7,0),i.pot(e,.05,.07,2,"flower"),e.pop();break;case"camera":for(let r=0;r<3;r++){let o=r*2.094+.5;e.box(Math.sin(o)*.12,0,Math.cos(o)*.12,.018,.92,.018,nt.steel,{ry:o,rx:-.26})}e.cyl(0,.86,0,.012,.012,.14,nt.steel,{seg:8}),e.torus(0,1.16,.02,.17,.018,"#FFF1DE",{seg:36,glow:1.9}),e.box(0,1.07,.02,.09,.18,.014,"#20282E",{r:.006}),e.box(0,1.085,.011,.076,.15,.003,"#FCE0A6",{glow:.8});break;case"softbox":e.cyl(0,0,0,.012,.012,1.5,nt.steel,{seg:8});for(let r=0;r<3;r++){let o=r*2.094;e.box(Math.sin(o)*.09,.01,Math.cos(o)*.09,.015,.012,.2,nt.steel,{ry:o})}e.box(0,1.34,.03,.27,.27,.08,"#DDE6E5",{r:.03,rx:.3}),e.box(0,1.352,.08,.24,.24,.012,"#FFF6E6",{rx:.3,glow:1.6});break;case"coats":{e.box(-.06,1.18,0,.03,.08,t.d,nt.oak,{r:.01});let r=4;for(let o=0;o<r;o++){let a=(o-1.5)*t.d/r;e.cyl(-.02,1.2,a,.009,.009,.07,nt.steel,{rz:Qr/2,center:1,seg:8}),o!==2?e.box(.01,.62+o%2*.1,a,.1,.56-o%2*.1,.18,[nt.navy,"#D9764F","",nt.mustard][o],{r:.04}):(e.box(.02,.86,a,.1,.26,.2,"#8A5A3A",{r:.03}),e.torus(0,1.14,a,.05,.007,"#6A4128",{ry:Qr/2}))}e.box(.02,0,0,.26,.2,t.d,nt.oakL,{r:.02});break}case"floorlamp":e.cyl(0,0,0,.12,.13,.02,nt.steel,{seg:24}),e.cyl(0,.02,0,.009,.009,1.2,nt.steel,{seg:8}),e.cyl(0,1.15,0,.1,.16,.22,"#FFF3E0",{seg:28,open:!0,glow:.9}),e.ball(0,1.24,0,.05,"#FFE6C2",{smooth:1,glow:2});break}e.pop(),n.pop()}var to=Math.PI,c2={manager:14,analyst:4,competitor:9,service:8,finance:6,ops:2,price:7,design:3},nh=class{constructor(t,e,n,s){this.labels=s,this.scene=t,this.plan=e,this.g=new Ee,t.add(this.g),this.r=Sn(e.id*17+3),this.sh=n,this.b=new ce,this.gl=new ce,this.walls=[],this.screens=[],this.lampAt=[],this.own=[],this.drawFloor(),this.drawWalls();for(let l of e.desks)this.desk(l);for(let l of e.items)Lp(this,l);this.drawLamps(),this.drawCeiling(),this.drawScreens(),this.statusLamps();let r=this.b.build(n.mat);if(r.renderOrder=-2,this.g.add(r),this.own.push(r.geometry),this.gl.pos.length){let l=this.gl.build(n.glass,{cast:!1,receive:!1});l.renderOrder=5,this.g.add(l),this.own.push(l.geometry)}this.tris=this.b.ix.length/3,this.b=this.gl=null;let o=e.w/2+3,a=e.d/2+3,c=[-o,-a,o*2,a*2];this.rect=c,this.ao=Yd(c,e.obstacles),this.lamp=Zd(c,nt.lamp?e.lamps.map(l=>({...l,color:nt.lamp})):e.lamps,e.bounds)}activate(){let[t,e,n,s]=this.rect;xt.uRect.value.set(t,e,1/n,1/s),xt.uAO.value=this.ao,xt.uLampMap.value=this.lamp,this.g.visible=!0}dispose(){this.scene.remove(this.g);for(let t of this.own)t.dispose?.();this.ao.dispose(),this.lamp.dispose()}plane(t,e,n,s,r,o,a={}){let c=er(o),l=(a.s||1)*c.userData.size,h=new be(e-t,s-n);h.rotateX(-to/2);let u=h.attributes.uv,f=h.attributes.position;for(let m=0;m<u.count;m++)u.setXY(m,(f.getX(m)+(t+e)/2)/l,-(f.getZ(m)+(n+s)/2)/l);let d=new zt(h,this.sh.floor(o));return d.position.set((t+e)/2,r,(n+s)/2),d.receiveShadow=!0,this.g.add(d),this.own.push(h),d}drawFloor(){let{w:t,d:e}=this.plan,n=this.b;this.plane(-t/2,t/2,-e/2,e/2,0,nt.floor,{s:.75});let s=this.plan.zones.find(r=>r.id==="kitchen");this.plane(s.x0,t/2,s.z0+.25,e/2,.006,nt.kitchen,{s:.7}),n.box(s.x0,0,(s.z0+.25+e/2)/2,.03,.012,e/2-s.z0-.25,nt.oakD)}drawWalls(){let{w:t,d:e,door:n}=this.plan,s=.14,r=(l,h,u,f,d={})=>{let m=new ce,_=new ce;u=u.sort((M,A)=>M.a-A.a);let g=-h/2,p=d.c||nt.wall,v=(M,A,w,D)=>{A-M>.005&&D-w>.005&&m.box((M+A)/2,w,-s/2,A-M,D-w,s,p)};for(let M of u){v(g,M.a,0,wi),v(M.a,M.b,0,M.y0),v(M.a,M.b,M.y1,wi),g=M.b;let A=(M.a+M.b)/2,w=M.b-M.a,D=M.y1-M.y0;if(M.door){m.box(M.a-.03,0,-s/2,.06,M.y1,s+.05,nt.steel),m.box(M.b+.03,0,-s/2,.06,M.y1,s+.05,nt.steel),m.box(A,M.y1,-s/2,w+.12,.06,s+.05,nt.steel),_.box(M.a+w*.25,.04,.42,.02,M.y1-.08,w*.48,"#fff"),m.box(M.a+.02,0,.42,.04,.05,w*.5,nt.steel),m.box(M.a+.02,M.y1-.05,.42,.04,.05,w*.5,nt.steel);continue}_.box(A,M.y0,-s/2,w,D,.012,"#fff");let L=(T,P,R,N,U=.05)=>m.box(T,P,-s/2,R,N,U,nt.steel);L(A,M.y0-.005,w,.04),L(A,M.y1-.035,w,.04),L(M.a+.02,M.y0,.04,D),L(M.b-.02,M.y0,.04,D);let I=Math.max(1,Math.round(w/.85));for(let T=1;T<I;T++)L(M.a+w*T/I,M.y0,.028,D);if(L(A,M.y0+D*.68,w,.026),m.box(A,M.y0-.045,.045,w+.12,.045,.17,nt.trim,{r:.012}),M.plants)for(let T=0;T<M.plants;T++)m.push(M.a+w*(T+.5)/M.plants,M.y0,.05),this.pot(m,.055,.07,T),m.pop()}v(g,h/2,0,wi),m.box(0,wi,-s/2,h+s*2,.05,s+.04,nt.trim),m.box(0,0,.012,h,.07,.024,nt.trim);for(let M of u)M.door&&m.box((M.a+M.b)/2,.005,.5,M.b-M.a-.2,.012,.62,nt.navy,{r:.005});d.extra?.(m,_);let E=m.build(this.sh.mat),y=_.build(this.sh.glass,{cast:!1,receive:!1});y.renderOrder=5,d.noCast&&(E.castShadow=!1);let b=new Ee;b.add(E,y),f(b),b.updateMatrixWorld(!0),E.matrixWorldNeedsUpdate=y.matrixWorldNeedsUpdate=!0,this.g.add(b),this.own.push(E.geometry,y.geometry);let S=new z(0,0,1).applyQuaternion(b.quaternion),x=b.position.clone();this.walls.push({name:l,G:b,m:E,nrm:S,pos:x,noCast:d.noCast})},o=this.plan.win.map(([l,h])=>({a:l,b:h,y0:.72,y1:2,plants:0}));r("n",t,o,l=>{l.position.set(0,0,-e/2)},{extra:l=>{let h=this.plan.panel;l.box((h[0]+h[1])/2,.07,.004,h[1]-h[0],wi-.07,.012,nt.teal)}});let a=l=>{let h=Math.floor((e-1.2)/2.4),u=[],f=(e-1.2)/h;for(let d=0;d<h;d++){let m=-e/2+.6+d*f+.22;u.push({a:m,b:m+f-.44,y0:.62,y1:2,plants:(d+l)%2?3:0})}return u};r("w",e,a(0),l=>{l.position.set(-t/2,0,0),l.rotation.y=to/2},{noCast:!1}),r("e",e,a(1),l=>{l.position.set(t/2,0,0),l.rotation.y=-to/2});let c=[{a:-n[1],b:-n[0],y0:0,y1:1.95,door:!0}];{let l=n[1]+.7,h=Math.max(1,Math.floor((t/2-.4-l)/2.6)),u=(t/2-.4-l)/h;for(let f=0;f<h;f++)c.push({a:-(l+(f+1)*u-.25),b:-(l+f*u+.25),y0:.62,y1:2})}r("s",t,c,l=>{l.position.set(0,0,e/2),l.rotation.y=to},{noCast:!0})}drawCeiling(){let{w:t,d:e}=this.plan,n=new ce,s=Math.round(t/2);for(let a=1;a<s;a++)n.box(-t/2+a*t/s,wi-.11,0,.1,.14,e,nt.oak,{r:.01});let r=n.build(this.sh.mat,{cast:!1,receive:!1}),o=new zt(new je(t,.04,e),this.ceilM=new Ie({color:nt.trim,emissive:nt.trim,roughness:1}));o.position.y=wi+.05,r.add(o),r.matrixAutoUpdate=!0,this.ceil=r,r.visible=!1,this.g.add(r),this.own.push(r.geometry,o.geometry,this.ceilM)}drawLamps(){let t=new ce;for(let n of this.plan.lamps)if(n.long){t.box(n.x,1.86,n.z,n.long,.05,.11,nt.steel,{r:.02}),t.box(n.x,1.853,n.z,n.long-.06,.012,.075,"#FFE6C2",{glow:2.2});for(let s of[-1,1])t.cyl(n.x+s*n.long*.42,1.9,n.z,.005,.005,wi-1.9,nt.steel,{seg:5})}else(n.i??1)>=1&&(t.cyl(n.x,1.95,n.z,.005,.005,wi-1.95,nt.steel,{seg:5}),t.cyl(n.x,1.8,n.z,.035,.15,.13,n.x*7%2>0?nt.mustard:nt.white,{seg:24,open:!0}),t.cyl(n.x,1.93,n.z,.03,.036,.035,nt.steel,{seg:14}),t.ball(n.x,1.82,n.z,.05,"#FFE6C2",{smooth:1,seg:14,glow:2.4}));let e=t.build(this.sh.mat,{cast:!1});e.visible=!1,this.lampM=e,this.g.add(e),this.own.push(e.geometry)}chair(t,e,n={}){for(let r=0;r<5;r++){let o=r/5*to*2;t.box(Math.sin(o)*.09,.028,Math.cos(o)*.09,.026,.018,.18,nt.steel,{ry:o}),t.ball(Math.sin(o)*.175,.02,Math.cos(o)*.175,.02,"#20272C",{smooth:1,seg:8})}if(t.cyl(0,.04,0,.02,.024,.2,nt.grey,{seg:10}),t.box(0,.3-.06,0,.36,.06,.35,e,{r:.028}),t.box(0,.3+0,.165,.045,.16,.022,nt.steel,{rx:.12}),t.box(0,.3+.1,.2,.33,.3,.045,e,{r:.022,rx:.13}),n.arms)for(let r of[-1,1])t.box(r*.19,.3-.03,.02,.02,.14,.025,nt.steel),t.box(r*.19,.3+.1,0,.045,.022,.2,nt.steel,{r:.01})}desk(t){let e=this.b,n=l0[t.role],s=xa[n.team].color,r=t.w-.05,o=t.d-.03;e.push(t.x,0,t.z,t.rot);let a=t.style==="lead"?nt.lead:nt.oakL;e.box(0,Wt-.035,0,r,.035,o,a,{r:.012});for(let u of[-1,1])e.box(u*(r/2-.09),0,o/2-.09,.032,Wt-.035,.032,nt.steel,{r:.006}),e.box(u*(r/2-.09),0,-o/2+.09,.032,Wt-.035,.032,nt.steel,{r:.006}),e.box(u*(r/2-.09),Wt-.075,0,.026,.026,o-.2,nt.steel);e.box(r/2-.24,.05,-.03,.27,.4,.42,nt.white,{r:.012});for(let u=0;u<3;u++)e.box(r/2-.24,.08+u*.125,.182,.245,.11,.008,"#E8EDEB",{r:.004}),e.box(r/2-.24,.135+u*.125,.189,.08,.01,.012,s);e.box(0,Wt-.18,-o/2+.05,r-.5,.13,.014,s),e.box(0,Wt,.24,.5,.004,.2,"#38454D",{r:0}),e.box(-.03,Wt+.004,.24,.32,.013,.11,"#F3F6F6",{r:.005});for(let u=0;u<4;u++)e.box(-.03,Wt+.017,.2+u*.026,.3,.005,.019,u===3?"#C8D2D5":"#DDE4E6");e.box(.2,Wt+.004,.25,.042,.018,.066,"#F3F6F6",{r:.009});let c=(u,f,d,m,_,g)=>{e.push(u,Wt,f,d),e.box(0,0,-.03,.17,.01,.12,nt.steel,{r:.005}),e.box(0,0,-.05,.03,.15,.02,nt.steel),e.box(0,.09,-.018,m+.022,_+.022,.022,"#20282E",{r:.008}),e.pop();let p=t.x+(u*Math.cos(t.rot)+f*Math.sin(t.rot)),v=t.z+(-u*Math.sin(t.rot)+f*Math.cos(t.rot));this.screens.push({role:t.role,x:p,y:Wt+.101+_/2,z:v,ry:t.rot+d,w:m,h:_,cell:g,off:0})},l=c2[t.role]??0;t.role==="design"?c(0,-.17,0,.66,.36,l):t.role==="analyst"?(c(-.235,-.15,.2,.43,.27,l),c(.235,-.15,-.2,.43,.27,6)):c(0,-.16,0,.5,.31,l),{manager:()=>{this.lampDesk(e,-r/2+.17,-.2,nt.mustard),this.stack(e,r/2-.2,.12,3),e.box(-r/2+.2,Wt,.2,.2,.014,.15,"#7A4B35",{r:.004})},analyst:()=>{for(let[u,f]of["#D9574F","#FFFFFF","#24425C"].entries())e.cyl(r/2-.24+u*.07,Wt,-.18,.0035,.0035,.17,nt.grey,{seg:5}),e.box(r/2-.212+u*.07,Wt+.12,-.18,.055,.042,.004,f);this.stack(e,-r/2+.17,-.1,3)},competitor:()=>{e.push(-r/2+.16,Wt,-.17),this.pot(e,.05,.07,3,"snake"),e.pop(),this.mug(e,r/2-.17,.08,"#D85A30")},service:()=>{this.lampDesk(e,r/2-.17,-.18,"#1D9E75");for(let u=0;u<3;u++)e.box(-r/2+.17,Wt,-.2+u*.05,.12,.06+u*.012,.012,["#FFF","#F6C445","#1D9E75"][u])},finance:()=>{this.stack(e,-r/2+.16,-.12,7),this.stack(e,r/2-.17,-.1,6)},ops:()=>{for(let[u,f,d,m]of[[0,0,.09,"#D9A866"],[.09,.02,.06,"#C99655"]])e.box(r/2-.24+u,Wt,-.12+f,.085,d,.09,m);this.mug(e,-r/2+.17,-.05,"#BA7517")},price:()=>{for(let u=0;u<6;u++)e.box(-r/2+.13+u%3*.05,Wt+(u>2?.045:0),-.15,.045,.045,.045,zi[u],{r:.006});this.stack(e,r/2-.17,-.1,3)},design:()=>{for(let u=0;u<5;u++)e.box(r/2-.2+u%2*.02,Wt+u*.004,.08,.13,.004,.17,["#E2656B","#E9B44C","#2F7F86","#8A6BB5","#fff"][u],{ry:u*.16-.3});this.cup(e,-r/2+.16,-.12)}}[t.role]?.(),this.lampAt.push({role:t.role,x:t.x+(r/2-.06)*Math.cos(t.rot)-(o/2-.06)*Math.sin(t.rot),z:t.z-(r/2-.06)*Math.sin(t.rot)-(o/2-.06)*Math.cos(t.rot)}),e.push(0,0,t.d/2+.2),this.chair(e,t.style==="lead"?nt.navy:s,{arms:t.style==="lead"}),e.pop(),e.pop()}mug(t,e,n,s){t.cyl(e,Wt,n,.027,.024,.06,s,{seg:16}),t.cyl(e,Wt+.056,n,.022,.022,.003,"#5B3A24",{seg:16}),t.torus(e+.032,Wt+.032,n,.015,.0045,s,{seg:14})}cup(t,e,n){t.cyl(e,Wt,n,.03,.027,.075,nt.navy,{seg:14});for(let s=0;s<6;s++)t.cyl(e+Math.sin(s)*.013,Wt+.03,n+Math.cos(s*2)*.013,.004,.004,.1+s%3*.012,zi[s],{seg:5,rz:Math.sin(s*1.7)*.18,rx:Math.cos(s*2.3)*.18})}stack(t,e,n,s){let r=Wt;for(let o=0;o<s;o++){let a=.016+this.r()*.013;t.box(e,r,n,.13+this.r()*.02,a,.18+this.r()*.02,this.r.pick(zi),{r:.004,ry:(this.r()-.5)*.4}),r+=a}}globe(t,e,n){t.cyl(e,Wt,n,.035,.04,.012,nt.oakD,{seg:16}),t.cyl(e,Wt,n,.005,.005,.05,nt.grey,{seg:6}),t.ball(e,Wt+.105,n,.058,"#4FA3C7",{smooth:1,seg:18});for(let s=0;s<7;s++){let r=s*2.4,o=Math.sin(s*1.9)*.8;t.ball(e+Math.sin(r)*Math.cos(o)*.044,Wt+.105+Math.sin(o)*.044,n+Math.cos(r)*Math.cos(o)*.044,.021,"#7DB567",{smooth:1,seg:8})}t.torus(e,Wt+.105,n,.066,.004,nt.mustard,{seg:28,ry:.5})}lampDesk(t,e,n,s){t.cyl(e,Wt,n,.045,.05,.014,nt.steel,{seg:18}),t.box(e,Wt+.01,n,.012,.18,.012,nt.steel,{rz:.2}),t.box(e-.005,Wt+.18,n+.02,.01,.012,.11,nt.steel),t.cyl(e-.005,Wt+.145,n+.08,.02,.048,.055,s,{seg:18,open:!0}),t.ball(e-.005,Wt+.155,n+.08,.02,"#FFE6C2",{smooth:1,glow:2})}pot(t,e,n,s,r){let o=nt.pot[s%4],a=this.r;if(t.cyl(0,0,0,e,e*.78,n,o,{seg:18}),t.cyl(0,n-.006,0,e*.9,e*.9,.004,"#4B3A2C",{seg:16}),r||=["fern","cactus","flower","snake"][s%4],r==="cactus")t.ball(0,n+e*.8,0,e*.72,"#5FA25E",{smooth:1,sy:1.35,seg:14}),t.ball(e*.6,n+e*1.1,0,e*.32,"#6DB06A",{smooth:1,sy:1.3}),t.ball(0,n+e*1.75,0,e*.2,"#F29BB4",{smooth:1});else if(r==="snake")for(let c=0;c<7;c++){let l=c*.9;t.box(Math.sin(l)*e*.4,n,Math.cos(l)*e*.4,e*.34,e*(2.2+a()*1.4),e*.08,c%2?"#4E8F52":"#79B567",{ry:l,rx:.16,r:e*.035>.004?.004:0})}else{for(let c=0;c<13;c++){let l=c*2.4,h=.3+a()*.7;t.ball(Math.sin(l)*e*h*1.2,n+e*(.45+(1-h)*1.5+a()*.3),Math.cos(l)*e*h*1.2,e*.42,a.pick(nt.leaf),{smooth:1,seg:7,sy:.55,ry:l,rx:.5})}if(r==="flower")for(let c=0;c<6;c++){let l=c*1.1;t.ball(Math.sin(l)*e*.85,n+e*(1.7+a()*.5),Math.cos(l)*e*.85,e*.27,a.pick(["#F29BB4","#F6C445","#E2656B","#FFFFFF"]),{smooth:1,seg:8})}}}drawScreens(){let t=this.screens.length,e=new be(1,1),n=this.sh.atlas,s=new Float32Array(t),r=this.lit=new Mi(new Float32Array(t).fill(.2),1);this.screens.forEach((h,u)=>{s[u]=h.cell}),e.setAttribute("aCell",new Mi(s,1)),e.setAttribute("aLit",r);let o=new yn(e,new _e({uniforms:{map:{value:n}},vertexShader:"attribute float aCell, aLit; varying vec2 vU; varying float vL; void main(){ vU = (uv + vec2(mod(aCell, 4.0), 3.0 - floor(aCell / 4.0 + 0.01))) / 4.0; vL = aLit; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D map; varying vec2 vU; varying float vL; void main(){ vec3 c = texture2D(map, vU).rgb; gl_FragColor = vec4(mix(vec3(0.045, 0.06, 0.07), c, vL), 1.0);
#include <colorspace_fragment>
}`}),t),a=new Oe;this.screens.forEach((h,u)=>{a.position.set(h.x+Math.sin(h.ry)*-.004,h.y,h.z+Math.cos(h.ry)*-.004),a.rotation.set(0,h.ry,0),a.scale.set(h.w,h.h,1),a.translateZ(.0015),a.updateMatrix(),o.setMatrixAt(u,a.matrix)}),o.frustumCulled=!1,this.g.add(o),this.own.push(e,o.material);let c=(h,u,f,d=0)=>{let m=Jd(u,f),_=new zt(new be(h.w,h.h),Hn(new Ie({map:m.t,roughness:.6}),{}));return _.position.set(h.x,h.y,h.z),_.rotation.x=d,_.receiveShadow=!0,this.g.add(_),this.own.push(_.geometry,_.material,m.t),m};this.wallP=c({...this.wall,z:this.wall.z+0},Math.round(this.wall.w*260),Math.round(this.wall.h*260));{let h=c(this.plate,480,95,-.2),{x:u}=h;this.g.children.at(-1).rotation.set(.2,to,0,"YXZ"),u.fillStyle="#fff",u.fillRect(0,0,480,95),u.fillStyle="#24425C",u.font=`700 58px ${Rn}`,u.textAlign="center",u.fillText(this.labels.desk,240,68),h.done()}if(this.stage){let h=c(this.stage,Math.round(this.stage.w*220),Math.round(this.stage.h*220)),{x:u,w:f,h:d}=h;Ip(u,f,d,this.labels.poster),h.done()}for(let h of this.boothSigns||[]){let u=c({...h,h:.11,z:h.z+.002},360,48);u.x.fillStyle="#E9B44C",u.x.fillRect(0,0,360,48),u.x.fillStyle="#1E323F",u.x.font=`700 36px ${Rn}`,u.x.textAlign="center",u.x.fillText(h.text,180,37),u.done()}let l=(h,u,f,d)=>{let m=new yn(new je(u,f,d),this.sh.plain,h);return m.count=0,m.castShadow=!0,m.frustumCulled=!1,this.g.add(m),this.own.push(m.geometry),m};this.inboxM=l(12,.25,.018,.19),this.bookM=l(60,1,1,1),this.phone&&(this.phoneL=new zt(new bn(.035,14,10),new qe({color:"#59666C"})),this.phoneL.position.set(this.phone.x+.42,this.phone.y+.17,this.phone.z-.1),this.g.add(this.phoneL),this.own.push(this.phoneL.geometry,this.phoneL.material))}statusLamps(){let t=this.lampAt.length,e=new bn(.032,16,12),n=this.stateM=new yn(e,new qe({toneMapped:!1}),t),s=new Oe;this.lampAt.forEach((r,o)=>{s.position.set(r.x,Wt+.03,r.z),s.updateMatrix(),n.setMatrixAt(o,s.matrix),n.setColorAt(o,new Rt("#8A949B"))}),n.frustumCulled=!1,this.g.add(n),this.own.push(e,n.material)}sync(t){let e=this._c||=new Rt,n=this._o||=new Oe;this.screens.forEach((o,a)=>{this.lit.array[a]=t.screenOf(o.role)}),this.lit.needsUpdate=!0,this.lampAt.forEach((o,a)=>this.stateM.setColorAt(a,e.set(t.lampOf(o.role)))),this.stateM.instanceColor.needsUpdate=!0;let s=t.papers();this.inboxM.count=Math.min(12,s.length);for(let o=0;o<this.inboxM.count;o++)n.position.set(this.inbox.x,this.inbox.y+.009+o*.017,this.inbox.z),n.rotation.set(0,Math.sin(o*2.3)*.08,0),n.scale.set(1,1,1),n.updateMatrix(),this.inboxM.setMatrixAt(o,n.matrix),this.inboxM.setColorAt(o,e.set(xa[l0[s[o]].team].color));if(this.inboxM.instanceMatrix.needsUpdate=!0,this.inboxM.instanceColor&&(this.inboxM.instanceColor.needsUpdate=!0),this.booked)return;this.booked=!0;let r=this.bookM.count=Math.min(this.books.length,60);for(let o=0;o<r;o++){let a=this.books[o];n.position.set(a.x,a.y+a.h/2,a.z),n.rotation.set(0,0,0),n.scale.set(a.w,a.h,.17),n.updateMatrix(),this.bookM.setMatrixAt(o,n.matrix),this.bookM.setColorAt(o,e.set(zi[o%zi.length]))}this.bookM.instanceMatrix.needsUpdate=!0,this.bookM.instanceColor&&(this.bookM.instanceColor.needsUpdate=!0)}cut(t){let{w:e,d:n}=this.plan,s=Math.abs(t.x)<e/2&&Math.abs(t.z)<n/2&&t.y<wi;this.ceil.visible=this.lampM.visible=s,s&&(this.ceilM.emissiveIntensity=.42-.24*xt.uNight.value);for(let r of this.walls)r.G.visible=s||(t.x-r.pos.x)*r.nrm.x+(t.z-r.pos.z)*r.nrm.z>.05;return this.cutKey=s+this.walls.map(r=>+r.G.visible).join(""),s}};function Np(){let i=Hn(new Ie({vertexColors:!0,roughness:.72,metalness:0}),{glow:!0}),t=new _e({transparent:!0,depthWrite:!1,side:tn,uniforms:{uNight:xt.uNight,uSky:xt.uSky},vertexShader:"varying vec3 vP, vN; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fragmentShader:`varying vec3 vP, vN; uniform float uNight; uniform vec3 uSky; void main(){ vec3 v = normalize(cameraPosition - vP); float f = pow(1.0 - abs(dot(v, normalize(vN))), 3.0); vec3 c = mix(vec3(0.80, 0.92, 0.94), uSky, 0.3 + 0.4 * f) * (1.0 - uNight * 0.5); float s = smoothstep(0.93, 0.95, sin((vP.x + vP.z) * 2.2 + vP.y * 2.0)) * 0.05; gl_FragColor = vec4(c, 0.10 + 0.38 * f + s);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),e={};return{mat:i,glass:t,plain:Hn(new Ie({roughness:.7}),{}),atlas:$d(),floor:n=>e[n]||=Hn(new Ie({map:er(n),roughness:{terrazzo:.35,tech:.3,wet:.18,marble:.3}[n]??.62}),{floor:!0})}}var qn=Math.PI,h2=.85;function u2(i,t,e,n){let s=d=>d-t/2,r=d=>d-e/2,o={id:i,w:t,d:e,door:[s(n[0]),s(n[1])],desks:[],items:[],spots:[],obstacles:[],zones:[],lamps:[],teams:[]},a=(d,m,_,g,p)=>[d+g*Math.cos(_)+p*Math.sin(_),m-g*Math.sin(_)+p*Math.cos(_)],c=(d,m,_,g)=>o.obstacles.push({x0:Math.min(d,_),z0:Math.min(m,g),x1:Math.max(d,_),z1:Math.max(m,g)}),l=(d,m,_,g,p=0)=>{let v=Math.round(Math.abs(p)/(qn/2))%2,E=v?g:_,y=v?_:g;c(d-E/2,m-y/2,d+E/2,m+y/2)},h=(d,m,_,g,p,v,E,y={})=>{let b={id:`${d}${o.spots.length}`,kind:d,x:m,z:_,yaw:g,pose:p,ax:v??m,az:E??_,...y};return o.spots.push(b),b},u=(d,m,_,g=0,p={})=>{o.items.push({type:d,x:m,z:_,rot:g,...p})};return{P:o,X:s,Z:r,item:u,spot:h,obs:c,obc:l,loc:a,zone:(d,m,_,g,p,v)=>o.zones.push({id:d,name:m,x0:s(_),z0:r(g),x1:s(_+p),z1:r(g+v)}),desk(d,m,_,g,p=1.7,v=h2,E="std",y={}){let b=s(m),S=r(_),[x,M]=a(b,S,g,0,v/2+.2),[A,w]=a(b,S,g,0,v/2+.72),[D,L]=a(b,S,g,y.vx??.62,v/2+.62),I={role:d,x:b,z:S,rot:g,w:p,d:v,style:E,seat:{id:`desk-${d}`,kind:"desk",x,z:M,yaw:qn+g,ax:A,az:w,pose:"type"},visitor:{x:D,z:L,yaw:Math.atan2(x-D,M-L)}};if(o.desks.push(I),l(b,S,p,v,g),l(x,M,.34,.3,g),y.submit){let[T,P]=a(b,S,g,0,-(v/2+.34));I.submit={id:`submit-${d}`,dynamic:!0,kind:"submit",x:T,z:P,ax:T,az:P,yaw:g,pose:"give"}}return I},taskwall(d,m){u("taskwall",s(d+m/2),r(.09),0,{w:m}),c(s(d),r(0),s(d+m),r(.2));let _=Math.max(3,Math.round(m/1.5));for(let g=0;g<_;g++){let p=s(d+m*(g+.5)/_);h("wall",p,r(.58),qn,"write",p,r(.78),{label:"\u66F4\u65B0\u4EFB\u52A1\u5899"})}},library(d,m,_,g=.45){u("library",s(d+_/2),r(m+g/2),0,{w:_,d:g}),c(s(d),r(m),s(d+_),r(m+g));let p=Math.max(2,Math.round(_/1.2));for(let v=0;v<p;v++){let E=s(d+_*(v+.5)/p);h("library",E,r(m+g+.33),qn,"shelf",E,r(m+g+.5),{label:"\u67E5\u8D44\u6599"})}},table(d,m,_,g,p,v,E=!0,y={}){let b=s(m),S=r(_);u("meettable",b,S,0,{w:g,d:p,...y}),l(b,S,g,p);let x=(M,A,w,D,L)=>{u("chair",M,A,w+qn,{c:y.chair||"#2F7F86"}),l(M,A,.34,.34),h("meet",M,A,w,"sitmeet",D,L,{room:d})};for(let M=0;M<v;M++){let A=b+(M-(v-1)/2)*(g/v)*.98;x(A,S-p/2-.2,0,A,S-p/2-.62),x(A,S+p/2+.2,qn,A,S+p/2+.62)}E&&(x(b-g/2-.2,S,qn/2,b-g/2-.62,S),x(b+g/2+.2,S,-qn/2,b+g/2+.62,S))},booth(d,m,_,g,p,v="s"){let E=s(m+g/2),y=r(_+p/2);u("booth",E,y,0,{w:g,d:p,open:v,kind:d});let b=.06;c(s(m),r(_),s(m+g),r(_)+b),c(s(m),r(_),s(m)+b,r(_+p)),c(s(m+g)-b,r(_),s(m+g),r(_+p)),c(s(m),r(_+p)-b,s(m+g*.24),r(_+p)),c(s(m+g*.76),r(_+p)-b,s(m+g),r(_+p)),d==="phone"?h("booth",E,y-.05,0,"phone",E,y+.12,{label:"\u7535\u8BDD\u95F4"}):(h("quiet",E,y-.12,0,"tablet",E,y+.32,{label:"\u9759\u97F3\u95F4"}),l(E,y-.16,.5,.34))},kitchen(d,m,_,g){let p=Math.floor(_/.8),v=s(d+_/2);u("counter",v,r(m+.21),0,{w:_-.5,d:.42}),c(s(d+.25),r(m),s(d+_-.25),r(m+.42));for(let S=0;S<Math.max(2,p-2);S++){let x=s(d+.7+S*.85);h("bar",x,r(m-.32),0,"order",x,r(m-.4))}let E=_-1.2,y=r(m+g-.42);u("longtable",v,y,0,{w:E,d:.62}),l(v,y,E,.62);let b=Math.max(3,Math.floor(E/.72));for(let S=0;S<b;S++){let x=v+(S-(b-1)/2)*(E/b);u("stool",x,y-.55,0,{}),l(x,y-.55,.26,.26),h("cafe",x,y-.55,0,"drink",x,y-.88,{seatTop:!0})}},sofa(d,m,_,g,p){let v=s(d+_/2),E=r(m+.42);u("rug",v,r(m+g/2+.1),0,{w:_+.3,d:g+.1,c:"#2E8C94",style:1}),u("sofa",v,E,0,{w:p*.66+.4}),l(v,E-.05,p*.66+.4,.72);for(let y=0;y<p;y++){let b=v+(y-(p-1)/2)*.66;h("rest",b,E+.06,0,"lounge",b,E+.56,{label:"\u6C99\u53D1\u533A"})}u("coffeetable",v,r(m+g-.12),0,{w:.9,d:.45}),l(v,r(m+g-.12),.9,.45)},owner(d,m,_,g){let p=s(d),v=r(m);u("owner",p,v,0,{w:_,d:g}),l(p,v,_,g),l(p,v+g/2+.28,.46,.4),o.owner={x:p,z:v,w:_,d:g,seat:[p,v+g/2+.24]};for(let E of[-1.7,-.57,.57,1.7])h("owner",p+E*_*.24,v-g/2-.36,0,"give",p+E*_*.24,v-g/2-.5)},lab(d,m,_,g,p){let v=s(d),E=r(m);u("rug",v+_/2,E+g/2,0,{w:_+.1,d:g+.25,c:"#BFE0D6"}),u("treadmill",v+.8,E+.42,0,{}),l(v+.8,E+.42,1.5,.62),h("lab",v+.62,E+.92,qn,"bench",v+.62,E+1.05);let y=p>2?1.5:1,b=v+(p>2?2.9:p>1?2.55:2.5);u("gadgets",b,E+.32,0,{w:y,d:.5}),l(b,E+.32,y,.5);let S=p>2?2:1;for(let x=0;x<S;x++){let M=b+(x-(S-1)/2)*.75;h("lab",M,E+.88,qn,"bench",M,E+1.05,{label:"\u5728\u4F53\u9A8C\u533A\u8BD5\u7528\u4EA7\u54C1"})}if(p>1){let x=v+_-(p>2?.95:.45);u("mat",x,E+(p>2?.5:.75),p>2?0:qn/2,{}),p>2?l(x,E+.5,1.5,.6):l(x,E+.75,.6,1.5)}},studio(d,m,_,g){let p=s(d+_/2),v=r(m);u("backdrop",p,v,0,{w:Math.min(_,3.4)}),c(p-Math.min(_,3.4)/2,v-.1,p+Math.min(_,3.4)/2,v+.12),u("rug",p,v+g*.52,0,{w:Math.min(_,3.4)-.1,d:g*.86,c:"#F3C9C2"}),u("standdesk",p,v+1,0,{}),l(p,v+1,1,.36),h("studio",p,v+.56,0,"talk",p-.75,v+.56,{label:"\u5728\u76F4\u64AD\u89D2\u5F55\u5185\u5BB9"}),u("camera",p,v+g-.32,qn,{}),l(p,v+g-.32,.4,.3),u("softbox",p+Math.min(_,3.4)/2-.1,v+.95,-1.9,{}),l(p+Math.min(_,3.4)/2-.1,v+.95,.3,.3);let E=h("studio",p-.5,v+g-.3,qn,"order",p-.62,v+g-.12,{label:"\u5728\u76F4\u64AD\u89D2\u770B\u955C\u5934"});E.cam=1},solid(d,m,_,g,p,v=0,E={}){u(d,s(m),r(_),v,{w:g,d:p,...E}),l(s(m),r(_),g,p,v)},deco:(d,m,_,g=0,p={})=>u(d,s(m),r(_),g,p),lamp:(d,m,_=2.6,g=1,p={})=>o.lamps.push({x:s(d),z:r(m),r:_,i:g,color:"#FFC98A",y:1.95,...p}),team:(d,m,_,g,p)=>o.teams.push({id:d,x0:s(m),z0:r(_),x1:s(g),z1:r(p)})}}function Up(i,t,e,n,s,r,o){let a=(c,l,h)=>c.forEach((u,f)=>i.desk(u,t+(f-(c.length-1)/2)*r,l,h,r,o));a(n,e+o/2,qn),a(s,e+o*1.5,0)}function f2(){let i=u2(8,18,11,[1,2.8]);i.zone("kitchen","",11.5,7.6,6.3,3.2),i.library(.35,.16,2.8),i.booth("phone",3.75,.08,1.65,1.6),i.taskwall(6,6.2),i.item("rug",i.X(9.1),i.Z(2.85),0,{w:3.7,d:2.5,c:"#E9B44C"}),i.table("M1",9.1,2.85,2.1,.95,2),i.studio(13.6,.15,4.1,2.7),i.item("rug",i.X(3.4),i.Z(5.4),0,{w:4,d:3.1,c:"#CFE3E2"}),Up(i,3.4,4.55,["analyst","competitor"],["finance"],1.7,.85),i.item("rug",i.X(14.7),i.Z(5.25),0,{w:4,d:3.1,c:"#F2DCC0"}),Up(i,14.7,4.4,["ops","design"],["price","service"],1.7,.85),i.desk("manager",9.1,5.4,0,1.75,.9,"lead"),i.lab(.35,7.4,3.9,1.5,2),i.sofa(4.6,8.3,2.5,1.6,3),i.owner(9.15,8.55,3.4,1.2),i.kitchen(11.6,7.95,6,2.7),i.solid("plant",5.85,1.15,.4,.4,0,{v:"snake",s:1}),i.solid("plant",13,.45,.45,.45,0,{v:"olive",s:1.2}),i.solid("plant",17.55,3.5,.45,.45,0,{v:"monstera",s:1.1}),i.solid("plant",17.5,7.1,.45,.45,0,{v:"snake",s:1.05}),i.solid("plant",.5,4.3,.45,.45,0,{v:"monstera",s:1.05}),i.solid("plant",11.3,10.5,.5,.5,0,{v:"olive",s:1.15}),i.solid("plant",3.6,10.5,.45,.45,0,{v:"monstera",s:1.1}),i.solid("coats",.38,9.9,.3,.9),i.solid("floorlamp",7.2,10.5,.3,.3);for(let[t,e,n,s]of[[3.4,5.4,3.2,{long:2.2}],[14.7,5.25,3.2,{long:2.2}],[9.1,5.3,3.4,{long:3.6}],[9.1,2.85,2.6],[15.6,1.6,3],[1.35,2.7,2],[2.3,8.1,2.6],[5.85,9,2.2],[9.15,8.5,2.6],[14.6,9.5,3.4,{long:2.8}],[7.8,.9,2.4],[10.6,.9,2.4]])i.lamp(t,e,n,1,s);return i.P}var d2,Bp=()=>d2||=p2(f2());function p2(i){let t=i.w/2,e=i.d/2;i.obstacles.push({x0:-t-.3,x1:t+.3,z0:-e-.3,z1:-e+.02},{x0:-t-.3,x1:-t+.02,z0:-e,z1:e},{x0:t-.02,x1:t+.3,z0:-e,z1:e},{x0:-t-.3,x1:i.door[0],z0:e-.02,z1:e+.2},{x0:i.door[1],x1:t+.3,z0:e-.02,z1:e+.2}),i.seatOf=Object.fromEntries(i.desks.map(n=>[n.role,n])),i.entry={x:(i.door[0]+i.door[1])/2,z:e+1.1};{let n=i.items.find(s=>s.type==="taskwall");i.panel=[n.x-n.w/2-.15,n.x+n.w/2+.15],i.win=[]}return i.bounds={x0:-t,x1:t,z0:-e,z1:e},i}var ih=class{constructor(t){let e=this.X0=-t.w/2-.6,n=this.Z0=-t.d/2-.6,s=this.X1=t.w/2+.6,r=this.Z1=t.d/2+2.2,o=this.NX=Math.ceil((s-e)/.16),a=this.NZ=Math.ceil((r-n)/.16),c=t.obstacles;this.seed=[t.entry.x,t.d/2-.6],this.block=new Uint8Array(o*a),this.cost=new Uint8Array(o*a);for(let l of c)this.#t(l,.17,this.block,1);for(let l of c)this.#t(l,.17+.22,this.cost,1);this.g=new Float32Array(o*a),this.from=new Int32Array(o*a),this.mark=new Uint32Array(o*a),this.closed=new Uint32Array(o*a),this.stamp=0,this.heap=new Int32Array(o*a),this.f=new Float32Array(o*a),this.#e()}#t(t,e,n,s){let{X0:r,Z0:o,NX:a,NZ:c}=this,l=Math.max(0,Math.ceil((t.x0-e-r)/.16-.5)),h=Math.min(a-1,Math.floor((t.x1+e-r)/.16-.5)),u=Math.max(0,Math.ceil((t.z0-e-o)/.16-.5)),f=Math.min(c-1,Math.floor((t.z1+e-o)/.16-.5));for(let d=u;d<=f;d++)for(let m=l;m<=h;m++)n[d*a+m]=s}#e(){let{NX:t,NZ:e}=this,n=new Uint8Array(t*e),s=[this.cell(...this.seed)];for(n[s[0]]=1;s.length;){let r=s.pop(),o=r%t,a=r/t|0;for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=o+c,u=a+l;if(h<0||u<0||h>=t||u>=e)continue;let f=u*t+h;!n[f]&&!this.block[f]&&(n[f]=1,s.push(f))}}this.reach=n}cell(t,e){let{X0:n,Z0:s,NX:r,NZ:o}=this,a=Math.min(r-1,Math.max(0,Math.floor((t-n)/.16)));return Math.min(o-1,Math.max(0,Math.floor((e-s)/.16)))*r+a}cx(t){return this.X0+(t%this.NX+.5)*.16}cz(t){return this.Z0+((t/this.NX|0)+.5)*.16}free(t,e){return t>this.X0&&t<this.X1&&e>this.Z0&&e<this.Z1&&this.reach[this.cell(t,e)]===1}nearest(t,e,n=14){let{NX:s,NZ:r}=this,o=this.cell(t,e);if(this.reach[o])return o;let a=o%s,c=o/s|0,l=-1,h=1e9;for(let u=1;u<=n;u++){for(let f=c-u;f<=c+u;f++)for(let d=a-u;d<=a+u;d++){if(d<0||f<0||d>=s||f>=r||Math.max(Math.abs(d-a),Math.abs(f-c))!==u)continue;let m=f*s+d;if(!this.reach[m])continue;let _=(this.cx(m)-t)**2+(this.cz(m)-e)**2;_<h&&(h=_,l=m)}if(l>=0)return l}return-1}los(t,e,n,s){let r=Math.hypot(n-t,s-e),o=Math.ceil(r/(.16*.2));for(let a=1;a<o;a++){let c=a/o,l=this.cell(t+(n-t)*c,e+(s-e)*c);if(!this.reach[l])return!1}return!0}path(t,e,n,s){let{NX:r,NZ:o}=this,a=this.nearest(t,e),c=this.nearest(n,s);if(a<0||c<0)return null;if(a===c)return[[n,s]];let l=++this.stamp,{g:h,f:u,from:f,mark:d,closed:m,heap:_,reach:g,cost:p}=this,v=c%r,E=c/r|0,y=0,b=I=>{let T=Math.abs(I%r-v),P=Math.abs((I/r|0)-E);return(T>P?T+.414*P:P+.414*T)*1.02},S=I=>{let T=y++;for(;T>0;){let P=T-1>>1;if(u[_[P]]<=u[I])break;_[T]=_[P],T=P}_[T]=I},x=()=>{let I=_[0],T=_[--y],P=0;for(;;){let R=2*P+1;if(R>=y||(R+1<y&&u[_[R+1]]<u[_[R]]&&R++,u[_[R]]>=u[T]))break;_[P]=_[R],P=R}return _[P]=T,I};h[a]=0,u[a]=b(a),d[a]=l,f[a]=-1,S(a);let M=!1;for(;y>0;){let I=x();if(m[I]===l)continue;if(m[I]=l,I===c){M=!0;break}let T=I%r,P=I/r|0;for(let R=-1;R<=1;R++)for(let N=-1;N<=1;N++){if(!N&&!R)continue;let U=T+N,O=P+R;if(U<0||O<0||U>=r||O>=o)continue;let Y=O*r+U;if(!g[Y]||m[Y]===l||N&&R&&(!g[P*r+U]||!g[O*r+T]))continue;let Z=h[I]+(N&&R?1.414:1)*(p[Y]?1.7:1);(d[Y]!==l||Z<h[Y])&&(d[Y]=l,h[Y]=Z,u[Y]=Z+b(Y),f[Y]=I,y<_.length&&S(Y))}}if(!M)return null;let A=[];for(let I=c;I!==-1;I=f[I])A.push(I);A.reverse();let w=A.map(I=>[this.cx(I),this.cz(I)]);w[w.length-1]=[n,s];let D=[],L=0;for(;L<w.length-1;){let I=Math.min(w.length-1,L+14);for(;I>L+1&&!this.los(w[L][0],w[L][1],w[I][0],w[I][1]);)I--;D.push(w[I]),L=I}return D}};var m2=Math.PI*2,Op=i=>(i=(i+Math.PI)%m2,i<0?i+Math.PI:i-Math.PI),kp=1e9,zp={running:"#2F9BFF",waiting:"#FF9F1A",human:"#FF9F1A",failed:"#FF3B30",idle:"#35C46A",request:"#35C46A",off:"#8A949B"},g2={running:"type",human:"raise",failed:"stuck"},sh=class{constructor(t=11){this.plan=Bp(),this.nav=new ih(this.plan),this.rng=Sn(t),this.t=0,this.still=!1,this.occupied=new Map,this.agents=a0.map((e,n)=>{let s=this.plan.seatOf[e.id],r=s.seat;return{id:e.id,role:e,index:n,desk:s,x:r.x,z:r.z,y:0,yaw:r.yaw,at:null,act:null,path:null,pi:0,vis:"sitidle",speed:.98+this.rng()*.2,carry:null,lookAt:null,talk:0,phase:(n*7.31+2)%19,ox:0,oz:0,visible:!1,status:null,waiting:0}}),this.byId=new Map(this.agents.map(e=>[e.id,e]))}setState(t,e){let n=e&&!this.still,s=!e&&this.still;this.still=e;for(let r of t){let o=this.byId.get(r.id);if(!o)continue;let a=o.status;o.waiting=r.waiting,o.status=r.status,a===null?this.#s(o):e?(n||a!==r.status)&&this.#s(o):a!==r.status?a==="running"&&r.finished&&r.status!=="off"?this.#h(o):this.#o(o):s&&this.#o(o)}}screenOf(t){let e=this.byId.get(t);return!e?.visible||!e.act?0:e.act.kind==="work"&&e.act.phase==="do"?1:.06}lampOf(t){return zp[this.byId.get(t)?.status]||zp.off}papers(){return this.agents.flatMap(t=>Array.from({length:t.waiting},()=>t.id))}#t(t){return!this.occupied.has(t.id)}#e(t){for(let[e,n]of this.occupied)n===t.id&&this.occupied.delete(e)}#n(t){let e=this.plan.spots.filter(n=>n.kind===t&&this.#t(n));return e.length?this.rng.pick(e):null}#r(t){if(t.status==="waiting"){let s=(t.act?.kind==="approve"?t.act.spot:null)||this.plan.spots.find(r=>r.kind==="owner"&&this.#t(r));if(s)return{kind:"approve",spot:s,vis:"give",carry:"folder"}}let e=g2[t.status]||"sitidle";return{kind:t.status==="running"?"work":"desk",spot:t.desk.seat,vis:e,carry:null}}#s(t){if(this.#e(t),t.path=null,t.ox=t.oz=0,t.status==="off"){t.visible=!1,t.act=null,t.at=null;return}let e=this.#r(t),n=e.spot;this.occupied.set(n.id,t.id),Object.assign(t,{x:n.x,z:n.z,yaw:n.yaw,at:n,carry:e.carry,visible:!0}),t.y=n.y||0,t.vis=e.vis;let s=this.still?kp:this.t+this.rng.range(3,20);t.act={kind:e.kind,spot:n,phase:"do",vis:e.vis,end:s}}#i(t,e,n,s,r={}){this.#e(t),this.occupied.set(n.id,t.id),t.visible||(t.x=this.plan.entry.x,t.z=this.plan.entry.z,t.yaw=Math.PI,t.at=null,t.visible=!0),t.act={kind:e,spot:n,dur:s,end:0,phase:"travel",k:0,...r},t.at===n?this.#l(t):t.at?Object.assign(t.act,{phase:"exit",fromX:t.x,fromZ:t.z,exitTo:[t.at.ax,t.at.az]}):this.#a(t)}#a(t){let e=t.act.spot;t.path=this.nav.path(t.x,t.z,e.ax,e.az)||[[e.ax,e.az]],t.pi=0,t.act.phase="travel",t.at=null}#l(t){let e=t.act.spot;Object.assign(t.act,{phase:"do",end:this.t+t.act.dur}),t.at=e,t.x=e.x,t.z=e.z,t.path=null,t.act.kind==="leave"&&(t.visible=!1,t.act=null,t.at=null,this.#e(t))}#o(t){if(t.act?.next&&t.status===t.act.forStatus){let n=t.act.next;t.act.next=null,n();return}if(t.status==="off"){if(!t.visible)return;let n=this.plan.entry;t.carry=null;let s={id:`door-${t.id}`,x:n.x,z:n.z,ax:n.x,az:n.z,yaw:0,pose:"walk"};this.#i(t,"leave",s,0);return}if(t.status==="idle"||t.status==="request"){this.#c(t);return}let e=this.#r(t);t.carry=e.carry,this.#i(t,e.kind,e.spot,kp,{vis:e.vis})}#h(t){t.act={...t.act,kind:"cheer",phase:"do",vis:"cheer",end:this.t+2.6,next:null}}#c(t){let e=this.rng();if(t.carry=null,e<.3){let n=this.#n("bar"),s=this.#n("cafe");if(n&&s){let r=t.status,o=()=>{t.carry="cup";let a=this.#t(s)?s:this.#n("cafe");if(!a)return this.#c(t);this.#i(t,"coffee",a,this.rng.range(20,45),{vis:"drink"})};this.#i(t,"coffee",n,this.rng.range(4,7),{vis:"order",next:o,forStatus:r});return}}if(e<.52){let n=this.#n("rest");if(n)return this.#i(t,"rest",n,this.rng.range(25,50),{vis:"lounge"})}if(e<.66){let n=this.#n("library");if(n)return this.#i(t,"library",n,this.rng.range(8,16),{vis:"shelf"})}this.#i(t,"desk",t.desk.seat,this.rng.range(25,55),{vis:"sitidle"})}step(t){if(this.still){this.t+=t;return}let e=t;for(;e>1e-6;){let n=Math.min(e,.25);this.#u(n),e-=n}}#u(t){this.t+=t;let e=[];for(let n of this.agents){let s=n.act;if(!s)continue;let r=s.spot,o=n.yaw;if(s.phase!=="do"&&(n.y=0),s.phase==="exit"){s.k+=t/.5;let c=Math.min(1,s.k);n.x=s.fromX+(s.exitTo[0]-s.fromX)*c,n.z=s.fromZ+(s.exitTo[1]-s.fromZ)*c,n.vis=c>.45?"walk":"rise",c>=1&&this.#a(n)}else if(s.phase==="travel")o=this.#f(n,s,t),e.push(n);else if(s.phase==="enter"){s.k+=t/.45;let c=Math.min(1,s.k);n.x=s.fromX+(r.x-s.fromX)*c,n.z=s.fromZ+(r.z-s.fromZ)*c,o=r.yaw,n.vis=c<.5?"walk":s.vis||r.pose,c>=1&&this.#l(n)}else o=s.vis==="cheer"?n.yaw:r.yaw,n.y=r.y||0,n.seatTop=!!r.seatTop,n.vis=s.vis||r.pose,this.t>=s.end&&this.#o(n);let a=Op(o-n.yaw);n.yaw=Op(n.yaw+a*Math.min(1,t*9))}this.#d(e,t)}#f(t,e,n){let s=t.speed*n,r=t.yaw;for(t.vis="walk";s>0&&t.path&&t.pi<t.path.length;){let[o,a]=t.path[t.pi],c=o-t.x,l=a-t.z,h=Math.hypot(c,l);h<=s+1e-6?(t.x=o,t.z=a,s-=h,t.pi++):(t.x+=c/h*s,t.z+=l/h*s,s=0),h>.001&&(r=Math.atan2(c,l))}return(!t.path||t.pi>=t.path.length)&&Object.assign(e,{phase:"enter",k:0,fromX:t.x,fromZ:t.z}),r}#d(t,e){for(let r of t){let o=0,a=0;for(let h of t){if(r===h)continue;let u=r.x+r.ox-h.x-h.ox,f=r.z+r.oz-h.z-h.oz,d=u*u+f*f;if(d<.36&&d>1e-6){let m=Math.sqrt(d),_=(.6-m)/m;o+=u*_,a+=f*_}else d<=1e-6&&(o+=r.index%2?.1:-.1)}let c=r.ox+o*e*5,l=r.oz+a*e*5;(o||a)&&this.nav.free(r.x+c,r.z+l)&&Math.hypot(c,l)<.45&&(r.ox=c,r.oz=l)}let n=Math.exp(-e*1.6),s=Math.exp(-e*8);for(let r of this.agents){let o=r.act?.phase==="travel"?n:s;r.ox*=o,r.oz*=o}}};var Yn={value:new Rt("#19C3FF")},is={value:0};var ar={},ln=Math.PI,Gp=`
#include <colorspace_fragment>
}`,f0=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,eo=`float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
`,x2=eo+`float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
`;Object.assign(ar,{RAW:Gp,END:f0,H21:eo,VN:x2});var Zn=i=>new _e({transparent:!0,depthWrite:!1,blending:Js,side:tn,fog:!1,...i}),ii="varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }",fi=class{constructor(t,e){this.scene=t,this.sh=e,this.g=new Ee,t.add(this.g),this.own=[],this.anim=[],this.r=Sn(11),this.o=new Oe,this.c=new Rt,this.vm=this.keep(Hn(new Ie({vertexColors:!0,roughness:.85}),{glow:!0}))}keep(...t){return this.own.push(...t),t[0]}mesh(t,e,n=0,s=0,r=0,o=this.g){let a=new zt(t,e);return a.position.set(n,s,r),o.add(a),this.keep(t,e),a}build(t,e=this.g,n={cast:!1,receive:!1}){let s=t.build(this.vm,n);return s.matrixAutoUpdate=!0,e.add(s),this.keep(s.geometry),s}inst(t,e,n,s,r=this.g){let o=new yn(t,e,n),a=this.o;for(let c=0;c<n;c++)a.position.set(0,0,0),a.rotation.set(0,0,0),a.scale.set(1,1,1),s(a,c,o),a.updateMatrix(),o.setMatrixAt(c,a.matrix);return o.frustumCulled=!1,r.add(o),this.keep(t,e),o}terrace(t,e={}){let{w:n,d:s}=t,r=n+5.2,o=s+6.4,a=.9,c=this.top,l=new ce,h=new ce,u=le.look.color,f=er(e.deck||"slab"),d=f.userData.size*.8,m=e.round?new Vs(e.round,72):new be(r,o);m.rotateX(-ln/2);let _=m.attributes.uv,g=m.attributes.position;for(let S=0;S<_.count;S++)_.setXY(S,g.getX(S)/d,g.getZ(S)/d);let p=new zt(m,Hn(new Ie({map:f,roughness:e.rough??.6}),{}));p.position.set(0,-.03,a),p.receiveShadow=!0,c.add(p),this.per.push(m,p.material),e.round||l.box(0,-.22,a,r+.12,.185,o+.12,e.edge||"#1A2530");let v=(S,x,M,A)=>{l.push(S,0,x,A),h.push(S,0,x,A),h.box(0,.08,0,M,.68,.015,"#fff"),l.box(0,-.04,0,M,.13,.14,e.base||"#223040",{r:.01}),l.box(0,.09,0,M,.018,.05,u,{glow:e.glow??2}),l.box(0,.76,0,M,.035,.05,e.steel||"#0E151D",{r:.01}),l.pop(),h.pop()};if(!e.round)v(0,a+o/2-.08,r,0),v(0,a-o/2+.08,r,0),v(-r/2+.08,a,o,ln/2),v(r/2-.08,a,o,ln/2);else{let x=2*e.round*Math.sin(ln/28)*1.005;for(let M=0;M<28;M++){let A=(M+.5)/28*ln*2;v(Math.sin(A)*(e.round-.12)*Math.cos(ln/28),a+Math.cos(A)*(e.round-.12)*Math.cos(ln/28),x,A)}}let E=(t.door[0]+t.door[1])/2;l.box(E,-.012,s/2+.75,1.2,.012,.6,e.mat||"#101B29",{r:.005});for(let S of[-1,1])l.box(E+S*.75,-.02,s/2+1.5,.05,.012,2.2,u,{glow:e.glow??2});e.more?.(l,h,{W:r,E:o,z0:a,xd:E,w:n,d:s});let y=l.build(this.vm),b=h.build(this.sh.glass,{cast:!1,receive:!1});return b.renderOrder=4,c.add(y,b),this.per.push(y.geometry,b.geometry),{W:r,E:o,z0:a,xd:E}}roofSign(t,e={}){let n=tp(t.w*(e.wide||.86),e.h||1.7,e.kind||"led"),s=new ce,{w:r,h:o}=n.userData,a=-t.d/2-(e.back||1.15),c=e.y||2.75;n.position.set(e.x||0,c+o/2,a),this.top.add(n),this.per.push(...n.userData.own);let l=e.steel||"#141C25",h=Math.max(2,Math.round(r/1.6));for(let f=0;f<=h;f++){let d=(e.x||0)-r/2+r*f/h;s.box(d,0,a-.28,.045,c+o*.8,.045,l),s.box(d,c+.02,a-.55,.03,.03,.6,l),f<h&&s.box(d+r/h/2,c+o*.36,a-.28,.025,r/h*1.02,.025,l,{rz:ln/2-.35,center:1})}e.board&&s.box(e.x||0,c-.12,a-.1,r+.45,o+.24,.08,e.board,{r:.03});for(let f of[.12,.72])s.box(e.x||0,c+o*f,a-.25,r+.1,.045,.045,l);let u=s.build(this.vm,{cast:!1,receive:!1});return this.top.add(u),this.per.push(u.geometry),this.sign=n,n}setPlan(t){if(this.plan=t,this.top){this.g.remove(this.top);for(let e of this.per)e.dispose?.()}this.top=new Ee,this.g.add(this.top),this.per=[],this.live=[],Yn.value.set(le.look.color),this.dress(t)}update(t,e){if(this.sign&&this.sign.userData.kind==="neon"){let n=Math.sin(t*37)*Math.sin(t*5.3)>.93?.35:1;this.sign.userData.face.material.color.setScalar(n),this.sign.userData.gm.opacity=n*(.8+.12*Math.sin(t*2)+is.value*.2)}else this.sign&&(this.sign.userData.gm.opacity=this.sign.userData.kind==="solid"?0:.78+.18*Math.sin(t*1.4)+is.value*.2);for(let n of this.anim)n(t,e);for(let n of this.live)n(t,e)}dispose(){this.scene.remove(this.g);for(let t of[...this.own,...this.per||[]])t.dispose?.()}view(){let{w:t,d:e}=this.plan,n=Math.max(t,e*1.2);return{pos:new z(n*1.15,3.6,n*2.05),target:new z(0,.6,0)}}},Hp=(i={})=>new _e({uniforms:{uTime:xt.uTime,brand:Yn,beat:is,night:xt.uNight,sky:xt.uSky,fogC:xt.uHor,sun:xt.uSun,sunC:xt.uSunCol,amb:xt.uAmb,near:{value:i.near?1:0}},vertexShader:"varying vec3 vP, vN, vC; varying float vF, vT; flat varying float vS; void main(){ vec3 p = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz; vP = p; vN = normal; vC = instanceColor; vS = floor(instanceMatrix[3].x * 3.1 + instanceMatrix[3].z * 1.7); vT = instanceMatrix[3].y + instanceMatrix[1].y - p.y; vec4 v = viewMatrix * vec4(p, 1.0); vF = smoothstep(70.0, 330.0, -v.z); gl_Position = projectionMatrix * v; }",fragmentShader:`varying vec3 vP, vN, vC; varying float vF, vT; flat varying float vS; uniform vec3 brand, sky, fogC, sun, sunC, amb; uniform float uTime, night, near, beat;
${eo}void main(){ vec3 c; if (abs(vN.y) > 0.5) c = vC * (amb * 1.6 + 0.02); else { vec2 q = vec2(abs(vN.x) > 0.5 ? vP.z : vP.x, vP.y); vec2 k = vec2(near > 0.5 ? 1.25 : 1.9, near > 0.5 ? 2.2 : 2.6), id = floor(q / k), f = fract(q / k); float m = step(0.05, f.x) * step(0.13, f.y); float r = h21(id + vS * 0.37), on = step(near > 0.5 ? 0.52 : 0.62, r); on *= 0.75 + 0.25 * step(0.2, fract(r * 7.0 + uTime * 0.02)); vec3 lit = mix(vec3(1.0, 0.82, 0.55), mix(vec3(0.55, 0.8, 1.0), brand, 0.35), step(0.55, fract(r * 13.0))); vec3 v = normalize(cameraPosition - vP); float fr = pow(1.0 - abs(dot(v, vN)), 2.0); vec3 gl = vC * (amb * 1.4 + sunC * max(dot(vN, sun), 0.0) * 0.8) + sky * (0.10 + 0.35 * fr); c = mix(vC * 0.45 * (amb + sunC * max(dot(vN, sun), 0.0)), gl, m); c += lit * on * m * (0.25 + 0.5 * f.y) * (0.12 + 0.75 * night) * (near > 0.5 ? 0.62 : 0.8); float band = smoothstep(0.35, 0.0, abs(vT - 0.6)); c += (h21(vec2(vS, 3.0)) > 0.55 ? brand : vec3(0.75, 0.45, 1.0)) * band * night * 0.8; } c = mix(c, fogC, vF * 0.8); gl_FragColor = vec4(c, 1.0);${f0}`}),va=()=>{let i=new je(1,1,1);return i.translate(0,.5,0),i},rh=class extends fi{constructor(t,e){super(t,e);let n=this.G=-74,s=this.r,r=this.c,o=new be(760,760);o.rotateX(-ln/2),this.mesh(o,new _e({uniforms:{uTime:xt.uTime,fogC:xt.uHor,night:xt.uNight},vertexShader:ii,fragmentShader:`varying vec3 vP; uniform float uTime, night; uniform vec3 fogC;
${eo}vec3 lane(vec2 p, float s){ float g = 26.0, i = floor(p.x / g + 0.5), d = p.x - i * g; float road = smoothstep(4.2, 3.8, abs(d)); vec3 c = vec3(0.045, 0.05, 0.065) * road; float dir = d > 0.0 ? 1.0 : -1.0, v = 9.0 + 5.0 * h21(vec2(i, s)), y = p.y * dir + uTime * v + i * 31.0; float k = floor(y / 7.0), f = fract(y / 7.0), on = step(0.42, h21(vec2(k, i + s + dir))); float ln = smoothstep(0.55, 0.2, abs(abs(d) - 1.9)); float tail = smoothstep(0.35, 0.0, abs(f - 0.4)); c += (dir > 0.0 ? vec3(1.0, 0.16, 0.08) : vec3(1.0, 0.92, 0.72)) * ln * tail * on * road * 1.5; return c; } void main(){ vec2 p = vP.xz; vec3 c = vec3(0.012, 0.017, 0.028) + lane(p, 1.0) + lane(p.yx, 7.0); float d = length(cameraPosition - vP); c *= 0.25 + 0.75 * night; gl_FragColor = vec4(mix(c, fogC, smoothstep(110.0, 420.0, d) * 0.92), 1.0);${f0}`}),0,n,0);let a=[];for(let g=-9;g<=9;g++)for(let p=-9;p<=9;p++){let v=g*26+13,E=p*26+13;for(let[y,b]of[[-5,-5],[5,-5],[-5,5],[5,5]]){let S=v+y,x=E+b,M=Math.hypot(S,x);if(M<26||M>235||s()<.12)continue;let A=x>6&&Math.abs(S)<x*1.1+16,w=M<60?22+s()*34:22+s()*40+(s()<.2?s()*38:0);a.push([S,x,7.5+s()*2,7.5+s()*2,A?Math.min(w,34+M*.12):w])}}let c=["#23303F","#1D2836","#2A3342","#1A2430","#303A4A"];this.fm=Hp();let l=this.inst(va(),this.fm,a.length,(g,p,v)=>{let[E,y,b,S,x]=a[p];g.position.set(E,n,y),g.scale.set(b,x,S),v.setColorAt(p,r.set(c[p%5]))});l.instanceColor.needsUpdate=!0;let h=new ce;a.forEach(([g,p,v,E,y],b)=>{if(Math.hypot(g,p)>130)return;let S=n+y;b%3===0&&h.cyl(g,S,p,.05,.12,5+s()*5,"#39495C",{seg:5}),b%4===1&&h.box(g,S,p,v*.55,1.5,E*.55,"#2A3644"),h.box(g,S,p,v*.96,.25,E*.96,"#253140")}),this.build(h),this.tops=a.filter(([g,p],v)=>v%3===0&&Math.hypot(g,p)<130);{let g=this.tops.length,p=new Float32Array(g*3);this.tops.forEach(([y,b,,,S],x)=>p.set([y,n+S+7.5,b],x*3));let v=new Re;v.setAttribute("position",new Qe(p,3));let E=new Dr(v,Zn({uniforms:{uTime:xt.uTime},vertexShader:"varying float vA; uniform float uTime; void main(){ vA = step(0.5, fract(uTime * 0.5 + position.x * 0.13)); vec4 v = modelViewMatrix * vec4(position, 1.0); gl_PointSize = clamp(260.0 / -v.z, 2.0, 12.0); gl_Position = projectionMatrix * v; }",fragmentShader:"varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(1.0, 0.18, 0.12, vA * smoothstep(0.5, 0.0, d)); }"}));E.frustumCulled=!1,this.g.add(E),this.keep(v,E.material)}let u=new je(1.5,.3,.55),f=this.inst(u,new qe({color:"#ffffff",fog:!1}),46,(g,p,v)=>v.setColorAt(p,r.set(p%3?"#FFE9C4":"#FF5A3C").multiplyScalar(1.6))),d=[[-34,-9,0],[30,-16,0],[-22,-34,1],[-27,38,1]];this.anim.push(g=>{let p=this.o;for(let v=0;v<46;v++){let[E,y,b]=d[v%4],S=(v*23.7+g*(9+v%5))%200-100;p.rotation.set(0,b?0:ln/2,0),p.scale.setScalar(1);let x=Math.sin(g*.7+v)*.3;b?p.position.set(S,y+x-6,[-34,38][v%2]-4):p.position.set(E,y+x,S),p.updateMatrix(),f.setMatrixAt(v,p.matrix)}f.instanceMatrix.needsUpdate=!0});let m=new Ws(5.5,90,24,1,!0);m.translate(0,-45,0),m.rotateX(ln);let _=Zn({uniforms:{brand:Yn,night:xt.uNight},vertexShader:ii,fragmentShader:"varying vec2 vU; uniform vec3 brand; uniform float night; void main(){ float a = pow(1.0 - vU.y, 0.0) * smoothstep(0.0, 0.08, vU.y) ; a = pow(vU.y, 2.2) * 0.17 * night; gl_FragColor = vec4(mix(brand, vec3(1.0), 0.55), a); }"});this.beams=[[-46,-52],[40,-60],[66,-14]].map(([g,p],v)=>{let E=this.mesh(m,_,g,-34,p);return E.renderOrder=8,E}),this.anim.push(g=>this.beams.forEach((p,v)=>{p.rotation.set(Math.sin(g*.23+v*2)*.35,0,Math.cos(g*.19+v*1.7)*.42)})),this.#t()}#t(){let t=this.dn=900,e=this.dg=new Re,n=this.show={from:new Float32Array(t*3),to:new Float32Array(t*3),k:1,at:-1,i:-1};e.setAttribute("position",new Qe(new Float32Array(t*3),3)),e.setAttribute("color",new Qe(new Float32Array(t*3).fill(1),3));let s=this.sky=new Dr(e,Zn({vertexColors:!0,uniforms:{uTime:xt.uTime,beat:is,night:xt.uNight},vertexShader:"varying vec3 vC; varying float vA; uniform float uTime, beat; void main(){ vC = color; vA = 0.72 + 0.28 * sin(uTime * 5.0 + position.x * 9.0); vec4 v = modelViewMatrix * vec4(position, 1.0); gl_PointSize = clamp((430.0 + beat * 220.0) / -v.z, 2.0, 15.0); gl_Position = projectionMatrix * v; }",fragmentShader:"varying vec3 vC; varying float vA; uniform float night; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d); gl_FragColor = vec4(mix(vC, vec3(1.0), smoothstep(0.22, 0.0, d)) * 1.3, a * vA * (0.25 + 0.75 * night)); }"}));s.frustumCulled=!1,s.position.set(0,15,-40),s.renderOrder=9,this.g.add(s),this.keep(e,s.material),this.anim.push((r,o)=>{let a=Math.floor(r/11);if(a!==n.at&&(n.at=a,n.i=(n.i+1)%4,n.from.set(e.attributes.position.array),n.k=0,this.#e(n.i)),n.k<1){n.k=Math.min(1,n.k+o/3.2);let c=e.attributes.position.array;for(let l=0;l<t;l++){let h=Math.min(1,Math.max(0,n.k*1.6-l%97/97*.6)),u=h*h*(3-2*h),f=Math.sin(h*ln)*2.6;for(let d=0;d<3;d++)c[l*3+d]=n.from[l*3+d]+(n.to[l*3+d]-n.from[l*3+d])*u+f*Math.sin(l*1.7+d*2.1)}e.attributes.position.needsUpdate=!0}s.rotation.y=n.i>1?r*.35:Math.sin(r*.4)*.16})}#e(t){let e=this.dn,n=this.show.to,s=this.dg.attributes.color.array,r=Yn.value;if(t<2){let o=this.shapes?.[t]||kc(t?"name":"mark",e),a=t?Math.min(9,30/o.w):15;for(let c=0;c<e;c++){n[c*3]=o.p[c*3]*a,n[c*3+1]=o.p[c*3+1]*a+(t?3:1),n[c*3+2]=0;for(let l=0;l<3;l++)s[c*3+l]=t||!le.img?[r.r,r.g,r.b][l]*.75+.25:Math.max(.15,o.col[c*3+l])}}else for(let o=0;o<e;o++){let a=o*2.39996,c=1-2*(o+.5)/e;if(t===2){let u=Math.sqrt(1-c*c);n.set([Math.cos(a)*u*7.5,c*7.5+1,Math.sin(a)*u*7.5],o*3)}else{let h=o%3,u=5+h*2.6,f=o/e*ln*2*3;n.set([Math.cos(f)*u,Math.sin(f)*u*(h===1?.35:.12)+1+(h-1)*2.4,Math.sin(f)*u],o*3)}let l=(Math.sin(a)+1)/2;s.set([r.r*l+(1-l)*.6,r.g*l+(1-l)*.4,r.b*l+(1-l)],o*3)}this.dg.attributes.color.needsUpdate=!0}dress(t){let{W:e,E:n,z0:s}=this.terrace(t,{deck:"slab",more:(E,y,b)=>{let S=le.look.color;for(let x of[-1,1])for(let M of[-1,1]){let A=x*(b.W/2+.16),w=b.z0+M*(b.E/2+.16),D=M<0?4.6:1.1;E.box(A,-1,w,.34,D+1,.34,"#17212C",{r:.02}),E.box(A-x*.18,0,w,.02,D-.1,.1,S,{glow:2.2}),E.box(A,D,w,.4,.05,.4,S,{glow:2.2})}for(let x=0;x<6;x++){let M=b.z0+b.E/2-1,A=-b.W/2+1.2+x*(b.W*.42)/6;E.box(A,-.02,M,.6,.38,.5,"#1B2735",{r:.03});for(let w=0;w<7;w++)E.ball(A-.2+w*.066,.42+w%3*.05,M+(w*7%3-1)*.1,.11,["#2E6E5C","#3C8A6E","#245A54"][w%3],{smooth:1,seg:7})}{let x=b.W/2-1.5,M=b.z0+b.E/2-1.6;E.cyl(x,-.02,M,.95,1.02,.1,"#202C3A",{seg:40}),E.torus(x,.09,M,.86,.02,S,{rx:ln/2,seg:48,glow:2.2}),E.box(x-.2,.085,M,.09,.012,.62,"#EAF6FF",{glow:1.6}),E.box(x+.2,.085,M,.09,.012,.62,"#EAF6FF",{glow:1.6}),E.box(x,.085,M,.4,.012,.09,"#EAF6FF",{glow:1.6})}}}),r=this.top,o=this.per,a=-this.G-.22,c=new yn(va(),Hp({near:!0}),1),l=this.o;l.position.set(0,this.G,s),l.rotation.set(0,0,0),l.scale.set(e-.1,a,n-.1),l.updateMatrix(),c.setMatrixAt(0,l.matrix),c.setColorAt(0,this.c.set("#1F2C3B")),c.frustumCulled=!1,r.add(c),o.push(c.geometry,c.material);let h=Zn({uniforms:{uTime:xt.uTime,brand:Yn,beat:is},vertexShader:ii,fragmentShader:"varying vec3 vP; uniform float uTime, beat; uniform vec3 brand; void main(){ float f = fract(vP.y * 0.045 - uTime * 0.35); float a = 0.35 + 1.6 * smoothstep(0.75, 1.0, f) + beat; gl_FragColor = vec4(brand * a, 1.0); }"});o.push(h);for(let E of[-1,1])for(let y of[-1,1]){let b=new je(.22,a,.22),S=new zt(b,h);S.position.set(E*e/2,this.G+a/2,s+y*n/2),r.add(S),o.push(b)}let u=new je(1,1,1),f=Zn({uniforms:{uTime:xt.uTime,brand:Yn},vertexShader:"varying float vY; void main(){ vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0); vY = p.y; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:"varying float vY; uniform float uTime; uniform vec3 brand; void main(){ float a = 0.12 + 0.9 * smoothstep(0.72, 1.0, sin(vY * 0.35 + uTime * 1.7) * 0.5 + 0.5); gl_FragColor = vec4(brand * a, 1.0); }"}),d=11,m=new yn(u,f,d);for(let E=0;E<d;E++)l.position.set(0,-2.4-E*6.6,s),l.scale.set(e+.12,.09,n+.12),l.updateMatrix(),m.setMatrixAt(E,l.matrix);m.frustumCulled=!1,r.add(m),o.push(u,f);let _=(E,y,b,S,x,M)=>{let A=ep(E>y?1024:512,Math.round((E>y?1024:512)*y/E)),w=Ye(A,{aniso:8}),D=new _e({uniforms:{map:{value:w},uTime:xt.uTime,brand:Yn,beat:is,res:{value:new ct(E*9,y*9)}},vertexShader:ii,fragmentShader:`varying vec2 vU; uniform sampler2D map; uniform float uTime, beat; uniform vec3 brand; uniform vec2 res;
${eo}void main(){ vec2 u = vU; float g = step(0.985, h21(vec2(floor(uTime * 9.0), floor(u.y * 22.0)))) * step(0.9, fract(uTime * 0.11)); u.x += g * 0.03; vec3 c = texture2D(map, u).rgb; float sw = fract(uTime * 0.09) * 1.8 - 0.4; float l = u.x * 0.35 + u.y; c += brand * smoothstep(0.16, 0.0, abs(l - sw * 1.2)) * 0.5; float b = floor(u.x * 26.0), e = h21(vec2(b, floor(uTime * 5.0))) * (0.07 + beat * 0.12) + 0.015; c += brand * step(u.y, e) * 0.9; vec2 p = fract(vU * res) - 0.5; float d = smoothstep(0.62, 0.3, length(p)); float px = fwidth(vU.x * res.x); c *= mix(0.72 + 0.42 * d, 1.0, smoothstep(0.4, 1.1, px)); gl_FragColor = vec4(c * 1.12, 1.0);${Gp}`}),L=new be(E,y),I=new zt(L,D);I.position.set(b,S,x),I.rotation.y=M,r.add(I),o.push(w,D,L);let T=new ce;T.push(b,S,x,M);for(let[R,N,U,O]of[[0,y/2,E+.3,.14],[0,-y/2-.14,E+.3,.14],[-E/2-.08,-y/2,.14,y],[E/2+.08,-y/2,.14,y]])T.box(R,N,.03,U,O,.2,"#0C131B");T.pop();let P=T.build(this.vm,{cast:!1,receive:!1});r.add(P),o.push(P.geometry)},g=Math.min(e*.78,17);_(g,g*.5,0,-1.6-g*.25,s+n/2+.09,0),_(Math.min(n*.52,9),26,e/2+.09,-17,s,ln/2),_(Math.min(n*.52,9),26,-e/2-.09,-17,s,-ln/2);let p=Math.hypot(e,n)/2+1.6,v=new Ee;v.position.set(0,-3.4,s);for(let[E,y,b]of[[p,.09,0],[p+.9,.05,.4]]){let S=new fs(E,y,6,120);S.rotateX(ln/2);let x=new zt(S,Zn({uniforms:{uTime:xt.uTime,brand:Yn,off:{value:b}},vertexShader:ii,fragmentShader:"varying vec2 vU; uniform float uTime, off; uniform vec3 brand; void main(){ float s = fract(vU.x * 3.0 + off - uTime * 0.12); float a = 0.18 + 1.5 * smoothstep(0.55, 1.0, s); gl_FragColor = vec4(mix(brand, vec3(1.0), smoothstep(0.96, 1.0, s)) * a, 1.0); }"}));v.add(x),o.push(S,x.material)}r.add(v),this.roofSign(t,{kind:"led",h:1.9}),this.shapes=[kc("mark",this.dn),kc("name",this.dn)],this.show.at=-1,this.show.i=-1,this.holo(t)}view(){let{w:t,d:e}=this.plan,n=Math.max(t,e*1.2);return{pos:new z(n*.9+9,-5.5,n*1.9+17),target:new z(0,-.8,-1)}}tour(){let t=(e,n,s)=>new z(e,n,s);return[[t(-46,-34,62),t(0,-20,0),.01],[t(-20,-16,40),t(0,-9,0),7],[t(16,-3,30),t(0,2,-2),6],[t(5,7.5,21),t(0,11,-40),6],[t(-4,11,21),t(0,13.5,-40),7]]}};fi.prototype.holo=function(i){let t=i.items.find(d=>d.type==="meettable")||{x:0,z:0},e=new Ee,n=1.78;e.position.set(t.x,0,t.z);let s=Ye(Ss(384,"#FFFFFF",!0),{aniso:2}),r=Zn({uniforms:{map:{value:s},uTime:xt.uTime,brand:Yn,beat:is,own:{value:le.img?1:0}},vertexShader:ii,fragmentShader:`varying vec2 vU; uniform sampler2D map; uniform float uTime, beat, own; uniform vec3 brand;
${eo}void main(){ vec2 u = vU; float j = step(0.97, h21(vec2(floor(uTime * 12.0), floor(u.y * 14.0)))); u.x += j * 0.04; vec4 c = texture2D(map, u); float s = 0.62 + 0.38 * sin(vU.y * 150.0 - uTime * 9.0); vec3 k = mix(brand * 1.2, c.rgb, own * 0.75); gl_FragColor = vec4(k * (1.0 + beat), c.a * s * 0.85); }`});for(let d of[0,ln/2]){let m=new be(1.05,1.05),_=new zt(m,r);_.rotation.y=d,_.position.y=n,_.renderOrder=8,e.add(_),this.per.push(m)}let o=new ai(.62,.07,.85,32,1,!0),a=Zn({uniforms:{brand:Yn,uTime:xt.uTime},vertexShader:ii,fragmentShader:"varying vec2 vU; uniform vec3 brand; uniform float uTime; void main(){ gl_FragColor = vec4(brand, (1.0 - vU.y) * 0.34 * (0.85 + 0.15 * sin(uTime * 11.0 + vU.y * 20.0))); }"}),c=new zt(o,a);c.position.y=.98,c.renderOrder=7,e.add(c);let l=new fs(.72,.012,6,64);l.rotateX(ln/2);let h=new qe({color:le.look.color,fog:!1}),u=new zt(l,h),f=new zt(l,h);u.position.y=n-.55,f.position.y=n+.6,f.scale.setScalar(.72),e.add(u,f),this.top.add(e),this.per.push(s,r,o,a,l,h),this.live.push(d=>{e.children[0].rotation.y=d*.7,e.children[1].rotation.y=d*.7+ln/2,u.rotation.z=Math.sin(d)*.06,f.position.y=n+.6+Math.sin(d*1.3)*.03})};var Pn=Math.PI,{RAW:Vp,END:Wp,VN:_2}=ar,Cs=(i,t,e)=>new z(i,t,e),oh=class extends fi{constructor(t,e){super(t,e);let n=this.G=-11,s=this.r,r=new be(900,900);r.rotateX(-Pn/2),this.mesh(r,new _e({uniforms:{uTime:xt.uTime,sky:xt.uSky,hor:xt.uHor,sun:xt.uSun,sunC:xt.uSunCol,night:xt.uNight},vertexShader:ii,fragmentShader:`varying vec3 vP; uniform float uTime, night; uniform vec3 sky, hor, sun, sunC;
${_2}float f(vec2 p){ return vn(p) * 0.52 + vn(p * 2.1 + 3.0) * 0.28 + vn(p * 4.3 + 9.0) * 0.2; } void main(){ vec2 p = vP.xz * 0.045 + vec2(uTime * 0.012, uTime * 0.006); float h = f(p); vec2 e = vec2(0.09, 0.0); vec3 n = normalize(vec3(f(p - e.xy) - f(p + e.xy), 0.30, f(p - e.yx) - f(p + e.yx))); float l = max(dot(n, normalize(sun + vec3(0.0, 0.25, 0.0))), 0.0); vec3 shade = mix(sky * 0.75 + vec3(0.10, 0.08, 0.16), hor * 0.8, 0.35), lit = vec3(1.0, 0.95, 0.91) * (0.86 + sunC * 0.55); vec3 c = mix(shade, lit, smoothstep(0.12, 0.95, l) * smoothstep(0.2, 0.75, h)); c *= mix(1.0, 0.30, night); float d = length(cameraPosition - vP); gl_FragColor = vec4(mix(c, hor, smoothstep(110.0, 430.0, d)), 1.0);${Wp}`}),0,n,0);let o=new ce;for(let[f,d,m,_]of[[0,0,0,1],[1.05,-.12,.15,.74],[-1,-.15,-.1,.78],[.45,.42,-.2,.7],[-.45,.3,.3,.62],[1.75,-.32,-.05,.46],[-1.7,-.32,.12,.48]])o.ball(f,d,m,_,"#fff",{smooth:1,seg:14,sy:.86});let a=new _e({uniforms:{sun:xt.uSun,sunC:xt.uSunCol,sky:xt.uSky,hor:xt.uHor,night:xt.uNight},vertexShader:"varying vec3 vN, vP; varying float vY; void main(){ vN = normalize(mat3(instanceMatrix) * normal); vY = position.y; vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 vN, vP; varying float vY; uniform vec3 sun, sunC, sky, hor; uniform float night; void main(){ vec3 n = normalize(vN); float l = dot(n, normalize(sun + vec3(0.0, 0.35, 0.0))) * 0.5 + 0.5; vec3 a = mix(hor * 0.72 + vec3(0.10, 0.05, 0.10), sky * 0.9 + 0.08, 0.4), b = vec3(1.0, 0.97, 0.95) * (0.92 + sunC * 0.55); vec3 c = mix(a, b, smoothstep(0.30, 0.86, l)); c = mix(c, a, smoothstep(0.1, -0.75, vY) * 0.6) * mix(1.0, 0.32, night); float rim = pow(1.0 - max(dot(normalize(cameraPosition - vP), n), 0.0), 3.0); c += rim * 0.16; gl_FragColor = vec4(mix(c, hor, smoothstep(90.0, 380.0, length(cameraPosition - vP)) * 0.8), 1.0);${Wp}`}),c=[];for(let f=0;f<74;f++){let d=s()*Pn*2,m=15+Math.pow(s(),.7)*95,_=m<30;c.push([Math.sin(d)*m,n+(_?.6+s()*2:1+s()*5),Math.cos(d)*m*.95,(_?2:3)+s()*(m*.09),s()*6,.1+s()*.25])}let l=this.inst(o.geometry(),a,c.length,()=>{});this.anim.push(f=>{let d=this.o;for(let m=0;m<c.length;m++){let _=c[m];d.position.set(_[0]+Math.sin(f*.05*_[5]*4+m)*2.5,_[1]+Math.sin(f*.3+m*1.7)*.18,_[2]),d.rotation.set(0,_[4],0),d.scale.set(_[3]*1.3,_[3]*.62,_[3]),d.updateMatrix(),l.setMatrixAt(m,d.matrix)}l.instanceMatrix.needsUpdate=!0}),this.isles=[[-33,-3,-24,5.2,0],[31,-5,-29,6.4,1],[40,-7,8,4.4,2],[-40,-8,10,4.8,3],[6,-2.5,-46,7,4]].map(([f,d,m,_,g])=>{let p=new Ee,v=new ce;v.cyl(0,-.25,0,1,.96,.25,"#8CC77A",{seg:22}),v.cyl(0,-.75,0,.96,.62,.5,"#C39A73",{seg:11}),v.cyl(0,-1.35,0,.62,.2,.6,"#A97F5C",{seg:9}),v.cyl(0,-1.75,0,.2,.02,.4,"#8E694C",{seg:7});for(let E=0;E<6;E++){let y=E*1.1+g,b=.35+E%3*.2,S=Math.sin(y)*b,x=Math.cos(y)*b;v.cyl(S,0,x,.025,.035,.2,"#8A6D50",{seg:6}),v.ball(S,.32,x,.16,["#5FA25E","#79B567","#F2A7B8"][(E+g)%3],{smooth:1,seg:9,sy:1.15})}return g%2===0?(v.box(0,0,0,.36,.24,.3,"#FFFFFF",{r:.02}),v.cyl(0,.24,0,.02,.3,.18,"#F2784B",{seg:4,ry:Pn/4}),v.box(0,.05,.151,.08,.13,.004,"#FFE3A8",{glow:1.5})):(v.cyl(0,0,0,.09,.14,.7,"#FFFFFF",{seg:12}),v.cyl(0,.7,0,.1,.1,.12,"#FFE3A8",{seg:12,glow:2}),v.cyl(0,.82,0,.01,.13,.12,"#F2784B",{seg:12})),this.build(v,p),p.position.set(f,d,m),p.scale.setScalar(_),this.g.add(p),{g:p,y:d,k:g}}),this.anim.push(f=>{for(let d of this.isles)d.g.position.y=d.y+Math.sin(f*.35+d.k*1.9)*.55,d.g.rotation.y=f*.02*(d.k%2?1:-1)}),this.balloons=[[-20,4,-30,"#F2784B","#FFF1DC"],[22,7,-36,"#5FA8D3","#FFFFFF"],[-34,1,-8,"#F7B84B","#E2656B"],[36,0,-14,"#79B567","#FFF1DC"]].map(([f,d,m,_,g],p)=>{let v=new Ee,E=new ce;for(let y=0;y<10;y++){let b=y/10*Pn*2;E.ball(Math.sin(b)*.46,2.3,Math.cos(b)*.46,.78,y%2?_:g,{smooth:1,seg:9,sy:1.25})}E.cyl(0,1.02,0,.42,.2,.42,_,{seg:14,open:!0});for(let y=0;y<4;y++)E.box(Math.sin(y*Pn/2+.78)*.22,.3,Math.cos(y*Pn/2+.78)*.22,.015,.75,.015,"#8A6D50");return E.box(0,0,0,.42,.32,.42,"#C98F55",{r:.05}),this.build(E,v),v.position.set(f,d,m),v.scale.setScalar(1.5),this.g.add(v),{g:v,x:f,y:d,z:m,k:p}}),this.anim.push(f=>{for(let d of this.balloons)d.g.position.set(d.x+Math.sin(f*.07+d.k*2)*5,d.y+Math.sin(f*.21+d.k)*1.1,d.z+Math.cos(f*.06+d.k)*3)});let h=new Re;h.setAttribute("position",new se([0,0,.1,.62,0,-.1,0,0,-.14,0,0,.1,0,0,-.14,-.62,0,-.1],3));let u=this.inst(h,new _e({side:tn,uniforms:{uTime:xt.uTime,night:xt.uNight},vertexShader:"uniform float uTime; void main(){ vec3 p = position; p.y += abs(p.x) * sin(uTime * 5.0 + float(gl_InstanceID) * 1.7) * 0.42; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0); }",fragmentShader:`uniform float night; void main(){ gl_FragColor = vec4(vec3(1.0, 0.98, 0.95) * mix(1.0, 0.3, night), 1.0);${Vp}`}),13,()=>{});this.anim.push(f=>{let d=this.o;for(let m=0;m<13;m++){let _=m===0?0:m%2?1:-1,g=Math.ceil(m/2),p=f*.11-g*.055,v=40+_*g*.7;d.position.set(Math.sin(p)*v,7.5+Math.sin(f*.5+m)*.25,Math.cos(p)*v-5),d.rotation.set(0,p+Pn/2,0),d.scale.setScalar(.9),d.updateMatrix(),u.setMatrixAt(m,d.matrix)}u.instanceMatrix.needsUpdate=!0}),this.ship=new Ee,this.g.add(this.ship),this.anim.push(f=>{let d=f*.055+2.6,m=26;this.ship.position.set(Math.sin(d)*m,5.4+Math.sin(f*.4)*.4,Math.cos(d)*m*.75-7),this.ship.rotation.set(0,Math.atan2(Math.cos(d)*m,-Math.sin(d)*m*.75)-Pn/2,Math.sin(f*.3)*.02)})}dress(t){let e=Math.hypot(t.w/2+2.6,t.d/2+2.6)+.5,{z0:n}=this.terrace(t,{round:e,deck:"whitedeck",base:"#FFFFFF",steel:"#C9D2D8",glow:1.1,mat:"#F2784B",more:(b,S,x)=>{b.cyl(0,-.62,x.z0,e+.25,e+.05,.6,"#FFFFFF",{seg:72}),b.cyl(0,-1.5,x.z0,e*.92,e*.7,.9,"#E6EBEE",{seg:60}),b.cyl(0,-3.6,x.z0,e*.62,e*.34,2.1,"#F4F6F7",{seg:48}),b.cyl(0,-5.2,x.z0,e*.3,e*.12,1.6,"#D7DEE3",{seg:36}),b.torus(0,-1.55,x.z0,e*.8,.12,le.look.color,{rx:Pn/2,seg:90,glow:1.6}),b.torus(0,-3.65,x.z0,e*.48,.1,le.look.color,{rx:Pn/2,seg:72,glow:1.6});for(let M=0;M<14;M++){let A=M/14*Pn*2+.2,w=Math.sin(A)*(e-1),D=x.z0+Math.cos(A)*(e-1);if(!(Math.abs(w)<x.w/2+.7&&Math.abs(D)<x.d/2+.7)&&!(Math.abs(A-Pn)<.5)){b.cyl(w,-.02,D,.34,.28,.36,"#FFFFFF",{seg:18});for(let L=0;L<6;L++)b.ball(w+Math.sin(L*1.05)*.14,.5+L%2*.13,D+Math.cos(L*1.05)*.14,.19,["#79B567","#8CC77A","#F2A7B8","#5FA25E"][(L+M)%4],{smooth:1,seg:8})}}}}),s=this.top;{let b=t.d/2+(e+n-t.d/2)*.5,S=Math.min(3.6,(e+n-t.d/2)*.78),x=Ye(v2(le.look.color),{aniso:4}),M=new be(S,S),A=new Ie({map:x,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1});M.rotateX(-Pn/2);let w=new zt(M,A);w.position.set(0,.012,b),w.receiveShadow=!0,s.add(w),this.per.push(x,M,A)}for(let b of this.ship.children.slice())this.ship.remove(b),b.geometry?.dispose(),b.material?.map?.dispose(),b.material!==this.vm&&b.material?.dispose();let r=new ce,o=le.look.color;r.ball(0,0,0,1,"#FFF8EE",{smooth:1,seg:26});let a=r.geometry();a.scale(3.7,1.35,1.35);let c=new ce;c.box(0,-1.85,0,1.7,.5,.66,"#C98F55",{r:.1});for(let b=0;b<4;b++)c.box(-.6+b*.4,-1.68,.335,.24,.2,.01,"#FFE3A8",{glow:2});for(let b of[-1,1])c.box(-3.35,0,b*.75,.95,.06,.95,o,{r:.02}),c.box(-3.35,b*.75,0,.95,.95,.06,o,{r:.02}),c.box(b*.62,-1.5,0,.03,.5,.03,"#8A6D50");c.torus(1.5,0,0,1.25,.05,o,{ry:Pn/2,seg:40}),c.torus(-1.5,0,0,1.25,.05,o,{ry:Pn/2,seg:40});for(let b of[a,c.geometry()])this.ship.add(new zt(b,this.vm));let l=nr({h:150,ink:o,tint:o,pad:10}),h=Ye(l,{aniso:4}),u=3.5,f=u*l.height/l.width,d=new qe({map:h,transparent:!0,fog:!1,depthWrite:!1});for(let b of[1,-1]){let S=new be(u,f,20,4),x=S.attributes.position;for(let A=0;A<x.count;A++){let w=x.getX(A),D=x.getY(A),L=Math.sqrt(Math.max(.05,1-(w/3.72)**2-(D/1.37)**2));x.setZ(A,1.37*L+.012)}let M=new zt(S,d);b<0&&(M.rotation.y=Pn),M.renderOrder=3,this.ship.add(M)}let m=We(1024,190),_=m.getContext("2d");_.fillStyle=o,_.fillRect(0,0,1024,190);let g=nr({h:110,ink:"#FFFFFF",tint:"#FFFFFF",pad:6}),p=Math.min(1,900/g.width);_.drawImage(g,40,95-g.height*p/2,g.width*p,g.height*p);let v=Ye(m,{aniso:4}),E=new _e({side:tn,uniforms:{map:{value:v},uTime:xt.uTime,night:xt.uNight},vertexShader:"varying vec2 vU; uniform float uTime; void main(){ vU = uv; vec3 p = position; float k = 1.0 - uv.x; p.z += sin(p.x * 1.1 + uTime * 3.0) * 0.32 * k; p.y += sin(p.x * 0.7 + uTime * 2.1) * 0.14 * k; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",fragmentShader:`varying vec2 vU; uniform sampler2D map; uniform float night; void main(){ vec2 u = vU; if (!gl_FrontFacing) u.x = 1.0 - u.x; gl_FragColor = vec4(texture2D(map, u).rgb * mix(1.0, 0.75, night), 1.0);${Vp}`}),y=new be(8.6,1.6,40,4);y.translate(-4.3-4.3,0,0),this.ship.add(new zt(y,E)),this.per.push(v,h),this.roofSign(t,{kind:"solid",h:1.6,y:2.7,steel:"#D9E0E4"})}view(){let{w:t,d:e}=this.plan,n=Math.max(t,e*1.2);return{pos:Cs(n*.75+7,2.6,n*1.65+13),target:Cs(0,.3,-3)}}tour(){return[[Cs(-46,3,40),Cs(0,0,-6),.01],[Cs(-15,1.5,31),Cs(0,.5,-4),7],[Cs(13,6,25),Cs(0,1.6,-8),6]]}};function v2(i){let t=We(512,512),e=t.getContext("2d");e.strokeStyle=i,e.lineWidth=16,e.beginPath(),e.arc(256,256,240,0,7),e.stroke(),e.lineWidth=5,e.beginPath(),e.arc(256,256,214,0,7),e.stroke();let n=Ss(250,i,!0);return e.drawImage(n,256-n.width/2,256-n.height/2),t}var ss=-13,ah=class{constructor(t,e){this.g=new Ee,t.add(this.g),this.sh=e;let n=Sn(5),s=new Oe,r=new Rt,o=(b,S,x,M,A,w)=>{let D=new be(b,S);D.rotateX(-Math.PI/2);let L=new zt(D,w);return L.position.set(x,M,A),L.receiveShadow=!1,this.g.add(L),L},a=b=>new Ie({color:b,roughness:1});o(700,700,130,ss,0,a("#B9BDB4")),o(26,700,-92,ss+.05,0,a("#EBD9B4")),this.sea=o(420,760,-312,ss+.12,0,new _e({uniforms:{uTime:xt.uTime,uNight:xt.uNight,uSky:xt.uSky,uHor:xt.uHor,uSun:xt.uSun,uSunCol:xt.uSunCol},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 vP; uniform float uTime, uNight; uniform vec3 uSky, uHor, uSun, uSunCol; void main(){ vec3 v = normalize(cameraPosition - vP); float w = sin(vP.x * 0.55 + uTime * 0.8 + sin(vP.z * 0.13) * 2.0) * 0.5 + sin(vP.z * 0.42 - uTime * 0.5 + vP.x * 0.2) * 0.5; vec3 n = normalize(vec3(w * 0.10, 1.0, cos(vP.z * 0.6 + uTime) * 0.06)); float f = pow(1.0 - max(dot(v, n), 0.0), 3.0); float sh = smoothstep(-150.0, -102.0, vP.x); vec3 deep = mix(vec3(0.03, 0.24, 0.36), vec3(0.16, 0.56, 0.60), sh) * mix(1.0, 0.16, uNight); vec3 c = mix(deep, uSky, 0.25 + 0.6 * f); float fo = smoothstep(0.55, 0.9, sin((vP.x + 104.0) * 0.55 - uTime * 0.6 + sin(vP.z * 0.09) * 1.6)) * smoothstep(-122.0, -103.5, vP.x); c = mix(c, vec3(0.95) * mix(1.0, 0.3, uNight), fo * 0.75); c += uSunCol * pow(max(dot(reflect(-v, n), uSun), 0.0), 60.0) * 0.4; float d = length(cameraPosition - vP); c = mix(c, uHor, smoothstep(140.0, 480.0, d)); gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));let c=[];for(let b=-6;b<=9;b++)for(let S=-8;S<=8;S++){let x=b*15+4,M=S*14;x<-74||Math.abs(x-0)<22&&Math.abs(M)<18||c.push([x+(n()-.5)*1.5,M+(n()-.5)*1.5])}let l=o(1,1,0,ss+.03,0,a("#8D9390"));l.visible=!1;let h=c.length,u=new je(1,1,1);u.translate(0,.5,0);let f=new yn(u,this.#t(),h),d=["#F7F7F2","#EFEDE4","#FBFAF6","#E9E4D6","#F3EDE6","#E4EAE9","#F2E3D3"],m=new ce;this.tops=[],c.forEach(([b,S],x)=>{let M=8+n()*3,A=7.5+n()*3,w=Math.hypot(b,S),D=4.5+n()*5+(w>60?Math.pow(n(),5)*42:0);s.position.set(b,ss,S),s.scale.set(M,D,A),s.rotation.set(0,0,0),s.updateMatrix(),f.setMatrixAt(x,s.matrix),f.setColorAt(x,r.set(n.pick(d)));let L=ss+D;if(w<85){m.box(b,L,S,M-.5,.06,A-.5,n.pick(["#D8D9D2","#CFCFC8","#E3E0D6"]));for(let[T,P,R,N]of[[0,A/2-.12,M,0],[0,-A/2+.12,M,0],[M/2-.12,0,A,1],[-M/2+.12,0,A,1]])m.box(b+T,L,S+P,N?.24:R,.55,N?R:.24,"#FBFBF7");let I=1+n.int(3);for(let T=0;T<I;T++){let P=b+(n()-.5)*M*.6,R=S+(n()-.5)*A*.6;m.cyl(P,L+.5,R,.34,.34,.95,"#FFFFFF",{seg:12}),m.box(P+.8,L+.1,R,1,.05,1.3,"#29445C",{rx:.5})}if(n()<.45&&m.box(b+(n()-.5)*M*.4,L,S+(n()-.5)*A*.4,2.4,1.9,2.2,"#F7F7F2"),n()<.35)for(let T=0;T<5;T++)m.ball(b-M*.3+T*.7,L+.5,S-A*.32,.34+n()*.2,n.pick(["#5F9A57","#7FAE62","#4B8550"]),{det:1})}}),f.frustumCulled=!1,this.g.add(f,new zt(m.geometry(),new Ie({vertexColors:!0,roughness:1})));let _=b=>{let S=new ce;S.cyl(0,0,0,.12,.18,2,"#8A6D50",{seg:b?4:6});for(let x=0;x<(b?4:6);x++)S.ball(Math.sin(x*(b?1.6:1.1))*.9,2.6+x%3*.6,Math.cos(x*(b?1.6:1.1))*.9,b?1.25:1.1,["#5F9A57","#76AB5E","#4B8550"][x%3],b?{smooth:1,seg:6,sy:.85}:{det:1,sy:.85});return S.geometry()},g=new ce;g.cyl(0,0,0,.13,.22,6.2,"#A88A64",{seg:7});for(let b=0;b<11;b++){let S=b/11*6.28;for(let x=0;x<4;x++)g.box(Math.sin(S)*(.35+x*.58),6.25+.28*Math.sin((x+.6)*.95)-x*x*.1,Math.cos(S)*(.35+x*.58),.42-x*.07,.03,.7,x%2?"#5F9A57":"#6DA85C",{ry:S,rx:.12+x*.32})}let p=new Ie({vertexColors:!0,roughness:1}),v=(b,S,x,M)=>{let A=new yn(b,p,S.length);S.forEach((w,D)=>{s.position.set(w[0],ss,w[1]),s.rotation.set(0,n()*6.28,0),s.scale.setScalar(x+n()*M),s.updateMatrix(),A.setMatrixAt(D,s.matrix)}),A.frustumCulled=!1,this.g.add(A)},E=[],y=[];for(let b=-5;b<=9;b++)for(let S=-8;S<8;S++){let x=b*15+11.5,M=S*14+7;n()<.8&&E.push([x+(n()-.5)*2,M+(n()-.5)*8]),n()<.5&&E.push([x-7+n()*4,M])}for(let b=-30;b<30;b++)y.push([-80+(n()-.5)*3,b*9]);{let b=E.filter(x=>Math.abs(x[0])>20||Math.abs(x[1])>17),S=x=>Math.hypot(x[0],x[1])<42;v(_(!1),b.filter(S),.8,.6),v(_(!0),b.filter(x=>!S(x)),.8,.6)}v(g.geometry(),y,.9,.5),this.dynamic=null}#t(){let e=We(128,128),n=e.getContext("2d"),s=Sn(8);n.fillStyle="#000",n.fillRect(0,0,128,128);for(let o=0;o<4;o++)for(let a=0;a<4;a++){let c=s()>.55?110+s()*145:0;n.fillStyle=`rgb(255,${c|0},0)`,n.fillRect(o*32+5,a*32+9,22,13),s()>.4&&(n.fillStyle="rgb(0,0,255)",n.fillRect(o*32+2,a*32+24,28,6))}let r=Ye(e,{repeat:!0,srgb:!1,aniso:4});return new _e({uniforms:{win:{value:r},uNight:xt.uNight,sun:xt.uSun,sunCol:xt.uSunCol,amb:xt.uAmb,fogCol:xt.uHor},vertexShader:"varying vec2 vU; varying vec3 vL, vC; varying float vF, vW; uniform vec3 sun, sunCol, amb; void main(){ vec3 p = (instanceMatrix * vec4(position, 1.0)).xyz; vec3 n = normal; float s = floor(instanceMatrix[3].x * 3.1 + instanceMatrix[3].z * 1.7); vU = vec2((abs(n.x) > 0.5 ? p.z : p.x) / 9.6 + s * 0.25, p.y / 11.2 + s * 0.25); vW = abs(n.y) > 0.5 ? 0.0 : 1.0; vL = amb * 2.5 + sunCol * max(dot(n, sun), 0.0); vC = instanceColor; vec4 v = viewMatrix * vec4(p, 1.0); vF = smoothstep(60.0, 260.0, -v.z); gl_Position = projectionMatrix * v; }",fragmentShader:`uniform sampler2D win; uniform float uNight; uniform vec3 fogCol; varying vec2 vU; varying vec3 vL, vC; varying float vF, vW; void main(){ vec3 w = texture2D(win, vU).rgb * vW; vec3 c = vC * vL; c = mix(c, vec3(0.26, 0.40, 0.47) * (vL * 0.7 + 0.1), w.r * 0.85); c = mix(c, vC * vL * 1.06, w.b * (1.0 - w.r)); c += vec3(1.0, 0.72, 0.38) * w.g * w.r * uNight * 0.95; c = mix(c, fogCol, vF * 0.82); gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}setPlan(t){this.dynamic&&(this.g.remove(this.dynamic),this.dynamic.traverse(x=>x.geometry?.dispose()));let e=this.dynamic=new Ee;this.g.add(e);let{w:n,d:s}=t,r=new ce,o=new ce,a=Sn(t.id),c=n+5.2,l=s+6.4,h=.9;r.box(0,ss,h,c,-ss-.16,l,"#F7F7F2");for(let x=0;x<4;x++){let M=-2.9-x*2.7;for(let A of[-1,1])r.box(0,M,h+A*(l/2+.01),c-1.6,1.25,.04,"#5C7E8C"),r.box(A*(c/2+.01),M,h,.04,1.25,l-1.6,"#5C7E8C");r.box(0,M-.72,h+l/2+.5,c*.62,.62,1.1,"#FFFFFF",{r:.2}),r.box(0,M-.1,h+l/2+.5,c*.6,.02,1,"#DDE3E0")}let u=er("deck"),f=u.userData.size*.7,d=new be(c,l);d.rotateX(-Math.PI/2);let m=d.attributes.uv,_=d.attributes.position;for(let x=0;x<m.count;x++)m.setXY(x,_.getX(x)/f,_.getZ(x)/f);let g=new zt(d,this.deckM||=Hn(new Ie({map:u,roughness:.8}),{}));g.position.set(0,-.03,h),g.receiveShadow=!0,e.add(g),r.box(0,-.2,h,c+.1,.165,l+.1,"#F7F7F2");let p=(x,M,A,w)=>{r.push(x,0,M,w),o.push(x,0,M,w),r.box(0,-.04,0,A,.16,.16,"#FFFFFF",{r:.01}),o.box(0,.12,0,A,.68,.015,"#fff"),r.box(0,.79,0,A,.035,.05,"#2E3A42",{r:.01});let D=Math.round(A/1.5);for(let L=0;L<=D;L++)r.box(-A/2+L*A/D,.1,0,.03,.7,.03,"#2E3A42");r.pop(),o.pop()};p(0,h+l/2-.08,c,0),p(0,h-l/2+.08,c,0),p(-c/2+.08,h,l,Math.PI/2),p(c/2-.08,h,l,Math.PI/2);let v=(x,M,A,w)=>{r.push(x,0,M,w),r.box(0,-.03,0,A,.36,.4,"#FFFFFF",{r:.02});let D=Math.round(A*5);for(let L=0;L<D;L++){let I=-A/2+(L+.5)*A/D;r.ball(I,.4+a()*.08,(a()-.5)*.14,.13+a()*.06,a.pick(["#5F9A57","#76AB5E","#4B8550"]),{smooth:1,seg:8}),a()<.6&&r.ball(I,.54+a()*.06,(a()-.5)*.2,.045,a.pick(["#E9508A","#F277A6","#FFFFFF","#F6C445"]),{smooth:1,seg:7})}r.pop()},E=s/2+1.9,y=(t.door[0]+t.door[1])/2;v(y+(n/2-y)*.62,E+.35,(n/2-y)*.7,0),v(-c/2+.55,0,s*.6,Math.PI/2),v(c/2-.55,0,s*.6,Math.PI/2);for(let x of[-s/2-1])v(0,x,n*.6,0);{let x=n/2+1.35,M=s/2-.4;r.cyl(x,0,M,.02,.02,.5,"#2E3A42",{seg:8}),r.cyl(x,.48,M,.36,.36,.03,"#FFFFFF",{seg:26});for(let A of[-1,1]){r.push(x+A*.68,0,M,-A*Math.PI/2),r.box(0,.26,0,.36,.04,.35,"#E9B44C",{r:.018}),r.box(0,.42,.18,.34,.22,.03,"#E9B44C",{r:.014,rx:.14});for(let w of[-1,1])for(let D of[-.14,.15])r.box(w*.14,0,D,.02,.27,.02,"#2E3A42");r.pop()}r.cyl(x,.5,M,.014,.014,1.5,"#FFFFFF",{seg:8}),r.cyl(x,1.8,M,.02,1,.3,"#FFFFFF",{seg:10}),r.cyl(x,1.815,M,.02,.72,.29,"#2F8E96",{seg:10})}r.box(y,-.012,s/2+.75,1.2,.012,.6,"#24425C",{r:.005});let b=r.build(this.sh.mat),S=o.build(this.sh.glass,{cast:!1,receive:!1});S.renderOrder=4,e.add(b,S)}};var Rs=(i,t,e)=>new z(i,t,e),ya=class extends fi{constructor(t,e){super(t,e),this.city=new ah(t,e)}dress(t){this.city.setPlan(t),this.roofSign(t,{kind:"solid",h:1.25,wide:.6,y:2.6,steel:"#C9A36F"})}dispose(){this.scene.remove(this.city.g),this.city.g.traverse(t=>t.geometry?.dispose()),super.dispose()}view(){let{w:t,d:e}=this.plan,n=Math.max(t,e*1.2);return{pos:Rs(n*.9+6,6,n*1.7+12),target:Rs(0,-1,0)}}tour(){return[[Rs(-38,16,44),Rs(0,-4,0),.01],[Rs(-14,9,32),Rs(0,0,0),7],[Rs(12,5,24),Rs(0,1.4,-3),6]]}};var cn=Math.PI,{RAW:Xp,END:y2,VN:qp}=ar,Ai=(i,t,e)=>new z(i,t,e),lh=class extends fi{constructor(t,e){super(t,e);let n=this.r,s=Sn(23),r=[];for(let V=0;V<46;V++){let W=s()*cn*2,k=21+s()*110;r.push([Math.sin(W)*k,Math.cos(W)*k,2+s()*(k>50?13:4.5)])}let o=(V,W)=>{let k=Math.sin(V*127.1+W*311.7)*43758.5453;return k-Math.floor(k)},a=(V,W)=>{let k=Math.floor(V),J=Math.floor(W),et=V-k,at=W-J,$=et*et*(3-2*et),pt=at*at*(3-2*at);return(o(k,J)*(1-$)+o(k+1,J)*$)*(1-pt)+(o(k,J+1)*(1-$)+o(k+1,J+1)*$)*pt},c=this.G=-1.1,l=this.hgt=(V,W)=>{let k=Math.hypot(V,W),J=Math.sin(V*.13)*Math.cos(W*.11)*.7+Math.sin(V*.31+W*.23)*.24;for(let[et,at,$]of r){let pt=Math.hypot(V-et,W-at)/$;pt<1.5&&(J+=pt<1?(pt*pt-1)*$*.2+$*.05:$*.05*(1-(pt-1)*2)**2)}{let et=Math.max(0,k-62)**1.25*.075;if(et>0){let at=0,$=.55,pt=.026;for(let Dt=0;Dt<5;Dt++)at+=$*(1-Math.abs(a(V*pt+Dt*7,W*pt-Dt*3)*2-1)),$*=.5,pt*=2.13;J+=et*(at*1.75-.55)}}return J*Math.min(1,Math.max(0,(k-15)/9))},h=170,u=300,f=new be(u,u,h,h);f.rotateX(-cn/2);let d=f.attributes.position;for(let V=0;V<d.count;V++){let W=d.getX(V),k=d.getZ(V),J=.35+.65*Math.max(Math.abs(W),Math.abs(k))/(u/2);W*=J,k*=J,d.setXYZ(V,W,c+l(W,k),k)}f.computeVertexNormals(),this.mesh(f,new _e({uniforms:{sun:xt.uSun,sunC:xt.uSunCol,brand:Yn},vertexShader:"varying vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 vP, vN; uniform vec3 sun, sunC, brand;
${qp}void main(){ vec3 n = normalize(vN); vec2 p = vP.xz; float a = vn(p * 0.6), b = vn(p * 3.1), c0 = vn(p * 9.0); n = normalize(n + vec3(vn(p * 2.3) - 0.5, 0.0, vn(p * 2.3 + 40.0) - 0.5) * 0.42); float l = max(dot(n, normalize(sun)), 0.0); vec3 c = vec3(0.42, 0.42, 0.455) * (0.50 + 0.34 * a + 0.22 * b + 0.16 * c0) * (0.72 + 0.5 * vn(p * 0.06)); vec2 g = floor(p * 1.7), f = fract(p * 1.7) - 0.5; float s = step(0.86, h21(g)), d = length(f); c *= 1.0 - s * smoothstep(0.26, 0.1, d) * 0.28; c *= smoothstep(0.05, 0.95, l) * 1.05 + 0.05; c += vec3(0.10, 0.17, 0.30) * 0.35 * max(n.y, 0.0); gl_FragColor = vec4(c, 1.0);${y2}`}),0,0,0);let m=new bn(26,48,32),_=new _e({uniforms:{uTime:xt.uTime,sun:{value:Ai(-.7,.35,.6).normalize()}},vertexShader:"varying vec3 vN, vO, vW; void main(){ vO = normalize(position); vN = normalize(mat3(modelMatrix) * normal); vec4 p = modelMatrix * vec4(position, 1.0); vW = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 vN, vO, vW; uniform float uTime; uniform vec3 sun;
${qp}float f(vec2 p){ return vn(p) * 0.5 + vn(p * 2.1) * 0.27 + vn(p * 4.7) * 0.15 + vn(p * 9.6) * 0.08; } void main(){ float la = asin(vO.y), lo = atan(vO.z, vO.x) + uTime * 0.01; vec2 u = vec2(cos(lo), sin(lo)) * cos(la) * 2.4 + vec2(la * 2.7, la * 1.3); float land = smoothstep(0.50, 0.545, f(u + 7.0)), cl = smoothstep(0.50, 0.74, f(vec2(cos(lo + uTime * 0.006), sin(lo + uTime * 0.006)) * cos(la) * 3.6 + vec2(la * 5.5, 3.0))); vec3 sea = vec3(0.02, 0.16, 0.42), g = mix(vec3(0.10, 0.34, 0.12), vec3(0.52, 0.42, 0.22), smoothstep(0.45, 0.72, vn(u * 3.0))); vec3 c = mix(sea, g, land); c = mix(c, vec3(0.92), smoothstep(1.12, 1.28, abs(la))); c = mix(c, vec3(1.0), cl * 0.88); vec3 n = normalize(vN); float l = smoothstep(-0.12, 0.55, dot(n, sun)); vec3 v = normalize(cameraPosition - vW); float rim = pow(1.0 - max(dot(v, n), 0.0), 2.6); c = c * (l * 1.15 + 0.012) + vec3(0.25, 0.55, 1.0) * rim * (0.12 + l) * 0.9; gl_FragColor = vec4(c, 1.0);${Xp}`}),g=this.earth=this.mesh(m,_,-58,54,-190),p=new be(86,86),v=Zn({vertexShader:ii,fragmentShader:"varying vec2 vU; void main(){ float d = length(vU - 0.5) * 2.0; gl_FragColor = vec4(0.22, 0.5, 1.0, smoothstep(1.0, 0.58, d) * 0.28); }"});this.mesh(p,v,-58,54,-191).lookAt(0,0,0),g.rotation.z=.4;let y=new ce,b=new ce,S=(V,W)=>c+l(V,W);for(let[V,W,k,J]of[[-21,-15,4.2,1],[-29,-6,3,0],[22,-17,4.8,1],[-24,9,2.8,0],[31,-8,2.6,0]]){let et=S(V,W)-.2;if(y.cyl(V,et,W,k,k*1.06,1,"#E4E8EC",{seg:40}),y.torus(V,et+1,W,k,.09,"#FFB020",{rx:cn/2,seg:50,glow:1.8}),J){b.geo(b2(),V,et+1,W,k*.98,k*.92,k*.98,"#fff");for(let at=0;at<16;at++){let $=at*2.4,pt=k*.72*Math.sqrt((at+.5)/16),Dt=V+Math.sin($)*pt,_t=W+Math.cos($)*pt;y.cyl(Dt,et+1,_t,.05,.07,.5,"#8A6D50",{seg:6}),y.ball(Dt,et+1.8,_t,.42+at%3*.1,["#5FA25E","#79B567","#4E8F52"][at%3],{smooth:1,seg:9})}}else{y.ball(V,et+.9,W,k*.985,"#F5F7F9",{smooth:1,seg:26,sy:.86});for(let at=0;at<7;at++){let $=at/7*cn*2;y.ball(V+Math.sin($)*k*.86,et+k*.46+.6,W+Math.cos($)*k*.86,k*.15,"#BFE4FF",{smooth:1,seg:12,glow:1.6})}}}let x=(V,W,k,J)=>{let et=Math.hypot(k-V,J-W),at=Math.atan2(k-V,J-W);for(let $=0;$<2;$++)y.cyl((V+k)/2,S((V+k)/2,(W+J)/2)+.45,(W+J)/2,.62-$*.02,.62-$*.02,et,$?"#FFB020":"#D3D9DF",{seg:14,center:1,rx:cn/2,ry:at,order:"YXZ"})};x(-21,-15,-29,-6),x(22,-17,31,-8),x(-21,-15,-11,-11),x(22,-17,11,-11);for(let V=0;V<8;V++){let W=-16+V%4*4.4,k=-26-(V/4|0)*4.6,J=S(W,k);y.cyl(W,J,k,.07,.09,1.3,"#8E98A3",{seg:8}),y.box(W,J+1.35,k,3.7,.06,2.3,"#1C3F86",{rx:.5});for(let et=0;et<4;et++)y.box(W-1.4+et*.93,J+1.39,k,.03,.06,2.26,"#8FB3E8",{rx:.5})}for(let V=0;V<70;V++){let W=n()*cn*2,k=17+n()*48,J=Math.sin(W)*k,et=Math.cos(W)*k,at=.12+n()*n()*.9;y.ball(J,S(J,et)+at*.2,et,at,["#8A8C92","#75777D","#9C9EA4"][V%3],{det:1,sy:.7,ry:n()*6})}this.build(y);let M=b.build(this.sh.glass,{cast:!1,receive:!1});M.renderOrder=5,this.g.add(M),this.keep(M.geometry);{let V=this.dish=new Ee,W=new ce,k=S(21.5,3);W.cyl(0,0,0,.16,.3,2.2,"#C9D0D7",{seg:12}),this.build(W,this.g).position.set(21.5,k,3);let J=new ce;J.geo(S2(),0,0,0,1.9,1.9,1.9,"#F5F7F9"),J.cyl(0,0,0,.03,.03,1.5,"#8E98A3",{seg:6}),J.ball(0,1.5,0,.13,"#FF4A3C",{smooth:1,glow:2.6});let et=this.build(J,V);et.rotation.x=.85,V.position.set(21.5,k+2.3,3),this.g.add(V),this.anim.push(at=>{V.rotation.y=at*.16})}let A=new Ee,w=new ce;w.box(0,.42,0,1.25,.2,2,"#E8ECEF",{r:.05}),w.box(0,.62,.35,.95,.5,.95,"#FFB020",{r:.12}),w.box(0,.76,.84,.78,.28,.03,"#BFE4FF",{glow:1}),w.box(0,.62,-.6,1,.06,.7,"#1C3F86",{rx:-.1});for(let V of[-1,1]){for(let W of[-.72,0,.72])w.cyl(V*.72,.28,W,.28,.28,.2,"#39424D",{seg:16,rz:cn/2,center:1});w.box(V*.34,.5,1.02,.14,.1,.04,"#FFF6DE",{glow:3})}this.build(w,A),this.g.add(A),this.anim.push(V=>{let W=V*.075,k=Math.sin(W)*19.5+Math.sin(W*3)*1.3,J=Math.cos(W)*17.5+1,et=W+.02,at=Math.sin(et)*19.5+Math.sin(et*3)*1.3,$=Math.cos(et)*17.5+1;A.position.set(k,S(k,J),J),A.rotation.y=Math.atan2(at-k,$-J)}),this.men=[[-13.5,12.5,.5],[14.5,11.8,-.6],[-16.2,-4,1.4]].map(([V,W,k],J)=>{let et=new Ee,at=new ce;at.box(0,.42,0,.42,.46,.3,"#F5F7F9",{r:.12}),at.box(0,.44,-.2,.34,.42,.16,"#C9D0D7",{r:.05}),at.ball(0,1.08,0,.27,"#F5F7F9",{smooth:1,seg:18}),at.ball(0,1.08,.08,.225,"#D9912B",{smooth:1,seg:16,glow:.35});for(let $ of[-1,1])at.box($*.12,0,0,.17,.44,.2,"#E8ECEF",{r:.07}),at.box($*.3,.5,.02,.14,.4,.16,"#E8ECEF",{r:.06,rz:$*.35});return at.box(0,.7,.155,.2,.1,.01,le.look.color,{glow:1}),this.build(at,et),et.position.set(V,0,W),et.rotation.y=k,this.g.add(et),{g:et,x:V,z:W,k:J}}),this.anim.push(V=>{for(let W of this.men){let k=Math.abs(Math.sin(V*1.05+W.k*1.3));W.g.position.set(W.x+Math.sin(V*.13+W.k)*.8,S(W.x,W.z)+k*.42,W.z+Math.cos(V*.11+W.k)*.6),W.g.rotation.z=Math.sin(V*1.05+W.k)*.05}});let D=this.px=12.5,L=this.pz=-27,I=this.py=S(D,L),T=new ce;T.cyl(D,I-.4,L,4.2,4.6,.7,"#59636E",{seg:40}),T.torus(D,I+.32,L,3.5,.08,"#FFB020",{rx:cn/2,seg:60,glow:2});for(let V=0;V<4;V++)T.box(D+Math.sin(V*cn/2+.78)*3.7,I+.2,L+Math.cos(V*cn/2+.78)*3.7,.3,.6,.3,"#FF5A3C",{glow:2});T.box(D+2.7,I+.3,L-2.2,.6,7.2,.6,"#C24F3D");for(let V=0;V<6;V++)T.box(D+2.7,I+1+V*1.15,L-2.2,.95,.1,.95,"#E8ECEF"),V%2&&T.box(D+1.85,I+1.05+V*1.15,L-1.5,1.5,.1,.28,"#E8ECEF",{ry:.7});this.build(T),this.rk=new Ee,this.g.add(this.rk);let P=new Ws(.62,4.6,20,1,!0);P.rotateX(cn),P.translate(0,-2.3,0);let R=this.fm=Zn({uniforms:{uTime:xt.uTime,pow:{value:0}},vertexShader:"varying vec2 vU; uniform float uTime, pow; void main(){ vU = uv; vec3 p = position; p.xz *= 1.0 + 0.16 * sin(uTime * 41.0 + p.y * 5.0); p.y *= 0.25 + pow; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",fragmentShader:"varying vec2 vU; uniform float pow; void main(){ float a = 1.0 - vU.y; gl_FragColor = vec4(mix(vec3(1.0, 0.30, 0.05), vec3(1.0, 0.96, 0.80), a * a) * 1.15, smoothstep(0.0, 0.6, a) * 0.95 * step(0.02, pow)); }",blending:vs});this.fl=new zt(P,R),this.fl.frustumCulled=!1,this.keep(P,R);let N=90,U=new qe({color:"#C9CBD1",transparent:!0,opacity:.5,depthWrite:!1}),O=this.inst(new bn(.5,10,8),U,N,V=>V.scale.setScalar(0)),Y=Array.from({length:N},()=>({t:9,x:0,y:0,z:0,vx:0,vy:0,vz:0})),Z=0;this.anim.push((V,W)=>{let k=(V+62)%120,J=k<14?k:k>36?Math.max(0,50-k):-1,et=0,at=0;k<14?(et=Math.max(0,k-2)**2.25*.42,at=Math.min(1,k)):k>36&&(et=Math.max(0,50-k)**2*.55,at=k<50.2?.85:0),this.rk.visible=J>=0,this.rk.position.set(D,I+.35+et,L),this.fl.visible=at>0,R.uniforms.pow.value=at,this.alt=et;let $=this.o;if(at>0&&et<9)for(let _t=0;_t<2;_t++){let vt=Y[Z=(Z+1)%N],Yt=n()*cn*2,it=2.2+n()*2.6;Object.assign(vt,{t:0,x:D,y:I+.4,z:L,vx:Math.sin(Yt)*it,vy:.3+n()*.8,vz:Math.cos(Yt)*it})}let Dt=!1;for(let _t=0;_t<N;_t++){let vt=Y[_t];vt.t<3?(Dt=!0,vt.t+=W,vt.x+=vt.vx*W,vt.y+=vt.vy*W,vt.z+=vt.vz*W,$.position.set(vt.x,vt.y,vt.z),$.scale.setScalar((.4+vt.t*.9)*Math.max(0,1-vt.t/3))):$.scale.setScalar(0),$.rotation.set(0,0,0),$.updateMatrix(),O.setMatrixAt(_t,$.matrix)}O.visible=Dt,O.instanceMatrix.needsUpdate=!0})}dress(t){let e=le.look.color,{W:n,E:s,z0:r}=this.terrace(t,{deck:"panel",base:"#E4E8EC",steel:"#C9D0D7",edge:"#8E98A3",glow:2,mat:"#2B3947",more:(p,v,E)=>{p.box(0,-1.4,E.z0,E.W-.6,1.2,E.E-.6,"#6F7A86");for(let y of[-1,1])p.box(0,-.95,E.z0+y*(E.E/2-.28),E.W-1,.12,.06,e,{glow:2}),p.box(y*(E.W/2-.28),-.95,E.z0,.06,.12,E.E-1,e,{glow:2});for(let y of[-1,1])for(let b of[-1,1]){let S=y*(E.W/2+.1),x=E.z0+b*(E.E/2+.1);p.box(S,-1.5,x,.5,2.6,.5,"#E4E8EC",{r:.08}),p.ball(S,1.25,x,.2,"#FFF6DE",{smooth:1,glow:2.6})}p.box(-E.W/2+1,-.02,E.z0+E.E/2-1,.05,2.7,.05,"#E4E8EC")}}),o=this.top,a=We(512,320),c=a.getContext("2d");c.fillStyle="#FFFFFF",c.fillRect(0,0,512,320),c.fillStyle=e,c.fillRect(0,262,512,58);let l=Ss(230,e,!0);c.drawImage(l,141,16);let h=Ye(a,{aniso:4}),u=new _e({side:tn,uniforms:{map:{value:h},uTime:xt.uTime},vertexShader:"varying vec2 vU; varying float vS; uniform float uTime; void main(){ vU = uv; vec3 p = position; float a = uv.x; p.z += sin(uv.x * 7.0 - uTime * 1.6) * 0.09 * a; vS = cos(uv.x * 7.0 - uTime * 1.6) * a; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",fragmentShader:`varying vec2 vU; varying float vS; uniform sampler2D map; void main(){ vec2 u = vU; if (!gl_FrontFacing) u.x = 1.0 - u.x; gl_FragColor = vec4(texture2D(map, u).rgb * (0.86 + 0.14 * vS), 1.0);${Xp}`}),f=new be(1.45,.9,16,2);f.translate(.725,0,0);let d=new zt(f,u);d.position.set(-n/2+1.03,2.18,r+s/2-1),o.add(d),this.per.push(h,u,f);for(let p of this.rk.children.slice())p!==this.fl&&(this.rk.remove(p),p.geometry.dispose(),p.material!==this.vm&&(p.material.map?.dispose(),p.material.dispose()));let m=new ce;m.cyl(0,.9,0,.92,.92,4,"#F5F7F9",{seg:28}),m.cyl(0,4.9,0,.5,.92,1.1,"#F5F7F9",{seg:28}),m.cyl(0,6,0,.02,.5,1,e,{seg:28}),m.cyl(0,.62,0,.93,.93,.3,e,{seg:28}),m.cyl(0,.1,0,.62,.42,.52,"#39424D",{seg:20}),m.ball(0,4.55,.78,.26,"#BFE4FF",{smooth:1,seg:14,glow:1.4});for(let p=0;p<4;p++){let v=p*cn/2+.78;m.box(Math.sin(v)*1.18,.05,Math.cos(v)*1.18,.1,1.5,.8,e,{ry:v,rx:.16,r:.03})}let _=m.build(this.vm);this.rk.add(_),this.fl.parent||(this.fl.position.y=.1,this.rk.add(this.fl));let g=Ye(Ss(256,e,!0));for(let p of[0,-cn/2,cn/2]){let v=new ai(.935,.935,1.15,20,1,!0,-.62,1.24),E=new zt(v,new qe({map:g,transparent:!0,depthWrite:!1}));E.position.y=2.7,E.rotation.y=p,E.renderOrder=2,this.rk.add(E)}this.per.push(g),this.roofSign(t,{kind:"led",h:1.6,y:2.85,steel:"#8E98A3",board:"#141B23"})}view(){let{w:t,d:e}=this.plan,n=Math.max(t,e*1.2);return{pos:Ai(n*.55+8,3.6,n*1.5+14),target:Ai(-1.5,5.4,-12)}}tour(){return[[Ai(-34,7,38),Ai(-6,12,-40),.01],[Ai(-13,4,30),Ai(0,5,-14),7],[Ai(17,4.4,25),Ai(5,5,-20),6],[Ai(6,5,20),Ai(-4,6,-30),6]]}},M2,d0;function b2(){return M2||=new bn(1,30,12,0,cn*2,0,cn/2)}function S2(){if(d0)return d0;let i=new bn(1,26,10,0,cn*2,cn*.62,cn*.38);i.translate(0,.98,0);let t=i.clone();t.scale(.97,.97,.97),t.index.array.reverse(),t.translate(0,.045,0);let e=[...i.attributes.position.array,...t.attributes.position.array],n=[...i.attributes.normal.array,...t.attributes.normal.array.map(o=>-o)],s=i.attributes.position.count,r=new Re;return r.setAttribute("position",new se(e,3)),r.setAttribute("normal",new se(n,3)),r.setIndex([...i.index.array,...[...t.index.array].map(o=>o+s)]),d0=r}var Fs=Math.PI,{RAW:E2,END:Yp,H21:Zp,VN:w2}=ar,Hi=(i,t,e)=>new z(i,t,e),A2=["\u5531\u7247\u884C","\u5F55\u97F3\u68DA","\u591C\u5BB5","\u7535\u53F0","24H","LIVE","\u82B1\u5E97","\u5496\u5561","\u5F71\u9662","\u4E50\u5668","\u62C9\u9762","\u4E66\u5E97","OPEN","\u53F0\u7403","\u65C5\u9986","\u7406\u53D1"],T2=["#FF4FA3","#35E0FF","#FFD23F","#8CFF66","#B36BFF","#FF7A3D"];function C2(){let t=We(1024,1024),e=t.getContext("2d");return A2.forEach((n,s)=>{let r=T2[s%6],o=s%4*256,a=(s/4|0)*256;e.save(),e.beginPath(),e.rect(o,a,256,256),e.clip(),e.translate(o+256/2,a+256/2);let c=s%3===0&&n.length>1&&!/[A-Z0-9]/.test(n),l=[...n];e.lineJoin="round";let h=m=>{for(let[_,g,p]of[[13,r,26],[8,r,9],[3.2,"#FFFFFF",0]])e.lineWidth=_,e.strokeStyle=g,e.shadowColor=r,e.shadowBlur=p,m()},u=c?190/l.length:Math.min(96,205/(l.length*(/[A-Z0-9]/.test(n)?.66:1)));e.font=`800 ${u}px ${Rn}`,e.textAlign="center",e.textBaseline="middle",h(()=>{c?l.forEach((m,_)=>e.strokeText(m,0,(_-(l.length-1)/2)*u*1.06)):e.strokeText(n,0,0)});let f=c?u*1.5:226,d=c?236:u*1.7;s%5!==1&&h(()=>{e.beginPath(),e.roundRect(-f/2,-d/2,f,d,20),e.stroke()}),e.restore()}),t}var ch=class extends fi{constructor(t,e){super(t,e);let n=this.G=-6.2,s=this.r,r=this.c,o=[];for(let[T,P,R,N,U]of[[-21,-21,13,12,15],[-6,-23,13,13,11.5],[9,-22,13,12,17],[24,-21,13,13,12.5],[-28,-5,12,14,10.5],[28,-4,12,14,11],[-29,12,12,14,4.6],[29,13,12,14,4.4],[-24,29,14,11,3.6],[-8,31,14,11,3.1],[8,31,13,11,3.8],[24,30,14,12,3.2],[-40,-22,14,14,21],[41,-22,15,14,23],[-14,-40,16,14,25],[6,-42,16,14,30],[26,-40,16,14,22],[-44,-2,13,16,17],[44,0,13,16,16],[-36,-42,16,15,28],[46,-42,16,15,33]])o.push({x:T,z:P,w:R,d:N,h:U});let a=(()=>{let T=We(256,256),P=T.getContext("2d");P.fillStyle="#fff",P.fillRect(0,0,256,256);for(let R=0;R<16;R++)for(let N=-1;N<8;N++){let U=150+s()*70;P.fillStyle=`rgb(${U},${U},${U})`,P.fillRect(N*32+R%2*16+1,R*16+1,30,14)}return Ye(T,{repeat:!0,aniso:4})})();this.keep(a);let c=this.bm=new _e({uniforms:{map:{value:a},amb:xt.uAmb,night:xt.uNight,uTime:xt.uTime,fogC:xt.uHor,sun:xt.uSun,sunC:xt.uSunCol,G:{value:n}},vertexShader:"varying vec3 vP, vN, vC; flat varying float vS; void main(){ vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0); vP = p.xyz; vN = normal; vC = instanceColor; vS = floor(instanceMatrix[3].x * 3.0 + instanceMatrix[3].z); gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 vP, vN, vC; flat varying float vS; uniform sampler2D map; uniform vec3 amb, fogC, sun, sunC; uniform float night, uTime, G;
${Zp}void main(){ vec3 c; if (abs(vN.y) > 0.5) c = vC * 0.55 * (amb * 1.8 + 0.03 + sunC * max(sun.y, 0.0)); else { vec2 q = vec2(abs(vN.x) > 0.5 ? vP.z : vP.x, vP.y - G); vec3 b = vC * texture2D(map, q / 2.6).rgb; vec2 k = vec2(2.3, 2.7), id = floor(q / k), f = fract(q / k); float w = step(0.24, f.x) * step(f.x, 0.76) * step(0.26, f.y) * step(f.y, 0.80), on = step(0.60, h21(id + vS)) * (0.35 + 0.65 * h21(id * 3.1 + vS)); float fr = w * (1.0 - step(0.27, f.x) * step(f.x, 0.73) * step(0.29, f.y) * step(f.y, 0.77)); vec3 lt = amb * 1.7 + 0.02 + sunC * max(dot(vN, sun), 0.0); vec3 g = vec3(0.7, 0.18, 0.5) * smoothstep(7.0, 0.0, q.y) * 0.30 * night + vec3(0.05, 0.25, 0.4) * smoothstep(0.0, 14.0, q.y) * 0.18 * night; c = b * (lt + g); c = mix(c, vec3(0.02, 0.025, 0.05) + amb * 0.3 + mix(vec3(1.0, 0.52, 0.20), vec3(0.34, 0.62, 1.0), step(0.76, h21(id * 1.7 + vS))) * on * (0.10 + 0.62 * night) * (0.35 + 0.65 * smoothstep(0.26, 0.8, f.y)), w); c = mix(c, vec3(0.03), fr * 0.8); if (q.y < 2.75) { float i2 = floor(q.x / 3.3), x2 = fract(q.x / 3.3), rs = h21(vec2(i2, vS)), gl = step(0.05, x2) * step(x2, 0.95) * step(0.4, q.y) * step(q.y, 2.1), sh = fract(q.y * 1.75), it = h21(floor(vec2(q.x * 5.0, q.y * 1.75)) + i2) * step(0.12, fract(q.x * 5.0)) * step(sh, 0.35 + 0.5 * h21(vec2(floor(q.x * 5.0), i2))); vec3 sc = rs < 0.45 ? vec3(1.0, 0.46, 0.14) : rs < 0.7 ? vec3(1.0, 0.14, 0.42) : vec3(0.08, 0.52, 0.95); vec3 inn = sc * (0.22 + 0.50 * night) * (0.45 + 0.55 * smoothstep(0.2, 2.1, q.y)); inn *= 1.0 - 0.78 * step(0.02, it); inn *= 0.35 + 0.65 * step(0.025, abs(x2 - 0.5)); c = mix(b * lt * 0.6, inn, gl); float aw = step(2.1, q.y) * step(q.y, 2.62); c = mix(c, mix(sc, vec3(0.9, 0.85, 0.82), step(0.5, fract(q.x * 1.3))) * (0.10 + 0.20 * night), aw); } } float d = length(cameraPosition - vP); gl_FragColor = vec4(mix(c, fogC, smoothstep(60.0, 190.0, d) * 0.7), 1.0);${Yp}`}),l=["#8A4F48","#6E4A5E","#7A5348","#5A4A66","#83594A"];this.inst(va(),c,o.length,(T,P,R)=>{let N=o[P];T.position.set(N.x,n,N.z),T.scale.set(N.w,N.h,N.d),R.setColorAt(P,r.set(l[P%5]))});let h=new ce;for(let T of o){let P=n+T.h;for(let[R,N,U,O]of[[0,T.d/2,T.w,0],[0,-T.d/2,T.w,0],[T.w/2,0,T.d,1],[-T.w/2,0,T.d,1]])h.box(T.x+R,P-.1,T.z+N,O?.3:U+.3,.6,O?U+.3:.3,"#3A2A35");if(s()<.75){let R=T.x+(s()-.5)*T.w*.5,N=T.z+(s()-.5)*T.d*.4;for(let U of[-.5,.5])for(let O of[-.5,.5])h.box(R+U,P,N+O,.08,1.1,.08,"#2A2028");h.cyl(R,P+1.1,N,.85,.85,1.5,"#6B4636",{seg:14}),h.cyl(R,P+2.6,N,.06,.95,.55,"#3A2A35",{seg:14})}for(let R=0;R<2;R++)h.box(T.x+(s()-.5)*T.w*.7,P,T.z+(s()-.5)*T.d*.6,1.2,.7,.9,"#55505C",{r:.05})}for(let T=0;T<9;T++){let P=-26+T*6.5,R=13.4+T%2*7.2;h.cyl(P,n,R,.05,.07,4.4,"#2A2028",{seg:7}),h.box(P,n+4.35,R+(T%2?-.4:.4),.1,.08,.9,"#2A2028"),h.ball(P,n+4.28,R+(T%2?-.8:.8),.16,"#FFD9A0",{smooth:1,glow:2.6})}this.build(h);let u=Ye(C2(),{aniso:4});this.keep(u);let f=[],d=(T,P,R,N,U,O)=>f.push({x:T,y:P,z:R,ry:N,w:U,i:O}),m=0;for(let T of o.slice(0,12)){let P=T.z<5&&Math.abs(T.x)<26,R=P?6:5;for(let N=0;N<R;N++){let U=n+3.9+s()*Math.max(.2,T.h-5.4),O=1.9+s()*1.9;T.z>20?d(T.x+(s()-.5)*T.w*.7,U,T.z-T.d/2-.12,Fs,O*.9,m++%16):Math.abs(T.x)>26?d(T.x-Math.sign(T.x)*(T.w/2+.12),U,T.z+(s()-.5)*T.d*.7,-Math.sign(T.x)*Fs/2,O,m++%16):d(T.x-T.w/2+1.7+(N+s()*.4)*(T.w-3)/R,U,T.z+T.d/2+.12,0,O,m++%16)}}let _=T=>Zn({uniforms:{map:{value:u},uTime:xt.uTime,night:xt.uNight,beat:is},vertexShader:"attribute float aI; varying vec2 vU; flat varying float vI; varying vec3 vP; void main(){ vI = aI; vU = (uv + vec2(mod(aI, 4.0), 3.0 - floor(aI / 4.0 + 0.01))) / 4.0; vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 vU; flat varying float vI; varying vec3 vP; uniform sampler2D map; uniform float uTime, night, beat;
${Zp}void main(){ vec2 u = vU; ${T?"u.x += sin(vP.y * 5.0 + uTime * 2.2) * 0.0035;":""} vec4 c = texture2D(map, u${T?", 2.2":""}); float s = h21(vec2(vI, floor(uTime * 11.0))), f = vI == 3.0 || vI == 9.0 ? step(0.16, s) * 0.8 + 0.2 : 0.9 + 0.1 * sin(uTime * 3.0 + vI); vec4 b1 = texture2D(map, u, 3.0), b2 = texture2D(map, u, 4.6); f *= (0.3 + 0.7 * night) * (1.0 + beat * 0.6); vec3 n = c.rgb * c.a * ${T?"0.6":"1.05"} + (b1.rgb * b1.a * 0.30 + b2.rgb * b2.a * 0.16) * ${T?"0.5":"1.0"}; gl_FragColor = vec4(n * f, ${T?"smoothstep(0.0, 0.5, b2.a) * 0.6":"smoothstep(0.03, 0.30, b2.a) * 0.88"});${E2}`}),g=new Float32Array(f.map(T=>T.i)),p=T=>{let P=new be(1,1);P.setAttribute("aI",new Mi(g,1));let R=this.inst(P,_(T),f.length,(N,U)=>{let O=f[U];N.position.set(O.x,T?2*n-O.y:O.y,O.z),N.rotation.set(0,O.ry,0),N.scale.set(O.w,T?-O.w:O.w,1)});return R.renderOrder=T?-9:3,Object.assign(R.material,{blending:Vl,blendSrc:Wl,blendDst:Jo}),R};p(0),p(1);let v=new be(220,220);v.rotateX(-Fs/2);let E=this.mesh(v,new qe({color:"#0A0810",fog:!1}),0,n-30,0);E.renderOrder=-10;let y=new _e({transparent:!0,uniforms:{uTime:xt.uTime,amb:xt.uAmb,night:xt.uNight,fogC:xt.uHor,brand:Yn,bx:{value:this.bx=[new xe(0,.9,9,7),...o.slice(0,12).map(T=>new xe(T.x,T.z,T.w/2,T.d/2))]}},vertexShader:ii,fragmentShader:`varying vec3 vP; uniform float uTime, night; uniform vec3 amb, fogC, brand; uniform vec4 bx[13];
${w2}void main(){ vec2 p = vP.xz; float e = 99.0; for (int i = 0; i < 13; i++) { vec2 a = abs(p - bx[i].xy) - bx[i].zw; e = min(e, max(a.x, a.y)); } float side = smoothstep(1.72, 1.66, e), pud = smoothstep(0.42, 0.62, vn(p * 0.35) * 0.7 + vn(p * 1.1) * 0.3); vec2 tl = abs(fract(p * 1.6) - 0.5); vec3 c = mix(mix(vec3(0.085, 0.075, 0.09), vec3(0.035, 0.03, 0.05), pud), vec3(0.20, 0.175, 0.19) * (0.8 + 0.2 * h21(floor(p * 1.6))) * (1.0 - 0.45 * step(0.455, max(tl.x, tl.y))), side) * (amb * 2.4 + 0.34); c += vec3(0.30, 0.27, 0.27) * smoothstep(0.09, 0.04, abs(e - 1.72)) * 0.35; pud *= 1.0 - 0.7 * side; float ln = max(smoothstep(0.12, 0.06, abs(p.y - 17.0)) * step(0.45, fract(p.x * 0.25)), smoothstep(0.12, 0.06, abs(abs(p.x) - 16.0)) * step(0.45, fract(p.y * 0.25)) * step(-11.0, p.y)) * step(1.9, e); c += vec3(0.5, 0.46, 0.36) * ln * 0.4; vec2 g = floor(p * 2.3), f = fract(p * 2.3) - 0.5; float ph = fract(uTime * 0.9 + h21(g)), rp = smoothstep(0.05, 0.0, abs(length(f) - ph * 0.45)) * (1.0 - ph) * step(0.45, h21(g + floor(uTime * 0.9 + h21(g)))); c += rp * 0.22 * pud; float d = length(p); float hu = vn(p * 0.22 + 7.0); vec3 gl = mix(mix(vec3(1.0, 0.42, 0.12), vec3(0.95, 0.12, 0.42), smoothstep(0.40, 0.52, hu)), vec3(0.06, 0.45, 0.9), smoothstep(0.58, 0.68, hu)) * exp(-max(e, 0.0) * 0.42) * 0.42; c += gl * night * (0.5 + 0.8 * pud); gl_FragColor = vec4(mix(c, fogC * 0.5, smoothstep(60.0, 150.0, d)), mix(0.93, 0.50, pud));${Yp}`}),b=new be(220,220);b.rotateX(-Fs/2),this.mesh(b,y,0,n,0).renderOrder=-8;let S=1500,x=new Float32Array(S*6),M=new Float32Array(S*2);for(let T=0;T<S;T++){let P=(s()-.5)*84,R=s()*26,N=(s()-.5)*76;x.set([P,R,N,P,R+.75,N],T*6),M[T*2]=M[T*2+1]=.8+s()*.5}let A=new Re;A.setAttribute("position",new Qe(x,3)),A.setAttribute("aK",new Qe(M,1)),this.rain=Zn({uniforms:{uTime:xt.uTime,box:{value:new ct(8,6)},G:{value:n}},vertexShader:"attribute float aK; uniform float uTime, G; uniform vec2 box; varying float vA; void main(){ vec3 p = position; float top = floor(p.y * 100.0); float y = mod(p.y - uTime * 19.0 * aK, 26.0); vec3 q = vec3(p.x + y * 0.05, G + y, p.z); vA = 0.20; if (abs(q.x) < box.x && abs(q.z) < box.y && q.y > -0.4) vA = 0.0; vec4 v = viewMatrix * vec4(q, 1.0); vA *= smoothstep(2.0, 7.0, -v.z); gl_Position = projectionMatrix * v; }",fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(0.62, 0.74, 1.0, vA); }"});let w=new Ao(A,this.rain);w.frustumCulled=!1,w.renderOrder=8,this.g.add(w),this.keep(A,this.rain);let D=new Ee,L=new ce;for(let T=0;T<5;T++){let P=T*6.4;L.box(P,0,0,6.1,2.1,2,"#C9CDD6",{r:.12}),L.box(P,.35,1,6.12,.18,.04,"#FF4FA3",{glow:1.2});for(let R=0;R<6;R++)L.box(P-2.5+R,.8,1.005,.74,.8,.03,"#FFE3A8",{glow:2.2})}this.build(L,D),this.g.add(D);let I=new ce;I.box(0,1.55,-13.7,160,.5,2.6,"#3B3040"),I.box(0,2.05,-12.5,160,.3,.12,"#4B3E52");for(let T=-7;T<=7;T++)I.box(T*10.5,n,-13.7,.8,1.6-n,1,"#33283A");this.vb=this.build(I),this.tr=D,this.anim.push(T=>{let P=T%34/34;D.position.set(-110+P*260*1.6,2.1,-13.7+(this.push||0)),D.visible=P<.62})}dress(t){this.push=Math.min(0,8.6-t.d/2-1),this.vb.position.z=this.push-1.5,this.push-=1.5;let{W:e,E:n,z0:s}=this.terrace(t,{deck:"wet",rough:.2,base:"#3A2A35",steel:"#1B1520",edge:"#4A3340",glow:1.6,more:(g,p,v)=>{for(let y of[-1,1])for(let b of[-1,1])g.box(y*(v.W/2-.25),0,b>0?v.z0+v.E/2-.25:v.d/2+.5,.06,2.5,.06,"#1B1520");for(let[y,b,S,x]of[[-v.W/2+.25,v.z0+v.E/2-.25,v.W/2-.25,v.z0+v.E/2-.25],[-v.W/2+.25,v.d/2+.5,-v.W/2+.25,v.z0+v.E/2-.25],[v.W/2-.25,v.d/2+.5,v.W/2-.25,v.z0+v.E/2-.25]]){let M=Math.hypot(S-y,x-b),A=Math.round(M/.55);for(let w=0;w<=A;w++){let D=w/A,L=Math.sin(D*Fs*Math.max(1,Math.round(M/5)))**2*.34;if(g.ball(y+(S-y)*D,2.5-L-.05,b+(x-b)*D,.05,w%5===2?"#FF7FB8":"#FFD9A0",{smooth:1,seg:6,glow:2.6}),w<A){let I=(w+1)/A,T=Math.sin(I*Fs*Math.max(1,Math.round(M/5)))**2*.34,P=(S-y)/A,R=(x-b)/A;g.box(y+P*(w+.5),2.5-(L+T)/2,b+R*(w+.5),R?.012:.56,.012,R?.56:.012,"#1B1520",{rz:R?0:Math.atan2(L-T,.55)})}}}}}),r=this.o,o=this.top;this.rain.uniforms.box.value.set(e/2,n/2+.9),this.bx[0].set(0,s,e/2,n/2);let a=new yn(va(),this.bm,1);r.position.set(0,this.G,s),r.rotation.set(0,0,0),r.scale.set(e-.2,-this.G-.22,n-.2),r.updateMatrix(),a.setMatrixAt(0,r.matrix),a.setColorAt(0,this.c.set("#94554A")),a.frustumCulled=!1,o.add(a),this.per.push(a.geometry);let c=nr({h:260,ink:"#FFFFFF",tint:le.look.color,pad:70,neon:!0}),l=Ye(c,{aniso:4}),h=new qe({map:l,transparent:!0,toneMapped:!1,fog:!1,depthWrite:!1}),u=Math.min(e*.8,3*c.width/c.height),f=new be(u,u*c.height/c.width);for(let[g,p,v]of[[0,s+n/2+.08,0],[e/2+.08,s,Fs/2],[-e/2-.08,s,-Fs/2]]){let E=new zt(f,h);E.position.set(g,this.G+4,p),E.rotation.y=v,v&&E.scale.setScalar(Math.min(1,n*.8/u)),E.renderOrder=4,o.add(E)}this.per.push(l,h,f);let d=new ce,m=u*c.height/c.width;d.box(0,this.G+4-m*.4,s+n/2+.01,u*.94,m*.8,.08,"#130B14");{let g=Math.min(1,n*.8/u);for(let p of[-1,1])d.box(p*(e/2+.01),this.G+4-m*.4*g,s,.08,m*.8*g,u*.94*g,"#130B14")}d.box(0,this.G+2.3,s+n/2+.55,4.6,.08,1.2,le.look.color,{rx:.2,glow:.35}),d.box(0,this.G+.02,s+n/2+.02,3,2.1,.08,"#FFD9A0",{glow:1.1});for(let g of[-1,0,1])d.box(g*1,this.G+.02,s+n/2+.07,.07,2.1,.04,"#2A2028");let _=d.build(this.vm,{cast:!1});o.add(_),this.per.push(_.geometry),this.roofSign(t,{kind:"neon",h:2.1,wide:.9,y:2.7})}view(){let{w:t,d:e}=this.plan,n=Math.max(t,e*1.2);return{pos:Hi(n*.75+7.5,2.2,n*1.2+13.5),target:Hi(-.6,-1.4,-2)}}tour(){return[[Hi(-17.5,-4.4,-11),Hi(-13,-3.6,8),.01],[Hi(-16.5,-4.2,17),Hi(-2,-2.6,0),8],[Hi(2,-3.6,23),Hi(0,-1.2,0),6],[Hi(16,2.4,23),Hi(0,0,-2),6]]}};var R2=(i,t,e)=>{if(i.measureText(t).width<=e)return t;for(;t.length>1&&i.measureText(`${t}\u2026`).width>e;)t=t.slice(0,-1);return`${t}\u2026`};function $p(i,t){let{x:e,w:n,h:s}=i,r=s/276,o=n/r;e.setTransform(1,0,0,1,0,0),e.fillStyle="#FFFFFF",e.fillRect(0,0,n,s),e.scale(r,r),e.textBaseline="alphabetic";let a=(u,f,d,m,_,g=600,p="left")=>{e.font=`${g} ${m}px ${Rn}`,e.fillStyle=_,e.textAlign=p,e.fillText(u,f,d)},c=(u,f,d,m,_)=>{e.fillStyle=_,e.beginPath(),e.roundRect(u,f,d,m,8),e.fill()};a(t.title,18,34,24,"#1E323F",800),a(t.note,o-18,33,16,"#6A7E88",600,"right");let l=o*.36;t.counts.forEach((u,f)=>{let d=(l-26)/2,m=14+f%2*(d+8),_=52+Math.floor(f/2)*106;c(m,_,d,98,"#F1F5F4"),a(u.label,m+14,_+30,17,"#4E626C",600),a(String(u.value),m+14,_+82,46,u.value>0?u.color:"#9AA8B0",800)});let h=(o-l-28)/2;t.people.forEach((u,f)=>{let d=l+10+f%2*(h+8),m=52+Math.floor(f/2)*53;c(d,m,h,46,"#F1F5F4"),e.fillStyle=u.color,e.beginPath(),e.roundRect(d,m,7,46,3),e.fill(),a(u.name,d+18,m+30,19,"#1E323F",700);let _=e.measureText(u.name).width;e.font=`600 17px ${Rn}`,a(R2(e,u.text,h-_-48),d+h-12,m+30,17,u.color,600,"right")}),i.done()}var F2={loft:ya,tower:rh,neon:ch,cloud:oh,moon:lh},P2={tower:1.28,neon:1.3,cloud:1.14,moon:.92},I2={low:.8,mid:1.25},hh=class{constructor(t,e){let n={canvas:t,alpha:!1,antialias:!0,stencil:!1,powerPreference:"high-performance"},s=this.renderer=new Nc(n);s.shadowMap.enabled=!0,s.shadowMap.type=Zs,s.shadowMap.autoUpdate=!1,s.toneMapping=Ko,this.level=e.quality||"mid",this.scene=new Hs,this.camera=new vn(32,16/9,.08,700),this.light=new Wc(this.scene),this.scene.fog=new zs(16777215,90,420);let r=new Wr(s),o=new Oc;this.env=r.fromScene(o,.04),this.scene.environment=this.env.texture,o.dispose(),r.dispose(),this.shared=Np(),this.labels=e.labels,this.dark=e.dark,this.sim=new sh,this.people=new th(this.scene),this.people.setAgents(this.sim.agents),this.selected=null,this.board=null,this.focus=new z,this.extent=12,this.frame=0,this.time=0,this.clock=0,this.frozen=!!e.frozen,this.anim=0,this.dim=1,this.syncAt=-9,this.#t(e.look),this.quality(this.level),this.rig=new Gc(this,t)}#t(t){this.look=t,Qd(t),Pp(t.style);let e=F2[t.style]||ya;this.light.skyU.space.value=t.style==="moon"?1:0,this.light.boost=P2[t.style]||1,this.site=new e(this.scene,this.shared),this.site.setPlan(this.sim.plan),this.room=new nh(this.scene,this.sim.plan,this.shared,this.labels),this.room.activate(),this.shadowKey=null,this.syncAt=-9,this.wallDirty=!0}setLook(t){let e=this.look;e.style===t.style&&e.name===t.name||(this.room.dispose(),this.site.dispose(),this.#t(t),this.rig.mode==="out"&&this.rig.outside(0))}setBoard(t){this.board=t,this.wallDirty=!0}quality(t){this.level=t;let e=this.light.sun.shadow,n=t==="low"?1024:2048;e.mapSize.x!==n&&(e.mapSize.set(n,n),e.map?.dispose(),e.map=null),this.shadowKey=null,this.people.shadows(t!=="low"),this.width&&this.resize(this.width,this.height)}resize(t,e){this.width=t,this.height=e,this.renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,I2[this.level])),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.rig?.resized()}get hour(){return ju[this.look.style]?.light??(this.dark?21.5:10)}advance(t){let e=this.frozen?0:t;this.clock+=t,this.time+=e,xt.uTime.value=this.time,this.sim.step(e);let n=this.sim.still?.35:1;this.anim+=e*n;for(let s of this.sim.agents){let r=Math.hypot(s.x-(s.px??s.x),s.z-(s.pz??s.z));s.px=s.x,s.pz=s.z;let o=Math.min(r/.482,e*2.6)*Math.PI*2;s.gait=(s.gait||0)+(s.vis==="walk"?o:0)}this.people.update(this.anim,e||1e-4,{selected:this.selected}),this.site.update(this.time,e),this.rig.update(t),!(this.clock-this.syncAt<.25)&&(this.syncAt=this.clock,this.room.sync(this.sim),!(!this.wallDirty||!this.board)&&(this.wallDirty=!1,$p(this.room.wallP,this.board)))}render(){let t=this.renderer;this.light.update(this.hour,this.focus,this.extent),t.toneMappingExposure=this.light.exposure*this.dim,this.light.sky.position.copy(this.camera.position),this.room.cut(this.camera.position),++this.frame%6===0&&this.people.detail(this.camera,t.domElement.height,this.level==="low"?300:210);let e=this.light.dir,s=`${[e.x,e.y,e.z].map(r=>Math.round(r*90)).join()},${this.extent},${this.level},${this.room.cutKey||""}`;t.shadowMap.needsUpdate=this.level==="mid"&&this.frame%2===0||s!==this.shadowKey,this.shadowKey=s,t.render(this.scene,this.camera)}pick(t,e){let n=new kr;n.setFromCamera(new ct(t,e),this.camera);let s=new z,r=new z,o=new z,a=null,c=1e9;for(let l of this.sim.agents){if(!l.visible)continue;s.set(l.x+l.ox,.2,l.z+l.oz),r.set(l.x+l.ox,this.headY(l)-.1,l.z+l.oz);let h=n.ray.distanceSqToSegment(s,r,o),u=o.distanceTo(n.ray.origin),f=.24+u*.004;h<f*f&&u<c&&(c=u,a=l)}return a}pickApprovalDesk(t,e){let n=new kr;n.setFromCamera(new ct(t,e),this.camera);let s=this.sim.plan.owner,r=new Qn(new z(s.x-s.w/2,0,s.z-s.d/2),new z(s.x+s.w/2,.75,s.z+s.d/2));return n.ray.intersectsBox(r)}headY(t){let e=t.view;if(!e)return 1.5;let n=e.mesh.skeleton.boneMatrices,s=64;return n[s+5]*1.44+n[s+13]}anchors(){let t=new z;return this.sim.agents.map(e=>{e.visible?t.set(e.x+e.ox,this.headY(e)+.16,e.z+e.oz):t.set(e.desk.x,.95,e.desk.z);let n=t.distanceTo(this.camera.position);return t.project(this.camera),{id:e.id,x:(t.x+1)/2*this.width,y:(1-t.y)/2*this.height,depth:n,inView:t.z<1&&Math.abs(t.x)<1.05&&Math.abs(t.y)<1.05}})}dispose(){this.rig.dispose(),this.room.dispose(),this.site.dispose(),this.scene.traverse(t=>{t.geometry?.dispose(),t.skeleton?.dispose?.();for(let e of[t.material].flat())e?.dispose?.()}),this.env.dispose(),this.light.sun.shadow.map?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};var D2=1/30,Jp=["loft","tower","neon","cloud","moon"];function Kp(){try{let i=document.createElement("canvas").getContext("webgl2");return i?.getExtension("WEBGL_lose_context")?.loseContext(),!!i}catch{return!1}}function jp(i,t){let e=new hh(i,t),n=0,s=0,r=!1,o=!1,a=0,c=0,l=_=>{e.advance(_);let g=performance.now();e.render(),a+=performance.now()-g,c++,t.onFrame?.(e.anchors())},h=0,u=_=>{e.level==="low"||document.hidden||(h=_>.055&&_<.4?h+_:Math.max(0,h-_),h>4&&e.quality("low"))},f=_=>{if(!r)return;n=requestAnimationFrame(f);let g=(_-s)/1e3;if(!(g<D2*.9)){s=_,u(g);try{l(Math.min(.1,g))}catch(p){if(m.stop(),!t.onError)throw p;t.onError(p)}}},d=_=>{_.preventDefault(),m.stop(),o||t.onLost?.()};i.addEventListener("webglcontextlost",d);let m={setState({people:_,paused:g,board:p}){e.sim.setState(_,g||e.frozen),e.dim=g?.5:1,e.setBoard(p)},setLook:_=>e.setLook(_),setDark:_=>{e.dark=_},select(_){e.selected=_&&e.sim.byId.get(_)||null},lookAt(_){let g=e.sim.byId.get(_);g&&e.rig.look(g.visible?g:g.desk)},home:()=>e.rig.home(),outside:()=>e.rig.outside(),tour:_=>e.rig.startTour(_),stopTour:()=>e.rig.stopTour(),setZoom:_=>{e.rig.c.enableZoom=_},pick(_,g){let p=_/e.width*2-1,v=1-g/e.height*2,E=e.pick(p,v);return E?{kind:"employee",id:E.id}:e.pickApprovalDesk(p,v)?{kind:"approvals"}:null},resize:(_,g)=>e.resize(_,g),start(){r||o||(r=!0,s=performance.now(),n=requestAnimationFrame(f))},stop(){r=!1,cancelAnimationFrame(n)},prepare(){return e.renderer.debug.checkShaderErrors=!1,e.advance(0),e.renderer.compileAsync(e.scene,e.camera)},step:l,stats(){let _=e.renderer.info;return{level:e.level,triangles:_.render.triangles,calls:_.render.calls,geometries:_.memory.geometries,textures:_.memory.textures,cpuMs:c?a/c:0}},dispose(){o||(o=!0,m.stop(),i.removeEventListener("webglcontextlost",d),e.dispose())}};return m}var dh=[{id:"manager",name:"AI \u5E97\u957F",status:"idle"},{id:"analyst",name:"\u6570\u636E\u5206\u6790\u5E08",status:"running",detail:"\u91C7\u96C6\u6628\u5929\u6570\u636E"},{id:"competitor",name:"\u7ADE\u54C1\u76EF\u9632\u5458",status:"idle"},{id:"service",name:"\u8BC4\u4EF7\u4E0E\u5BA2\u670D\u4E13\u5458",status:"waiting"},{id:"finance",name:"\u8BA2\u5355\u4E0E\u8D22\u52A1\u4E13\u5458",status:"idle"},{id:"ops",name:"\u5546\u54C1\u8FD0\u8425",status:"waiting"},{id:"price",name:"\u4EF7\u683C\u4E0E\u6D3B\u52A8\u4E13\u5458",status:"idle"},{id:"design",name:"\u7F8E\u5DE5\u8BBE\u8BA1",status:"request"}],p0={idle:"\u5728\u5C97",running:"\u8FDB\u884C\u4E2D",waiting:"\u7B49\u4F60\u6279 1 \u4EF6",request:"\u4F60\u53D1\u8D77\u624D\u5E72\u6D3B"},L2={idle:"#2E8B57",running:"#2673C4",waiting:"#C56A00",request:"#2E8B57"},Qp=i=>({style:i,name:"\u6CE2\u52A8\u6570\u5B57\u7535\u5546",slogan:"AI \u81EA\u52A8\u5316\u7535\u5546"}),N2={desk:"\u5BA1\u6279\u53F0",booth:"\u7535\u8BDD\u95F4",poster:{a:"\u6BCF\u4E00\u6B65\u90FD\u6709\u8BB0\u5F55",b:"\u6539\u5E97\u94FA\u7684\u4E8B\uFF0C\u5148\u7B49\u4F60\u6279"}},U2={paused:!1,people:dh.map(({id:i,status:t})=>({id:i,status:t,waiting:t==="waiting"?1:0,finished:!1})),board:{title:"\u4ECA\u5929",note:"\u793A\u4F8B\u6570\u636E",counts:[{label:"\u4ECA\u5929\u5B8C\u6210",value:11,color:"#2E8B57"},{label:"\u8981\u4F60\u5904\u7406",value:0,color:"#C56A00"},{label:"\u8FDB\u884C\u4E2D",value:1,color:"#2673C4"},{label:"\u4ECA\u5929\u5931\u8D25",value:0,color:"#CF3A31"}],people:dh.map(({name:i,status:t})=>({name:i,text:p0[t],color:L2[t]}))}},B2=1.25,O2=23e5,k2=600,tm=()=>new Promise(i=>{globalThis.requestIdleCallback?requestIdleCallback(i,{timeout:800}):setTimeout(i,200)});function uh(i,...t){try{i?.(...t)}catch(e){setTimeout(()=>{throw e})}}function z2(i,t){return Math.min(globalThis.devicePixelRatio||1,1.5,Math.sqrt(O2/(i*t)))}var H2=`
.od-root{position:absolute;inset:0;overflow:hidden;isolation:isolate;-webkit-user-select:none;user-select:none;
  --od-bg:#fff;--od-ink:#1c2329;--od-line:rgba(28,35,41,.14);--od-hot:var(--od-accent,#e8692a);
  --od-running:#1f63ad;--od-waiting:#a35200;--od-idle:#2e8b57}
.od-root.od-dark{--od-bg:#1d2229;--od-ink:#f1f4f7;--od-line:rgba(255,255,255,.16);
  --od-running:#7dbbff;--od-waiting:#ffb454;--od-idle:#4fc685}
.od-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;cursor:grab;outline:0;
  -webkit-tap-highlight-color:transparent;transition:opacity .4s ease-out}
.od-canvas.od-hover{cursor:pointer}
.od-canvas:active{cursor:grabbing}
.od-ready .od-canvas{opacity:1}
.od-tags{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .25s ease-out}
.od-ready.od-inside .od-tags{opacity:1}
.od-tag{position:absolute;left:0;top:0;box-sizing:border-box;visibility:hidden;padding:4px 9px;border-radius:8px;
  border:1px solid var(--od-line);background:var(--od-bg);color:var(--od-ink);box-shadow:0 2px 8px rgba(10,16,24,.18);
  font-size:13px;line-height:18px;letter-spacing:0;text-align:left;white-space:nowrap;will-change:transform}
.od-tag.od-selected{border-color:var(--od-hot);box-shadow:0 0 0 1px var(--od-hot),0 2px 10px rgba(10,16,24,.24);z-index:1}
.od-name{display:flex;align-items:center;gap:6px;font-weight:600}
.od-dot{flex:none;width:7px;height:7px;border-radius:50%;background:var(--od-idle)}
.od-text{display:none;font-size:12px;line-height:17px}
.od-running .od-dot{background:var(--od-running)}
.od-waiting .od-dot{background:var(--od-waiting)}
.od-running .od-text{display:block;color:var(--od-running)}
.od-waiting .od-text{display:block;color:var(--od-waiting)}
.od-narrow .od-tag{padding:2px 7px;font-size:12px;line-height:17px;border-radius:7px}
.od-narrow .od-text{display:none}
.od-narrow .od-tag:not(.od-running,.od-waiting,.od-selected){display:none}
@media (prefers-reduced-motion:reduce){.od-canvas,.od-tags{transition:none}}
`;function G2(){if(document.getElementById("od-styles"))return;let i=document.createElement("style");i.id="od-styles",i.textContent=H2,document.head.append(i)}var rs=4;function V2(i,t,e){let n=[];for(let s of i.sort((r,o)=>o.y-r.y)){let r=Math.max(s.w/2+rs,Math.min(t-s.w/2-rs,s.x)),o=s.h+rs,a=Math.max(o,s.y),c=n.filter(f=>Math.abs(f.x-r)<(f.w+s.w)/2+rs),l=f=>f>=o&&f<=e-rs&&c.every(d=>f<=d.y-d.h-rs||f-s.h>=d.y+rs),h=null,u=1e9;for(let f of[a,...c.flatMap(d=>[d.y-d.h-rs,d.y+s.h+rs])]){let d=f>a?(f-a)*2:a-f;d<u&&l(f)&&(h=f,u=d)}h!==null&&n.push({...s,x:r,y:h})}return n}var m0=class{constructor(t){this.layer=document.createElement("div"),this.layer.className="od-tags",this.layer.setAttribute("aria-hidden","true"),this.items=new Map;for(let e of dh){let n=document.createElement("div");n.className=`od-tag od-${e.status}`;let s=document.createElement("div");s.className="od-name";let r=document.createElement("span");r.className="od-dot",s.append(r,e.name);let o=document.createElement("div");o.className="od-text",o.textContent=e.detail?`${p0[e.status]} \xB7 ${e.detail}`:p0[e.status],n.append(s,o),this.layer.append(n),this.items.set(e.id,{el:n,x:0,y:0,w:0,h:0,lift:null,shown:!1})}t.append(this.layer)}measure(){for(let t of this.items.values())t.w=t.el.offsetWidth,t.h=t.el.offsetHeight}select(t){for(let[e,n]of this.items)n.el.classList.toggle("od-selected",e===t);this.measure()}move(t,e,n,s){let r=[];for(let a of t){let c=this.items.get(a.id);c?.w&&a.inView&&r.push({id:a.id,x:a.x,y:a.y,w:c.w,h:c.h,from:a.y})}let o=new Set;for(let{id:a,x:c,y:l,from:h}of V2(r,e,n)){let u=this.items.get(a);o.add(a);let f=l-h,d=u.lift===null||!u.shown||!s;u.lift=d?f:u.lift+(f-u.lift)*.3,Math.abs(f-u.lift)<.5&&(u.lift=f),u.x=Math.round(c-u.w/2),u.y=Math.round(h+u.lift-u.h),u.el.style.transform=`translate(${u.x}px,${u.y}px)`,this.#t(u,!0)}for(let[a,c]of this.items)o.has(a)||this.#t(c,!1)}at(t,e){for(let[n,s]of this.items)if(s.shown&&t>=s.x&&t<=s.x+s.w&&e>=s.y&&e<=s.y+s.h)return n;return null}#t(t,e){t.shown!==e&&(t.shown=e,t.el.style.visibility=e?"visible":"hidden")}},W2,em=()=>W2??=Kp(),fh=null;function X2(i,t={}){fh?.dispose(),G2();let e=matchMedia("(prefers-reduced-motion: reduce)").matches,n=document.createElement("div");n.className="od-root od-inside";let s=document.createElement("canvas");s.className="od-canvas",s.setAttribute("role","img"),s.setAttribute("aria-label","3D \u529E\u516C\u5BA4\u793A\u4F8B\uFF1A8 \u4F4D\u6570\u5B57\u5458\u5DE5\uFF0C1 \u4F4D\u8FDB\u884C\u4E2D\uFF0C2 \u4F4D\u7B49\u4F60\u6279"),n.append(s);let r=new m0(n);i.append(n);let o=null,a=!1,c=0,l=!1,h="loft",u=!!t.dark,f=null,d="in",m=null,_=0,g=!0,p=!1,v={w:0,h:0},E=1,y=[];n.classList.toggle("od-dark",u);let b=W=>{d=W,n.classList.toggle("od-inside",W==="in")},S=()=>{clearTimeout(_);let W=m;m=null,uh(W)},x=W=>{if(!l){if(!a){y.push(W);return}try{W()}catch(k){Z(k)}}},M=()=>{a&&(g&&!document.hidden&&!c?o.start():o.stop())},A=0,w=async W=>{let k=++A;c=k,M();try{if(await o.prepare(),l||k!==A||(c=0,W?.(),l||k!==A))return;o.step(.05),M()}catch(J){Z(J)}},D=!1,L=async()=>{if(D=!0,await tm(),!l){if(!em())throw new Error("WebGL2 \u4E0D\u53EF\u7528");await tm(),!l&&(o=jp(s,{look:Qp(h),dark:u,frozen:e,labels:N2,onFrame(W){if(d==="in"){for(let k of W)k.x/=E,k.y/=E;r.move(W,v.w,v.h,!e)}},onLost:()=>Z(new Error("3D \u753B\u9762\u4E2D\u65AD")),onError:Z}),s.style.touchAction="pan-y pinch-zoom",I(),o.setState(U2),w(()=>{o.step(.05),a=!0;let W=y;y=[];for(let k of W)x(k);l||(n.classList.add("od-ready"),uh(t.onReady))}))}},I=()=>{let{w:W,h:k}=v;n.classList.toggle("od-narrow",W<k2),r.measure(),E=z2(W,k)/Math.min(globalThis.devicePixelRatio||1,B2),o.resize(W*E,k*E)},T=()=>{let W=i.clientWidth,k=i.clientHeight;if(l||!W||!k||W===v.w&&k===v.h)return;let J=v.w/v.h;v={w:W,h:k};try{if(!o){D||L().catch(Z);return}I(),d==="in"&&Math.abs(W/k/J-1)>.2&&o.home(),a&&o.step(0)}catch(et){Z(et)}},P=new ResizeObserver(T);P.observe(i);let R=new IntersectionObserver(W=>{g=W.at(-1).isIntersecting,M()});R.observe(i),document.addEventListener("visibilitychange",M),document.fonts?.ready.then(()=>!l&&r.measure());let N=W=>{f=W,r.select(W),x(()=>o.select(W))},U=W=>{let k=s.getBoundingClientRect(),J=(W.clientX-k.left)/k.width*v.w,et=(W.clientY-k.top)/k.height*v.h,at=r.at(J,et);if(at)return at;let $=o.pick(J*E,et*E);return $?.kind==="employee"?$.id:null};s.addEventListener("pointermove",W=>{W.pointerType!=="mouse"||W.buttons||!a||x(()=>s.classList.toggle("od-hover",d==="in"&&!!U(W)))});let O=null;s.addEventListener("pointerdown",W=>{O=W.isPrimary&&W.button===0?[W.clientX,W.clientY]:null}),s.addEventListener("pointercancel",()=>{O=null}),s.addEventListener("pointerup",W=>{let k=O&&Math.hypot(O[0]-W.clientX,O[1]-W.clientY)<6;O=null,!(!k||!a||d!=="in")&&x(()=>{let J=U(W);J!==f&&(N(J),p=!0,uh(t.onPick,J),p=!1)})});function Y(){if(!l){l=!0,fh===V&&(fh=null),clearTimeout(_),m=null,y=[],P.disconnect(),R.disconnect(),document.removeEventListener("visibilitychange",M);try{o?.dispose()}catch{}o=null,n.remove()}}function Z(W){l||(console.warn("[office-demo] 3D \u529E\u516C\u5BA4\u6253\u4E0D\u5F00\uFF1A",W),Y(),uh(t.onFail))}let V={setStyle(W){Jp.includes(W)&&(h=W,x(()=>{d==="tour"&&V.stopTour(),o.setLook(Qp(W)),w()}))},setDark(W){u=!!W,n.classList.toggle("od-dark",u),x(()=>o.setDark(!!W))},home(){x(()=>{o.home(),b("in"),S()})},outside(){x(()=>{o.outside(),b("out"),S()})},tour(W){x(()=>{if(S(),b("tour"),m=W||null,e){o.outside(),_=setTimeout(V.home,2500);return}o.tour(()=>{b("in"),S()})})},stopTour(){x(()=>{d==="tour"&&(e?V.home():o.stopTour())})},select(W){let k=dh.some(J=>J.id===W)?W:null;p&&k===f||(N(k),k&&x(()=>{o.lookAt(k),b("in"),S()}))},dispose:Y};return fh=V,V}window.OfficeDemo={supported:em,mount:X2};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
/*! three.js
The MIT License

Copyright (c) 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
