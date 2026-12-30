(()=>{var Vm=Object.defineProperty;var Wm=(i,e)=>{for(var t in e)Vm(i,t,{get:e[t],enumerable:!0})};var ff=0,hu=1,df=2;var Ia=1,pf=2,Gs=3,Yn=0,Ei=1,si=2,Ii=0,Hs=1,qi=2,fu=3,du=4,Vs=5;var ts=100,mf=101,gf=102,vf=103,xf=104,xl=200,Ws=201,_f=202,yf=203,pu=204,Dr=205,Sf=206,Af=207,Mf=208,Tf=209,bf=210,Ef=211,wf=212,Cf=213,Rf=214,Ho=0,Ds=1,Vo=2,Is=3,Wo=4,Xo=5,Yo=6,qo=7,mu=0,Pf=1,Df=2,qn=0,gu=1,vu=2,xu=3,_u=4,yu=5,Su=6,Au=7;var Mu=300,is=301,Xs=302,_l=303,yl=304,Zo=1e3,Vn=1001,Qo=1002,Oi=1003,If=1004;var La=1005;var gi=1006,Sl=1007;var Ln=1008;var jt=1009,Tu=1010,bu=1011,Ys=1012,Al=1013,Un=1014,en=1015,tn=1016,Ml=1017,Tl=1018,fr=1020,Eu=35902,wu=35899,Cu=1021,Ru=1022,fn=1023,ur=1026,Bn=1027,Pu=1028,bl=1029,Ir=1030,El=1031;var wl=1033,Ua=33776,Ba=33777,Na=33778,Fa=33779,Cl=35840,Rl=35841,Pl=35842,Dl=35843,Il=36196,Ll=37492,Ul=37496,Bl=37488,Nl=37489,Oa=37490,Fl=37491,Ol=37808,zl=37809,kl=37810,Gl=37811,Hl=37812,Vl=37813,Wl=37814,Xl=37815,Yl=37816,ql=37817,Zl=37818,Ql=37819,Kl=37820,Jl=37821,jl=36492,$l=36494,ec=36495,tc=36283,ic=36284,za=36285,nc=36286;var _a=2300,Ko=2301,ko=2302,su=2303,au=2400,ou=2401,lu=2402;var Zn=3200;var Du=0,Lf=1,dn="",Tt="srgb",hr="srgb-linear",ya="linear",Vt="srgb";var Go=7680;var Uf=519,Bf=512,Nf=513,Ff=514,Iu=515,Of=516,zf=517,Lu=518,Uu=519,kf=35044,ns=35048;var Bu="300 es",Sn=2e3,Sa=2001;function Xm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ym(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gf(){let i=Aa("canvas");return i.style.display="block",i}var Wh={},Ls=null;function Nu(...i){let e="THREE."+i.shift();Ls?Ls("log",e,...i):console.log(e,...i)}function Hf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Hf(i);let e="THREE."+i.shift();if(Ls)Ls("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=Hf(i);let e="THREE."+i.shift();if(Ls)Ls("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xa(...i){let e=i.join(" ");e in Wh||(Wh[e]=!0,nt(...i))}function Vf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Wf={[Ho]:Ho,[Vo]:Yo,[Wo]:Wo,[Is]:Xo,[Ds]:Ds,[Yo]:Vo,[qo]:qo,[Xo]:Is},Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Wi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oc=Math.PI/180,Jo=180/Math.PI;function ka(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wi[i&255]+Wi[i>>8&255]+Wi[i>>16&255]+Wi[i>>24&255]+"-"+Wi[e&255]+Wi[e>>8&255]+"-"+Wi[e>>16&15|64]+Wi[e>>24&255]+"-"+Wi[t&63|128]+Wi[t>>8&255]+"-"+Wi[t>>16&255]+Wi[t>>24&255]+Wi[n&255]+Wi[n>>8&255]+Wi[n>>16&255]+Wi[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function qm(i,e){return(i%e+e)%e}function zc(i,e,t){return(1-t)*i+t*e}function Xf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zm(i,e){if(e.constructor===Float32Array)return i;let t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qm(i,e){if(e.constructor===Float32Array)return i;let t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[a+0],d=s[a+1],v=s[a+2],x=s[a+3];if(h!==x||l!==f||c!==d||u!==v){let p=l*f+c*d+u*v+h*x;p<0&&(f=-f,d=-d,v=-v,x=-x,p=-p);let m=1-o;if(p<.9995){let _=Math.acos(p),S=Math.sin(_);m=Math.sin(m*_)/S,o=Math.sin(o*_)/S,l=l*m+f*o,c=c*m+d*o,u=u*m+v*o,h=h*m+x*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+v*o,h=h*m+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],f=s[a+1],d=s[a+2],v=s[a+3];return e[t]=o*v+u*h+l*d-c*f,e[t+1]=l*v+u*f+c*h-o*d,e[t+2]=c*v+u*d+o*f-l*h,e[t+3]=u*v-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),f=l(n/2),d=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"YXZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"ZXY":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"ZYX":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"YZX":this._x=f*u*h+c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h-f*d*v;break;case"XZY":this._x=f*u*h-c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h+f*d*v;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ee=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new ee,Xh=new Wn,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],v=n[8],x=r[0],p=r[3],m=r[6],_=r[1],S=r[4],A=r[7],g=r[2],M=r[5],y=r[8];return s[0]=a*x+o*_+l*g,s[3]=a*p+o*S+l*M,s[6]=a*m+o*A+l*y,s[1]=c*x+u*_+h*g,s[4]=c*p+u*S+h*M,s[7]=c*m+u*A+h*y,s[2]=f*x+d*_+v*g,s[5]=f*p+d*S+v*M,s[8]=f*m+d*A+v*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,v=t*h+n*f+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(o*n-r*a)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return xa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return xa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return xa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new ot,Yh=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Km(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Vt&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Vt&&(r.r=Ps(r.r),r.g=Ps(r.g),r.b=Ps(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dn?ya:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:Yh,fromXYZ:qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:Yh,fromXYZ:qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var bt=Km();function cr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Aa("canvas")),vs.width=e.width,vs.height=e.height;let r=vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=cr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cr(t[n]/255)*255):t[n]=cr(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jm=0,Us=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=ka(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Hc(r[a].image)):s.push(Hc(r[a]))}else s=Hc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var jm=0,Vc=new ee,Ti=class i extends Yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,r=Vn,s=gi,a=Ln,o=fn,l=jt,c=i.DEFAULT_ANISOTROPY,u=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ka(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zo:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zo:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=Mu;Ti.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],v=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,A=(d+1)/2,g=(m+1)/2,M=(u+f)/4,y=(h+x)/4,b=(v+p)/4;return S>A&&S>g?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=M/n,s=y/n):A>g?A<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),n=M/r,s=b/r):g<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(g),n=y/s,r=b/s),this.set(n,r,s,t),this}let _=Math.sqrt((p-v)*(p-v)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Ti({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ot=class extends $o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ma=class extends Ti{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends Ti{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,c,u,h,f,d,v,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,f,d,v,x,p)}set(e,t,n,r,s,a,o,l,c,u,h,f,d,v,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=v,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xs.setFromMatrixColumn(e,0).length(),s=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,d=a*h,v=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+v*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,v=c*u,x=c*h;t[0]=f+x*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-v,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,v=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,v=o*u,x=o*h;t[0]=l*u,t[4]=v*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,v=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=v*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+v,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*l,d=a*c,v=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-v,t[2]=v*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($m,e,eg)}lookAt(e,t,n){let r=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),yr.crossVectors(n,on),yr.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),yr.crossVectors(n,on)),yr.normalize(),yo.crossVectors(on,yr),r[0]=yr.x,r[4]=yo.x,r[8]=on.x,r[1]=yr.y,r[5]=yo.y,r[9]=on.y,r[2]=yr.z,r[6]=yo.z,r[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],v=n[2],x=n[6],p=n[10],m=n[14],_=n[3],S=n[7],A=n[11],g=n[15],M=r[0],y=r[4],b=r[8],I=r[12],L=r[1],U=r[5],H=r[9],z=r[13],C=r[2],w=r[6],G=r[10],k=r[14],N=r[3],B=r[7],V=r[11],D=r[15];return s[0]=a*M+o*L+l*C+c*N,s[4]=a*y+o*U+l*w+c*B,s[8]=a*b+o*H+l*G+c*V,s[12]=a*I+o*z+l*k+c*D,s[1]=u*M+h*L+f*C+d*N,s[5]=u*y+h*U+f*w+d*B,s[9]=u*b+h*H+f*G+d*V,s[13]=u*I+h*z+f*k+d*D,s[2]=v*M+x*L+p*C+m*N,s[6]=v*y+x*U+p*w+m*B,s[10]=v*b+x*H+p*G+m*V,s[14]=v*I+x*z+p*k+m*D,s[3]=_*M+S*L+A*C+g*N,s[7]=_*y+S*U+A*w+g*B,s[11]=_*b+S*H+A*G+g*V,s[15]=_*I+S*z+A*k+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],v=e[3],x=e[7],p=e[11],m=e[15],_=l*d-c*f,S=o*d-c*h,A=o*f-l*h,g=a*d-c*u,M=a*f-l*u,y=a*h-o*u;return t*(x*_-p*S+m*A)-n*(v*_-p*g+m*M)+r*(v*S-x*g+m*y)-s*(v*A-x*M+p*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],v=e[12],x=e[13],p=e[14],m=e[15],_=t*o-n*a,S=t*l-r*a,A=t*c-s*a,g=n*l-r*o,M=n*c-s*o,y=r*c-s*l,b=u*x-h*v,I=u*p-f*v,L=u*m-d*v,U=h*p-f*x,H=h*m-d*x,z=f*m-d*p,C=_*z-S*H+A*U+g*L-M*I+y*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/C;return e[0]=(o*z-l*H+c*U)*w,e[1]=(r*H-n*z-s*U)*w,e[2]=(x*y-p*M+m*g)*w,e[3]=(f*M-h*y-d*g)*w,e[4]=(l*L-a*z-c*I)*w,e[5]=(t*z-r*L+s*I)*w,e[6]=(p*A-v*y-m*S)*w,e[7]=(u*y-f*A+d*S)*w,e[8]=(a*H-o*L+c*b)*w,e[9]=(n*L-t*H-s*b)*w,e[10]=(v*M-x*A+m*_)*w,e[11]=(h*A-u*M-d*_)*w,e[12]=(o*I-a*U-l*b)*w,e[13]=(t*U-n*I+r*b)*w,e[14]=(x*S-v*g-p*_)*w,e[15]=(u*g-h*S+f*_)*w,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,v=s*h,x=a*u,p=a*h,m=o*h,_=l*c,S=l*u,A=l*h,g=n.x,M=n.y,y=n.z;return r[0]=(1-(x+m))*g,r[1]=(d+A)*g,r[2]=(v-S)*g,r[3]=0,r[4]=(d-A)*M,r[5]=(1-(f+m))*M,r[6]=(p+_)*M,r[7]=0,r[8]=(v+S)*y,r[9]=(p-_)*y,r[10]=(1-(f+x))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(r[0],r[1],r[2]).length(),o=xs.set(r[4],r[5],r[6]).length(),l=xs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Cn.copy(this);let c=1/a,u=1/o,h=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,t.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Sn,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),v,x;if(l)v=s/(a-s),x=a*s/(a-s);else if(o===Sn)v=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Sa)v=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Sn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),v,x;if(l)v=1/(a-s),x=a/(a-s);else if(o===Sn)v=-2/(a-s),x=-(a+s)/(a-s);else if(o===Sa)v=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new ee,Cn=new Jt,$m=new ee(0,0,0),eg=new ee(1,1,1),yr=new ee,yo=new ee,on=new ee,Zh=new Jt,Qh=new Wn,Er=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tg=0,Kh=new ee,_s=new Wn,rr=new Jt,So=new ee,pa=new ee,ig=new ee,ng=new Wn,Jh=new ee(1,0,0),jh=new ee(0,1,0),$h=new ee(0,0,1),ef={type:"added"},rg={type:"removed"},ys={type:"childadded",child:null},Wc={type:"childremoved",child:null},Mn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ee,t=new Er,n=new Wn,r=new ee(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Jt},normalMatrix:{value:new ot}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(Jh,e)}rotateY(e){return this.rotateOnAxis(jh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Kh.copy(e).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jh,e)}translateY(e){return this.translateOnAxis(jh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(pa,So,this.up):rr.lookAt(So,pa,this.up),this.quaternion.setFromRotationMatrix(rr),r&&(rr.extractRotation(r.matrixWorld),_s.setFromRotationMatrix(rr),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),ys.child=e,this.dispatchEvent(ys),ys.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rg),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new ee(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bt.workingColorSpace){if(e=qm(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Xc(a,s,e+1/3),this.g=Xc(a,s,e),this.b=Xc(a,s,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return bt.workingToColorSpace(Xi.copy(this),e),Math.round(Rt(Xi.r*255,0,255))*65536+Math.round(Rt(Xi.g*255,0,255))*256+Math.round(Rt(Xi.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Xi.copy(this),t);let n=Xi.r,r=Xi.g,s=Xi.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Xi.copy(this),t),e.r=Xi.r,e.g=Xi.g,e.b=Xi.b,e}getStyle(e=Tt){bt.workingToColorSpace(Xi.copy(this),e);let t=Xi.r,n=Xi.g,r=Xi.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Ao);let n=zc(Sr.h,Ao.h,t),r=zc(Sr.s,Ao.s,t),s=zc(Sr.l,Ao.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xi=new Mt;Mt.NAMES=Yf;var Xn=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new ee,sr=new ee,Yc=new ee,ar=new ee,Ss=new ee,As=new ee,tf=new ee,qc=new ee,Zc=new ee,Qc=new ee,Kc=new Zt,Jc=new Zt,jc=new Zt,br=class i{constructor(e=new ee,t=new ee,n=new ee){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Rn.subVectors(r,t),sr.subVectors(n,t),Yc.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(sr),l=Rn.dot(Yc),c=sr.dot(sr),u=sr.dot(Yc),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,v=(a*u-o*l)*f;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ar)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ar.x),l.addScaledVector(a,ar.y),l.addScaledVector(o,ar.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Kc.setScalar(0),Jc.setScalar(0),jc.setScalar(0),Kc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kc,s.x),a.addScaledVector(Jc,s.y),a.addScaledVector(jc,s.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),sr.subVectors(e,t),Rn.cross(sr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),Rn.cross(sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ss.subVectors(r,n),As.subVectors(s,n),qc.subVectors(e,n);let l=Ss.dot(qc),c=As.dot(qc);if(l<=0&&c<=0)return t.copy(n);Zc.subVectors(e,r);let u=Ss.dot(Zc),h=As.dot(Zc);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ss,a);Qc.subVectors(e,s);let d=Ss.dot(Qc),v=As.dot(Qc);if(v>=0&&d<=v)return t.copy(s);let x=d*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(As,o);let p=u*v-d*h;if(p<=0&&h-u>=0&&d-v>=0)return tf.subVectors(s,r),o=(h-u)/(h-u+(d-v)),t.copy(r).addScaledVector(tf,o);let m=1/(p+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(Ss,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wr=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(s,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),To.subVectors(this.max,ma),Ms.subVectors(e.a,ma),Ts.subVectors(e.b,ma),bs.subVectors(e.c,ma),Ar.subVectors(Ts,Ms),Mr.subVectors(bs,Ts),Kr.subVectors(Ms,bs);let t=[0,-Ar.z,Ar.y,0,-Mr.z,Mr.y,0,-Kr.z,Kr.y,Ar.z,0,-Ar.x,Mr.z,0,-Mr.x,Kr.z,0,-Kr.x,-Ar.y,Ar.x,0,-Mr.y,Mr.x,0,-Kr.y,Kr.x,0];return!$c(t,Ms,Ts,bs,To)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,Ms,Ts,bs,To))?!1:(bo.crossVectors(Ar,Mr),t=[bo.x,bo.y,bo.z],$c(t,Ms,Ts,bs,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},or=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],Pn=new ee,Mo=new wr,Ms=new ee,Ts=new ee,bs=new ee,Ar=new ee,Mr=new ee,Kr=new ee,ma=new ee,To=new ee,bo=new ee,Jr=new ee;function $c(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Jr.fromArray(i,s);let o=r.x*Math.abs(Jr.x)+r.y*Math.abs(Jr.y)+r.z*Math.abs(Jr.z),l=e.dot(Jr),c=t.dot(Jr),u=n.dot(Jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Mi=new ee,Eo=new qe,ag=0,mi=class extends Yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kf,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?Fu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXY(t,Eo.x,Eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mi.fromBufferAttribute(this,t),Mi.applyMatrix3(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mi.fromBufferAttribute(this,t),Mi.applyMatrix4(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mi.fromBufferAttribute(this,t),Mi.applyNormalMatrix(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mi.fromBufferAttribute(this,t),Mi.transformDirection(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qm(e,this.array)}};var ba=class extends mi{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ea=class extends mi{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var An=class extends mi{constructor(e,t,n){super(new Float32Array(e),t,n)}},og=new wr,ga=new ee,eu=new ee,Ns=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):og.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ga,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(eu)),this.expandByPoint(ga.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lg=0,yn=new Jt,tu=new Mn,Es=new ee,ln=new wr,va=new wr,Fi=new ee,cn=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xm(e)?Ea:ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ot().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new An(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Fi.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Fi),Fi.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Fi)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];va.setFromBufferAttribute(o),this.morphTargetsRelative?(Fi.addVectors(ln.min,va.min),ln.expandByPoint(Fi),Fi.addVectors(ln.max,va.max),ln.expandByPoint(Fi)):(ln.expandByPoint(va.min),ln.expandByPoint(va.max))}ln.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Fi.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Fi));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Fi.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(e,c),Fi.add(Es)),r=Math.max(r,n.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new ee,l[I]=new ee;let u=new ee,h=new ee,f=new ee,d=new qe,v=new qe,x=new qe,p=new ee,m=new ee;function _(I,L,U){c[I]=c[L]=c[U]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,U),d.fromBufferAttribute(s,I),v.fromBufferAttribute(s,L),x.fromBufferAttribute(s,U),h.sub(u),f.sub(u),v.sub(d),x.sub(d);let H=1/(v.x*x.y-x.x*v.y);isFinite(H)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(f,-v.y).multiplyScalar(H),m.copy(f).multiplyScalar(v.x).addScaledVector(h,-x.x).multiplyScalar(H),o[I].add(p),o[L].add(p),o[U].add(p),l[I].add(m),l[L].add(m),l[U].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,L=S.length;I<L;++I){let U=S[I],H=U.start,z=U.count;for(let C=H,w=H+z;C<w;C+=3)_(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let A=new ee,g=new ee,M=new ee,y=new ee;function b(I){M.fromBufferAttribute(r,I),y.copy(M);let L=o[I];A.copy(L),A.sub(M.multiplyScalar(M.dot(L))).normalize(),g.crossVectors(y,L);let H=g.dot(l[I])<0?-1:1;a.setXYZW(I,A.x,A.y,A.z,H)}for(let I=0,L=n.count;I<L;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new ee,s=new ee,a=new ee,o=new ee,l=new ee,c=new ee,u=new ee,h=new ee;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,v=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)f[v++]=c[d++]}return new mi(f,u,h)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var iu=new ee,cg=new ee,ug=new ot,Dn=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=iu.subVectors(n,t).cross(cg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(iu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ug.getNormalMatrix(e),r=this.coplanarPoint(iu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hg=0,In=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ka(),this.name="",this.type="Material",this.blending=Hs,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=Dr,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var lr=new ee,nu=new ee,wo=new ee,Co=new ee,tl=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lr.copy(this.origin).addScaledVector(this.direction,t),lr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){nu.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(nu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(wo),o=Co.dot(this.direction),l=-Co.dot(wo),c=Co.lengthSq(),u=Math.abs(1-a*a),h,f,d,v;if(u>0)if(h=a*l-o,f=a*o-l,v=s*u,h>=0)if(f>=-v)if(f<=v){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(nu).addScaledVector(wo,f),d}intersectSphere(e,t){if(e.radius<0)return null;lr.subVectors(e.center,this.origin);let n=lr.dot(this.direction),r=lr.dot(lr)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,lr)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,v=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=n.x-a.x,_=n.y-a.y,S=n.z-a.z,A=Math.abs(l),g=Math.abs(c),M=Math.abs(u),y,b,I,L,U,H,z,C,w,G,k,N;if(A>=g&&A>=M?(I=l,H=h,w=v,N=m,l>=0?(y=c,b=u,L=f,U=d,z=x,C=p,G=_,k=S):(y=u,b=c,L=d,U=f,z=p,C=x,G=S,k=_)):g>=M?(I=c,H=f,w=x,N=_,c>=0?(y=u,b=l,L=d,U=h,z=p,C=v,G=S,k=m):(y=l,b=u,L=h,U=d,z=v,C=p,G=m,k=S)):(I=u,H=d,w=p,N=S,u>=0?(y=l,b=c,L=h,U=f,z=v,C=x,G=m,k=_):(y=c,b=l,L=f,U=h,z=x,C=v,G=_,k=m)),I===0)return null;let B=y/I,V=b/I,D=1/I,W=L-B*H,X=U-V*H,Z=z-B*w,oe=C-V*w,he=G-B*N,ve=k-V*N,ue=he*oe-ve*Z,ze=W*ve-X*he,lt=Z*X-oe*W;if(r){if(ue<0||ze<0||lt<0)return null}else if((ue<0||ze<0||lt<0)&&(ue>0||ze>0||lt>0))return null;let Be=ue+ze+lt;if(Be===0)return null;let tt=D*(ue*H+ze*w+lt*N);return(Be>0?tt<0:tt>0)?null:this.at(tt/Be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},il=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nf=new Jt,jr=new tl,Ro=new Ns,rf=new ee,Po=new ee,Do=new ee,Io=new ee,ru=new ee,Lo=new ee,sf=new ee,Uo=new ee,Xt=class extends Mn{constructor(e=new cn,t=new il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Lo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(ru.fromBufferAttribute(h,e),a?Lo.addScaledVector(ru,u):Lo.addScaledVector(ru.sub(t),u))}t.add(Lo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),jr.copy(e.ray).recast(e.near),!(Ro.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Ro,rf)===null||jr.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(nf.copy(s).invert(),jr.copy(e.ray).applyMatrix4(nf),!(n.boundingBox!==null&&jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){let p=f[v],m=a[p.materialIndex],_=Math.max(p.start,d.start),S=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let A=_,g=S;A<g;A+=3){let M=o.getX(A),y=o.getX(A+1),b=o.getX(A+2);r=Bo(this,m,e,n,c,u,h,M,y,b),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=v,m=x;p<m;p+=3){let _=o.getX(p),S=o.getX(p+1),A=o.getX(p+2);r=Bo(this,a,e,n,c,u,h,_,S,A),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){let p=f[v],m=a[p.materialIndex],_=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let A=_,g=S;A<g;A+=3){let M=A,y=A+1,b=A+2;r=Bo(this,m,e,n,c,u,h,M,y,b),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=v,m=x;p<m;p+=3){let _=p,S=p+1,A=p+2;r=Bo(this,a,e,n,c,u,h,_,S,A),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function fg(i,e,t,n,r,s,a,o){let l;if(e.side===Ei?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Yn,o),l===null)return null;Uo.copy(o),Uo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Uo);return c<t.near||c>t.far?null:{distance:c,point:Uo.clone(),object:i}}function Bo(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Po),i.getVertexPosition(l,Do),i.getVertexPosition(c,Io);let u=fg(i,e,t,n,Po,Do,Io,sf);if(u){let h=new ee;br.getBarycoord(sf,Po,Do,Io,h),r&&(u.uv=br.getInterpolatedAttribute(r,o,l,c,h,new qe)),s&&(u.uv1=br.getInterpolatedAttribute(s,o,l,c,h,new qe)),a&&(u.normal=br.getInterpolatedAttribute(a,o,l,c,h,new ee),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new ee,materialIndex:0};br.getNormal(Po,Do,Io,f.normal),u.face=f,u.barycoord=h}return u}var Fs=class extends Ti{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Oi,u=Oi,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class extends mi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var $r=new Ns,dg=new qe(.5,.5),No=new ee,es=class{constructor(e=new Dn,t=new Dn,n=new Dn,r=new Dn,s=new Dn,a=new Dn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],v=s[8],x=s[9],p=s[10],m=s[11],_=s[12],S=s[13],A=s[14],g=s[15];if(r[0].setComponents(c-a,d-u,m-v,g-_).normalize(),r[1].setComponents(c+a,d+u,m+v,g+_).normalize(),r[2].setComponents(c+o,d+h,m+x,g+S).normalize(),r[3].setComponents(c-o,d-h,m-x,g-S).normalize(),n)r[4].setComponents(l,f,p,A).normalize(),r[5].setComponents(c-l,d-f,m-p,g-A).normalize();else if(r[4].setComponents(c-l,d-f,m-p,g-A).normalize(),t===Sn)r[5].setComponents(c+l,d+f,m+p,g+A).normalize();else if(t===Sa)r[5].setComponents(l,f,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){$r.center.set(0,0,0);let t=dg.distanceTo(e.center);return $r.radius=.7071067811865476+t,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(No.x=r.normal.x>0?e.max.x:e.min.x,No.y=r.normal.y>0?e.max.y:e.min.y,No.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new Jt,nl=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];af.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new es),n[r].setFromProjectionMatrix(af,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new es),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wa=class extends Ti{constructor(e=[],t=is,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var un=class extends Ti{constructor(e,t,n=Un,r,s,a,o=Oi,l=Oi,c,u=ur,h=1){if(u!==ur&&u!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ca=class extends un{constructor(e,t=Un,n=is,r,s,a=Oi,o=Oi,l,c=ur){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ra=class extends Ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Os=class i extends cn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new An(c,3)),this.setAttribute("normal",new An(u,3)),this.setAttribute("uv",new An(h,2));function v(x,p,m,_,S,A,g,M,y,b,I){let L=A/y,U=g/b,H=A/2,z=g/2,C=M/2,w=y+1,G=b+1,k=0,N=0,B=new ee;for(let V=0;V<G;V++){let D=V*U-z;for(let W=0;W<w;W++){let X=W*L-H;B[x]=X*_,B[p]=D*S,B[m]=C,c.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[m]=M>0?1:-1,u.push(B.x,B.y,B.z),h.push(W/y),h.push(1-V/b),k+=1}}for(let V=0;V<b;V++)for(let D=0;D<y;D++){let W=f+D+w*V,X=f+D+w*(V+1),Z=f+(D+1)+w*(V+1),oe=f+(D+1)+w*V;l.push(W,X,oe),l.push(X,Z,oe),N+=6}o.addGroup(d,N,I),d+=N,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gi=class i extends cn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,d=[],v=[],x=[],p=[];for(let m=0;m<u;m++){let _=m*f-a;for(let S=0;S<c;S++){let A=S*h-s;v.push(A,-_,0),x.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let S=_+c*m,A=_+c*(m+1),g=_+1+c*(m+1),M=_+1+c*m;d.push(S,A,M),d.push(A,g,M)}this.setIndex(d),this.setAttribute("position",new An(v,3)),this.setAttribute("normal",new An(x,3)),this.setAttribute("uv",new An(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(of(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(of(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Zi(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let r in n)e[r]=n[r]}return e}function of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ou(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var qf={clone:rs,merge:Zi},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(r.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new ee().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Zt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rl=class extends pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sl=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ws(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Cr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;i:{n:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break i}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break i}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends Cr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ou:s=e,o=2*t-n;break;case lu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ou:a=e,l=2*n-t;break;case lu:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(r-t),x=v*v,p=x*v,m=-f*p+2*f*x-f*v,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*v+1,S=(-1-d)*p+(1.5+d)*x+.5*v,A=d*p-d*x;for(let g=0;g!==o;++g)s[g]=m*a[u+g]+_*a[c+g]+S*a[l+g]+A*a[h+g];return s}},ll=class extends Cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}},cl=class extends Cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends Cr{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let v=(n-t)/(r-t),x=1-v;for(let p=0;p!==o;++p)s[p]=a[c+p]*x+a[l+p]*v;return s}let f=o*2,d=e-1;for(let v=0;v!==o;++v){let x=a[c+v],p=a[l+v],m=d*f+v*2,_=h[m],S=h[m+1],A=e*f+v*2,g=u[A],M=u[A+1],y=xg(n,t,_,g,r);s[v]=Zf(y,x,S,M,p)}return s}};function Zf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function vg(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function xg(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Zf(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=vg(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var hn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Fo(e.settings)&&(n.settings={inTangents:ws(e.settings.inTangents,Array),outTangents:ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _a:t=this.InterpolantFactoryMethodDiscrete;break;case Ko:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case su:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Fo(this.settings)&&(lf(this.settings.inTangents,e),lf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Fo(this.settings)&&(cf(this.settings.inTangents,e),cf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){at("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Ym(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ko,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let v=0;v!==n;++v){let x=t[h+v];if(x!==t[f+v]||x!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Fo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function lf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function cf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Ko;var Rr=class extends hn{constructor(e,t,n){super(e,t,n)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=_a;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}};hl.prototype.ValueTypeName="color";var fl=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}};fl.prototype.ValueTypeName="number";var dl=class extends Cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Wn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Pa=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends hn{constructor(e,t,n){super(e,t,n)}};Pr.prototype.ValueTypeName="string";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=_a;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends hn{constructor(e,t,n,r){super(e,t,n,r)}};pl.prototype.ValueTypeName="vector";var ml=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],v=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new ml,gl=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oo=new ee,zo=new Wn,Hn=new ee,Da=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oo,zo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,zo,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Oo,zo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,zo,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tr=new ee,uf=new qe,hf=new qe,ki=class extends Da{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(Oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,uf,hf),t.subVectors(hf,uf)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zs=class extends Da{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Di=class extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Cs=-90,Rs=1,ks=class extends Mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ki(Cs,Rs,e,t);r.layers=this.layers,this.add(r);let s=new ki(Cs,Rs,e,t);s.layers=this.layers,this.add(s);let a=new ki(Cs,Rs,e,t);a.layers=this.layers,this.add(a);let o=new ki(Cs,Rs,e,t);o.layers=this.layers,this.add(o);let l=new ki(Cs,Rs,e,t);l.layers=this.layers,this.add(l);let c=new ki(Cs,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},vl=class extends ki{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",_g=new RegExp("["+zu+"]","g"),ku="[^"+zu+"]",yg="[^"+zu.replace("\\.","")+"]",Sg=/((?:WC+[\/:])*)/.source.replace("WC",ku),Ag=/(WCOD+)?/.source.replace("WCOD",yg),Mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),bg=new RegExp("^"+Sg+Ag+Mg+Tg+"$"),Eg=["material","materials","bones","map"],cu=class{constructor(e,t,n){let r=n||ri.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ri=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(e){let t=bg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Eg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ri.Composite=cu;ri.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ri.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ri.prototype.GetterByBindingType=[ri.prototype._getValue_direct,ri.prototype._getValue_array,ri.prototype._getValue_arrayElement,ri.prototype._getValue_toArray];ri.prototype.SetterByBindingTypeAndVersioning=[[ri.prototype._setValue_direct,ri.prototype._setValue_direct_setNeedsUpdate,ri.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_array,ri.prototype._setValue_array_setNeedsUpdate,ri.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_arrayElement,ri.prototype._setValue_arrayElement_setNeedsUpdate,ri.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_fromArray,ri.prototype._setValue_fromArray_setNeedsUpdate,ri.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N1=new Float32Array(1);var dt=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}};var uu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function Gu(i,e,t,n){let r=wg(n);switch(t){case Cu:return i*e;case Pu:return i*e/r.components*r.byteLength;case bl:return i*e/r.components*r.byteLength;case Ir:return i*e*2/r.components*r.byteLength;case El:return i*e*2/r.components*r.byteLength;case Ru:return i*e*3/r.components*r.byteLength;case fn:return i*e*4/r.components*r.byteLength;case wl:return i*e*4/r.components*r.byteLength;case Ua:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Dl:return Math.max(i,16)*Math.max(e,8)/4;case Cl:case Pl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Ll:case Bl:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Oa:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jl:case $l:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case za:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wg(i){switch(i){case jt:case Tu:return{byteLength:1,components:1};case Ys:case bu:case tn:return{byteLength:2,components:1};case Ml:case Tl:return{byteLength:2,components:4};case Un:case Al:case en:return{byteLength:4,components:1};case Eu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vd(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Cg(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<h.length;d++){let v=h[f],x=h[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,v=h.length;d<v;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pg=`#ifdef USE_ALPHAHASH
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
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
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
#endif`,Og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hg=`#ifdef USE_IRIDESCENCE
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
#endif`,Vg=`#ifdef USE_BUMPMAP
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jg=`#define PI 3.141592653589793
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
} // validated`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",sv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,av=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mv=`#ifdef USE_GRADIENTMAP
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
}`,gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_v=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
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
#endif`,Ev=`uniform sampler2D dfgLUT;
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
}`,wv=`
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
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ov=`#if defined( USE_POINTS_UV )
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
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wv=`#ifdef USE_MORPHTARGETS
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
#endif`,Xv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jv=`#ifdef USE_NORMALMAP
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
#endif`,jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d0=`float getShadowMask() {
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform float backgroundBlurriness;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,J0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,tx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,ax=`uniform float rotation;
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
}`,ox=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Rg,alphahash_pars_fragment:Pg,alphamap_fragment:Dg,alphamap_pars_fragment:Ig,alphatest_fragment:Lg,alphatest_pars_fragment:Ug,aomap_fragment:Bg,aomap_pars_fragment:Ng,batching_pars_vertex:Fg,batching_vertex:Og,begin_vertex:zg,beginnormal_vertex:kg,bsdfs:Gg,iridescence_fragment:Hg,bumpmap_pars_fragment:Vg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:Yg,clipping_planes_vertex:qg,color_fragment:Zg,color_pars_fragment:Qg,color_pars_vertex:Kg,color_vertex:Jg,common:jg,defaultnormal_vertex:$g,displacementmap_pars_vertex:ev,displacementmap_vertex:tv,emissivemap_fragment:iv,emissivemap_pars_fragment:nv,colorspace_fragment:rv,colorspace_pars_fragment:sv,envmap_fragment:av,envmap_common_pars_fragment:ov,envmap_pars_fragment:lv,envmap_pars_vertex:cv,envmap_physical_pars_fragment:yv,envmap_vertex:uv,fog_vertex:hv,fog_pars_vertex:fv,fog_fragment:dv,fog_pars_fragment:pv,gradientmap_pars_fragment:mv,lightmap_pars_fragment:gv,lights_lambert_fragment:vv,lights_lambert_pars_fragment:xv,lights_pars_begin:_v,lights_toon_fragment:Sv,lights_toon_pars_fragment:Av,lights_phong_fragment:Mv,lights_phong_pars_fragment:Tv,lights_physical_fragment:bv,lights_physical_pars_fragment:Ev,lights_fragment_begin:wv,lights_fragment_maps:Cv,lights_fragment_end:Rv,lightprobes_pars_fragment:Pv,logdepthbuf_fragment:Dv,logdepthbuf_pars_fragment:Iv,logdepthbuf_pars_vertex:Lv,logdepthbuf_vertex:Uv,map_fragment:Bv,map_pars_fragment:Nv,map_particle_fragment:Fv,map_particle_pars_fragment:Ov,metalnessmap_fragment:zv,metalnessmap_pars_fragment:kv,morphinstance_vertex:Gv,morphcolor_vertex:Hv,morphnormal_vertex:Vv,morphtarget_pars_vertex:Wv,morphtarget_vertex:Xv,normal_fragment_begin:Yv,normal_fragment_maps:qv,normal_pars_fragment:Zv,normal_pars_vertex:Qv,normal_vertex:Kv,normalmap_pars_fragment:Jv,clearcoat_normal_fragment_begin:jv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:e0,iridescence_pars_fragment:t0,opaque_fragment:i0,packing:n0,premultiplied_alpha_fragment:r0,project_vertex:s0,dithering_fragment:a0,dithering_pars_fragment:o0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:c0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:h0,shadowmap_vertex:f0,shadowmask_pars_fragment:d0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:v0,specularmap_fragment:x0,specularmap_pars_fragment:_0,tonemapping_fragment:y0,tonemapping_pars_fragment:S0,transmission_fragment:A0,transmission_pars_fragment:M0,uv_pars_fragment:T0,uv_pars_vertex:b0,uv_vertex:E0,worldpos_vertex:w0,background_vert:C0,background_frag:R0,backgroundCube_vert:P0,backgroundCube_frag:D0,cube_vert:I0,cube_frag:L0,depth_vert:U0,depth_frag:B0,distance_vert:N0,distance_frag:F0,equirect_vert:O0,equirect_frag:z0,linedashed_vert:k0,linedashed_frag:G0,meshbasic_vert:H0,meshbasic_frag:V0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:Y0,meshmatcap_frag:q0,meshnormal_vert:Z0,meshnormal_frag:Q0,meshphong_vert:K0,meshphong_frag:J0,meshphysical_vert:j0,meshphysical_frag:$0,meshtoon_vert:ex,meshtoon_frag:tx,points_vert:ix,points_frag:nx,shadow_vert:rx,shadow_frag:sx,sprite_vert:ax,sprite_frag:ox},Ue={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Kn={basic:{uniforms:Zi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Zi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Zi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Zi([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Zi([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Mt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Zi([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Zi([Ue.points,Ue.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Zi([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Zi([Ue.common,Ue.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Zi([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Zi([Ue.sprite,Ue.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Zi([Ue.common,Ue.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Zi([Ue.lights,Ue.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Kn.physical={uniforms:Zi([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var rc={r:0,b:0,g:0},lx=new Jt,xd=new ot;xd.set(-1,0,0,0,1,0,0,0,1);function cx(i,e,t,n,r,s){let a=new Mt(0),o=r===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let A=_.backgroundBlurriness>0;S=e.get(S,A)}return S}function v(_){let S=!1,A=d(_);A===null?p(a,o):A&&A.isColor&&(p(A,1),S=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?t.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,S){let A=d(S);A&&A.isCubeTexture?(c===void 0&&(c=new Xt(new Os(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:rs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,M,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(S.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xd),c.material.toneMapped=bt.getTransfer(A.colorSpace)!==Vt,(u!==A||h!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,h=A.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Xt(new Gi(2,2),new pt({name:"BackgroundMaterial",uniforms:rs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=bt.getTransfer(A.colorSpace)!==Vt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||h!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,h=A.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,S){_.getRGB(rc,Ou(i)),t.buffers.color.setClear(rc.r,rc.g,rc.b,S,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:v,addToRenderList:x,dispose:m}}function ux(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(U,H,z,C,w){let G=!1,k=h(U,C,z,H);s!==k&&(s=k,c(s.object)),G=d(U,C,z,w),G&&v(U,C,z,w),w!==null&&e.update(w,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,A(U,H,z,C),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function h(U,H,z,C){let w=C.wireframe===!0,G=n[H.id];G===void 0&&(G={},n[H.id]=G);let k=U.isInstancedMesh===!0?U.id:0,N=G[k];N===void 0&&(N={},G[k]=N);let B=N[z.id];B===void 0&&(B={},N[z.id]=B);let V=B[w];return V===void 0&&(V=f(l()),B[w]=V),V}function f(U){let H=[],z=[],C=[];for(let w=0;w<t;w++)H[w]=0,z[w]=0,C[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:C,object:U,attributes:{},index:null}}function d(U,H,z,C){let w=s.attributes,G=H.attributes,k=0,N=z.getAttributes();for(let B in N)if(N[B].location>=0){let D=w[B],W=G[B];if(W===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(W=U.instanceColor)),D===void 0||D.attribute!==W||W&&D.data!==W.data)return!0;k++}return s.attributesNum!==k||s.index!==C}function v(U,H,z,C){let w={},G=H.attributes,k=0,N=z.getAttributes();for(let B in N)if(N[B].location>=0){let D=G[B];D===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(D=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(D=U.instanceColor));let W={};W.attribute=D,D&&D.data&&(W.data=D.data),w[B]=W,k++}s.attributes=w,s.attributesNum=k,s.index=C}function x(){let U=s.newAttributes;for(let H=0,z=U.length;H<z;H++)U[H]=0}function p(U){m(U,0)}function m(U,H){let z=s.newAttributes,C=s.enabledAttributes,w=s.attributeDivisors;z[U]=1,C[U]===0&&(i.enableVertexAttribArray(U),C[U]=1),w[U]!==H&&(i.vertexAttribDivisor(U,H),w[U]=H)}function _(){let U=s.newAttributes,H=s.enabledAttributes;for(let z=0,C=H.length;z<C;z++)H[z]!==U[z]&&(i.disableVertexAttribArray(z),H[z]=0)}function S(U,H,z,C,w,G,k){k===!0?i.vertexAttribIPointer(U,H,z,w,G):i.vertexAttribPointer(U,H,z,C,w,G)}function A(U,H,z,C){x();let w=C.attributes,G=z.getAttributes(),k=H.defaultAttributeValues;for(let N in G){let B=G[N];if(B.location>=0){let V=w[N];if(V===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(V=U.instanceColor)),V!==void 0){let D=V.normalized,W=V.itemSize,X=e.get(V);if(X===void 0)continue;let Z=X.buffer,oe=X.type,he=X.bytesPerElement,ve=oe===i.INT||oe===i.UNSIGNED_INT||V.gpuType===Al;if(V.isInterleavedBufferAttribute){let ue=V.data,ze=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,lt=V.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Be=0;Be<B.locationSize;Be++)m(B.location+Be,ue.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Be=0;Be<B.locationSize;Be++)p(B.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Be=0;Be<B.locationSize;Be++)S(B.location+Be,W/B.locationSize,oe,D,ze*he,(lt+W/B.locationSize*Be)*he,ve)}else{if(V.isInstancedBufferAttribute){for(let ue=0;ue<B.locationSize;ue++)m(B.location+ue,V.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ue=0;ue<B.locationSize;ue++)p(B.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ue=0;ue<B.locationSize;ue++)S(B.location+ue,W/B.locationSize,oe,D,W*he,W/B.locationSize*ue*he,ve)}}else if(k!==void 0){let D=k[N];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(B.location,D);break;case 3:i.vertexAttrib3fv(B.location,D);break;case 4:i.vertexAttrib4fv(B.location,D);break;default:i.vertexAttrib1fv(B.location,D)}}}}_()}function g(){I();for(let U in n){let H=n[U];for(let z in H){let C=H[z];for(let w in C){let G=C[w];for(let k in G)u(G[k].object),delete G[k];delete C[w]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let H=n[U.id];for(let z in H){let C=H[z];for(let w in C){let G=C[w];for(let k in G)u(G[k].object),delete G[k];delete C[w]}}delete n[U.id]}function y(U){for(let H in n){let z=n[H];for(let C in z){let w=z[C];if(w[U.id]===void 0)continue;let G=w[U.id];for(let k in G)u(G[k].object),delete G[k];delete w[U.id]}}}function b(U){for(let H in n){let z=n[H],C=U.isInstancedMesh===!0?U.id:0,w=z[C];if(w!==void 0){for(let G in w){let k=w[G];for(let N in k)u(k[N].object),delete k[N];delete w[G]}delete z[C],Object.keys(z).length===0&&delete n[H]}}}function I(){L(),a=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:L,dispose:g,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function hx(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function fx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==fn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==jt&&y!==en&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:A,maxSamples:g,samples:M}}function dx(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Dn,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let v=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||v===null||v.length===0||s&&!p)s?u(null):c();else{let _=s?0:n,S=_*4,A=m.clippingState||null;l.value=A,A=u(v,f,S,d);for(let g=0;g!==S;++g)A[g]=t[g];m.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,v){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,v!==!0||p===null){let m=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,A=d;S!==x;++S,A+=4)a.copy(h[S]).applyMatrix4(_,o),a.normal.toArray(p,A),p[A+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Va=class extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Os(5,5,5),s=new pt({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ei,blending:Ii});s.uniforms.tEquirect.value=t;let a=new Xt(r,s),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=gi),new ks(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Kf=256,px=3,mx=20,_d=256,yd=16,gx=3,vx=new ee,xx=new Mt,ac=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new Xt(new Os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=vx}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(xx));let p=new ks(n,r,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=v,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kf,Xf(e))}_fromTexture(e,t){e.mapping===is||e.mapping===Xs?this._setSize(e.image.length===0?Kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jf(e,!1,!1),n=Math.log2(e)-px;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===is||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=yx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/yd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-gx)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_d*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sx());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function Jf(i,e,t){return new Va(i,{minFilter:Ln,generateMipmaps:e,type:tn,colorSpace:hr,depthBuffer:t})}function Wa(i,e,t){return new pt({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:Ei,blending:Ii,depthTest:!1,depthWrite:!1})}function _x(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_d}u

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
	`)}function yx(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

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
	`)}function Sx(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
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
	`)}function jf(){return Wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $f(){return Wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ax(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===_l||d===yl)if(e.has(f)){let v=e.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let x=new Va(v.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,v=d===_l||d===yl,x=d===is||d===Xs;if(v||x){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ac(i)),p=v?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return v&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new ac(i)),p=v?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===_l?f.mapping=is:d===yl&&(f.mapping=Xs),f}function l(f){let d=0,v=6;for(let x=0;x<v;x++)f[x]!==void 0&&d++;return d===v}function c(f){let d=f.target;d.removeEventListener("dispose",c);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function Mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&xa("WebGLRenderer: "+n+" extension not supported."),r}}}function Tx(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);let x=s.get(v);x&&(e.remove(x),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(v){let x=v.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function h(v){let x=v.index,p=v.attributes.position,m=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,S=p.count>=65535?Ea:ba,A=new S(Math.ceil(_/3)*6,1),g=A.array;if(x!==null){let y=x.array;m=x.version;for(let b=0,I=0;b<_;b+=3){let L=y[b+0],U=y[b+1],H=y[b+2];g[I++]=L,g[I++]=U,g[I++]=U,g[I++]=H,g[I++]=H,g[I++]=L}}else{m=p.version;for(let y=0,b=0;y<_;y+=3){let I=y+0,L=y+1,U=y+2;g[b++]=I,g[b++]=L,g[b++]=L,g[b++]=U,g[b++]=U,g[b++]=I}}A.version=m;let M=s.get(v);M&&e.remove(M),s.set(v,A)}function f(v){let x=s.get(v);if(x){let p=v.index;p!==null&&x.version<p.version&&h(v)}else h(v);return s.get(v)}function d(){for(let v in r){let x=r[v].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function bx(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,s,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Ex(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function wx(i,e,t){let n=new WeakMap,r=new Zt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let I=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;d===!0&&(S=1),v===!0&&(S=2),x===!0&&(S=3);let A=o.attributes.position.count*S,g=1;A>e.maxTextureSize&&(g=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let M=new Float32Array(A*g*4*h),y=new Ma(M,A,g,h);y.type=en,y.needsUpdate=!0;let b=S*4;for(let L=0;L<h;L++){let U=p[L],H=m[L],z=_[L],C=A*g*4*L;for(let w=0;w<U.count;w++){let G=w*b;d===!0&&(r.fromBufferAttribute(U,w),M[C+G+0]=r.x,M[C+G+1]=r.y,M[C+G+2]=r.z,M[C+G+3]=0),v===!0&&(r.fromBufferAttribute(H,w),M[C+G+4]=r.x,M[C+G+5]=r.y,M[C+G+6]=r.z,M[C+G+7]=0),x===!0&&(r.fromBufferAttribute(z,w),M[C+G+8]=r.x,M[C+G+9]=r.y,M[C+G+10]=r.z,M[C+G+11]=z.itemSize===4?r.w:1)}}f={count:h,texture:y,size:new qe(A,g)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Cx(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Rx={[gu]:"LINEAR_TONE_MAPPING",[vu]:"REINHARD_TONE_MAPPING",[xu]:"CINEON_TONE_MAPPING",[_u]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[Au]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function Px(i,e,t,n,r,s){let a=new Ot(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new cn;u.setAttribute("position",new An([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new An([0,2,0,0,2,0],2));let h=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xt(u,h),d=new zs(-1,1,1,-1,0,1),v=null,x=null,p=!1,m,_=null,S=[],A=!1;this.setSize=function(g,M){a.setSize(g,M),o!==null&&o.setSize(g,M),l!==null&&l.setSize(g,M);for(let y=0;y<S.length;y++){let b=S[y];b.setSize&&b.setSize(g,M)}},this.setEffects=function(g){S=g,A=S.length>0&&S[0].isRenderPass===!0;let M=a.width,y=a.height;S.length>0&&o===null&&(o=new Ot(M,y,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new Ot(M,y,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&S.some(I=>I.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new un(M,y),s===!0&&(c.format=Bn,c.type=fr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let I=0;I<S.length;I++){let L=S[I];L.setSize&&L.setSize(M,y),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(g,M){if(p||g.toneMapping===qn&&S.length===0)return!1;if(_=M,M!==null){let y=M.width,b=M.height;(a.width!==y||a.height!==b)&&this.setSize(y,b)}return A===!1&&g.setRenderTarget(a),m=g.toneMapping,g.toneMapping=qn,!0},this.hasRenderPass=function(){return A},this.end=function(g,M){g.toneMapping=m,p=!0;let y=a,b=o;for(let I=0;I<S.length;I++){let L=S[I];L.enabled!==!1&&(L.render(g,b,y,M),L.needsSwap!==!1&&(y=b,b=b===o?l:o))}if(v!==g.outputColorSpace||x!==g.toneMapping){v=g.outputColorSpace,x=g.toneMapping,h.defines={},bt.getTransfer(v)===Vt&&(h.defines.SRGB_TRANSFER="");let I=Rx[x];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,g.setRenderTarget(_),g.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Sd=new Ti,Ad=new un(1,1),Md=new Ca(1),Td=new Ma,bd=new el,Ed=new wa,ed=[],td=[],id=new Float32Array(16),nd=new Float32Array(9),rd=new Float32Array(4);function Qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ed[r];if(s===void 0&&(s=new Float32Array(r),ed[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Li(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ui(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=td[e];t===void 0&&(t=new Int32Array(e),td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Li(t,e))return;i.uniform2fv(this.addr,e),Ui(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Li(t,e))return;i.uniform3fv(this.addr,e),Ui(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Li(t,e))return;i.uniform4fv(this.addr,e),Ui(t,e)}}function Bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Li(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ui(t,e)}else{if(Li(t,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),Ui(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Li(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ui(t,e)}else{if(Li(t,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),Ui(t,n)}}function Fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Li(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ui(t,e)}else{if(Li(t,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),Ui(t,n)}}function Ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Li(t,e))return;i.uniform2iv(this.addr,e),Ui(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Li(t,e))return;i.uniform3iv(this.addr,e),Ui(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Li(t,e))return;i.uniform4iv(this.addr,e),Ui(t,e)}}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Li(t,e))return;i.uniform2uiv(this.addr,e),Ui(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Li(t,e))return;i.uniform3uiv(this.addr,e),Ui(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Li(t,e))return;i.uniform4uiv(this.addr,e),Ui(t,e)}}function cc(i){return i.version===0&&(i.compareFunction=Uu,i.needsUpdate=!0),i}function Yx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=cc(Ad):s=Sd,t.setTexture2D(e||s,r)}function qx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||bd,r)}function Zx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=cc(Md):s=Ed,t.setTextureCube(e||s,r)}function Qx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Td,r)}function Kx(i){switch(i){case 5126:return Dx;case 35664:return Ix;case 35665:return Lx;case 35666:return Ux;case 35674:return Bx;case 35675:return Nx;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Gx;case 5125:return Hx;case 36294:return Vx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Qx}}function Jx(i,e){i.uniform1fv(this.addr,e)}function jx(i,e){let t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function $x(i,e){let t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function e_(i,e){let t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function t_(i,e){let t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function i_(i,e){let t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n_(i,e){let t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function r_(i,e){i.uniform1iv(this.addr,e)}function s_(i,e){i.uniform2iv(this.addr,e)}function a_(i,e){i.uniform3iv(this.addr,e)}function o_(i,e){i.uniform4iv(this.addr,e)}function l_(i,e){i.uniform1uiv(this.addr,e)}function c_(i,e){i.uniform2uiv(this.addr,e)}function u_(i,e){i.uniform3uiv(this.addr,e)}function h_(i,e){i.uniform4uiv(this.addr,e)}function f_(i,e,t){let n=this.cache,r=e.length,s=lc(t,r);Li(n,s)||(i.uniform1iv(this.addr,s),Ui(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=cc(Ad):a=Sd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function d_(i,e,t){let n=this.cache,r=e.length,s=lc(t,r);Li(n,s)||(i.uniform1iv(this.addr,s),Ui(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||bd,s[a])}function p_(i,e,t){let n=this.cache,r=e.length,s=lc(t,r);Li(n,s)||(i.uniform1iv(this.addr,s),Ui(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cc(Md):a=Ed;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function m_(i,e,t){let n=this.cache,r=e.length,s=lc(t,r);Li(n,s)||(i.uniform1iv(this.addr,s),Ui(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Td,s[a])}function g_(i){switch(i){case 5126:return Jx;case 35664:return jx;case 35665:return $x;case 35666:return e_;case 35674:return t_;case 35675:return i_;case 35676:return n_;case 5124:case 35670:return r_;case 35667:case 35671:return s_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return u_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kx(t.type)}},Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function sd(i,e){i.seq.push(e),i.map[e.id]=e}function v_(i,e,t){let n=i.name,r=n.length;for(Hu.lastIndex=0;;){let s=Hu.exec(n),a=Hu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){sd(t,c===void 0?new Wu(o,i,e):new Xu(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Yu(o),sd(t,h)),t=h}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);v_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function ad(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var x_=37297,__=0;function y_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var od=new ot;function S_(i){bt._getMatrix(od,bt.workingColorSpace,i);let e=`mat3( ${od.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case ya:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+y_(i.getShaderSource(e),o)}else return s}function A_(i,e){let t=S_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M_={[gu]:"Linear",[vu]:"Reinhard",[xu]:"Cineon",[_u]:"ACESFilmic",[Su]:"AgX",[Au]:"Neutral",[yu]:"Custom"};function T_(i,e){let t=M_[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sc=new ee;function b_(){bt.getLuminanceCoefficients(sc);let i=sc.x.toFixed(4),e=sc.y.toFixed(4),t=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function w_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ha(i){return i!==""}function cd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function qu(i){return i.replace(R_,P_)}function P_(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qu(t)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(D_,I_)}function I_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var L_={[Ia]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function U_(i){return L_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B_={[Xs]:"ENVMAP_MODE_REFRACTION"};function N_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":B_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F_={[mu]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function O_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F_[i.combine]||"ENVMAP_BLENDING_NONE"}function z_(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=U_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=N_(t),h=O_(t),f=E_(t),d=w_(s),v=r.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ha).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ha).join(`
`),p.length>0&&(p+=`
`)):(x=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),p=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?gt.tonemapping_pars_fragment:"",t.toneMapping!==qn?T_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,A_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),a=qu(a),a=cd(a,t),a=ud(a,t),o=qu(o),o=cd(o,t),o=ud(o,t),a=hd(a),o=hd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+x+a,S=m+p+o,A=ad(r,r.VERTEX_SHADER,_),g=ad(r,r.FRAGMENT_SHADER,S);r.attachShader(v,A),r.attachShader(v,g),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function M(L){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(v)||"",H=r.getShaderInfoLog(A)||"",z=r.getShaderInfoLog(g)||"",C=U.trim(),w=H.trim(),G=z.trim(),k=!0,N=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,A,g);else{let B=ld(r,A,"vertex"),V=ld(r,g,"fragment");at("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+B+`
`+V)}else C!==""?nt("WebGLProgram: Program Info Log:",C):(w===""||G==="")&&(N=!1);N&&(L.diagnostics={runnable:k,programLog:C,vertexShader:{log:w,prefix:x},fragmentShader:{log:G,prefix:p}})}r.deleteShader(A),r.deleteShader(g),y=new qs(r,v),b=C_(r,v)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(v,x_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=__++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=g,this}var k_=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qu(e),t.set(e,n)),n}},Qu=class{constructor(e){this.id=k_++,this.code=e,this.usedTimes=0}};function G_(i){return i===Ir||i===Oa||i===za}function H_(i,e,t,n,r,s){let a=new Ta,o=new Zu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,b,I,L,U,H){let z=L.fog,C=U.geometry,w=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||w,G),N=f[y.type],B=n.precision;y.precision!==null&&(B=n.getMaxPrecision(y.precision),B!==y.precision&&nt("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));let V=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,D=V!==void 0?V.length:0,W=0;C.morphAttributes.position!==void 0&&(W=1),C.morphAttributes.normal!==void 0&&(W=2),C.morphAttributes.color!==void 0&&(W=3);let X,Z,oe,he;if(N){let Me=Kn[N];X=Me.vertexShader,Z=Me.fragmentShader}else{X=y.vertexShader,Z=y.fragmentShader;let Me=o.getVertexShaderStage(y),Ke=o.getFragmentShaderStage(y);o.update(y,Me,Ke),oe=Me.id,he=Ke.id}let ve=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,lt=U.isBatchedMesh===!0,Be=!!y.map,tt=!!y.matcap,We=!!k,Qe=We&&k.isPMREMTexture===!0,Et=!!y.aoMap,$e=!!y.lightMap,rt=!!y.bumpMap&&y.wireframe===!1,mt=!!y.normalMap,vt=!!y.displacementMap,Je=!!y.emissiveMap,St=!!y.metalnessMap,oi=!!y.roughnessMap,Dt=y.anisotropy>0,q=y.clearcoat>0,It=y.diffuseRoughness>0,et=y.dispersion>0,ut=y.retroreflectivity>0,Se=y.iridescence>0,wt=y.sheen>0,Re=y.transmission>0,Pe=Dt&&!!y.anisotropyMap,R=q&&!!y.clearcoatMap,T=q&&!!y.clearcoatNormalMap,J=q&&!!y.clearcoatRoughnessMap,fe=It&&!!y.diffuseRoughnessMap,ae=Se&&!!y.iridescenceMap,Te=Se&&!!y.iridescenceThicknessMap,Ae=wt&&!!y.sheenColorMap,Q=wt&&!!y.sheenRoughnessMap,se=!!y.specularMap,be=!!y.specularColorMap,F=!!y.specularIntensityMap,le=Re&&!!y.transmissionMap,re=Re&&!!y.thicknessMap,_e=!!y.gradientMap,ge=!!y.alphaMap,ye=y.alphaTest>0,De=!!y.alphaHash,Xe=!!y.extensions,pe=qn;y.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(pe=i.toneMapping);let Fe=Qe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,je={shaderID:N,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:Z,defines:y.defines,customVertexShaderID:oe,customFragmentShaderID:he,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:lt,batchingColor:lt&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Be,matcap:tt,envMap:We,envMapMode:We&&k.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Fe.length-1:null,envMapSize:Qe?Fe[0].width:null,aoMap:Et,lightMap:$e,bumpMap:rt,normalMap:mt,displacementMap:vt,emissiveMap:Je,normalMapObjectSpace:mt&&y.normalMapType===Lf,normalMapTangentSpace:mt&&y.normalMapType===Du,packedNormalMap:mt&&y.normalMapType===Du&&G_(y.normalMap.format),metalnessMap:St,roughnessMap:oi,anisotropy:Dt,anisotropyMap:Pe,clearcoat:q,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:It,diffuseRoughnessMap:fe,dispersion:et,retroreflection:ut,iridescence:Se,iridescenceMap:ae,iridescenceThicknessMap:Te,sheen:wt,sheenColorMap:Ae,sheenRoughnessMap:Q,specularMap:se,specularColorMap:be,specularIntensityMap:F,transmission:Re,transmissionMap:le,thicknessMap:re,gradientMap:_e,opaque:y.transparent===!1&&y.blending===Hs&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:ye,alphaHash:De,combine:y.combine,mapUv:Be&&d(y.map.channel),aoMapUv:Et&&d(y.aoMap.channel),lightMapUv:$e&&d(y.lightMap.channel),bumpMapUv:rt&&d(y.bumpMap.channel),normalMapUv:mt&&d(y.normalMap.channel),displacementMapUv:vt&&d(y.displacementMap.channel),emissiveMapUv:Je&&d(y.emissiveMap.channel),metalnessMapUv:St&&d(y.metalnessMap.channel),roughnessMapUv:oi&&d(y.roughnessMap.channel),anisotropyMapUv:Pe&&d(y.anisotropyMap.channel),clearcoatMapUv:R&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(y.sheenRoughnessMap.channel),specularMapUv:se&&d(y.specularMap.channel),specularColorMapUv:be&&d(y.specularColorMap.channel),specularIntensityMapUv:F&&d(y.specularIntensityMap.channel),transmissionMapUv:le&&d(y.transmissionMap.channel),thicknessMapUv:re&&d(y.thicknessMap.channel),alphaMapUv:ge&&d(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(mt||Dt),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(Be||ge),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&mt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:W,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:H.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Be&&y.map.isVideoTexture===!0&&bt.getTransfer(y.map.colorSpace)===Vt,decodeVideoTextureEmissive:Je&&y.emissiveMap.isVideoTexture===!0&&bt.getTransfer(y.emissiveMap.colorSpace)===Vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===si,flipSided:y.side===Ei,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&y.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)b.push(I),b.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(p(b,y),m(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function p(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function m(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let b=f[y.type],I;if(b){let L=Kn[b];I=qf.clone(L.uniforms)}else I=y.uniforms;return I}function S(y,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new z_(i,b,y,r),c.push(I),u.set(b,I)),I}function A(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function g(y){o.remove(y)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:A,releaseShaderCache:g,programs:c,dispose:M}}function V_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function W_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,v,x,p,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:v,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=v,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=m),e++,_}function l(f,d,v,x,p,m,_){_.reversedDepth===!0&&(p=-p);let S=o(f,d,v,x,p,m);v.transmission>0?n.push(S):v.transparent===!0?r.push(S):t.push(S)}function c(f,d,v,x,p,m){let _=o(f,d,v,x,p,m);v.transmission>0?n.unshift(_):v.transparent===!0?r.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||W_),n.length>1&&n.sort(d||dd),r.length>1&&r.sort(d||dd)}function h(){for(let f=e,d=i.length;f<d;f++){let v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function X_(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new pd,i.set(n,[a])):r>=s.length?(a=new pd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new Mt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return i[e.id]=t,t}}}function q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z_=0;function Q_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function K_(i){let e=new Y_,t=q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ee);let r=new ee,s=new Jt,a=new Jt;function o(c){let u=0,h=0,f=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let d=0,v=0,x=0,p=0,m=0,_=0,S=0,A=0,g=0,M=0,y=0,b=0,I=0,L=0;c.sort(Q_);for(let H=0,z=c.length;H<z;H++){let C=c[H],w=C.color,G=C.intensity,k=C.distance,N=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ir?N=C.shadow.map.texture:N=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=w.r*G,h+=w.g*G,f+=w.b*G;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],G);L++}else if(C.isSunLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,D=t.get(C);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[v]=D,n.sunShadowMap[v]=N;let W=V.getViewportCount();for(let X=0;X<W;X++)n.sunShadowMatrix[x+X]=V.getMatrix(X),n.sunShadowCascade[x+X]=V._cascadeData[X];x+=W,v++}n.sun[d]=B,d++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,D=t.get(C);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,n.directionalShadow[p]=D,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=C.shadow.matrix,g++}n.directional[p]=B,p++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(w).multiplyScalar(G),B.distance=k,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[_]=B;let V=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,V.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[_]=V.matrix,C.castShadow){let D=t.get(C);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=N,y++}_++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(w).multiplyScalar(G),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=B,S++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let V=C.shadow,D=t.get(C);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,D.shadowCameraNear=V.camera.near,D.shadowCameraFar=V.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=B,m++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(G),B.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[A]=B,A++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let U=n.hash;(U.sunLength!==d||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==_||U.rectAreaLength!==S||U.hemiLength!==A||U.numSunShadows!==v||U.numDirectionalShadows!==g||U.numPointShadows!==M||U.numSpotShadows!==y||U.numSpotMaps!==b||U.numLightProbes!==L)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=S,n.point.length=m,n.hemi.length=A,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.directionalShadowMatrix.length=g,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=L,U.sunLength=d,U.directionalLength=p,U.pointLength=m,U.spotLength=_,U.rectAreaLength=S,U.hemiLength=A,U.numSunShadows=v,U.numDirectionalShadows=g,U.numPointShadows=M,U.numSpotShadows=y,U.numSpotMaps=b,U.numLightProbes=L,n.version=Z_++)}function l(c,u){let h=0,f=0,d=0,v=0,x=0,p=0,m=u.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let A=c[_];if(A.isSunLight){let g=n.sun[h];g.direction.setFromMatrixPosition(A.matrixWorld),g.direction.transformDirection(m),h++}else if(A.isDirectionalLight){let g=n.directional[f];g.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),f++}else if(A.isSpotLight){let g=n.spot[v];g.position.setFromMatrixPosition(A.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),v++}else if(A.isRectAreaLight){let g=n.rectArea[x];g.position.setFromMatrixPosition(A.matrixWorld),g.position.applyMatrix4(m),a.identity(),s.copy(A.matrixWorld),s.premultiply(m),a.extractRotation(s),g.halfWidth.set(A.width*.5,0,0),g.halfHeight.set(0,A.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let g=n.point[d];g.position.setFromMatrixPosition(A.matrixWorld),g.position.applyMatrix4(m),d++}else if(A.isHemisphereLight){let g=n.hemi[p];g.direction.setFromMatrixPosition(A.matrixWorld),g.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function md(i){let e=new K_(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function J_(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new md(i),e.set(r,[o])):s>=a.length?(o=new md(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`,ey=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],ty=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],gd=new Jt,Ga=new ee,Vu=new ee;function iy(i,e,t){let n=new es,r=new qe,s=new qe,a=new Zt,o=new sl,l=new al,c={},u=t.maxTextureSize,h={[Yn]:Ei,[Ei]:Yn,[si]:si},f=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:j_,fragmentShader:$_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new cn;v.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let m=this.type;this.render=function(M,y,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===pf&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ia);let I=i.getRenderTarget(),L=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Ii),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=m!==this.type;z&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(w=>w.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,w=M.length;C<w;C++){let G=M[C],k=G.shadow;if(k===void 0){nt("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let N=k.getFrameExtents();r.multiply(N),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/N.x),r.x=s.x*N.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/N.y),r.y=s.y*N.y,k.mapSize.y=s.y));let B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||z===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Gs){if(G.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ot(r.x,r.y,{format:Ir,type:tn,minFilter:gi,magFilter:gi,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new un(r.x,r.y,en),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=ur,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Oi,k.map.depthTexture.magFilter=Oi}else G.isPointLight?(k.map=new Va(r.x),k.map.depthTexture=new Ca(r.x,Un)):(k.map=new Ot(r.x,r.y),k.map.depthTexture=new un(r.x,r.y,Un)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=ur,this.type===Ia?(k.map.depthTexture.compareFunction=B?Lu:Iu,k.map.depthTexture.minFilter=gi,k.map.depthTexture.magFilter=gi):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Oi,k.map.depthTexture.magFilter=Oi);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let V=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,b);let D=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let W=0;W<V;W++){let X=k.getCamera(W);if(G.isPointLight){let Z=k.camera,oe=k.matrix,he=G.distance||Z.far;he!==Z.far&&(Z.far=he,Z.updateProjectionMatrix()),Ga.setFromMatrixPosition(G.matrixWorld),Z.position.copy(Ga),Vu.copy(Z.position),Vu.add(ey[W]),Z.up.copy(ty[W]),Z.lookAt(Vu),Z.updateMatrixWorld(),oe.makeTranslation(-Ga.x,-Ga.y,-Ga.z),gd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(gd,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,W),i.clear();else{W===0&&(i.setRenderTarget(k.map),i.clear());let Z=k.getViewport(W);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),H.viewport(a)}n=k.getFrustum(W),A(y,b,X,G,D,this.type)}k.isPointLightShadow!==!0&&this.type===Gs&&_(k,b),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,L,U)};function _(M,y){let b=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ot(r.x,r.y,{format:Ir,type:tn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(y,null,b,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(y,null,b,d,x,null)}function S(M,y,b,I){let L=null,U=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)L=U;else if(L=b.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let H=L.uuid,z=y.uuid,C=c[H];C===void 0&&(C={},c[H]=C);let w=C[z];w===void 0&&(w=L.clone(),C[z]=w,y.addEventListener("dispose",g)),L=w}if(L.visible=y.visible,L.wireframe=y.wireframe,I===Gs?L.side=y.shadowSide!==null?y.shadowSide:y.side:L.side=y.shadowSide!==null?y.shadowSide:h[y.side],L.alphaMap=y.alphaMap,L.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,L.map=y.map,L.clipShadows=y.clipShadows,L.clippingPlanes=y.clippingPlanes,L.clipIntersection=y.clipIntersection,L.displacementMap=y.displacementMap,L.displacementScale=y.displacementScale,L.displacementBias=y.displacementBias,L.wireframeLinewidth=y.wireframeLinewidth,L.linewidth=y.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let H=i.properties.get(L);H.light=b}return L}function A(M,y,b,I,L,U){if(M.visible===!1)return;if(M.layers.test(L)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===Gs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let C=e.update(M),w=M.material;if(Array.isArray(w)){let G=C.groups;for(let k=0,N=G.length;k<N;k++){let B=G[k],V=w[B.materialIndex];if(V&&V.visible){let D=S(M,V,I,U);M.onBeforeShadow(i,M,y,b,C,D,B),i.renderBufferDirect(b,null,C,D,M,B),M.onAfterShadow(i,M,y,b,C,D,B)}}}else if(w.visible){let G=S(M,w,I,U);M.onBeforeShadow(i,M,y,b,C,G,null),i.renderBufferDirect(b,null,C,G,M,null),M.onAfterShadow(i,M,y,b,C,G,null)}}let z=M.children;for(let C=0,w=z.length;C<w;C++)A(z[C],y,b,I,L,U)}function g(M){M.target.removeEventListener("dispose",g);for(let b in c){let I=c[b],L=M.target.uuid;L in I&&(I[L].dispose(),delete I[L])}}}function ny(i,e){function t(){let F=!1,le=new Zt,re=null,_e=new Zt(0,0,0,0);return{setMask:function(ge){re!==ge&&!F&&(i.colorMask(ge,ge,ge,ge),re=ge)},setLocked:function(ge){F=ge},setClear:function(ge,ye,De,Xe,pe){pe===!0&&(ge*=Xe,ye*=Xe,De*=Xe),le.set(ge,ye,De,Xe),_e.equals(le)===!1&&(i.clearColor(ge,ye,De,Xe),_e.copy(le))},reset:function(){F=!1,re=null,_e.set(-1,0,0,0)}}}function n(){let F=!1,le=!1,re=null,_e=null,ge=null;return{setReversed:function(ye){if(le!==ye){let De=e.get("EXT_clip_control");ye?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),le=ye;let Xe=ge;ge=null,this.setClear(Xe)}},getReversed:function(){return le},setTest:function(ye){ye?ue(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(ye){re!==ye&&!F&&(i.depthMask(ye),re=ye)},setFunc:function(ye){if(le&&(ye=Wf[ye]),_e!==ye){switch(ye){case Ho:i.depthFunc(i.NEVER);break;case Ds:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Wo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=ye}},setLocked:function(ye){F=ye},setClear:function(ye){ge!==ye&&(ge=ye,le&&(ye=1-ye),i.clearDepth(ye))},reset:function(){F=!1,re=null,_e=null,ge=null,le=!1}}}function r(){let F=!1,le=null,re=null,_e=null,ge=null,ye=null,De=null,Xe=null,pe=null;return{setTest:function(Fe){F||(Fe?ue(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Fe){le!==Fe&&!F&&(i.stencilMask(Fe),le=Fe)},setFunc:function(Fe,je,Me){(re!==Fe||_e!==je||ge!==Me)&&(i.stencilFunc(Fe,je,Me),re=Fe,_e=je,ge=Me)},setOp:function(Fe,je,Me){(ye!==Fe||De!==je||Xe!==Me)&&(i.stencilOp(Fe,je,Me),ye=Fe,De=je,Xe=Me)},setLocked:function(Fe){F=Fe},setClear:function(Fe){pe!==Fe&&(i.clearStencil(Fe),pe=Fe)},reset:function(){F=!1,le=null,re=null,_e=null,ge=null,ye=null,De=null,Xe=null,pe=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,v=[],x=null,p=!1,m=null,_=null,S=null,A=null,g=null,M=null,y=null,b=new Mt(0,0,0),I=0,L=!1,U=null,H=null,z=null,C=null,w=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,N=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=N>=1):B.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=N>=2);let V=null,D={},W=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),Z=new Zt().fromArray(W),oe=new Zt().fromArray(X);function he(F,le,re,_e){let ge=new Uint8Array(4),ye=i.createTexture();i.bindTexture(F,ye),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<re;De++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(le+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ye}let ve={};ve[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Is),rt(!1),mt(hu),ue(i.CULL_FACE),Et(Ii);function ue(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function ze(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function lt(F,le){return f[F]!==le?(i.bindFramebuffer(F,le),f[F]=le,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=le),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Be(F,le){let re=v,_e=!1;if(F){re=d.get(le),re===void 0&&(re=[],d.set(le,re));let ge=F.textures;if(re.length!==ge.length||re[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,De=ge.length;ye<De;ye++)re[ye]=i.COLOR_ATTACHMENT0+ye;re.length=ge.length,_e=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,_e=!0);_e&&i.drawBuffers(re)}function tt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let We={[ts]:i.FUNC_ADD,[mf]:i.FUNC_SUBTRACT,[gf]:i.FUNC_REVERSE_SUBTRACT};We[vf]=i.MIN,We[xf]=i.MAX;let Qe={[xl]:i.ZERO,[Ws]:i.ONE,[_f]:i.SRC_COLOR,[pu]:i.SRC_ALPHA,[bf]:i.SRC_ALPHA_SATURATE,[Mf]:i.DST_COLOR,[Sf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[Dr]:i.ONE_MINUS_SRC_ALPHA,[Tf]:i.ONE_MINUS_DST_COLOR,[Af]:i.ONE_MINUS_DST_ALPHA,[Ef]:i.CONSTANT_COLOR,[wf]:i.ONE_MINUS_CONSTANT_COLOR,[Cf]:i.CONSTANT_ALPHA,[Rf]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(F,le,re,_e,ge,ye,De,Xe,pe,Fe){if(F===Ii){p===!0&&(ze(i.BLEND),p=!1);return}if(p===!1&&(ue(i.BLEND),p=!0),F!==Vs){if(F!==m||Fe!==L){if((_!==ts||g!==ts)&&(i.blendEquation(i.FUNC_ADD),_=ts,g=ts),Fe)switch(F){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",F);break}else switch(F){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fu:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",F);break}S=null,A=null,M=null,y=null,b.set(0,0,0),I=0,m=F,L=Fe}return}ge=ge||le,ye=ye||re,De=De||_e,(le!==_||ge!==g)&&(i.blendEquationSeparate(We[le],We[ge]),_=le,g=ge),(re!==S||_e!==A||ye!==M||De!==y)&&(i.blendFuncSeparate(Qe[re],Qe[_e],Qe[ye],Qe[De]),S=re,A=_e,M=ye,y=De),(Xe.equals(b)===!1||pe!==I)&&(i.blendColor(Xe.r,Xe.g,Xe.b,pe),b.copy(Xe),I=pe),m=F,L=!1}function $e(F,le){F.side===si?ze(i.CULL_FACE):ue(i.CULL_FACE);let re=F.side===Ei;le&&(re=!re),rt(re),F.blending===Hs&&F.transparent===!1?Et(Ii):Et(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);let _e=F.stencilWrite;o.setTest(_e),_e&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Je(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(F){U!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),U=F)}function mt(F){F!==ff?(ue(i.CULL_FACE),F!==H&&(F===hu?i.cullFace(i.BACK):F===df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),H=F}function vt(F){F!==z&&(k&&i.lineWidth(F),z=F)}function Je(F,le,re){F?(ue(i.POLYGON_OFFSET_FILL),(C!==le||w!==re)&&(C=le,w=re,a.getReversed()&&(le=-le,re=-re),i.polygonOffset(le,re))):ze(i.POLYGON_OFFSET_FILL)}function St(F){F?ue(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function oi(F){F===void 0&&(F=i.TEXTURE0+G-1),V!==F&&(i.activeTexture(F),V=F)}function Dt(F,le,re){re===void 0&&(V===null?re=i.TEXTURE0+G-1:re=V);let _e=D[re];_e===void 0&&(_e={type:void 0,texture:void 0},D[re]=_e),(_e.type!==F||_e.texture!==le)&&(V!==re&&(i.activeTexture(re),V=re),i.bindTexture(F,le||ve[F]),_e.type=F,_e.texture=le)}function q(){let F=D[V];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function ut(){try{i.texSubImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function Se(){try{i.texSubImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function Pe(){try{i.texStorage2D(...arguments)}catch(F){at("WebGLState:",F)}}function R(){try{i.texStorage3D(...arguments)}catch(F){at("WebGLState:",F)}}function T(){try{i.texImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function J(){try{i.texImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function fe(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function ae(F,le){h[F]!==le&&(i.pixelStorei(F,le),h[F]=le)}function Te(F){Z.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function Ae(F){oe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),oe.copy(F))}function Q(F,le){let re=c.get(le);re===void 0&&(re=new WeakMap,c.set(le,re));let _e=re.get(F);_e===void 0&&(_e=i.getUniformBlockIndex(le,F.name),i.uniformBlockBinding(le,_e,_e),re.set(F,_e))}function se(F,le,re){let ge=c.get(le).get(F);l[ge]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,re),l[ge]=re)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,D={},f={},l={},d=new WeakMap,v=[],x=null,p=!1,m=null,_=null,S=null,A=null,g=null,M=null,y=null,b=new Mt(0,0,0),I=0,L=!1,U=null,H=null,z=null,C=null,w=null,Z.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ue,disable:ze,bindFramebuffer:lt,drawBuffers:Be,useProgram:tt,setBlending:Et,setMaterial:$e,setFlipSided:rt,setCullFace:mt,setLineWidth:vt,setPolygonOffset:Je,setScissorTest:St,activeTexture:oi,bindTexture:Dt,unbindTexture:q,compressedTexImage2D:It,compressedTexImage3D:et,texImage2D:T,texImage3D:J,pixelStorei:ae,getParameter:fe,updateUBOMapping:Q,uniformBlockBinding:se,texStorage2D:Pe,texStorage3D:R,texSubImage2D:ut,texSubImage3D:Se,compressedTexSubImage2D:wt,compressedTexSubImage3D:Re,scissor:Te,viewport:Ae,reset:be}}function ry(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,h=new Set,f,d=new WeakMap,v=new Set,x=new FinalizationRegistry(R=>v.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,T){return p?new OffscreenCanvas(R,T):Aa("canvas")}function _(R,T,J){let fe=1,ae=Pe(R);if((ae.width>J||ae.height>J)&&(fe=J/Math.max(ae.width,ae.height)),fe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Te=Math.floor(fe*ae.width),Ae=Math.floor(fe*ae.height);f===void 0&&(f=m(Te,Ae));let Q=T?m(Te,Ae):f;return Q.width=Te,Q.height=Ae,Q.getContext("2d").drawImage(R,0,0,Te,Ae),nt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Te+"x"+Ae+")."),Q}else return"data"in R&&nt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function S(R){return R.generateMipmaps}function A(R){i.generateMipmap(R)}function g(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,T,J,fe,ae,Te=!1){if(R!==null){if(i[R]!==void 0)return i[R];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ae;fe&&(Ae=e.get("EXT_texture_norm16"),Ae||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(J===i.FLOAT&&(Q=i.R32F),J===i.HALF_FLOAT&&(Q=i.R16F),J===i.UNSIGNED_BYTE&&(Q=i.R8),J===i.UNSIGNED_SHORT&&Ae&&(Q=Ae.R16_EXT),J===i.SHORT&&Ae&&(Q=Ae.R16_SNORM_EXT)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(Q=i.R8UI),J===i.UNSIGNED_SHORT&&(Q=i.R16UI),J===i.UNSIGNED_INT&&(Q=i.R32UI),J===i.BYTE&&(Q=i.R8I),J===i.SHORT&&(Q=i.R16I),J===i.INT&&(Q=i.R32I)),T===i.RG&&(J===i.FLOAT&&(Q=i.RG32F),J===i.HALF_FLOAT&&(Q=i.RG16F),J===i.UNSIGNED_BYTE&&(Q=i.RG8),J===i.UNSIGNED_SHORT&&Ae&&(Q=Ae.RG16_EXT),J===i.SHORT&&Ae&&(Q=Ae.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(Q=i.RG8UI),J===i.UNSIGNED_SHORT&&(Q=i.RG16UI),J===i.UNSIGNED_INT&&(Q=i.RG32UI),J===i.BYTE&&(Q=i.RG8I),J===i.SHORT&&(Q=i.RG16I),J===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),J===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),J===i.UNSIGNED_INT&&(Q=i.RGB32UI),J===i.BYTE&&(Q=i.RGB8I),J===i.SHORT&&(Q=i.RGB16I),J===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),J===i.UNSIGNED_INT&&(Q=i.RGBA32UI),J===i.BYTE&&(Q=i.RGBA8I),J===i.SHORT&&(Q=i.RGBA16I),J===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_SHORT&&Ae&&(Q=Ae.RGB16_EXT),J===i.SHORT&&Ae&&(Q=Ae.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let se=Te?ya:bt.getTransfer(ae);J===i.FLOAT&&(Q=i.RGBA32F),J===i.HALF_FLOAT&&(Q=i.RGBA16F),J===i.UNSIGNED_BYTE&&(Q=se===Vt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ae&&(Q=Ae.RGBA16_EXT),J===i.SHORT&&Ae&&(Q=Ae.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(R,T){let J;return R?T===null||T===Un||T===fr?J=i.DEPTH24_STENCIL8:T===en?J=i.DEPTH32F_STENCIL8:T===Ys&&(J=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Un||T===fr?J=i.DEPTH_COMPONENT24:T===en?J=i.DEPTH_COMPONENT32F:T===Ys&&(J=i.DEPTH_COMPONENT16),J}function b(R,T){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Oi&&R.minFilter!==gi?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function I(R){let T=new WeakRef(R);n.get(R).__ref=T,v.add(T),x.register(R,T,T)}function L(R){let T=n.get(R).__ref;T!==void 0&&(v.delete(T),x.unregister(T))}function U(R){z(R.target)}function H(R){C(R.target)}function z(R){R.removeEventListener("dispose",U),L(R),G(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function C(R){R.removeEventListener("dispose",H),L(R),N(R)}function w(){for(let R of v){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):z(T))}v.clear(),h.clear()}function G(R){let T=n.get(R);if(T.__webglInit===void 0)return;let J=R.source,fe=d.get(J);if(fe){let ae=fe[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&k(R),Object.keys(fe).length===0&&d.delete(J)}n.remove(R)}function k(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let J=R.source,fe=d.get(J);delete fe[T.__cacheKey],a.memory.textures--}function N(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let J=R.depthTexture;if(J&&J.renderTarget===R&&z(J),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let Te=0;Te<T.__webglFramebuffer[ae].length;Te++)i.deleteFramebuffer(T.__webglFramebuffer[ae][Te]);else i.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[ae]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let fe=R.textures;for(let ae=0,Te=fe.length;ae<Te;ae++){let Ae=n.get(fe[ae]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(fe[ae])}n.remove(R)}let B=0;function V(){B=0}function D(){return B}function W(R){B=R}function X(){let R=B;return R>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,R}function Z(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function oe(R,T){let J=n.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&J.__version!==R.version){let fe=R.image;if(fe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{$e(J,R,T);return}}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function he(R,T){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){$e(J,R,T);return}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function ve(R,T){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){$e(J,R,T);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function ue(R,T){let J=n.get(R);if(R.version>0&&J.__version!==R.version){rt(J,R,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let ze={[Zo]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},lt={[Oi]:i.NEAREST,[If]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[gi]:i.LINEAR,[Sl]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},Be={[Bf]:i.NEVER,[Uu]:i.ALWAYS,[Nf]:i.LESS,[Iu]:i.LEQUAL,[Ff]:i.EQUAL,[Lu]:i.GEQUAL,[Of]:i.GREATER,[zf]:i.NOTEQUAL};function tt(R,T){if(T.type===en&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===gi||T.magFilter===Sl||T.magFilter===La||T.magFilter===Ln||T.minFilter===gi||T.minFilter===Sl||T.minFilter===La||T.minFilter===Ln)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ze[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ze[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ze[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,lt[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,lt[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Oi||T.minFilter!==La&&T.minFilter!==Ln||T.type===en&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function We(R,T){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",U),I(T));let fe=T.source,ae=d.get(fe);ae===void 0&&(ae={},d.set(fe,ae));let Te=Z(T);if(Te!==R.__cacheKey){ae[Te]===void 0&&(ae[Te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ae[Te].usedTimes++;let Ae=ae[R.__cacheKey];Ae!==void 0&&(ae[R.__cacheKey].usedTimes--,Ae.usedTimes===0&&k(T)),R.__cacheKey=Te,R.__webglTexture=ae[Te].texture}return J}function Qe(R,T,J){return Math.floor(Math.floor(R/J)/T)}function Et(R,T,J,fe){let Te=R.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,fe,T.data);else{Te.sort((F,le)=>F.start-le.start);let Ae=0;for(let F=1;F<Te.length;F++){let le=Te[Ae],re=Te[F],_e=le.start+le.count,ge=Qe(re.start,T.width,4),ye=Qe(le.start,T.width,4);re.start<=_e+1&&ge===ye&&Qe(re.start+re.count-1,T.width,4)===ge?le.count=Math.max(le.count,re.start+re.count-le.start):(++Ae,Te[Ae]=re)}Te.length=Ae+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let F=0,le=Te.length;F<le;F++){let re=Te[F],_e=Math.floor(re.start/4),ge=Math.ceil(re.count/4),ye=_e%T.width,De=Math.floor(_e/T.width),Xe=ge,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,ye,De,Xe,pe,J,fe,T.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function $e(R,T,J){let fe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=i.TEXTURE_3D);let ae=We(R,T),Te=T.source;t.bindTexture(fe,R.__webglTexture,i.TEXTURE0+J);let Ae=n.get(Te);if(Te.version!==Ae.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let pe=bt.getPrimaries(bt.workingColorSpace),Fe=T.colorSpace===dn?null:bt.getPrimaries(T.colorSpace),je=T.colorSpace===dn||pe===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=_(T.image,!1,r.maxTextureSize);se=Re(T,se);let be=s.convert(T.format,T.colorSpace),F=s.convert(T.type),le=M(T.internalFormat,be,F,T.normalized,T.colorSpace,T.isVideoTexture);tt(fe,T);let re,_e=T.mipmaps,ge=T.isVideoTexture!==!0,ye=Ae.__version===void 0||ae===!0,De=Te.dataReady,Xe=b(T,se);if(T.isDepthTexture)le=y(T.format===Bn,T.type),ye&&(ge?t.texStorage2D(i.TEXTURE_2D,1,le,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,le,se.width,se.height,0,be,F,null));else if(T.isDataTexture)if(_e.length>0){ge&&ye&&t.texStorage2D(i.TEXTURE_2D,Xe,le,_e[0].width,_e[0].height);for(let pe=0,Fe=_e.length;pe<Fe;pe++)re=_e[pe],ge?De&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,re.width,re.height,be,F,re.data):t.texImage2D(i.TEXTURE_2D,pe,le,re.width,re.height,0,be,F,re.data);T.generateMipmaps=!1}else ge?(ye&&t.texStorage2D(i.TEXTURE_2D,Xe,le,se.width,se.height),De&&Et(T,se,be,F)):t.texImage2D(i.TEXTURE_2D,0,le,se.width,se.height,0,be,F,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,le,_e[0].width,_e[0].height,se.depth);for(let pe=0,Fe=_e.length;pe<Fe;pe++)if(re=_e[pe],T.format!==fn)if(be!==null)if(ge){if(De)if(T.layerUpdates.size>0){let je=Gu(re.width,re.height,T.format,T.type);for(let Me of T.layerUpdates){let Ke=re.data.subarray(Me*je/re.data.BYTES_PER_ELEMENT,(Me+1)*je/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Me,re.width,re.height,1,be,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,se.depth,be,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,le,re.width,re.height,se.depth,0,re.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,se.depth,be,F,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,le,re.width,re.height,se.depth,0,be,F,re.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&ye&&t.texStorage2D(i.TEXTURE_2D,Xe,le,_e[0].width,_e[0].height);for(let pe=0,Fe=_e.length;pe<Fe;pe++)re=_e[pe],T.format!==fn?be!==null?ge?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,re.width,re.height,be,re.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,le,re.width,re.height,0,re.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?De&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,re.width,re.height,be,F,re.data):t.texImage2D(i.TEXTURE_2D,pe,le,re.width,re.height,0,be,F,re.data)}else if(T.isDataArrayTexture)if(ge){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,le,se.width,se.height,se.depth),De)if(T.layerUpdates.size>0){let pe=Gu(se.width,se.height,T.format,T.type);for(let Fe of T.layerUpdates){let je=se.data.subarray(Fe*pe/se.data.BYTES_PER_ELEMENT,(Fe+1)*pe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,se.width,se.height,1,be,F,je)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,be,F,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,se.width,se.height,se.depth,0,be,F,se.data);else if(T.isData3DTexture)ge?(ye&&t.texStorage3D(i.TEXTURE_3D,Xe,le,se.width,se.height,se.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,be,F,se.data)):t.texImage3D(i.TEXTURE_3D,0,le,se.width,se.height,se.depth,0,be,F,se.data);else if(T.isFramebufferTexture){if(ye)if(ge)t.texStorage2D(i.TEXTURE_2D,Xe,le,se.width,se.height);else{let pe=se.width,Fe=se.height;for(let je=0;je<Xe;je++)t.texImage2D(i.TEXTURE_2D,je,le,pe,Fe,0,be,F,null),pe>>=1,Fe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),se.parentNode!==pe){pe.appendChild(se),h.add(T),pe.onpaint=Fe=>{let je=Fe.changedElements;for(let Me of h)je.includes(Me.image)&&(Me.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let je=i.RGBA,Me=i.RGBA,Ke=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,Me,Ke,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ge&&ye){let pe=Pe(_e[0]);t.texStorage2D(i.TEXTURE_2D,Xe,le,pe.width,pe.height)}for(let pe=0,Fe=_e.length;pe<Fe;pe++)re=_e[pe],ge?De&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,be,F,re):t.texImage2D(i.TEXTURE_2D,pe,le,be,F,re);T.generateMipmaps=!1}else if(ge){if(ye){let pe=Pe(se);t.texStorage2D(i.TEXTURE_2D,Xe,le,pe.width,pe.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,F,se)}else t.texImage2D(i.TEXTURE_2D,0,le,be,F,se);S(T)&&T.mipmapsAutoUpdate===!0&&A(fe),Ae.__version=Te.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function rt(R,T,J){if(T.image.length!==6)return;let fe=We(R,T),ae=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+J);let Te=n.get(ae);if(ae.version!==Te.__version||fe===!0){t.activeTexture(i.TEXTURE0+J);let Ae=bt.getPrimaries(bt.workingColorSpace),Q=T.colorSpace===dn?null:bt.getPrimaries(T.colorSpace),se=T.colorSpace===dn||Ae===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let be=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,le=[];for(let Me=0;Me<6;Me++)!be&&!F?le[Me]=_(T.image[Me],!0,r.maxCubemapSize):le[Me]=F?T.image[Me].image:T.image[Me],le[Me]=Re(T,le[Me]);let re=le[0],_e=s.convert(T.format,T.colorSpace),ge=s.convert(T.type),ye=M(T.internalFormat,_e,ge,T.normalized,T.colorSpace),De=T.isVideoTexture!==!0,Xe=Te.__version===void 0||fe===!0,pe=ae.dataReady,Fe=b(T,re);tt(i.TEXTURE_CUBE_MAP,T);let je;if(T.isDepthTexture){if(ye=y(T.format===Bn,T.type),Xe)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,re.width,re.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,re.width,re.height,0,_e,ge,null)}else if(be){De&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ye,re.width,re.height);for(let Me=0;Me<6;Me++){je=le[Me].mipmaps;for(let Ke=0;Ke<je.length;Ke++){let $t=je[Ke];T.format!==fn?_e!==null?De?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke,0,0,$t.width,$t.height,_e,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke,ye,$t.width,$t.height,0,$t.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke,0,0,$t.width,$t.height,_e,ge,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke,ye,$t.width,$t.height,0,_e,ge,$t.data)}}}else{if(je=T.mipmaps,De&&Xe){je.length>0&&Fe++;let Me=Pe(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ye,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(F){De?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,le[Me].width,le[Me].height,_e,ge,le[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,le[Me].width,le[Me].height,0,_e,ge,le[Me].data);for(let Ke=0;Ke<je.length;Ke++){let ei=je[Ke].image[Me].image;De?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke+1,0,0,ei.width,ei.height,_e,ge,ei.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke+1,ye,ei.width,ei.height,0,_e,ge,ei.data)}}else{De?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,_e,ge,le[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ye,_e,ge,le[Me]);for(let Ke=0;Ke<je.length;Ke++){let $t=je[Ke];De?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke+1,0,0,_e,ge,$t.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke+1,ye,_e,ge,$t.image[Me])}}}S(T)&&T.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Te.__version=ae.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function mt(R,T,J,fe,ae,Te){let Ae=s.convert(J.format,J.colorSpace),Q=s.convert(J.type),se=M(J.internalFormat,Ae,Q,J.normalized,J.colorSpace),be=n.get(T),F=n.get(J);if(F.__renderTarget=T,!be.__hasExternalTextures){let le=Math.max(1,T.width>>Te),re=Math.max(1,T.height>>Te);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Te,se,le,re,T.depth,0,Ae,Q,null):t.texImage2D(ae,Te,se,le,re,0,Ae,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ae,F.__webglTexture,0,ut(T)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,ae,F.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(R,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let fe=T.depthTexture,ae=fe&&fe.isDepthTexture?fe.type:null,Te=y(T.stencilBuffer,ae),Ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(T),Te,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(T),Te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Te,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,R)}else{let fe=T.textures;for(let ae=0;ae<fe.length;ae++){let Te=fe[ae],Ae=s.convert(Te.format,Te.colorSpace),Q=s.convert(Te.type),se=M(Te.internalFormat,Ae,Q,Te.normalized,Te.colorSpace);Se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(T),se,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(R,T,J){let fe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(T.depthTexture);ae.__renderTarget=T;let Te=fe?T.depthTexture.image[0]:T.depthTexture.image;(!ae.__webglTexture||Te.width!==T.width||Te.height!==T.height)&&(Te.width=T.width,Te.height=T.height,T.depthTexture.needsUpdate=!0),fe?ue(T.depthTexture,0):oe(T.depthTexture,0);let Ae=ae.__webglTexture,Q=ut(T),se=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,be=T.depthTexture.format===Bn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ur)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,se,Ae,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,be,se,Ae,0);else if(T.depthTexture.format===Bn)Se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,se,Ae,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,be,se,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(R){let T=n.get(R),J=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let fe=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){let ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",ae)};fe.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=fe}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let fe=0;fe<6;fe++)Je(T.__webglFramebuffer[fe],R,fe);else R.texture.mipmaps.length>0?Je(T.__webglFramebuffer[0],R,0):Je(T.__webglFramebuffer,R,0);else if(J){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=i.createRenderbuffer(),vt(T.__webglDepthbuffer[fe],R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Te)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),vt(T.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oi(R,T,J){let fe=n.get(R);T!==void 0&&mt(fe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&St(R)}function Dt(R){let T=R.texture,J=n.get(R),fe=n.get(T);R.addEventListener("dispose",H),I(R);let ae=R.textures,Te=R.isWebGLCubeRenderTarget===!0,Ae=ae.length>1;if(Ae||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=T.version,a.memory.textures++),Te){J.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){J.__webglFramebuffer[Q]=[];for(let se=0;se<T.mipmaps.length;se++)J.__webglFramebuffer[Q][se]=i.createFramebuffer()}else J.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)J.__webglFramebuffer[Q]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let Q=0,se=ae.length;Q<se;Q++){let be=n.get(ae[Q]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Se(R)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Q=0;Q<ae.length;Q++){let se=ae[Q];J.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Q]);let be=s.convert(se.format,se.colorSpace),F=s.convert(se.type),le=M(se.internalFormat,be,F,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),re=ut(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,le,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,J.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(J.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),tt(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)mt(J.__webglFramebuffer[Q][se],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,se);else mt(J.__webglFramebuffer[Q],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(T)?A(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let Q=0,se=ae.length;Q<se;Q++){let be=ae[Q],F=n.get(be),le=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,F.__webglTexture),tt(le,be),mt(J.__webglFramebuffer,R,be,i.COLOR_ATTACHMENT0+Q,le,0),S(be)&&A(le)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,fe.__webglTexture),tt(Q,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)mt(J.__webglFramebuffer[se],R,T,i.COLOR_ATTACHMENT0,Q,se);else mt(J.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,Q,0);S(T)?A(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&St(R)}function q(R){let T=R.textures;for(let J=0,fe=T.length;J<fe;J++){let ae=T[J];if(S(ae)&&ae.mipmapsAutoUpdate===!0){let Te=g(R),Ae=n.get(ae).__webglTexture;t.bindTexture(Te,Ae),A(Te),t.unbindTexture()}}}let It=[];function et(R){if(R.samples>0){if(Se(R)===!1){let T=R.textures,J=R.width,fe=R.height,ae=i.COLOR_BUFFER_BIT,Te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(R),Q=T.length>1;if(Q)for(let be=0;be<T.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let be=0;be<T.length;be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let F=n.get(T[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,J,fe,0,0,J,fe,ae,i.NEAREST),l===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+be),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&It.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let be=0;be<T.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let F=n.get(T[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ut(R){return Math.min(r.maxSamples,R.samples)}function Se(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(R){let T=a.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Re(R,T){let J=R.colorSpace,fe=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==hr&&J!==dn&&(bt.getTransfer(J)===Vt?(fe!==fn||ae!==jt)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",J)),T}function Pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=V,this.getTextureUnits=D,this.setTextureUnits=W,this.setTexture2D=oe,this.setTexture2DArray=he,this.setTexture3D=ve,this.setTextureCube=ue,this.rebindTextures=oi,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Se,this.dispose=w}function sy(i,e){function t(n,r=dn){let s,a=bt.getTransfer(r);if(n===jt)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tu)return i.BYTE;if(n===bu)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Ru)return i.RGB;if(n===fn)return i.RGBA;if(n===ur)return i.DEPTH_COMPONENT;if(n===Bn)return i.DEPTH_STENCIL;if(n===Pu)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===Ir)return i.RG;if(n===El)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Ua||n===Ba||n===Na||n===Fa)if(a===Vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Rl||n===Pl||n===Dl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Ul||n===Bl||n===Nl||n===Oa||n===Fl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Il||n===Ll)return a===Vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ul)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return s.COMPRESSED_R11_EAC;if(n===Nl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return s.COMPRESSED_RG11_EAC;if(n===Fl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===zl||n===kl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===Yl||n===ql||n===Zl||n===Ql||n===Kl||n===Jl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ol)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===$l||n===ec)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===jl)return a===Vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===ic||n===za||n===nc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===tc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:ay,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends Yi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,v=null,x=typeof XRWebGLBinding<"u",p=new Ku,m={},_=t.getContextAttributes(),S=null,A=null,g=[],M=[],y=new qe,b=null,I=null,L=new ki;L.viewport=new Zt;let U=new ki;U.viewport=new Zt;let H=[L,U],z=new vl,C=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=g[Z];return oe===void 0&&(oe=new Bs,g[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=g[Z];return oe===void 0&&(oe=new Bs,g[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=g[Z];return oe===void 0&&(oe=new Bs,g[Z]=oe),oe.getHandSpace()};function G(Z){let oe=M.indexOf(Z.inputSource);if(oe===-1)return;let he=g[oe];he!==void 0&&(he.update(Z.inputSource,Z.frame,c||a),he.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",N);for(let Z=0;Z<g.length;Z++){let oe=M[Z];oe!==null&&(M[Z]=null,g[Z].disconnect(oe))}C=null,w=null,p.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(S),d=null,f=null,h=null,r=null,A=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",k),r.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,ve=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=_.stencil?Bn:ur,ve=_.stencil?fr:Un);let ze={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ze),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new Ot(f.textureWidth,f.textureHeight,{format:fn,type:jt,depthTexture:new un(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Ot(d.framebufferWidth,d.framebufferHeight,{format:fn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),X.setContext(r),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(Z){for(let oe=0;oe<Z.removed.length;oe++){let he=Z.removed[oe],ve=M.indexOf(he);ve>=0&&(M[ve]=null,g[ve].disconnect(he))}for(let oe=0;oe<Z.added.length;oe++){let he=Z.added[oe],ve=M.indexOf(he);if(ve===-1){for(let ze=0;ze<g.length;ze++)if(ze>=M.length){M.push(he),ve=ze;break}else if(M[ze]===null){M[ze]=he,ve=ze;break}if(ve===-1)break}let ue=g[ve];ue&&ue.connect(he)}}function B(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let oe=Z.near,he=Z.far;p.texture!==null&&(p.depthNear>0&&(oe=p.depthNear),p.depthFar>0&&(he=p.depthFar)),z.near=U.near=L.near=oe,z.far=U.far=L.far=he,(C!==z.near||w!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),C=z.near,w=z.far),z.layers.mask=Z.layers.mask|6,L.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;let ve=Z.parent,ue=z.cameras;B(z,ve);for(let ze=0;ze<ue.length;ze++)B(ue[ze],ve);z.projectionMatrix.copy(L.projectionMatrix),z.projectionMatrixInverse.copy(L.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),V(Z,z,ve)};function V(Z,oe,he){he===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(he.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Jo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(Z){return m[Z]};let D=null;function W(Z,oe){if(u=oe.getViewerPose(c||a),v=oe,u!==null){let he=u.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let ve=!1;he.length!==z.cameras.length&&(z.cameras.length=0,ve=!0);for(let Be=0;Be<he.length;Be++){let tt=he[Be],We=null;if(d!==null)We=d.getViewport(tt);else{let Et=h.getViewSubImage(f,tt);We=Et.viewport,Be===0&&(e.setRenderTargetTextures(A,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(A))}let Qe=H[Be];Qe===void 0&&(Qe=new ki,Qe.layers.enable(Be),Qe.viewport=new Zt,H[Be]=Qe),Qe.matrix.fromArray(tt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(tt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(We.x,We.y,We.width,We.height),Be===0&&(z.matrix.copy(Qe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ve===!0&&z.cameras.push(Qe)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Be=h.getDepthInformation(he[0]);Be&&Be.isValid&&Be.texture&&p.init(Be,r.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Be=0;Be<he.length;Be++){let tt=he[Be].camera;if(tt){let We=m[tt];We||(We=new Ra,m[tt]=We);let Qe=h.getCameraImage(tt);We.sourceTexture=Qe}}}}for(let he=0;he<g.length;he++){let ve=M[he],ue=g[he];ve!==null&&ue!==void 0&&ue.update(ve,oe,c||a)}D&&D(Z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),v=null}let X=new vd;X.setAnimationLoop(W),this.setAnimationLoop=function(Z){D=Z},this.dispose=function(){}}},ly=new Jt,wd=new ot;wd.set(-1,0,0,0,1,0,0,0,1);function cy(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ou(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,_,S,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,A)):m.isMeshMatcapMaterial?(s(p,m),v(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ei&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ei&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),S=_.envMap,A=_.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(A)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ei&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function uy(i,e,t,n){let r={},s={};function a(_,S){let A=S.program;n.uniformBlockBinding(_,A,r[_.id])}function o(_,S){let A=r[_.id];A===void 0&&(v(_),A=l(_),r[_.id]=A,_.addEventListener("dispose",p));let g=S.program;n.updateUBOMapping(_,g);let M=e.render.frame;s[_.id]!==M&&(c(_),s[_.id]=M)}function l(_){let S=i.createBuffer(),A=_.__size,g=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,g),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=r[_.id],A=_.uniforms,g=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,y=A.length;M<y;M++){let b=A[M];if(Array.isArray(b))for(let I=0,L=b.length;I<L;I++)u(b[I],M,I,g);else u(b,M,0,g)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,S,A,g){if(f(_,S,A,g)===!0){let M=_.__offset,y=_.value;if(Array.isArray(y)){let b=0;for(let I=0;I<y.length;I++){let L=y[I],U=x(L,!0);h(L,_.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function h(_,S,A){typeof _=="number"||typeof _=="boolean"?S[A]=_:_.isMatrix3?(S[A]=_.elements[0],S[A+1]=_.elements[1],S[A+2]=_.elements[2],S[A+3]=0,S[A+4]=_.elements[3],S[A+5]=_.elements[4],S[A+6]=_.elements[5],S[A+7]=0,S[A+8]=_.elements[6],S[A+9]=_.elements[7],S[A+10]=_.elements[8],S[A+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-A),A):_.toArray(S,A)}function f(_,S,A,g){let M=_.value,y=S+"_"+A;if(Array.isArray(M)){g[y]===void 0&&(g[y]=[]);let b=g[y],I=!1;for(let L=0;L<M.length;L++)d(M[L],b,L)===!0&&(I=!0);return I}return d(M,g,y)}function d(_,S,A){if(S[A]===void 0)return typeof _=="number"||typeof _=="boolean"?S[A]=_:ArrayBuffer.isView(_)?S[A]=_.slice():S[A]=_.clone(),!0;{let g=S[A];if(typeof _=="number"||typeof _=="boolean"){if(g!==_)return S[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(g.equals(_)===!1)return g.copy(_),!0}}return!1}function v(_){let S=_.uniforms,A=0,g=16;for(let y=0,b=S.length;y<b;y++){let I=Array.isArray(S[y])?S[y]:[S[y]];for(let L=0,U=I.length;L<U;L++){let H=I[L],z=Array.isArray(H.value)?H.value:[H.value],C=Array.isArray(S[y])||Array.isArray(H.value),w=A;for(let k=0,N=z.length;k<N;k++){let B=z[k],V=x(B,C),D=A%g,W=D%V.boundary,X=D+W;A+=W,X!==0&&g-X<V.storage&&(A+=g-X),k===0&&(w=A),A+=V.storage}let G=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new G((A-w)/Float32Array.BYTES_PER_ELEMENT),H.__offset=w}}let M=A%g;return M>0&&(A+=g-M),_.__size=A,_.__cache={},this}function x(_,S){let A={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(A.boundary=4,A.storage=4):_.isVector2?(A.boundary=8,A.storage=8):_.isVector3||_.isColor?(A.boundary=16,A.storage=12):_.isVector4?(A.boundary=16,A.storage=16):_.isMatrix3?(A.boundary=16,A.storage=48):_.isMatrix4?(A.boundary=16,A.storage=64):_.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(A.boundary=16,A.storage=_.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(_){let S=_.target;S.removeEventListener("dispose",p),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function m(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:m}}var hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function fy(){return Qn===null&&(Qn=new Fs(hy,16,16,Ir,tn),Qn.name="DFG_LUT",Qn.minFilter=gi,Qn.magFilter=gi,Qn.wrapS=Vn,Qn.wrapT=Vn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var oc=class{constructor(e={}){let{canvas:t=Gf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=jt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let x=d,p=new Set([wl,El,bl]),m=new Set([jt,Un,Ys,fr,Ml,Tl]),_=new Uint32Array(4),S=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},g=null,M=null,y=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,U=!1,H=null,z=null,C=null,w=null;this._outputColorSpace=Tt;let G=0,k=0,N=null,B=-1,V=null,D=new Zt,W=new Zt,X=null,Z=new Mt(0),oe=0,he=t.width,ve=t.height,ue=1,ze=null,lt=null,Be=new Zt(0,0,he,ve),tt=new Zt(0,0,he,ve),We=!1,Qe=new es,Et=new nl,$e=!1,rt=!1,mt=new Jt,vt=new ee,Je=new Zt,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oi=!1;function Dt(){return N===null?ue:1}let q=n;function It(E,Y){return t.getContext(E,Y)}let et,ut,Se,wt,Re,Pe,R,T,J,fe,ae,Te,Ae,Q,se,be,F,le,re,_e,ge,ye,De;try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Me,!1),q===null){let Y="webgl2";if(q=It(Y,E),q===null)throw It(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(E){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),at("WebGLRenderer: "+E.message),E}function Xe(){et=new Mx(q),et.init(),ge=new sy(q,et),ut=new fx(q,et,e,ge),Se=new ny(q,et),ut.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),z=q.createFramebuffer(),C=q.createFramebuffer(),w=q.createFramebuffer(),wt=new Ex(q),Re=new V_,Pe=new ry(q,et,Se,Re,ut,ge,wt),R=new Ax(L),T=new Cg(q),ye=new ux(q,T),J=new Tx(q,T,wt,ye),fe=new Cx(q,J,T,ye,wt),le=new wx(q,ut,Pe),se=new dx(Re),ae=new H_(L,R,et,ut,ye,se),Te=new cy(L,Re),Ae=new X_,Q=new J_(et),F=new cx(L,R,Se,fe,v,l),be=new iy(L,fe,ut),De=new uy(q,wt,ut,Se),re=new hx(q,et,wt),_e=new bx(q,et,wt),wt.programs=ae.programs,L.capabilities=ut,L.extensions=et,L.properties=Re,L.renderLists=Ae,L.shadowMap=be,L.state=Se,L.info=wt}x!==jt&&(I=new Px(x,t.width,t.height,o,r,s));let pe=new Ju(L,q);this.xr=pe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(E){E!==void 0&&(ue=E,this.setSize(he,ve,!1))},this.getSize=function(E){return E.set(he,ve)},this.setSize=function(E,Y,te=!0){if(pe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}he=E,ve=Y,t.width=Math.floor(E*ue),t.height=Math.floor(Y*ue),te===!0&&(t.style.width=E+"px",t.style.height=Y+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(he*ue,ve*ue).floor()},this.setDrawingBufferSize=function(E,Y,te){he=E,ve=Y,ue=te,t.width=Math.floor(E*te),t.height=Math.floor(Y*te),this.setViewport(0,0,E,Y)},this.setEffects=function(E){if(x===jt){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Y=0;Y<E.length;Y++)if(E[Y].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(Be)},this.setViewport=function(E,Y,te,j){E.isVector4?Be.set(E.x,E.y,E.z,E.w):Be.set(E,Y,te,j),Se.viewport(D.copy(Be).multiplyScalar(Dt()).round())},this.getScissor=function(E){return E.copy(tt)},this.setScissor=function(E,Y,te,j){E.isVector4?tt.set(E.x,E.y,E.z,E.w):tt.set(E,Y,te,j),Se.scissor(W.copy(tt).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(E){Se.setScissorTest(We=E)},this.setOpaqueSort=function(E){ze=E},this.setTransparentSort=function(E){lt=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,te=!0){let j=0;if(E){let $=!1;if(N!==null){let we=N.texture.format;$=p.has(we)}if($){let we=N.texture.type,Ne=m.has(we),Ee=F.getClearColor(),Le=F.getClearAlpha(),He=Ee.r,st=Ee.g,xt=Ee.b;Ne?(_[0]=He,_[1]=st,_[2]=xt,_[3]=Le,q.clearBufferuiv(q.COLOR,0,_)):(S[0]=He,S[1]=st,S[2]=xt,S[3]=Le,q.clearBufferiv(q.COLOR,0,S))}else j|=q.COLOR_BUFFER_BIT}Y&&(j|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),H=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),F.dispose(),Ae.dispose(),Q.dispose(),Pe.dispose(),Re.dispose(),R.dispose(),fe.dispose(),J.dispose(),ye.dispose(),De.dispose(),ae.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",rn),pe.removeEventListener("sessionend",zi),Ri.stop()};function Fe(E){E.preventDefault(),Nu("WebGLRenderer: Context Lost."),U=!0}function je(){Nu("WebGLRenderer: Context Restored."),U=!1;let E=wt.autoReset,Y=be.enabled,te=be.autoUpdate,j=be.needsUpdate,$=be.type;Xe(),wt.autoReset=E,be.enabled=Y,be.autoUpdate=te,be.needsUpdate=j,be.type=$}function Me(E){at("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ke(E){let Y=E.target;Y.removeEventListener("dispose",Ke),$t(Y)}function $t(E){ei(E),Re.remove(E)}function ei(E){let Y=Re.get(E).programs;Y!==void 0&&(Y.forEach(function(te){ae.releaseProgram(te)}),E.isShaderMaterial&&ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,te,j,$,we){Y===null&&(Y=St);let Ne=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ee=ms(E,Y,te,j,$);Se.setMaterial(j,Ne);let Le=te.index,He=1;if(j.wireframe===!0){if(Le=J.getWireframeAttribute(te),Le===void 0)return;He=2}let st=te.drawRange,xt=te.attributes.position,Oe=st.start*He,ht=(st.start+st.count)*He;we!==null&&(Oe=Math.max(Oe,we.start*He),ht=Math.min(ht,(we.start+we.count)*He)),Le!==null?(Oe=Math.max(Oe,0),ht=Math.min(ht,Le.count)):xt!=null&&(Oe=Math.max(Oe,0),ht=Math.min(ht,xt.count));let ti=ht-Oe;if(ti<0||ti===1/0)return;ye.setup($,j,Ee,te,Le);let Ft,Gt=re;if(Le!==null&&(Ft=T.get(Le),Gt=_e,Gt.setIndex(Ft)),$.isMesh)j.wireframe===!0?(Se.setLineWidth(j.wireframeLinewidth*Dt()),Gt.setMode(q.LINES)):Gt.setMode(q.TRIANGLES);else if($.isLine){let Si=j.linewidth;Si===void 0&&(Si=1),Se.setLineWidth(Si*Dt()),$.isLineSegments?Gt.setMode(q.LINES):$.isLineLoop?Gt.setMode(q.LINE_LOOP):Gt.setMode(q.LINE_STRIP)}else $.isPoints?Gt.setMode(q.POINTS):$.isSprite&&Gt.setMode(q.TRIANGLES);if($.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Gt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Si=$._multiDrawStarts,ke=$._multiDrawCounts,Pi=$._multiDrawCount,At=Le?T.get(Le).bytesPerElement:1,wn=Re.get(j).currentProgram.getUniforms();for(let Bi=0;Bi<Pi;Bi++)wn.setValue(q,"_gl_DrawID",Bi),Gt.render(Si[Bi]/At,ke[Bi])}else if($.isInstancedMesh)Gt.renderInstances(Oe,ti,$.count);else if(te.isInstancedBufferGeometry){let Si=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ke=Math.min(te.instanceCount,Si);Gt.renderInstances(Oe,ti,ke)}else Gt.render(Oe,ti)};function ui(E,Y,te,j){H!==null&&E.isNodeMaterial&&H.setObject(j,E),$e===!0&&se.setState(E,te,!1),E.transparent===!0&&E.side===si&&E.forceSinglePass===!1?(E.side=Ei,E.needsUpdate=!0,ji(E,Y,j),E.side=Yn,E.needsUpdate=!0,ji(E,Y,j),E.side=si):ji(E,Y,j)}this.compile=function(E,Y,te=null){te===null&&(te=E),H!==null&&H.renderStart(E,Y,te),M=Q.get(te),M.init(Y),b.push(M),te.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),E!==te&&E.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,$e=se.init(this.clippingPlanes,rt),$e===!0&&se.setGlobalState(this.clippingPlanes,Y),H!==null&&be.render(M.state.shadowsArray,te,Y);let j=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let we=$.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){let Ee=we[Ne];ui(Ee,te,Y,$),j.add(Ee)}else ui(we,te,Y,$),j.add(we)}),M=b.pop(),H!==null&&H.renderEnd(),j},this.compileAsync=function(E,Y,te=null){let j=this.compile(E,Y,te);return new Promise($=>{function we(){if(j.forEach(function(Ne){let Le=Re.get(Ne).currentProgram;(Le===void 0||Le.isReady())&&j.delete(Ne)}),j.size===0){$(E);return}setTimeout(we,10)}et.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let li=null;function Gn(E){li&&li(E)}function rn(){Ri.stop()}function zi(){Ri.start()}let Ri=new vd;Ri.setAnimationLoop(Gn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(E){li=E,pe.setAnimationLoop(E),E===null?Ri.stop():Ri.start()},pe.addEventListener("sessionstart",rn),pe.addEventListener("sessionend",zi),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(E,Y);let te=pe.enabled===!0&&pe.isPresenting===!0,j=I!==null&&(N===null||te)&&I.begin(L,N);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(Y),Y=pe.getCamera()),E.isScene===!0&&E.onBeforeRender(L,E,Y,N),M=Q.get(E,b.length),M.init(Y),M.state.textureUnits=Pe.getTextureUnits(),b.push(M),mt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Et.setFromArrayCamera(Y):Qe.setFromProjectionMatrix(mt,Sn,Y.reversedDepth),rt=this.localClippingEnabled,$e=se.init(this.clippingPlanes,rt),g=Ae.get(E,y.length),g.init(),y.push(g),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ne=L.xr.getDepthSensingMesh();Ne!==null&&an(Ne,Y,-1/0,L.sortObjects)}an(E,Y,0,L.sortObjects),g.finish(),H!==null&&H.updateLights(M.state.lightsArray),L.sortObjects===!0&&g.sort(ze,lt),oi=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,oi&&F.addToRenderList(g,E),this.info.autoReset===!0&&this.info.reset(),$e===!0&&se.beginShadows();let $=M.state.shadowsArray;if(be.render($,E,Y),$e===!0&&se.endShadows(),(j&&I.hasRenderPass())===!1){let Ne=g.opaque,Ee=g.transmissive;if(M.setupLights(),Y.isArrayCamera){let Le=Y.cameras;if(Ee.length>0)for(let He=0,st=Le.length;He<st;He++){let xt=Le[He];ps(Ne,Ee,E,xt)}oi&&F.render(E);for(let He=0,st=Le.length;He<st;He++){let xt=Le[He];ir(g,E,xt,xt.viewport)}}else Ee.length>0&&ps(Ne,Ee,E,Y),oi&&F.render(E),ir(g,E,Y)}N!==null&&k===0&&(Pe.updateMultisampleRenderTarget(N),Pe.updateRenderTargetMipmap(N)),j&&I.end(L),E.isScene===!0&&E.onAfterRender(L,E,Y),ye.resetDefaultState(),B=-1,V=null,b.pop(),b.length>0?(M=b[b.length-1],Pe.setTextureUnits(M.state.textureUnits),$e===!0&&se.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?g=y[y.length-1]:g=null,H!==null&&H.renderEnd()};function an(E,Y,te,j){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)te=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Ne=Y.isArrayCamera?Et:Qe;if(!E.frustumCulled||E.intersectsFrustum(Ne)){j&&Je.setFromMatrixPosition(E.matrixWorld).applyMatrix4(mt);let Ee=fe.update(E),Le=E.material;Le.visible&&g.push(E,Ee,Le,te,Je.z,null,Y)}}else if(E.isMesh||E.isLine||E.isPoints){let Ne=Y.isArrayCamera?Et:Qe;if(!E.frustumCulled||E.intersectsFrustum(Ne)){let Ee=fe.update(E),Le=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Je.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Je.copy(Ee.boundingSphere.center)),Je.applyMatrix4(E.matrixWorld).applyMatrix4(mt)),Array.isArray(Le)){let He=Ee.groups;for(let st=0,xt=He.length;st<xt;st++){let Oe=He[st],ht=Le[Oe.materialIndex];ht&&ht.visible&&g.push(E,Ee,ht,te,Je.z,Oe,Y)}}else Le.visible&&g.push(E,Ee,Le,te,Je.z,null,Y)}}}let we=E.children;for(let Ne=0,Ee=we.length;Ne<Ee;Ne++)an(we[Ne],Y,te,j)}function ir(E,Y,te,j){let{opaque:$,transmissive:we,transparent:Ne}=E;M.setupLightsView(te),$e===!0&&se.setGlobalState(L.clippingPlanes,te),j&&Se.viewport(D.copy(j)),$.length>0&&hi($,Y,te),we.length>0&&hi(we,Y,te),Ne.length>0&&hi(Ne,Y,te),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ps(E,Y,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){let Oe=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new Ot(1,1,{generateMipmaps:!0,type:Oe?tn:jt,minFilter:Ln,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let we=M.state.transmissionRenderTarget[j.id],Ne=j.viewport||D;we.setSize(Ne.z*L.transmissionResolutionScale,Ne.w*L.transmissionResolutionScale);let Ee=L.getRenderTarget(),Le=L.getActiveCubeFace(),He=L.getActiveMipmapLevel();L.setRenderTarget(we),L.getClearColor(Z),oe=L.getClearAlpha(),oe<1&&L.setClearColor(16777215,.5),L.clear(),oi&&F.render(te);let st=L.toneMapping;L.toneMapping=qn;let xt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),$e===!0&&se.setGlobalState(L.clippingPlanes,j),hi(E,te,j),Pe.updateMultisampleRenderTarget(we),Pe.updateRenderTargetMipmap(we),et.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ht=0,ti=Y.length;ht<ti;ht++){let Ft=Y[ht],{object:Gt,geometry:Si,material:ke,group:Pi}=Ft;if(ke.side===si&&Gt.layers.test(j.layers)){let At=ke.side;ke.side=Ei,ke.needsUpdate=!0,ni(Gt,te,j,Si,ke,Pi),ke.side=At,ke.needsUpdate=!0,Oe=!0}}Oe===!0&&(Pe.updateMultisampleRenderTarget(we),Pe.updateRenderTargetMipmap(we))}L.setRenderTarget(Ee,Le,He),L.setClearColor(Z,oe),xt!==void 0&&(j.viewport=xt),L.toneMapping=st}function hi(E,Y,te){let j=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,we=E.length;$<we;$++){let Ne=E[$],{object:Ee,geometry:Le,group:He}=Ne,st=Ne.material;st.allowOverride===!0&&j!==null&&(st=j),Ee.layers.test(te.layers)&&ni(Ee,Y,te,Le,st,He)}}function ni(E,Y,te,j,$,we){H!==null&&$.isNodeMaterial&&H.setObject(E,$),E.onBeforeRender(L,Y,te,j,$,we),E.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(L,Y,te,j,E,we),$.transparent===!0&&$.side===si&&$.forceSinglePass===!1?($.side=Ei,$.needsUpdate=!0,L.renderBufferDirect(te,Y,j,$,E,we),$.side=Yn,$.needsUpdate=!0,L.renderBufferDirect(te,Y,j,$,E,we),$.side=si):L.renderBufferDirect(te,Y,j,$,E,we),E.onAfterRender(L,Y,te,j,$,we)}function di(E){let Y=0;for(let te of E)te.texture!==null&&Y++;return Y}function ji(E,Y,te){Y.isScene!==!0&&(Y=St);let j=Re.get(E),$=M.state.lights,we=M.state.shadowsArray,Ne=$.state.version,Ee=ae.getParameters(E,$.state,we,Y,te,M.state.lightProbeGridArray),Le=ae.getProgramCacheKey(Ee),He=j.programs;j.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Y.environment:null,j.fog=Y.fog;let st=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;j.envMap=R.get(E.envMap||j.environment,st),j.envMapRotation=j.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",Ke),He=new Map,j.programs=He,j.programVariants=new Map);let xt=He.get(Le);if(xt!==void 0){if(j.currentProgram===xt&&j.lightsStateVersion===Ne)return go(E,Ee),xt}else Ee.uniforms=ae.getUniforms(E),H!==null&&E.isNodeMaterial&&H.build(E,te,Ee),E.onBeforeCompile(Ee,L),xt=ae.acquireProgram(Ee,Le),He.set(Le,xt),j.uniforms=Ee.uniforms;let Oe=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=se.uniform),go(E,Ee),j.needsLights=gs(E),j.lightsStateVersion=Ne,j.needsLights&&(Oe.ambientLightColor.value=$.state.ambient,Oe.lightProbe.value=$.state.probe,Oe.sunLights.value=$.state.sun,Oe.sunLightShadows.value=$.state.sunShadow,Oe.directionalLights.value=$.state.directional,Oe.directionalLightShadows.value=$.state.directionalShadow,Oe.spotLights.value=$.state.spot,Oe.spotLightShadows.value=$.state.spotShadow,Oe.rectAreaLights.value=$.state.rectArea,Oe.ltc_1.value=$.state.rectAreaLTC1,Oe.ltc_2.value=$.state.rectAreaLTC2,Oe.pointLights.value=$.state.point,Oe.pointLightShadows.value=$.state.pointShadow,Oe.hemisphereLights.value=$.state.hemi,Oe.sunShadowMatrix.value=$.state.sunShadowMatrix,Oe.sunShadowCascade.value=$.state.sunShadowCascade,Oe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Oe.spotLightMatrix.value=$.state.spotLightMatrix,Oe.spotLightMap.value=$.state.spotLightMap,Oe.pointShadowMatrix.value=$.state.pointShadowMatrix),j.numLightProbeGrids=di(M.state.lightProbeGridArray),j.currentProgram=xt,j.uniformsList=null,xt}function nr(E,Y,te,j,$){let we=Re.get(E),Ne=we.currentProgram.id+","+j+","+$,Ee=we.programVariants.get(Ne);return Ee===void 0?(Ee=ji(E,Y,te),we.programVariants.set(Ne,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=j,we.toneMapping=$),Ee}function qr(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=qs.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function go(E,Y){let te=Re.get(E);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function ms(E,Y,te,j,$){Y.isScene!==!0&&(Y=St),Pe.resetTextureUnits();let we=Y.fog,Ne=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?Y.environment:null,Ee=N===null?L.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:bt.workingColorSpace,Le=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,He=R.get(j.envMap||Ne,Le),st=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,xt=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Oe=!!te.morphAttributes.position,ht=!!te.morphAttributes.normal,ti=!!te.morphAttributes.color,Ft=qn;j.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ft=L.toneMapping);let Gt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Si=Gt!==void 0?Gt.length:0,ke=Re.get(j),Pi=M.state.lights;if($e===!0&&(rt===!0||E!==V)){let ii=E===V&&j.id===B;se.setState(j,E,ii)}let At=!1,wn=!1;j.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Pi.state.version||$.isBatchedMesh&&ke.batching===!1||!$.isBatchedMesh&&ke.batching===!0||$.isBatchedMesh&&ke.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ke.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ke.instancing===!1||!$.isInstancedMesh&&ke.instancing===!0||$.isSkinnedMesh&&ke.skinning===!1||!$.isSkinnedMesh&&ke.skinning===!0||$.isInstancedMesh&&ke.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ke.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ke.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ke.instancingMorph===!1&&$.morphTexture!==null||ke.envMap!==He||j.fog===!0&&ke.fog!==we||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==se.numPlanes||ke.numIntersection!==se.numIntersection)||ke.vertexAlphas!==st||ke.vertexTangents!==xt||ke.morphTargets!==Oe||ke.morphNormals!==ht||ke.morphColors!==ti||ke.morphTargetsCount!==Si||ke.numLightProbeGrids!==di(M.state.lightProbeGridArray)?At=!0:(ke.outputColorSpace!==Ee||ke.toneMapping!==Ft)&&(wn=!0):(At=!0,ke.__version=j.version);let Bi=ke.currentProgram;(At===!0||wn===!0)&&(Bi=wn===!0?nr(j,Y,$,Ee,Ft):ji(j,Y,$),H&&j.isNodeMaterial&&H.onUpdateProgram(j,Bi,ke));let Zr=!1,xn=!1,Ni=!1,_t=Bi.getUniforms(),Ai=ke.uniforms;if(Se.useProgram(Bi.program)&&(Zr=!0,xn=!0,Ni=!0),j.id!==B&&(B=j.id,xn=!0),Zr||V!==E){Se.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_t.setValue(q,"projectionMatrix",E.projectionMatrix),_t.setValue(q,"viewMatrix",E.matrixWorldInverse);let pi=_t.map.cameraPosition;pi!==void 0&&pi.setValue(q,vt.setFromMatrixPosition(E.matrixWorld)),ut.logarithmicDepthBuffer&&_t.setValue(q,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_t.setValue(q,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,xn=!0,Ni=!0)}if(ke.needsLights&&(Pi.state.sunShadowMap.length>0&&_t.setValue(q,"sunShadowMap",Pi.state.sunShadowMap,Pe),Pi.state.directionalShadowMap.length>0&&_t.setValue(q,"directionalShadowMap",Pi.state.directionalShadowMap,Pe),Pi.state.spotShadowMap.length>0&&_t.setValue(q,"spotShadowMap",Pi.state.spotShadowMap,Pe),Pi.state.pointShadowMap.length>0&&_t.setValue(q,"pointShadowMap",Pi.state.pointShadowMap,Pe)),$.isSkinnedMesh){_t.setOptional(q,$,"bindMatrix"),_t.setOptional(q,$,"bindMatrixInverse");let ii=$.skeleton;ii&&(ii.boneTexture===null&&ii.computeBoneTexture(),_t.setValue(q,"boneTexture",ii.boneTexture,Pe))}$.isBatchedMesh&&(_t.setOptional(q,$,"batchingTexture"),_t.setValue(q,"batchingTexture",$._matricesTexture,Pe),_t.setOptional(q,$,"batchingIdTexture"),_t.setValue(q,"batchingIdTexture",$._indirectTexture,Pe),_t.setOptional(q,$,"batchingColorTexture"),$._colorsTexture!==null&&_t.setValue(q,"batchingColorTexture",$._colorsTexture,Pe));let sn=te.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&le.update($,te,Bi),(xn||ke.receiveShadow!==$.receiveShadow)&&(ke.receiveShadow=$.receiveShadow,_t.setValue(q,"receiveShadow",$.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&Y.environment!==null&&(Ai.envMapIntensity.value=Y.environmentIntensity),Ai.dfgLUT!==void 0&&(Ai.dfgLUT.value=fy()),xn){if(_t.setValue(q,"toneMappingExposure",L.toneMappingExposure),ke.needsLights&&vo(Ai,Ni),we&&j.fog===!0&&Te.refreshFogUniforms(Ai,we),Te.refreshMaterialUniforms(Ai,j,ue,ve,M.state.transmissionRenderTarget[E.id]),ke.needsLights&&ke.numLightProbeGrids>0){let ii=A,pi=0;for(let _n of M.state.lightProbeGridArray)_n.texture!==null&&(ii.textures[pi]=_n.texture,ii.min[pi]=_n.boundingBox.min,ii.max[pi]=_n.boundingBox.max,ii.resolution[pi]=_n.resolution,pi++);for(let _n in ii)ii[_n].length=pi;Ai.probesSH.value=ii.textures,Ai.probesMin.value=ii.min,Ai.probesMax.value=ii.max,Ai.probesResolution.value=ii.resolution}qs.upload(q,qr(ke),Ai,Pe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(qs.upload(q,qr(ke),Ai,Pe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_t.setValue(q,"center",$.center),_t.setValue(q,"modelViewMatrix",$.modelViewMatrix),_t.setValue(q,"normalMatrix",$.normalMatrix),_t.setValue(q,"modelMatrix",$.matrixWorld),j.uniformsGroups!==void 0){let ii=j.uniformsGroups;for(let pi=0,_n=ii.length;pi<_n;pi++){let da=ii[pi];De.update(da,Bi),De.bind(da,Bi)}}return Bi}function vo(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.sunLights.needsUpdate=Y,E.sunLightShadows.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function gs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(E,Y,te){let j=Re.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Re.get(E.texture).__webglTexture=Y,Re.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:te,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let te=Re.get(E);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,te=0){N=E,G=Y,k=te;let j=null,$=!1,we=!1;if(E){let Ee=Re.get(E);if(Ee.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(q.FRAMEBUFFER,Ee.__webglFramebuffer),D.copy(E.viewport),W.copy(E.scissor),X=E.scissorTest,Se.viewport(D),Se.scissor(W),Se.setScissorTest(X),B=-1;return}else if(Ee.__webglFramebuffer===void 0)Pe.setupRenderTarget(E);else if(Ee.__hasExternalTextures)Pe.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let st=E.depthTexture;if(Ee.__boundDepthTexture!==st){if(st!==null&&Re.has(st)&&(E.width!==st.image.width||E.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(E)}}let Le=E.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(we=!0);let He=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[Y])?j=He[Y][te]:j=He[Y],$=!0):E.samples>0&&Pe.useMultisampledRTT(E)===!1?j=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?j=He[te]:j=He,D.copy(E.viewport),W.copy(E.scissor),X=E.scissorTest}else D.copy(Be).multiplyScalar(ue).floor(),W.copy(tt).multiplyScalar(ue).floor(),X=We;if(te!==0&&(j=z),Se.bindFramebuffer(q.FRAMEBUFFER,j)&&Se.drawBuffers(E,j),Se.viewport(D),Se.scissor(W),Se.setScissorTest(X),$){let Ee=Re.get(E.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ee.__webglTexture,te)}else if(we){let Ee=Y;for(let Le=0;Le<E.textures.length;Le++){let He=Re.get(E.textures[Le]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Le,He.__webglTexture,te,Ee)}}else if(E!==null&&te!==0){let Ee=Re.get(E.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ee.__webglTexture,te)}B=-1};function xo(E){let Y=Re.get(E);return(Y.__readFormat!==E.format||Y.__readType!==E.type)&&(Y.__readFormat=E.format,Y.__readType=E.type,Y.__formatReadable=ut.textureFormatReadable(E.format),Y.__typeReadable=ut.textureTypeReadable(E.type)),Y}this.readRenderTargetPixels=function(E,Y,te,j,$,we,Ne,Ee=0){if(!(E&&E.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne],Array.isArray(Le)&&(Le=Le[0])),Le){Se.bindFramebuffer(q.FRAMEBUFFER,Le);try{let He=E.textures[Ee],st=He.format,xt=He.type;E.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ee);let Oe=xo(He);if(Oe.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-j&&te>=0&&te<=E.height-$&&q.readPixels(Y,te,j,$,ge.convert(st),ge.convert(xt),we)}finally{let He=N!==null?Re.get(N).__webglFramebuffer:null;Se.bindFramebuffer(q.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,Y,te,j,$,we,Ne,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne],Array.isArray(Le)&&(Le=Le[0])),Le)if(Y>=0&&Y<=E.width-j&&te>=0&&te<=E.height-$){Se.bindFramebuffer(q.FRAMEBUFFER,Le);let He=E.textures[Ee],st=He.format,xt=He.type;E.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ee);let Oe=xo(He);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ht),q.bufferData(q.PIXEL_PACK_BUFFER,we.byteLength,q.STREAM_READ),q.readPixels(Y,te,j,$,ge.convert(st),ge.convert(xt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let ti=N!==null?Re.get(N).__webglFramebuffer:null;Se.bindFramebuffer(q.FRAMEBUFFER,ti);let Ft=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Vf(q,Ft,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ht),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,we),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(ht),q.deleteSync(Ft),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,te=0){let j=Math.pow(2,-te),$=Math.floor(E.image.width*j),we=Math.floor(E.image.height*j),Ne=Y!==null?Y.x:0,Ee=Y!==null?Y.y:0;Pe.setTexture2D(E,0),q.copyTexSubImage2D(q.TEXTURE_2D,te,0,0,Ne,Ee,$,we),Se.unbindTexture()},this.copyTextureToTexture=function(E,Y,te=null,j=null,$=0,we=0){let Ne,Ee,Le,He,st,xt,Oe,ht,ti,Ft=E.isCompressedTexture?E.mipmaps[we]:E.image;if(te!==null)Ne=te.max.x-te.min.x,Ee=te.max.y-te.min.y,Le=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,st=te.min.y,xt=te.isBox3?te.min.z:0;else{let _t=Math.pow(2,-$);Ne=Math.floor(Ft.width*_t),Ee=Math.floor(Ft.height*_t),E.isDataArrayTexture?Le=Ft.depth:E.isData3DTexture?Le=Math.floor(Ft.depth*_t):Le=1,He=0,st=0,xt=0}j!==null?(Oe=j.x,ht=j.y,ti=j.z):(Oe=0,ht=0,ti=0);let Gt=ge.convert(Y.format),Si=ge.convert(Y.type),ke;Y.isData3DTexture?(Pe.setTexture3D(Y,0),ke=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Pe.setTexture2DArray(Y,0),ke=q.TEXTURE_2D_ARRAY):(Pe.setTexture2D(Y,0),ke=q.TEXTURE_2D),Se.activeTexture(q.TEXTURE0),Se.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),Se.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Se.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);let Pi=Se.getParameter(q.UNPACK_ROW_LENGTH),At=Se.getParameter(q.UNPACK_IMAGE_HEIGHT),wn=Se.getParameter(q.UNPACK_SKIP_PIXELS),Bi=Se.getParameter(q.UNPACK_SKIP_ROWS),Zr=Se.getParameter(q.UNPACK_SKIP_IMAGES);Se.pixelStorei(q.UNPACK_ROW_LENGTH,Ft.width),Se.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ft.height),Se.pixelStorei(q.UNPACK_SKIP_PIXELS,He),Se.pixelStorei(q.UNPACK_SKIP_ROWS,st),Se.pixelStorei(q.UNPACK_SKIP_IMAGES,xt);let xn=E.isDataArrayTexture||E.isData3DTexture,Ni=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let _t=Re.get(E),Ai=Re.get(Y),sn=Re.get(_t.__renderTarget),ii=Re.get(Ai.__renderTarget);Se.bindFramebuffer(q.READ_FRAMEBUFFER,sn.__webglFramebuffer),Se.bindFramebuffer(q.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let pi=0;pi<Le;pi++)xn&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,$,xt+pi),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Re.get(Y).__webglTexture,we,ti+pi)),q.blitFramebuffer(He,st,He+Ne,st+Ee,Oe,ht,Oe+Ne,ht+Ee,q.DEPTH_BUFFER_BIT,q.NEAREST);Se.bindFramebuffer(q.READ_FRAMEBUFFER,null),Se.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||Re.has(E)){let _t=Re.get(E),Ai=Re.get(Y);Se.bindFramebuffer(q.READ_FRAMEBUFFER,C),Se.bindFramebuffer(q.DRAW_FRAMEBUFFER,w);for(let sn=0;sn<Le;sn++)xn?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,_t.__webglTexture,$,xt+sn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,_t.__webglTexture,$),Ni?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ai.__webglTexture,we,ti+sn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ai.__webglTexture,we),$!==0?q.blitFramebuffer(He,st,He+Ne,st+Ee,Oe,ht,Oe+Ne,ht+Ee,q.COLOR_BUFFER_BIT,q.NEAREST):Ni?q.copyTexSubImage3D(ke,we,Oe,ht,ti+sn,He,st,Ne,Ee):q.copyTexSubImage2D(ke,we,Oe,ht,He,st,Ne,Ee);Se.bindFramebuffer(q.READ_FRAMEBUFFER,null),Se.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ni?E.isDataTexture||E.isData3DTexture?q.texSubImage3D(ke,we,Oe,ht,ti,Ne,Ee,Le,Gt,Si,Ft.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(ke,we,Oe,ht,ti,Ne,Ee,Le,Gt,Ft.data):q.texSubImage3D(ke,we,Oe,ht,ti,Ne,Ee,Le,Gt,Si,Ft):E.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,we,Oe,ht,Ne,Ee,Gt,Si,Ft.data):E.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,we,Oe,ht,Ft.width,Ft.height,Gt,Ft.data):q.texSubImage2D(q.TEXTURE_2D,we,Oe,ht,Ne,Ee,Gt,Si,Ft);Se.pixelStorei(q.UNPACK_ROW_LENGTH,Pi),Se.pixelStorei(q.UNPACK_IMAGE_HEIGHT,At),Se.pixelStorei(q.UNPACK_SKIP_PIXELS,wn),Se.pixelStorei(q.UNPACK_SKIP_ROWS,Bi),Se.pixelStorei(q.UNPACK_SKIP_IMAGES,Zr),we===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&q.generateMipmap(ke),Se.unbindTexture()},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&Pe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Pe.setTextureCube(E,0):E.isData3DTexture?Pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Pe.setTexture2DArray(E,0):Pe.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){G=0,k=0,N=null,Se.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Cd=i=>(String(i).match(/\d+/g)||[]).map(Number);function ju(i,e){let t=Cd(i),n=Cd(e);for(let r=0;r<Math.max(t.length,n.length);r++){let s=(t[r]??-1)-(n[r]??-1);if(s)return s}return String(i).localeCompare(String(e))}var Ur=i=>{let e=i*2654435761>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)},Bt=(i,e,t)=>Math.min(t,Math.max(e,i)),pn=(i,e,t)=>{let n=Bt((t-i)/(e-i),0,1);return n*n*(3-2*n)};function Rd(i){let e=m=>Array.isArray(m)?m:[],t=e(i.aree).map((m,_)=>({id:m.id,nome:m.nome,posto:m.posto,i:_,colore:new Mt(m.colore||"#5fe3c8"),funzioni:[]}));t.length||t.push({id:"",nome:"",posto:[0,0],i:0,colore:new Mt("#5fe3c8"),funzioni:[]}),t.forEach((m,_)=>{(!Array.isArray(m.posto)||!m.posto.every(Number.isFinite))&&(m.posto=[_%5*1.15,Math.floor(_/5)*1.05])});let n=new Map(t.map(m=>[m.id,m])),r=e(i.funzioni).map((m,_)=>{let S=n.get(m.area)||t[0],A={id:m.id,nome:m.nome||m.id,i:_,area:S,dal:m.dal||i.versione||"",nuova:!!m.nuova,foto:e(m.foto).filter(g=>g.mini&&g.w&&g.h),elementi:[],prove:e(m.prove),vicine:new Set,idLegami:e(m.legami)};return S.funzioni.push(A),A}),s=new Map(r.map(m=>[m.id,m])),a=[],o=new Set;for(let m of r)for(let _ of m.idLegami){let S=s.get(_);if(!S||S===m)continue;let A=Math.min(m.i,S.i)+"-"+Math.max(m.i,S.i);o.has(A)||(o.add(A),a.push([m.i,S.i]),m.vicine.add(S.i),S.vicine.add(m.i))}let l=[];for(let m of e(i.elementi)){let _=s.get(m.funzione);if(_){let S={id:m.id,nome:m.nome||m.id,f:_,i:l.length,k:_.elementi.length};l.push(S),_.elementi.push(S)}}for(let m of r)m.peso=Bt((Math.sqrt(m.elementi.length)-1)/6.8,0,1);let c=i.date||{},u=[...new Set([...r.map(m=>m.dal),...Object.keys(c)])].filter(Boolean).sort(ju).reverse().map((m,_)=>({id:m,i:_,data:c[m]||"",attesa:ju(m,i.pubblicata||m)>0,funzioni:[]})),h=new Map(u.map(m=>[m.id,m]));for(let m of r)m.versione=h.get(m.dal),m.versione?.funzioni.push(m);let f=e(i.edizioni),d=i.esiti||{},v=i.prove||{},x=[...new Set([...Object.keys(v),...Object.keys(d)])].sort(ju).map((m,_)=>({id:m,i:_,nome:v[m]||"",esiti:f.map(([S])=>d[m]?.[S]||null),funzioni:[]})),p=new Map(x.map(m=>[m.id,m]));for(let m of r)for(let _ of m.prove)p.get(_)?.funzioni.push(m);return{aree:t,areaDi:n,funzioni:r,funzione:s,legami:a,elementi:l,elemento:new Map(l.map(m=>[m.id,m])),versioni:u,versione:h,edizioni:f,prove:x,prova:p}}var th={};Wm(th,{MURO:()=>Nn,PASSO_PORTE:()=>Ya,PORTA:()=>as,SKY:()=>nn,SX:()=>Pd,SZ:()=>Dd,anelli:()=>eh,foto:()=>my,largo:()=>Xa,mappa:()=>$u,piega:()=>ss,prove:()=>vy,strada:()=>qa,tempo:()=>gy});var Pd=31,Dd=49,dy=Math.PI*2,uc=i=>({pos:new Float32Array(i*3),raggio:new Float32Array(i),stelo:new Float32Array(i)}),Xa=i=>{let e=0;for(let t of i)e+="il.,:;|!1 ".includes(t)?3.7:"jtfr-()/".includes(t)?4.5:"mwMW".includes(t)?9.9:t>="A"&&t<="Z"?8.1:6.7;return e};function $u(i,e={w:1920,h:1080}){let t=e.w<760,n=uc(i.funzioni.length),r=i.aree.filter(I=>I.funzioni.length),s=t?e.w:Math.max(1180,e.w),a=Math.max(t?560:660,e.h),o=t?.97:.67,l=t?30:38,c=t?10:322,u=s-(t?10:22),h=t?98:a*.155,f=a-(t?104:116),d=(c+u)/2,v=(h+f)/2,x=a/2/Math.tan(17*Math.PI/180),p=Math.sin(o),m=Math.cos(o),_=236*1080/a*Math.sqrt(a/1080),S=Math.min(...r.map(I=>I.posto[0])),A=new Map;for(let I of r){let L=Math.round((I.posto[0]-S)/1.16);A.has(L)||A.set(L,[]),A.get(L).push(I)}let g=[...A.keys()].sort((I,L)=>I-L).map(I=>A.get(I).sort((L,U)=>L.posto[1]-U.posto[1]));if(t){let I=g.flat(),L=i.funzioni.length/2,U=0;g=[[],[]];for(let H of I)g[U<L?0:1].push(H),U+=H.funzioni.length}let M=(u-c)/Math.max(t?2:3,g.length),y=(I,L,U)=>{let H=U-3,z=(L-v)/x,C=(z*(_-H*p)+H*m)/(p+z*m),w=x/(_-H*p-C*m);return[(I-d)/w,C,w]};g.forEach((I,L)=>{let U=I.map(B=>{let V=Ur(B.i+3),D=B.funzioni.length,W=[...B.funzioni].sort((oe,he)=>he.peso-oe.peso),X=new Array(D),Z=[...X.keys()];return W.forEach((oe,he)=>{let ve=0,ue=-1;for(let ze of Z){let lt=9;for(let Be=0;Be<D;Be++)X[Be]&&(lt=Math.min(lt,Math.abs(Be-ze)/(X[Be].f.peso+.4)));lt=Math.min(lt,1.2+Math.min(ze,D-1-ze)*.4)+V()*.3,lt>ue&&(ue=lt,ve=ze)}Z.splice(Z.indexOf(ve),1),X[ve]={f:oe,y:3+3*oe.peso+V()*1.5,R:.72+1.1*oe.peso}}),{a:B,righe:X}}),H=(B,V,D)=>{let W=B.R*D*(B.f.nuova?1.35:1.1),X=V.R*D*(V.f.nuova?1.35:1.1);return Math.max(1,(Math.max(W,X)+11)/21,(W+X)*.9/21)},z=0;for(let B of U)B.righe.forEach((V,D)=>{V.passo=D?H(B.righe[D-1],V,x/_):0,z+=V.passo});let C=f-h-U.length*l,w=Math.min(23.5,Math.max(t?5:9,C/(z+U.length*.9))),G=Math.max(0,(f-h-U.length*l-z*w)/U.length),k=w<17.5;for(let B of I)B.fitta=k;let N=h+(t?0:L%2?Math.max(G*.62,s<1500?34:0):G*(s<1500?.1:.3));for(let B of U){N+=l;let V=py(B.a),D=c+M*L;B.righe.forEach((W,X)=>{N+=W.passo*w;let Z=y(0,N,W.y)[2],oe=W.R*Z*(W.f.nuova?1.7:1.1),he=2*oe+8+Xa(W.f.nome),ve=Math.max(k?M*(t?.62:.52):0,M-20-he),ue=D+oe+ve*(.12+.76*((X*.618+V)%1)),[ze,lt]=y(ue,N,W.y),Be=W.f.i;n.pos.set([ze,W.y,lt],Be*3),n.raggio[Be]=W.R,n.stelo[Be]=1}),N+=G}});for(let I of i.aree){let L=I.funzioni.map(z=>[n.pos[z.i*3],n.pos[z.i*3+2]]),U=L.map(z=>z[0]),H=L.map(z=>z[1]);L.length?(I.x=(Math.min(...U)+Math.max(...U))/2,I.z=(Math.min(...H)+Math.max(...H))/2):(I.x=(I.posto[0]-2.3)*Pd,I.z=(I.posto[1]-1)*Dd),I.raggio=Math.max(7,...L.map(z=>Math.hypot(z[0]-I.x,z[1]-I.z)))+2.5}let b=Math.max(...i.aree.map(I=>I.raggio));return n.limiti={x:Math.max(20,...i.aree.map(I=>Math.abs(I.x)))+b,z:Math.max(20,...i.aree.map(I=>Math.abs(I.z)))+b},n.pi=o,n.vista={D:_,schermo(I,L,U){let H=x/(_-(L-3)*p-U*m);return{u:d+I*H,v:v+(U*p-(L-3)*m)*H,k:H}}},n}var py=i=>Ur(i.i+11)();function ss(i,e,t,n){let r=Math.max(-2.9,Math.min(2.9,i/e)),s=e+t;return n.x=s*Math.sin(r),n.z=e-s*Math.cos(r),n.ang=r,n}var Nn={R:92,asse:9.7,alta:16.4,larga:34,area:372,cima:19.4};function my(i){let e=uc(i.funzioni.length),t=[],n=[],r=Ur(41),s=0;for(let c of i.aree)if(c.funzioni.length){c.da=s;for(let u of c.funzioni){if(!u.foto.length)continue;let h=null;u.da=s;for(let f of u.foto){let d=f.w/f.h,v=Math.min(Math.sqrt(Nn.area*d),Nn.alta*d,Nn.larga,f.w/19),x=v/d;h&&x<5.5&&h.alta+1.2+x<12?(h.t.push({f:u,foto:f,w:v,h:x}),h.w=Math.max(h.w,v),h.alta+=1.2+x):(h&&(s=a(h)+2),h={t:[{f:u,foto:f,w:v,h:x}],w:v,alta:x})}s=a(h),u.a=s,s+=4.5}c.a=Math.max(c.da,s-4.5),s>c.da&&(s=c.a+11)}function a(c){let u=Nn.asse+c.alta/2,h=s+c.w/2;n.push(h);for(let f of c.t)Object.assign(f,{i:t.length,s:h,y:u-f.h/2}),u-=f.h+1.2,f.f.tessera??=f,t.push(f);return(c.t[0].f.fondi??=[]).push([h,u+1.2]),s+c.w}let o=Math.max(1,s-11),l={x:0,z:0,ang:0};for(let c of i.aree){let u=c.funzioni.filter(d=>!d.tessera),h=Math.max(60,c.a-c.da+30),f=c.a>c.da?(c.da+c.a)/2:Math.min(c.da,o)+20;u.forEach((d,v)=>{d.sMuro=f+((v+.5+(r()-.5)*.6)/u.length-.5)*h,d.lontana=-50-r()*95,d.quota=1.6+r()*2.6})}for(let c of i.funzioni)c.tessera&&(c.sMuro=c.tessera.s),e.raggio[c.i]=c.tessera?.3:.34+.3*c.peso,e.stelo[c.i]=c.tessera?0:1;return e.colloca=c=>{for(let u of t)ss(u.s-c,Nn.R,0,l),u.x=l.x,u.z=l.z,u.ang=l.ang;for(let u of i.funzioni){let h=u.tessera;h?e.pos.set([h.x+Math.sin(h.ang)*.6,h.y,h.z-Math.cos(h.ang)*.6],u.i*3):e.pos.set([Bt(u.sMuro-c,-260,260),u.quota,u.lontana],u.i*3)}},e.colloca(n[0]??0),Object.assign(e,{tessere:t,fermate:n,lungo:o,larga:Math.max(1,...t.map(c=>c.w))})}var Ya=46,as={w:11,h:15},qa=i=>({x:15*Math.sin(i*.55+.5)-7.2,z:-i*Ya});function gy(i){let e=uc(i.funzioni.length);for(let t of i.versioni){let n=qa(t.i),r=t.funzioni.length,s=Math.ceil(r/9);Object.assign(t,n),t.funzioni.forEach((a,o)=>{let l=Math.floor(o*s/r),c=Math.ceil(l*r/s),u=Math.ceil((l+1)*r/s)-c,h=u===1?.22:(o-c)/(u-1),f=Math.PI*(.03+.94*h),d=1+l*.36;e.pos.set([n.x-Math.cos(f)*14*d,1.8+Math.sin(f)*15.2*(1+l*.17),n.z-l*2.5],a.i*3),e.raggio[a.i]=.5+.7*a.peso})}return e}var nn={R:118,fila:8,gradino:8.4,passo:1.12,davanti:13};function vy(i){let e=uc(i.funzioni.length),t=[],n={x:0,z:0,ang:0};for(let a of i.prove)a.s=a.i*nn.passo,a.alta=1,a.esiti.forEach((o,l)=>{let c=o?(o[1]||0)+(o[2]||0):0,u=o?3+3.7*Math.pow(c,.36):1,h={p:a,k:l,s:a.s,h:u,su:l*nn.gradino,stato:o?o[2]>0?2:1:0};a.alta=Math.max(a.alta,h.su+u),t.push(h)}),a.rossa=Math.max(0,...a.esiti.map((o,l)=>o?.[2]>0?t[t.length-a.esiti.length+l].su+t[t.length-a.esiti.length+l].h:0));let r=Math.max(1,i.funzioni.length),s=0;for(let a of i.aree)for(let o of a.funzioni)o.fila=(s+++.5)/r*2-1,e.raggio[o.i]=.17+.16*o.peso;return e.mezza=30,e.colloca=()=>{for(let a of i.funzioni)ss(a.fila*e.mezza,nn.R,-nn.davanti,n),e.pos.set([n.x,.7,n.z],a.i*3)},e.colloca(),Object.assign(e,{barre:t,lungo:Math.max(0,i.prove.length-1)*nn.passo})}function eh(i){let e=[],t=i;for(;t>0;){let l=Math.min(t,12+e.length*6);e.push(l),t-=l}let n=e.reduce((l,c,u)=>l+12+u*6,0)||1,r=2.5*Math.min(1,6/Math.max(1,e.length)),s=e.map((l,c)=>Math.round(i*(12+c*6)/n));s.length&&(s[s.length-1]+=i-s.reduce((l,c)=>l+c,0));let a=[],o=[];return s.forEach((l,c)=>{for(let u=0;u<l;u++)a.push(5.4+c*r),o.push(dy*(u+c%2*.5+.25)/l)}),{r:a,a:o,max:5.4+Math.max(0,e.length-1)*r}}var zt=`
precision highp float; precision highp int;
uniform float uTempo, uPx, uNebbia, uVicino, uScorri;
uniform vec2 uRis;
float hash(float n){ return fract(sin(n * 127.1 + 11.7) * 43758.5453); }
float qua(float x){ return x * x; } // pow() of a negative number is undefined
float aria(float d){ return exp(-pow(d * uNebbia, 1.6)); }
// the same for what floats: it also melts away when it would stand between the eye and what is being looked at
float resta(float d){ return aria(d) * smoothstep(.28, .5, d * uVicino); }
`,Hi=`
uniform highp sampler2D uF;
vec4 F(int r, float i){ return texelFetch(uF, ivec2(int(i + .5), r), 0); }
`,hc=`
float bordo(float e, float w, float x){ return smoothstep(e - w, e + w, x); }
float onda(float p, float d, float w){ p = fract(p); return bordo(0., w, p) * (1. - bordo(d, w, p)) + bordo(1., w, p); }
float rumore(float x){ float i = floor(x), f = x - i; f = f * f * (3. - 2. * f); return mix(hash(i), hash(i + 1.), f) * 2. - 1.; }
float segnale(int t, float x, float s, float w){
  float p = fract(x), fine = 1. - smoothstep(.03, .12, w);
  if (t == 0) return sin(6.2832 * x) * (.72 + .28 * sin(x * .9 + s * 6.));
  if (t == 1) return (mod(floor(x), 2.) * 2. - 1.) * .62 * (1. - 2. * exp(-7. * p) * cos(27. * p));
  if (t == 2) return onda(x, .5, w) * 1.3 - .65;
  if (t == 3) return mix(p * 2. - 1., -1., smoothstep(1. - 2.5 * w, 1., p)) * .72;
  if (t == 4) return onda(x * 3., .5 + .36 * sin(x * 1.3 + s * 6.), min(w * 3., .2)) * 1.1 - .55;
  if (t == 5) { float q = fract(x * .5) - .5; return sin(x * 37.7) * exp(-q * q * 70.) * fine; }
  if (t == 6) return (rumore(x * 6. + s * 90.) * .55 + rumore(x * 13. + s * 40.) * .35 * fine);
  float o = max(p - .42, 0.);
  return (min(p / .42, 1.) + step(.42, p) * exp(-o * 13.) * sin(o * 44.) * .3) * (1. - smoothstep(.95 - w, 1., p)) * 1.25 - .62;
}
`,Ks=`
vec3 piega(float r, float R, float indietro){ float a = clamp(r / R, -2.9, 2.9), q = R + indietro; return vec3(q * sin(a), R - q * cos(a), a); }
`,Id=`
float traccia(int t, vec2 q, float xa, float per, float a, float s, float w, float passo){
  float d = 1e3; vec2 p = vec2(q.x - passo * 4., segnale(t, (q.x - passo * 4.) * per + xa, s, w) * a);
  for (int i = -3; i <= 4; i++) { float x = q.x + passo * float(i); vec2 n = vec2(x, segnale(t, x * per + xa, s, w) * a), v = n - p, k = q - p;
    d = min(d, length(k - v * clamp(dot(k, v) / dot(v, v), 0., 1.))); p = n; }
  return d;
}
`,Js=`
vec4 nastro(vec4 a, vec4 b, float lato, float mezza){
  vec2 d = (b.xy / max(b.w, .05) - a.xy / max(a.w, .05)) * uRis;
  float l = length(d); d = l > 1e-5 ? d / l : vec2(1., 0.);
  a.xy += vec2(-d.y, d.x) * lato * mezza * 2. / uRis * a.w;
  return a;
}
`;function Ld(i,e){let t=new $i,n=new Xt(new Gi(2,2,40,6),new pt({uniforms:{...i,uInv:{value:new Jt}},depthTest:!1,depthWrite:!1,vertexShader:`uniform mat4 uInv; uniform float uCurva; varying vec3 vR; varying float vCala;
      float cala(vec2 d){ // dip of the bent sea in this direction: the smallest one, looking further and further away
        float m = 9.; for (int i = 0; i < 26; i++) { float t = 40. + float(i) * 18.; float o = max(length(cameraPosition.xz + d * t) - 95., 0.); m = min(m, (cameraPosition.y + uCurva * o * o / 380.) / t); } return m; }
      void main(){ gl_Position = vec4(position.xy, 1., 1.); vec4 v = uInv * vec4(position.xy, 1., 1.); vR = v.xyz / v.w - cameraPosition; vCala = cala(normalize(vR.xz)); }`,fragmentShader:zt+`varying vec3 vR; uniform float uAlba; varying float vCala;
      const vec3 FONDO = vec3(.0012,.0027,.0033), NOTTE = vec3(.0021,.0070,.0086), VELO = vec3(.0044,.0232,.0252);
      void main(){ vec3 d = normalize(vR); float h = d.y / max(length(d.xz), .05) + vCala;
        vec3 c = h < 0. ? mix(FONDO, NOTTE, exp(h * 2.6)) : mix(FONDO * 1.2, NOTTE, exp(-h * 3.));
        float banda = .22 * exp(-abs(h) * (h < 0. ? 5. : 6.)) + 1.05 * exp(-abs(h) * (h < 0. ? 34. : 20.)) + 1.2 * exp(-abs(h) * (h < 0. ? 90. : 70.)), nubi = .82 + .18 * sin(atan(d.x, -d.z) * 5. + sin(h * 22. + uTempo * .03));
        c += VELO * banda * 1.25 * nubi;
        gl_FragColor = vec4(c * (.35 + .65 * uAlba), 1.); }`}));n.renderOrder=-10,n.frustumCulled=!1,t.add(n);let r=e.aree.length,s=new Di().copy(new Gi(2,2));s.instanceCount=r;let a=new bi(new Float32Array(r),1),o=new bi(new Float32Array(r*3),3),l=()=>{e.aree.forEach((d,v)=>o.array.set([d.x,d.z,d.raggio],v*3)),o.needsUpdate=!0};l(),s.setAttribute("aC",o),s.setAttribute("aCol",new bi(new Float32Array(e.aree.flatMap(d=>d.colore.toArray())),3)),s.setAttribute("aL",a);let c=new Xt(s,new pt({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:qi,vertexShader:zt+`attribute vec3 aC, aCol; attribute float aL; varying vec2 vP; varying vec3 vC;
      void main(){ vP = position.xy; vec4 m = viewMatrix * vec4(aC.x, 5., aC.y, 1.); vC = aCol * aL * aria(-m.z) * mix(.45, 1., smoothstep(50., 160., -m.z)) * smoothstep(8., 45., -m.z);
        m.xy += position.xy * vec2(1.75, 1.15) * aC.z; gl_Position = projectionMatrix * m; }`,fragmentShader:"varying vec2 vP; varying vec3 vC; void main(){ float r = 1. - min(length(vP), 1.); gl_FragColor = vec4(vC * r * r * r * .042, 1.); }"}));c.frustumCulled=!1,c.renderOrder=-5,t.add(c);let u=420,h=new Di().copy(new Gi(2,2));h.instanceCount=u;let f=new Xt(h,new pt({uniforms:i,transparent:!0,depthWrite:!1,blending:qi,vertexShader:zt+`varying vec2 vP; varying float vA; uniform float uAlba;
      void main(){ float i = float(gl_InstanceID); vec3 L = vec3(150., 46., 150.), s = vec3(hash(i), hash(i + .31), hash(i + .73));
        vec3 p = s * L + vec3(uTempo * .35 - uScorri, sin(uTempo * .11 + i) * 1.2, uTempo * .12);
        vec3 c = cameraPosition - L * .5; p = c + mod(p - c, L); p.y = max(p.y, .3 + s.y * 3.);
        vec4 m = viewMatrix * vec4(p, 1.); float px = projectionMatrix[1][1] * uRis.y * .5 / max(-m.z, .1), g = max(.045, .8 * uPx / px);
        vA = (.25 + .75 * s.z) * smoothstep(3., 14., -m.z) * (1. - smoothstep(48., 74., -m.z)) * uAlba;
        m.xy += position.xy * g; vP = position.xy; gl_Position = projectionMatrix * m; }`,fragmentShader:"varying vec2 vP; varying float vA; void main(){ float r = max(0., 1. - length(vP)); gl_FragColor = vec4(vec3(.42,.72,.7) * r * r * vA * .22, 1.); }"}));return f.frustumCulled=!1,f.renderOrder=9,t.add(f),{gruppo:t,luceAree:a,veli:c,polvere:f,aree:l,aggiorna(d){n.material.uniforms.uInv.value.multiplyMatrices(d.matrixWorld,d.projectionMatrixInverse)}}}var fc=1.9,Za=5;function xy(i,e){let t=new Ot(256,256,{type:tn,depthBuffer:!1,generateMipmaps:!1}),n=new Di().copy(new Gi(2,2));n.instanceCount=e;let r=new Xt(n,new pt({uniforms:i,depthTest:!1,depthWrite:!1,transparent:!0,blending:qi,vertexShader:zt+Hi+`uniform vec4 uZona; uniform float uMacchia; varying vec2 vP; varying vec3 vC;
      void main(){ float i = float(gl_InstanceID); vec4 a = F(0, i), b = F(1, i), c = F(2, i); vP = position.xy;
        float r = 4.5 + a.w * 3.4 + 4. * c.x; vC = b.rgb * b.a * (.55 + .8 * c.x) * smoothstep(0., .5, a.w) * uMacchia;
        gl_Position = vec4((a.xz + position.xy * r - uZona.xy) * uZona.z * 2., 0., 1.); }`,fragmentShader:"varying vec2 vP; varying vec3 vC; void main(){ float r = dot(vP, vP); if (r > 1.) discard; gl_FragColor = vec4(vC * (exp(-r * 3.6) - .027), 1.); }"}));r.frustumCulled=!1;let s=new Xn;return s.add(r),{rt:t,scena:s,geo:n}}function Ud(i,e){let t=xy(i,e);Object.assign(i,{uLuci:{value:t.rt.texture}});let n=new pt({uniforms:{...i,uBase:{value:0},uFitte:{value:1},uDietro:{value:0},uRade:{value:1},uSegmenti:{value:1}},side:si,transparent:!0,depthWrite:!1,blending:qi,vertexShader:zt+hc+Js+`
      uniform float uBase, uSegmenti, uFitte, uDietro, uRade, uAlba, uCurva; uniform sampler2D uLuci; uniform vec2 uFuoco; uniform vec4 uZona;
      varying float vL, vM; varying vec3 vC;
      void main(){
        float i = float(gl_InstanceID), j = i - uFitte, k, orlo;
        if (j < 0.) { k = uBase + i; orlo = mod(k + 5000., ${Za}.) < .5 ? 1. : smoothstep(0., 34., i) * smoothstep(0., 34., uFitte - 1. - i); }
        else if (j < uDietro) { k = uBase - (j + 1.) * ${Za}.; orlo = smoothstep(0., 9., uDietro - j); }
        else { j -= uDietro; k = uBase + uFitte + j * ${Za}.; orlo = smoothstep(0., 9., uRade - uDietro - j); }
        float z = k * ${fc.toFixed(2)};
        float h1 = hash(k), h2 = hash(k + .37), h3 = hash(k + .61), h4 = hash(k + .83);
        float dc = length(vec2(z - cameraPosition.z, cameraPosition.y)), a = dc * .95, b = max(0., 330. - a), u = position.x;
        float x = cameraPosition.x + u * (a + b * u * u), dx = 2. * (a + 3. * b * u * u) / uSegmenti;
        int tipo = int(h1 * 7.999);
        float periodo = mix(11., 30., h2), w = max(.035, dx * 1.1 / periodo), fase = (x + uScorri - uTempo * mix(.9, 2.3, h3)) / periodo + h4 * 50.;
        vec3 L = textureLod(uLuci, (vec2(x, z) - uZona.xy) * uZona.z + .5, 0.).rgb; float lume = max(L.r, max(L.g, L.b));
        // at the start the signals rise from flat, starting under the viewer and running to the horizon
        float su = smoothstep(0., 1., uAlba * 2.6 - dc / 260. - h3 * .35);
        float raggio = length(vec2(x, z) - uFuoco), lontano = smoothstep(70., 260., raggio);
        float amp = mix(.38, 1.15, h4) * (1. + .5 * lume + 2.6 * uCurva * lontano * h2) * su, e = max(dx * .5, .02);
        vec4 p = vec4(x, segnale(tipo, fase, h2, w) * amp, z, 1.), q = vec4(x + e, segnale(tipo, fase + e / periodo, h2, w) * amp, z, 1.);
        // seen from high above, the sea bends away beyond the city: the horizon comes into the picture
        float oltre = max(raggio - 95., 0.), giu = uCurva * oltre * oltre / 380.; p.y -= giu; q.y -= giu;
        vec4 cp = projectionMatrix * viewMatrix * p, cq = projectionMatrix * viewMatrix * q;
        float d = length(p.xyz - cameraPosition), px = projectionMatrix[1][1] * uRis.y * .5 / d;
        float fitta = min(1., ${fc.toFixed(2)} * px * max(abs(cameraPosition.y) / d, .02) / (5. * uPx)); // lines closer than 5 px give away light instead of making a moire
        float passaggio = pow(abs(.5 + .5 * sin((x + uScorri - uTempo * mix(5., 11., h3)) * .035 + h2 * 40.)), 14.) * step(.62, h1);
        vec3 base = mix(vec3(.007,.036,.038), vec3(.026,.150,.140), h3 * h3 * h3) * (1. + 4.5 * passaggio);
        vC = (base + L * mix(.55, 1.15, h2)) * aria(d) * fitta * su * (1. - smoothstep(.75, 1., abs(u))) * orlo * smoothstep(2., 10., d);
        vM = .55 * uPx + .35 * min(1., lume) * uPx; vL = position.y * (vM + 1.);
        gl_Position = nastro(cp, cq, position.y, vM + 1.);
      }`,fragmentShader:"varying float vL, vM; varying vec3 vC; void main(){ gl_FragColor = vec4(vC * clamp(vM + .5 - abs(vL), 0., 1.), 1.); }"}),r=new Xt(new cn,n);r.frustumCulled=!1,r.renderOrder=-4;let s=1,a=1,o=new ee;return{mesh:r,rt:t.rt,dettaglio(l,c){let u=new Di,h=new Float32Array((c+1)*6),f=new Uint16Array(c*6);for(let d=0;d<=c;d++)for(let v=0;v<2;v++)h.set([d/c*2-1,v*2-1,0],(d*2+v)*3);for(let d=0;d<c;d++)f.set([d*2,d*2+1,d*2+2,d*2+2,d*2+1,d*2+3],d*6);u.setAttribute("position",new mi(h,3)),u.setIndex(new mi(f,1)),u.instanceCount=l,a=Math.round(l*.22),n.uniforms.uRade.value=a,n.uniforms.uFitte.value=s=l-a,r.geometry.dispose(),r.geometry=u,n.uniforms.uSegmenti.value=c},aggiorna(l){l.getWorldDirection(o);let c=l.position.y,u=o.z,h=s*fc,f=l.position.z+u*(h*.46+Math.min(c,60)*.1);n.uniforms.uBase.value=Math.round((f-h/2)/fc/Za)*Za,n.uniforms.uDietro.value=Math.round(a*(.5-.5*u))},disegnaLuci(l,c){let u=l.getRenderTarget();l.setRenderTarget(t.rt),l.setClearColor(0,1),l.clear(),l.render(t.scena,c),l.setRenderTarget(u)},chiudi(){t.rt.dispose(),t.geo.dispose()}}}var _y=new Gi(2,2),js=i=>{let e=new Di().copy(_y);return e.instanceCount=i,e},yy={transparent:!0,blending:Vs,blendSrc:Ws,blendDst:Dr},Qa={transparent:!0,depthWrite:!1,blending:qi};function Bd(i,e){let t=e.funzioni.length,n=new $i,r=(f,d,v)=>{let x=new Xt(f,new pt({uniforms:i,...v}));return x.frustumCulled=!1,x.renderOrder=d,n.add(x),x},s=new bi(new Float32Array(t),1).setUsage(ns),a=js(t);for(let f=0;f<t;f++)s.array[f]=f;a.setAttribute("aI",s),r(a,3,{...yy,depthWrite:!0,vertexShader:zt+Hi+`attribute float aI; varying vec2 vP; varying vec3 vC; varying float vLuce, vEv, vPx, vA, vSeme; flat varying int vTipo;
      void main(){ vec4 a = F(0, aI), b = F(1, aI), c = F(2, aI), d = F(4, aI); float R = a.w * (1. + .14 * c.x);
        vec4 m = viewMatrix * vec4(a.xyz, 1.); vPx = max(R * projectionMatrix[1][1] * uRis.y * .5 / max(-m.z, .1), .8 * uPx);
        float s = 1. + 1.5 / vPx; m.xy += position.xy * R * s; vP = position.xy * s;
        vC = b.rgb; vLuce = b.a; vEv = c.x; vTipo = int(d.x + .5); vSeme = d.y; vA = resta(-m.z) * smoothstep(1., 4., -m.z); gl_Position = projectionMatrix * m; }`,fragmentShader:zt+hc+Id+`varying vec2 vP; varying vec3 vC; varying float vLuce, vEv, vPx, vA, vSeme; flat varying int vTipo;
      void main(){
        float r = length(vP), aa = 1. / vPx, cop = 1. - smoothstep(1. - aa, 1. + aa, r); if (cop < .01) discard;
        float nz = sqrt(max(0., 1. - r * r)), orlo = pow(1. - nz, 2.2), grande = smoothstep(16. * uPx, 44. * uPx, vPx);
        vec3 chiaro = mix(vC, vec3(1.), .62), c = vC * mix(.10, .035, grande) + vec3(.002, .007, .008);
        c += vC * orlo * mix(.9, 1.25, grande) + vC * exp(-r * r * 2.2) * mix(.34, .10, grande);
        c += vC * smoothstep(.3, -1., vP.y) * r * r * .34 * grande; // the light of the water from below
        c += chiaro * exp(-r * r * mix(6., 7., grande)) * mix(2., .07, grande);
        if (grande > .01) { // close enough: the live trace inside the bead
          float k = 1. - vP.x * vP.x, dist = traccia(vTipo, vP, vSeme * 9. - uTempo * .16, .62, .36, vSeme, .02, .022);
          c += (chiaro * 2.1 * exp(-qua(dist * vPx / (1.15 * uPx))) + vC * .55 * exp(-dist * 13.)) * grande * smoothstep(.02, .45, k);
          vec2 l = (vP - vec2(-.36, .60)) * vec2(1., 1.9); c += vec3(.55, .8, .8) * .16 * exp(-dot(l, l) * 14.) * grande;
        }
        c *= vLuce * (1. + mix(.6, .12, grande) * vEv); float al = cop * vA * smoothstep(0., .25, vLuce);
        gl_FragColor = vec4(c * cop * vA, al);
      }`}),r(js(t),4,{...Qa,vertexShader:zt+Hi+`varying vec2 vP; varying vec3 vC;
      void main(){ float i = float(gl_InstanceID); vec4 a = F(0, i), b = F(1, i), c = F(2, i); vec4 m = viewMatrix * vec4(a.xyz, 1.); m.z -= a.w * .3; // behind the bead: its glass stays dark
        m.xy += position.xy * a.w * (4.4 + 1.2 * c.x); vP = position.xy; vC = b.rgb * b.a * resta(-m.z) * (.24 + .26 * c.x) * smoothstep(1., 5., -m.z); gl_Position = projectionMatrix * m; }`,fragmentShader:"varying vec2 vP; varying vec3 vC; void main(){ float r = length(vP); if (r > 1.) discard; float f = 1. - r; gl_FragColor = vec4(vC * (f * f * f * f * 1.15), 1.); }"}),r(js(t),1,{...Qa,vertexShader:zt+Hi+`varying float vX, vY, vM; varying vec3 vC;
      void main(){ float i = float(gl_InstanceID); vec4 a = F(0, i), b = F(1, i), c = F(2, i); float h = position.y * .5 + .5;
        vec4 m = viewMatrix * vec4(a.x, max(a.y - a.w * .9, 0.) * h, a.z, 1.); vM = (.5 + .5 * c.x) * uPx; gl_Position = projectionMatrix * m;
        gl_Position.x += position.x * (vM + 1.) * 2. / uRis.x * gl_Position.w; vX = position.x * (vM + 1.); vY = h;
        vC = b.rgb * b.a * resta(-m.z) * c.z * (.42 + .8 * c.x); }`,fragmentShader:"varying float vX, vY, vM; varying vec3 vC; void main(){ gl_FragColor = vec4(vC * clamp(vM + .5 - abs(vX), 0., 1.) * (.12 + .88 * vY * vY + .35 * exp(-max(vY, 0.) * 14.)), 1.); }"}),r(js(t),0,{...Qa,vertexShader:zt+Hi+`varying vec2 vP; varying vec3 vC; varying float vEv, vS;
      void main(){ float i = float(gl_InstanceID); vec4 a = F(0, i), b = F(1, i), c = F(2, i); vec4 m = viewMatrix * vec4(a.x + position.x * a.w * 5.5, .06, a.z + position.y * a.w * 5.5, 1.);
        vP = position.xy * 5.5; vC = b.rgb * b.a * resta(-m.z) * c.z; vEv = c.x; vS = hash(i); gl_Position = projectionMatrix * m; }`,fragmentShader:zt+`varying vec2 vP; varying vec3 vC; varying float vEv, vS;
      float cerchio(float r, float R, float f){ return exp(-qua((r - R) / f)); }
      void main(){ float r = length(vP), px = fwidth(r), s = fract(uTempo * .16 + vS), o = mix(1.1, 5., s);
        float v = cerchio(r, 1.05, max(.05, px * .8)) * .55 * min(1., .09 / px) + exp(-r * r * .9) * .16;
        v += cerchio(r, o, max(.07, px)) * (1. - s) * (.10 + .8 * vEv) * min(1., .12 / px);
        gl_FragColor = vec4(vC * v, 1.); }`});let o=r(js(t),-1,{...Qa,vertexShader:zt+Hi+`varying vec2 vP; varying vec3 vC; varying float vY;
      void main(){ float i = float(gl_InstanceID); vec4 a = F(0, i), b = F(1, i), c = F(2, i); float giu = a.y * 1.15 + a.w * 7.;
        float y = -(position.y * .5 + .5) * giu; vec4 m = viewMatrix * vec4(a.x, y, a.z, 1.); m.x += position.x * a.w * 2.3;
        vP = vec2(position.x, position.y * .5 + .5); vY = y; vC = b.rgb * b.a * resta(-m.z) * (.5 + .5 * c.x); gl_Position = projectionMatrix * m; }`,fragmentShader:zt+`varying vec2 vP; varying vec3 vC; varying float vY;
      void main(){ float x = vP.x + .16 * sin(vY * 3.1 + uTempo * 1.1) + .09 * sin(vY * 7.3 - uTempo * 1.7);
        float righe = .55 + .45 * sin(vY * 5.2 + uTempo * .8 + sin(vY * 1.7) * 2.), t = vP.y;
        float v = exp(-x * x * 16.) * smoothstep(0., .06, t) * pow(max(1. - t, 0.), 1.4) * righe; gl_FragColor = vec4(vC * v * .55, 1.); }`}),l=e.funzioni.filter(f=>f.nuova);if(l.length){let f=js(l.length);f.setAttribute("aI",new bi(new Float32Array(l.map(d=>d.i)),1)),r(f,5,{...Qa,side:si,vertexShader:zt+Hi+`attribute float aI; varying vec2 vP; varying float vA, vPx;
        void main(){ vec4 a = F(0, aI), b = F(1, aI); float t = uTempo * .45 + aI, inc = .5 + .16 * sin(t * .7);
          vec2 q = position.xy * 1.75; q = mat2(cos(t), sin(t), -sin(t), cos(t)) * q; vP = position.xy * 1.75;
          vec4 m = viewMatrix * vec4(a.xyz, 1.); m.xyz += a.w * (vec3(q.x, q.y * sin(inc), 0.) + vec3(0., 0., -q.y * cos(inc)));
          vPx = a.w * projectionMatrix[1][1] * uRis.y * .5 / max(-m.z, .1); vA = b.a * resta(-m.z) * smoothstep(1., 4., -m.z); gl_Position = projectionMatrix * m; }`,fragmentShader:zt+`varying vec2 vP; varying float vA, vPx;
        void main(){ float r = length(vP), f = max(.032, .8 * uPx / vPx), an = atan(vP.y, vP.x);
          float v = exp(-qua((r - 1.52) / f)) * smoothstep(-3.1, -1.2, an) * min(1., .5 + .032 / f); gl_FragColor = vec4(vec3(1., .47, .075) * 1.9 * v * vA, 1.); }`})}let c=new Float32Array(t),u=new ee,h=Array.from({length:t},(f,d)=>d);return{gruppo:n,riflessi:o,ordina(f,d){f.getWorldDirection(u);for(let v=0;v<t;v++)c[v]=d[v*4]*u.x+d[v*4+1]*u.y+d[v*4+2]*u.z;h.sort((v,x)=>c[x]-c[v]);for(let v=0;v<t;v++)s.array[v]=h[v];s.needsUpdate=!0}}}function Nd(i,e,t){let n=e.elementi.length,r=new Di().copy(new Gi(2,2));r.instanceCount=n;let s=new Float32Array(n),a=new Float32Array(n*4),o=new Float32Array(n*3),l=new Float32Array(n*4),c=t.filter(g=>g.stato),u=Ur(77);for(let g of e.funzioni){let M=g.anelli=eh(g.elementi.length);g.elementi.forEach((y,b)=>{y.k=b,y.ang=M.a[b],s[y.i]=g.i,a.set([1.45+u()*1.15,u()*6.2832,u(),u()],y.i*4),o.set([M.r[b],M.a[b],(b+.5)/g.elementi.length],y.i*3)})}for(let g=0;g<n;g++){let M=c[g%Math.max(1,c.length)];M&&l.set([M.s,M.su+M.h+.15,M.k,M.stato],g*4)}let h=(g,M,y)=>r.setAttribute(g,new bi(M,y));h("aF",s,1),h("aOrb",a,4),h("aAn",o,3),h("aPr",l,4),Object.assign(i,{uAx:{value:new ee(1,0,0)},uAy:{value:new ee(0,1,0)}});let f=new pt({uniforms:{...i,uSopra:{value:-1},uScelta:{value:-1},uProve:{value:0}},transparent:!0,depthWrite:!1,blending:qi,vertexShader:zt+Hi+Ks+`uniform float uSky; attribute float aF; attribute vec4 aOrb; attribute vec3 aAn; attribute vec4 aPr; uniform vec3 uAx, uAy; uniform float uSopra, uScelta, uProve;
      varying vec2 vP; varying vec3 vC; varying float vNucleo;
      void main(){
        float i = float(gl_InstanceID), s = aOrb.z; vec4 a = F(0, aF), b = F(1, aF), c = F(2, aF), d = F(3, aF); float apre = c.y;
        // cloud: tilted orbits around the bead
        float t = aOrb.y + uTempo * mix(.12, .42, aOrb.w) * (s > .5 ? 1. : -1.), inc = acos(aOrb.w * 2. - 1.), nodo = s * 6.2832;
        vec3 U1 = vec3(cos(nodo), 0., sin(nodo)), V1 = vec3(-sin(nodo) * cos(inc), sin(inc), cos(nodo) * cos(inc));
        vec3 p = a.xyz + (U1 * cos(t) + V1 * sin(t)) * a.w * aOrb.x;
        // open rings: they stand still, so that the names can be read
        float g = aAn.y + (1. - apre) * (2.2 + aAn.x * .12); vec3 q = a.xyz + (uAx * cos(g) * 1.45 + uAy * sin(g)) * aAn.x; p = mix(p, q, apre);
        // frame of the first screen
        float quota = c.w; if (quota > .001) {
          float per = 2. * (d.x + d.y), k = mod(aAn.z * per + uTempo * .25, per); vec2 f = k < d.x ? vec2(k, 0.) : k < d.x + d.y ? vec2(d.x, k - d.x) : k < 2. * d.x + d.y ? vec2(2. * d.x + d.y - k, d.y) : vec2(0., per - k);
          f = (f - d.xy * .5) * (1. + .5 / d.xy);
          vec3 r = a.xyz + vec3(cos(d.z), 0., sin(d.z)) * f.x + vec3(0., f.y, 0.) + vec3(-sin(d.z), 0., cos(d.z)) * (.7 + d.w * 1.6); p = mix(p, r, quota); }
        float pr = smoothstep(s * .45, s * .45 + .55, uProve); vec3 cima = piega(aPr.x - uSky, ${nn.R.toFixed(1)}, aPr.z * ${nn.fila.toFixed(1)}); if (uProve > 0.) p = mix(p, vec3(cima.x, aPr.y, cima.y), pr) + vec3(0., 9. * sin(pr * 3.1416), 0.);
        float suo = abs(i - uSopra) < .5 ? 1. : 0., scelto = abs(i - uScelta) < .5 ? 1. : 0.;
        vec4 m = viewMatrix * vec4(p, 1.); float px = projectionMatrix[1][1] * uRis.y * .5 / max(-m.z, .1);
        float r = max(mix(.085, .13, apre) * (1. - .5 * quota) * (1. + suo * .7 + scelto * .7), mix(1.15, 2.2, apre) * uPx / px);
        float quadro = r * mix(2.6, 3.6, apre), brilla = .62 + .38 * sin(uTempo * mix(.7, 1.9, aOrb.w) + s * 40.);
        vec3 col = mix(b.rgb, vec3(1.), mix(.34, .22, apre) + .5 * max(suo, scelto)); col = mix(col, aPr.w > 1.5 ? vec3(.9, .13, .10) : vec3(.12, .75, .33), pr);
        vC = col * b.a * resta(-m.z) * mix(brilla * .78, .95 + suo + scelto, apre) * (1. - .74 * quota) * smoothstep(1., 5., -m.z); if (uProve > 0.) vC = mix(vC, col * (aPr.w > .5 ? .42 : 0.) * aria(-m.z), pr);
        vNucleo = r / quadro; vP = position.xy; m.xy += position.xy * quadro; gl_Position = projectionMatrix * m;
      }`,fragmentShader:`varying vec2 vP; varying vec3 vC; varying float vNucleo;
      void main(){ float r = length(vP); if (r > 1.) discard; float f = fwidth(r); gl_FragColor = vec4(vC * (1.3 * (1. - smoothstep(vNucleo - f, vNucleo + f, r)) + .3 * pow(1. - r, 3.)), 1.); }`}),d=new Xt(r,f);d.frustumCulled=!1,d.renderOrder=6,d.visible=n>0;let v=new Di,x=128,p=new Float32Array((x+1)*6),m=[],_=12;for(let g=0;g<=x;g++)for(let M=0;M<2;M++)p.set([g/x*6.2831853,M*2-1,0],(g*2+M)*3);for(let g=0;g<x;g++)m.push(g*2,g*2+1,g*2+2,g*2+2,g*2+1,g*2+3);let S=new bi(new Float32Array(_),1);v.setAttribute("position",new mi(p,3)),v.setIndex(m),v.setAttribute("aR",S),v.instanceCount=0;let A=new Xt(v,new pt({uniforms:{...i,uFun:{value:0}},side:si,transparent:!0,depthWrite:!1,blending:qi,vertexShader:zt+Hi+Js+`attribute float aR; uniform vec3 uAx, uAy; uniform float uFun; varying float vL, vG; varying vec3 vC;
      void main(){ vec4 a = F(0, uFun), b = F(1, uFun); float apre = F(2, uFun).y, g = position.x, r = aR * mix(.35, 1., apre); mat4 vp = projectionMatrix * viewMatrix;
        vec4 p = vp * vec4(a.xyz + (uAx * cos(g) * 1.45 + uAy * sin(g)) * r, 1.), q = vp * vec4(a.xyz + (uAx * cos(g + .05) * 1.45 + uAy * sin(g + .05)) * r, 1.);
        vC = b.rgb * apre * apre; vG = g + aR; vL = position.y * (.5 * uPx + 1.); gl_Position = nastro(p, q, position.y, .5 * uPx + 1.); }`,fragmentShader:zt+"varying float vL, vG; varying vec3 vC; void main(){ float luce = pow(.5 + .5 * cos(vG - uTempo * .5), 24.); gl_FragColor = vec4(vC * clamp(.5 * uPx + .5 - abs(vL), 0., 1.) * (.20 + .9 * luce), 1.); }"}));return A.frustumCulled=!1,A.renderOrder=2,A.visible=!1,{mesh:d,orbite:A,apri(g){let M=[...new Set(g.anelli.r)].slice(0,_);S.array.set(M),S.needsUpdate=!0,v.instanceCount=M.length,A.material.uniforms.uFun.value=g.i,A.visible=M.length>0},uniformi:f.uniforms,posto(g,M,y,b){let I=o[g.i*3],L=o[g.i*3+1]+(1-y)*(2.2+I*.12),U=Math.cos(L)*1.45*I,H=Math.sin(L)*I,z=g.f.i*4,C=i.uAx.value,w=i.uAy.value;return b.x=M[z]+C.x*U+w.x*H,b.y=M[z+1]+C.y*U+w.y*H,b.z=M[z+2]+C.z*U+w.z*H,b}}}var dc=40,Fd=64;function Od(i,e){let t=e.legami.length,n=t+Fd,r=new Di,s=new Float32Array((dc+1)*6),a=[];for(let f=0;f<=dc;f++)for(let d=0;d<2;d++)s.set([f/dc,d*2-1,0],(f*2+d)*3);for(let f=0;f<dc;f++)a.push(f*2,f*2+1,f*2+2,f*2+2,f*2+1,f*2+3);r.setAttribute("position",new mi(s,3)),r.setIndex(a),r.instanceCount=t;let o=new bi(new Float32Array(n*3),3),l=Ur(91),c=new bi(new Float32Array(n*2),2).setUsage(ns);for(let f=0;f<n;f++)o.array.set([...e.legami[f]||[0,0],l()],f*3);r.setAttribute("aCapi",o),r.setAttribute("aL",c);let u=new Xt(r,new pt({uniforms:i,side:si,transparent:!0,depthWrite:!1,blending:qi,vertexShader:zt+Hi+Js+`attribute vec3 aCapi; attribute vec2 aL; varying float vT, vL, vM, vLungo, vS; varying vec3 vC; varying vec2 vLuce;
      vec3 punto(vec3 a, vec3 b, float t, float h){ return mix(a, b, t) + vec3(0., h * 4. * t * (1. - t), 0.); }
      void main(){ vec4 a = F(0, aCapi.x), b = F(0, aCapi.y); float t = position.x; vLungo = distance(a.xyz, b.xyz);
        float h = clamp(vLungo * .15, 1.2, 11.) * (1. + .25 * aCapi.z);
        mat4 vp = projectionMatrix * viewMatrix; vec4 p = vp * vec4(punto(a.xyz, b.xyz, t, h), 1.), q = vp * vec4(punto(a.xyz, b.xyz, t + .01, h), 1.);
        vC = mix(F(1, aCapi.x).rgb, F(1, aCapi.y).rgb, t); vC = mix(vC, vec3(.62, 1., .9), aL.y * .75); vLuce = aL; vT = t; vS = hash(float(gl_InstanceID) + .5);
        vC *= aria(p.w) * smoothstep(2., 9., p.w); vM = (.5 + .35 * min(aL.x, 1.) + aL.y * .55) * uPx; vL = position.y * (vM + 1.);
        gl_Position = aL.x < .004 ? vec4(2., 2., 2., 1.) : nastro(p, q, position.y, vM + 1.); }`,fragmentShader:zt+`varying float vT, vL, vM, vLungo, vS; varying vec3 vC; varying vec2 vLuce;
      void main(){ float k = vLungo / 26., s = fract(vT * k - uTempo * mix(.16, .3, vS) - vS * 7.), cor = 1. - s;
        float impulso = exp(-cor * cor * 900. / (k * k + 1.)) + .4 * exp(-cor * 14.);  // a head and its tail
        float estremi = smoothstep(0., .08, vT) * smoothstep(1., .92, vT);
        gl_FragColor = vec4(vC * clamp(vM + .5 - abs(vL), 0., 1.) * vLuce.x * mix(.35 + .65 * estremi, 1., vLuce.y) * (.55 + impulso * 1.9), 1.); }`}));u.frustumCulled=!1,u.renderOrder=2;let h=new Float32Array(t);return{mesh:u,passi:0,percorso(f){this.passi=f?Math.min(Fd,Math.max(0,f.length-1)):0;for(let d=0;d<this.passi;d++)o.array.set([f[d],f[d+1]],(t+d)*3);o.needsUpdate=!0,r.instanceCount=t+this.passi},aggiorna(f,d,v){let x=!1;for(let p=0;p<t;p++){let m=d(e.legami[p][0],e.legami[p][1]),_=m-h[p];Math.abs(_)>.002?(h[p]+=_*f,x=!0):h[p]=m,c.array[p*2]=h[p]}for(let p=0;p<this.passi;p++)c.array[(t+p)*2]=v,c.array[(t+p)*2+1]=1;return c.needsUpdate=!0,x}}}var zd=new Gi(2,2),Sy=1024,kd=230,Ay=150,Gd={transparent:!0,blending:Vs,blendSrc:Ws,blendDst:Dr,blendSrcAlpha:xl,blendDstAlpha:Dr,side:si},pc=Ks+`
uniform float uFoto, uMuro, uCorsa;
uniform vec2 uBordi;
// c = place along the wall, height; q -1..1 on the screen, dim its size, avanti 0..1 how much it has come forward, giu 1 = the image in the water
vec3 tessera(vec2 c, vec2 dim, vec2 q, float avanti, float giu, out float vy, out float lato){
  float r = c.x - uMuro, rit = min(abs(r) / 80., 1.) * .5, sale = smoothstep(rit, rit + .5, uFoto); lato = abs(r);
  vec3 o = piega(r, ${Nn.R.toFixed(1)}, 0.); float ang = o.z;
  vec3 p = vec3(o.x, c.y, o.y) + vec3(cos(ang), 0., sin(ang)) * q.x * dim.x * .5 * (1. + .03 * avanti) + vec3(-sin(ang), 0., cos(ang)) * avanti * 1.6;
  p.y += q.y * dim.y * .5 * (1. + .03 * avanti) - (1. - sale) * (c.y + dim.y); vy = p.y;
  if (giu > .5) { p.y = -p.y; p.xz += vec2(cos(ang), sin(ang)) * (.10 * sin(vy * 4.3 + uTempo * 1.2) + .06 * sin(vy * 9.1 - uTempo * 1.9)) * min(1., vy * .5); }
  return p;
}
float angoli(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
// the reflection fades going down and breaks into bands
float acqua(float vy, float giu){ return giu < .5 ? 1. : .26 * exp(-vy * .15) * (.72 + .28 * sin(vy * 6.3 + uTempo * .9)); }
// full light in front of the viewer, less to the sides, little under the panels
float posto(float lato, float x){ return mix(1., .60, smoothstep(12., 46., lato)) * mix(.16, 1., smoothstep(uBordi.x - 90. * uPx, uBordi.x + 14. * uPx, x) * (1. - smoothstep(uBordi.y - 14. * uPx, uBordi.y + 90. * uPx, x))); }
`;function Hd(i,e,t){let n=e.length,r=new $i,s=new Di().copy(zd);s.instanceCount=n*2,Object.assign(i,{uFoto:{value:0},uCorsa:{value:0}});let a=new Float32Array(n*8),o=new Float32Array(n*8),l=new bi(new Float32Array(n*2),1).setUsage(ns);e.forEach((p,m)=>{for(let _ of[0,1])a.set([p.s,p.y,p.w,p.h],(m*2+_)*4),o.set([p.f.i,_],(m*2+_)*2)}),s.setAttribute("aC",new bi(a,4)),s.setAttribute("aD",new bi(o.slice(0,n*4),2)),s.setAttribute("aS",l);let c=new Xt(s,new pt({uniforms:i,...Gd,vertexShader:zt+Hi+pc+`attribute vec4 aC; attribute vec2 aD; attribute float aS; varying vec2 vQ, vDim; varying vec3 vC; varying float vY, vGiu, vS, vLuce, vLato;
      void main(){ vec2 dim = aC.zw, m = 1. + .14 / dim; if (abs(aC.x - uMuro) > 120.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        vec3 p = tessera(aC.xy, dim, position.xy * m, aS, aD.y, vY, vLato); vQ = position.xy * m * dim * .5; vDim = dim; vGiu = aD.y; vS = aS;
        vec4 b = F(1, aD.x); vC = b.rgb; vLuce = b.a; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:zt+pc+`varying vec2 vQ, vDim; varying vec3 vC; varying float vY, vGiu, vS, vLuce, vLato;
      void main(){ if (vY < 0.) discard; float s = angoli(vQ, vDim * .5 + .05, .30), px = fwidth(s), dentro = 1. - smoothstep(-px, px, s); if (dentro < .01) discard;
        float alto = vQ.y / vDim.y + .5; vec3 col = mix(vec3(.0024, .0075, .009), vec3(.0065, .021, .024), alto);
        float filo = 1. - smoothstep(px * .5, px * 1.6, abs(s + px * .8));
        col += vC * filo * mix(.35, .8, alto) * (.6 + 1.1 * vS);
        float f = acqua(vY, vGiu) * dentro, luce = mix(.16, 1., min(vLuce, 1.)) * posto(vLato, gl_FragCoord.x); gl_FragColor = vec4(col * luce * f, f * mix(1., .55, vGiu)); }`}));c.frustumCulled=!1,c.renderOrder=-3,r.add(c);let u=new Di().copy(zd);u.instanceCount=2;let h=p=>new pt({uniforms:{...i,uMappa:{value:p.tex},uC:{value:new qe(p.s,p.y)},uDim:{value:new ee(p.w,p.h,p.f.i)},uS:{value:0},uEntra:{value:0}},...Gd,depthWrite:!1,vertexShader:zt+Hi+pc+`uniform vec2 uC; uniform vec3 uDim; uniform float uS; varying vec2 vQ, vUvi; varying float vY, vGiu, vLuce, vLato;
      void main(){ float giu = float(gl_InstanceID); vec3 p = tessera(uC, uDim.xy, position.xy, uS, giu, vY, vLato); float a = piega(uC.x - uMuro, ${Nn.R.toFixed(1)}, 0.).z; p += vec3(-sin(a), 0., cos(a)) * .03;
        vQ = position.xy * uDim.xy * .5; vUvi = uv; vGiu = giu; vLuce = F(1, uDim.z).a; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:zt+pc+`uniform sampler2D uMappa; uniform vec3 uDim; uniform float uS, uEntra; varying vec2 vQ, vUvi; varying float vY, vGiu, vLuce, vLato;
      void main(){ if (vY < 0.) discard; float s = angoli(vQ, uDim.xy * .5 - .08, .24), px = fwidth(s), dentro = 1. - smoothstep(-px, px, s); if (dentro < .01) discard;
        vec3 c = texture2D(uMappa, vUvi, -.6).rgb * mix(vec3(1.), vec3(.42, .86, .84), vGiu); float f = dentro * acqua(vY, vGiu) * uEntra; // .77 linear = 89 % on the screen
        gl_FragColor = vec4(c * .77 * mix(.10, 1., min(vLuce, 1.)) * posto(vLato, gl_FragCoord.x) * (1. + .08 * uS) * mix(1., .45, uCorsa) * f, f * mix(1., .5, vGiu)); }`}),f=0,d=!1;async function v(p){p.carica=!0,f++;try{let m=new Image;m.src=p.foto.mini,await m.decode();let _=Math.min(Sy,m.naturalWidth),S=Math.round(m.naturalHeight*_/m.naturalWidth),A=await createImageBitmap(m,{imageOrientation:"flipY",resizeWidth:_,resizeHeight:S,resizeQuality:"high"});if(d||!p.carica){A.close();return}let g=p.tex=new Ti(A);g.flipY=!1,g.colorSpace=Tt,g.anisotropy=8,g.generateMipmaps=!0,g.minFilter=Ln,g.needsUpdate=!0,g.onUpdate=()=>{A.close(),g.onUpdate=null},p.mesh=new Xt(u,h(p)),p.mesh.frustumCulled=!1,p.mesh.renderOrder=-2,r.add(p.mesh),t(p.mesh,g)}catch{p.rotta=!0}finally{f--,p.mesh||(p.carica=!1)}}function x(p){p.carica=!1,p.mesh&&(r.remove(p.mesh),p.mesh.material.dispose(),p.tex.dispose(),p.mesh=p.tex=null)}return{gruppo:r,tessere:e,get caricate(){return e.reduce((p,m)=>p+(m.mesh?1:0),0)},aggiorna(p,m,_,S,A,g){r.visible=i.uFoto.value>0,i.uMuro.value=_;let M=Math.min(1,Math.max(0,(Math.abs(A)-140)/500));i.uCorsa.value+=(M-i.uCorsa.value)*(1-Math.exp(-p*12));let y=!1,b=null,I=Ay,L=1-Math.exp(-p*11);for(let U of e){let H=U.i*2,z=g(U),C=z-l.array[H];Math.abs(C)>.002&&(l.array[H]=l.array[H+1]=l.array[H]+C*L,y=!0);let w=Math.min(Math.abs(U.s-S),Math.abs(U.s-_)+(M>.2?1e3:0));if(U.mesh){if(Math.abs(U.s-_)>kd&&Math.abs(U.s-S)>kd){x(U);continue}let G=U.mesh.material.uniforms;G.uS.value=l.array[H],U.mesh.visible=Math.abs(U.s-_)<105,G.uEntra.value<1&&r.visible&&(G.uEntra.value=Math.min(1,G.uEntra.value+p*3),y=!0)}else m&&!U.carica&&!U.rotta&&w<I&&(I=w,b=U)}return y&&(l.needsUpdate=!0),b&&f<2&&v(b),r.visible&&(y||f>0)},chiudi(){d=!0,e.forEach(x)}}}var Wd=15,Vd=i=>i.toFixed(2),qb=Ks+`
uniform float uProveVista, uSky; uniform vec2 uBordi;
vec3 base(float s, float k){ return piega(s - uSky, ${Vd(nn.R)}, k * ${Vd(nn.fila)}); }
float ritardo(float s){ return min(abs(s - uSky) / 60., 1.) * .45; }
float bordi(float x){ return mix(.05, 1., smoothstep(uBordi.x - 50. * uPx, uBordi.x + 60. * uPx, x) * (1. - smoothstep(uBordi.y - 90. * uPx, uBordi.y + 40. * uPx, x))); }
`;var My=(()=>{let i=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]),t=new cn;return t.setAttribute("position",new mi(i,3)),t.setAttribute("uv",new mi(e,2)),t})(),Fn=class sh{static get fullscreenGeometry(){return My}constructor(e="Pass",t=new Xn,n=new zs){this.name=e,this.renderer=null,this.scene=t,this.camera=n,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){let t=this.fullscreenMaterial;t!==null&&(t.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(e){let t=this.screen;t!==null?t.material=e:(t=new Xt(sh.fullscreenGeometry,e),t.frustumCulled=!1,this.scene===null&&(this.scene=new Xn),this.scene.add(t),this.screen=t)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,t=Zn){}render(e,t,n,r,s){throw new Error("Render method not implemented!")}setSize(e,t){}initialize(e,t,n){}dispose(){for(let e of Object.keys(this)){let t=this[e];(t instanceof Ot||t instanceof In||t instanceof Ti||t instanceof sh)&&this[e].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},Ty=class extends Fn{constructor(){super("ClearMaskPass",null,null),this.needsSwap=!1}render(i,e,t,n,r){let s=i.state.buffers.stencil;s.setLocked(!1),s.setTest(!1)}},by=`#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`,Zd="varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",Qd=class extends pt{constructor(){super({name:"CopyMaterial",defines:{COLOR_SPACE_CONVERSION:"1",DEPTH_PACKING:"0",COLOR_WRITE:"1"},uniforms:{inputBuffer:new dt(null),depthBuffer:new dt(null),channelWeights:new dt(null),opacity:new dt(1)},blending:Ii,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:by,vertexShader:Zd}),this.depthFunc=Ds}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(i){let e=i!==null;this.colorWrite!==e&&(e?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=e,this.needsUpdate=!0),this.uniforms.inputBuffer.value=i}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(i){let e=i!==null;this.depthWrite!==e&&(e?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=e,this.depthWrite=e,this.needsUpdate=!0),this.uniforms.depthBuffer.value=i}set depthPacking(i){this.defines.DEPTH_PACKING=i.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(i){this.colorSpaceConversion!==i&&(i?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(i){i!==null?(this.defines.USE_WEIGHTS="1",this.uniforms.channelWeights.value=i):delete this.defines.USE_WEIGHTS,this.needsUpdate=!0}setInputBuffer(i){this.uniforms.inputBuffer.value=i}getOpacity(i){return this.uniforms.opacity.value}setOpacity(i){this.uniforms.opacity.value=i}},Ey=class extends Fn{constructor(i,e=!0){super("CopyPass"),this.fullscreenMaterial=new Qd,this.needsSwap=!1,this.renderTarget=i,i===void 0&&(this.renderTarget=new Ot(1,1,{minFilter:gi,magFilter:gi,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name="CopyPass.Target"),this.autoResize=e}get resize(){return this.autoResize}set resize(i){this.autoResize=i}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(i){this.autoResize=i}render(i,e,t,n,r){this.fullscreenMaterial.inputBuffer=e.texture,i.setRenderTarget(this.renderToScreen?null:this.renderTarget),i.render(this.scene,this.camera)}setSize(i,e){this.autoResize&&this.renderTarget.setSize(i,e)}initialize(i,e,t){t!==void 0&&(this.renderTarget.texture.type=t,t!==jt?this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1":i!==null&&i.outputColorSpace===Tt&&(this.renderTarget.texture.colorSpace=Tt))}},Xd=new Mt,Kd=class extends Fn{constructor(i=!0,e=!0,t=!1){super("ClearPass",null,null),this.needsSwap=!1,this.color=i,this.depth=e,this.stencil=t,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(i,e,t){this.color=i,this.depth=e,this.stencil=t}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(i){this.overrideClearColor=i}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(i){this.overrideClearAlpha=i}render(i,e,t,n,r){let s=this.overrideClearColor,a=this.overrideClearAlpha,o=i.getClearAlpha(),l=s!==null,c=a>=0;l?(i.getClearColor(Xd),i.setClearColor(s,c?a:o)):c&&i.setClearAlpha(a),i.setRenderTarget(this.renderToScreen?null:e),i.clear(this.color,this.depth,this.stencil),l?i.setClearColor(Xd,o):c&&i.setClearAlpha(o)}},wy=class extends Fn{constructor(i,e){super("MaskPass",i,e),this.needsSwap=!1,this.clearPass=new Kd(!1,!1,!0),this.inverse=!1}set mainScene(i){this.scene=i}set mainCamera(i){this.camera=i}get inverted(){return this.inverse}set inverted(i){this.inverse=i}get clear(){return this.clearPass.enabled}set clear(i){this.clearPass.enabled=i}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(i){this.inverted=i}render(i,e,t,n,r){let s=i.getContext(),a=i.state.buffers,o=this.scene,l=this.camera,c=this.clearPass,u=this.inverted?0:1,h=1-u;a.color.setMask(!1),a.depth.setMask(!1),a.color.setLocked(!0),a.depth.setLocked(!0),a.stencil.setTest(!0),a.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.stencil.setFunc(s.ALWAYS,u,4294967295),a.stencil.setClear(h),a.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?c.render(i,null):(c.render(i,e),c.render(i,t))),this.renderToScreen?(i.setRenderTarget(null),i.render(o,l)):(i.setRenderTarget(e),i.render(o,l),i.setRenderTarget(t),i.render(o,l)),a.color.setLocked(!1),a.depth.setLocked(!1),a.stencil.setLocked(!1),a.stencil.setFunc(s.EQUAL,1,4294967295),a.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.stencil.setLocked(!0)}};function Cy(i,e){let t=i.getContext();if(e<=0||typeof t.renderbufferStorageMultisample!="function")return 0;let n=t.getParameter(t.MAX_SAMPLES),r=Math.min(e,n);if(r<=0)return 0;let s=t.getParameter(t.RENDERBUFFER_BINDING),a=t.createRenderbuffer();try{return t.bindRenderbuffer(t.RENDERBUFFER,a),t.renderbufferStorageMultisample(t.RENDERBUFFER,r,t.RGBA8,1,1),r}catch{return 0}finally{t.bindRenderbuffer(t.RENDERBUFFER,s),t.deleteRenderbuffer(a)}}var ih=1/1e3,Ry=1e3,Py=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(i){typeof document<"u"&&document.hidden!==void 0&&(i?document.addEventListener("visibilitychange",this):document.removeEventListener("visibilitychange",this),this._autoReset=i)}get delta(){return this._delta*ih}get fixedDelta(){return this._fixedDelta*ih}set fixedDelta(i){this._fixedDelta=i*Ry}get elapsed(){return this._elapsed*ih}update(i){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(i!==void 0?i:performance.now())-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(i){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},Jd=class{constructor(i=null,{depthBuffer:e=!0,stencilBuffer:t=!1,multisampling:n=0,frameBufferType:r=jt}={}){this.renderer=null,this.inputBuffer=this.createBuffer(e,t,r,n),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new Ey,this.depthRenderTarget=null,this.passes=[],this.timer=new Py,this.autoRenderToScreen=!0,this.setRenderer(i)}get stableDepthTexture(){return this.depthRenderTarget===null?null:this.depthRenderTarget.depthTexture}get multisampling(){return this.inputBuffer.samples}set multisampling(i){let e=this.renderer===null?i:Cy(this.renderer,i);this.multisampling!==e&&(this.inputBuffer.samples=e,this.outputBuffer.samples=e,this.inputBuffer.dispose(),this.outputBuffer.dispose())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(i){if(this.renderer=i,i!==null){let e=i.getSize(new qe),t=i.getContext().getContextAttributes().alpha,n=this.inputBuffer.texture.type;n===jt&&i.outputColorSpace===Tt&&(this.inputBuffer.texture.colorSpace=Tt,this.outputBuffer.texture.colorSpace=Tt,this.inputBuffer.dispose(),this.outputBuffer.dispose());let r=this.multisampling;this.multisampling=r,i.autoClear=!1,this.setSize(e.width,e.height);for(let s of this.passes)s.initialize(i,t,n)}}replaceRenderer(i,e=!0){let t=this.renderer,n=t.domElement.parentNode;return this.setRenderer(i),e&&n!==null&&(n.removeChild(t.domElement),n.appendChild(i.domElement)),t}createDepthTexture(){let i=new un;i.name="EffectComposer.InputDepth",this.inputBuffer.stencilBuffer?(i.format=Bn,i.type=fr):i.type=en;let e=new un;e.format=i.format,e.type=i.type,e.name="EffectComposer.OutputDepth";let t=new un;t.format=i.format,t.type=i.type,t.name="EffectComposer.StableDepth",this.inputBuffer.depthTexture=i,this.outputBuffer.depthTexture=e,this.inputBuffer.dispose(),this.outputBuffer.dispose();let{width:n,height:r}=this.inputBuffer;this.depthRenderTarget=new Ot(n,r,{depthBuffer:!0,stencilBuffer:this.inputBuffer.stencilBuffer,depthTexture:t})}blitDepthBuffer(i){let e=this.renderer,t=this.depthRenderTarget,n=e.properties,r=e.getContext();e.setRenderTarget(t);let s=n.get(i).__webglFramebuffer,a=n.get(t).__webglFramebuffer,o=i.stencilBuffer?r.DEPTH_BUFFER_BIT|r.STENCIL_BUFFER_BIT:r.DEPTH_BUFFER_BIT;r.bindFramebuffer(r.READ_FRAMEBUFFER,s),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,a),r.blitFramebuffer(0,0,i.width,i.height,0,0,t.width,t.height,o,r.NEAREST),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),e.setRenderTarget(null)}deleteDepthTexture(){let i=this.stableDepthTexture;for(let e of this.passes)e.getDepthTexture()===i&&e.setDepthTexture(null);this.depthRenderTarget!==null&&(this.depthRenderTarget.dispose(),this.depthRenderTarget=null),this.inputBuffer.depthTexture!==null&&(this.inputBuffer.depthTexture.dispose(),this.inputBuffer.depthTexture=null),this.outputBuffer.depthTexture!==null&&(this.outputBuffer.depthTexture.dispose(),this.outputBuffer.depthTexture=null)}createBuffer(i,e,t,n){let r=this.renderer,s=r===null?new qe:r.getDrawingBufferSize(new qe),a=new Ot(s.width,s.height,{minFilter:gi,magFilter:gi,samples:n,stencilBuffer:e,depthBuffer:i,type:t});return t===jt&&r!==null&&r.outputColorSpace===Tt&&(a.texture.colorSpace=Tt),a.texture.name="EffectComposer.Buffer",a.texture.generateMipmaps=!1,a}setMainScene(i){for(let e of this.passes)e.mainScene=i}setMainCamera(i){for(let e of this.passes)e.mainCamera=i}addPass(i,e){let t=this.passes,n=this.renderer,r=n.getDrawingBufferSize(new qe),s=n.getContext().getContextAttributes().alpha,a=this.inputBuffer.texture.type;if(i.renderer=n,i.setSize(r.width,r.height),i.initialize(n,s,a),this.autoRenderToScreen&&(t.length>0&&(t[t.length-1].renderToScreen=!1),i.renderToScreen&&(this.autoRenderToScreen=!1)),e!==void 0?t.splice(e,0,i):t.push(i),this.autoRenderToScreen&&(t[t.length-1].renderToScreen=!0),i.needsDepthTexture||this.depthRenderTarget!==null)if(this.depthRenderTarget===null){this.createDepthTexture();for(let o of t)o.setDepthTexture(this.stableDepthTexture)}else i.setDepthTexture(this.stableDepthTexture)}removePass(i){let e=this.passes,t=e.indexOf(i);if(t!==-1&&e.splice(t,1).length>0){let s=this.stableDepthTexture;if(s!==null){let a=(l,c)=>l||c.needsDepthTexture;e.reduce(a,!1)||(i.getDepthTexture()===s&&i.setDepthTexture(null),this.deleteDepthTexture())}this.autoRenderToScreen&&t===e.length&&(i.renderToScreen=!1,e.length>0&&(e[e.length-1].renderToScreen=!0))}}removeAllPasses(){let i=this.passes;this.deleteDepthTexture(),i.length>0&&(this.autoRenderToScreen&&(i[i.length-1].renderToScreen=!1),this.passes=[])}render(i){let e=this.renderer,t=this.copyPass,n=this.inputBuffer,r=this.outputBuffer,s,a=!1;i===void 0&&(this.timer.update(),i=this.timer.getDelta());for(let o of this.passes)if(o.enabled){if(o.render(e,n,r,i,a),o.needsDepthBlit&&this.depthRenderTarget!==null&&this.blitDepthBuffer(n),o.needsSwap){if(a){t.renderToScreen=o.renderToScreen;let l=e.getContext(),c=e.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),t.render(e,n,r,i,a),c.setFunc(l.EQUAL,1,4294967295)}s=n,n=r,r=s}o instanceof wy?a=!0:o instanceof Ty&&(a=!1)}}setSize(i,e,t){let n=this.renderer,r=n.getSize(new qe);(i===void 0||e===void 0)&&(i=r.width,e=r.height),(r.width!==i||r.height!==e)&&n.setSize(i,e,t);let s=n.getDrawingBufferSize(new qe);this.inputBuffer.setSize(s.width,s.height),this.outputBuffer.setSize(s.width,s.height),this.depthRenderTarget!==null&&this.depthRenderTarget.setSize(s.width,s.height);for(let a of this.passes)a.setSize(s.width,s.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(let i of this.passes)i.dispose();this.deleteDepthTexture(),this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.copyPass.dispose(),this.timer.dispose(),this.passes=[],Fn.fullscreenGeometry.dispose()}},ls={NONE:0,DEPTH:1,CONVOLUTION:2},kt={FRAGMENT_HEAD:"FRAGMENT_HEAD",FRAGMENT_MAIN_UV:"FRAGMENT_MAIN_UV",FRAGMENT_MAIN_IMAGE:"FRAGMENT_MAIN_IMAGE",VERTEX_HEAD:"VERTEX_HEAD",VERTEX_MAIN_SUPPORT:"VERTEX_MAIN_SUPPORT"},Dy=class{constructor(){this.shaderParts=new Map([[kt.FRAGMENT_HEAD,null],[kt.FRAGMENT_MAIN_UV,null],[kt.FRAGMENT_MAIN_IMAGE,null],[kt.VERTEX_HEAD,null],[kt.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=ls.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=hr}};var nh=!1,Yd=class{constructor(i=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(i),this.meshCount=0,this.replaceMaterial=e=>{if(e.isMesh){let t;if(e.material.flatShading)switch(e.material.side){case si:t=this.materialsFlatShadedDoubleSide;break;case Ei:t=this.materialsFlatShadedBackSide;break;default:t=this.materialsFlatShaded;break}else switch(e.material.side){case si:t=this.materialsDoubleSide;break;case Ei:t=this.materialsBackSide;break;default:t=this.materials;break}this.originalMaterials.set(e,e.material),e.isSkinnedMesh?e.material=t[2]:e.isInstancedMesh?e.material=t[1]:e.material=t[0],++this.meshCount}}}cloneMaterial(i){if(!(i instanceof pt))return i.clone();let e=i.uniforms,t=new Map;for(let r in e){let s=e[r].value;s.isRenderTargetTexture&&(e[r].value=null,t.set(r,s))}let n=i.clone();for(let r of t)e[r[0]].value=r[1],n.uniforms[r[0]].value=r[1];return n}setMaterial(i){if(this.disposeMaterials(),this.material=i,i!==null){let e=this.materials=[this.cloneMaterial(i),this.cloneMaterial(i),this.cloneMaterial(i)];for(let t of e)t.uniforms=Object.assign({},i.uniforms),t.side=Yn;e[2].skinning=!0,this.materialsBackSide=e.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.side=Ei,n}),this.materialsDoubleSide=e.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.side=si,n}),this.materialsFlatShaded=e.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.flatShading=!0,n}),this.materialsFlatShadedBackSide=e.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.flatShading=!0,n.side=Ei,n}),this.materialsFlatShadedDoubleSide=e.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},i.uniforms),n.flatShading=!0,n.side=si,n})}}render(i,e,t){let n=i.shadowMap.enabled;if(i.shadowMap.enabled=!1,nh){let r=this.originalMaterials;this.meshCount=0,e.traverse(this.replaceMaterial),i.render(e,t);for(let s of r)s[0].material=s[1];this.meshCount!==r.size&&r.clear()}else{let r=e.overrideMaterial;e.overrideMaterial=this.material,i.render(e,t),e.overrideMaterial=r}i.shadowMap.enabled=n}disposeMaterials(){if(this.material!==null){let i=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(let e of i)e.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return nh}static set workaroundEnabled(i){nh=i}};var Br=-1,Jn=class extends Yi{constructor(i=null,e=Br,t=Br,n=1){super(),i!==null&&this.addEventListener("change",()=>i.setSize(this.baseSize.width,this.baseSize.height)),this.baseSize=new qe(1,1),this.preferredSize=new qe(e,t),this.target=this.preferredSize,this.s=n,this.effectiveSize=new qe,this.addEventListener("change",()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){let i=this.baseSize,e=this.preferredSize,t=this.effectiveSize,n=this.scale;e.width!==Br?t.width=e.width:e.height!==Br?t.width=Math.round(e.height*(i.width/Math.max(i.height,1))):t.width=Math.round(i.width*n),e.height!==Br?t.height=e.height:e.width!==Br?t.height=Math.round(e.width/Math.max(i.width/Math.max(i.height,1),1)):t.height=Math.round(i.height*n)}get width(){return this.effectiveSize.width}set width(i){this.preferredWidth=i}get height(){return this.effectiveSize.height}set height(i){this.preferredHeight=i}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(i){this.s!==i&&(this.s=i,this.preferredSize.setScalar(Br),this.dispatchEvent({type:"change"}))}getScale(){return this.scale}setScale(i){this.scale=i}get baseWidth(){return this.baseSize.width}set baseWidth(i){this.baseSize.width!==i&&(this.baseSize.width=i,this.dispatchEvent({type:"change"}))}getBaseWidth(){return this.baseWidth}setBaseWidth(i){this.baseWidth=i}get baseHeight(){return this.baseSize.height}set baseHeight(i){this.baseSize.height!==i&&(this.baseSize.height=i,this.dispatchEvent({type:"change"}))}getBaseHeight(){return this.baseHeight}setBaseHeight(i){this.baseHeight=i}setBaseSize(i,e){(this.baseSize.width!==i||this.baseSize.height!==e)&&(this.baseSize.set(i,e),this.dispatchEvent({type:"change"}))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(i){this.preferredSize.width!==i&&(this.preferredSize.width=i,this.dispatchEvent({type:"change"}))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(i){this.preferredWidth=i}get preferredHeight(){return this.preferredSize.height}set preferredHeight(i){this.preferredSize.height!==i&&(this.preferredSize.height=i,this.dispatchEvent({type:"change"}))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(i){this.preferredHeight=i}setPreferredSize(i,e){(this.preferredSize.width!==i||this.preferredSize.height!==e)&&(this.preferredSize.set(i,e),this.dispatchEvent({type:"change"}))}copy(i){this.s=i.scale,this.baseSize.set(i.baseWidth,i.baseHeight),this.preferredSize.set(i.preferredWidth,i.preferredHeight),this.dispatchEvent({type:"change"})}static get AUTO_SIZE(){return Br}};var yt={SKIP:9,SET:30,ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},Iy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ly="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",Uy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",By="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ny="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Fy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Oy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",zy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ky="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Gy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Hy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Vy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Wy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Xy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Yy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",qy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Zy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Qy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ky="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Jy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",jy="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",$y="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",eS="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",tS="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",iS="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",nS="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",rS="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",sS="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",aS="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",oS="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",lS="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",cS="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",uS=new Map([[yt.ADD,Iy],[yt.ALPHA,Ly],[yt.AVERAGE,Uy],[yt.COLOR,By],[yt.COLOR_BURN,Ny],[yt.COLOR_DODGE,Fy],[yt.DARKEN,Oy],[yt.DIFFERENCE,zy],[yt.DIVIDE,ky],[yt.DST,null],[yt.EXCLUSION,Gy],[yt.HARD_LIGHT,Hy],[yt.HARD_MIX,Vy],[yt.HUE,Wy],[yt.INVERT,Xy],[yt.INVERT_RGB,Yy],[yt.LIGHTEN,qy],[yt.LINEAR_BURN,Zy],[yt.LINEAR_DODGE,Qy],[yt.LINEAR_LIGHT,Ky],[yt.LUMINOSITY,Jy],[yt.MULTIPLY,jy],[yt.NEGATION,$y],[yt.NORMAL,eS],[yt.OVERLAY,tS],[yt.PIN_LIGHT,iS],[yt.REFLECT,nS],[yt.SATURATION,rS],[yt.SCREEN,sS],[yt.SOFT_LIGHT,aS],[yt.SRC,oS],[yt.SUBTRACT,lS],[yt.VIVID_LIGHT,cS]]),hS=class extends Yi{constructor(i,e=1){super(),this._blendFunction=i,this.opacity=new dt(e)}getOpacity(){return this.opacity.value}setOpacity(i){this.opacity.value=i}get blendFunction(){return this._blendFunction}set blendFunction(i){this._blendFunction=i,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(i){this.blendFunction=i}getShaderCode(){return uS.get(this.blendFunction)}};var ah=class extends Yi{constructor(i,e,{attributes:t=ls.NONE,blendFunction:n=yt.NORMAL,defines:r=new Map,uniforms:s=new Map,extensions:a=null,vertexShader:o=null}={}){super(),this.name=i,this.renderer=null,this.attributes=t,this.fragmentShader=e,this.vertexShader=o,this.defines=r,this.uniforms=s,this.extensions=a,this.blendMode=new hS(n),this.blendMode.addEventListener("change",l=>this.setChanged()),this._inputColorSpace=hr,this._outputColorSpace=dn}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(i){this._inputColorSpace=i,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(i){this._outputColorSpace=i,this.setChanged()}set mainScene(i){}set mainCamera(i){}getName(){return this.name}setRenderer(i){this.renderer=i}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(i){this.attributes=i,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(i){this.fragmentShader=i,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(i){this.vertexShader=i,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(i,e=Zn){}update(i,e,t){}setSize(i,e){}initialize(i,e,t){}dispose(){for(let i of Object.keys(this)){let e=this[i];(e instanceof Ot||e instanceof In||e instanceof Ti||e instanceof Fn)&&this[i].dispose()}}};var oh={VERY_SMALL:0,SMALL:1,MEDIUM:2,LARGE:3,VERY_LARGE:4,HUGE:5},fS=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,dS="uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}",pS=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],mS=class extends pt{constructor(i=new Zt){super({name:"KawaseBlurMaterial",uniforms:{inputBuffer:new dt(null),texelSize:new dt(new Zt),scale:new dt(1),kernel:new dt(0)},blending:Ii,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:fS,vertexShader:dS}),this.setTexelSize(i.x,i.y),this.kernelSize=oh.MEDIUM}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setInputBuffer(i){this.inputBuffer=i}get kernelSequence(){return pS[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(i){this.uniforms.scale.value=i}getScale(){return this.uniforms.scale.value}setScale(i){this.uniforms.scale.value=i}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(i){this.uniforms.kernel.value=i}setKernel(i){this.kernel=i}setTexelSize(i,e){this.uniforms.texelSize.value.set(i,e,i*.5,e*.5)}setSize(i,e){let t=1/i,n=1/e;this.uniforms.texelSize.value.set(t,n,t*.5,n*.5)}},gS=class extends Fn{constructor({kernelSize:i=oh.MEDIUM,resolutionScale:e=.5,width:t=Jn.AUTO_SIZE,height:n=Jn.AUTO_SIZE,resolutionX:r=t,resolutionY:s=n}={}){super("KawaseBlurPass"),this.renderTargetA=new Ot(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name="Blur.Target.A",this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name="Blur.Target.B";let a=this.resolution=new Jn(this,r,s,e);a.addEventListener("change",o=>this.setSize(a.baseWidth,a.baseHeight)),this._blurMaterial=new mS,this._blurMaterial.kernelSize=i,this.copyMaterial=new Qd}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(i){this._blurMaterial=i}get dithering(){return this.copyMaterial.dithering}set dithering(i){this.copyMaterial.dithering=i}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(i){this.blurMaterial.kernelSize=i}get width(){return this.resolution.width}set width(i){this.resolution.preferredWidth=i}get height(){return this.resolution.height}set height(i){this.resolution.preferredHeight=i}get scale(){return this.blurMaterial.scale}set scale(i){this.blurMaterial.scale=i}getScale(){return this.blurMaterial.scale}setScale(i){this.blurMaterial.scale=i}getKernelSize(){return this.kernelSize}setKernelSize(i){this.kernelSize=i}getResolutionScale(){return this.resolution.scale}setResolutionScale(i){this.resolution.scale=i}render(i,e,t,n,r){let s=this.scene,a=this.camera,o=this.renderTargetA,l=this.renderTargetB,c=this.blurMaterial,u=c.kernelSequence,h=e;this.fullscreenMaterial=c;for(let f=0,d=u.length;f<d;++f){let v=(f&1)===0?o:l;c.kernel=u[f],c.inputBuffer=h.texture,i.setRenderTarget(v),i.render(s,a),h=v}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=h.texture,i.setRenderTarget(this.renderToScreen?null:t),i.render(s,a)}setSize(i,e){let t=this.resolution;t.setBaseSize(i,e);let n=t.width,r=t.height;this.renderTargetA.setSize(n,r),this.renderTargetB.setSize(n,r),this.blurMaterial.setSize(i,e)}initialize(i,e,t){t!==void 0&&(this.renderTargetA.texture.type=t,this.renderTargetB.texture.type=t,t!==jt?(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1"):i!==null&&i.outputColorSpace===Tt&&(this.renderTargetA.texture.colorSpace=Tt,this.renderTargetB.texture.colorSpace=Tt))}static get AUTO_SIZE(){return Jn.AUTO_SIZE}},vS=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,xS=class extends pt{constructor(i=!1,e=null){super({name:"LuminanceMaterial",defines:{THREE_REVISION:"187".replace(/\D+/g,"")},uniforms:{inputBuffer:new dt(null),threshold:new dt(0),smoothing:new dt(1),range:new dt(null)},blending:Ii,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:vS,vertexShader:Zd}),this.colorOutput=i,this.luminanceRange=e}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setInputBuffer(i){this.uniforms.inputBuffer.value=i}get threshold(){return this.uniforms.threshold.value}set threshold(i){this.smoothing>0||i>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.threshold.value=i}getThreshold(){return this.threshold}setThreshold(i){this.threshold=i}get smoothing(){return this.uniforms.smoothing.value}set smoothing(i){this.threshold>0||i>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.smoothing.value=i}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(i){this.smoothing=i}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(i){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(i){i?this.defines.COLOR="1":delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(i){return this.colorOutput}setColorOutputEnabled(i){this.colorOutput=i}get useRange(){return this.luminanceRange!==null}set useRange(i){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(i){i!==null?this.defines.RANGE="1":delete this.defines.RANGE,this.uniforms.range.value=i,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(i){this.luminanceRange=i}},_S=class extends Fn{constructor({renderTarget:i,luminanceRange:e,colorOutput:t,resolutionScale:n=1,width:r=Jn.AUTO_SIZE,height:s=Jn.AUTO_SIZE,resolutionX:a=r,resolutionY:o=s}={}){super("LuminancePass"),this.fullscreenMaterial=new xS(t,e),this.needsSwap=!1,this.renderTarget=i,this.renderTarget===void 0&&(this.renderTarget=new Ot(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="LuminancePass.Target");let l=this.resolution=new Jn(this,a,o,n);l.addEventListener("change",c=>this.setSize(l.baseWidth,l.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(i,e,t,n,r){let s=this.fullscreenMaterial;s.inputBuffer=e.texture,i.setRenderTarget(this.renderToScreen?null:this.renderTarget),i.render(this.scene,this.camera)}setSize(i,e){let t=this.resolution;t.setBaseSize(i,e),this.renderTarget.setSize(t.width,t.height)}initialize(i,e,t){t!==void 0&&t!==jt&&(this.renderTarget.texture.type=t,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}},yS=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,SS="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}",AS=class extends pt{constructor(){super({name:"DownsamplingMaterial",uniforms:{inputBuffer:new dt(null),texelSize:new dt(new qe)},blending:Ii,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:yS,vertexShader:SS})}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setSize(i,e){this.uniforms.texelSize.value.set(1/i,1/e)}},MS=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,TS="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}",bS=class extends pt{constructor(){super({name:"UpsamplingMaterial",uniforms:{inputBuffer:new dt(null),supportBuffer:new dt(null),texelSize:new dt(new qe),radius:new dt(.85)},blending:Ii,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:MS,vertexShader:TS})}set inputBuffer(i){this.uniforms.inputBuffer.value=i}set supportBuffer(i){this.uniforms.supportBuffer.value=i}get radius(){return this.uniforms.radius.value}set radius(i){this.uniforms.radius.value=i}setSize(i,e){this.uniforms.texelSize.value.set(1/i,1/e)}},ES=class extends Fn{constructor(){super("MipmapBlurPass"),this.needsSwap=!1,this.renderTarget=new Ot(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Upsampling.Mipmap0",this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new AS,this.upsamplingMaterial=new bS,this.resolution=new qe}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(i){if(this.levels!==i){let e=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let t=0;t<i;++t){let n=e.clone();n.texture.name="Downsampling.Mipmap"+t,this.downsamplingMipmaps.push(n)}this.upsamplingMipmaps.push(e);for(let t=1,n=i-1;t<n;++t){let r=e.clone();r.texture.name="Upsampling.Mipmap"+t,this.upsamplingMipmaps.push(r)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(i){this.upsamplingMaterial.radius=i}render(i,e,t,n,r){let{scene:s,camera:a}=this,{downsamplingMaterial:o,upsamplingMaterial:l}=this,{downsamplingMipmaps:c,upsamplingMipmaps:u}=this,h=e;this.fullscreenMaterial=o;for(let f=0,d=c.length;f<d;++f){let v=c[f];o.setSize(h.width,h.height),o.inputBuffer=h.texture,i.setRenderTarget(v),i.render(s,a),h=v}this.fullscreenMaterial=l;for(let f=u.length-1;f>=0;--f){let d=u[f];l.setSize(h.width,h.height),l.inputBuffer=h.texture,l.supportBuffer=c[f].texture,i.setRenderTarget(d),i.render(s,a),h=d}}setSize(i,e){let t=this.resolution;t.set(i,e);let n=t.width,r=t.height;for(let s=0,a=this.downsamplingMipmaps.length;s<a;++s)n=Math.round(n*.5),r=Math.round(r*.5),this.downsamplingMipmaps[s].setSize(n,r),s<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[s].setSize(n,r)}initialize(i,e,t){if(t!==void 0){let n=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(let r of n)r.texture.type=t;if(t!==jt)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1";else if(i!==null&&i.outputColorSpace===Tt)for(let r of n)r.texture.colorSpace=Tt}}dispose(){super.dispose();for(let i of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))i.dispose()}},wS=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`,jd=class extends ah{constructor({blendFunction:i=yt.SCREEN,luminanceThreshold:e=1,luminanceSmoothing:t=.03,mipmapBlur:n=!0,intensity:r=1,radius:s=.85,levels:a=8,kernelSize:o=oh.LARGE,resolutionScale:l=.5,width:c=Jn.AUTO_SIZE,height:u=Jn.AUTO_SIZE,resolutionX:h=c,resolutionY:f=u}={}){super("BloomEffect",wS,{blendFunction:i,uniforms:new Map([["map",new dt(null)],["intensity",new dt(r)]])}),this.renderTarget=new Ot(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Bloom.Target",this.blurPass=new gS({kernelSize:o}),this.luminancePass=new _S({colorOutput:!0}),this.luminanceMaterial.threshold=e,this.luminanceMaterial.smoothing=t,this.mipmapBlurPass=new ES,this.mipmapBlurPass.enabled=n,this.mipmapBlurPass.radius=s,this.mipmapBlurPass.levels=a,this.uniforms.get("map").value=n?this.mipmapBlurPass.texture:this.renderTarget.texture;let d=this.resolution=new Jn(this,h,f,l);d.addEventListener("change",v=>this.setSize(d.baseWidth,d.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(i){this.resolution.preferredWidth=i}get height(){return this.resolution.height}set height(i){this.resolution.preferredHeight=i}get dithering(){return this.blurPass.dithering}set dithering(i){this.blurPass.dithering=i}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(i){this.blurPass.kernelSize=i}get distinction(){return console.warn(this.name,"distinction was removed"),1}set distinction(i){console.warn(this.name,"distinction was removed")}get intensity(){return this.uniforms.get("intensity").value}set intensity(i){this.uniforms.get("intensity").value=i}getIntensity(){return this.intensity}setIntensity(i){this.intensity=i}getResolutionScale(){return this.resolution.scale}setResolutionScale(i){this.resolution.scale=i}update(i,e,t){let n=this.renderTarget,r=this.luminancePass;r.enabled?(r.render(i,e),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(i,r.renderTarget):this.blurPass.render(i,r.renderTarget,n)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(i,e):this.blurPass.render(i,e,n)}setSize(i,e){let t=this.resolution;t.setBaseSize(i,e),this.renderTarget.setSize(t.width,t.height),this.blurPass.resolution.copy(t),this.luminancePass.setSize(i,e),this.mipmapBlurPass.setSize(i,e)}initialize(i,e,t){this.blurPass.initialize(i,e,t),this.luminancePass.initialize(i,e,t),this.mipmapBlurPass.initialize(i,e,t),t!==void 0&&(this.renderTarget.texture.type=t,i!==null&&i.outputColorSpace===Tt&&(this.renderTarget.texture.colorSpace=Tt))}};var $d=class extends Fn{constructor(i,e,t=null){super("RenderPass",i,e),this.needsSwap=!1,this.needsDepthBlit=!0,this.clearPass=new Kd,this.overrideMaterialManager=t===null?null:new Yd(t),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(i){this.scene=i}set mainCamera(i){this.camera=i}get renderToScreen(){return super.renderToScreen}set renderToScreen(i){super.renderToScreen=i,this.clearPass.renderToScreen=i}get overrideMaterial(){let i=this.overrideMaterialManager;return i!==null?i.material:null}set overrideMaterial(i){let e=this.overrideMaterialManager;i!==null?e!==null?e.setMaterial(i):this.overrideMaterialManager=new Yd(i):e!==null&&(e.dispose(),this.overrideMaterialManager=null)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(i){this.overrideMaterial=i}get clear(){return this.clearPass.enabled}set clear(i){this.clearPass.enabled=i}getSelection(){return this.selection}setSelection(i){this.selection=i}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(i){this.ignoreBackground=i}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(i){this.skipShadowMapUpdate=i}getClearPass(){return this.clearPass}render(i,e,t,n,r){let s=this.scene,a=this.camera,o=this.selection,l=a.layers.mask,c=s.background,u=i.shadowMap.autoUpdate,h=this.renderToScreen?null:e;o!==null&&a.layers.set(o.getLayer()),this.skipShadowMapUpdate&&(i.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(s.background=null),this.clearPass.enabled&&this.clearPass.render(i,e),i.setRenderTarget(h),this.overrideMaterialManager!==null?this.overrideMaterialManager.render(i,s,a):i.render(s,a),a.layers.mask=l,s.background=c,i.shadowMap.autoUpdate=u}};var dE=Math.PI*.5;var CS=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,RS="uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}",PS=class extends pt{constructor(i,e,t,n,r=!1){super({name:"EffectMaterial",defines:{THREE_REVISION:"187".replace(/\D+/g,""),DEPTH_PACKING:"0",ENCODE_OUTPUT:"1"},uniforms:{inputBuffer:new dt(null),depthBuffer:new dt(null),resolution:new dt(new qe),texelSize:new dt(new qe),cameraNear:new dt(.3),cameraFar:new dt(1e3),aspect:new dt(1),time:new dt(0)},blending:Ii,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:r}),i&&this.setShaderParts(i),e&&this.setDefines(e),t&&this.setUniforms(t),this.copyCameraSettings(n)}set inputBuffer(i){this.uniforms.inputBuffer.value=i}setInputBuffer(i){this.uniforms.inputBuffer.value=i}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(i){this.uniforms.depthBuffer.value=i}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(i){this.defines.DEPTH_PACKING=i.toFixed(0),this.needsUpdate=!0}setDepthBuffer(i,e=Zn){this.depthBuffer=i,this.depthPacking=e}setShaderData(i){this.setShaderParts(i.shaderParts),this.setDefines(i.defines),this.setUniforms(i.uniforms),this.setExtensions(i.extensions)}setShaderParts(i){return this.fragmentShader=CS.replace(kt.FRAGMENT_HEAD,i.get(kt.FRAGMENT_HEAD)||"").replace(kt.FRAGMENT_MAIN_UV,i.get(kt.FRAGMENT_MAIN_UV)||"").replace(kt.FRAGMENT_MAIN_IMAGE,i.get(kt.FRAGMENT_MAIN_IMAGE)||""),this.vertexShader=RS.replace(kt.VERTEX_HEAD,i.get(kt.VERTEX_HEAD)||"").replace(kt.VERTEX_MAIN_SUPPORT,i.get(kt.VERTEX_MAIN_SUPPORT)||""),this.needsUpdate=!0,this}setDefines(i){for(let e of i.entries())this.defines[e[0]]=e[1];return this.needsUpdate=!0,this}setUniforms(i){for(let e of i.entries())this.uniforms[e[0]]=e[1];return this}setExtensions(i){this.extensions={};for(let e of i)this.extensions[e]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(i){this.encodeOutput!==i&&(i?this.defines.ENCODE_OUTPUT="1":delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(i){return this.encodeOutput}setOutputEncodingEnabled(i){this.encodeOutput=i}get time(){return this.uniforms.time.value}set time(i){this.uniforms.time.value=i}setDeltaTime(i){this.uniforms.time.value+=i}adoptCameraSettings(i){this.copyCameraSettings(i)}copyCameraSettings(i){i&&(this.uniforms.cameraNear.value=i.near,this.uniforms.cameraFar.value=i.far,i instanceof ki?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(i,e){let t=this.uniforms;t.resolution.value.set(i,e),t.texelSize.value.set(1/i,1/e),t.aspect.value=i/e}static get Section(){return kt}};var mE=Number("187".replace(/\D+/g,"")),os=255/256,gE=new Float32Array([os/256**3,os/256**2,os/256,os]),vE=new Float32Array([os,os/256,os/256**2,1/256**3]);function qd(i,e,t){for(let n of e){let r="$1"+i+n.charAt(0).toUpperCase()+n.slice(1),s=new RegExp("([^\\.])(\\b"+n+"\\b)","g");for(let a of t.entries())a[1]!==null&&t.set(a[0],a[1].replace(s,r))}}function DS(i,e,t){let n=e.getFragmentShader(),r=e.getVertexShader(),s=n!==void 0&&/mainImage/.test(n),a=n!==void 0&&/mainUv/.test(n);if(t.attributes|=e.getAttributes(),n===void 0)throw new Error(`Missing fragment shader (${e.name})`);if(a&&(t.attributes&ls.CONVOLUTION)!==0)throw new Error(`Effects that transform UVs are incompatible with convolution effects (${e.name})`);if(!s&&!a)throw new Error(`Could not find mainImage or mainUv function (${e.name})`);{let o=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,l=t.shaderParts,c=l.get(kt.FRAGMENT_HEAD)||"",u=l.get(kt.FRAGMENT_MAIN_UV)||"",h=l.get(kt.FRAGMENT_MAIN_IMAGE)||"",f=l.get(kt.VERTEX_HEAD)||"",d=l.get(kt.VERTEX_MAIN_SUPPORT)||"",v=new Set,x=new Set;if(a&&(u+=`	${i}MainUv(UV);
`,t.uvTransformation=!0),r!==null&&/mainSupport/.test(r)){let _=/mainSupport *\([\w\s]*?uv\s*?\)/.test(r);d+=`	${i}MainSupport(`,d+=_?`vUv);
`:`);
`;for(let S of r.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(let A of S[1].split(/\s*,\s*/))t.varyings.add(A),v.add(A),x.add(A);for(let S of r.matchAll(o))x.add(S[1])}for(let _ of n.matchAll(o))x.add(_[1]);for(let _ of e.defines.keys())x.add(_.replace(/\([\w\s,]*\)/g,""));for(let _ of e.uniforms.keys())x.add(_);x.delete("while"),x.delete("for"),x.delete("if"),e.uniforms.forEach((_,S)=>t.uniforms.set(i+S.charAt(0).toUpperCase()+S.slice(1),_)),e.defines.forEach((_,S)=>t.defines.set(i+S.charAt(0).toUpperCase()+S.slice(1),_));let p=new Map([["fragment",n],["vertex",r]]);qd(i,x,t.defines),qd(i,x,p),n=p.get("fragment"),r=p.get("vertex");let m=e.blendMode;if(t.blendModes.set(m.blendFunction,m),s){e.inputColorSpace!==null&&e.inputColorSpace!==t.colorSpace&&(h+=e.inputColorSpace===Tt?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),e.outputColorSpace!==dn?t.colorSpace=e.outputColorSpace:e.inputColorSpace!==null&&(t.colorSpace=e.inputColorSpace);let _=/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;h+=`${i}MainImage(color0, UV, `,(t.attributes&ls.DEPTH)!==0&&_.test(n)&&(h+="depth, ",t.readDepth=!0),h+=`color1);
	`;let S=i+"BlendOpacity";t.uniforms.set(S,m.opacity),h+=`color0 = blend${m.blendFunction}(color0, color1, ${S});

	`,c+=`uniform float ${S};

`}if(c+=n+`
`,r!==null&&(f+=r+`
`),l.set(kt.FRAGMENT_HEAD,c),l.set(kt.FRAGMENT_MAIN_UV,u),l.set(kt.FRAGMENT_MAIN_IMAGE,h),l.set(kt.VERTEX_HEAD,f),l.set(kt.VERTEX_MAIN_SUPPORT,d),e.extensions!==null)for(let _ of e.extensions)t.extensions.add(_)}}var ep=class extends Fn{constructor(i,...e){super("EffectPass"),this.fullscreenMaterial=new PS(null,null,null,i),this.listener=t=>this.handleEvent(t),this.effects=[],this.setEffects(e),this.skipRendering=!1,this.minTime=1,this.maxTime=Number.POSITIVE_INFINITY,this.timeScale=1}set mainScene(i){for(let e of this.effects)e.mainScene=i}set mainCamera(i){this.fullscreenMaterial.copyCameraSettings(i);for(let e of this.effects)e.mainCamera=i}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(i){this.fullscreenMaterial.encodeOutput=i}get dithering(){return this.fullscreenMaterial.dithering}set dithering(i){let e=this.fullscreenMaterial;e.dithering=i,e.needsUpdate=!0}setEffects(i){for(let e of this.effects)e.removeEventListener("change",this.listener);this.effects=i.sort((e,t)=>t.attributes-e.attributes);for(let e of this.effects)e.addEventListener("change",this.listener)}updateMaterial(){let i=new Dy,e=0;for(let a of this.effects)if(a.blendMode.blendFunction===yt.DST)i.attributes|=a.getAttributes()&ls.DEPTH;else{if((i.attributes&a.getAttributes()&ls.CONVOLUTION)!==0)throw new Error(`Convolution effects cannot be merged (${a.name})`);DS("e"+e++,a,i)}let t=i.shaderParts.get(kt.FRAGMENT_HEAD),n=i.shaderParts.get(kt.FRAGMENT_MAIN_IMAGE),r=i.shaderParts.get(kt.FRAGMENT_MAIN_UV),s=/\bblend\b/g;for(let a of i.blendModes.values())t+=a.getShaderCode().replace(s,`blend${a.blendFunction}`)+`
`;(i.attributes&ls.DEPTH)!==0?(i.readDepth&&(n=`float depth = readDepth(UV);

	`+n),this.needsDepthTexture=this.getDepthTexture()===null):this.needsDepthTexture=!1,i.colorSpace===Tt&&(n+=`color0 = sRGBToLinear(color0);
	`),i.uvTransformation?(r=`vec2 transformedUv = vUv;
`+r,i.defines.set("UV","transformedUv")):i.defines.set("UV","vUv"),i.shaderParts.set(kt.FRAGMENT_HEAD,t),i.shaderParts.set(kt.FRAGMENT_MAIN_IMAGE,n),i.shaderParts.set(kt.FRAGMENT_MAIN_UV,r);for(let[a,o]of i.shaderParts)o!==null&&i.shaderParts.set(a,o.trim().replace(/^#/,`
#`));this.skipRendering=e===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(i)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(i,e=Zn){this.fullscreenMaterial.depthBuffer=i,this.fullscreenMaterial.depthPacking=e;for(let t of this.effects)t.setDepthTexture(i,e)}render(i,e,t,n,r){for(let s of this.effects)s.update(i,e,n);if(!this.skipRendering||this.renderToScreen){let s=this.fullscreenMaterial;s.inputBuffer=e.texture,s.time+=n*this.timeScale,i.setRenderTarget(this.renderToScreen?null:t),i.render(this.scene,this.camera)}}setSize(i,e){this.fullscreenMaterial.setSize(i,e);for(let t of this.effects)t.setSize(i,e)}initialize(i,e,t){this.renderer=i;for(let n of this.effects)n.initialize(i,e,t);this.updateMaterial(),t!==void 0&&t!==jt&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}dispose(){super.dispose();for(let i of this.effects)i.removeEventListener("change",this.listener),i.dispose()}handleEvent(i){i.type==="change"&&this.recompile()}};var _E=[new Float32Array(3),new Float32Array(3)],yE=[new Float32Array(3),new Float32Array(3),new Float32Array(3),new Float32Array(3)],SE=[[new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,0,1]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([1,0,1]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([0,1,1]),new Float32Array([1,1,1])],[new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([0,1,1]),new Float32Array([1,1,1])]];var AE=[new Float32Array(2),new Float32Array(2)];var ME=new Float32Array([0,-.25,.25,-.125,.125,-.375,.375]),TE=[new Float32Array([0,0]),new Float32Array([.25,-.25]),new Float32Array([-.25,.25]),new Float32Array([.125,-.125]),new Float32Array([-.125,.125])],bE=[new Uint8Array([0,0]),new Uint8Array([3,0]),new Uint8Array([0,3]),new Uint8Array([3,3]),new Uint8Array([1,0]),new Uint8Array([4,0]),new Uint8Array([1,3]),new Uint8Array([4,3]),new Uint8Array([0,1]),new Uint8Array([3,1]),new Uint8Array([0,4]),new Uint8Array([3,4]),new Uint8Array([1,1]),new Uint8Array([4,1]),new Uint8Array([1,4]),new Uint8Array([4,4])],EE=[new Uint8Array([0,0]),new Uint8Array([1,0]),new Uint8Array([0,2]),new Uint8Array([1,2]),new Uint8Array([2,0]),new Uint8Array([3,0]),new Uint8Array([2,2]),new Uint8Array([3,2]),new Uint8Array([0,1]),new Uint8Array([1,1]),new Uint8Array([0,3]),new Uint8Array([1,3]),new Uint8Array([2,1]),new Uint8Array([3,1]),new Uint8Array([2,3]),new Uint8Array([3,3])];var wE=new Map([[Qi(0,0,0,0),new Float32Array([0,0,0,0])],[Qi(0,0,0,1),new Float32Array([0,0,0,1])],[Qi(0,0,1,0),new Float32Array([0,0,1,0])],[Qi(0,0,1,1),new Float32Array([0,0,1,1])],[Qi(0,1,0,0),new Float32Array([0,1,0,0])],[Qi(0,1,0,1),new Float32Array([0,1,0,1])],[Qi(0,1,1,0),new Float32Array([0,1,1,0])],[Qi(0,1,1,1),new Float32Array([0,1,1,1])],[Qi(1,0,0,0),new Float32Array([1,0,0,0])],[Qi(1,0,0,1),new Float32Array([1,0,0,1])],[Qi(1,0,1,0),new Float32Array([1,0,1,0])],[Qi(1,0,1,1),new Float32Array([1,0,1,1])],[Qi(1,1,0,0),new Float32Array([1,1,0,0])],[Qi(1,1,0,1),new Float32Array([1,1,0,1])],[Qi(1,1,1,0),new Float32Array([1,1,1,0])],[Qi(1,1,1,1),new Float32Array([1,1,1,1])]]);function rh(i,e,t){return i+(e-i)*t}function Qi(i,e,t,n){let r=rh(i,e,.75),s=rh(t,n,1-.25);return rh(r,s,1-.125)}var lh=class extends ah{constructor(){super("Finitura",`
      uniform float uSeme;
      float casuale(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor){
        vec3 c = max(inputColor.rgb, 0.); const float A = .55;
        c = mix(c, A + (1. - A) * (1. - exp(-(c - A) / (1. - A))), step(A, c));
        c = mix(max(inputColor.rgb, 0.), c, clamp(inputColor.a, 0., 1.)); // the pictures of the program keep their own colours
        vec2 d = (uv - .5) * vec2(1.05, 1.15); c *= 1. - .52 * smoothstep(.12, .75, dot(d, d) * 1.55);
        vec2 p = uv * resolution; float g = casuale(p + uSeme) + casuale(p + uSeme + 71.7) - 1.;
        c = pow(max(pow(c, vec3(1. / 2.2)) + g * .0085, 0.), vec3(2.2));
        outputColor = vec4(c, 1.); }`,{blendFunction:yt.SRC,uniforms:new Map([["uSeme",new dt(0)]])})}};function tp(i,e,t){let n=new Jd(i,{frameBufferType:tn,multisampling:0,depthBuffer:!0}),r=new jd({blendFunction:yt.ADD,mipmapBlur:!0,luminanceThreshold:.72,luminanceSmoothing:.5,intensity:.85,radius:.74,levels:7}),s=r.luminanceMaterial;s.fragmentShader=s.fragmentShader.replace("float l=luminance(texel.rgb);","texel.rgb*=clamp(texel.a,0.,1.);float l=luminance(texel.rgb);"),r.setFragmentShader(r.getFragmentShader().replace("outputColor=texture2D(map,uv)*intensity;","outputColor=vec4(texture2D(map,uv).rgb*intensity*clamp(inputColor.a,0.,1.),inputColor.a);"));let a=new lh;return n.addPass(new $d(e,t)),n.addPass(new ep(t,r,a)),{composer:n,bagliore:r,disegna(o){a.uniforms.get("uSeme").value=o*97.3%613,n.render()},misura(o,l){n.setSize(o,l,!1)},campioni(o){n.multisampling=Math.min(o,i.capabilities.maxSamples)},chiudi(){n.dispose()}}}var dr=34,mc=Math.PI,IS=i=>i<.5?16*i**5:1-(-2*i+2)**5/2,ip=i=>i<.5?4*i**3:1-(-2*i+2)**3/2;function np(){let i=new ki(dr,1,.5,1400),e=new Float64Array(6),t=new Float64Array(6),n=new Float64Array(6),r=1,s=1,a={sinistra:0,destra:0,sopra:0,sotto:0},o=null,l=!1,c=0,u=0,h=new ee,f=new ee,d=new ee,v=new ee,x=new Jt,p=(g,M)=>{d.set(-Math.sin(g)*Math.cos(M),-Math.sin(M),-Math.cos(g)*Math.cos(M)),h.set(Math.cos(g),0,-Math.sin(g)),f.crossVectors(h,d)},m=()=>s/2/Math.tan(dr*mc/360),_=()=>(a.destra-a.sinistra)/2,S=()=>(a.sotto-a.sopra)/2,A={camera:i,ora:e,meta:t,limiti:{x:100,z0:-60,z1:60,d0:9,d1:300,p0:.12,p1:1.3,giro:.9},rotaia:null,toccata:!1,get inVolo(){return!!o},get larga(){return r},get alta(){return s},get libero(){return{x0:a.sinistra,y0:a.sopra,x1:r-a.destra,y1:s-a.sotto}},misura(g,M){r=Math.max(1,g),s=Math.max(1,M),i.aspect=r/s},spazio(g){a={...a,...g},a.sinistra+a.destra>r*.8&&(a.sinistra=a.destra=0),a.sopra+a.sotto>s*.8&&(a.sopra=a.sotto=0)},calmo(g){l=g},inquadra(g,M,y,b,I,L=new Float64Array(6)){p(M,y);let U=m(),H=Math.max(60,(r-a.sinistra-a.destra)/2-b)/U,z=Math.max(60,(s-a.sopra-a.sotto)/2-I)/U;v.set(0,0,0);for(let w of g)v.x+=w[0],v.y+=w[1],v.z+=w[2];v.multiplyScalar(1/Math.max(1,g.length));let C=10;if(g.some(w=>w[3])){C=120;for(let w=0;w<60;w++){let G=9,k=-9,N=9,B=-9;for(let V of g){let D=V[0]-v.x,W=V[1]-v.y,X=V[2]-v.z,Z=Math.max(2,C+D*d.x+W*d.y+X*d.z),oe=(D*h.x+X*h.z)/Z,he=(D*f.x+W*f.y+X*f.z)/Z;G=Math.min(G,oe),k=Math.max(k,oe+(V[3]||0)/U),N=Math.min(N,he),B=Math.max(B,he)}v.addScaledVector(h,(G+k)/2*C).addScaledVector(f,(N+B)/2*C),C=Math.max(6,C*(1+(Math.max((k-G)/2/H,(B-N)/2/z)-1)*.7))}return L.set([v.x,v.y,v.z,M,y,C]),L}for(let w=0;w<14;w++){C=4;for(let V of g){let D=V[0]-v.x,W=V[1]-v.y,X=V[2]-v.z,Z=D*d.x+W*d.y+X*d.z;C=Math.max(C,Math.abs(D*h.x+X*h.z)/H-Z,Math.abs(D*f.x+W*f.y+X*f.z)/z-Z)}let G=9,k=-9,N=9,B=-9;for(let V of g){let D=V[0]-v.x,W=V[1]-v.y,X=V[2]-v.z,Z=C+D*d.x+W*d.y+X*d.z,oe=(D*h.x+X*h.z)/Z,he=(D*f.x+W*f.y+X*f.z)/Z;G=Math.min(G,oe),k=Math.max(k,oe),N=Math.min(N,he),B=Math.max(B,he)}v.addScaledVector(h,(G+k)/2*C).addScaledVector(f,(N+B)/2*C)}return L.set([v.x,v.y,v.z,M,y,C]),L},appoggia(g,M){p(g[3],g[4]);let y=(M-g[1])/d.y;return g[0]+=d.x*y,g[1]=M,g[2]+=d.z*y,g[5]+=y,g},posaRotaia(g=A.rotaia.binario.s){let M=A.rotaia;if(M.dist=Bt(M.dist,M.d0,M.d1),M.tipo!=="strada")t.set([0,M.alto,0,M.lato,M.pi,M.dist]);else{let y=qa(g);t.set([y.x*.8,M.alto,y.z,M.lato,M.pi,M.dist])}return t},vola(g,M=1.35){if(g!==t&&t.set(g),A.toccata=!1,e[3]+=Math.round((t[3]-e[3])/(2*mc))*2*mc,l){e.set(t),o=null;return}n.set(e);let y=Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2]),b=Math.abs(Math.log(t[5]/n[5]));if(y<.05&&b<.003&&Math.abs(t[3]-n[3])+Math.abs(t[4]-n[4])<.003){o=null,e.set(t);return}o={t:0,durata:M,arco:Math.min(1.1,Math.log(1+y/(n[5]+t[5])*1.5))*(1-pn(.6,1.6,b)),misto:pn(.15,.9,b)}},posaSubito(g){t.set(g),e.set(g),o=null},ferma(){o&&(o=null,A.rotaia||t.set(e)),A.toccata=!0},aggiorna(g){let M=!1;if(o){M=!0,o.t=Math.min(1,o.t+g/o.durata);let L=o.durata>2?ip(o.t):IS(o.t)*.55+ip(o.t)*.45,U=Math.log(n[5]),H=Math.log(t[5]),z=Math.exp(U+(H-U)*L),C=1-L,w=Math.abs(n[5]-t[5])>.01?(z-t[5])/(n[5]-t[5]):C,G=C+(w-C)*o.misto;for(let N=0;N<3;N++)e[N]=t[N]+(n[N]-t[N])*G;for(let N=3;N<5;N++)e[N]=n[N]+(t[N]-n[N])*L;let k=Math.sin(mc*L);e[5]=z*Math.exp(o.arco*k),e[4]=Math.min(1.35,e[4]+.1*o.arco*k),o.t>=1&&(e.set(t),o=null)}else{let L=l?1:1-Math.exp(-g*9);for(let U=0;U<6;U++){let H=t[U]-e[U];Math.abs(H)>(U===3||U===4?2e-5:2e-4*e[5]*.1)?(e[U]+=H*L,M=!0):e[U]=t[U]}}let y=l?1:1-Math.exp(-g*6),b=_(),I=S();return Math.abs(b-c)+Math.abs(I-u)>.3?(c+=(b-c)*y,u+=(I-u)*y,M=!0):(c=b,u=I),p(e[3],e[4]),i.position.set(e[0]-d.x*e[5],Math.max(.8,e[1]-d.y*e[5]),e[2]-d.z*e[5]),i.quaternion.setFromRotationMatrix(A.m.makeBasis(h,f,v.copy(d).negate())),c||u?i.setViewOffset(r,s,c,u,r,s):(i.clearViewOffset(),i.updateProjectionMatrix()),i.updateMatrixWorld(),x.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),M},m:new Jt,assi:{r:h,u:f,av:d},proietta(g,M,y,b){let I=x.elements,L=I[3]*g+I[7]*M+I[11]*y+I[15];return b.w=L,L<.5?(b.x=b.y=-9999,b.k=0,b):(b.x=((I[0]*g+I[4]*M+I[8]*y+I[12])/L*.5+.5)*r,b.y=(.5-(I[1]*g+I[5]*M+I[9]*y+I[13])/L*.5)*s,b.k=m()/L,b)},raggio(g,M,y){return y.set(g/r*2-1,1-M/s*2,.5).unproject(i).sub(i.position).normalize()},trascina(g,M){A.ferma();let y=t[5]/m(),b=A.rotaia;if(b){b.tipo!=="strada"?b.binario.trascina(-g*y):(b.binario.trascina(M*y/Ya*1.6),b.lato=Bt(b.lato-g*.0016,-.5,.5)),A.posaRotaia();return}let I=Math.sin(t[3]),L=Math.cos(t[3]),U=M*y/Math.max(.35,Math.sin(t[4])),H=A.limiti;t[0]=Bt(t[0]-g*y*L-U*I,-H.x,H.x),t[2]=Bt(t[2]+g*y*I-U*L,H.z0,H.z1)},lascia(){A.rotaia?.binario?.lascia()},gira(g,M){A.ferma();let y=A.rotaia,b=A.limiti;if(y){y.lato=Bt(y.lato-g*.003,-.45,.45),y.pi=Bt(y.pi+M*.003,.02,y.p1??.7),A.posaRotaia();return}t[3]=Bt(t[3]-g*.004,-b.giro,b.giro),t[4]=Bt(t[4]+M*.004,b.p0,b.p1)},zoom(g,M,y){A.ferma();let b=A.rotaia,I=A.limiti;if(b){b.dist*=g,A.posaRotaia();return}let L=Bt(t[5]*g,I.d0,I.d1),U=L/t[5];if(U===1)return;A.raggio(M,y,v);let H=(e[1]-i.position.y)/v.y;H>0&&H<e[5]*4&&(t[0]=Bt(i.position.x+v.x*H+(t[0]-i.position.x-v.x*H)*U,-I.x,I.x),t[2]=Bt(i.position.z+v.z*H+(t[2]-i.position.z-v.z*H)*U,I.z0,I.z1)),t[5]=L},viaggia(g){A.ferma();let M=A.rotaia.binario;M.spingi(g/100*M.corsa),A.posaRotaia()}};return A}function gc(i=null,e=1){let t=e*.1,n=null,r=0,s=1e9,a=!1,o=!0,l=0,c=0,u=0,h=p=>i.reduce((m,_)=>Math.abs(_-p)<Math.abs(m-p)?_:m,i[0]??0),f=p=>{let m=p<.5?4*p**3:1-(-2*p+2)**3/2,_=p<.5?16*p**5:1-(-2*p+2)**5/2;return m*.6+_*.4},d={usato:!1,s:0,meta:0,v:0,da:0,a:0,corsa:e,vicina:h,get inVolo(){return!!n},limiti(p,m){p>m&&(p=m=(p+m)/2),d.da=p,d.a=m,d.meta=Bt(d.meta,p,m)},metti(p){d.s=d.meta=Bt(p,d.da,d.a),d.v=0,n=null,o=!0},vola(p,m){if(d.usato=!0,p=Bt(p,d.da,d.a),a=!1,o=!0,d.meta=p,Math.abs(p-d.s)<.01){n=null;return}n={da:d.s,t:0,durata:m*(1+.25*Bt(Math.abs(p-d.s)/900,0,1))}},spingi(p){n=null,d.usato=!0,o&&(l=d.meta),o=!1,a=!1,d.meta=Bt(d.meta+p,d.da,d.a),r=Math.sign(p)||r,s=0},trascina(p){n=null,d.usato=!0,a||(l=v(d.s),d.meta=d.s,c=0),a=!0,o=!1,d.meta=Bt(d.meta+p,d.da-e*.2,d.a+e*.2),u+=p,s=0},lascia(){if(!a)return;a=!1;let p=Bt(c*.22,-6*e,6*e);r=Math.abs(d.meta-l+p)>t?Math.sign(d.meta-l+p):0,d.meta=Bt(d.meta+p,d.da,d.a),x()},aggiorna(p,m){let _=d.s;if(n)return n.t=m?1:Math.min(1,n.t+p/n.durata),d.s=n.da+(d.meta-n.da)*f(n.t),d.v=p>0?(d.s-_)/p:0,n.t>=1&&(n=null,d.s=d.meta,d.v=0),!0;if(a?(c+=(u/Math.max(p,.004)-c)*(1-Math.exp(-p*16)),u=0):!o&&(s+=p)>.14&&x(),m)return d.s=d.meta,d.v=0,d.s!==_;let S=a?26:o?7.5:10,A=d.s-d.meta,g=(d.v+S*A)*p,M=Math.exp(-S*p);return Math.abs(A)<e*3e-4&&Math.abs(d.v)<e*.002?(d.s=d.meta,d.v=0,a||!o||d.s!==_):(d.v=(d.v-S*g)*M,d.s=d.meta+(A+g)*M,!0)}},v=p=>i?.length?h(p):p;function x(){if(o=!0,!i?.length)return;let p=h(d.meta);if(r&&Math.abs(p-l)<.01){let m=i.filter(_=>(_-l)*r>.01);m.length&&Math.abs(d.meta-l)>t&&(p=r>0?Math.min(...m):Math.max(...m))}d.meta=p,r=0}return d}var Ka={alta:{densita:1.5,pixel:42e5,campioni:4,linee:180,segmenti:720,riflessi:!0,polvere:!0,aloni:7},media:{densita:1.15,pixel:29e5,campioni:2,linee:180,segmenti:440,riflessi:!0,polvere:!0,aloni:6},bassa:{densita:1,pixel:21e5,campioni:0,linee:130,segmenti:340,riflessi:!1,polvere:!1,aloni:5}},vc=Object.keys(Ka),cs=90,rp=24,LS=18.5,US=6e3;function sp(){let i=new Float32Array(cs),e=new Float32Array(cs),t=0,n=0,r=0,s=US,a=-1e9,o=0,l=rp,c=16.7,u=()=>{t=0};return{get mediana(){return c},aspetta(h,f){n=Math.max(n,h+f),r=0,u()},fotogramma(h,f,d,v){if(f<n)return null;if(h>1e3)return u(),null;if(i[t%cs]=h,++t<cs||t%15)return null;e.set(i),e.sort(),c=e[cs>>1];let x=vc.indexOf(d),p=e[Math.floor(cs*.85)]-e[Math.floor(cs*.15)];return c>l?(r=0,x===2&&v&&o&&c>o*.93&&p<3?(l=c*1.2,o=0,u(),{livello:vc[0],sottile:!1}):(f-a<12e3&&(s=Math.min(s*2,6e5)),x===2&&v?null:(x===0&&(o=c),u(),x<2?{livello:vc[x+1],sottile:!1}:{livello:d,sottile:!0}))):c>Math.max(LS,l===rp?0:l)?(r=0,null):(r||(r=f),(x>0||v)&&f-r>s?(a=f,r=0,u(),{livello:v?d:vc[x-1],sottile:!1}):null)}}}var ap={px:18,ms:260};function op(i,e){let t=new Map,n=null,r=!1,s=null,a=u=>{let h=i.getBoundingClientRect();return[u.clientX-h.left,u.clientY-h.top]},o=()=>{let[u,h]=[...t.values()];return{x:(u[0]+h[0])/2,y:(u[1]+h[1])/2,d:Math.hypot(u[0]-h[0],u[1]-h[1])||1}},l={pointerdown(u){let h=a(u);t.set(u.pointerId,h);try{i.setPointerCapture(u.pointerId)}catch{}if(t.size>1){n=null,s=o();return}r=!1,n={x:h[0],y:h[1],t:u.timeStamp,tasto:u.button,soglia:u.pointerType==="mouse"?7:14},e.preme(h[0],h[1])},pointermove(u){let h=a(u),f=t.get(u.pointerId);if(!f){e.punta(h[0],h[1],u);return}t.set(u.pointerId,h);let d=h[0]-f[0],v=h[1]-f[1];if(t.size>1){let x=o();e.zoom(s.d/x.d,x.x,x.y),e.gira(x.x-s.x,x.y-s.y),s=x;return}if(!r){if(n&&Math.hypot(h[0]-n.x,h[1]-n.y)<n.soglia)return;r=!0,e.comincia()}n?.tasto===2||n?.tasto===1||u.shiftKey?e.gira(d,v):e.trascina(d,v)},pointerup(u){let h=a(u),f=t.has(u.pointerId)&&t.size===1?n:null;t.delete(u.pointerId),!t.size&&(e.lascia(),n=null,f?.tasto===0&&(!r||u.timeStamp-f.t<ap.ms&&Math.hypot(h[0]-f.x,h[1]-f.y)<ap.px)&&e.clic(...h,u),r=!1)},pointercancel(u){t.delete(u.pointerId),t.size||(n=null,r=!1,e.lascia())},pointerleave(u){t.size||e.fuori(u)},contextmenu(u){u.preventDefault()},wheel(u){u.preventDefault();let h=u.deltaMode===1?32:u.deltaMode===2?400:1,f=d=>Math.max(-240,Math.min(240,d*h));e.rotella(f(u.deltaX),f(u.deltaY),u.ctrlKey,...a(u))}};for(let u in l)i.addEventListener(u,l[u],{passive:!1});let c=i.style.touchAction;return i.style.touchAction="none",{chiudi(){for(let u in l)i.removeEventListener(u,l[u]);i.style.touchAction=c}}}var lp=6,BS=.3;function cp(i){let e=document.createElement("div");e.className="mondo-nomi",i.append(e);let t=new Map,n=[],r=[],s=0,a=0,o={x0:0,y0:0,x1:1,y1:1},l=x=>{let p=x.taglie.get(x.classe);p||x.taglie.set(x.classe,p=[x.el.offsetWidth,x.el.offsetHeight]),x.w=p[0],x.h=p[1]},c=(x,p,m,_)=>{let S=0;for(let A of r){let g=Math.min(x+m,A[2])-Math.max(x,A[0]),M=Math.min(p+_,A[3])-Math.max(p,A[1]);g>0&&M>0&&(S+=g*M*A[4])}return S},u=new Float32Array(2),h=(x,p)=>{let m=x.r,_=x.w,S=x.h;u[0]=p===0?m+6:p===1?-m-6-_:p===4||p===6?-_*.8:p===5||p===7?-_*.2:-_/2,u[1]=p<2||p===8?-S/2:p===2||p>5?(x.giu??m)+4:-(x.su??m)-S-4},f=(x,p=0)=>{let m=x.ax+u[0],_=x.ay+u[1];return m>=o.x0+8-p&&_>=o.y0+6-p&&m+x.w<=o.x1-8+p&&_+x.h<=o.y1-6+p},d=(x,p)=>c(x.ax+u[0]-(p?x.mx:0),x.ay+u[1]-(p?x.my:-2),x.w+(p?x.mx*2:0),x.h+(p?x.my*2:-4));function v(x,p){if(x.opaca<=.03)return-1;if(x.posata)return h(x,x.lato),x.obbligo||f(x,12)&&d(x,!1)===0?x.lato:-1;if(p&&!x.obbligo)return-1;let m=-1,_=1e12;for(let S=0;S<x.lati.length;S++){let A=x.lati[S];if(a-x.quando<BS&&A!==x.lato||(h(x,A),!f(x)))continue;let g=d(x,!0);if(!g)return A;x.obbligo&&g<_&&(_=g,m=A)}return m<0&&x.obbligo?x.lati[0]:m}return{comincia(x){n.length=0,r.length=0,o=x,s++},prendi(x,p,m,_,S){let A=t.get(x);if(!A){let g=document.createElement("div");if(g.textContent=m,_){let M=document.createElement(p.startsWith("versione")?"small":"i");M.textContent=_,g.append(M)}S&&g.style.setProperty("--c",S),A={chiave:x,el:g,classe:null,taglie:new Map,vista:!1,posata:!1,lato:0,verso:0,quando:-9,x:0,y:0,giro:0,ref:null,op:-1,stato:""},t.set(x,A),e.append(g)}return A.classe!==p&&(A.classe=p,A.el.className="mondo-nome "+p+A.stato,A.w=0),A},occupa(x,p,m){r.push([x-m,p-m,x+m,p+m,1])},metti(x,p,m,_,S,A){x.ax=p,x.ay=m,x.r=_,x.lati=S,x.prio=A.prio,x.opaca=A.opaca??1,x.obbligo=!!A.obbligo,x.su=A.su,x.giu=A.giu,x.ref=A.ref||null,x.mx=A.mx??4,x.my=A.my??1,x.peso=A.peso??3,x.sopra=!!A.sopra,x.entra=A.entra??1,x.giro=s,n.push(x);let g=(A.sopra?" accesa":A.luce?" vicina-accesa":"")+(A.sopra&&S[0]===0&&_<17?" col-punto":"");g!==x.stato&&(x.stato=g,x.el.className="mondo-nome "+x.classe+g),g&&x.sopra&&x.el.style.setProperty("--r",Math.round(_*2+11)+"px")},risolvi(x,p,m){if(a+=p,x){for(let _ of n)_.w||l(_);n.sort((_,S)=>S.prio+(S.posata?lp:0)-_.prio-(_.posata?lp:0));for(let _ of n){let S=v(_,m),A=_.posata;_.posata=S>=0,_.posata?(_.lato=S,h(_,S),r.push([_.ax+u[0],_.ay+u[1],_.ax+u[0]+_.w,_.ay+u[1]+_.h,_.peso])):A&&(_.quando=a)}for(let _ of t.values())_.giro!==s&&_.posata&&(_.posata=!1,_.quando=a)}for(let _ of t.values()){let S=_.giro===s,A=S&&_.posata;if(S&&_.sopra&&!A){if(_.w||l(_),!_.vista){_.lato=_.lati[0];for(let M of[_.lati[0],0,1,3,2])if(h(_,M),f(_)){_.lato=M;break}}A=!0}_.vista=A,A&&_.lato!==_.verso&&(_.verso=_.lato,_.el.style.textAlign=[1,4,6].includes(_.lato)?"right":_.lato===2||_.lato===3?"center":"left");let g=A?Math.round((_.sopra?1:_.opaca*_.entra)*20)/20:0;if(A){h(_,_.lato);let M=Math.round((_.ax+u[0])*4)/4,y=Math.round((_.ay+u[1])*4)/4;(M!==_.x||y!==_.y)&&(_.x=M,_.y=y,_.el.style.transform=`translate(${M}px,${y}px)`)}g!==_.op&&(_.op=g,_.el.style.opacity=g,_.el.style.visibility=g?"visible":"hidden")}},vicino(x,p){let m=null,_=1e9;for(let S of n)if(S.vista&&S.ref&&S.op>.1){let A=Math.max(S.x-x,x-S.x-S.w,0),g=Math.max(S.y-p,p-S.y-S.h,0),M=Math.hypot(A,g)+(S.ref.tipo==="area"?9:0)-(S.sopra?1:0)+(S.posata?0:7);M<_&&(_=M,m=S.ref)}return{ref:m,d:_}},dove(x){for(let p of n)if(p.vista&&p.op>.1&&p.ref&&p.ref.tipo===x.tipo&&p.ref.id===x.id)return{x:p.x,y:p.y,w:p.w,h:p.h};return null},togli(x){for(let[p,m]of t)p.startsWith(x)&&(m.el.remove(),t.delete(p))},rimisura(){for(let x of t.values())x.taglie.clear(),x.w=0},elenco(){return[...t.values()].filter(x=>x.op>0).map(x=>({chiave:x.chiave,x:x.x,y:x.y,w:x.w,h:x.h,ax:x.ax,ay:x.ay,op:x.op,fissa:x.posata}))},get viste(){let x=0;for(let p of t.values())p.op>0&&x++;return x},chiudi(){e.remove(),t.clear()}}}var up=["mappa","foto"],hp=()=>({gruppo:new $i,aggiorna:()=>!1}),Ja=1.55,fp=1.3,dp=[0],FS=[1],pp=[2],ch=[8],mp=[3],OS=[3,2],zS=[0,2,1],uh=22,kS=280,GS=i=>{let e=Math.cos(i),t=Math.sin(i),n=e>=0;return Math.abs(e)<.2?t>0?[3,n?5:4,n?0:1]:[2,n?7:6,n?0:1]:n?t>0?[0,5,7,3]:[0,7,5,2]:t>0?[1,4,6,3]:[1,6,4,2]},gp=i=>i<.5?4*i**3:1-(-2*i+2)**3/2;function vp({canvas:i,etichette:e,dati:t,su:n={},conserva:r=!1}){let s=(O,...K)=>n[O]?.(...K),a=Rd(t),o=a.funzioni.length,l={};for(let O of up)l[O]=th[O](a,{w:i.clientWidth||innerWidth,h:i.clientHeight||innerHeight});let c=i.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:r});if(!c)throw new Error("WebGL2 non disponibile");let u=new oc({canvas:i,context:c,antialias:!1});u.info.autoReset=!1,u.setClearColor(264459,1);let h=new Float32Array(Math.max(1,o)*4*5),f=O=>h.subarray(O*o*4,(O+1)*o*4),d=new Fs(h,Math.max(1,o),5,fn,en);d.needsUpdate=!0;let[v,x,p,m,_]=[0,1,2,3,4].map(f),S={uTempo:{value:0},uPx:{value:1},uNebbia:{value:.003},uVicino:{value:.01},uRis:{value:new qe(1,1)},uF:{value:d},uZona:{value:new Zt(0,0,1/340,0)},uAlba:{value:0},uCurva:{value:1},uFuoco:{value:new qe},uScorri:{value:0},uMuro:{value:0},uSky:{value:0},uStrada:{value:0},uMacchia:{value:1},uBordi:{value:new qe(-1e4,1e5)}};for(let O of a.funzioni){let K=O.i*4,ce=O.tessera;O.area.colore.toArray(x,K),m.set([ce?.w||0,ce?.h||0,0,0],K),_.set([(O.i*5+O.area.i)%8,O.i*.618%1,0,0],K)}let A=new Xn;A.matrixAutoUpdate=!1;let g=np(),{camera:M}=g,y=Ud(S,o),b=Ld(S,a),I=Bd(S,a),L=Nd(S,a,l.prove?.barre||[]),U=Od(S,a),H=gc(l.foto.fermate,15),z=gc(null,14),C=gc(a.versioni.map(O=>O.i),.75),w={foto:H,prove:z,tempo:C};H.limiti(l.foto.fermate[0]??0,l.foto.fermate.at(-1)??0),H.metti(0),C.limiti(0,Math.max(0,a.versioni.length-1)),Object.assign(S,{uTempoVista:{value:0},uProveVista:{value:0}});let G=Hd(S,l.foto.tessere,B),k=hp(),N=hp();A.add(b.gruppo,y.mesh,I.gruppo,L.mesh,L.orbite,U.mesh,G.gruppo,k.gruppo,N.gruppo);function B(O,K){K&&u.initTexture(K);let ce=u.getRenderTarget();u.setRenderTarget(V.composer.inputBuffer),u.compileAsync(O,M,A).catch(()=>{}),u.setRenderTarget(ce)}let V=tp(u,A,M),D=cp(e),W="mappa",X=null,Z=null,oe=null,he=null,ve=null,ue=!1,ze=!1,lt=!1,Be=!1,tt=!0,We=1,Qe=1,Et=0,$e=99,rt=0,mt=!1,vt=2.8,Je=null,St=!1,oi=!1,Dt=0,q=0,It=!0,et=null,ut=!1,Se=0,wt=0,Re={pos:new Float32Array(o*3),raggio:new Float32Array(o),stelo:new Float32Array(o),muro:new Float32Array(o)},Pe={pos:Re.pos.slice(),raggio:Re.raggio.slice(),stelo:Re.stelo.slice(),muro:Re.muro.slice()},R=new Float32Array(o),T=new Float32Array(o),J=new Float32Array(o),fe=new Float32Array(o),ae=new Float32Array(o),Te=new Float32Array(o),Ae=new Float32Array(o),Q={x:0,y:0,w:0,k:0},se={x:0,z:0,ang:0},be=new ee,F=new ee;[...a.aree].sort((O,K)=>O.x-K.x||O.z-K.z).forEach((O,K,ce)=>O.funzioni.forEach((ne,Ce)=>{Ae[ne.i]=.8+K/Math.max(1,ce.length)*1.3+Ce*.02}));function le(O){if(!O)return null;let K={area:a.areaDi,funzione:a.funzione,elemento:a.elemento,prova:a.prova,versione:a.versione}[O.tipo]?.get(O.id);return K?{tipo:O.tipo,id:O.id,o:K}:null}let re=(O,K)=>O?.tipo===K?.tipo&&O?.id===K?.id,_e=O=>O&&{tipo:O.tipo,id:O.id},ge=O=>O?.tipo==="funzione"?O.o:O?.tipo==="elemento"?O.o.f:null,ye=(O,K)=>O.tipo==="area"?K.area===O.o:O.tipo==="versione"?K.versione===O.o:O.tipo==="prova"?O.o.funzioni.includes(K):!1;function De(){tt=!0;let O=oe||Z,K=ge(X),ce=ge(O),ne=ut?ce:null,Ce=ve&&new Set(ve),Ge=W==="mappa"||W==="tempo";for(let xe of a.funzioni){let Ve=xe.i,Ze=1,Ie=0;if(X){let Ct=W==="mappa"?K?.2:.34:W==="tempo"?.3:.5;K?(Ze=xe===K?1.15:K.vicine.has(Ve)?.75:Ct,xe===K&&(Ie=.8)):Ze=ye(X,xe)?1.05:Ct}Ce&&(Ze=Ce.has(Ve)?1.1:.1,Ce.has(Ve)&&(Ie=Math.max(Ie,.35))),W==="prove"&&(Ze*=.4),he&&!he.has(xe.id)&&(Ze=Math.min(Ze,.07)),Te[Ve]=Ze,O&&!(O.tipo==="elemento"&&ce===K)&&(ce?xe===ce?(Ze=Math.max(Ze,1.2),Ie=1):ut&&(ce.vicine.has(Ve)?(Ze=Math.max(Ze,.85),Ie=Math.max(Ie,.3)):Ze*=X?.8:.5):ye(O,xe)?(Ze=Math.max(Ze,1.1),Ie=Math.max(Ie,.3)):ut&&(Ze*=.6)),T[Ve]=Ze,J[Ve]=W==="foto"?Ie*.4:Ie,fe[Ve]=K===xe&&Ge&&xe.elementi.length?1:0}let it=ne||K;K&&Ge&&K.elementi.length&&L.apri(K);for(let xe of a.prove)xe.meta=1,he&&!xe.funzioni.some(Ve=>he.has(Ve.id))&&(xe.meta=.12),X?.tipo==="prova"&&(xe.meta=X.o===xe?1.8:.4*xe.meta),O?.tipo==="prova"?xe.meta=O.o===xe?1.8:ut?xe.meta*.75:xe.meta:it?xe.meta=xe.funzioni.includes(it)?1.7:.25:(ut&&O||X)?.tipo==="area"&&(xe.meta=xe.funzioni.some(Ve=>ye(ut&&O||X,Ve))?1.4:.25);for(let xe of a.versioni)xe.meta=[O,X].some(Ve=>Ve?.o===xe)?1:it?.versione===xe?.7:X?.tipo==="versione"?-.45:0;for(let xe of l.foto.tessere)xe.meta=xe.f===ce||xe.f===K?1:0;let me=W==="mappa"?X||ve?.05:.14:0,de=W==="mappa"?1.15:W==="tempo"?.7:0;Xe=(xe,Ve)=>(it&&!ve&&(xe===it.i||Ve===it.i)?de:me)*Math.min(1,ae[xe],ae[Ve])*(rt<vt?pn(.35,.8,rt-Math.max(Ae[xe],Ae[Ve])):1),L.uniformi.uSopra.value=O?.tipo==="elemento"?O.o.i:-1,L.uniformi.uScelta.value=X?.tipo==="elemento"?X.o.i:-1,q=0}let Xe=()=>0;function pe(){clearTimeout(Se),ut=!1,(oe||Z)&&(Se=setTimeout(()=>{ut=!0,De()},kS)),De()}let Fe=O=>{let K=O.i*3,ce=l.mappa.pos;return[ce[K],ce[K+1],ce[K+2],We>700?Xa(O.nome)+26:0]},je=()=>a.funzioni.length?a.funzioni.map(Fe):[[-30,0,-20],[30,0,20]],Me=l.mappa.limiti.x;function Ke(){if(g.rotaia=null,W==="mappa"){let Ge=g.inquadra(je(),0,l.mappa.pi,We>700?30:14,We>700?46:34);return g.appoggia(Ge,3),Object.assign(g.limiti,{x:Me,z0:-l.mappa.limiti.z,z1:l.mappa.limiti.z,d0:10,d1:Ge[5]*1.25,p0:.12,p1:1.35,giro:.95}),Ge}let O=g.libero,K=O.x1-O.x0,ce=Math.max(1,O.y1-O.y0),ne=K/ce,Ce=g.alta/2/Math.tan(dr*Math.PI/360);if(W==="prove"){let Ge=Math.max(20,...a.prove.map(me=>me.alta))+1,it=Math.max(Ce*Ge/(ce*.87),40);return g.rotaia={tipo:"sky",binario:z,alto:Ge*.43,lato:0,pi:.05,p1:.5,dist:it,d0:it*.4,d1:Math.max(it*1.3,190)},$t(it),g.posaRotaia()}return g.rotaia=W==="foto"?{tipo:"muro",binario:H,alto:8.7,lato:0,pi:.035,p1:.35,dist:Ce/Math.min(ce*.52/15.4,K*.88/l.foto.larga),d0:22,d1:200}:{tipo:"strada",binario:C,alto:10.5,lato:-.05,pi:.13,dist:54*Math.max(1,1.3/ne),d0:18,d1:130},g.posaRotaia()}function $t(O){let K=g.libero,ce=O/(g.alta/2/Math.tan(dr*Math.PI/360)),ne=(K.x1-K.x0)/2;z.limiti((ne-190)*ce,l.prove.lungo-(ne-70)*ce),l.prove.mezza=Math.min(90,(ne-40)*ce*.86)}let ei=null,ui=[i.clientWidth||innerWidth,i.clientHeight||innerHeight];function li(){We<200||Qe<200||Math.abs(We/ui[0]-1)+Math.abs(Qe/ui[1]-1)<.1||(ui=[We,Qe],l.mappa=$u(a,{w:We,h:Qe}),Me=l.mappa.limiti.x,b.aree(),W==="mappa"&&rt>=vt&&(Pe.pos.set(Re.pos),Pe.raggio.set(Re.raggio),Pe.stelo.set(Re.stelo),Pe.muro.set(Re.muro),R.fill(0),$e=0))}function Gn(O){let K=ge(O);if(W==="mappa"){if(K){Ke();let Ge=K.i*3,it=l.mappa.pos,me=[it[Ge],it[Ge+1]+(K.elementi.length?rn:0),it[Ge+2]],de=K.elementi.length?K.anelli.max:5,xe=me[0]/Me*.3,Ve=.27,Ze=[],Ie=[Math.cos(xe),0,-Math.sin(xe)],Ct=Math.sin(Ve),Ye=Math.cos(Ve),Wt=[-Math.sin(xe)*(Ct*.62+Ye*.78),Ye*.62-Ct*.78,-Math.cos(xe)*(Ct*.62+Ye*.78)];for(let Ht=0;Ht<12;Ht++){let ft=Ht/12*6.2832,ci=Math.cos(ft)*de*1.45,Qr=Math.sin(ft)*de;Ze.push([me[0]+Ie[0]*ci+Wt[0]*Qr,me[1]+Wt[1]*Qr,me[2]+Ie[2]*ci+Wt[2]*Qr])}let fi=g.inquadra(Ze,xe,Ve,Math.min(K.elementi.length?K.elementi.length<20?250:175:120,(g.libero.x1-g.libero.x0)*(K.elementi.length<20?.2:.15)),64);return O.tipo==="elemento"&&(fi[5]*=.9),fi}let ne=O.o;if(!ne.funzioni.length)return Ke();Ke();let Ce=g.inquadra(ne.funzioni.map(Fe).concat([[ne.x-9,0,ne.z],[ne.x+9,0,ne.z]]),ne.x/Me*.16,.64,Math.min(70,(g.libero.x1-g.libero.x0)*.08),96);return g.appoggia(Ce,3)}if(W==="prove"){Ke();let ne=O.tipo==="prova"?[O.o]:K?K.prove.map(Ge=>a.prova.get(Ge)).filter(Boolean):[],Ce=g.rotaia;return O.tipo==="prova"&&(Ce.dist*=.9,Ce.alto*=.9,$t(Ce.dist)),zi=ne.length?ne.reduce((Ge,it)=>Ge+it.s,0)/ne.length:null,g.posaRotaia()}Ke();let ce=g.rotaia;if(W==="foto")if(K){let ne=ei?.f===K?ei:l.foto.tessere.find(it=>it.f===K&&Math.abs(it.s-H.meta)<.1)||K.tessera,Ce=g.libero,Ge=g.alta/2/Math.tan(dr*Math.PI/360);zi=ne?ne.s:H.vicina(K.sMuro),ne&&(ce.dist=Math.max(ce.d0,ce.dist*.6,Ge/Math.min((Ce.y1-Ce.y0)*.66/ne.h,(Ce.x1-Ce.x0)*.85/ne.w)))}else O.o.a>O.o.da&&(zi=l.foto.fermate.find(ne=>ne>O.o.da));else{let ne=O.tipo==="versione"?O.o:K?.versione;if(K&&ne){C.metti(ne.i);let Ce=K.i*3,Ge=l.tempo.pos,it=K.elementi.length?K.anelli.max:5,me=g.posaRotaia();return me[0]=Ge[Ce],me[1]=Math.max(Ge[Ce+1],5),me[2]=Ge[Ce+2],me[3]=-.02,me[4]=.1,me[5]=Math.max(26,it*3.9),g.rotaia={...ce,dist:40},Float64Array.from(me)}if(ne){C.metti(ne.i);let Ce=g.libero,Ge=Math.max(12,...ne.funzioni.map(it=>Math.abs(l.tempo.pos[it.i*3]-ne.x)))+3;Object.assign(ce,{dist:Math.max(46,g.alta/2/Math.tan(dr*Math.PI/360)*Ge/((Ce.x1-Ce.x0)/2-24)),pi:.12})}}return g.posaRotaia()}let rn=9,zi=null;function Ri(O){zi=null,Je&&(Je.mosso=!1),an(O);let K=w[W],ce=W==="foto"?S.uFoto:S.uProveVista;!K||K===C||(K===z&&!K.usato&&zi==null?ce.value<.02?K.metti(K.da):K.meta=K.da:zi!=null?ce.value<.02||ue?K.metti(zi):K.vola(zi,O):ce.value<.02&&K.metti(K.meta))}function an(O){g.vola(X&&!(W==="mappa"&&["prova","versione"].includes(X.tipo))?Gn(X):ve&&W==="mappa"?ps():Ke(),O)}function ir(O){rt<vt?g.inVolo&&g.meta.set(Ke()):g.toccata&&w[W]?g.vola(Ke(),O):Ri(O)}function ps(){Ke();let O=ve.map(Ce=>Fe(a.funzioni[Ce]));if(!O.length)return Ke();let K=O.reduce((Ce,Ge)=>Ce+Ge[0],0)/O.length,ce=O.reduce((Ce,Ge)=>Ce+Ge[2],0)/O.length;O.push([K-14,2,ce],[K+14,2,ce]);let ne=g.libero;return g.appoggia(g.inquadra(O,0,.8,Math.min(70,(ne.x1-ne.x0)*.08),84),3)}function hi(O){if(!up.includes(O)||O===W)return!1;W=O,ji(),l[O].colloca?.(w[O].s),O==="tempo"&&C.metti(0),Pe.pos.set(Re.pos),Pe.raggio.set(Re.raggio),Pe.stelo.set(Re.stelo),Pe.muro.set(Re.muro);let K=1e9,ce=-1e9,ne=l[O].pos;for(let Ce=0;Ce<o;Ce++)K=Math.min(K,ne[Ce*3]),ce=Math.max(ce,ne[Ce*3]);for(let Ce=0;Ce<o;Ce++)R[Ce]=.5*(.75*(ne[Ce*3]-K)/Math.max(1,ce-K)+.25*(Ce*.618%1));return $e=0,At.aspetta(performance.now(),2600),ue&&ni(1),!0}function ni(O){if($e>Ja+1&&!Ee)return!1;$e=ue?Ja+2:$e+O;let K=l[W],ce=$e>Ja;for(let ne=0;ne<o;ne++){let Ce=ce?1:gp(Bt(($e-R[ne])/1.05,0,1)),Ge=ne*3,it=ne*4;Re.pos[Ge]=Pe.pos[Ge]+(K.pos[Ge]-Pe.pos[Ge])*Ce,Re.pos[Ge+2]=Pe.pos[Ge+2]+(K.pos[Ge+2]-Pe.pos[Ge+2])*Ce,Re.pos[Ge+1]=Pe.pos[Ge+1]+(K.pos[Ge+1]-Pe.pos[Ge+1])*Ce+Math.sin(Ce*Math.PI)*(6+5*(ne*.618%1)),Re.raggio[ne]=Pe.raggio[ne]+(K.raggio[ne]-Pe.raggio[ne])*Ce,Re.stelo[ne]=Pe.stelo[ne]+(K.stelo[ne]-Pe.stelo[ne])*Math.min(1,Ce*(K.stelo[ne]?Ce:2)),Re.muro[ne]=Pe.muro[ne]+((W==="foto"&&a.funzioni[ne].tessera?1:0)-Pe.muro[ne])*Ce,v[it]=Re.pos[Ge],v[it+2]=Re.pos[Ge+2],v[it+3]=Re.raggio[ne],p[it+2]=Re.stelo[ne],p[it+3]=Re.muro[ne]}return ce&&($e=99),!0}let di=(O,K,ce)=>{let ne=O.value,Ce=K?1:0;return ne===Ce?!1:(O.value=ue?Ce:Ce>ne?Math.min(1,ne+ce/fp):Math.max(0,ne-ce/fp*1.15),!0)};function ji(){rt>=vt||(rt=vt,ue&&(S.uAlba.value=1),removeEventListener("keydown",Y,!0),tt=!0)}function nr(){rt<vt&&(ji(),g.vola(Ke(),.9),g.toccata=!1)}function qr(O,K){let ce=D.vicino(O,K),ne=ge(X),Ce=de=>re(de,Z)?3:0;if(ei=null,ce.ref&&ce.d<4)return le(ce.ref);if(W==="foto"&&(g.raggio(O,K,F),ei=go(),ei))return{tipo:"funzione",id:ei.f.id,o:ei.f};let Ge=ce.ref&&ce.d<uh&&W!=="foto"?le(ce.ref):null,it=Ge?ce.d:uh;if(ne&&fe[ne.i])for(let de of ne.elementi){g.proietta(...vo(de),Q);let xe={tipo:"elemento",id:de.id,o:de},Ve=Math.max(0,Math.hypot(Q.x-O,Q.y-K)-Math.max(4,.15*Q.k))-Ce(xe);Ve<it&&(it=Ve,Ge=xe)}for(let de of a.funzioni){let xe=de.i*4;if(g.proietta(v[xe],v[xe+1],v[xe+2],Q),!Q.k)continue;let Ve=Math.max(0,Math.hypot(Q.x-O,Q.y-K)-Math.max(v[xe+3]*Q.k,6));if(Ve>(W==="mappa"||W==="tempo"?uh:7)||ae[de.i]<.03||Q.w<g.ora[5]*.42)continue;let Ze={tipo:"funzione",id:de.id,o:de},Ie=Ve+Q.w*.004-Ce(Ze);Ie<it&&(it=Ie,Ge=Ze)}if(Ge)return Ge;g.raggio(O,K,F);let me=M.position;if(W==="mappa"){if(F.y>-.02)return null;let de=(1-me.y)/F.y,xe=me.x+F.x*de,Ve=me.z+F.z*de,Ze=null,Ie=1;for(let Ct of a.aree)if(Ct.funzioni.length){let Ye=Math.hypot(xe-Ct.x,(Ve-Ct.z)*1.15)/Ct.raggio;Ye<Ie&&(Ie=Ye,Ze=Ct)}return Ze&&(!X||Ze!==(ne?.area||X.o))?{tipo:"area",id:Ze.id,o:Ze}:null}if(W==="foto")return null;if(W==="tempo"){let de=null;for(let xe of a.versioni){if(xe.i<C.s-.6)continue;let Ve=(xe.z-me.z)/F.z;if(!(Ve>g.ora[5]*.4)||as.w*g.alta/Ve<20)continue;let Ze=Math.abs(me.x+F.x*Ve-xe.x),Ie=me.y+F.y*Ve;Ze<as.w/2+.6&&Ie>-.5&&Ie<as.h+.8&&(de=xe)}return de&&{tipo:"versione",id:de.id,o:de}}for(let de=0;de<Math.max(1,a.edizioni.length);de++){let xe=nn,Ve=xe.R+de*xe.fila,Ze=me.x,Ie=me.z-xe.R,Ct=F.x**2+F.z**2,Ye=Ze*F.x+Ie*F.z,Wt=Ye*Ye-Ct*(Ze*Ze+Ie*Ie-Ve*Ve);if(Wt<0)continue;let fi=(-Ye+Math.sqrt(Wt))/Ct,Ht=me.y+F.y*fi,ft=a.prove[Math.round((Math.atan2(Ze+F.x*fi,-(Ie+F.z*fi))*xe.R+z.s)/xe.passo)];if(!ft||fi<0)continue;let ci=l.prove.barre[ft.i*a.edizioni.length+de];if(ci&&Ht>(de?0:-2.5)&&Ht<ci.su+ci.h+(ci.stato===2?5:.8))return{tipo:"prova",id:ft.id,o:ft}}return null}function go(){let O=M.position,K=1e9,ce=null;for(let ne of l.foto.tessere){if(Math.abs(ne.s-H.s)>100)continue;let Ce=-Math.sin(ne.ang),Ge=Math.cos(ne.ang),it=F.x*Ce+F.z*Ge,me=((ne.x-O.x)*Ce+(ne.z-O.z)*Ge)/it;if(!(me>0)||me>K)continue;let de=(O.x+F.x*me-ne.x)*Math.cos(ne.ang)+(O.z+F.z*me-ne.z)*Math.sin(ne.ang),xe=O.y+F.y*me-ne.y;Math.abs(de)<ne.w/2+.2&&Math.abs(xe)<ne.h/2+.2&&(K=me,ce=ne)}return ce}let ms=[0,0,0];function vo(O){return L.posto(O,h,p[O.f.i*4+1],be),ms[0]=be.x,ms[1]=be.y,ms[2]=be.z,ms}function gs(O,K,ce){re(O,Z)||(Z=O,pe(),i.style.cursor=O?"pointer":"grab");let ne=i.getBoundingClientRect();s("sopra",_e(O),K+ne.left,ce+ne.top,O&&Je?.mosso?()=>{let Ce=D.dove(O);return Ce&&{x:Ce.x+ne.left,y:Ce.y+ne.top,w:Ce.w,h:Ce.h}}:null)}let xo=op(i,{preme(O,K){E(),rt<vt?(et=null,nr()):et={r:qr(O,K),quale:ei}},comincia(){oi=!0,i.style.cursor="grabbing",Z&&gs(null,0,0)},lascia(){oi=!1,g.lascia(),i.style.cursor=Z?"pointer":"grab",E()},punta(O,K){E(),Je={x:O,y:K,mosso:!0},St=!0},fuori(){Je=ei=null,Z&&gs(null,0,0)},trascina(O,K){E(),g.trascina(O,K)},gira(O,K){E(),g.gira(O,K)},zoom(O,K,ce){E(),g.zoom(O,K,ce)},rotella(O,K,ce,ne,Ce){E(),ji(),Z&&gs(null,0,0),g.rotaia&&!ce?g.viaggia(K+O):g.zoom(Math.exp(K*(ce?.006:.0013)),ne,Ce)},clic(O,K){if(Je={x:O,y:K},!et)return;let{r:ce}=et;ei=et.quale,da.guarda(_e(ce)),s("scelto",_e(ce))}});function E(){Dt=performance.now(),tt=!0}function Y(O){rt<vt&&!O.repeat&&nr()}addEventListener("keydown",Y,!0);let te=O=>"#"+O.colore.getHexString();function j(O,K,ce,ne,Ce,Ge){let it=O.i*4;if(g.proietta(v[it],v[it+1],v[it+2],Q),!Q.k)return;let me=D.prendi((K==="grande"?"g:":"f:")+O.id,K,O.nome,null,te(O.area));D.metti(me,Q.x,Q.y,v[it+3]*Q.k*(O.nuova?1.7:1.1),ce,{prio:ne,opaca:Ce,ref:{tipo:"funzione",id:O.id},...Ge})}function $(){let O=g.libero,K=ge(X),ce=oe||Z,ne=ge(ce),Ce=$e>Ja?1:0,Ge=me=>ut&&!!ne?.vicine.has(me.i);D.comincia(O);let it=K&&fe[K.i]?p[K.i*4+1]:0;if(W==="mappa"||W==="tempo")for(let me of a.funzioni){let de=me.i*4;me.sx=-9999,!(ae[me.i]<.05)&&(g.proietta(v[de],v[de+1],v[de+2],Q),!(!Q.k||Q.w<g.ora[5]*.42)&&(me.sx=Q.x,me.sy=Q.y,me.sr=v[de+3]*Q.k,me.sw=Q.w,ae[me.i]>.3&&Te[me.i]>.3&&D.occupa(Q.x,Q.y,me.sr*.9+1)))}if(W==="mappa"&&Ce){if(!K)for(let me of a.aree){if(!me.funzioni.length||!me.nome)continue;let de=1e9,xe=-1e9,Ve=1e9,Ze=-1e9,Ie=0;for(let Ht of me.funzioni)Ie=Math.max(Ie,ae[Ht.i]),!(Ht.sx<-9e3)&&(de=Math.min(de,Ht.sx-Ht.sr),xe=Math.max(xe,Ht.sx+Ht.sr+(We>700&&!me.fitta?6+(Ht.largo??=Xa(Ht.nome)):0)),Ve=Math.min(Ve,Ht.sy-Math.max(Ht.sr,11)),Ze=Math.max(Ze,Ht.sy+Ht.sr));if(xe<O.x0||de>O.x1||Ze<O.y0||Ve>O.y1)continue;let Ct=X?.o===me,Ye=Bt((de+xe)/2,O.x0+90,O.x1-90),Wt=(Ve+Ze)/2,fi=D.prendi("a:"+me.id,"area"+(Ct?" vicina":""),me.nome,me.funzioni.length,te(me));D.metti(fi,Ye,Wt,(xe-de)/2,mp,{prio:ve?12:90+(Ct?5:0)+me.funzioni.length*.01,sopra:ce?.o===me&&!Ct,opaca:pn(.05,.55,Ie)*(Ie<.5||ve?.75:1),obbligo:!ve,mx:We>700?12:5,my:3,su:Wt-Ve,giu:Ze-Wt,ref:{tipo:"area",id:me.id}})}for(let me of a.funzioni){if(me.sx<-9e3||me===K)continue;let de=!!ve?.includes(me.i),xe=ae[me.i],Ve=de||(K?K.vicine.has(me.i):xe>=.3&&(!X||X.o===me.area));!Ve&&me!==ne||j(me,X?.o===me.area?"ampia":"",K?zS:dp,(de?95:K?40:10)+me.peso*3+(X?.o===me.area?30:0)-me.sw*.01,Ve?de||K?1:Bt(xe,.3,1)*(X?1:.95):0,{sopra:me===ne,luce:Ge(me)})}ve&&ve.forEach((me,de)=>{let xe=a.funzioni[me];ve.indexOf(me)===de&&xe.sx>-9e3&&D.metti(D.prendi("n:"+de,"numero",de+1),xe.sx,xe.sy,xe.sr+2,OS,{peso:9,mx:1,prio:200,obbligo:!0,ref:{tipo:"funzione",id:xe.id}})})}if(K&&(W==="mappa"||W==="tempo")&&Ce&&(it>.02||!fe[K.i])&&j(K,"grande",pp,100,1,{obbligo:!0}),it>.02&&it>.985){let me=K.elementi.length;for(let de of K.elementi)g.proietta(...vo(de),Q),de.sx=Q.x,de.sy=Q.y,de.sw=Q.w,D.occupa(Q.x,Q.y,de.sr=Math.max(4,.15*Q.k));for(let de of K.elementi){let xe=X?.tipo==="elemento"&&X.o===de,Ve=D.prendi("e:"+de.id,"elemento"+(me<20?" ampia":"")+(xe?" sua":""),de.nome,null,te(K.area)),Ze=de.k/me*.45;D.metti(Ve,de.sx,de.sy,de.sr,de.lati??=GS(de.ang),{prio:xe?97:60-de.sw*.1,opaca:xe?1:.92,entra:xe?1:pn(Ze,Ze+.22,wt),obbligo:xe,sopra:ce?.tipo==="elemento"&&ce.o===de,ref:{tipo:"elemento",id:de.id}})}}if(W==="tempo"&&Ce){for(let de of a.versioni){if(g.proietta(de.x,as.h-2.6,de.z,Q),!Q.k||Q.w<g.ora[5]*.42||de.i<C.s-.6)continue;let xe=Q.k*11,Ve="versione"+(xe>230?" v1":xe>95?" v2":"")+(de.attesa?" attesa":""),Ze=K?.35:1;D.metti(D.prendi("v:"+de.id,Ve,de.id,de.data),Q.x,Q.y,0,ch,{prio:de.i===Math.round(C.s)?130:92-de.i*.5,obbligo:de.i===Math.round(C.s),opaca:Ze*pn(420,200,Q.w),ref:{tipo:"versione",id:de.id}})}let me=Math.max(78,g.ora[5]*1.35);if(it<.3)for(let de of a.funzioni){if(de.sx<-9e3||de.sw>me&&de!==ne||ae[de.i]<.4&&de!==ne||X?.tipo==="versione"&&de.versione!==X.o&&de!==ne)continue;let xe=de.versione,Ve=50-de.sw*.2,Ze=xe&&v[de.i*4]<xe.x;j(de,"",Ze?FS:dp,Ve,Bt(ae[de.i],.7,1)*pn(me*1.13,me*.77,de.sw),{sopra:de===ne,luce:Ge(de)})}}if(W==="foto"&&Ce){let me=H.s,de=Nn,xe=g.alta/2/Math.tan(dr*Math.PI/360)/g.ora[5],Ve=(O.x1-O.x0)/2/xe,Ze=pn(420,160,Math.abs(H.v)),Ie=(Ye,Wt,fi)=>{let Ht=fi/2/xe+.4;return Wt-Ye<Ht*2?(Ye+Wt)/2:Bt(me,Ye+Ht,Wt-Ht)},Ct=(Ye,Wt)=>(ss(Ye-me,de.R,0,se),g.proietta(se.x,Wt,se.z,Q));for(let Ye of a.aree){if(!(Ye.a>Ye.da)||Ye.a<me-Ve*1.3||Ye.da>me+Ve*1.3)continue;let Wt=D.prendi("a:"+Ye.id,"area parete",Ye.nome,Ye.funzioni.length,te(Ye)),fi=Ie(Ye.da,Ye.a,Wt.w||200);Ct(fi,de.cima),Q.k&&D.metti(Wt,Q.x,Math.max(Q.y,O.y0+24),0,ch,{prio:80-Math.abs(fi-me)*.01,mx:16,opaca:(X&&K?.area!==Ye&&X.o!==Ye?.5:1)*Ze,ref:{tipo:"area",id:Ye.id}})}for(let Ye of a.funzioni)!Ye.tessera||Ye.a<me-Ve*1.2||Ye.da>me+Ve*1.2||Ye.fondi.forEach(([Wt,fi],Ht)=>{let ft=Math.abs(Wt-me);ft>Ve*1.2||(Ct(Wt,fi-1.15),Q.k&&D.metti(D.prendi("m:"+Ye.id+":"+Ht,"muro"+(ft<4?" davanti":""),Ye.nome,Ye.fondi.length>1?`${Ht+1}/${Ye.fondi.length}`:null,te(Ye.area)),Q.x,Q.y,0,ch,{prio:70-ft*.1,mx:10,opaca:Bt(ae[Ye.i],.35,1)*Ze,luce:Ye===ne||Ye===K,ref:{tipo:"funzione",id:Ye.id}}))});ne&&!ne.tessera&&j(ne,"",mp,97,0,{sopra:!0})}if(W==="prove"&&Ce&&a.prove.length){let me=nn,de=z.s,xe=g.alta/2/Math.tan(dr*Math.PI/360)/g.ora[5],Ve=[1,2,5,10,20,50].find(Ie=>Ie*me.passo*xe>50)||100,Ze=(Ie,Ct,Ye)=>(ss(Ie-de,me.R,Ct*me.fila,se),g.proietta(se.x,Ye,se.z,Q));for(let Ie of a.prove){let Ct=ce?.o===Ie,Ye=X?.o===Ie,Wt=+(Ie.id.match(/\d+/)?.[0]??Ie.i),fi=Ie.rossa>0;(Ct||Ye)&&(Ze(Ie.s,1,Ie.alta+1.2),D.metti(D.prendi("p:"+Ie.id,"tacca accesa"+(fi?" fallita":""),Ie.id+"  "+Ie.nome),Q.x,Q.y,4,[3,5,4,0,1],{prio:Ct?99:98,obbligo:!0,mx:10,my:4,ref:{tipo:"prova",id:Ie.id}})),!(Math.abs(Ie.s-de)>me.R*1.2)&&(fi&&!Ct&&!Ye&&(Ze(Ie.s,Ie.esiti.findLastIndex(Ht=>Ht?.[2]>0),Ie.rossa+Wd*.62),Q.k&&D.metti(D.prendi("r:"+Ie.id,"tacca fallita",Ie.id),Q.x,Q.y,0,[3],{prio:50,mx:7,opaca:Ie.meta<.3?0:Ie.meta<.9?.6:1,ref:{tipo:"prova",id:Ie.id}})),!(Wt%Ve&&Ie.i)&&(ss(Ie.s-de,me.R,-2.2,se),g.proietta(se.x,0,se.z,Q),!(!Q.k||Q.x>O.x1-20)&&D.metti(D.prendi("t:"+Ie.id,"tacca",Ie.id),Q.x,Q.y,0,pp,{prio:20+(Ie.i===0?9:Wt%50===0?8:Wt%10===0?6:4),mx:9,opaca:.95,ref:{tipo:"prova",id:Ie.id}})))}a.edizioni.forEach(([Ie,Ct],Ye)=>{Ze(de-(O.x1-O.x0)/2/xe*.97,Ye,Ye*me.gradino+2.6),Q.k&&D.metti(D.prendi("z:"+Ie,"edizione",Ct),O.x0+18,Q.y,-6,[0],{prio:90-Ye,obbligo:!0})});for(let Ie of a.funzioni)(Ie===ne||Ie===K||ne==null&&ce?.tipo==="prova"&&ce.o.funzioni.includes(Ie)||X?.tipo==="prova"&&X.o.funzioni.includes(Ie))&&j(Ie,"",[2,7,6,0,1],90,1,{sopra:Ie===ne,luce:Ie!==ne})}}function we(O,K=O){let ce=!1;rt<vt&&(O=K),ue||(Et+=O),S.uTempo.value=Et,rt<vt&&(rt+=O,ce=!0,rt>=vt&&removeEventListener("keydown",Y,!0)),S.uAlba.value<1&&(S.uAlba.value=ue?1:rt<vt?Math.max(S.uAlba.value,Math.min(1,.3+rt/1.25)):Math.min(1,S.uAlba.value+O*1.6),ce=!0);let ne=w[W],Ce=ne?.s;Ee=!!ne&&Le!==ne.s&&ne!==C,ne&&(ne.aggiorna(O,ue)&&(ce=Ee=!0,ne===C?g.posaRotaia():S.uScorri.value+=ne.s-Ce),l[W].colloca?.(ne.s),Le=ne.s),S.uMuro.value=H.s,S.uSky.value=z.s,S.uStrada.value=C.s,Ee&&(St=St||!!Je),ni(O)&&(ce=!0,d.needsUpdate=!0),g.aggiorna(O)&&(ce=!0,St=St||!!Je&&!g.inVolo),St&&Je&&!oi&&!g.inVolo&&!ne?.inVolo&&(St=!1,gs(qr(Je.x,Je.y),Je.x,Je.y));let Ge=ue?1:1-Math.exp(-O*10),it=ue?1:1-Math.exp(-O*3.6),me=rt<vt;for(let ft=0;ft<o;ft++){let ci=ft*4,Qr=me?pn(0,.4,rt-Ae[ft]):1,Gm=me?Math.exp(-(((rt-Ae[ft]-.26)/.17)**2))*1.1:0,Hm=W==="tempo"&&a.funzioni[ft].versione?pn(-.95,-.35,a.funzioni[ft].versione.i-C.s):1,_r=T[ft]*Qr*Hm+Gm-ae[ft];Math.abs(_r)>.002&&(ae[ft]+=_r*(me?.5:Ge),ce=!0),x[ci+3]=ae[ft],_r=J[ft]-p[ci],Math.abs(_r)>.002&&(p[ci]+=_r*Ge,ce=!0),_r=fe[ft]-p[ci+1],Math.abs(_r)>.0015?(p[ci+1]+=_r*(fe[ft]?it:Ge),ce=!0):p[ci+1]=fe[ft],m[ci+3]=W==="foto"?Math.min(1,p[ci]*2.5):0,W==="foto"&&(m[ci+2]=a.funzioni[ft].tessera?.ang||0),v[ci+1]=Re.pos[ft*3+1]+rn*Ne*pn(0,1,p[ci+1])}ce&&(d.needsUpdate=!0);for(let ft of a.aree){let ci=0;for(let Qr of ft.funzioni)ci+=ae[Qr.i];b.luceAree.array[ft.i]=ft.funzioni.length?Math.min(1.2,ci/ft.funzioni.length)*Ne:0}b.luceAree.needsUpdate=!0,Ne+=((W==="mappa"?1:0)-Ne)*(ue?1:1-Math.exp(-O*3)),b.veli.visible=Ne>.01;let de=[[S.uFoto,"foto"],[S.uTempoVista,"tempo"],[S.uProveVista,"prove"]];for(let[ft,ci]of de)di(ft,W===ci,O)&&(ce=!0);L.uniformi.uProve.value=gp(S.uProveVista.value),U.aggiorna(Ge,Xe,1.15*(W==="mappa"?1:0))&&(ce=!0),G.aggiorna(O,W==="foto"||Et>6&&!g.inVolo,H.s,H.meta,H.v,ft=>ft.meta)&&(ce=!0),k.aggiorna(O,ft=>ft.meta)&&(ce=!0),N.aggiorna(O,ft=>ft.meta)&&(ce=!0),S.uMacchia.value+=((W==="prove"?.16:1)-S.uMacchia.value)*Ge,S.uCurva.value=Ne,W==="mappa"?S.uFuoco.value.set(0,0):S.uFuoco.value.set(M.position.x,M.position.z);let{r:xe,u:Ve,av:Ze}=g.assi;S.uAx.value.copy(xe),S.uAy.value.copy(Ve).multiplyScalar(.62).addScaledVector(Ze,.78),S.uNebbia.value=1/(150+g.ora[5]*(W==="mappa"?1.25:.9)),S.uVicino.value=1/g.ora[5];let Ie=Bt(g.ora[5]*2.1,130,380);S.uZona.value.set(g.ora[0],g.ora[2]-(W==="tempo"?Ie*.3:0),1/Ie,0);let Ct=g.libero,Ye=u.getPixelRatio();S.uBordi.value.set(Ct.x0>30?Ct.x0*Ye:-1e4,Ct.x1<We-30?Ct.x1*Ye:1e5);let Wt=ge(X),fi=Wt&&p[Wt.i*4+1]>.985&&!g.inVolo;!fi&&wt&&(q=0),wt=fi?ue?9:wt+O:0,fi&&wt<1&&(ce=!0),q-=O,It&&!g.inVolo&&(q=0),It=g.inVolo;let Ht=q<=0;return $(),D.risolvi(Ht,O,g.inVolo),Ht&&(q=.14),ce}let Ne=1,Ee=!1,Le=null,He=0,st=0;function xt(){Be||(u.info.reset(),y.aggiorna(M),b.aggiorna(M),I.ordina(M,v),y.disegnaLuci(u,M),V.disegna(Et),He=u.info.render.calls,st=u.info.render.triangles)}let Oe="alta",ht=0,ti=0,Ft=0,Gt=0,Si=0,ke=0,Pi=!1,At=sp();function wn(O,K=!0){Oe=O;let ce=Ka[O];y.dettaglio(ce.linee,ce.segmenti),V.campioni(ce.campioni),I.riflessi.visible=ce.riflessi,b.polvere.visible=ce.polvere,V.bagliore.mipmapBlurPass.levels=ce.aloni,_t(!0),K&&s("qualita",O)}function Bi(O,K){let ce=At.fotogramma(O,K,Oe,Pi);ce&&(Pi=ce.sottile,ce.livello!==Oe?wn(ce.livello):_t(!0))}function Zr(O){if(Ft=0,lt||ze||document.hidden){ht=0,At.aspetta(performance.now(),1e3);return}if(Ft=requestAnimationFrame(Zr),ht&&Bi(O-ht,O),ht=O,!xn&&O-Dt>260&&!tt&&(ue||O-ti<30))return;let ce=ti?Math.min(.5,(O-ti)/1e3):.016,ne=Math.min(.05,ce);ti=O,tt=!1,xn=we(ne,ce),xt(),++Gt&&O-Si>1e3&&(ke=Math.round(Gt*1e3/(O-Si)),Gt=0,Si=O),mt||(mt=!0,At.aspetta(O,4e3),B(A),s("pronto"))}let xn=!0,Ni=()=>{!Ft&&!lt&&!ze&&!document.hidden&&(ht=ti=0,tt=!0,At.aspetta(performance.now(),1e3),Ft=requestAnimationFrame(Zr))};function _t(O){let K=i.clientWidth||innerWidth,ce=i.clientHeight||innerHeight,ne=Math.min(devicePixelRatio||1,Pi?.85:Ka[Oe].densita,Math.sqrt(Ka[Oe].pixel/Math.max(1,K*ce)));if(!O&&K===We&&ce===Qe&&ne===u.getPixelRatio())return;let Ce=K!==We||ce!==Qe;We=K,Qe=ce,u.setPixelRatio(ne),g.misura(We,Qe),V.misura(We,Qe),S.uPx.value=Math.max(.8,ne),e.classList.toggle("stretta",We<=700),e.classList.toggle("piccola",We>700&&We<1500),u.getDrawingBufferSize(S.uRis.value),Ce&&li(),Ce&&(!g.toccata||w[W])&&ir(.5),tt=!0,q=0}let Ai=new ResizeObserver(()=>_t());Ai.observe(i);let sn=()=>Ni(),ii=O=>{O.preventDefault(),Be=!0},pi=()=>{Be=!1,d.needsUpdate=!0,_t(!0),Ni()};document.addEventListener("visibilitychange",sn),i.addEventListener("webglcontextlost",ii),i.addEventListener("webglcontextrestored",pi);let _n=()=>{D.rimisura(),tt=!0,q=0};document.fonts?.addEventListener?.("loadingdone",_n);let da={vista(O){hi(O)&&((X?.tipo==="versione"&&O!=="tempo"||X?.tipo==="prova"&&O!=="prove")&&(X=null),D.togli("e:"),Z=null,De(),Ri(1.55),s("vista",O),Ni())},guarda(O){let K=le(O);if(O&&!K)return;let ce=K?.tipo==="prova"?"prove":K?.tipo==="versione"?"tempo":W,ne=ce!==W;if(re(K,X)&&!ne&&!g.toccata&&(K||!ve)&&!(ei&&W==="foto"&&Math.abs(ei.s-H.meta)>.1))return;ne?hi(ce):ji(),ge(K)!==ge(X)&&D.togli("e:");let Ge=ge(K)&&ge(K)===ge(X)&&!g.toccata;X=K,De(),Ri(ne?1.55:Ge?1.1:1.4),ne&&s("vista",W),E(),Ni()},accendi(O){let K=le(O);re(K,oe)||(oe=K,pe(),Ni())},percorso(O){let K=O?[...O].map(ne=>a.funzione.get(ne)?.i).filter(ne=>ne!=null):null;ve=K?.length?K:null,U.percorso(ve),D.togli("n:");let ce=ve&&hi("mappa");ve&&(X=null),De(),ji(),Ri(ce?1.55:1.35),ce&&s("vista",W),Ni()},filtro(O){he=O?new Set(O):null,De(),Ni()},spazio(O){g.spazio(O||{}),(!g.toccata||w[W])&&ir(.8),q=0,tt=!0},calmo(O){ue=!!O,g.calmo(ue),ue&&(ji(),S.uAlba.value=1,g.inVolo&&g.posaSubito(g.meta)),tt=!0,xn=!0,Ni()},pausa(O){ze=!!O,ze||Ni()},misura(){_t()},chiudi(){lt=!0,clearTimeout(Se),cancelAnimationFrame(Ft),Ai.disconnect(),xo.chiudi(),D.chiudi(),G.chiudi(),y.chiudi(),V.chiudi(),removeEventListener("keydown",Y,!0),document.removeEventListener("visibilitychange",sn),document.fonts?.removeEventListener?.("loadingdone",_n),i.removeEventListener("webglcontextlost",ii),i.removeEventListener("webglcontextrestored",pi),A.traverse(O=>{O.geometry?.dispose(),O.material?.dispose?.()}),d.dispose(),u.dispose()},stato(){return{vista:W,scelta:_e(X),sopra:_e(Z),fps:Math.round(1e3/At.mediana),disegni:ke,qualita:Oe,densita:u.getPixelRatio(),chiamate:He,triangoli:st,nomi:D.viste,foto:G.caricate,volo:g.inVolo,inizio:rt<vt,calmo:ue,riga:w[W]?`${w[W].s.toFixed(2)} (${w[W].da.toFixed(1)}..${w[W].a.toFixed(1)})`:"",posa:Array.from(g.ora,O=>+O.toFixed(2)),funzioni:o,elementi:a.elementi.length}},passo(O){for(let K=0;K<O;K+=1/60)we(1/60);we(1e-4),xt(),mt||(mt=!0,s("pronto"))},livello:wn,nomi:()=>D.elenco()};Pe.pos.set(l.mappa.pos),Re.pos.set(Pe.pos),Pe.raggio.set(l.mappa.raggio),Pe.stelo.set(l.mappa.stelo),$e=Ja,ni(0),De(),wn("alta",!1);let _o=Float64Array.from(Ke());return g.posaSubito([_o[0]-10,3,_o[2]+14,-.16,.13,_o[5]*.5]),g.vola(_o,vt),i.style.cursor="grab",Ni(),da}var Fr=globalThis.D?.lingua==="en",HS=i=>e=>String(e).replace(/\B(?=(\d{3})+$)/g,i),Yt=HS(Fr?",":"."),Nr=(i,e)=>t=>`${Yt(t)} ${t===1?i:e}`,VS={titolo:"Tutto quello che fa PVR",inTutto:" voci",inTuttoPoi:", tra funzioni ed elementi",cerca:"Cerca tra funzioni e comandi",Cerca:"Cerca",cosaCerchi:"Che cosa cerchi?",intero:"Schermo intero",interoTasto:"Schermo intero (F)",chiudi:"Chiudi",chiudiEsc:"Chiudi (Esc)",presenta:"Presentazione",presentaTasto:"Presentazione (P)",presentazione:"Presentazione",motoAccendi:"Accendi il movimento",motoFermo:"La scena \xE8 ferma: accendi il movimento",motoFerma:"Ferma il movimento",casa:"Il sito di PVR",scarica:"Scarica PVR",altraLingua:"English",viste:"Viste",vista:{mappa:"Mappa",foto:"Immagini",tempo:"Tempo",prove:"Prove",elenco:"Elenco"},colonna:"Aree, percorsi e filtri",aree:"Aree",percorsi:"Percorsi",filtri:"Filtri",togli:"Togli",apriColonna:"Apri la colonna",piegaColonna:"Piega la colonna",FREE:"Anche FREE",PRO:"Solo PRO",SCADA:"Licenza SCADA",nuove:i=>`Nuove nella ${i}`,licenze:{FREE:"Anche nella FREE",PRO:"Solo PRO",SCADA:"Licenza SCADA"},nuova:i=>`Nuova nella ${i}`,funzioni:Nr("funzione","funzioni"),elementi:Nr("elemento","elementi"),passi:Nr("passo","passi"),voci:Nr("voce","voci"),suTutte:i=>` su ${Yt(i)}`,voceSola:" voce",diQuanti:(i,e)=>`${i} di ${e}`,scheda:"Scheda",schedaPrima:"Scheda precedente",schedaDopo:"Scheda seguente",maniglia:"Alza o abbassa la scheda",chiudiScheda:"Chiudi la scheda",ingrandisci:"Ingrandisci l\u2019immagine",immagine:i=>`Immagine ${i}`,immaginePrima:"Immagine precedente",immagineDopo:"Immagine seguente",dove:"Dove",daSapere:"Da sapere",contiene:"Che cosa contiene",leggiTutto:"Leggi tutto nell\u2019elenco",insieme:"Lavora insieme a",guida:"Nella guida del programma",presentaArea:"Presenta quest\u2019area",faParte:"Fa parte di",vicini:"Elementi vicini",percorso:"Percorso",area:"Area",passoPrima:"Passo precedente",passoDopo:"Passo seguente",comincia:"Comincia dal primo",presentaQuesto:"Guardalo come presentazione",lUltimo:"Mostra l\u2019ultimo",gliAltri:i=>`Mostra gli altri ${Yt(i)}`,niente:i=>i?`Niente con \xAB${i}\xBB.`:"Niente.",nienteTipi:i=>`Niente con \xAB${i}\xBB tra i tipi scelti.`,filtraTra:i=>`Filtra tra ${Yt(i)}`,filtraElementi:"Filtra gli elementi",gruppi:{area:"Aree",funzione:"Funzioni",elemento:"Elementi",prova:"Prove",versione:"Versioni",percorso:"Percorsi"},primeDi:(i,e)=>`Le prime ${i} di ${Yt(e)}`,inParte:", con una parte delle parole",perScegliere:" per scegliere, ",invio:"Invio",perAprire:" per aprire",elenco:"Elenco",elencoIntero:"Elenco completo",filtraElenco:"Filtra l\u2019elenco",stampa:"Stampa",stampaTutto:"Stampa tutto l\u2019elenco",dallaPrima:", dalla prima all\u2019ultima",mostraTutto:"Mostra tutto",stampato:" di quello che fa PVR",tipi:"Tutti i tipi",tuttiITipi:i=>`Tutti i ${i} tipi`,mostraSolo:"Mostra solo",tutto:"Tutto, area per area",unArea:"Un\u2019area",unPercorso:"Un percorso",chePresentare:"Che cosa vuoi vedere?",indietro:"Indietro",avanti:"Avanti",fine:"Fine",fineEsc:"Fine (Esc)",ferma:"Ferma (spazio)",daSola:"Va avanti da sola (spazio)",senzaScena:"La scena 3D qui non si pu\xF2 disegnare",senzaScenaPoi:"Questo browser non ha WebGL2, o la scheda grafica lo rifiuta. Le funzioni ci sono tutte: per area nella colonna, dalla prima all\u2019ultima nell\u2019elenco.",apriElenco:"Apri l\u2019elenco"},WS={titolo:"Everything PVR does",inTutto:" entries",inTuttoPoi:", functions and every control in them",cerca:"Search functions and controls",Cerca:"Search",cosaCerchi:"What are you looking for?",intero:"Full screen",interoTasto:"Full screen (F)",chiudi:"Close",chiudiEsc:"Close (Esc)",presenta:"Slideshow",presentaTasto:"Slideshow (P)",presentazione:"Slideshow",motoAccendi:"Turn the movement on",motoFermo:"The scene stands still: turn the movement on",motoFerma:"Stop the movement",casa:"The PVR website",scarica:"Download PVR",altraLingua:"Italiano",viste:"Views",vista:{mappa:"Map",foto:"Pictures",elenco:"List"},colonna:"Areas, guided tours and filters",aree:"Areas",percorsi:"Guided tours",filtri:"Filters",togli:"Clear",apriColonna:"Open the column",piegaColonna:"Fold the column",FREE:"Also in FREE",PRO:"PRO only",SCADA:"SCADA licence",nuove:i=>`New in ${i}`,licenze:{FREE:"Also in FREE",PRO:"PRO only",SCADA:"SCADA licence"},nuova:i=>`New in ${i}`,funzioni:Nr("function","functions"),elementi:Nr("element","elements"),passi:Nr("step","steps"),voci:Nr("entry","entries"),suTutte:i=>` of ${Yt(i)}`,voceSola:" entry",diQuanti:(i,e)=>`${i} of ${e}`,scheda:"Card",schedaPrima:"Previous card",schedaDopo:"Next card",maniglia:"Raise or lower the card",chiudiScheda:"Close the card",ingrandisci:"Enlarge the picture",immagine:i=>`Picture ${i}`,immaginePrima:"Previous picture",immagineDopo:"Next picture",dove:"Where",daSapere:"Good to know",contiene:"What is in it",leggiTutto:"Read it all in the list",insieme:"Works together with",guida:"In the program\u2019s help",presentaArea:"See this area as a slideshow",faParte:"Part of",vicini:"Neighbouring elements",percorso:"Guided tour",area:"Area",passoPrima:"Previous step",passoDopo:"Next step",comincia:"Start from the first",presentaQuesto:"See it as a slideshow",lUltimo:"Show the last one",gliAltri:i=>`Show the other ${Yt(i)}`,niente:i=>i?`Nothing with \u201C${i}\u201D.`:"Nothing.",nienteTipi:i=>`Nothing with \u201C${i}\u201D among the chosen kinds.`,filtraTra:i=>`Filter these ${Yt(i)}`,filtraElementi:"Filter the elements",gruppi:{area:"Areas",funzione:"Functions",elemento:"Elements",percorso:"Guided tours"},primeDi:(i,e)=>`The first ${i} of ${Yt(e)}`,inParte:", with some of the words",perScegliere:" to choose, ",invio:"Enter",perAprire:" to open",elenco:"List",elencoIntero:"Complete list",filtraElenco:"Filter the list",stampa:"Print",stampaTutto:"Print the whole list",dallaPrima:", from the first to the last",mostraTutto:"Show everything",stampato:" of what PVR does",tipi:"Every kind",tuttiITipi:i=>`All ${i} kinds`,mostraSolo:"Show only",tutto:"Everything, area by area",unArea:"One area",unPercorso:"A guided tour",chePresentare:"What would you like to see?",indietro:"Back",avanti:"Forward",fine:"End",fineEsc:"End (Esc)",ferma:"Stop (space)",daSola:"Go on by itself (space)",senzaScena:"The 3D scene cannot be drawn here",senzaScenaPoi:"This browser has no WebGL2, or the graphics card refuses it. Every function is here all the same: by area in the column, from the first to the last in the list.",apriElenco:"Open the list"},ie=Fr?WS:VS;var XS="http://www.w3.org/2000/svg";function P(i,e,...t){let[n,...r]=i.split("."),s=document.createElement(n||"div");return r.length&&(s.className=r.join(" ")),n==="button"&&(s.type="button"),xp(s,e),hh(s,t),s}function On(i,e,...t){let n=document.createElementNS(XS,i);return xp(n,e),hh(n,t),n}function xp(i,e){for(let[t,n]of Object.entries(e||{}))n==null||n===!1||(t.startsWith("on")?i.addEventListener(t.slice(2),n):t==="colore"?ja(i,n):t==="stile"?i.style.cssText+=n:i.setAttribute(t,n===!0?"":n))}function hh(i,e){for(let t of e.flat(3))t==null||t===!1||i.append(t)}function vi(i,...e){return i.replaceChildren(),hh(i,e),i}function ja(i,e){let t=parseInt(e.slice(1),16);i.style.setProperty("--k",`${t>>16} ${t>>8&255} ${t&255}`)}var pr=()=>innerWidth<760,$a=(i,e)=>{let t,n=(...r)=>{clearTimeout(t),t=setTimeout(i,e,...r)};return n.basta=()=>clearTimeout(t),n},xc=(i,e)=>{},_c=i=>{try{return null}catch{return null}};var $s=ie.licenze,Or=(i,e)=>i===e||!!i&&!!e&&i.tipo===e.tipo&&i.id===e.id,_p=i=>i.split(".").reduce((e,t)=>e*1e3+(parseInt(t)||0),0)*1e3**(3-i.split(".").length),YS=(i,e)=>_p(e)-_p(i);var yp=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");function Sp(i){let e=S=>new Map(S.map(A=>[A.id,A])),t=e(i.aree),n=e(i.funzioni),r=e(i.elementi),s=new Map(i.percorsi.map(S=>[S.id||yp(S.nome),{...S,id:S.id||yp(S.nome),passi:S.passi.filter(A=>n.has(A))}])),a=Object.keys(i.tipi),o=new Map(i.funzioni.map(S=>[S.id,new Map])),l=new Map(a.map(S=>[S,0]));for(let S of i.elementi){let A=o.get(S.funzione);A&&(A.has(S.tipo)||A.set(S.tipo,[]),A.get(S.tipo).push(S),l.set(S.tipo,(l.get(S.tipo)||0)+1))}for(let[S,A]of o)o.set(S,[...A].sort((g,M)=>a.indexOf(g[0])-a.indexOf(M[0])));let c=new Map(i.aree.map(S=>[S.id,i.funzioni.filter(A=>A.area===S.id)])),u=new Map,h=0;for(let S of i.aree)for(let A of c.get(S.id)){u.set("funzione/"+A.id,++h);for(let[,g]of o.get(A.id))for(let M of g)u.set("elemento/"+M.id,++h)}let f=new Map(Object.keys(i.prove).map(S=>[S,[]]));for(let S of i.funzioni)for(let A of S.prove)f.get(A)?.push(S);let d=[...new Set([i.versione,...Object.keys(i.date),...i.funzioni.map(S=>S.dal)])].sort(YS).map(S=>({id:S,data:i.date[S]||"",arrivo:S===i.versione&&i.versione!==i.pubblicata,funzioni:i.funzioni.filter(A=>A.dal===S)})),v=(S,A)=>{let g=i.esiti[S]?.[A];return g?{stato:g[2]>0?"rosso":"verde",quando:g[0],passate:g[1],fallite:g[2]}:{stato:"mai"}},x=S=>i.edizioni.map(([A,g])=>({id:A,nome:g,...v(S,A)})),p=S=>{let A=x(S).map(g=>g.stato);return A.includes("rosso")?"rosso":A.every(g=>g==="mai")?"mai":"verde"},m={verde:0,rosso:0,mai:0};for(let S of Object.keys(i.prove))for(let A of x(S))m[A.stato]++;let _=S=>S?S.tipo==="area"?t.get(S.id):S.tipo==="funzione"?t.get(n.get(S.id)?.area):S.tipo==="elemento"?_({tipo:"funzione",id:r.get(S.id)?.funzione}):null:null;return{D:i,aree:t,funzioni:n,elementi:r,percorsi:s,tipi:a,conTipo:l,gruppi:o,funzioniDi:c,numeri:u,totale:h,funzioniDellaProva:f,versioni:d,esito:v,esiti:x,peggiore:p,conto:m,areaDi:_,quantiElementi:S=>o.get(S).reduce((A,[,g])=>A+g.length,0),nomeTipo:(S,A=1)=>i.tipi[S]?.[A===1?0:1]||S,esiste:S=>!!S&&({area:t,funzione:n,elemento:r,percorso:s}[S.tipo]?.has(S.id)||S.tipo==="prova"&&S.id in i.prove||S.tipo==="versione"&&d.some(A=>A.id===S.id)),uscita:S=>S.nuova?ie.nuova(S.dal):"",interoSrc:S=>i.base+S.src}}var to=["mappa","foto","elenco"],qS=["area","funzione","elemento"],dh={mappa:"map",foto:"pictures",elenco:"list",area:"area",funzione:"function",elemento:"element",percorso:"tour",presenta:"slideshow",tutto:"all"},eo=i=>dh[i]||i,fh=i=>{for(let e in dh)if(dh[e]===i)return e;return i},ZS=()=>({vista:"mappa",percorso:null,scelta:null,tabella:!1,presenta:null});function yc(i,e){let t=ZS(),n;try{n=i.replace(/^#/,"").split("/").filter(Boolean).map(decodeURIComponent)}catch{return t}if(n[0]&&(n[0]=fh(n[0])),n[0]==="presenta"){n[1]&&(n[1]=fh(n[1]));let[,r="tutto",s="",a="1"]=n;return t.presenta={tipo:r,id:r==="tutto"?"":s,arrivo:n.at(-1)==="arrivo",passo:Math.max(0,(parseInt(r==="tutto"?n[2]:a)||1)-1)},t}to.includes(n[0])&&(t.vista=n.shift());for(let r=0;r+1<n.length;r+=2){let s={tipo:fh(n[r]),id:n[r+1]};e.esiste(s)&&(s.tipo==="percorso"?t.percorso=s.id:qS.includes(s.tipo)&&(t.scelta=s))}return t}function mn(i){let e=encodeURIComponent;if(i.presenta){let{tipo:n,id:r,passo:s,arrivo:a}=i.presenta;return"#"+[eo("presenta"),eo(n),...n==="tutto"?[]:[e(r)],s+1,...a?["arrivo"]:[]].join("/")}let t=[eo(i.vista)];return i.tabella?t.push("tabella"):(i.percorso&&t.push(eo("percorso"),e(i.percorso)),i.scelta&&t.push(eo(i.scelta.tipo),e(i.scelta.id))),"#"+t.join("/")}function io(i,e){return i?.tipo==="prova"?"prove":i?.tipo==="versione"?"tempo":i?.tipo==="elemento"?"mappa":i?.tipo==="area"?e==="foto"?"foto":"mappa":i?.tipo==="funzione"?e==="foto"||e==="tempo"?e:"mappa":e}function Ap(i,e,t){let n=[],r=P("div.piani");i.append(r);function s(){e.inert=n.length>0,n.forEach((l,c)=>{l.nodo.inert=c<n.length-1}),i.classList.toggle("coperta",n.some(l=>l.copre))}function a(l,{esci:c,fuoco:u,copre:h=!1}={}){let f={nodo:l,copre:h,prima:document.activeElement};return f.chiudi=()=>{n.includes(f)&&(n.splice(n.indexOf(f),1),s(),l.classList.add("esce"),setTimeout(()=>{l.classList.contains("esce")&&l.remove()},200),l.contains(document.activeElement)&&document.activeElement.blur(),f.prima?.isConnected?f.prima.focus({preventScroll:!0}):n.length||e.querySelector(".dock-vista.attiva")?.focus({preventScroll:!0}))},f.esci=c||f.chiudi,n.push(f),l.classList.remove("esce"),r.append(l),s(),(u||l).focus({preventScroll:!0}),t(),f}return{apri:a,chiudiPiccoli:()=>{for(;n.length&&!n.at(-1).copre;)n.at(-1).chiudi()},alto:()=>n.at(-1)||null}}var QS={mappa:'<circle cx="5" cy="7" r="1.9"/><circle cx="14.6" cy="5" r="1.4"/><circle cx="12" cy="12" r="2.4"/><path d="M6.8 8l3 2.4M12.7 9.6l1.3-3.3M2.5 17c2.2 0 2.2-1.4 4.6-1.4S9.6 17 12 17s2.6-1.4 5.5-1.4"/>',foto:'<path d="M2.6 5.2l4 1v7.6l-4 1zM17.4 5.2l-4 1v7.6l4 1z"/><path d="M6.6 6.2h6.8v7.6H6.6z"/><path d="M8.4 11.6l1.6-2 1.2 1.3.6-.6"/>',tempo:'<path d="M3 17V4.2h14V17M6.2 17V7.4h7.6V17M8.8 17v-6.4h2.4V17"/>',prove:'<path d="M3 16.8v-5M6.5 16.8V7M10 16.8V9.6M13.5 16.8V3.4M17 16.8v-8.2"/>',elenco:'<path d="M7.4 5h10M7.4 10h10M7.4 15h7"/><path d="M3 4.2l.9-.6v3M2.9 9.2c.2-.9 1.8-.9 1.6.2-.1.6-1 .9-1.6 1.5h1.8M2.9 13.8h1.6l-.9 1c1.3 0 1.3 1.8-.8 1.5"/>',cerca:'<circle cx="8.8" cy="8.800" r="5.300"/><path d="M12.800 12.800L17 17"/>',presenta:'<path d="M2.600 3.800h14.800M4 3.800v8.700h12V3.800M10 12.500v2.200M6.800 17l3.200-2.300 3.200 2.300"/><path d="M8.900 6.200v3.900l3.200-1.950z"/>',intero:'<path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4"/>',ridotto:'<path d="M7 3v4H3M17 7h-4V3M13 17v-4h4M3 13h4v4"/>',chiudi:'<path d="M4.600 4.600l10.800 10.800M15.400 4.600L4.600 15.400"/>',indietro:'<path d="M12.200 4.400L6.600 10l5.600 5.600"/>',avanti:'<path d="M7.800 4.400l5.600 5.600-5.600 5.600"/>',giu:'<path d="M4.400 7.800l5.600 5.600 5.600-5.600"/>',piega:'<path d="M3 3.400h14v13.200H3zM7.600 3.400v13.200M13.400 7.800L11.200 10l2.200 2.200"/>',apri:'<path d="M3 3.400h14v13.200H3zM7.600 3.400v13.200M11.200 7.800l2.200 2.200-2.200 2.200"/>',moto:'<path d="M2.6 7.2c2.4-3 4.6-3 7.2-.6s5 2.6 7.6-.4M2.6 13.6c2.4-3 4.6-3 7.2-.6s5 2.6 7.6-.4"/>',lista:'<path d="M3 5.400h14M3 10h14M3 14.600h9"/>',stampa:'<path d="M5.600 7.400V3h8.800v4.400M5.600 13.600H3V7.400h14v6.200h-2.600M5.600 11.600h8.800V17H5.600z"/>',via:'<path d="M6 3.600l10 6.400-10 6.400z"/>',pausa:'<path d="M6.600 4v12M13.400 4v12"/>',tabella:'<path d="M3 4h14v12H3zM3 8h14M3 12h14M8.200 8v8"/>',spunta:'<path d="M4 10.400l4 4 8-8.600"/>',ingrandisci:'<path d="M11.600 3.400h5v5M16.600 3.400l-5.800 5.800M8.400 16.600h-5v-5M3.400 16.600l5.800-5.800"/>'};function ct(i,e=20){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");for(let[n,r]of Object.entries({viewBox:"0 0 20 20",width:e,height:e,class:"icona","aria-hidden":"true"}))t.setAttribute(n,r);return t.innerHTML=QS[i],t}var Tn=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),no=i=>Tn(i).split(/\s+/).filter(Boolean).map(e=>e.length>4?e.replace(Fr?/s$/:/[aeio]$/,""):e),bp=new RegExp("\\p{N}+(?:\\.\\p{N}+)+|[\\p{L}\\p{M}\\p{N}]+","gu"),KS=new Set((Fr?"a an and are as at by can do does for from how i in is it of on one or that the this to what when where which with you":"a ad al alla alle ai e ed di da del della delle dei il lo la i gli le l un una uno in con per su che si o come dove quando che cosa quale sono c e the of and to").split(" ")),Mp=i=>(i.match(bp)||[]).map(Tn),JS=i=>i.flatMap(e=>e.includes(".")?[e,e.replaceAll(".","")]:[e]);function Tp(i,e,t){if(Math.abs(i.length-e.length)>t)return t+1;let n=[],r=Array.from({length:e.length+1},(s,a)=>a);for(let s=1;s<=i.length;s++){let a=[s],o=s;for(let l=1;l<=e.length;l++){let c=i[s-1]===e[l-1]?0:1,u=Math.min(r[l]+1,a[l-1]+1,r[l-1]+c);s>1&&l>1&&i[s-1]===e[l-2]&&i[s-2]===e[l-1]&&(u=Math.min(u,n[l-2]+1)),a[l]=u,u<o&&(o=u)}if(o>t)return t+1;n=r,r=a}return r[e.length]}var jS=(i,e)=>e===i?10:e.startsWith(i)?6+3*i.length/e.length:i.length>2&&e.includes(i)?3:0;function Ep(i,e){if(i.length<4)return 0;let t=i.length>7?2:1,n=Math.min(Tp(i,e,t),e.length>i.length?Tp(i,e.slice(0,i.length),t):9);return n<=t?3-n:0}function wp(i){let{D:e}=i,t=new Map,n=[],r=h=>[...new Set(JS(Mp(h)))].map(f=>(t.has(f)||t.set(f,t.size),t.get(f))),s=(h,f,d,v,x,p,m=1,_="")=>n.push({ref:{tipo:h,id:f},nome:d,testo:v,accanto:x,colore:p,peso:m,piegato:Tn(d),nelNome:r(d+" "+_),nelTesto:r(v+" "+x)});for(let h of e.funzioni)s("funzione",h.id,h.nome,h.cosa,i.aree.get(h.area).nome,i.aree.get(h.area).colore,1.35,`${h.id} ${h.dal}`);for(let h of e.elementi){let f=i.funzioni.get(h.funzione);s("elemento",h.id,h.nome,h.cosa||"",f.nome,i.aree.get(f.area).colore,1,i.nomeTipo(h.tipo))}for(let h of e.aree)s("area",h.id,h.nome,"",ie.funzioni(i.funzioniDi.get(h.id).length),h.colore,1.4,"area");for(let h of i.percorsi.values())s("percorso",h.id,h.nome,h.perche,ie.passi(h.passi.length),null,1.2,Fr?"tour":"percorso");let a=[...t.keys()];function o(h){let f=new Float32Array(a.length),d=!1;for(let v=0;v<a.length;v++)(f[v]=jS(h,a[v]))&&(d=!0);if(!d)for(let v=0;v<a.length;v++)f[v]=Ep(h,a[v]);return f}let l=(h,f)=>{let d=0;for(let v of h)f[v]>d&&(d=f[v]);return d};function c(h,f,d){let v=[];for(let x of n){let p=0,m=0;for(let _ of f){let S=Math.max(l(x.nelNome,_)*3,l(x.nelTesto,_));S&&(p+=S,m++)}m<h||(x.piegato===d||x.ref.id.toLowerCase()===d?p+=40:x.piegato.startsWith(d)?p+=14:x.piegato.includes(d)&&(p+=8),v.push({...x,punti:p*x.peso}))}return v}function u(h,f=12){let d=Mp(h),v=d.filter(g=>!KS.has(g));if(v.length&&(d=v),!d.length)return{risultati:[],totale:0,chieste:d};let x=d.map(o),p=Tn(h.trim()),m=[],_=d.length;for(;!(m=c(_,x,p)).length&&_>1;)_--;m.sort((g,M)=>M.punti-g.punti||g.nome.length-M.nome.length);let S=new Set,A={};for(let g of[{funzione:5,elemento:5,prova:2,versione:2,area:2,percorso:2},null])for(let M of m){if(S.size>=f)break;S.has(M)||g&&(A[M.ref.tipo]||0)>=g[M.ref.tipo]||(S.add(M),A[M.ref.tipo]=(A[M.ref.tipo]||0)+1)}return{risultati:[...S].sort((g,M)=>M.punti-g.punti),totale:m.length,chieste:d,inParte:_<d.length}}return{cerca:u}}function ea(i,e){let t=document.createDocumentFragment(),n=0;for(let r of i.matchAll(bp)){let s=Tn(r[0]),a=s.length===r[0].length,o=-1,l=-1;for(let u of e){let h=s.indexOf(u);if(h===0||h>0&&u.length>2){a?(o=h,l=h+u.length):(o=0,l=r[0].length);break}Ep(u,s)&&(o=0,l=r[0].length)}if(o<0)continue;let c=document.createElement("mark");c.textContent=r[0].slice(o,l),t.append(i.slice(n,r.index+o),c),n=r.index+l}return t.append(i.slice(n)),t}function Cp(i){let{m:e}=i,{D:t}=e,n=P("button.tasto.largo-solo",{onclick:r,title:ie.interoTasto,"aria-label":ie.intero},ct("intero"));document.addEventListener("fullscreenchange",()=>vi(n,ct(document.fullscreenElement?"ridotto":"intero"))),document.documentElement.requestFullscreen||(n.hidden=!0);async function r(){try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{}}let s=P("button.tasto.largo-solo",{onclick:i.cambiaMoto},ct("moto"),P("span",null,ie.motoAccendi));function a(u){s.classList.toggle("con-nome",u),s.title=u?ie.motoFermo:ie.motoFerma,s.setAttribute("aria-label",s.title),s.setAttribute("aria-pressed",String(!u))}function o(u){u.currentTarget.href=t.sito.altra+location.hash}let l=()=>P("img.marchio",{src:t.sito.marchio,alt:"PVR",width:46,height:46,onerror:u=>{u.target.hidden=!0}});return{nodo:P("header.testata",null,P("div.testata-nome",null,P("a.casa",{href:t.sito.casa,title:ie.casa,"aria-label":ie.casa},l()),P("div",null,P("h1",null,ie.titolo),P("p.totale",null,P("span",null,P("b",null,Yt(e.totale)),ie.inTutto,P("span.largo",null,ie.inTuttoPoi)),!1))),P("div.testata-comandi",null,P("button.tasto.solo-stretto",{onclick:()=>i.colonna.cassetto(!0),"aria-label":ie.colonna},ct("lista")),P("button.tasto-cerca",{onclick:()=>i.palette.apri(),"aria-label":ie.Cerca},ct("cerca"),P("span",null,ie.cerca),P("kbd",null,"/")),P("button.tasto.con-nome",{onclick:()=>i.presentazione.scegli(),title:ie.presentaTasto},ct("presenta"),P("span",null,ie.presenta)),s,n,[P("a.lingua",{href:t.sito.altra,hreflang:t.sito.altraLingua,lang:t.sito.altraLingua,onclick:o},ie.altraLingua),P("a.pulsante.forte.scarica",{href:t.sito.scarica},ie.scarica)])),schermoIntero:r,mostraMoto:a}}var t1=1270;function Rp(i){let{m:e}=i,{D:t}=e,n={FREE:g=>g.licenza==="FREE",PRO:g=>g.licenza==="PRO",SCADA:g=>g.licenza==="SCADA",arrivo:g=>g.nuova},r=new Set,s=g=>{let M=["FREE","PRO","SCADA"].filter(y=>r.has(y));return(!M.length||M.some(y=>n[y](g)))&&(!r.has("arrivo")||n.arrivo(g))},a=new Map(t.aree.map(g=>{let M=P("span.conto"),y=P("a.riga-area",{href:mn({vista:"mappa",scelta:{tipo:"area",id:g.id}}),"data-ref":"area/"+g.id,"data-nome":g.nome,colore:g.colore},P("i.luce"),P("span.nome",null,g.nome),M);return[g.id,{riga:y,conto:M}]})),o=new Map([...e.percorsi.values()].map(g=>[g.id,P("a.riga-percorso",{href:mn({vista:"mappa",percorso:g.id}),"data-ref":"percorso/"+g.id,title:g.perche},P("span.nome",null,g.nome))])),l=(g,M)=>{let y=t.funzioni.filter(n[g]).length;if(!y)return null;let b=P("input",{type:"checkbox",onchange:()=>{b.checked?r.add(g):r.delete(g),A()}});return P("label.riga-filtro",null,b,P("i.casella",null,ct("spunta",12)),P("span.nome",null,M),P("span.conto",null,y))},c=P("button.togli",{onclick:()=>{r.clear(),h.querySelectorAll(".riga-filtro input").forEach(g=>{g.checked=!1}),A()},hidden:!0},ie.togli),u=P("button.tasto.piega",{onclick:()=>{d=!d,v=!0,xc("colonna",d?"piegata":"aperta"),_(),i.disponi()}}),h=P("nav.colonna.vetro",{"aria-label":ie.colonna},P("div.colonna-corpo",null,P("div.colonna-titolo",null,P("h2",null,ie.aree),u),P("div.gruppo-aree",null,[...a.values()].map(g=>g.riga)),t.percorsi.length>0&&P("h2.pieghevole",null,ie.percorsi),P("div.pieghevole",null,[...o.values()]),P("div.colonna-titolo.pieghevole",null,P("h2",null,ie.filtri),c),P("div.pieghevole",null,l("FREE",ie.FREE),l("PRO",ie.PRO),l("SCADA",ie.SCADA),l("arrivo",ie.nuove(t.versione))),P("div.colonna-sito",null,P("a.pulsante.forte",{href:t.sito.scarica},ie.scarica),P("a",{href:t.sito.casa},ie.casa),P("a",{href:t.sito.altra,hreflang:t.sito.altraLingua,lang:t.sito.altraLingua,onclick:g=>{g.currentTarget.href=t.sito.altra+location.hash}},ie.altraLingua)))),f=P("div.colonna-ombra",{onclick:()=>S(!1)}),d=_c("colonna")==="piegata",v=!1,x=!1,p=()=>!v&&x&&innerWidth<t1,m=()=>!pr()&&(d||p());function _(){let g=m();h.classList.toggle("piegata",g),u.replaceChildren(ct(g?"apri":"piega")),u.title=g?ie.apriColonna:ie.piegaColonna,u.setAttribute("aria-label",u.title),u.setAttribute("aria-expanded",String(!g))}function S(g){h.classList.toggle("fuori",g),f.classList.toggle("fuori",g),g&&h.querySelector("a").focus({preventScroll:!0})}function A(){for(let[g,{riga:M,conto:y}]of a){let b=e.funzioniDi.get(g),I=b.filter(s).length;y.textContent=r.size?`${I}/${b.length}`:b.length,M.classList.toggle("vuota",!I)}c.hidden=!r.size,i.filtra(r.size?new Set(t.funzioni.filter(s).map(g=>g.id)):null)}return A(),_(),{nodo:h,misura:_,cassetto:S,ombra:f,cassettoAperto:()=>h.classList.contains("fuori"),larghezza:()=>h.offsetWidth,illumina(g){for(let[M,{riga:y}]of a)y.classList.toggle("illuminata",M===g)},mostra(g){let M=e.areaDi(g.scelta)?.id;x=!!g.scelta||!!g.percorso;for(let[y,{riga:b}]of a)b.classList.toggle("presente",y===M);for(let[y,b]of o)b.classList.toggle("presente",y===g.percorso);_()}}}var bn=typeof window<"u",Sc=bn?window:null,zr=bn?document:null,qt={OBJECT:0,ATTRIBUTE:1,CSS:2,TRANSFORM:3,CSS_VAR:4},Ut={NUMBER:0,UNIT:1,COLOR:2,COMPLEX:3},Vi={NONE:0,AUTO:1,FORCE:2},kr={NONE:0,TIMELINE:1,PERMANENT:2},Lt={replace:0,none:1,blend:2,muted:3},Pp={replace:Lt.replace,none:Lt.none,blend:Lt.blend},zn=Symbol(),Ac=Symbol(),Gr=Symbol(),Dp=Symbol(),ta=Symbol(),ph=Symbol(),Hr=Symbol(),Nt=1e-7;var ro=1e12,jn=1e3,Mc=240,us="",mh="var(",so=[],Tc=new Map([["x","translateX"],["y","translateY"],["z","translateZ"]]),Ip=["perspective","translateX","translateY","translateZ","rotate","rotateX","rotateY","rotateZ","scale","scaleX","scaleY","scaleZ","skew","skewX","skewY"];var ai=()=>{},bc=i=>i,Lp=/\)\s*[-.\d]/,Up=/(^#([\da-f]{3}){1,2}$)|(^#([\da-f]{4}){1,2}$)/i,Bp=/\(\s*([^\s,/]+)[\s,]+([^\s,/]+)[\s,]+([^\s,/)]+)(?:[\s,/]+([^\s,/)]+))?(?:[\s,/]+([^\s,/)]+))?/,gh=/[-+]?\d*\.?\d+(?:e[-+]?\d)?/gi,Np=/^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([a-z]+|%)$/i,Fp=/([a-z])([A-Z])/g;var Op=/var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)/,zp=/^[a-z]+$/i;var ia={id:null,keyframes:null,playbackEase:null,playbackRate:1,frameRate:Mc,loop:0,reversed:!1,alternate:!1,autoplay:!0,muted:!1,persist:!1,duration:jn,delay:0,loopDelay:0,ease:"out(2)",composition:Lt.replace,modifier:bc,onBegin:ai,onBeforeUpdate:ai,onUpdate:ai,onLoop:ai,onPause:ai,onComplete:ai,onRender:ai},ao={current:null,root:zr},xi={defaults:ia,precision:4,timeScale:1,tickThreshold:200,editor:null},vh=(i,e,t)=>function(){let n=t.apply(null,arguments),r=xi.editor;return r?r.createTweak(n,i,e,Array.prototype.slice.call(arguments)):n},i1="5.1.0",xh={version:i1,engine:null};bn&&(Sc.AnimeJS||(Sc.AnimeJS=[]),Sc.AnimeJS.push(xh));var yh=i=>i.replace(Fp,"$1-$2").toLowerCase(),gn=(i,e)=>i.indexOf(e)===0,Vr=performance.now.bind(performance),mr=Array.isArray,na=i=>i&&i.constructor===Object,kp=i=>typeof i=="number"&&!isNaN(i),gr=i=>typeof i=="string",kn=i=>typeof i=="function",Pt=i=>typeof i>"u",oo=i=>i==null,wc=i=>bn&&i instanceof SVGElement,Sh=i=>Up.test(i),Ah=i=>gn(i,"rgb"),Mh=i=>gn(i,"hsl"),Th=i=>gn(i,"oklab("),bh=i=>gn(i,"oklch("),Eh=i=>gn(i,"color("),Gp=i=>Sh(i)||(Ah(i)||Mh(i)||Th(i)||bh(i)||Eh(i))&&(i[i.length-1]===")"||!Lp.test(i)),lo=i=>!xi.defaults.hasOwnProperty(i),n1=["opacity","rotate","overflow","color"],Hp=(i,e)=>{if(n1.includes(e))return!1;if(i.getAttribute(e)||e in i){if(e==="scale"){let t=i.parentNode;return t&&t.tagName==="filter"}return!0}};var ra=Math.pow,Vp=Math.sqrt,Cc=Math.sin,Rc=Math.cos,co=Math.abs;var Wp=Math.floor,Xp=Math.asin,Yp=Math.max,sa=Math.min;var Wr=Math.PI,_h=Math.round,wi=(i,e,t)=>i<e?e:i>t?t:i,r1=[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12],Qt=(i,e)=>{if(e<0)return i;if(!e)return _h(i);let t=r1[e]||10**e;return _h(i*t)/t};var hs=(i,e,t)=>t===1?e:t===0?i:i+(e-i)*t,qp=i=>i===1/0?ro:i===-1/0?-ro:i,$n=i=>co(i)<Nt?i:Qt(i,7),aa=i=>i<=0?Nt:qp($n(i)),Pc=(i,e,t)=>qp(t>1?Qt((i+e)*t-e,7):i)||Nt,Zp=xi,vn=i=>_h(i*Zp.timeScale*1e7)/1e7,En=i=>i/Zp.timeScale,_i=i=>mr(i)?[...i]:i,Qp=(i,e)=>{let t={...i};for(let n in e){let r=i[n];t[n]=Pt(r)?e[n]:r}return t},Ec=null;function s1(i=bc){let e=this;return new Promise((t,n)=>{if(e.muted)return;let r=()=>{let s=Ec;Ec=e;try{t(i(e))}catch(a){n(a)}Ec=s};if(e.completed)r();else{if(e._resolve===ai){let s=[];e._resolve=a=>{if(kn(a))s.push(a);else{a._resolve=ai;for(let o=0,l=s.length;o<l;o++)s[o]()}}}e._resolve(r)}})}var Kp=i=>Ec===i?null:s1,Ki=(i,e,t)=>{let n=t?i._tail:i._head;for(;n;){let r=t?n._prev:n._next;e(n),n=r}},uo=(i,e)=>{let t=e._prev,n=e._next;t?t._next=n:i._head=n,n?n._prev=t:i._tail=t,e._prev=null,e._next=null},oa=(i,e,t)=>{let n=i._tail;for(;n&&t&&t(n,e);)n=n._prev;let r=n?n._next:i._head;n?n._next=e:i._head=e,r?r._prev=e:i._tail=e,e._prev=n,e._next=r};var Jp=(i,e,t)=>{let n=i.style.transform;if(n){let r=i[Gr],s=0,a=n.length;for(;s<a;){for(;s<a&&n.charCodeAt(s)===32;)s++;if(s>=a)break;let l=s;for(;s<a&&n.charCodeAt(s)!==40;)s++;if(s>=a)break;let c=n.substring(l,s),u=1,h=s+1,f=-1,d=-1;for(s++;s<a&&u>0;){let p=n.charCodeAt(s);p===40?u++:p===41?u--:p===44&&u===1&&(f===-1?f=s:d===-1&&(d=s)),s++}let v=s-1,x=c==="translate"||c==="translate3d"?"translate":c==="scale"||c==="scale3d"?"scale":null;x?f===-1?r[x==="scale"?x:"translateX"]=n.substring(h,v).trim():(r[x+"X"]=n.substring(h,f).trim(),r[x+"Y"]=n.substring(f+1,d===-1?v:d).trim(),d!==-1&&(r[x+"Z"]=n.substring(d+1,v).trim())):r[c]=n.substring(h,v)}let o=r[e];if(!Pt(o))return t&&(t.value=o),o}return gn(e,"scale")?"1":gn(e,"rotate")||gn(e,"skew")?"0deg":"0px"},ho=i=>{let e=us;i.perspective!==void 0&&(e+=`perspective(${i.perspective}) `);let t=i.translateX,n=i.translateY,r=i.translateZ;t!==void 0&&n!==void 0?e+=r!==void 0?`translate3d(${t},${n},${r}) `:`translate(${t},${n}) `:(t!==void 0&&(e+=`translateX(${t}) `),n!==void 0&&(e+=`translateY(${n}) `),r!==void 0&&(e+=`translateZ(${r}) `)),i.rotate!==void 0&&(e+=`rotate(${i.rotate}) `),i.rotateX!==void 0&&(e+=`rotateX(${i.rotateX}) `),i.rotateY!==void 0&&(e+=`rotateY(${i.rotateY}) `),i.rotateZ!==void 0&&(e+=`rotateZ(${i.rotateZ}) `),i.rotate3d!==void 0&&(e+=`rotate3d(${i.rotate3d}) `);let s=i.scale,a=i.scaleX,o=i.scaleY,l=i.scaleZ;return s!==void 0&&(e+=`scale(${s}) `),s===void 0&&a!==void 0&&o!==void 0?e+=l!==void 0?`scale3d(${a},${o},${l}) `:`scale(${a},${o}) `:(a!==void 0&&(e+=`scaleX(${a}) `),o!==void 0&&(e+=`scaleY(${o}) `),l!==void 0&&(e+=`scaleZ(${l}) `)),i.skew!==void 0&&(e+=`skew(${i.skew}) `),i.skewX!==void 0&&(e+=`skewX(${i.skewX}) `),i.skewY!==void 0&&(e+=`skewY(${i.skewY}) `),i.matrix!==void 0&&(e+=`matrix(${i.matrix}) `),i.matrix3d!==void 0&&(e+=`matrix3d(${i.matrix3d}) `),e};var wh=[];function Dc(i,e){if(!i)return null;let t=wh.length;e:for(let n=0;n<t;n++){let r=wh[n];if(r.detect&&!r.detect(i))continue;let s=r.targetAdapters;for(let a=0,o=s.length;a<o;a++){let l=s[a];if(l.detect(i)){let c=l.props[e];if(c&&(!c.gate||c.gate(i)))return c;break e}}}for(let n=0;n<t;n++){let r=wh[n];if(r.detect&&!r.detect(i))continue;let s=r.propertyResolvers;for(let a=0,o=s.length;a<o;a++){let l=s[a](i,e);if(l)return l}}return null}var a1=i=>{let e=i.length,t=e===4||e===5;return[+("0x"+i[1]+i[t?1:2]),+("0x"+i[t?2:3]+i[t?2:4]),+("0x"+i[t?3:5]+i[t?3:6]),e===5||e===9?+(+("0x"+i[t?4:7]+i[t?4:8])/255).toFixed(3):1]},Ch=(i,e,t)=>(t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*(2/3-t)*6:i),o1=(i,e,t,n)=>{let r=t<.5?t*(1+e):t+e-t*e,s=2*t-r;return[Qt(Ch(s,r,i+1/3)*255,0),Qt(Ch(s,r,i)*255,0),Qt(Ch(s,r,i-1/3)*255,0),n]},Ic=i=>Qt(wi(i,0,1)*255,0),vr=i=>{let e=wi(i,0,1);return Ic(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055)},Rh=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,jp=(i,e,t,n)=>{let r=(i+.3963377774*e+.2158037573*t)**3,s=(i-.1055613458*e-.0638541728*t)**3,a=(i-.0894841775*e-1.291485548*t)**3;return[vr(4.0767416621*r-3.3077115913*s+.2309699292*a),vr(-1.2684380046*r+2.6097574011*s-.3413193965*a),vr(-.0041960863*r-.7034186147*s+1.707614701*a),n]},er=(i,e)=>(i[i.length-1]==="%"?parseFloat(i)/100*e:parseFloat(i))||0,la=(i,e)=>wi(er(i,e),0,e),$p=i=>er(i,360)/(i.endsWith("turn")?1:i.endsWith("grad")?400:i.endsWith("rad")?2*Wr:360),em=i=>{let e=Bp.exec(i);if(!e)return Sh(i)?a1(i):[0,0,0,1];let t=Eh(i)?2:1,n=e[t],r=e[t+1],s=e[t+2],a=e[t+3],o=Pt(a)?1:la(a,1);if(Ah(i))return[la(n,255),la(r,255),la(s,255),o];if(Mh(i))return o1($p(n),la(r,100)/100,la(s,100)/100,o);if(Th(i))return jp(er(n,1),er(r,.4),er(s,.4),o);if(bh(i)){let l=er(r,.4),c=$p(s)*2*Wr;return jp(er(n,1),l*Rc(c),l*Cc(c),o)}if(t===2){let l=e[1],c=er(n,1),u=er(r,1),h=er(s,1);if(l==="srgb")return[Ic(c),Ic(u),Ic(h),o];if(l==="srgb-linear")return[vr(c),vr(u),vr(h),o];if(l==="display-p3"){let f=Rh(c),d=Rh(u),v=Rh(h);return[vr(1.2249401762805*f-.2249401762805*d),vr(-.042056954709*f+1.042056954709*d),vr(-.01963755459*f-.07863604555*d+1.09827360014*v),o]}}return[0,0,0,1]};var Ph={deg:1,rad:180/Wr,turn:360},tm={},ca=(i,e,t,n,r,s=!1)=>{if(r===Ut.UNIT&&t===n)return e;let a=e+t+n,o=tm[a];if(!Pt(o)&&!s)return o;{let l;if(t in Ph)l=e*Ph[t]/Ph[n];else{let u=i.cloneNode(),h=i.parentNode,f=h&&h!==zr?h:zr.body;f.appendChild(u);let d=u.style;d.cssText+="display:block;padding:0;border:0;min-width:0;max-width:none;flex:none;",d.width=100+t;let v=u.offsetWidth||100;d.width=100+n;let x=u.offsetWidth||100,p=v/x;f.removeChild(u),l=p*e}return tm[a]=l,l}};var Ci={t:Ut.NUMBER,n:0,u:null,o:null,d:null,s:null},yi=(i,e)=>Pt(i)?e:i,l1=(i,e)=>{let t=i.match(Op),n=e[zn]?e:document.documentElement,r=getComputedStyle(n)?.getPropertyValue(t[1]);return(!r||r.trim()===us)&&t[2]&&(r=t[2].trim()),r||0},Xr=(i,e,t,n,r)=>{if(kn(i)){let s=i(e,t,n,r);return isNaN(+s)?s||0:+s}return gr(i)&&gn(i,mh)?l1(i,e):i},fo=(i,e,t,n,r)=>kn(i)||gr(i)&&gn(i,mh)?()=>Xr(i,e,t,n,r):null,Dh=(i,e)=>i[zn]?i[Ac]&&Hp(i,e)?qt.ATTRIBUTE:Ip.includes(e)||Tc.get(e)?qt.TRANSFORM:gn(e,"--")?qt.CSS_VAR:e in i.style?qt.CSS:e in i?qt.OBJECT:qt.ATTRIBUTE:qt.OBJECT,im=(i,e,t)=>{let n=i.style[e];n&&t&&(t.value=n);let r=n&&!zp.test(n)?n:getComputedStyle(i[Dp]||i).getPropertyValue(e);return r==="auto"?globalThis.CSS?.supports(e,"1px")?"0px":"0":r},fs=(i,e,t,n)=>{n&&(n.value=Hr);let r=Pt(t)?Dh(i,e):t,s=Dc(i,e);if(s){let a=s.get(i);return n&&(n.value=a),a??0}if(r===qt.OBJECT){let a=i[e];return n&&(n.value=a),a||0}if(r===qt.ATTRIBUTE){let a=i.getAttribute(e);return a&&n&&(n.value=a),a}return r===qt.TRANSFORM?Jp(i,e,n):r===qt.CSS_VAR?im(i,e,n).trimStart():im(i,e,n)},ua=(i,e,t)=>t==="-"?i-e:t==="+"?i+e:i*e,Ji=i=>{let e=Ut.NUMBER,t=0,n=null,r=null,s=null,a=null;if(i){let o=+i;if(!isNaN(o))t=o;else{let l=i;l[1]==="="&&(r=l[0],l=l.slice(2));let c=l.includes(" ")?!1:Np.exec(l);if(c)e=Ut.UNIT,t=+c[1],n=c[2];else if(r)t=+l;else if(Gp(l))e=Ut.COLOR,s=em(l);else{let u=l.match(gh);e=Ut.COMPLEX,s=u?u.map(Number):[],a=l.split(gh)}}}return Ci.t=e,Ci.n=t,Ci.u=n,Ci.o=r,Ci.d=s,Ci.s=a,Ci},nm=(i,e)=>{let{t,n,u:r,o:s,d:a}=Ji(e);a&&(i._fromNumbers=i._toNumbers.map((l,c)=>Pt(a[c])?0:a[c]));let o=s?ua(Ji(fs(i.target,i.property,i._tweenType)).n,n,s):n;i._fromNumber=r!==i._unit&&i.target[zn]?ca(i.target,o,r,i._unit,t,!0):o},Ih=i=>(Ci.t=i._valueType,Ci.n=i._toNumber,Ci.u=i._unit,Ci.o=null,Ci.d=_i(i._toNumbers),Ci.s=_i(i._strings),Ci),Lc=(i,e,t,n=!0)=>{let r=i._modifier,s=i._fromNumbers,a=i._toNumbers,o=i._numbers,l=a.length;for(let h=0;h<l;h++)o[h]=r(Qt(hs(s[h],a[h],e),t));if(!n)return;let c=i._strings,u=c[0];for(let h=0;h<l;h++){let f=o[h],d=c[h+1];u+=`${d?f+d:f}`}return u};var c1=(i,e,t,n,r,s)=>{let a=0,o=NaN;for(;i;){let l=i._currentTime,c=i._changeDuration,u=i._startTime;if(t||(l!==c||e<=u+c)&&(l!==0||e>=u)){let h=wi(e-u,0,c),f=r?o===o?o:o=i._ease(h/i._updateDuration):i._ease(h/i._updateDuration),d=i._modifier(hs(i._fromNumber,i._toNumber,f));i._composition!==Lt.none&&(i._number=d),n?i._value=d:(i._currentTime=h,i._setter?i._setter(i.target,d,i,s):i.target[i.property]=d,a=1)}i=i._next}return a},Lh=(i,e,t,n,r)=>{let s=i.parent,a=i._duration,o=i.completed,l=i._iterationDuration,c=i.iterationCount,u=i._currentIteration,h=i._loopDelay,f=i._reversed,d=i._alternate,v=i._hasChildren,x=i._delay,p=i._currentTime,m=+e,_=x>0?-x:0,S=wi(p,_,a),A=wi(m,_,a),g=m-p,M=A>0,y=A>=a,b=a<=Nt,I=r===Vi.FORCE,L=0,U=m,H=0;if(c>1){let V=l+h,D=(A+f*h)/V,W=sa(~~(D+co(D)*1e-15),c-1);i._currentIteration=y?c-1:Yp(W,0),L=i._currentIteration%2,U=A-W*V||0}let z=f^(d&&L),C=i._ease,w=y?z?0:a:z?l-U:U;C&&w>0&&w<l&&(w=l*C(w/l)||0);let G=(s?s.backwards:m<p)?!z:!!z;i._currentTime=m,i._iterationTime=w,i.backwards=G,M&&!i.began&&!(s&&!s.began)?(i.began=!0,!t&&!(s&&G)&&i.onBegin(i)):m<=0&&!v&&(i.began=!1),!t&&!v&&M&&i._currentIteration!==u&&i.onLoop(i);let k=s?_:0,N=m>p?m:p,B=m<p?m:p;if(I||(r===Vi.AUTO||y||!M&&S>0)&&N>=k&&B<=a){let V=i._skippedTime;i._skippedTime=0;let D=M||S>0;if(D&&(i._deltaTime=A-S+V,!t&&i.onBeforeUpdate!==ai&&(i.onBeforeUpdate(i),s&&s.updateTakeovers(i._offset+(e+x)/i._speed))),!v){let W=I||(G?g*-1:g)>=xi.tickThreshold,X=i._head,Z,oe,he,ve,ue,ze=0,lt=i._hasSharedProgress;if(i._hasSimpleTweens)H=c1(X,w,W,n,lt,t);else{let Be=NaN;for(;X;X=X._next){if(!n&&(X._isOverridden||w<X._keyStart||w>=X._keyEnd)){X._currentTime=NaN;continue}let tt=X._composition,We=tt!==Lt.none,Qe=w-X._startTime,Et=wi(Qe,0,X._changeDuration);if(n||W||Et!==X._currentTime||Qe===0){n||(X._currentTime=Et);let $e=lt?Be===Be?Be:Be=X._ease(Et/X._updateDuration):X._ease(Et/X._updateDuration),rt=X._modifier,mt=X._valueType,vt=X._tweenType,Je=vt===qt.OBJECT,St=mt===Ut.NUMBER,oi=St&&Je||$e===0||$e===1?-1:xi.precision,Dt,q;if(St)Dt=q=rt(Qt(hs(X._fromNumber,X._toNumber,$e),oi));else if(mt===Ut.UNIT)q=rt(Qt(hs(X._fromNumber,X._toNumber,$e),oi)),Dt=`${q}${X._unit}`;else if(mt===Ut.COLOR){let It=X._numbers,et=X._fromNumbers,ut=X._toNumbers,Se=1-$e,wt=et[0],Re=et[1],Pe=et[2],R=ut[0],T=ut[1],J=ut[2];It[0]=rt(Math.sqrt(wt*wt*Se+R*R*$e)),It[1]=rt(Math.sqrt(Re*Re*Se+T*T*$e)),It[2]=rt(Math.sqrt(Pe*Pe*Se+J*J*$e)),It[3]=rt(hs(et[3],ut[3],$e)),(!X._setter||n)&&(Dt=`rgba(${Qt(It[0],0)},${Qt(It[1],0)},${Qt(It[2],0)},${It[3]})`)}else mt===Ut.COMPLEX&&(Dt=Lc(X,$e,oi,!X._setter||!!n||tt===Lt.blend));if(We&&(X._number=q),!n&&tt!==Lt.blend){let It=X.property;Z=X.target,X._setter?X._setter(Z,q,X,t):Je?Z[It]=Dt:vt===qt.ATTRIBUTE?Z.setAttribute(It,Dt):(oe=Z.style,vt===qt.TRANSFORM?(Z!==he&&(ze&&(ue.transform=ho(ve),ze=0),he=Z,ue=oe,ve=Z[Gr]),ve[It]=Dt,ze=1):vt===qt.CSS?oe[It]=Dt:vt===qt.CSS_VAR&&oe.setProperty(It,Dt)),H=1}else X._value=Dt}}ze&&(ue.transform=ho(ve))}D||(H=0),!t&&H&&i.onRender!==ai&&i.onRender(i)}!t&&D&&i.onUpdate!==ai&&i.onUpdate(i)}else r===Vi.NONE&&(i._skippedTime=M?i._skippedTime+A-S:0);return s&&b?s.began&&o===G&&(G?m<=Nt:m>0)&&(t||i.onComplete(i),i.completed=!G):M&&y?c===1/0?i._startTime+=i._duration:i._currentIteration>=c-1&&(i.paused=!0,!o&&!v&&(i.completed=!0,!t&&!(s&&(G||!s.began))&&(i.onComplete(i),i._resolve(i)))):i.completed=!1,H},Yr=(i,e,t,n,r)=>{let s=i._currentIteration;Lh(i,e,t,n,r),i._hasChildren&&i.renderChildren(e,t,n,r,s)};var Uh=new WeakMap,ha=i=>{let e=i[ta];if(e!==!0&&e[ph]===i)return e;let t=Uh.get(i);return t||Uh.set(i,t=Object.create(null)),t},u1=128;function rm(i){let e=gr(i)?ao.root.querySelectorAll(i):i;if(e instanceof NodeList||e instanceof HTMLCollection)return e}function h1(i){if(oo(i))return[];if(!bn)return mr(i)&&i.flat(1/0)||[i];if(mr(i)){let t=i.flat(1/0),n=[],r=null;for(let s=0,a=t.length;s<a;s++){let o=t[s],l=rm(o);for(let c=0,u=l?l.length:1;c<u;c++){let h=l?l[c]:o;oo(h)||(r?r.has(h):n.includes(h))||(n.push(h),r?r.add(h):n.length>u1&&(r=new Set(n)))}}return n}let e=rm(i);return e?Array.from(e):[i]}function sm(i){let e=h1(i);for(let t=0,n=e.length;t<n;t++){let r=e[t];if(!r[ta]){let s=Object.create(null);s[ph]=r,r[ta]=s,r[ta]!==s&&(r[ta]=!0,Uh.set(r,s));let a=wc(r);(r.nodeType||a)&&(r[zn]=!0,r[Ac]=a,r[Gr]={})}}return e}var am={},om=(i,e,t)=>{if(t===qt.TRANSFORM){let n=Tc.get(i);return n||i}else return t===qt.CSS||t===qt.ATTRIBUTE&&wc(e)&&i in e.style?am[i]||(am[i]=yh(i)):i},Bh=(i,e=!1)=>{if(i._hasChildren)Ki(i,t=>Bh(t,e),!0);else{let t=i;t.pause();let n=null;Ki(t,r=>{if(r._composition===Lt.muted)return;let s=r.property,a=r.target,o=!n||a!==n.target||s!==n.property;if(n=r,o){let l=r._tweenType,c=r._inlineValue,u=c===Hr||oo(c)||c===us;if(r._setter){if(!e&&!u){let{d:h,n:f}=Ji(c);if(h){let d=r._numbers;for(let v=0,x=h.length;v<x;v++)d[v]=h[v]}else r._number=f;r._setter(a,r._number,r,1)}}else if(l===qt.OBJECT)!e&&c!==Hr&&(a[s]=c);else if(a[zn])if(l===qt.ATTRIBUTE)e||(u?a.removeAttribute(s):a.setAttribute(s,c));else{let h=a.style;if(l===qt.TRANSFORM){let f=a[Gr];u?delete f[s]:f[s]=c,Object.keys(f).length?h.transform=ho(f):h.removeProperty("transform")}else u?h.removeProperty(yh(s)):h[s]=c}}a[zn]&&t._tail===r&&t.targets.forEach(l=>{l.getAttribute&&l.getAttribute("style")===us&&l.removeAttribute("style")})})}return i};var fa=class{constructor(e=0){this._deltaTime=-0,this._deltaTime=0,this._currentTime=e,this._lastTickTime=e,this._startTime=e,this._skippedTime=-0,this._skippedTime=0,this._fps=Mc,this._speed=1,this._hasChildren=!1,this._head=null,this._tail=null}get deltaTime(){return En(this._deltaTime)}get fps(){return this._fps}set fps(e){let t=+e,n=t<Nt?Nt:t;n>ia.frameRate&&(ia.frameRate=n),this._fps=n}get speed(){return this._speed}set speed(e){let t=+e;this._speed=t<Nt?Nt:t}requestTick(e,t=jn/this._fps){let n=jn/this._fps,r=e-this._lastTickTime,s=(t<n?t:n)*.5;if(r+s<n)return Vi.NONE;let a=wi(n-r,0,n*.01),o=r<n+s*1.5;return this._lastTickTime=o?this._lastTickTime+n-a:e,Vi.AUTO}};var Uc=new Map,tr={animation:null,update:ai},f1=()=>{let i=tr.animation;for(let e=i._head;e;e=e._next){let t=e._valueType,n=t===Ut.COMPLEX||t===Ut.COLOR?e._toNumbers:null;if(n){let s=e._fromNumbers;for(let a=0,o=n.length;a<o;a++)n[a]=s[a]}let r=e._fromNumber;for(let s=e._prevSibling;s;s=s._prevSibling)if(n)for(let a=0,o=s._numbers.length;a<o;a++)n[a]+=s._numbers[a];else r+=s._number;e._toNumber=r}Lh(i,1,1,0,Vi.FORCE)},lm=i=>{let e=Uc.get(i.target);e||(e={},Uc.set(i.target,e)),tr.animation||(tr.animation={_duration:Nt,_offset:0,_delay:0,_head:null,_tail:null,_hasSharedProgress:!1,_hasSimpleTweens:!1});let t=tr.animation,n=e[i.property];n||(n={...i},n._composition=Lt.replace,n._updateDuration=Nt,n._startTime=0,n._numbers=_i(i._fromNumbers),n._number=0,n._next=null,n._prev=null,e[i.property]=n,oa(t,n));let r=i._toNumber;if(i._fromNumber=n._fromNumber-r,i._toNumber=0,i._numbers=_i(i._fromNumbers),i._number=0,n._fromNumber=r,i._toNumbers.length){let s=_i(i._toNumbers);s.forEach((a,o)=>{i._fromNumbers[o]=n._fromNumbers[o]-a,i._toNumbers[o]=0}),n._fromNumbers=s,n._toNumbers=_i(s)}i._prevSibling=n._prevSibling,n._prevSibling=i,tr.update=f1},cm=i=>{let e=Uc.get(i.target),t=e&&e[i.property],n=t;for(;n&&n._prevSibling!==i;)n=n._prevSibling;n&&(n._prevSibling=i._prevSibling,i._prevSibling=null,t._prevSibling||(uo(tr.animation,t),delete e[i.property],Object.keys(e).length||Uc.delete(i.target),tr.animation._head||(tr.update=ai)))};var um=bn?requestAnimationFrame:setTimeout,d1=bn?cancelAnimationFrame:clearTimeout,Nh=class extends fa{constructor(e){super(e),this.useDefaultMainLoop=!0,this.pauseOnDocumentHidden=!0,this.defaults=ia,this.paused=!1,this.reqId=0,this._lastTime=e,this._lastStartTime=e,this._ticking=!1}update(e=Vr()){let t=e-this._currentTime;if(this._currentTime=e,this.requestTick(e,t)){e<this._lastStartTime&&p1(e);let n=this._deltaTime=e-this._lastTime;this._lastTime=e;let r=this._fps;this._ticking=!0;let s=this._head;for(;s;){let a=s._next;s.paused?(uo(this,s),this._hasChildren=!!this._tail,s._running=!1,s.completed&&!s._cancelled&&s.cancel()):Yr(s,(e-s._startTime)*s._speed*this._speed,0,0,s._fps<r?s.requestTick(e,n):Vi.AUTO),s=a}tr.update(),this._ticking=!1}}wake(){return this.useDefaultMainLoop&&!this.reqId&&!this.paused&&(this.requestTick(this._currentTime=Vr()),this.reqId=um(m1)),this}pause(){return this.paused=!0,d1(this.reqId),this.reqId=0,this}resume(){return this.paused=!1,Ki(this,e=>e.resetTime()),this.wake()}get speed(){return this._speed}set speed(e){let t=+e||Nt,n=this._speed;n!==t&&(this._speed=t,Ki(this,r=>r._startTime+=r._currentTime*(1/n-1/t)/r._speed))}get timeUnit(){return xi.timeScale===1?"ms":"s"}set timeUnit(e){let t=e==="s"?jn:1;xi.timeScale!==t&&(this.defaults.duration*=xi.timeScale/t,xi.timeScale=t)}get precision(){return xi.precision}set precision(e){xi.precision=e}},Kt=(()=>{let i=new Nh(Vr());return bn&&(xh.engine=i,zr.addEventListener("visibilitychange",()=>{i.pauseOnDocumentHidden&&(zr.hidden?i.pause():i.resume())})),i})(),p1=i=>{for(let e=Kt._head;e;e=e._next){let t=e._currentTime/(e._speed*Kt._speed);i<e._startTime+t&&(e._startTime=i-t)}},hm=i=>{Kt._head?(Kt.reqId=um(hm,jn/Kt._fps),Kt.update(i)):Kt.reqId=0},m1=(i=Vr())=>{i<Kt._currentTime&&(i=Kt._currentTime),Kt._lastTickTime=-1/0,Kt._lastTime=i-Kt._deltaTime,hm(i)};var g1=i=>{let e=i;for(let t=i._prev;t&&t.target===i.target&&t.property===i.property;t=t._prev)t._composition!==Lt.muted&&(e=t);return e},v1=i=>{i=g1(i);for(let t=i;t&&t.target===i.target&&t.property===i.property;t=t._next)t._isOverridden=kr.PERMANENT,t._changeDuration=t._currentTime=Nt;i.parent._hasSimpleTweens=!1;let e=i.parent.parent;e&&e.removeTakeover(i)},fm=(i,e,t,n)=>{let r=ha(i),s=r[e],a=t.parent;return!s||!a||s.parent.parent!==a?s:r[e]=a.getSiblingAtCut(s,t,n)},dm=i=>{let e=i._tail;for(;e;){if(i._hasChildren){if(dm(e))return!0}else if(e._isOverridden!==kr.PERMANENT)return!0;e=e._prev}return!1},po=(i,e=i._startTime)=>{let t=i._composition;if(t===Lt.replace){let n=ha(i.target),r=n[i.property],s=i.parent;if(n[i.property]=i,r){let a=r.parent,o=s.parent;if(a===s)i._isOverridden=r._isOverridden;else if(o&&o===a.parent)o.addTakeover(i,r,e);else{let l=a.parent||a,c=l._offset+(l._delay+l._duration)/l._speed;Qt(c-(o||s)._offset,7)>0&&(v1(r),dm(l)||l.cancel())}}}else t===Lt.blend&&lm(i)},pm=i=>{let e=i._composition;if(e===Lt.replace){let t=i.property,n=ha(i.target);n[t]===i&&(n[t]=null)}else e===Lt.blend&&cm(i)};var x1=(i,e,t=!1)=>{e&&(i._currentTime=sa(i._currentTime,i._duration)),t&&(i._currentTime=i._duration),i.paused=!0,i.began=i.completed=t,i._deltaTime=0},Bc=i=>{i._cancelled&&(i._hasChildren?(Ki(i,Bc),i.rebuildTakeovers()):Ki(i,e=>{(e._composition!==Lt.blend||e._currentTime>0&&e._currentTime<e._changeDuration)&&(e._currentTime=NaN),e._composition===Lt.blend?po(e):e._composition===Lt.replace&&!i.parent&&(e._isOverridden=kr.NONE,e._changeDuration=e._updateDuration,po(e))}),i._cancelled=0)},Fh=(i,e,t,n)=>{Bc(i),e<i._duration&&(i.completed=!1);let r=i.paused;return i.paused=!0,i.parent&&!n&&i.parent.updateTakeovers(i._offset+(e+i._delay)/i._speed),Yr(i,e,~~t,~~n,Vi.AUTO),r?i:i.resume()},Oh=(i,e)=>{let t=i._duration,n=aa(e);if(t===n)return;let r=e/t,s=i.iterationCount;return i._duration=n,i._startTime-=i._currentTime*(r-1)/(i._speed*Kt._speed),i._currentTime=i._currentTime/t*n,i._delay=$n(i._delay*r),i._loopDelay=$n(i._loopDelay*r),i._iterationDuration=s===1?n:aa(s>1&&s<1/0?(n+i._loopDelay)/s-i._loopDelay:i._iterationDuration*r),r},mm=0,_1=(i,e)=>i._priority>e._priority,Nc=class extends fa{constructor(e={},t=null,n=0){super(-0),this._currentTime=0,++mm;let{id:r,delay:s,duration:a,reversed:o,alternate:l,loop:c,loopDelay:u,autoplay:h,muted:f,frameRate:d,playbackRate:v,priority:x,onComplete:p,onLoop:m,onPause:_,onBegin:S,onBeforeUpdate:A,onUpdate:g}=e;ao.current&&ao.current.register(this);let M=t?0:Kt._lastTickTime,y=t?t.defaults:xi.defaults,b=vn(kn(s)||Pt(s)?y.delay:+s),I=kn(a)||Pt(a)?1/0:vn(+a),L=yi(c,y.loop),U=vn(yi(u,y.loopDelay)),H=L===!0||L===1/0||L<0?1/0:L+1;!t&&Kt.useDefaultMainLoop&&!Kt.reqId&&Kt.requestTick(Vr()),this.id=Pt(r)?mm:r,this.parent=t,this._duration=Pc(I,U,H),this.backwards=!1,this.paused=!0,this.muted=!!(t&&t.muted)||!!yi(f,y.muted),this.began=!1,this.completed=!1,this.onBegin=S||y.onBegin,this.onBeforeUpdate=A||y.onBeforeUpdate,this.onUpdate=g||y.onUpdate,this.onLoop=m||y.onLoop,this.onPause=_||y.onPause,this.onComplete=p||y.onComplete,this.muted&&(this.onBegin=this.onBeforeUpdate=this.onUpdate=this.onLoop=this.onPause=this.onComplete=ai),this._iterationDuration=I,this.iterationCount=H,this._autoplay=t?!1:yi(h,y.autoplay),this._offset=t?n:Kt._lastTickTime-Kt._startTime,this._delay=b,this._loopDelay=U,this._iterationTime=-0,this._iterationTime=0,this._currentIteration=0,this._resolve=ai,this._running=!1,this._reversed=+yi(o,y.reversed),this._reverse=this._reversed,this._cancelled=0,this._alternate=yi(l,y.alternate),this._prev=null,this._next=null,this._lastTickTime=M,this._startTime=M,this._fps=yi(d,y.frameRate),this._speed=yi(v,y.playbackRate),this._priority=+yi(x,1)}get cancelled(){return!!this._cancelled}set cancelled(e){e?this.cancel():this.reset(!0).play()}get duration(){return En(this._duration)}get iterationDuration(){return En(this._iterationDuration)}get currentTime(){return En(wi(Qt(this._currentTime,0),sa(-this._delay,0),this._duration))}set currentTime(e){this.seek(+e)}get iterationCurrentTime(){return En(wi(Qt(this._iterationTime,0),0,this._iterationDuration))}set iterationCurrentTime(e){this.currentTime=En((this._iterationDuration+this._loopDelay)*this._currentIteration)+e}get progress(){return wi(Qt(this._currentTime/this._duration,10),0,1)}set progress(e){this.currentTime=this.duration*e}get iterationProgress(){return wi(Qt(this._iterationTime/this._iterationDuration,10),0,1)||0}set iterationProgress(e){this.iterationCurrentTime=this.iterationDuration*e}get currentIteration(){return this._currentIteration}set currentIteration(e){this.currentTime=En((this._iterationDuration+this._loopDelay)*wi(+e,0,this.iterationCount-1))}get reversed(){return!!this._reversed}set reversed(e){e?this.reverse():this.play()}get speed(){return super.speed}set speed(e){let t=this._speed;super.speed=e,this._running&&(this._startTime+=this._currentTime*(1/t-1/this._speed)/Kt._speed)}reset(e=!1){return Bc(this),this._reversed&&!this._reverse&&(this.reversed=!1),Yr(this,0-this._delay,1,~~e,Vi.FORCE),x1(this,e),this}init(e=!1){this.fps=this._fps,this.speed=this._speed,!e&&this._hasChildren&&Yr(this,this._duration-this._delay,1,~~e,Vi.FORCE),this.reset(e);let t=this._autoplay;return t===!0?this.resume():t&&!Pt(t.linked)&&t.link(this),this}resetTime(){let e=1/(this._speed*Kt._speed);return this._startTime=Vr()-this._currentTime*e,this}pause(){return this.paused?this:(this.paused=!0,this.onPause(this),this)}resume(){return this.paused?(Bc(this),this.paused=!1,this._duration<=Nt&&this._delay<=0&&!this._hasChildren?Yr(this,Nt-this._delay,0,0,Vi.FORCE):(this._running||(oa(Kt,this,_1),Kt._hasChildren=!0,this._running=!0),this.resetTime(),this._startTime-=12,Kt._lastStartTime=this._startTime+this._currentTime/(this._speed*Kt._speed),Kt.wake()),this):this}restart(){return this.reset().resume()}seek(e,t=0,n=0){return Fh(this,vn(e),t,n)}alternate(){let e=this._reversed,t=this.iterationCount,n=this._iterationDuration,r=1/(this._speed*Kt._speed),s=this._startTime+this._currentTime*r,a=t===1/0?Wp(ro/n):t;return this._reversed=+(this._alternate&&!(a%2)?e:!e),t===1/0?this.iterationProgress=this._reversed?1-this.iterationProgress:this.iterationProgress:(this._currentIteration=t-1-this._currentIteration,Fh(this,this._duration-sa(this._currentTime,this._duration),0,0)),this._startTime=s-this._currentTime*r,this}play(){return this._reversed&&this.alternate(),this.resume()}reverse(){return this._reversed||this.alternate(),this.resume()}cancel(){return this._cancelled?this.pause():(this._hasChildren?Ki(this,e=>e.cancel(),!0):Ki(this,pm),this._cancelled=1,this.pause())}stretch(e){return!Pt(Oh(this,aa(vn(e))))&&this.parent&&this.parent.updateDurationAndTakeovers(),this}revert(e=!0){e&&Yr(this,0-this._delay,1,0,Vi.AUTO);let t=this._autoplay;return t&&t.linked===this&&t.revert(),this.cancel()}complete(e=0){return Fh(this,this._duration,e,0).cancel()}get then(){return Kp(this)}};var ds=i=>i;var gm=i=>e=>ra(e,i),vm=i=>(ra(2,10*i)-1)/1023,kh={in:i=>i,out:i=>e=>1-i(1-e),inOut:i=>e=>e<.5?i(e*2)/2:1-i(e*-2+2)/2,outIn:i=>e=>e<.5?(1-i(1-e*2))/2:(i(e*2-1)+1)/2},y1={in:i=>i,out:i=>e=>1-i(1-e),inOut:i=>e=>{let t=i(e<.5?e*2:e*-2+2);return e<.5?t/2:1-t/2},outIn:i=>e=>{let t=i(e<.5?1-e*2:e*2-1);return e<.5?(1-t)/2:(t+1)/2}},xm={Quad:2,Cubic:3,Quart:4,Quint:5},S1=Wr/2,_m=Wr*2,ym={Sine:i=>1-Rc(i*S1),Circ:i=>1-Vp(1-i*i),Expo:vm,Bounce:i=>{let e,t=4;for(;i<((e=ra(2,--t))-1)/11&&t;);return 1/ra(4,3-t)-7.5625*ra((e*3-2)/22-i,2)},Back:(i=1.7)=>e=>(+i+1)*e*e*e-+i*e*e,Elastic:(i=1,e=.3)=>{let t=wi(+i,1,10),n=wi(+e,Nt,2),r=n/_m*Xp(1/t),s=_m/n;return a=>-t*vm(a)*Cc((1-a-r)*s)}},Sm=(()=>{let i={linear:ds,none:ds};for(let e in kh){let t=y1[e];i[e]=vh("Ease",e,(n=1.68)=>t(gm(+n)));for(let n in xm)i[e+n]=t(gm(xm[n]));for(let n in ym){let r=ym[n],s=kh[e];i[e+n]=n==="Back"||n==="Elastic"?vh("Ease",e+n,(a,o)=>s(r(a,o))):s(r)}}return i})(),zh=Object.create(null),A1=i=>{if(zh[i])return zh[i];let e=i.slice(0,-1).split("("),t=e.length>1,n=t?e[0]:i,r=Object.hasOwn(Sm,n)&&Sm[n],s=kh[n]||n.includes("Back")||n.includes("Elastic");return!r||t&&!s?ds:zh[i]=s?r(...t?e[1].split(","):[]):r},Gh=i=>kn(i)?i:gr(i)?A1(i):ds;var xr=Object.create(null);xr.value=Hr;var Am=0,M1=i=>i>=.5,T1=(i,e,t)=>{let n=i/t;return e<t-1?n:i-(t-1)*En(vn(n))},b1=(i,e)=>{let t={};if(mr(i)){let n=i;for(let r=0,s=n.length;r<s;r++){let a=n[r];for(let o in a)lo(o)&&(t[o]=null)}for(let r in t){let s=n.map(a=>{let o={};for(let l in a){let c=a[l];lo(l)?l===r&&(o.to=c):o[l]=c}return o});t[r]=s}}else{let n=yi(e.duration,xi.defaults.duration);Object.keys(i).map(s=>({o:parseFloat(s)/100,p:i[s]})).sort((s,a)=>s.o-a.o).forEach(s=>{let a=s.o,o=s.p;for(let l in o)if(lo(l)){let c=t[l];c||(c=t[l]=[]);let u=En(vn(a*n)),h=c.length,f={to:o[l]},d=0;for(let v=0;v<h;v++)d+=c[v].duration;h===1&&(f.from=c[0].to),o.ease&&(f.ease=o.ease),f.duration=u-d,c.push(f)}});for(let s in t){let a=t[s],o;for(let l=0,c=a.length;l<c;l++){let u=a[l],h=u.ease;u.ease=o||void 0,o=h}a[0].duration||a.shift()}}return t},E1=(i,e)=>{let t=i._head,n=!!(t&&t._next&&t._ease!==ds),r=!!t,s=null,a=t;for(;a;){let o=e-a._startTime;a._changeDuration===a._updateDuration&&co(o-a._updateDuration)<=Nt&&(a._changeDuration=a._updateDuration=o),n&&(a._ease!==t._ease||a._startTime!==t._startTime||a._updateDuration!==t._updateDuration)&&(n=!1),r&&(a._valueType!==Ut.NUMBER||a._tweenType!==qt.OBJECT||a._composition===Lt.blend||a._isOverridden||s&&s.target===a.target&&s.property===a.property)&&(r=!1),s=a,a=a._next}i._hasSharedProgress=n,i._hasSimpleTweens=r},Mm=(i,e)=>{let t=Oh(i,e);return Pt(t)||Ki(i,n=>{let r=$n(n._startTime*t);n._updateDuration=$n((n._startTime+n._updateDuration)*t)-r||Nt,n._changeDuration=$n((n._startTime+n._changeDuration)*t)-r||Nt,n._currentTime*=t,n._startTime=r,n._keyStart=$n(n._keyStart*t),n._keyEnd=$n(n._keyEnd*t)}),t},Tm=i=>{Ki(i,e=>{let t=e._toFunc,n=e._fromFunc,r=n&&n!==ai&&n!==t;if((t||r)&&(e._currentTime=NaN,nm(e,r?n():fs(e.target,e.property,e._tweenType)),t)){let s=t(),a=na(s)&&!Pt(s.to)?s.to:s;if(mr(a)){let{t:h,n:f,u:d,o:v,d:x}=Ji(a[0]),p=f;d!==e._unit&&e.target[zn]&&(p=ca(e.target,f,d,e._unit,h,!0)),e._fromNumbers=_i(x),e._fromNumber=v?ua(e._fromNumber,p,v):p,Ji(a[1])}else Ji(a);let{d:o,s:l,o:c,n:u}=Ci;e._toNumbers=_i(o),e._strings=_i(l),e._toNumber=c?ua(e._fromNumber,u,c):u,n===t&&(e._fromNumber=e._toNumber,e._fromNumbers=_i(e._toNumbers))}}),i._duration===Nt&&!(i.parent&&i._currentTime<0)&&i.reset(!0).resume()},Fc=class extends Nc{constructor(e,t,n,r,s=!1,a=0,o){super(t,n,r),this._head,this._tail,this._hasSharedProgress=!1,this._hasSimpleTweens=!1,++Am;let l=sm(e),c=l.length,u=t.keyframes,h=u?Qp(b1(u,t),t):t,{id:f,delay:d,duration:v,ease:x,playbackEase:p,modifier:m,composition:_,onRender:S}=h,A=n?n.defaults:xi.defaults,g=yi(x,A.ease),M=yi(p,A.playbackEase),y=M?Gh(M):null;this._ease=y;let b=!Pt(g.ease),I=b?g.ease:yi(x,y?"linear":A.ease),L=b?g.settlingDuration:yi(v,A.duration),U=yi(d,A.delay),H=m||A.modifier,z=Pt(_)&&c>=jn?Lt.none:Pt(_)?A.composition:_;b&&(g.parent=this);let C=this.muted,w=NaN,G=NaN,k=0,N=o||l;for(let B=0;B<c;B++){let V=l[B],D=a||B;for(let W in h)if(lo(W)){let X=Dh(V,W),Z=Dc(V,W),oe=om(W,V,X),he=h[W],ve=mr(he),ue=null,ze,lt,Be=!1,tt=s&&!ve&&!na(he);if(tt&&(ze=lt=he,Be=!0),ve){let mt=he.length,vt=!na(he[0]);mt>2&&vt?(ue=[],he.forEach((Je,St)=>{St?(St===1&&(lt=Je,Be=!0),ue.push(Je)):ze=Je})):(mt!==2||!vt)&&(ue=he)}let We=null,Qe=null,Et=0,$e=0,rt=null;for(let mt=ue?ue.length:1;$e<mt;$e++){let vt=ue?ue[$e]:he,Je=!$e&&Be,St=!Je&&na(vt)?vt:null,oi=Xr(yi(St?.composition,z),V,D,N,null),Dt=kp(oi)?oi:Pp[oi],q=C||!!St?.muted;q&&(Dt=Lt.none);let It=Dt!==Lt.none?ha(V)[oe]:null,et=n&&It&&It.parent.parent===n?It:We,ut=et&&et.parent!==this,Se=ut?n.sampleAtCut(et,this,Et):NaN,wt=vn(Xr(yi(St?.delay,$e?0:U),V,D,N,et));ut&&(Se=n.sampleAtCut(et,this,Et+wt,Se));let Re=Je?lt:St?St.to:vt,Pe=Je?null:fo(Re,V,D,N,et),R=Pe?Pe():Re,T;!Je&&na(R)&&!Pt(R.to)?(wt=Pt(R.delay)&&Pt(St?.delay)?wt:vn(Xr(yi(R.delay,$e?0:U),V,D,N,et)),ut&&n.sampleAtCut(et,this,Et+wt,Se)!==Se&&Pe&&(R=Pe()),St=R,T=R.to):T=R;let J=St?.from,fe=fo(J,V,D,N,et),ae=fe?fe():J,Te=St?.ease||I,Ae=Xr(Te,V,D,N,et),Q=kn(Ae)||gr(Ae)?Ae:Te,se=!Pt(Q)&&!Pt(Q.ease),be=se?Q.ease:Q,F=se?Q._settlingDuration:vn(Xr(yi(St?.duration,mt>1?T1(Xr(L,V,D,N,et),$e,mt):L),V,D,N,et)),le=!Pt(ae),re=Je||!Pt(T),_e=mr(T),ge=Je||_e||le&&re,ye=$e?Et+wt:wt;!k&&!q&&(le||_e||Je)&&(k=1);let De=We;!We&&Dt!==Lt.none&&(De=fm(V,oe,this,ye));let Xe,pe,Fe,je,Me,Ke,$t,ei,ui,li,Gn,rn,zi=Hr,Ri=T;if(ge){let ni=Je?ze:_e?T[0]:ae,di=Je||_e?fo(ni,V,D,N,et):null;di&&(fe=di);let ji=di?di():ni;({t:Xe,n:Fe,u:Me,o:$t,d:ui,s:Gn}=Ji(ji)),Ri=Je?lt:_e?T[1]:T;let nr=tt?di:Je||_e?fo(Ri,V,D,N,et):null;nr&&(Pe=nr),Ri=tt?ji:nr?nr():Ri,{t:pe,n:je,u:Ke,o:ei,d:li,s:rn}=Ji(Ri);let qr=We?void 0:fs(V,oe,X,xr);We||(zi=xr.value),Xe===Ut.NUMBER&&(De||Ji(qr),(De?De._valueType:Ci.t)===Ut.UNIT&&(Xe=Ut.UNIT,Me=De?De._unit:Ci.u))}else{if(re)Ji(T);else if(We)Ih(We);else{let ni=n&&De&&De.parent.parent===n,di=ni?De._value:fs(V,oe,X,xr);ni||(zi=xr.value),Ji(di)}if({t:pe,n:je,u:Ke,o:ei,d:li,s:rn}=Ci,le)Ji(ae);else if(We)Ih(We);else{let ni=n&&De&&De.parent.parent===n,di=ni?De._value:fs(V,oe,X,xr);ni||(zi=xr.value),Ji(di)}({t:Xe,n:Fe,u:Me,o:$t,d:ui,s:Gn}=Ci)}if($t){let ni;if(De)ni=De._toNumber;else{let di=fs(V,oe,X,xr);zi=xr.value,ni=Ji(di).n}Fe=ua(ni,Fe,$t)}ei&&(je=tt?Fe:ua(Fe,je,ei)),Xe!==pe&&(Xe===Ut.COMPLEX||pe===Ut.COMPLEX?(Xe===Ut.COMPLEX?(rn=_i(Gn),li=ui.map(()=>je)):(Gn=_i(rn),ui=li.map(()=>Fe)),Xe=pe=Ut.COMPLEX):Xe===Ut.UNIT||pe===Ut.UNIT?(Xe===Ut.UNIT?Ke=Me:Me=Ke,Xe=pe=Ut.UNIT):(Xe===Ut.COLOR?li=[0,0,0,1]:ui=[0,0,0,1],Xe=pe=Ut.COLOR)),Me!==Ke&&(Ke?(Fe=ca(V,Fe,Me,Ke,Xe),Me=Ke):(je=ca(V,je,Ke,Me,pe),Ke=Me)),li&&ui&&li.length!==ui.length&&(ui.length>li.length?(li=ui.map((ni,di)=>Pt(li[di])?0:li[di]),rn=_i(Gn)):(ui=li.map((ni,di)=>Pt(ui[di])?0:ui[di]),Gn=_i(rn)));let an=St?.modifier||(typeof Ri=="boolean"&&(X===qt.OBJECT||X===qt.ATTRIBUTE)?M1:H),ir=F||Nt,ps=Z?Z.set:null;Et=Qt(ye+ir,7);let hi={parent:this,property:oe,target:V,_value:null,_toFunc:Pe,_fromFunc:fe||(le||_e||Je?ai:null),_ease:Gh(be),_fromNumbers:ui?_i(ui):so,_toNumbers:li?_i(li):so,_strings:rn?_i(rn):so,_fromNumber:Fe,_toNumber:je,_numbers:ui?_i(ui):so,_number:Fe,_unit:Ke,_modifier:an,_currentTime:0,_startTime:ye,_updateDuration:ir,_changeDuration:ir,_tweenType:X,_setter:ps,_valueType:pe,_composition:q?Lt.muted:Dt,_isOverridden:q?kr.PERMANENT:kr.NONE,_keyStart:Qe&&Dt!==Lt.blend?ye:-1/0,_keyEnd:1/0,_prevSibling:null,_inlineValue:zi,_prev:null,_next:null};if(Dt!==Lt.none&&po(hi),!q){let ni=hi._valueType;ni===Ut.COMPLEX?hi._value=Lc(hi,1,-1):ni===Ut.UNIT?hi._value=`${an(hi._toNumber)}${hi._unit}`:ni===Ut.COLOR?hi._value=`rgba(${Qt(an(li[0]),0)},${Qt(an(li[1]),0)},${Qt(an(li[2]),0)},${an(li[3])})`:hi._value=an(hi._toNumber)}rt||(rt=hi),q||(We=hi,Dt!==Lt.blend&&(Qe&&(Qe._keyEnd=ye),Qe=hi)),oa(this,hi)}rt&&(isNaN(G)||rt._startTime<G)&&(G=rt._startTime),(isNaN(w)||Et>w)&&(w=Et)}}c||console.warn("No target found. Make sure the element you're trying to animate is accessible before creating your animation."),G&&(Ki(this,B=>{B._startTime-=G,B._keyStart-=G,B._keyEnd-=G}),w=Qt(w-G,7)),w||(w=Nt,this.iterationCount=0),this.targets=l,this.id=Pt(f)?Am:f,this._duration=w===Nt?Nt:Pc(w,this._loopDelay,this.iterationCount),this.onRender=C?ai:S||A.onRender,E1(this,w),this._delay=G||0,this._iterationDuration=w,!this._autoplay&&k&&this.onRender(this)}refresh(){return Tm(this),this.parent&&this.parent.refreshTakeovers(),this}stretch(e){return!Pt(Mm(this,aa(vn(e))))&&this.parent&&this.parent.updateDurationAndTakeovers(),this}revert(e=!0){return super.revert(e),Bh(this)}},Hh=(i,e)=>xi.editor?xi.editor.addAnimation(i,e):new Fc(i,e).init();var bm=ie.vista,w1=11;function Em(i){let e=new Map(to.map((f,d)=>[f,P("button.dock-vista",{onclick:()=>i.cambiaVista(f),title:`${bm[f]} (${d+1})`},ct(f,22),P("span",null,bm[f]))])),t=On("path",{class:"dock-linea"}),n=On("path",{class:"dock-pieno"}),r=[0,1,2,3].map(()=>On("stop")),s=On("svg",{class:"dock-segnale","aria-hidden":"true"},On("defs",null,On("linearGradient",{id:"dock-luce",gradientUnits:"userSpaceOnUse",x1:0,y1:0,y2:0},r)),n,t),a=P("nav.dock.vetro",{"aria-label":ie.viste},s,[...e.values()]),o={da:0,a:0},l=null,c=null;function u(){let f=a.clientWidth,d=5.5,v=a.clientHeight-6.5,{da:x,a:p}=o;if(!f)return;let m=`C${x+1} ${v} ${x} ${d-4} ${x+7} ${d-3}S${x+13} ${d+1.6} ${x+20} ${d}`,_=`L${p-14} ${d}C${p-3} ${d} ${p-6} ${v+4} ${p+2} ${v+2.6}S${p+9} ${v-1} ${p+16} ${v}`;t.setAttribute("d",`M8 ${v}L${Math.max(8,x-w1)} ${v}${m}${_}L${Math.max(f-8,p+16)} ${v}`),n.setAttribute("d",`M${x-2} ${v}${m}${_}Z`),s.setAttribute("viewBox",`0 0 ${f} ${a.clientHeight}`),s.querySelector("linearGradient").setAttribute("x2",f),[[0,.1],[Math.max(0,x-24)/f,.3],[(x+p)/2/f,1],[Math.min(f,p+30)/f,.3]].forEach(([S,A],g)=>{r[g].setAttribute("offset",S),r[g].setAttribute("stop-color","#5FE3C8"),r[g].setAttribute("stop-opacity",A)})}function h(f){for(let[m,_]of e)_.classList.toggle("attiva",m===f),m===f?_.setAttribute("aria-current","page"):_.removeAttribute("aria-current");let d=e.get(f),v={da:d.offsetLeft+1,a:d.offsetLeft+d.offsetWidth-1},x=l===null||i.calma()||document.hidden,p=d.offsetLeft>o.da;if(l=f,c?.pause(),x)return c=null,Object.assign(o,v),u();c=Hh(o,{da:{to:v.da,duration:p?620:380},a:{to:v.a,duration:p?380:620},ease:"outExpo",onUpdate:u,onComplete:u})}return new ResizeObserver(()=>{if(l===null)return;let f=l;l=null,h(f)}).observe(a),{nodo:a,mostra:h,arriva(){c?.complete()},sposta(f){a.style.setProperty("--dx",Math.round(f)+"px")},nascosta:f=>e.get(f).hidden,entraIn(f){a.classList.remove("stretta","minima");for(let d of["stretta","minima"])a.offsetWidth>f&&a.classList.add(d)},conMondo(f){for(let d of["foto","tempo"])e.has(d)&&(e.get(d).hidden=!f)}}}function mo(i,e,t){let n=P("img",{src:i.interoSrc(e),alt:t,width:e.w,height:e.h,decoding:"async",draggable:"false"});return e.mini&&(n.style.backgroundImage=`url(${e.mini})`,n.addEventListener("error",()=>{n.src!==e.mini&&(n.src=e.mini)},{once:!0})),n}function wm(i){let{m:e}=i;function t(n,r,s){let a=r,o=P("figure.foto-intera-quadro"),l=P("span.foto-intera-conto"),c=P("div.foto-intera-strip"),u=x=>{a=(x+n.length)%n.length,d()},h=P("div.velo.foto-intera",{role:"dialog","aria-modal":"true","aria-label":s,tabindex:-1,onclick:x=>{(x.target===h||x.target===o)&&v.chiudi()},onkeydown:x=>{n.length>1&&(x.key==="ArrowRight"||x.key==="ArrowLeft")&&u(a+(x.key==="ArrowRight"?1:-1))}},P("header",null,P("strong",null,s),l,P("button.tasto",{onclick:()=>v.chiudi(),"aria-label":ie.chiudi},ct("chiudi"))),o,n.length>1&&c,n.length>1&&[P("button.tasto.foto-intera-prima",{onclick:()=>u(a-1),"aria-label":ie.immaginePrima},ct("indietro")),P("button.tasto.foto-intera-dopo",{onclick:()=>u(a+1),"aria-label":ie.immagineDopo},ct("avanti"))]),f=n.map((x,p)=>P("button",{onclick:()=>u(p),"aria-label":ie.immagine(p+1)},P("img",{src:x.mini||e.interoSrc(x),alt:""})));c.append(...f);function d(){vi(o,mo(e,n[a],s)),l.textContent=n.length>1?ie.diQuanti(a+1,n.length):"",f.forEach((x,p)=>x.classList.toggle("presente",p===a))}d();let v=i.piani.apri(h)}return{apri:t}}var Cm=i=>{let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0},C1=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Rm=[i=>{let e=2+i()*3,t=e*3.1;return n=>.5+.33*Math.sin(n*e*6.283)+.1*Math.sin(n*t*6.283)},i=>{let e=.16+i()*.12,t=26+i()*14;return n=>n<.16?.12:.12+.62*(1-Math.exp(-e*t*(n-.16))*Math.cos(t*(n-.16)*1.4))},i=>{let e=4+Math.floor(i()*4);return t=>t*e%1<.5?.16:.82},i=>{let e=3+Math.floor(i()*3);return t=>.14+.7*(t*e%1)},()=>i=>i*11%1<.12+.76*Math.abs(Math.sin(i*4.4))?.82:.16,i=>{let e=.3+i()*.35;return t=>.5+.42*Math.exp(-(((t-e)/.13)**2))*Math.sin(t*150)},i=>{let e=.5;return()=>e+=(i()-.5)*.17+(.5-e)*.08},i=>{let e=.4+i()*.2;return t=>t<.12?.14:t<e?.14+(t-.12)/(e-.12)*.62:.76+.13*Math.exp(-(t-e)*13)*Math.cos((t-e)*55)}];function Pm(i,e=400,t=72){let n=C1(Cm(i)),r=Rm[Cm(i+"x")%Rm.length](n),s="";for(let a=0;a<=e;a+=1)s+=`${a?"L":"M"}${a} ${((1-r(a/e))*(t-6)+3).toFixed(1)}`;return On("svg",{viewBox:`0 0 ${e} ${t}`,class:"traccia",preserveAspectRatio:"none","aria-hidden":"true"},On("path",{d:s,class:"traccia-alone"}),On("path",{d:s,class:"traccia-linea"}))}var Vh=12,R1=5;function Dm(i,e){let{m:t}=i,n=e.reduce((u,[,h])=>u+h.length,0),r=new Set,s=e.length===1?10:n<=Vh?Vh:R1,a=P("div.elementi"),o="",l=(u,h)=>P("a.voce-elemento",{href:mn({vista:"mappa",scelta:{tipo:"elemento",id:u.id}}),"data-ref":"elemento/"+u.id},P("span.nome",null,h.length?ea(u.nome,h):u.nome),u.cosa&&P("span.testo",null,h.length?ea(u.cosa,h):u.cosa));function c(){let u=no(o),h=v=>{let x=Tn(v.nome+" "+(v.cosa||""));return u.every(p=>x.includes(p))},f=0,d=e.map(([v,x])=>{let p=u.length?x.filter(h):x;if(!p.length)return null;f+=p.length;let m=r.has(v)?p:p.slice(0,p.length<=s+2?s+2:s),_=p.length-m.length;return P("div.gruppo",{"data-tipo":v},P("h4",null,t.nomeTipo(v,p.length),P("span.conto",null,Yt(p.length))),m.map(S=>l(S,u)),_>0&&P("button.altri",{onclick:()=>{r.add(v),c(),a.querySelector(`[data-tipo="${v}"]`).children[m.length+1]?.focus({preventScroll:!0})}},_===1?ie.lUltimo:ie.gliAltri(_)))});vi(a,f?d:P("p.niente",null,ie.niente(o.trim())))}return c(),[n>Vh&&P("input.filtro",{type:"search",placeholder:ie.filtraTra(n),"aria-label":ie.filtraElementi,spellcheck:"false",oninput:u=>{o=u.target.value,c()}}),a]}function Im(i){let{m:e}=i,{D:t}=e,n=[],r=-1,s=null,a=null,o=P("button.tasto",{onclick:()=>i.scegli(n[r-1],{fuoco:!0}),"aria-label":ie.schedaPrima,title:ie.schedaPrima},ct("indietro")),l=P("button.tasto",{onclick:()=>i.scegli(n[r+1],{fuoco:!0}),"aria-label":ie.schedaDopo,title:ie.schedaDopo},ct("avanti")),c=P("div.briciola"),u=P("div.scheda-corpo",{onscroll:()=>f.classList.toggle("scorsa",u.scrollTop>74)}),h=P("button.maniglia",{"aria-label":ie.maniglia}),f=P("article.scheda.vetro",{"aria-label":ie.scheda,hidden:!0},h,P("header.scheda-testa",null,o,l,c,P("button.tasto",{onclick:d,"aria-label":ie.chiudiScheda,title:ie.chiudiEsc},ct("chiudi"))),u);C();function d(){i.vai({scelta:null,percorso:i.stato().scelta?i.stato().percorso:null})}let v=(w,...G)=>P("a.legame",{href:mn({vista:io(w,"mappa"),scelta:w}),"data-ref":`${w.tipo}/${w.id}`,colore:e.areaDi(w)?.colore},...G),x=w=>{let G=e.areaDi(w);return v({tipo:"area",id:G.id},P("i.luce"),P("span",null,G.nome))},p=(w,G)=>[P("h2",{tabindex:-1},w),G],m=(w,G,...k)=>P("section",null,P("h3",null,w,G?P("span.conto",null,Yt(G)):null),...k),_=w=>v({tipo:"funzione",id:w.id},P("i.luce"),P("span.nome",null,w.nome),P("span.conto",null,w.nuova?P("i.anello",{title:e.uscita(w)}):null,P("span.quante",null,e.quantiElementi(w.id)?Yt(e.quantiElementi(w.id)):""))),S=w=>e.uscita(w)&&P(w.nuova?"span.arrivo":"span",null,w.nuova&&P("i.anello"),e.uscita(w));function A(w){if(!w.foto.length)return P("div.scheda-traccia",null,Pm(w.id));let G=k=>i.immagine.apri(w.foto,k,w.nome);return P("div.scheda-foto",null,P("button.quadro",{onclick:()=>G(0),"aria-label":ie.ingrandisci},mo(e,w.foto[0],w.nome),P("span.lente",null,ct("ingrandisci",18))),w.foto.length>1&&P("div.miniature",null,w.foto.slice(1).map((k,N)=>P("button",{onclick:()=>G(N+1),"aria-label":ie.immagine(N+2)},P("img",{src:k.mini||e.interoSrc(k),alt:"",draggable:"false"})))))}let g=w=>P("nav.passi",{"aria-label":ie.percorso},P("button.tasto",{onclick:()=>i.passo(-1),"aria-label":ie.passoPrima},ct("indietro")),M(w,w.passi.indexOf(s.id)>=0?ie.diQuanti(w.passi.indexOf(s.id)+1,w.passi.length):""),P("button.tasto",{onclick:()=>i.passo(1),disabled:w.passi.at(-1)===s.id,"aria-label":ie.passoDopo},ct("avanti"))),M=(w,G)=>P("a",{href:mn({vista:"mappa",percorso:w.id}),onclick:k=>{k.preventDefault(),i.vai({scelta:null})}},P("span",null,w.nome),P("b",null,G)),y={titolo:p,legame:v,sezione:m,rigaFunzione:_},b={funzione(w){let G=e.gruppi.get(w.id),k=w.legami.map(N=>e.funzioni.get(N)).filter(Boolean);return[p(w.nome),P("p.fatti",null,P("span",null,$s[w.licenza]||w.licenza),S(w)),P("p.cosa",null,w.cosa),A(w),(w.dove||w.limiti)&&P("dl",null,w.dove&&[P("dt",null,ie.dove),P("dd",null,w.dove)],w.limiti&&[P("dt",null,ie.daSapere),P("dd",null,w.limiti)]),G.length>0&&m(ie.contiene,e.quantiElementi(w.id),Dm(i,G),P("button.pulsante",{onclick:()=>i.vai({vista:"elenco"})},ct("elenco",18),ie.leggiTutto)),k.length>0&&m(ie.insieme,0,P("div.righe",null,k.map(_))),!1,w.capitoli.length>0&&m(ie.guida,0,P("ul.capitoli",null,w.capitoli.map(([N,B])=>P("li",null,P("b",null,N),B.length>0&&P("span",null,B.join(" \xB7 "))))))]},area(w){let G=e.funzioniDi.get(w.id),k=G.reduce((N,B)=>N+e.quantiElementi(B.id),0);return[p(w.nome),P("p.fatti",null,P("span",null,ie.funzioni(G.length)),P("span",null,ie.elementi(k))),P("div.righe.larghe",null,G.map(N=>P("div",null,_(N),P("p",null,I(N.cosa))))),G.some(N=>!N.interna)&&P("button.pulsante",{onclick:()=>i.presentazione.scegli({tipo:"area",id:w.id})},ct("presenta",18),ie.presentaArea)]},elemento(w){let G=e.funzioni.get(w.funzione),k=e.gruppi.get(G.id).find(([V])=>V===w.tipo)[1],N=k.indexOf(w),B=(V,D,W)=>V?v({tipo:"elemento",id:V.id},ct(W),P("span.nome",null,V.nome)):P("span");return[p(w.nome),P("p.fatti",null,P("span",null,`${e.nomeTipo(w.tipo)} ${ie.diQuanti(N+1,k.length)}`),S(G)),w.cosa&&P("p.cosa",null,w.cosa),m(ie.faParte,0,P("div.righe.larghe",null,P("div",null,_(G),P("p",null,I(G.cosa))))),G.dove&&P("dl",null,P("dt",null,ie.dove),P("dd",null,G.dove)),k.length>1&&P("nav.vicini",{"aria-label":ie.vicini},B(k[N-1],"precedente","indietro"),B(k[N+1],"seguente","avanti"))]},percorso(w){return[p(w.nome),P("p.cosa",null,w.perche),P("ol.righe.passi-lista",null,w.passi.map((G,k)=>P("li",null,v({tipo:"funzione",id:G},P("span.passo",null,k+1),P("span.nome",null,e.funzioni.get(G).nome),e.funzioni.get(G).nuova&&P("i.anello",{title:e.uscita(e.funzioni.get(G))}))))),P("button.pulsante.forte",{onclick:()=>i.passo(1)},ie.comincia),P("button.pulsante",{onclick:()=>i.presentazione.scegli({tipo:"percorso",id:w.id})},ct("presenta",18),ie.presentaQuesto)]}},I=w=>/^.*?[.!?](?=\s|$)/.exec(w)?.[0]||w,L=w=>({funzione:e.funzioni,area:e.aree,elemento:e.elementi,percorso:e.percorsi})[w.tipo]?.get(w.id)||w.id;function U(w){let G={percorso:ie.percorso,area:ie.area}[w.tipo],k=w.tipo==="funzione"?e.funzioni.get(w.id).nome:w.tipo==="elemento"?e.elementi.get(w.id).nome:null;return[P(k?"span.dove.cede":"span.dove",null,G||x(w)),k&&P("span.poi",null,k)]}function H(w,G){let k=w.vista==="elenco"?null:w.scelta||w.percorso&&{tipo:"percorso",id:w.percorso}||w.vista==="prove"&&{tipo:"riassunto",id:""}||null;if(Or(k,s)&&w.percorso===a)return;if(s=k,a=w.percorso,w.vista==="elenco")return void(f.hidden=!0);if(f.classList.toggle("breve",k?.tipo==="riassunto"),!k){f.classList.remove("dentro"),f.hidden=!0;return}z(k);let N=a&&k.tipo!=="percorso"&&e.percorsi.get(a);ja(f,e.areaDi(k)?.colore||"#5FE3C8"),vi(c,U(k)),vi(u,P("div.scheda-dentro",null,N&&g(N),b[k.tipo](L(k)))),u.scrollTop=0,f.classList.remove("scorsa"),f.hidden&&(f.hidden=!1,f.classList.add("dentro")),G&&u.querySelector("h2")?.focus({preventScroll:!0})}function z(w){w.tipo!=="riassunto"&&!Or(w,n[r])&&(Or(w,n[r-1])?r--:Or(w,n[r+1])?r++:(n.splice(r+1,1/0,w),r=n.length-1)),o.disabled=r<=0,l.disabled=r>=n.length-1,f.classList.toggle("sola",n.length<2)}function C(){let w=null;h.addEventListener("pointerdown",k=>{w={y:k.clientY,a:f.offsetHeight},h.setPointerCapture(k.pointerId),f.classList.add("tirata")}),h.addEventListener("pointermove",k=>{w&&(f.style.height=Math.max(90,w.a+w.y-k.clientY)+"px")});let G=k=>{if(!w)return;let N=w.y-k.clientY;w=null,f.classList.remove("tirata"),f.style.height="",Math.abs(N)<6||N>60?f.classList.toggle("intera",N>60||!f.classList.contains("intera")):N<-60&&(f.classList.contains("intera")?f.classList.remove("intera"):d()),i.disponi()};h.addEventListener("pointerup",G),h.addEventListener("pointercancel",G),h.addEventListener("keydown",k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),f.classList.toggle("intera"),i.disponi())})}return{nodo:f,mostra:H,aperta:()=>!f.hidden,altezza:()=>pr()?f.offsetHeight:0}}var Lm=ie.gruppi;function Um(i){let{m:e}=i,t=null,n=null,r=[],s=-1,a=P("input",{type:"text",placeholder:ie.cosaCerchi,role:"combobox","aria-expanded":"true","aria-controls":"palette-lista","aria-label":ie.Cerca,autocomplete:"off",spellcheck:"false",enterkeyhint:"go",oninput:u,onkeydown:x}),o=P("div.palette-lista",{id:"palette-lista",role:"listbox"}),l=P("footer"),c=P("div.velo.palette",{onclick:_=>{_.target===c&&m()}},P("section.palette-foglio.vetro",{role:"dialog","aria-modal":"true","aria-label":ie.Cerca},P("div.palette-campo",null,ct("cerca",22),a,P("button.tasto",{onclick:m,"aria-label":ie.chiudi},ct("chiudi"))),o,l));function u(){let _=a.value,{risultati:S,totale:A,chieste:g,inParte:M}=_.trim()?t.cerca(_):h(),y=new Map;for(let b of S)y.has(b.ref.tipo)||y.set(b.ref.tipo,[]),y.get(b.ref.tipo).push(b);r=[],vi(o,[...y].map(([b,I])=>P("div",{role:"group","aria-label":Lm[b]},P("h3",null,Lm[b]),I.map(L=>f(L,g)))),!S.length&&P("p.niente",null,ie.niente(_.trim()))),vi(l,!S.length||!_.trim()?"":P("span",null,(A>S.length?ie.primeDi(S.length,A):ie.voci(A))+(M?ie.inParte:"")),P("span.tasti",null,P("kbd",null,"\u2191"),P("kbd",null,"\u2193"),ie.perScegliere,P("kbd",null,ie.invio),ie.perAprire)),o.scrollTop=0,v(r.length?0:-1)}let h=()=>({chieste:[],totale:0,risultati:[...e.percorsi.values()].map(_=>({ref:{tipo:"percorso",id:_.id},nome:_.nome,testo:_.perche,accanto:ie.passi(_.passi.length)}))});function f(_,S){let A=r.length,g=_.colore||"#647D79",M=_.testo&&d(_.testo,S),y=P("a.palette-riga",{id:"palette-"+A,role:"option",href:"#","data-ref":`${_.ref.tipo}/${_.ref.id}`,colore:g,tabindex:-1,onpointermove:()=>v(A,!1)},P("i.luce"),P("span.palette-nome",null,ea(_.nome,S)),M&&P("span.palette-testo",null,ea(M,S)),P("span.palette-accanto",null,_.accanto));return r.push(y),y}function d(_,S){let A=_.toLowerCase(),g=Math.min(...S.map(M=>A.indexOf(M)).filter(M=>M>=0));return Number.isFinite(g)&&g>26?"\u2026 "+_.slice(_.lastIndexOf(" ",_.lastIndexOf(" ",g-1)-1)+1):_}function v(_,S=!0){if(!(s===_&&r[_]?.classList.contains("attiva"))){if(r.forEach((A,g)=>{A.classList.toggle("attiva",g===_),A.setAttribute("aria-selected",String(g===_))}),s=_,_<0)return a.removeAttribute("aria-activedescendant");a.setAttribute("aria-activedescendant",r[_].id),S&&r[_].scrollIntoView({block:"nearest"})}}function x(_){let S={ArrowDown:1,ArrowUp:-1}[_.key];S&&r.length?(_.preventDefault(),v((s+S+r.length)%r.length)):_.key==="Enter"&&r[s]&&(_.preventDefault(),r[s].click())}function p(){if(n)return a.select();t||=wp(e),a.value="",u(),n=i.piani.apri(c,{esci:m,fuoco:a})}function m(){n?.chiudi(),n=null}return{apri:p,chiudi:m}}function Bm(i,e){let{m:t}=i,n=new Set,r=g=>t.conTipo.get(g),s=t.tipi.filter(r),a=[...s].sort((g,M)=>r(M)-r(g)),o=new Map(s.map(g=>[g,[]])),l=(g,M,...y)=>{let b=P(g,{"aria-pressed":"false",onclick:()=>x(M)},...y,P("span.nome",null,t.nomeTipo(M,2)),P("span.conto",null,Yt(r(M))));return o.get(M).push(b),b},c=[...s].sort((g,M)=>t.nomeTipo(g,2).localeCompare(t.nomeTipo(M,2),Fr?"en":"it")),u=P("div.tipi-foglio",{hidden:!0,role:"group","aria-label":ie.tipi},c.map(g=>l("button.tipo",g,P("i.casella",null,ct("spunta",12))))),h=P("div.scelte",{role:"group","aria-label":ie.mostraSolo},a.map(g=>l("button.scelta",g))),f=P("button.togli",{onclick:()=>{p(),e()},hidden:!0},ie.togli),d=P("button.scelta.tipi-apri",{"aria-expanded":"false",onclick:()=>S(u.hidden)},ie.tuttiITipi(Yt(s.length)),ct("giu",14)),v=P("div.tipi",null,f,h,d);function x(g){n.has(g)?n.delete(g):n.add(g),m(),e()}function p(){n.clear(),m()}function m(){for(let[g,M]of o)for(let y of M)y.setAttribute("aria-pressed",String(n.has(g)));f.hidden=!n.size,_()}function _(){let g=a.map(I=>o.get(I)[1]),M=h.firstChild.offsetTop;for(let I of g)I.classList.remove("davanti");if(!h.offsetWidth)return;let y=g.map(I=>I.offsetTop>M+4);g.forEach((I,L)=>I.classList.toggle("davanti",y[L]&&I.getAttribute("aria-pressed")==="true"));for(let I of g)I.classList.remove("fuori");let b=Math.min(...g.map(I=>I.offsetTop));for(let I of g)I.classList.toggle("fuori",I.offsetTop>b+4)}function S(g){u.hidden=!g,d.setAttribute("aria-expanded",String(g)),g&&u.querySelector("button").focus({preventScroll:!0})}function A(){if(u.hidden)return!1;let g=u.contains(document.activeElement);return S(!1),g&&d.focus({preventScroll:!0}),!0}return new ResizeObserver(_).observe(h),addEventListener("pointerdown",g=>{!u.hidden&&!u.contains(g.target)&&!d.contains(g.target)&&S(!1)}),{scelti:n,riga:v,foglio:u,azzera:p,chiudi:A,misura:_}}function Nm(i){let{m:e}=i,{D:t}=e,n=null,r=null,s,a,o,l,c,u,h,f="",d=null,v=null;function x(){a=[],o=[],l=[];let z=t.aree.map(C=>{let w=e.funzioniDi.get(C.id).map(V=>m(V,C)),G=P("span.conto"),k=P("section.zona",{colore:C.colore,id:"elenco-"+C.id},P("h2",null,P("i.luce"),C.nome,G),w.map(V=>V.nodo)),N,B=P("button",{colore:C.colore,onclick:()=>g(k)},P("i.luce"),P("span.nome",null,C.nome),N=P("span.conto"));return l.push({nodo:k,conta:G,conto:N,voce:B,blocchi:w}),k});c=P("span.elenco-conto"),u=P("div.niente",{hidden:!0}),h=Bm(i,_),s=P("div.finestra-corpo",{onscroll:M,tabindex:0,"aria-label":ie.elenco},P("div.foglio",null,z,u,P("p.fine",null,t.sito.legale))),r=P("section.finestra.elenco",{role:"dialog","aria-modal":"true","aria-label":ie.elencoIntero,tabindex:-1},P("header.finestra-testa",null,P("h1",{"data-stampato":ie.stampato},ie.elenco),c,P("input.filtro",{type:"search",placeholder:ie.filtraElenco,"aria-label":ie.filtraElenco,spellcheck:"false",oninput:$a(C=>{f=C.target.value,_()},90)}),P("button.tasto",{onclick:()=>print(),title:ie.stampaTutto,"aria-label":ie.stampa},ct("stampa")),P("button.tasto",{onclick:i.esciDallElenco,"aria-label":ie.chiudi,title:ie.chiudiEsc},ct("chiudi")),h.riga,h.foglio),P("nav.elenco-aree",{"aria-label":ie.aree},l.map(C=>C.voce)),s),_()}let p=z=>{let C=P("a.voce",{href:mn({vista:"mappa",scelta:{tipo:"elemento",id:z.id}}),"data-ref":"elemento/"+z.id},P("span.n",null,Yt(e.numeri.get("elemento/"+z.id))),P("span.nome",null,z.nome),P("span.testo",null,z.cosa||""));return a.push({riga:C,tipo:z.tipo,testo:Tn(z.nome+" "+(z.cosa||""))}),a.at(-1)};function m(z){let C=e.gruppi.get(z.id).map(([V,D])=>{let W=D.map(p),X=P("h4",null,e.nomeTipo(V,D.length));return{titolo:X,voci:W,nodo:P("div.gruppo",null,X,W.map(Z=>Z.riga))}}),w=e.quantiElementi(z.id),G=P("a.funzione",{href:mn({vista:"mappa",scelta:{tipo:"funzione",id:z.id}}),"data-ref":"funzione/"+z.id},P("span.n",null,Yt(e.numeri.get("funzione/"+z.id))),P("h3",null,z.nome),P("span.fatti",null,P("span",null,$s[z.licenza]||z.licenza),e.uscita(z)&&P(z.nuova?"span.arrivo":"span",null,z.nuova&&P("i.anello"),e.uscita(z)))),k=P("p.cosa",null,z.cosa),B={nodo:P("article.blocco",{id:"elenco-f-"+z.id,stile:`contain-intrinsic-size: auto ${130+C.length*46+w*34}px`},G,k,C.map(V=>V.nodo)),cosa:k,gruppi:C,testo:Tn(z.nome+" "+z.cosa)};return o.push(B),B}function _(){let z=no(f),C=k=>z.every(N=>k.includes(N)),w=h.scelti.size>0,G=0;for(let k of l){let N=0;for(let B of k.blocchi){let V=C(B.testo),D=0;for(let X of B.gruppi){let Z=0;for(let oe of X.voci){let he=(!w||h.scelti.has(oe.tipo))&&(!z.length||C(oe.testo));oe.riga.hidden===he&&(oe.riga.hidden=!he),Z+=he}X.nodo.hidden=!Z,D+=Z}let W=V&&!w;B.nodo.hidden=!(D||W),B.cosa.hidden=w&&!V,N+=D+W}k.nodo.hidden=!N,k.voce.disabled=!N,k.conta.textContent=k.conto.textContent=Yt(N),G+=N}vi(c,P("b",null,Yt(G)),G===e.totale?[ie.inTutto,P("span.largo",null,ie.dallaPrima)]:(G===1?ie.voceSola:ie.inTutto)+ie.suTutte(e.totale)),u.hidden=G>0,G||vi(u,P("p",null,f&&w?ie.nienteTipi(f.trim()):ie.niente(f.trim())),P("button.pulsante",{onclick:S},ie.mostraTutto)),A(z),s.scrollTop&&(z.length||w)&&(s.scrollTop=0),M()}function S(){h.azzera(),f="",r.querySelector(".filtro").value="",_(),s.focus({preventScroll:!0})}function A(z){if(!globalThis.CSS?.highlights||!globalThis.Highlight||(CSS.highlights.delete("trovato"),!z.length||z.every(w=>w.length<2)))return;let C=[];for(let w of s.querySelectorAll(".voce:not([hidden]) .nome, .voce:not([hidden]) .testo, .blocco:not([hidden]) h3, .blocco:not([hidden]) > .cosa")){if(C.length>1500)break;let G=w.firstChild;if(!G)continue;let k=Tn(G.data);if(k.length===G.data.length)for(let N of z)for(let B=k.indexOf(N);B>=0;B=k.indexOf(N,B+N.length)){let V=new Range;V.setStart(G,B),V.setEnd(G,B+N.length),C.push(V)}}CSS.highlights.set("trovato",new Highlight(...C))}function g(z,C=0){let w=()=>{s.scrollTop+=z.getBoundingClientRect().top-s.getBoundingClientRect().top-C};w(),w(),clearTimeout(d),d=setTimeout(w,60)}function M(){let z=s.getBoundingClientRect().top+90,C=null;for(let w of l)!w.nodo.hidden&&(C===null||w.nodo.getBoundingClientRect().top<z)&&(C=w);for(let w of l)w.voce.classList.toggle("presente",w===C)&&w.voce.parentNode?.scrollWidth>w.voce.parentNode?.clientWidth&&(w.voce.parentNode.scrollLeft=w.voce.offsetLeft-20)}let y=z=>z?z.tipo==="elemento"?r.querySelector(`[data-ref="${CSS.escape("elemento/"+z.id)}"]`):r.querySelector("#"+CSS.escape((z.tipo==="funzione"?"elenco-f-":"elenco-")+z.id)):null,b=z=>z.getBoundingClientRect().top-s.getBoundingClientRect().top,I=z=>z.offsetHeight>0&&b(z)>50&&b(z)<s.clientHeight-40;function L(z){let C=y(z);if(!C||!I(C)){let w=s.getBoundingClientRect();C=null;for(let G=110;!C&&G<260;G+=20)C=document.elementsFromPoint(w.left+200,w.top+G).map(k=>k.closest(".voce, .blocco")).find(Boolean)}v=C&&s.scrollTop>0?{riga:C,margine:b(C)}:null}function U(z,C){if(z===!!n)return;if(!z){L(C),h.chiudi(),n.chiudi(),n=null,clearTimeout(d),i.mondo()?.pausa(!1);return}r||x(),n=i.piani.apri(r,{esci:()=>h.chiudi()||i.esciDallElenco(),fuoco:s,copre:!0}),h.misura(),setTimeout(()=>{n&&i.mondo()?.pausa(!0)},450);let w=y(C);v?.riga.isConnected&&!v.riga.hidden&&g(v.riga,v.margine),r.querySelectorAll(".cercata").forEach(G=>G.classList.remove("cercata")),w&&(w.classList.add("cercata"),I(w)||g(w,C.tipo==="area"?0:C.tipo==="funzione"?58:200)),M()}let H=!1;return addEventListener("beforeprint",()=>{i.piani.alto()?.nodo.classList.contains("tabella")||(r||x(),n||(i.piani.apri(r,{copre:!0}),H=!0))}),addEventListener("afterprint",()=>{H&&i.piani.alto().chiudi(),H=!1}),{mostra:U}}var P1=9e3,D1=2600;function Fm(i){let{m:e}=i,{D:t}=e,n=null,r=null,s=[],a=-1,o=null,l=null,c="",u=(N,B)=>{let V=e.funzioni.get(N);return!0},h=({tipo:N,id:B})=>N==="area"?e.funzioniDi.get(B).map(V=>V.id):N==="percorso"?e.percorsi.get(B).passi:t.funzioni.map(V=>V.id),f=(N,B)=>h(N).filter(V=>u(V,B)),d=N=>{let B=e.areaDi(N);return B&&e.funzioniDi.get(B.id).some(V=>!V.interna)?{tipo:"area",id:B.id}:null};function v(N=null){let B=i.stato();N||=B.percorso?{tipo:"percorso",id:B.percorso}:d(B.scelta)||{tipo:"tutto",id:""};let V=f(N,!1).length===0,D=P("input",{type:"checkbox",onchange:()=>{V=D.checked,Z()}});D.checked=V;let W=P("div.da-presentare"),X=(ve,ue,ze)=>{let lt=f(ve,V).length;return P("button",{colore:ze,disabled:!lt,"aria-current":ve.tipo===N.tipo&&ve.id===N.id?"true":null,onclick:()=>{he.chiudi(),x(ve,V)}},ze&&P("i.luce"),P("span.nome",null,ue),P("span.conto",null,Yt(lt)))},Z=()=>vi(W,P("div.tutto",null,X({tipo:"tutto",id:""},ie.tutto,"#5FE3C8")),P("div",null,P("h3",null,ie.unArea),t.aree.filter(ve=>e.funzioniDi.get(ve.id).some(ue=>!ue.interna)).map(ve=>X({tipo:"area",id:ve.id},ve.nome,ve.colore))),P("div",null,P("h3",null,ie.unPercorso),[...e.percorsi.values()].map(ve=>X({tipo:"percorso",id:ve.id},ve.nome))));Z();let oe=P("div.velo",{onclick:ve=>{ve.target===oe&&he.chiudi()}},P("section.finestrella.vetro",{role:"dialog","aria-modal":"true","aria-label":ie.presentazione,tabindex:-1},P("header",null,P("h2",null,ie.chePresentare),P("button.tasto",{onclick:()=>he.chiudi(),"aria-label":ie.chiudi},ct("chiudi"))),P("div.finestrella-corpo",null,W),!1)),he=i.piani.apri(oe,{fuoco:oe.querySelector("[aria-current]")||oe.firstChild})}async function x(N,B){document.documentElement.requestFullscreen&&!document.fullscreenElement&&document.documentElement.requestFullscreen().catch(()=>{}),i.vai({presenta:{...N,arrivo:B,passo:0}})}let p=P("div.presenta-scena"),m=P("i"),_=P("span.conto"),S=P("button.tasto",{onclick:()=>z(!o)}),A=P("section.presenta",{role:"dialog","aria-modal":"true","aria-label":ie.presentazione,tabindex:-1,onkeydown:C,onpointermove:w,onpointerdown:w},p,P("div.presenta-comandi",null,P("button.tasto",{onclick:()=>H(-1),"aria-label":ie.indietro},ct("indietro")),S,P("button.tasto",{onclick:()=>H(1),"aria-label":ie.avanti},ct("avanti")),_,P("span.presenta-linea",{onclick:N=>{let B=N.currentTarget.getBoundingClientRect();U(Math.floor((N.clientX-B.left)/B.width*s.length))}},m),P("button.tasto",{onclick:G,"aria-label":ie.fine,title:ie.fineEsc},ct("chiudi")))),g=null;A.addEventListener("touchstart",N=>{g=N.touches[0].clientX},{passive:!0}),A.addEventListener("touchend",N=>{let B=N.changedTouches[0].clientX-g;Math.abs(B)>50&&H(B<0?1:-1)},{passive:!0});function M({tipo:N,id:B,arrivo:V}){let D=W=>W.map(X=>({funzione:e.funzioni.get(X)}));if(N==="percorso"){let W=e.percorsi.get(B),X=f({tipo:N,id:B},V);return[{titolo:W.nome,testo:W.perche,ids:X},...D(X)]}return t.aree.filter(W=>N==="tutto"||W.id===B).flatMap(W=>{let X=f({tipo:"area",id:W.id},V);return X.length?[{area:W,titolo:W.nome,testo:ie.funzioni(X.length),ids:X},...D(X)]:[]})}function y(N){let B=N.match(/.*?[.!?](?=\s|$)\s*/g)||[N];return(B[0].length>150?B[0]:B.slice(0,2).join("")).trim()}function b(N){if(!N.funzione)return P("div.lastra.apre",{colore:N.area?.colore||"#5FE3C8"},P("div.lastra-parole",null,P("h2",null,N.titolo),P("p",null,N.testo)));let B=N.funzione,V=e.aree.get(B.area);return P(B.foto.length?"div.lastra.con-foto":"div.lastra",{colore:V.colore},P("div.lastra-parole",null,P("span.lastra-area",null,P("i.luce"),V.nome),P("h2",null,B.nome),P("p",null,y(B.cosa)),P("span.fatti",null,P("span",null,$s[B.licenza]),B.nuova&&P("span.arrivo",null,P("i.anello"),e.uscita(B)))),B.foto.length>0&&P("figure",{stile:`--l:${B.foto[0].w};--a:${B.foto[0].h}`},mo(e,B.foto[0],B.nome)))}function I(N){if(!e.esiste(N)&&N.tipo!=="tutto")return G();let B=[N.tipo,N.id,N.arrivo].join("/");if(B!==c&&(c=B,s=M(N),a=-1),!s.length)return G();n=N,r||(r=i.piani.apri(A,{esci:G,copre:!0}),document.body.classList.add("in-presentazione"),z(!1),w(),i.mondo()?.vista("mappa"),i.mondo()?.percorso(null));let V=Math.min(Math.max(N.passo,0),s.length-1);if(V===a)return;p.style.setProperty("--verso",V<a?-1:1),a=V;for(let X of[...p.children])X.classList.add("va-via"),setTimeout(()=>X.remove(),420);let D=s[a];p.append(b(D)),_.textContent=ie.diQuanti(a+1,s.length),m.style.transform=`scaleX(${(a+1)/s.length})`,L(D);let W=s[a+1]?.funzione?.foto[0];W&&(new Image().src=e.interoSrc(W))}function L(N){let B=i.mondo();if(!B)return;let V=innerWidth,D=innerHeight,W=p.lastElementChild.querySelector(".lastra-parole").getBoundingClientRect().top;pr()?B.spazio({sinistra:0,destra:0,sopra:0,sotto:D*.55}):B.spazio(N.funzione?.foto.length?{sinistra:0,destra:V*.56,sopra:D*.04,sotto:D-Math.max(W-24,D*.3)}:{sinistra:V*.42,destra:0,sopra:0,sotto:D*.12}),N.funzione?B.guarda({tipo:"funzione",id:N.funzione.id}):N.area?B.guarda({tipo:"area",id:N.area.id}):(B.percorso(N.ids),B.guarda(null))}let U=N=>{N>=0&&N<s.length&&i.vai({presenta:{...n,passo:N}},{sostituisci:!0})};function H(N){if(N>0&&a===s.length-1)return z(!1);U(a+N),o&&z(!0)}function z(N){clearTimeout(o),o=N?setTimeout(()=>H(1),P1):null,vi(S,ct(N?"pausa":"via")),S.title=N?ie.ferma:ie.daSola,S.setAttribute("aria-label",S.title)}function C(N){let B={ArrowRight:()=>H(1),PageDown:()=>H(1),ArrowLeft:()=>H(-1),PageUp:()=>H(-1),Home:()=>U(0),End:()=>U(s.length-1)," ":()=>z(!o)}[N.key];B&&!(N.key===" "&&N.target.closest("button")&&N.target.matches(":focus-visible"))&&(N.preventDefault(),B())}function w(){A.classList.remove("riposa"),clearTimeout(l),l=setTimeout(()=>A.classList.add("riposa"),D1)}function G(){let N=s[a]?.funzione,B=s[a]?.area;i.vai({presenta:null,vista:"mappa",percorso:n?.tipo==="percorso"?n.id:null,scelta:N?{tipo:"funzione",id:N.id}:B?{tipo:"area",id:B.id}:null},{sostituisci:!0})}function k(){clearTimeout(o),clearTimeout(l),o=null,document.body.classList.remove("in-presentazione"),r?.chiudi(),r=null,a=-1,c="",p.replaceChildren(),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}return{scegli:v,mostra:I,nascondi:k}}function Om(i){let{m:e}=i,t=P("div.suggerimento.vetro",{"aria-hidden":"true"}),n=340,r=null,s=0,a=[0,0];function o(c){if(c.tipo==="area")return[e.aree.get(c.id).nome,ie.funzioni(e.funzioniDi.get(c.id).length)];if(c.tipo==="funzione"){let h=e.funzioni.get(c.id);return[h.nome,h.cosa,h.nuova&&e.uscita(h)]}if(c.tipo==="elemento"){let h=e.elementi.get(c.id);return[h.nome,h.cosa,e.nomeTipo(h.tipo)]}return[""]}function l(c,u){let[h,f,d]=o(c),v=e.areaDi(c);if(vi(t,!u&&P("strong",null,h),f&&P("span",null,f),d&&P("em",null,d)),!t.firstChild)return;ja(t,v?.colore||"#5FE3C8");let x=t.offsetWidth,p=t.offsetHeight,[m,_,S]=u?[u.x-9,u.y-10,u.y+u.h+10]:[a[0]+14,a[1]-16,a[1]+22];t.style.transform=`translate(${Math.round(Math.max(8,Math.min(m,innerWidth-x-8)))}px, ${Math.round(S+p>innerHeight-90?_-p:S)}px)`,t.classList.add("visibile")}return{nodo:t,mostra(c,u,h,f){let d=c&&f&&e.esiste(c)&&matchMedia("(hover: hover)").matches?c.tipo+"/"+c.id:null;a=[u,h],d!==r&&(r=d,clearTimeout(s),t.classList.remove("visibile"),d&&(s=setTimeout(()=>l(c,f()),n)))}}}var I1=5200;function zm({radice:i,dati:e,poco:t}){let n=Sp(e),r=P("div.sotto"),s=null,a=!1,o="mappa",l=_c("movimento")||e.sito.moto||null,c=yc("",n),u=null;i.append(r);let h={m:n,vai:S,scegli:g,accendi:I,filtra:L,disponi:U,piani:Ap(i,r,()=>M()),calma:z,cambiaMoto:C,stato:()=>c,conMondo:()=>!!s,mondo:()=>s};h.immagine=wm(h),h.palette=Um(h),h.presentazione=Fm(h);let f=Cp(h),d=Rp(h),v=Em(h),x=Im(h),p=Nm(h),m={mostra(){}},_=Om(h);h.colonna=d,r.append(f.nodo,d.ombra,d.nodo,x.nodo,v.nodo),i.append(_.nodo);function S(D,{sostituisci:W=!1,fuoco:X=!1}={}){let Z={...c,...D};Z.vista!=="elenco"&&(Z.vista=io(Z.scelta,Z.vista));let oe=mn(Z);oe!==location.hash&&A(oe,W),y(Z,X)}function A(D,W){try{history[W?"replaceState":"pushState"](null,"",D)}catch{location.hash=D}}function g(D,W){if(D?.tipo==="percorso")return S({percorso:c.percorso===D.id&&!c.scelta&&c.vista!=="elenco"?null:D.id,scelta:null,tabella:!1,vista:"mappa"},W);let X={scelta:D,tabella:!1};if(c.vista==="elenco"&&(X.vista=o),D&&c.percorso){let Z=D.tipo==="elemento"?n.elementi.get(D.id).funzione:D.id;n.percorsi.get(c.percorso).passi.includes(Z)||(X.percorso=null)}S(X,W)}let M=$a(()=>{for(let D of document.getAnimations())D.effect?.getComputedTiming().iterations!==1/0&&D.finish();v.arriva()},1e3);function y(D,W=!1){M();let X=c,Z=!!X.presenta&&!D.presenta;if(c=D,c.presenta)return p.mostra(!1),m.mostra(!1),k(),h.presentazione.mostra(c.presenta);Z&&h.presentazione.nascondi();let oe=o;if(c.vista!=="elenco"&&(o=c.vista),v.mostra(c.vista),d.mostra(c),x.mostra(c,W),p.mostra(c.vista==="elenco",c.scelta),m.mostra(c.vista==="prove"&&c.tabella),U(),c.vista==="elenco"&&k(),!s)return;(Z||o!==oe)&&s.vista(o),(Z||c.percorso!==X.percorso)&&s.percorso(c.percorso?n.percorsi.get(c.percorso).passi:null);let he=!Or(X.scelta,c.scelta)||c.scelta&&o!==oe;c.vista!=="elenco"&&(Z||he||c.percorso!==X.percorso&&!c.scelta)&&s.guarda(c.scelta)}let b={sopra(D,W,X,Z){_.mostra(Or(D,c.scelta)?null:D,W,X,Z),d.illumina(n.areaDi(D)?.id)},scelto(D){_.mostra(null),D?g(D):(c.scelta||c.percorso)&&S({scelta:null,percorso:null})},vista(){},pronto:G,qualita(D){i.classList.toggle("leggera",D==="bassa"),i.classList.toggle("media",D==="media")}};function I(D){s&&!c.presenta&&s.accendi(D&&D.tipo!=="percorso"?D:null)}function L(D){u=D,s?.filtro(u)}function U(){if(c.presenta)return;let D=pr(),W=x.aperta(),X=D?0:d.larghezza()+16,Z=W&&!D?x.nodo.offsetWidth+16:0;if(v.entraIn(D?innerWidth:innerWidth-X-Z-24),v.sposta(D?0:H(X,Z)),!s)return;let oe=f.nodo.offsetHeight,he=v.nodo.offsetHeight+24;s.spazio(D?{sinistra:0,destra:0,sopra:oe,sotto:W?innerHeight-x.nodo.offsetTop:he}:{sinistra:X,destra:Z,sopra:oe,sotto:he})}function H(D,W){let X=v.nodo.offsetWidth/2,Z=innerWidth/2,oe=D+16+X,he=innerWidth-W-16-X;return oe>he?(oe+he)/2-Z:Math.min(Math.max(Z,oe),he)-Z}function z(){return l==="no"||l===null&&t.matches}function C(){l=z()?"si":"no",xc("movimento",l),w()}function w(){document.documentElement.classList.toggle("calma",z()),f.mostraMoto(z()),s?.calmo(z())}function G(){s?.stato().inizio?setTimeout(G,120):k()}function k(){a||(a=!0,i.classList.add("pronta"),M(),U())}function N(D){s=D,document.body.classList.toggle("senza-mondo",!s),v.conMondo(!!s),s?(s.calmo(z()),setTimeout(k,I1)):(r.append(B()),k()),y(yc(location.hash,n))}let B=()=>P("div.avviso-scena",null,P("h2",null,ie.senzaScena),P("p",null,ie.senzaScenaPoi),P("button.pulsante.forte",{onclick:()=>S({vista:"elenco"})},ie.apriElenco)),V=D=>{let W=D.target.closest?.("[data-ref]");if(!W)return null;let X=W.dataset.ref.indexOf("/");return{tipo:W.dataset.ref.slice(0,X),id:W.dataset.ref.slice(X+1)}};return i.addEventListener("click",D=>{let W=V(D);!W||D.ctrlKey||D.metaKey||D.shiftKey||(D.preventDefault(),h.palette.chiudi(),pr()&&d.cassetto(!1),g(W,{fuoco:!D.target.closest(".colonna")}))}),i.addEventListener("pointerover",D=>{D.pointerType==="mouse"&&I(V(D))}),i.addEventListener("pointerleave",()=>I(null)),i.addEventListener("focusin",D=>{D.target.matches(":focus-visible")&&I(V(D))}),addEventListener("keydown",D=>{let W=D.target.matches?.("input, textarea, select"),X=h.piani.alto(),Z=D.key;if((D.ctrlKey||D.metaKey)&&Z.toLowerCase()==="k")return D.preventDefault(),h.palette.apri();if(Z==="Escape")return W&&D.target.value&&!D.target.closest(".palette")?void 0:X?(D.preventDefault(),X.esci()):d.cassettoAperto()?d.cassetto(!1):c.scelta?g(null):c.percorso?S({percorso:null}):void 0;if(!(W||D.ctrlKey||D.metaKey||D.altKey)){if(Z==="/")return D.preventDefault(),h.palette.apri();if(!X)if(/^[1-5]$/.test(Z)){let oe=to[Z-1];oe&&!v.nascosta(oe)&&h.cambiaVista(oe)}else Z==="p"?h.presentazione.scegli():Z==="f"?f.schermoIntero():c.percorso&&(Z==="ArrowRight"||Z==="ArrowLeft")&&!D.target.closest?.(".scheda-foto")&&h.passo(Z==="ArrowRight"?1:-1)}}),addEventListener("popstate",()=>{h.palette.chiudi(),h.piani.chiudiPiccoli(),y(yc(location.hash,n))}),addEventListener("resize",$a(()=>{d.misura(),U()},80)),t.addEventListener("change",w),h.cambiaVista=D=>{if(D==="elenco")return S({vista:D,tabella:!1});let W=io(c.scelta,D)===D;S({vista:D,tabella:!1,percorso:D==="mappa"?c.percorso:null,scelta:W?c.scelta:null})},w(),h.passo=D=>{let{passi:W}=n.percorsi.get(c.percorso),X=W.indexOf(c.scelta?.id),Z=W[X+D];Z?g({tipo:"funzione",id:Z}):X>=0&&D<0&&S({scelta:null})},h.esciDallElenco=()=>S({vista:o,tabella:!1}),{su:b,collega:N,app:h}}function km(i){let e=window.D,t=matchMedia("(prefers-reduced-motion: reduce)"),n=zm({radice:document.getElementById("ui"),dati:e,poco:t}),r=null;try{r=i({canvas:document.getElementById("scena"),etichette:document.getElementById("etichette"),dati:e,su:n.su})}catch(s){console.info("Scena 3D non disponibile:",s?.message||s)}n.collega(r),document.documentElement.classList.add("viva"),setTimeout(()=>document.getElementById("apre")?.remove(),900),window.scena={mondo:r,interfaccia:n}}km(vp);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

postprocessing/build/index.js:
  (**
   * postprocessing v6.39.6 build Sun Nov 01 2026
   * https://github.com/pmndrs/postprocessing
   * Copyright 2015-2026 Raoul van Rüschen
   * @license Zlib
   *)

animejs/dist/modules/core/consts.js:
animejs/dist/modules/core/globals.js:
animejs/dist/modules/core/helpers.js:
animejs/dist/modules/core/transforms.js:
animejs/dist/modules/core/colors.js:
animejs/dist/modules/core/units.js:
animejs/dist/modules/core/values.js:
animejs/dist/modules/core/render.js:
animejs/dist/modules/core/targets.js:
animejs/dist/modules/core/styles.js:
animejs/dist/modules/core/clock.js:
  (**
   * Anime.js - core - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/adapters/registry.js:
  (**
   * Anime.js - adapters - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/animation/additive.js:
animejs/dist/modules/animation/composition.js:
animejs/dist/modules/animation/animation.js:
  (**
   * Anime.js - animation - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/engine/engine.js:
  (**
   * Anime.js - engine - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/timer/timer.js:
  (**
   * Anime.js - timer - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/easings/none.js:
animejs/dist/modules/easings/eases/parser.js:
  (**
   * Anime.js - easings - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/index.js:
  (**
   * Anime.js - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)
*/
