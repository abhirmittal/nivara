var Qi=1;var es=3;var ti=0,ni=1,ii=2,si=3,ri=4,ai=5,oi=6,li=7,ts=0,ns=1,is=2;var Si=1,bi=2,wi=3,Ti=4,Ai=5,Ei=6,Ri=7;var Ci=300;var ss=302;var ci=1e3,fn=1001,hi=1002;var rs=1006;var as=1008;var os=1009;var ls=1023;var mn=2300,An=2301,wn=2302,ui=2303,di=2400,fi=2401,pi=2402;var Pi="",gt="srgb",mi="srgb-linear",gi="linear",Tn="srgb";var pn=2e3,_i=2001;var Us={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Us.Float16Array=Float16Array);function Os(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function xi(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var ki={},En=null;function cs(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function tt(...r){r=cs(r);let e="THREE."+r.shift();if(En)En("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Ye(...r){r=cs(r);let e="THREE."+r.shift();if(En)En("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Dt(...r){let e=r.join(" ");e in ki||(ki[e]=!0,tt(...r))}var Bs={[ti]:ti,[ii]:oi,[ri]:ri,[si]:ai,[ni]:ni,[oi]:ii,[li]:li,[ai]:si},gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let a=0,o=i.length;a<o;a++)i[a].call(this,e);e.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qo=Math.PI/180,ks=180/Math.PI;function Ii(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[r&255]+Qe[r>>8&255]+Qe[r>>16&255]+Qe[r>>24&255]+"-"+Qe[e&255]+Qe[e>>8&255]+"-"+Qe[e>>16&15|64]+Qe[e>>24&255]+"-"+Qe[t&63|128]+Qe[t>>8&255]+"-"+Qe[t>>16&255]+Qe[t>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function Ae(r,e,t){return Math.max(e,Math.min(t,r))}function zs(r,e){return(r%e+e)%e}function qn(r,e,t){return(1-t)*r+t*e}var Mt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ae(this.x,e.x,t.x),this.y=Ae(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ae(this.x,e,t),this.y=Ae(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ae(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*i+e.x,this.y=a*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,o,l){let s=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],d=a[o+0],m=a[o+1],f=a[o+2],p=a[o+3];if(u!==p||s!==d||h!==m||c!==f){let b=s*d+h*m+c*f+u*p;b<0&&(d=-d,m=-m,f=-f,p=-p,b=-b);let S=1-l;if(b<.9995){let I=Math.acos(b),q=Math.sin(I);S=Math.sin(S*I)/q,l=Math.sin(l*I)/q,s=s*S+d*l,h=h*S+m*l,c=c*S+f*l,u=u*S+p*l}else{s=s*S+d*l,h=h*S+m*l,c=c*S+f*l,u=u*S+p*l;let I=1/Math.sqrt(s*s+h*h+c*c+u*u);s*=I,h*=I,c*=I,u*=I}}e[t]=s,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,a,o){let l=n[i],s=n[i+1],h=n[i+2],c=n[i+3],u=a[o],d=a[o+1],m=a[o+2],f=a[o+3];return e[t]=l*f+c*u+s*m-h*d,e[t+1]=s*f+c*d+h*u-l*m,e[t+2]=h*f+c*m+l*d-s*u,e[t+3]=c*f-l*u-s*d-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,a=e._z,o=e._order,l=Math.cos,s=Math.sin,h=l(n/2),c=l(i/2),u=l(a/2),d=s(n/2),m=s(i/2),f=s(a/2);switch(o){case"XYZ":this._x=d*c*u+h*m*f,this._y=h*m*u-d*c*f,this._z=h*c*f+d*m*u,this._w=h*c*u-d*m*f;break;case"YXZ":this._x=d*c*u+h*m*f,this._y=h*m*u-d*c*f,this._z=h*c*f-d*m*u,this._w=h*c*u+d*m*f;break;case"ZXY":this._x=d*c*u-h*m*f,this._y=h*m*u+d*c*f,this._z=h*c*f+d*m*u,this._w=h*c*u-d*m*f;break;case"ZYX":this._x=d*c*u-h*m*f,this._y=h*m*u+d*c*f,this._z=h*c*f-d*m*u,this._w=h*c*u+d*m*f;break;case"YZX":this._x=d*c*u+h*m*f,this._y=h*m*u+d*c*f,this._z=h*c*f-d*m*u,this._w=h*c*u-d*m*f;break;case"XZY":this._x=d*c*u-h*m*f,this._y=h*m*u-d*c*f,this._z=h*c*f+d*m*u,this._w=h*c*u+d*m*f;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],a=t[8],o=t[1],l=t[5],s=t[9],h=t[2],c=t[6],u=t[10],d=n+l+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(c-s)*m,this._y=(a-h)*m,this._z=(o-i)*m}else if(n>l&&n>u){let m=2*Math.sqrt(1+n-l-u);this._w=(c-s)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(a+h)/m}else if(l>u){let m=2*Math.sqrt(1+l-n-u);this._w=(a-h)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(s+c)/m}else{let m=2*Math.sqrt(1+u-n-l);this._w=(o-i)/m,this._x=(a+h)/m,this._y=(s+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ae(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,a=e._z,o=e._w,l=t._x,s=t._y,h=t._z,c=t._w;return this._x=n*c+o*l+i*h-a*s,this._y=i*c+o*s+a*l-n*h,this._z=a*c+o*h+n*s-i*l,this._w=o*c-n*l-i*s-a*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,a=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,a=-a,o=-o,l=-l);let s=1-t;if(l<.9995){let h=Math.acos(l),c=Math.sin(h);s=Math.sin(s*h)/c,t=Math.sin(t*h)/c,this._x=this._x*s+n*t,this._y=this._y*s+i*t,this._z=this._z*s+a*t,this._w=this._w*s+o*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+i*t,this._z=this._z*s+a*t,this._w=this._w*s+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ze=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,a=e.x,o=e.y,l=e.z,s=e.w,h=2*(o*i-l*n),c=2*(l*t-a*i),u=2*(a*n-o*t);return this.x=t+s*h+o*u-l*c,this.y=n+s*c+l*h-a*u,this.z=i+s*u+a*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ae(this.x,e.x,t.x),this.y=Ae(this.y,e.y,t.y),this.z=Ae(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ae(this.x,e,t),this.y=Ae(this.y,e,t),this.z=Ae(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,a=e.z,o=t.x,l=t.y,s=t.z;return this.x=i*s-a*l,this.y=a*o-n*s,this.z=n*l-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yn.copy(this).projectOnVector(e),this.sub(Yn)}reflect(e){return this.sub(Yn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ae(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yn=new ze,zi=new ke,ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,a,o,l,s,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,o,l,s,h)}set(e,t,n,i,a,o,l,s,h){let c=this.elements;return c[0]=e,c[1]=i,c[2]=l,c[3]=t,c[4]=a,c[5]=s,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,o=n[0],l=n[3],s=n[6],h=n[1],c=n[4],u=n[7],d=n[2],m=n[5],f=n[8],p=i[0],b=i[3],S=i[6],I=i[1],q=i[4],M=i[7],_=i[2],w=i[5],F=i[8];return a[0]=o*p+l*I+s*_,a[3]=o*b+l*q+s*w,a[6]=o*S+l*M+s*F,a[1]=h*p+c*I+u*_,a[4]=h*b+c*q+u*w,a[7]=h*S+c*M+u*F,a[2]=d*p+m*I+f*_,a[5]=d*b+m*q+f*w,a[8]=d*S+m*M+f*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],o=e[4],l=e[5],s=e[6],h=e[7],c=e[8];return t*o*c-t*l*h-n*a*c+n*l*s+i*a*h-i*o*s}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],o=e[4],l=e[5],s=e[6],h=e[7],c=e[8],u=c*o-l*h,d=l*s-c*a,m=h*a-o*s,f=t*u+n*d+i*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/f;return e[0]=u*p,e[1]=(i*h-c*n)*p,e[2]=(l*n-i*o)*p,e[3]=d*p,e[4]=(c*t-i*s)*p,e[5]=(i*a-l*t)*p,e[6]=m*p,e[7]=(n*s-h*t)*p,e[8]=(o*t-n*a)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,o,l){let s=Math.cos(a),h=Math.sin(a);return this.set(n*s,n*h,-n*(s*o+h*l)+o+e,-i*h,i*s,-i*(-h*o+s*l)+l+t,0,0,1),this}scale(e,t){return Dt("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zn.makeScale(e,t)),this}rotate(e){return Dt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zn.makeRotation(-e)),this}translate(e,t){return Dt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zn=new ve,Vi=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gi=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vs(){let r={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(i,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===Tn&&(i.r=Ct(i.r),i.g=Ct(i.g),i.b=Ct(i.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tn&&(i.r=an(i.r),i.g=an(i.g),i.b=an(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pi?gi:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[mi]:{primaries:e,whitePoint:n,transfer:gi,toXYZ:Vi,fromXYZ:Gi,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:Tn,toXYZ:Vi,fromXYZ:Gi,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),r}var mt=Vs();function Ct(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function an(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var en,Rn=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{en===void 0&&(en=xi("canvas")),en.width=e.width,en.height=e.height;let i=en.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=en}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let o=0;o<a.length;o++)a[o]=Ct(a[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ct(t[n]/255)*255):t[n]=Ct(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gs=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gs++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let o=0,l=i.length;o<l;o++)i[o].isDataTexture?a.push(Jn(i[o].image)):a.push(Jn(i[o]))}else a=Jn(i);n.url=a}return t||(e.images[this.uuid]=n),n}};function Jn(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Rn.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Hs=0,$n=new ze,on=class r extends gn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=fn,i=fn,a=rs,o=as,l=ls,s=os,h=r.DEFAULT_ANISOTROPY,c=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hs++}),this.uuid=Ii(),this.name="",this.source=new Cn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=s,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($n).x}get height(){return this.source.getSize($n).y}get depth(){return this.source.getSize($n).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ci)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case hi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case hi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Ci;on.DEFAULT_ANISOTROPY=1;var vi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ae(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a,s=e.elements,h=s[0],c=s[4],u=s[8],d=s[1],m=s[5],f=s[9],p=s[2],b=s[6],S=s[10];if(Math.abs(c-d)<.01&&Math.abs(u-p)<.01&&Math.abs(f-b)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+p)<.1&&Math.abs(f+b)<.1&&Math.abs(h+m+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let q=(h+1)/2,M=(m+1)/2,_=(S+1)/2,w=(c+d)/4,F=(u+p)/4,te=(f+b)/4;return q>M&&q>_?q<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(q),i=w/n,a=F/n):M>_?M<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(M),n=w/i,a=te/i):_<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(_),n=F/a,i=te/a),this.set(n,i,a,t),this}let I=Math.sqrt((b-f)*(b-f)+(u-p)*(u-p)+(d-c)*(d-c));return Math.abs(I)<.001&&(I=1),this.x=(b-f)/I,this.y=(u-p)/I,this.z=(d-c)/I,this.w=Math.acos((h+m+S-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ae(this.x,e.x,t.x),this.y=Ae(this.y,e.y,t.y),this.z=Ae(this.z,e.z,t.z),this.w=Ae(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ae(this.x,e,t),this.y=Ae(this.y,e,t),this.z=Ae(this.z,e,t),this.w=Ae(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var St=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,a,o,l,s,h,c,u,d,m,f,p,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,o,l,s,h,c,u,d,m,f,p,b)}set(e,t,n,i,a,o,l,s,h,c,u,d,m,f,p,b){let S=this.elements;return S[0]=e,S[4]=t,S[8]=n,S[12]=i,S[1]=a,S[5]=o,S[9]=l,S[13]=s,S[2]=h,S[6]=c,S[10]=u,S[14]=d,S[3]=m,S[7]=f,S[11]=p,S[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/tn.setFromMatrixColumn(e,0).length(),a=1/tn.setFromMatrixColumn(e,1).length(),o=1/tn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,a=e.z,o=Math.cos(n),l=Math.sin(n),s=Math.cos(i),h=Math.sin(i),c=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=o*c,m=o*u,f=l*c,p=l*u;t[0]=s*c,t[4]=-s*u,t[8]=h,t[1]=m+f*h,t[5]=d-p*h,t[9]=-l*s,t[2]=p-d*h,t[6]=f+m*h,t[10]=o*s}else if(e.order==="YXZ"){let d=s*c,m=s*u,f=h*c,p=h*u;t[0]=d+p*l,t[4]=f*l-m,t[8]=o*h,t[1]=o*u,t[5]=o*c,t[9]=-l,t[2]=m*l-f,t[6]=p+d*l,t[10]=o*s}else if(e.order==="ZXY"){let d=s*c,m=s*u,f=h*c,p=h*u;t[0]=d-p*l,t[4]=-o*u,t[8]=f+m*l,t[1]=m+f*l,t[5]=o*c,t[9]=p-d*l,t[2]=-o*h,t[6]=l,t[10]=o*s}else if(e.order==="ZYX"){let d=o*c,m=o*u,f=l*c,p=l*u;t[0]=s*c,t[4]=f*h-m,t[8]=d*h+p,t[1]=s*u,t[5]=p*h+d,t[9]=m*h-f,t[2]=-h,t[6]=l*s,t[10]=o*s}else if(e.order==="YZX"){let d=o*s,m=o*h,f=l*s,p=l*h;t[0]=s*c,t[4]=p-d*u,t[8]=f*u+m,t[1]=u,t[5]=o*c,t[9]=-l*c,t[2]=-h*c,t[6]=m*u+f,t[10]=d-p*u}else if(e.order==="XZY"){let d=o*s,m=o*h,f=l*s,p=l*h;t[0]=s*c,t[4]=-u,t[8]=h*c,t[1]=d*u+p,t[5]=o*c,t[9]=m*u-f,t[2]=f*u-m,t[6]=l*c,t[10]=p*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ws,e,Xs)}lookAt(e,t,n){let i=this.elements;return dt.subVectors(e,t),dt.lengthSq()===0&&(dt.z=1),dt.normalize(),Lt.crossVectors(n,dt),Lt.lengthSq()===0&&(Math.abs(n.z)===1?dt.x+=1e-4:dt.z+=1e-4,dt.normalize(),Lt.crossVectors(n,dt)),Lt.normalize(),yn.crossVectors(dt,Lt),i[0]=Lt.x,i[4]=yn.x,i[8]=dt.x,i[1]=Lt.y,i[5]=yn.y,i[9]=dt.y,i[2]=Lt.z,i[6]=yn.z,i[10]=dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,o=n[0],l=n[4],s=n[8],h=n[12],c=n[1],u=n[5],d=n[9],m=n[13],f=n[2],p=n[6],b=n[10],S=n[14],I=n[3],q=n[7],M=n[11],_=n[15],w=i[0],F=i[4],te=i[8],he=i[12],A=i[1],B=i[5],O=i[9],pe=i[13],ye=i[2],ie=i[6],W=i[10],xe=i[14],He=i[3],Ne=i[7],Ge=i[11],We=i[15];return a[0]=o*w+l*A+s*ye+h*He,a[4]=o*F+l*B+s*ie+h*Ne,a[8]=o*te+l*O+s*W+h*Ge,a[12]=o*he+l*pe+s*xe+h*We,a[1]=c*w+u*A+d*ye+m*He,a[5]=c*F+u*B+d*ie+m*Ne,a[9]=c*te+u*O+d*W+m*Ge,a[13]=c*he+u*pe+d*xe+m*We,a[2]=f*w+p*A+b*ye+S*He,a[6]=f*F+p*B+b*ie+S*Ne,a[10]=f*te+p*O+b*W+S*Ge,a[14]=f*he+p*pe+b*xe+S*We,a[3]=I*w+q*A+M*ye+_*He,a[7]=I*F+q*B+M*ie+_*Ne,a[11]=I*te+q*O+M*W+_*Ge,a[15]=I*he+q*pe+M*xe+_*We,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],o=e[1],l=e[5],s=e[9],h=e[13],c=e[2],u=e[6],d=e[10],m=e[14],f=e[3],p=e[7],b=e[11],S=e[15],I=s*m-h*d,q=l*m-h*u,M=l*d-s*u,_=o*m-h*c,w=o*d-s*c,F=o*u-l*c;return t*(p*I-b*q+S*M)-n*(f*I-b*_+S*w)+i*(f*q-p*_+S*F)-a*(f*M-p*w+b*F)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[1],o=e[5],l=e[9],s=e[2],h=e[6],c=e[10];return t*(o*c-l*h)-n*(a*c-l*s)+i*(a*h-o*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],o=e[4],l=e[5],s=e[6],h=e[7],c=e[8],u=e[9],d=e[10],m=e[11],f=e[12],p=e[13],b=e[14],S=e[15],I=t*l-n*o,q=t*s-i*o,M=t*h-a*o,_=n*s-i*l,w=n*h-a*l,F=i*h-a*s,te=c*p-u*f,he=c*b-d*f,A=c*S-m*f,B=u*b-d*p,O=u*S-m*p,pe=d*S-m*b,ye=I*pe-q*O+M*B+_*A-w*he+F*te;if(ye===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/ye;return e[0]=(l*pe-s*O+h*B)*ie,e[1]=(i*O-n*pe-a*B)*ie,e[2]=(p*F-b*w+S*_)*ie,e[3]=(d*w-u*F-m*_)*ie,e[4]=(s*A-o*pe-h*he)*ie,e[5]=(t*pe-i*A+a*he)*ie,e[6]=(b*M-f*F-S*q)*ie,e[7]=(c*F-d*M+m*q)*ie,e[8]=(o*O-l*A+h*te)*ie,e[9]=(n*A-t*O-a*te)*ie,e[10]=(f*w-p*M+S*I)*ie,e[11]=(u*M-c*w-m*I)*ie,e[12]=(l*he-o*B-s*te)*ie,e[13]=(t*B-n*he+i*te)*ie,e[14]=(p*q-f*_-b*I)*ie,e[15]=(c*_-u*q+d*I)*ie,this}scale(e){let t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),a=1-n,o=e.x,l=e.y,s=e.z,h=a*o,c=a*l;return this.set(h*o+n,h*l-i*s,h*s+i*l,0,h*l+i*s,c*l+n,c*s-i*o,0,h*s-i*l,c*s+i*o,a*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,o){return this.set(1,n,a,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,a=t._x,o=t._y,l=t._z,s=t._w,h=a+a,c=o+o,u=l+l,d=a*h,m=a*c,f=a*u,p=o*c,b=o*u,S=l*u,I=s*h,q=s*c,M=s*u,_=n.x,w=n.y,F=n.z;return i[0]=(1-(p+S))*_,i[1]=(m+M)*_,i[2]=(f-q)*_,i[3]=0,i[4]=(m-M)*w,i[5]=(1-(d+S))*w,i[6]=(b+I)*w,i[7]=0,i[8]=(f+q)*F,i[9]=(b-I)*F,i[10]=(1-(d+p))*F,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let o=tn.set(i[0],i[1],i[2]).length(),l=tn.set(i[4],i[5],i[6]).length(),s=tn.set(i[8],i[9],i[10]).length();a<0&&(o=-o),vt.copy(this);let h=1/o,c=1/l,u=1/s;return vt.elements[0]*=h,vt.elements[1]*=h,vt.elements[2]*=h,vt.elements[4]*=c,vt.elements[5]*=c,vt.elements[6]*=c,vt.elements[8]*=u,vt.elements[9]*=u,vt.elements[10]*=u,t.setFromRotationMatrix(vt),n.x=o,n.y=l,n.z=s,this}makePerspective(e,t,n,i,a,o,l=pn,s=!1){let h=this.elements,c=2*a/(t-e),u=2*a/(n-i),d=(t+e)/(t-e),m=(n+i)/(n-i),f,p;if(s)f=a/(o-a),p=o*a/(o-a);else if(l===pn)f=-(o+a)/(o-a),p=-2*o*a/(o-a);else if(l===_i)f=-o/(o-a),p=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=p,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,i,a,o,l=pn,s=!1){let h=this.elements,c=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),m=-(n+i)/(n-i),f,p;if(s)f=1/(o-a),p=o/(o-a);else if(l===pn)f=-2/(o-a),p=-(o+a)/(o-a);else if(l===_i)f=-1/(o-a),p=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=f,h[14]=p,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tn=new ze,vt=new St,Ws=new ze(0,0,0),Xs=new ze(1,1,1),Lt=new ze,yn=new ze,dt=new ze,Hi=new St,Wi=new ke,Xt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,a=i[0],o=i[4],l=i[8],s=i[1],h=i[5],c=i[9],u=i[2],d=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(s,h)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(s,a));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(s,a)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ae(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-c,m),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wi.setFromEuler(this),this.setFromQuaternion(Wi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xt.DEFAULT_ORDER="XYZ";var Pn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qs=0,Xi=new ze,nn=new ke,Rt=new St,Mn=new ze,dn=new ze,Ys=new ze,Zs=new ke,qi=new ze(1,0,0),Yi=new ze(0,1,0),Zi=new ze(0,0,1),Ji={type:"added"},Js={type:"removed"},sn={type:"childadded",child:null},Kn={type:"childremoved",child:null},jn=!0,Qn=!0,qt=class r extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qs++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new ze,t=new Xt,n=new ke,i=new ze(1,1,1);function a(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new St},normalMatrix:{value:new ve}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=jn,this.matrixWorldAutoUpdate=Qn,this.matrixWorldNeedsUpdate=!1,this.layers=new Pn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.multiply(nn),this}rotateOnWorldAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.premultiply(nn),this}rotateX(e){return this.rotateOnAxis(qi,e)}rotateY(e){return this.rotateOnAxis(Yi,e)}rotateZ(e){return this.rotateOnAxis(Zi,e)}translateOnAxis(e,t){return Xi.copy(e).applyQuaternion(this.quaternion),this.position.add(Xi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qi,e)}translateY(e){return this.translateOnAxis(Yi,e)}translateZ(e){return this.translateOnAxis(Zi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mn.copy(e):Mn.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),dn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rt.lookAt(dn,Mn,this.up):Rt.lookAt(Mn,dn,this.up),this.quaternion.setFromRotationMatrix(Rt),i&&(Rt.extractRotation(i.matrixWorld),nn.setFromRotationMatrix(Rt),this.quaternion.premultiply(nn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ji),sn.child=e,this.dispatchEvent(sn),sn.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Js),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ji),sn.child=e,this.dispatchEvent(sn),sn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dn,e,Ys),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dn,Zs,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*i,a[13]+=n-a[1]*t-a[5]*n-a[9]*i,a[14]+=i-a[2]*t-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let o=0,l=a.length;o<l;o++)a[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(l,s){return l[s.uuid]===void 0&&(l[s.uuid]=s.toJSON(e)),s.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let s=l.shapes;if(Array.isArray(s))for(let h=0,c=s.length;h<c;h++){let u=s[h];a(e.shapes,u)}else a(e.shapes,s)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let s=0,h=this.material.length;s<h;s++)l.push(a(e.materials,this.material[s]));i.material=l}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let s=this.animations[l];i.animations.push(a(e.animations,s))}}if(t){let l=o(e.geometries),s=o(e.materials),h=o(e.textures),c=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),f=o(e.nodes);l.length>0&&(n.geometries=l),s.length>0&&(n.materials=s),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(l){let s=[];for(let h in l){let c=l[h];delete c.metadata,s.push(c)}return s}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Dt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Dt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qn=e}};qt.DEFAULT_UP=new ze(0,1,0);var hs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yt={h:0,s:0,l:0},Wt={h:0,s:0,l:0};function ei(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=zs(e,1),t=Ae(t,0,1),n=Ae(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=ei(o,a,e+1/3),this.g=ei(o,a,e),this.b=ei(o,a,e-1/3)}return mt.colorSpaceToWorking(this,i),this}setStyle(e,t=gt){function n(a){a!==void 0&&parseFloat(a)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,o=i[1],l=i[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=hs[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ct(e.r),this.g=Ct(e.g),this.b=Ct(e.b),this}copyLinearToSRGB(e){return this.r=an(e.r),this.g=an(e.g),this.b=an(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return mt.workingToColorSpace(et.copy(this),e),Math.round(Ae(et.r*255,0,255))*65536+Math.round(Ae(et.g*255,0,255))*256+Math.round(Ae(et.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(et.copy(this),t);let n=et.r,i=et.g,a=et.b,o=Math.max(n,i,a),l=Math.min(n,i,a),s,h,c=(l+o)/2;if(l===o)s=0,h=0;else{let u=o-l;switch(h=c<=.5?u/(o+l):u/(2-o-l),o){case n:s=(i-a)/u+(i<a?6:0);break;case i:s=(a-n)/u+2;break;case a:s=(n-i)/u+4;break}s/=6}return e.h=s,e.s=h,e.l=c,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(et.copy(this),t),e.r=et.r,e.g=et.g,e.b=et.b,e}getStyle(e=gt){mt.workingToColorSpace(et.copy(this),e);let t=et.r,n=et.g,i=et.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(yt),this.setHSL(yt.h+e,yt.s+t,yt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yt),e.getHSL(Wt),yt.s===0&&(yt.h=Wt.h),Wt.s===0&&(Wt.h=yt.h);let n=qn(yt.h,Wt.h,t),i=qn(yt.s,Wt.s,t),a=qn(yt.l,Wt.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},et=new Ze;Ze.NAMES=hs;function us(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if($i(i))i.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if($i(i[0])){let a=[];for(let o=0,l=i.length;o<l;o++)a[o]=i[o].clone();e[t][n]=a}else e[t][n]=i.slice();else e[t][n]=i}}return e}function it(r){let e={};for(let t=0;t<r.length;t++){let n=us(r[t]);for(let i in n)e[i]=n[i]}return e}function $i(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function rn(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Sn(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Nt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],a=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(a=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(n=2,a=l);for(let s=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===s)break;if(i=a,a=t[--n-1],e>=a)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let o=0;o!==i;++o)t[o]=n[a+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},In=class extends Nt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:di,endingEnd:di}}intervalChanged_(e,t,n){let i=this.parameterPositions,a=e-2,o=e+1,l=i[a],s=i[o];if(l===void 0)switch(this.getSettings_().endingStart){case fi:a=e,l=2*t-n;break;case pi:a=i.length-2,l=t+i[a]-i[a+1];break;default:a=e,l=n}if(s===void 0)switch(this.getSettings_().endingEnd){case fi:o=e,s=2*n-t;break;case pi:o=1,s=n+i[1]-i[0];break;default:o=e-1,s=t}let h=(n-t)*.5,c=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(s-n),this._offsetPrev=a*c,this._offsetNext=o*c}interpolate_(e,t,n,i){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,s=e*l,h=s-l,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,f=(n-t)/(i-t),p=f*f,b=p*f,S=-d*b+2*d*p-d*f,I=(1+d)*b+(-1.5-2*d)*p+(-.5+d)*f+1,q=(-1-m)*b+(1.5+m)*p+.5*f,M=m*b-m*p;for(let _=0;_!==l;++_)a[_]=S*o[c+_]+I*o[h+_]+q*o[s+_]+M*o[u+_];return a}},Ln=class extends Nt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,s=e*l,h=s-l,c=(n-t)/(i-t),u=1-c;for(let d=0;d!==l;++d)a[d]=o[h+d]*u+o[s+d]*c;return a}},Dn=class extends Nt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class extends Nt{interpolate_(e,t,n,i){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,s=e*l,h=s-l,c=this.inTangents,u=this.outTangents;if(!c||!u){let f=(n-t)/(i-t),p=1-f;for(let b=0;b!==l;++b)a[b]=o[h+b]*p+o[s+b]*f;return a}let d=l*2,m=e-1;for(let f=0;f!==l;++f){let p=o[h+f],b=o[s+f],S=m*d+f*2,I=u[S],q=u[S+1],M=e*d+f*2,_=c[M],w=c[M+1],F=Ks(n,t,I,_,i);a[f]=ds(F,p,q,w,b)}return a}};function ds(r,e,t,n,i){let a=1-r;return a*a*a*e+3*a*a*r*t+3*a*r*r*n+r*r*r*i}function $s(r,e,t,n,i){let a=1-r;return 3*a*a*(t-e)+6*a*r*(n-t)+3*r*r*(i-n)}function Ks(r,e,t,n,i){let a=(r-e)/(i-e);for(let o=0;o<8;o++){let l=ds(a,e,t,n,i)-r;if(Math.abs(l)<1e-10)break;let s=$s(a,e,t,n,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-l/s))}return a}var ft=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rn(t,this.TimeBufferType),this.values=rn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rn(e.times,Array),values:rn(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Sn(e.settings)&&(n.settings={inTangents:rn(e.settings.inTangents,Array),outTangents:rn(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ln(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new In(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nn(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mn:t=this.InterpolantFactoryMethodDiscrete;break;case An:t=this.InterpolantFactoryMethodLinear;break;case wn:t=this.InterpolantFactoryMethodSmooth;break;case ui:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mn;case this.InterpolantFactoryMethodLinear:return An;case this.InterpolantFactoryMethodSmooth:return wn;case this.InterpolantFactoryMethodBezier:return ui}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Sn(this.settings)&&(Ki(this.settings.inTangents,e),Ki(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Sn(this.settings)&&(ji(this.settings.inTangents,e),ji(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,a=0,o=i-1;for(;a!==i&&n[a]<e;)++a;for(;o!==-1&&n[o]>t;)--o;if(++o,a!==0||o!==i){a>=o&&(o=Math.max(o,1),a=o-1);let l=this.getValueSize();this.times=n.slice(a,o),this.values=this.values.slice(a*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,a=n.length;a===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==a;l++){let s=n[l];if(typeof s=="number"&&isNaN(s)){Ye("KeyframeTrack: Time is not a valid number.",this,l,s),e=!1;break}if(o!==null&&o>s){Ye("KeyframeTrack: Out of order keys.",this,l,s,o),e=!1;break}o=s}if(i!==void 0&&Os(i))for(let l=0,s=i.length;l!==s;++l){let h=i[l];if(isNaN(h)){Ye("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wn,a=e.length-1,o=1;for(let l=1;l<a;++l){let s=!1,h=e[l],c=e[l+1];if(h!==c&&(l!==1||h!==e[0]))if(i)s=!0;else{let u=l*n,d=u-n,m=u+n;for(let f=0;f!==n;++f){let p=t[u+f];if(p!==t[d+f]||p!==t[m+f]){s=!0;break}}}if(s){if(l!==o){e[o]=e[l];let u=l*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++o}}if(a>0){e[o]=e[a];for(let l=a*n,s=o*n,h=0;h!==n;++h)t[s+h]=t[l+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Sn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ki(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function ji(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}ft.prototype.ValueTypeName="";ft.prototype.TimeBufferType=Float32Array;ft.prototype.ValueBufferType=Float32Array;ft.prototype.DefaultInterpolation=An;var Ft=class extends ft{constructor(e,t,n){super(e,t,n)}};Ft.prototype.ValueTypeName="bool";Ft.prototype.ValueBufferType=Array;Ft.prototype.DefaultInterpolation=mn;Ft.prototype.InterpolantFactoryMethodLinear=void 0;Ft.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends ft{constructor(e,t,n,i){super(e,t,n,i)}};Fn.prototype.ValueTypeName="color";var Un=class extends ft{constructor(e,t,n,i){super(e,t,n,i)}};Un.prototype.ValueTypeName="number";var On=class extends Nt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,o=this.sampleValues,l=this.valueSize,s=(n-t)/(i-t),h=e*l;for(let c=h+l;h!==c;h+=4)ke.slerpFlat(a,0,o,h-l,o,h,s);return a}},_n=class extends ft{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new On(this.times,this.values,this.getValueSize(),e)}};_n.prototype.ValueTypeName="quaternion";_n.prototype.InterpolantFactoryMethodSmooth=void 0;var Ut=class extends ft{constructor(e,t,n){super(e,t,n)}};Ut.prototype.ValueTypeName="string";Ut.prototype.ValueBufferType=Array;Ut.prototype.DefaultInterpolation=mn;Ut.prototype.InterpolantFactoryMethodLinear=void 0;Ut.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends ft{constructor(e,t,n,i){super(e,t,n,i)}};Bn.prototype.ValueTypeName="vector";var kn=class{constructor(e,t,n){let i=this,a=!1,o=0,l=0,s,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,a===!1&&i.onStart!==void 0&&i.onStart(c,o,l),a=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),s?s(c):c},this.setURLModifier=function(c){return s=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let m=h[u],f=h[u+1];if(m.global&&(m.lastIndex=0),m.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fs=new kn,zn=class{constructor(e){this.manager=e!==void 0?e:fs,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li="\\[\\]\\.:\\/",js=new RegExp("["+Li+"]","g"),Di="[^"+Li+"]",Qs="[^"+Li.replace("\\.","")+"]",er=/((?:WC+[\/:])*)/.source.replace("WC",Di),tr=/(WCOD+)?/.source.replace("WCOD",Qs),nr=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Di),ir=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Di),sr=new RegExp("^"+er+tr+nr+ir+"$"),rr=["material","materials","bones","map"],bn=["__proto__","constructor","prototype"],yi=class{constructor(e,t,n){let i=n||Ve.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ve=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(js,"")}static parseTrackName(e){let t=sr.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=n.nodeName.substring(i+1);rr.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let o=0;o<a.length;o++){let l=a[o];if(l.name===t||l.uuid===t)return l;let s=n(l.children);if(s)return s}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(bn.includes(n)||bn.includes(t.objectIndex)||bn.includes(i)||bn.includes(a)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[i];if(o===void 0){let h=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let s=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(o[a]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}s=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(s=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(s=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[s],this.setValue=this.SetterByBindingTypeAndVersioning[s][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=yi;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var el=new Float32Array(1);var Mi=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var ar=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,or=`#ifdef USE_ALPHAHASH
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
#endif`,lr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hr=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ur=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dr=`#ifdef USE_AOMAP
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
#endif`,fr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pr=`#ifdef USE_BATCHING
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
#endif`,mr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_r=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vr=`#ifdef USE_IRIDESCENCE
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
#endif`,yr=`#ifdef USE_BUMPMAP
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
#endif`,Mr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,br=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ar=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Er=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rr=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cr=`#define PI 3.141592653589793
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
} // validated`,Pr=`vec3 transformedNormal = objectNormal;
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
#endif`,Ir=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fr="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ur=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Or=`#ifdef USE_ENVMAP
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
#endif`,Br=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kr=`#ifdef USE_ENVMAP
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
#endif`,zr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vr=`#ifdef USE_ENVMAP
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
#endif`,Gr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qr=`#ifdef USE_GRADIENTMAP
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
}`,Yr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$r=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kr=`#ifdef USE_ANISOTROPY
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
#endif`,jr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ea=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ta=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,na=`PhysicalMaterial material;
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
#endif`,ia=`uniform sampler2D dfgLUT;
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
}`,sa=`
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
#endif`,ra=`#if defined( RE_IndirectDiffuse )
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
#endif`,aa=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oa=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,la=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ca=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ha=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ua=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,da=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fa=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ma=`#if defined( USE_POINTS_UV )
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
#endif`,ga=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_a=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xa=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,va=`#if defined( USE_MORPHCOLORS )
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
#endif`,ya=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ma=`#ifdef USE_MORPHTARGETS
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
#endif`,Sa=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ba=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wa=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ta=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Aa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ea=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ra=`#ifdef USE_NORMALMAP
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
#endif`,Ca=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pa=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ia=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,La=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Da=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Na=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fa=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ua=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Oa=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ba=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ka=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,za=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Va=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ga=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ha=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wa=`float getShadowMask() {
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
}`,Xa=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qa=`#ifdef USE_SKINNING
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
#endif`,Ya=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Za=`#ifdef USE_SKINNING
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
#endif`,Ja=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$a=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ka=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ja=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qa=`#ifdef USE_TRANSMISSION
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
#endif`,eo=`#ifdef USE_TRANSMISSION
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
#endif`,to=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,no=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,io=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,so=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ro=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ao=`uniform sampler2D t2D;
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
}`,oo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lo=`uniform float backgroundBlurriness;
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
}`,co=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ho=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uo=`#include <common>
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
}`,fo=`#if DEPTH_PACKING == 3200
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
}`,po=`#define DISTANCE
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
}`,mo=`#define DISTANCE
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
}`,go=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_o=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xo=`uniform float scale;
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
}`,vo=`uniform vec3 diffuse;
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
}`,yo=`#include <common>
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
}`,Mo=`uniform vec3 diffuse;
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
}`,So=`#define LAMBERT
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
}`,bo=`#define LAMBERT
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
}`,wo=`#define MATCAP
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
}`,To=`#define MATCAP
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
}`,Ao=`#define NORMAL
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
}`,Eo=`#define NORMAL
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
}`,Ro=`#define PHONG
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
}`,Co=`#define PHONG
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
}`,Po=`#define STANDARD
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
}`,Io=`#define STANDARD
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
}`,Lo=`#define TOON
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
}`,Do=`#define TOON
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
}`,No=`uniform float size;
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
}`,Fo=`uniform vec3 diffuse;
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
}`,Uo=`#include <common>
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
}`,Oo=`uniform vec3 color;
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
}`,Bo=`uniform float rotation;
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
}`,ko=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:ar,alphahash_pars_fragment:or,alphamap_fragment:lr,alphamap_pars_fragment:cr,alphatest_fragment:hr,alphatest_pars_fragment:ur,aomap_fragment:dr,aomap_pars_fragment:fr,batching_pars_vertex:pr,batching_vertex:mr,begin_vertex:gr,beginnormal_vertex:_r,bsdfs:xr,iridescence_fragment:vr,bumpmap_pars_fragment:yr,clipping_planes_fragment:Mr,clipping_planes_pars_fragment:Sr,clipping_planes_pars_vertex:br,clipping_planes_vertex:wr,color_fragment:Tr,color_pars_fragment:Ar,color_pars_vertex:Er,color_vertex:Rr,common:Cr,defaultnormal_vertex:Pr,displacementmap_pars_vertex:Ir,displacementmap_vertex:Lr,emissivemap_fragment:Dr,emissivemap_pars_fragment:Nr,colorspace_fragment:Fr,colorspace_pars_fragment:Ur,envmap_fragment:Or,envmap_common_pars_fragment:Br,envmap_pars_fragment:kr,envmap_pars_vertex:zr,envmap_physical_pars_fragment:Kr,envmap_vertex:Vr,fog_vertex:Gr,fog_pars_vertex:Hr,fog_fragment:Wr,fog_pars_fragment:Xr,gradientmap_pars_fragment:qr,lightmap_pars_fragment:Yr,lights_lambert_fragment:Zr,lights_lambert_pars_fragment:Jr,lights_pars_begin:$r,lights_toon_fragment:jr,lights_toon_pars_fragment:Qr,lights_phong_fragment:ea,lights_phong_pars_fragment:ta,lights_physical_fragment:na,lights_physical_pars_fragment:ia,lights_fragment_begin:sa,lights_fragment_maps:ra,lights_fragment_end:aa,lightprobes_pars_fragment:oa,logdepthbuf_fragment:la,logdepthbuf_pars_fragment:ca,logdepthbuf_pars_vertex:ha,logdepthbuf_vertex:ua,map_fragment:da,map_pars_fragment:fa,map_particle_fragment:pa,map_particle_pars_fragment:ma,metalnessmap_fragment:ga,metalnessmap_pars_fragment:_a,morphinstance_vertex:xa,morphcolor_vertex:va,morphnormal_vertex:ya,morphtarget_pars_vertex:Ma,morphtarget_vertex:Sa,normal_fragment_begin:ba,normal_fragment_maps:wa,normal_pars_fragment:Ta,normal_pars_vertex:Aa,normal_vertex:Ea,normalmap_pars_fragment:Ra,clearcoat_normal_fragment_begin:Ca,clearcoat_normal_fragment_maps:Pa,clearcoat_pars_fragment:Ia,iridescence_pars_fragment:La,opaque_fragment:Da,packing:Na,premultiplied_alpha_fragment:Fa,project_vertex:Ua,dithering_fragment:Oa,dithering_pars_fragment:Ba,roughnessmap_fragment:ka,roughnessmap_pars_fragment:za,shadowmap_pars_fragment:Va,shadowmap_pars_vertex:Ga,shadowmap_vertex:Ha,shadowmask_pars_fragment:Wa,skinbase_vertex:Xa,skinning_pars_vertex:qa,skinning_vertex:Ya,skinnormal_vertex:Za,specularmap_fragment:Ja,specularmap_pars_fragment:$a,tonemapping_fragment:Ka,tonemapping_pars_fragment:ja,transmission_fragment:Qa,transmission_pars_fragment:eo,uv_pars_fragment:to,uv_pars_vertex:no,uv_vertex:io,worldpos_vertex:so,background_vert:ro,background_frag:ao,backgroundCube_vert:oo,backgroundCube_frag:lo,cube_vert:co,cube_frag:ho,depth_vert:uo,depth_frag:fo,distance_vert:po,distance_frag:mo,equirect_vert:go,equirect_frag:_o,linedashed_vert:xo,linedashed_frag:vo,meshbasic_vert:yo,meshbasic_frag:Mo,meshlambert_vert:So,meshlambert_frag:bo,meshmatcap_vert:wo,meshmatcap_frag:To,meshnormal_vert:Ao,meshnormal_frag:Eo,meshphong_vert:Ro,meshphong_frag:Co,meshphysical_vert:Po,meshphysical_frag:Io,meshtoon_vert:Lo,meshtoon_frag:Do,points_vert:No,points_frag:Fo,shadow_vert:Uo,shadow_frag:Oo,sprite_vert:Bo,sprite_frag:ko};var G={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},ps={basic:{uniforms:it([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:it([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:it([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:it([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:it([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:it([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:it([G.points,G.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:it([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:it([G.common,G.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:it([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:it([G.sprite,G.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:it([G.common,G.displacementmap,{referencePosition:{value:new ze},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:it([G.lights,G.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};ps.physical={uniforms:it([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var zo=new ve;zo.set(-1,0,0,0,1,0,0,0,1);var Vp={[Si]:"LINEAR_TONE_MAPPING",[bi]:"REINHARD_TONE_MAPPING",[wi]:"CINEON_TONE_MAPPING",[Ti]:"ACES_FILMIC_TONE_MAPPING",[Ei]:"AGX_TONE_MAPPING",[Ri]:"NEUTRAL_TONE_MAPPING",[Ai]:"CUSTOM_TONE_MAPPING"};var Gp=new Float32Array(16),Hp=new Float32Array(9),Wp=new Float32Array(4);var Xp={[Si]:"Linear",[bi]:"Reinhard",[wi]:"Cineon",[Ti]:"ACESFilmic",[Ei]:"AgX",[Ri]:"Neutral",[Ai]:"Custom"};var qp={[Qi]:"SHADOWMAP_TYPE_PCF",[es]:"SHADOWMAP_TYPE_VSM"};var Yp={[ss]:"ENVMAP_MODE_REFRACTION"};var Zp={[ts]:"ENVMAP_BLENDING_MULTIPLY",[ns]:"ENVMAP_BLENDING_MIX",[is]:"ENVMAP_BLENDING_ADD"};var Vo=new ve;Vo.set(-1,0,0,0,1,0,0,0,1);var Jp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var ms=[["Bip01",-1,[0,.92329,0],[0,-.70711,0,.70711],[.01,.01,.01]],["Pelvis",0,[-0,1e-5,0],[.70711,.70711,-0,0],[1,1,1]],["Spine",1,[12.02631,-.16055,-2e-5],[-0,0,-.0109,.99994],[1,1,1]],["L Thigh",2,[-12.02692,-.10164,8.83685],[.04547,-.98888,-.13938,.02488],[1,1,1]],["L Calf",3,[42.60605,0,1e-5],[-0,-0,-55e-5,1],[1,1,1]],["L Foot",4,[40.04542,1e-5,-0],[.01478,-.0279,.04091,.99866],[1,1,1]],["L Toe0",5,[9.96946,13.37084,-1e-5],[-0,0,.70711,.70711],[1,1,1]],["R Thigh",2,[-12.02693,-.10159,-8.83684],[-.04547,.98888,-.13937,.02488],[1,1,1]],["R Calf",7,[42.60604,0,0],[0,0,-55e-5,1],[1,1,1]],["R Foot",8,[40.04541,0,-0],[-.01478,.0279,.04091,.99866],[1,1,1]],["R Toe0",9,[9.96946,13.37084,3e-5],[0,-0,.70711,.70711],[1,1,1]],["Spine1",2,[12.40818,-.0097,-0],[-0,0,-.04302,.99907],[1,1,1]],["Spine2",11,[12.19214,-.00985,0],[0,0,-.02614,.99966],[1,1,1]],["Neck",12,[17.1538,-2.70904,0],[0,-0,.1907,.98165],[1,1,1]],["Head",13,[7.03011,12e-5,-0],[-0,0,-.03249,.99947],[1,1,1]],["LCaninus",14,[5.79936,10.03615,2.81177],[.19062,-.17509,.65283,.71191],[1,1,1]],["LCheek",14,[7.86666,8.96022,3.95059],[.13257,-.13495,.69992,.68871],[1,1,1]],["LEye",14,[10.20783,7.02705,3.00003],[0,-0,.64503,.76416],[1,1,1]],["LEyeBlinkBottom",14,[9.6294,8.12185,3.25705],[.09613,-.0883,.6701,.7307],[1,1,1]],["LEyeBlinkTop",14,[11.01531,7.83323,3.18521],[.1019,-.10862,.56186,.81372],[1,1,1]],["LInnerEyebrow",14,[12.07119,8.78503,2.52209],[.06419,-.05896,.67331,.7342],[1,1,1]],["LMasseter",14,[4.25139,7.16638,5.46117],[.2582,-.28246,.6814,.62389],[1,1,1]],["LMouthCorner",14,[3.78947,9.94453,2.6451],[.15813,-.20155,.71463,.65091],[1,1,1]],["LOuterEyebrow",14,[11.6406,7.69714,4.70423],[.18039,-.18559,.656,.709],[1,1,1]],["LUpperlip",14,[4.66391,10.84474,1.36122],[.17033,-.17056,.68654,.68598],[1,1,1]],["MJaw",14,[3.05389,1.15098,0],[.0012,-.00426,.7641,.64508],[1,1,1]],["LMouthBottom",25,[10.33537,-2.43573,1.30728],[-.0383,-.21562,-.16943,.9609],[1,1,1]],["MBottomLip",25,[10.55407,-2.33331,-.08901],[-0,0,-.17365,.98481],[1,1,1]],["MTongue",25,[7.25117,-1.56666,.06097],[.00303,.01334,-.1757,.98435],[1,1,1]],["RMouthBottom",25,[10.315,-2.42166,-1.4825],[.03838,.21604,-.16941,.96081],[1,1,1]],["MMiddleEyebrow",14,[11.79378,9.29352,1e-5],[-0,-0,.6769,.73607],[1,1,1]],["MNose",14,[8.08278,11.31724,2e-5],[-0,-0,.67313,.73953],[1,1,1]],["MUpperLip",14,[4.71668,10.98139,2e-5],[-0,-0,.67588,.73701],[1,1,1]],["RCaninus",14,[5.79942,10.03616,-2.81172],[-.19061,.17508,.65283,.71191],[1,1,1]],["RCheek",14,[7.86665,8.96019,-3.95052],[-.13255,.13493,.69992,.68872],[1,1,1]],["REye",14,[10.20784,7.02707,-2.99999],[-0,-0,.64503,.76416],[1,1,1]],["REyeBlinkBottom",14,[9.62935,8.12187,-3.25701],[-.09613,.0883,.6701,.7307],[1,1,1]],["REyeBlinkTop",14,[11.01531,7.83325,-3.18515],[-.1019,.10862,.56186,.81372],[1,1,1]],["RInnerEyebrow",14,[12.07115,8.78505,-2.52203],[-.06419,.05896,.67331,.7342],[1,1,1]],["RMasseter",14,[4.25129,7.16626,-5.46109],[-.2582,.28245,.6814,.62389],[1,1,1]],["RMouthCorner",14,[3.78944,9.94455,-2.64505],[-.15813,.20154,.71463,.65091],[1,1,1]],["ROuterEyebrow",14,[11.64071,7.69715,-4.70419],[-.18039,.18559,.656,.709],[1,1,1]],["RUpperlip",14,[4.66399,10.84474,-1.36115],[-.17002,.17025,.68662,.68605],[1,1,1]],["L Clavicle",13,[-4.63106,2.64623,7.65054],[.60582,-.15081,.77129,.12391],[1,1,1]],["L UpperArm",43,[9.83862,-3e-5,-2e-5],[.07617,.25037,.00896,.96511],[1,1,1]],["L Forearm",44,[25.2676,2e-5,-3e-5],[-0,-0,-.2029,.9792],[1,1,1]],["L Hand",45,[24.01576,-2e-5,-3e-5],[-.67395,.09312,.06877,.72966],[1,1,1]],["L Finger0",46,[3.1262,.52554,-3.07159],[.70684,.30751,-.01598,.63684],[1,1,1]],["L Finger01",47,[2.67387,-5e-5,0],[0,0,.124,.99228],[1,1,1]],["L Finger02",48,[3.79118,4e-5,-1e-5],[-0,-0,.02795,.99961],[1,1,1]],["L Finger1",46,[9.36187,-.10405,-1.71367],[.03186,-.03443,.02576,.99857],[1,1,1]],["L Finger11",50,[3.7778,2e-5,-2e-5],[-0,0,.1048,.99449],[1,1,1]],["L Finger12",51,[2.23821,-4e-5,-2e-5],[0,-0,.06649,.99779],[1,1,1]],["L Finger2",46,[9.36962,-.46042,.3779],[-.11839,-.07825,.07841,.98677],[1,1,1]],["L Finger21",53,[4.27606,-1e-5,1e-5],[-0,0,.06424,.99793],[1,1,1]],["L Finger22",54,[2.83837,-1e-5,1e-5],[0,0,.14158,.98993],[1,1,1]],["L Finger3",46,[8.81913,.01429,2.53546],[-.13886,-.0715,.08907,.9837],[1,1,1]],["L Finger31",56,[3.88552,-2e-5,1e-5],[-0,0,.09401,.99557],[1,1,1]],["L Finger32",57,[2.17469,5e-5,5e-5],[-0,0,.07835,.99693],[1,1,1]],["L Finger4",46,[7.93598,.88547,4.16687],[-.29078,-.11159,.18722,.93163],[1,1,1]],["L Finger41",59,[2.99156,1e-5,3e-5],[0,-0,.049,.9988],[1,1,1]],["L Finger42",60,[1.6002,4e-5,3e-5],[0,0,.00305,1],[1,1,1]],["R Clavicle",13,[-4.63108,2.64627,-7.65055],[-.60581,.15081,.77129,.12391],[1,1,1]],["R UpperArm",62,[9.8386,-3e-5,-3e-5],[-.07617,-.25037,.00896,.96511],[1,1,1]],["R Forearm",63,[25.26764,-1e-5,5e-5],[0,0,-.2029,.9792],[1,1,1]],["R Hand",64,[24.01574,3e-5,3e-5],[.67395,-.09312,.06877,.72966],[1,1,1]],["R Finger0",65,[3.12621,.52556,3.07164],[-.70684,-.30751,-.01598,.63684],[1,1,1]],["R Finger01",66,[2.67386,-4e-5,0],[0,0,.124,.99228],[1,1,1]],["R Finger02",67,[3.79117,6e-5,-0],[0,0,.02795,.99961],[1,1,1]],["R Finger1",65,[9.36189,-.10407,1.71372],[-.03186,.03443,.02576,.99857],[1,1,1]],["R Finger11",69,[3.77781,3e-5,3e-5],[0,-0,.1048,.99449],[1,1,1]],["R Finger12",70,[2.23823,-2e-5,-5e-5],[0,0,.06649,.99779],[1,1,1]],["R Finger2",65,[9.36959,-.46043,-.37786],[.11839,.07825,.07841,.98677],[1,1,1]],["R Finger21",72,[4.2761,1e-5,-1e-5],[-0,-0,.06424,.99793],[1,1,1]],["R Finger22",73,[2.83837,-2e-5,-1e-5],[-0,-0,.14158,.98993],[1,1,1]],["R Finger3",65,[8.81917,.01433,-2.53542],[.13886,.0715,.08907,.9837],[1,1,1]],["R Finger31",75,[3.88548,-2e-5,-0],[0,0,.09401,.99557],[1,1,1]],["R Finger32",76,[2.17468,-1e-5,-5e-5],[0,0,.07835,.99693],[1,1,1]],["R Finger4",65,[7.936,.88551,-4.16687],[.29078,.11159,.18722,.93163],[1,1,1]],["R Finger41",78,[2.99154,1e-5,3e-5],[-0,-0,.049,.9988],[1,1,1]],["R Finger42",79,[1.60018,1e-5,-8e-5],[0,-0,.00304,1],[1,1,1]]];var P=(r,e=1)=>Math.sin(r*e),Bt=Math.PI*2,ln={down:{fk:[3,7,14,0,0],c:.24},long:{fk:[0,6,6,0,0],c:.18},belly:{on:["Spine1",.045,-.1,.125],el:[1,-.5,-.35],f:[-1,-.12,.12],n:[0,0,-1],c:.1},bellyU:{on:["Spine1",.02,-.02,.125],el:[1,-.3,-.3],f:[-1,.05,.12],n:[0,0,-1],c:.1},chest:{on:["Spine2",.03,0,.135],el:[1,-.5,-.1],f:[-.9,.3,.05],n:[0,0,-1],c:.1},heart:{on:["Spine2",-.02,.05,.13],el:[1,-.6,0],f:[-.85,.4,.05],n:[0,0,-1],c:.1},ribs:{on:["Spine1",.142,-.03,.03],el:[1,-.25,-.7],f:[-.3,-.25,1],n:[-1,0,-.1],c:.12},lips:{on:["Head",.012,.022,.13],el:[.7,-1,.1],f:[-.35,1,.1],n:[0,.05,-1],tip:1,c:[.5,.05,.12,.85,.95]},nose:{on:["Head",.035,.035,.11],el:[.8,-1,.1],f:[-.35,1,.05],n:[0,0,-1],tip:1,c:[.5,.05,.1,.8,.9]},jaw:{on:["Head",.068,.062,.045],el:[1,-.7,.1],f:[-.15,1,-.1],n:[-1,0,0],tip:1,c:.1},jawdn:{on:["Head",.052,0,.075],el:[1,-.9,.15],f:[-.2,1,-.1],n:[-.9,0,-.4],tip:1,c:.12},temple:{on:["Head",.075,.1,.05],el:[1,-.4,.1],f:[-.2,1,0],n:[-1,0,0],tip:1,c:.2},straw:{on:["Head",.02,-.01,.2],el:[.8,-1,.1],f:[-.9,.5,-.15],n:[-.2,0,-1],tip:1,c:[.4,.35,.5,.7,.8]},cup1:{on:["Head",.05,-.02,.19],el:[.9,-1,.1],f:[-.7,.5,.3],n:[-.7,-.1,-.6],tip:1,c:.42},call:{on:["Head",.055,-.02,.12],el:[1,-.6,.1],f:[-.45,.9,.1],n:[-.8,0,-.35],tip:1,c:.25},whisper:{on:["Head",.07,-.02,.1],el:[1,-.7,.2],f:[-.2,1,.15],n:[-.6,0,-.7],tip:1,c:.12},lap:{on:["world",.12,.63,.29],w:1,el:[1,.1,-.3],f:[-.3,-.05,1],n:[0,-1,0],c:.15},table:{on:["world",.17,.88,.3],w:1,el:[1,-.2,-.3],f:[-.35,0,1],n:[0,-1,0],c:.15},hip:{on:["Pelvis",.155,.13,.03],el:[1,0,-.6],f:[-.7,-.3,.6],n:[-.8,0,-.5],c:.25},up:{fk:[172,8,6,0,0],c:.08},upsoft:{fk:[160,18,22,0,0],c:.15},side90:{fk:[0,88,6,0,0],c:.08},fwd:{fk:[88,-6,6,0,0],c:.1},half:{fk:[45,8,20,0,0],c:.2},back:{fk:[-34,10,6,0,0],c:.2},fist:{fk:[8,9,58,0,0],c:1},fistlow:{fk:[3,8,18,0,0],c:1},heavy:{fk:[0,3,3,0,0],c:.3},hang:{fk:[88,4,4,0,0],c:.25},point:{fk:[78,4,4,0,0],c:[.8,.02,.95,1,1]},pointup:{fk:[104,4,4,0,0],c:[.8,.02,.95,1,1]},pointlow:{fk:[55,4,6,0,0],c:[.8,.02,.95,1,1]},come:{fk:[42,6,62,20,-20],c:.1},come2:{fk:[42,6,100,20,35],c:.6},stop:{fk:[70,2,28,0,-70],c:.03},go:{fk:[70,38,6,0,0],c:.1},open:{fk:[24,26,62,40,0],c:.12},offer:{fk:[34,12,58,30,-15],c:.12},glass:{fk:[22,6,74,18,0],c:[.35,.5,.5,.52,.55]},cupw:{on:["Spine2",.045,-.07,.27],el:[1,-.8,-.1],f:[-.35,.25,1],n:[-1,0,.1],c:.36},cupsip:{on:["Head",.045,-.105,.18],el:[1,-.9,.1],f:[-.35,.4,1],n:[-1,0,.1],c:.36},read:{on:["Spine2",.09,-.03,.31],el:[1,-.9,-.1],f:[-.35,.55,.8],n:[-.7,.3,-.5],c:.3},look:{on:["Head",.04,-.11,.27],el:[.9,-1,0],f:[-.4,.8,.2],n:[-.6,.1,-.7],tip:1,c:.42},thread:{on:["Head",.022,-.13,.235],el:[1,-.8,0],f:[-.7,.6,.2],n:[-.3,0,-1],tip:1,c:[.35,.35,.6,.8,.85]},phone:{on:["Head",.092,.02,.035],el:[.9,-1,.35],f:[-.1,1,.1],n:[-1,0,.1],c:[.35,.45,.55,.6,.6]},chin:{on:["Head",.02,-.075,.1],el:[.6,-1,.2],f:[-.5,.8,0],n:[-.2,0,-1],tip:1,c:[.3,.3,.7,.85,.9]},neck:{on:["Neck",.02,.03,-.07],el:[1,.35,.1],f:[-.8,.2,-.4],n:[0,-.1,1],c:.2},hug:{on:["Spine2",-.13,-.02,.14],el:[.7,-1,.2],f:[-.9,.25,-.1],n:[.25,0,-1],c:.2},wipe:{on:["Head",0,.13,.115],el:[1,.1,.2],f:[-1,.1,-.1],n:[0,-.2,-1],c:.1},knock:{fk:[74,4,62,0,0],c:.95},pull:{on:["world",.13,1,.4],w:1,el:[.7,-.8,-.4],f:[-.1,.1,1],n:[0,-1,0],c:.7},wall:{on:["world",.12,1.3,.52],w:1,el:[.8,-.7,-.2],f:[0,1,.15],n:[0,-.1,1],c:.05},floor:{on:["world",.2,.02,.35],w:1,el:[1,.2,-.4],f:[-.2,0,1],n:[0,-1,0],c:.1},press:{on:["Spine2",.1,0,.42],el:[1,-.5,0],f:[-.1,1,.2],n:[0,0,1],c:.05},press0:{on:["Spine2",.12,-.02,.2],el:[1,-.7,-.2],f:[-.1,1,.1],n:[0,0,1],c:.05},punch0:{on:["Spine2",.13,-.1,.12],el:[.7,-.6,-.7],f:[0,.1,1],n:[-1,0,0],c:1},punch1:{on:["Spine2",.03,.05,.52],el:[1,-.3,0],f:[0,0,1],n:[-.3,-1,0],c:1},box:{on:["world",.19,.5,.4],w:1,el:[1,-.2,-.4],f:[-.15,-.1,1],n:[-1,0,0],c:.12},boxup:{on:["Spine1",.18,-.12,.33],el:[1,-.4,-.4],f:[-.15,0,1],n:[-1,0,0],c:.12},bagin:{on:["world",.12,.62,.5],w:1,el:[1,-.1,-.3],f:[-.2,-.4,1],n:[-.3,-1,0],c:.3},lieup:{fk:[92,0,2,0,0],c:.1},lieside:{fk:[8,28,8,0,0],c:.15},liebel:{on:["Spine1",.03,-.09,.12],el:[1,-.1,-.4],f:[-1,-.1,.1],n:[0,0,-1],c:.1}};var Le=(...r)=>({fk:r,c:.2}),Ho={at:[0,-.34,-.17],sp:[30,0,0],nk:[-14,0,0],rt:[14,0,0],F:[.15,0,0,0,16],K:[.3,0,1],A:"fwd"},Yt={stand:{},tall:{A:"long"},ready:{A:"long",nk:[-2,0,0]},eyes:{A:"long",face:{blL:1,blR:1}},bc:{LA:"belly",RA:"chest"},bb:{A:"belly"},b1:{RA:"belly"},ch1:{RA:"heart"},rib:{A:"ribs"},lip:{RA:"lips"},cheek:{A:"nose"},jawh:{A:"jaw"},jawd:{A:"jawdn"},strw:{RA:"straw",props:["straw:mouth"]},temple:{A:"temple"},jawc:{live:r=>({A:{...ln.jaw,on:["Head",.066+.004*P(r,5),.062+.012*P(r,5),.045+.012*Math.cos(r*5)]}})},slump:{at:[0,-.02,.02],sp:[26,0,0],nk:[-16,0,0],cl:[-4,16],A:"heavy"},tuck:{at:[0,-.035,.05],rt:[-12,0,0],sp:[16,0,0],K:[.1,0,1]},arch:{at:[0,-.01,-.03],rt:[14,0,0],sp:[-18,0,0],nk:[4,0,0]},lock:{at:[0,.012,0],sp:[-6,0,0],nk:[6,0,0]},soft:{at:[0,-.03,0],A:"long"},chinup:{nk:[-28,0,0]},chindn:{nk:[30,0,0],A:"long"},r1:{at:[0,-.02,-.02],sp:[22,0,0],nk:[38,0,0],A:"heavy"},r2:{at:[0,-.05,-.07],rt:[22,0,0],sp:[56,0,0],nk:[36,0,0],A:Le(34,3,4)},r3:{at:[0,-.09,-.13],rt:[58,0,0],sp:[72,0,0],nk:[30,0,0],A:"hang",cam:"side"},hangn:{of:"r3",live:r=>({nk:[30,16*P(r,3),0]})},hangy:{of:"r3",live:r=>({nk:[28+12*P(r,3),0,0]})},sideL:{at:[-.05,0,0],sp:[0,0,-26],nk:[0,0,-10],RA:"up",LA:"hip"},sideR:{at:[.05,0,0],sp:[0,0,26],nk:[0,0,10],LA:"up",RA:"hip"},upr:{sp:[-5,0,0],nk:[-8,0,0],A:"up",F:[.115,.02,.03,14,8,-16]},twL:{sp:[0,42,0],nk:[0,26,0],A:Le(20,20,50)},twR:{sp:[0,-42,0],nk:[0,-26,0],A:Le(20,20,50)},earL:{nk:[0,0,-32],A:"long"},earR:{nk:[0,0,32],A:"long"},lookL:{nk:[0,45,0]},lookR:{nk:[0,-45,0]},shU:{cl:[22,0],A:"long"},shB:{cl:[2,-20],sp:[-4,0,0],A:"long"},shF:{cl:[4,22],A:"long"},shD:{cl:[-6,-4],A:"heavy"},shroll:{live:r=>({cl:[8-12*Math.cos(r*2.4),-15*P(r,2.4)],A:"long"})},wrist:{A:Le(40,12,60),live:r=>({A:{fk:[40,12,60,35*P(r,4),30*Math.cos(r*4)],c:.25+.25*P(r,2)}})},hipc:{A:"hip",live:r=>({at:[.075*P(r,2.2),-.02,.06*Math.cos(r*2.2)],rt:[8*Math.cos(r*2.2),0,-8*P(r,2.2)],sp:[-8*Math.cos(r*2.2),0,8*P(r,2.2)]})},ankL:{at:[-.085,0,0],A:"hip",live:r=>({FL:[.13,.16,.1,20+22*P(r,4),14*Math.cos(r*4)]}),cam:"legs"},ankR:{at:[.085,0,0],A:"hip",live:r=>({FR:[.13,.16,.1,20+22*P(r,4),14*Math.cos(r*4)]}),cam:"legs"},knee:{F:[.07,.02,0,0,4],K:[.02,0,1],live:r=>({at:[.05*P(r,2.6),-.1,.02+.04*Math.cos(r*2.6)],rt:[14,0,0],sp:[14,0,0],nk:[-14,0,0],A:{on:["world",.09,.56,.12],w:1,el:[1,-.2,-.3],f:[0,-.8,.6],n:[0,-.3,-1],c:.25}}),cam:"full"},shA:{live:r=>{let e=P(r,19);return{A:{fk:[22+7*e,20+8*P(r,17),42+18*e,30*P(r,21),25*e],c:.2},cl:[3*P(r,13),0]}}},shLL:{at:[-.09,-.01,0],live:r=>({FL:[.16+.02*P(r,21),.18,.13+.03*P(r,19),25+18*P(r,20),8],A:Le(10,24,20)})},shLR:{at:[.09,-.01,0],live:r=>({FR:[.16+.02*P(r,21),.18,.13+.03*P(r,19),25+18*P(r,20),8],A:Le(10,24,20)})},shall:{live:r=>({at:[.012*P(r,15),-.05+.022*P(r,16),0],cl:[7*P(r,16),0],A:{fk:[8+8*P(r,16),12+7*P(r,15),24+12*P(r,17),14*P(r,16),0],c:.2},nk:[3*P(r,8),4*P(r,7),0]})},swing:{live:r=>{let e=(1-Math.cos(r*2.7))/2;return{at:[0,-.02-.13*Math.sin(e*Math.PI)**2,-.02],sp:[16*Math.sin(e*Math.PI),0,0],A:{fk:[-25+165*e,6,8,0,0],c:.15}}}},swingback:{at:[0,-.09,-.04],rt:[10,0,0],sp:[16,0,0],A:Le(-35,8,6)},rock:{live:r=>{let e=Math.max(.15,1-r/9);return{rt:[4.5*e*P(r,2.4),0,0],at:[0,0,.07*e*P(r,2.4)],A:"long"}}},squat:{...Ho},up2:{at:[0,-.02,0],A:Le(20,6,20),F:[.15,0,0,0,16]},marchL:{at:[-.05,0,0],FL:[.1,.14,.3,18,4],LA:Le(-18,7,60),RA:Le(34,5,70)},marchR:{at:[.05,0,0],FR:[.1,.14,.3,18,4],RA:Le(-18,7,60),LA:Le(34,5,70)},mch:{live:r=>{let e=P(r,Bt*.5*100/60),t=Math.max(0,e),n=Math.max(0,-e);return{at:[-.045*e,0,0],FL:[.11,.13*t,.27*t,18*t,6],FR:[.11,.13*n,.27*n,18*n,6],LA:Le(8-26*e,7,62),RA:Le(8+26*e,7,62)}}},oneR:{at:[-.095,0,0],rt:[0,0,1.5],FL:[.12,.04,.2,18,6],A:Le(8,16,14)},oneL:{at:[.095,0,0],rt:[0,0,-1.5],FR:[.12,.04,.2,18,6],A:Le(8,16,14)},shR:{at:[-.085,-.01,0]},shL:{at:[.085,-.01,0]},leanF:{rt:[9,0,0],at:[0,0,.09],F:[.115,.02,.012,12,8,-14],A:"long"},step:{at:[0,-.05,.2],sp:[4,0,0],FL:[.11,.4,0,0,6],FR:[.115,-.02,.045,28,8,-28],A:Le(12,14,22)},leanS:{rt:[0,0,-8],at:[.09,0,0],A:"long"},stepS:{at:[.18,-.06,0],FL:[.36,.02,0,0,14],A:Le(8,24,20)},fwdstep:{at:[0,-.01,.12],FL:[.11,.16,0,0,8],FR:[.11,.12,0,0,8],A:"long"},lie:{lie:1,rt:[-90,0,0],at:[0,-.79,0],Fr:0,props:["mat"],cam:"lie",FL:null,FR:null,F:null,A:"lieside"},lieK:{of:"lie",flat:1,F:[.13,.44,0,0,0],FL:[.13,.44,0,0,0],FR:[.13,.44,0,0,0],K:[.05,1,0],props:["mat","book:head"]},lieKb:{of:"lieK",A:"liebel"},lieKa:{of:"lieK",RA:"lieup"},sidelie:{rt:[0,0,90],at:[0,-.79,0],FL:[.62,.22,.1,0,0],FR:[-.6,.24,0,0,0],K:[0,.2,1],nk:[0,0,-18],A:{fk:[60,4,40],c:.2},props:["mat"],cam:"liex",lie:1},crouch:{at:[0,-.42,-.1],rt:[24,0,0],sp:[36,0,0],nk:[-38,0,0],F:[.17,.04,.03,10,18,-10],K:[.35,0,1],A:Le(48,6,30)},prowl:{live:r=>({at:[.05*P(r,1.3),-.3+.02*P(r,2.6),-.05],rt:[26,10*P(r,1.3),0],sp:[30,8*P(r,1.3),0],nk:[-34,-24*P(r,.9),0],F:[.17,.03,0,0,14],K:[.3,0,1],LA:Le(44+16*P(r,1.3),6,30),RA:Le(44-16*P(r,1.3),6,30)})},liftd:{at:[0,-.4,-.17],rt:[34,0,0],sp:[18,0,0],nk:[-26,0,0],F:[.19,.02,0,0,20],K:[.4,0,1],A:"box",cam:"side"},liftu:{at:[0,-.03,-.04],rt:[-5,0,0],sp:[-3,0,0],A:"boxup",cam:"side"},fists:{A:"fist"},fistsd:{A:"fistlow",cl:[4,0]},shhold:{cl:[24,0],A:"fistlow"},facesq:{A:"long",cl:[6,0],face:{browD:1,squint:1,nose:1,press:.9,blL:.9,blR:.9}},bellyT:{sp:[9,0,0],A:"fist",at:[0,-.03,0]},allT:{cl:[22,4],sp:[10,0,0],nk:[6,0,0],A:"fist",at:[0,-.04,0],face:{browD:1,squint:1,press:.9,nose:.8}},tired:{at:[0,-.05,.02],sp:[34,0,6],nk:[18,0,10],cl:[-6,14],A:"heavy",face:{blL:.5,blR:.5,frownL:.2,frownR:.2}},alert:{sp:[-3,14,0],nk:[0,30,0],cl:[6,0],A:Le(12,10,28),face:{wide:.5,brow:.3}},panic:{at:[0,-.08,-.05],sp:[-6,0,0],nk:[-4,0,0],cl:[18,0],A:{fk:[48,22,84,0,-30],c:.05},face:{wide:1,browO:.8,jaw:.25}},proud:{sp:[-9,0,0],nk:[2,0,0],cl:[2,-12],A:"long"},caved:{sp:[24,0,0],nk:[-10,0,0],cl:[2,18],A:"heavy"},pt:{RA:"point"},pthalf:{RA:"pointlow"},ptup:{RA:"pointup",nk:[-6,0,0]},come1:{RA:"come"},come2:{RA:"come2"},stop:{RA:"stop",at:[0,0,.02]},go:{RA:"go",nk:[0,-24,0],sp:[0,-10,0]},shrug:{cl:[20,0],A:"open",nk:[0,0,7]},shrugs:{cl:[18,0],A:"long",nk:[0,0,5]},open:{A:"open"},offer:{RA:"offer",sp:[4,0,0]},wish:{sp:[4,0,0],A:"long",cl:[1,4]},call:{A:"call"},whis:{RA:"whisper",sp:[6,0,0],nk:[4,10,0]},listen:{nk:[4,14,-9],A:"down"},near:{RA:"offer"},far:{A:Le(58,18,18),sp:[-3,0,0]},crowd:{A:Le(62,42,14),sp:[-5,0,0]},hushp:{RA:"lips",sp:[7,0,0]},glass:{RA:"glass",props:["glass:R"],cam:"torso"},glass0:{RA:"glass",cam:"torso"},reachg:{sp:[8,0,0],RA:Le(58,2,22),cam:"torso"},cupw:{A:"cupw",props:["cup:B"],nk:[14,0,0],cam:"torso"},cupn:{A:"cupw",nk:[14,0,0],cam:"torso"},sip:{A:"cupsip",nk:[-6,0,0],props:["cup:B"],cam:"torso"},sipn:{A:"cupsip",nk:[-6,0,0],cam:"torso"},read:{A:"read",nk:[20,0,0],props:["paper:B"],cam:"torso"},read0:{A:"read",nk:[2,0,0],props:["paper:B"],cam:"torso"},obj:{A:"look",nk:[8,0,0],props:["thing:R"],cam:"torso"},objt:{A:"look",props:["thing:R"],cam:"torso",live:r=>({nk:[8,6*P(r,.8),8*P(r,.8)],A:{...ln.look,on:["Head",.04,-.11+.02*P(r,1.1),.27]}})},thread:{A:"thread",nk:[10,0,0],cam:"torso"},phn:{RA:"phone",props:["phone:R"],nk:[0,0,-6],cam:"torso"},phsee:{RA:"glass",props:["phone:R"],nk:[24,-10,0],cam:"torso"},chin:{RA:"chin",LA:"belly",nk:[8,-10,0]},hug:{A:"hug",cl:[9,10],sp:[10,0,0],nk:[8,0,0]},sweat:{RA:"wipe",nk:[-4,0,0]},neckw:{RA:"neck",nk:[10,0,8]},door:{RA:"pull",props:["door"],cam:"side"},doorp:{RA:"pull",props:["door"],cam:"side",at:[0,-.03,-.09],rt:[-9,0,0]},wall:{RA:"wall",at:[0,0,.04]},winl:{nk:[-3,24,0],LA:"wall"},tea:{A:"table",props:["table","tcup"],sp:[10,0,0],nk:[22,0,0],cam:"torso2"},stir:{props:["table","tcup"],nk:[24,0,0],sp:[9,0,0],cam:"torso2",live:r=>({LA:{on:["world",.07,.93,.3],w:1,el:[1,-.3,-.3],f:[-.4,0,1],n:[-1,0,0],c:.35},RA:{on:["world",0+.02*P(r,5),1.06,.32+.02*Math.cos(r*5)],w:1,el:[1,-.2,-.3],f:[-.5,-.5,.6],n:[-.3,-.8,0],tip:1,c:[.4,.4,.7,.8,.8]}})},pour:{props:["table","tcup","pot:R"],nk:[24,0,0],sp:[9,0,0],cam:"torso2",LA:{on:["world",.07,.93,.3],w:1,el:[1,-.3,-.3],f:[-.4,0,1],n:[-1,0,0],c:.35},RA:{on:["world",.06,1.16,.3],w:1,el:[1,.1,-.3],f:[-.7,-.2,.5],n:[0,-1,.2],c:.6}},serve:{props:["cup:B"],A:{...ln.cupw,on:["Spine2",.045,-.06,.38]},sp:[8,0,0],cam:"torso"},bag:{A:"bagin",props:["bag"],rt:[14,0,0],sp:[24,0,0],nk:[8,0,0],at:[0,-.03,-.09],cam:"three"},bagl:{props:["bag"],nk:[4,40,0],sp:[6,14,0],A:Le(30,8,40),cam:"three"},photo:{props:["bag","paper:B"],A:"read",nk:[24,0,0],sp:[10,0,0],cam:"three"},punch0:{sp:[4,-20,0],A:"punch0",FL:[.12,.16,0,0,4],FR:[.13,-.1,0,0,24]},punch1:{sp:[6,24,0],at:[0,-.03,.05],RA:"punch1",LA:"punch0",FL:[.12,.16,0,0,4],FR:[.13,-.1,.02,14,24,-14]},press0:{A:"press0",at:[0,-.04,-.05],FL:[.12,.16,0,0,4],FR:[.13,-.12,0,0,24]},press1:{A:"press",at:[0,-.07,.06],rt:[8,0,0],FL:[.12,.16,0,0,4],FR:[.13,-.12,0,0,24]},slash0:{sp:[-4,-38,0],RA:Le(120,40,40),LA:"half"},slash1:{sp:[20,42,0],at:[0,-.09,.03],RA:Le(38,-34,10),LA:"back",F:[.17,0,0,0,14]},wring:{live:r=>({sp:[12+8*P(r,1.6),26*P(r,1.6),8*Math.cos(r*1.6)],at:[.03*P(r,1.6),-.07,0],F:[.16,0,0,0,14],A:{...ln.press0,on:["Spine2",.03,-.12+.04*P(r,1.6),.26],f:[-.6,.5,.4],n:[0,-.4,-1],c:.75}})},dab:{live:r=>{let e=Math.max(0,P(r,7))**2;return{sp:[3,6,0],RA:{fk:[64+16*e,2,58-50*e,0,-10],c:[.4,.1,.5,.7,.8]}}}},glide:{live:r=>({sp:[0,16*P(r,.9),0],at:[.05*P(r,.9),-.01,0],A:{fk:[62,26+22*P(r,.9),14,0,-10],c:.06},LA:{fk:[62,26-22*P(r,.9),14,0,-10],c:.06}})},flick:{live:r=>{let e=Math.abs(P(r,5));return{sp:[-2,9*P(r,2.5),4*P(r,5)],A:{fk:[52+24*e,20+18*e,70-46*e,40*P(r,5),35*e-20],c:.1}}}},float:{live:r=>({at:[.03*P(r,.8),0,.02*Math.cos(r*.7)],rt:[2*Math.cos(r*.8),0,-3*P(r,.8)],sp:[-4,6*P(r,.6),5*P(r,.8)],nk:[-6,8*P(r,.6),4*P(r,.8)],LA:{fk:[74+16*P(r,.9),40+12*P(r,.7),30,0,-20*P(r,.9)],c:.08},RA:{fk:[74+16*P(r,.8+.1),40+12*Math.cos(r*.7),30,0,-20*Math.cos(r*.9)],c:.08}})},pg0:{at:[0,-.14,-.05],sp:[34,0,0],nk:[20,0,0],F:[.18,0,0,0,18],K:[.3,0,1],A:"hug"},pg1:{sp:[-14,0,0],nk:[-16,0,0],at:[0,0,.05],FL:[.18,.2,0,0,10],FR:[.18,-.12,0,0,22],A:Le(118,48,10)},pgs:{sp:[-4,0,0],nk:[-3,0,0],A:Le(38,20,44)},face:{A:"long",cam:"face"},cu:{A:"long",cam:"close"},cuL:{A:"long",cam:"close",nk:[0,8,0]}},Fi={sh_head:{raw:1,a:4,d:2.05,t:[0,1.53,0],e:1},sh_neutral:{raw:1,a:0,d:1.5,t:[0,1.66,0],e:0},sh_smile:{raw:1,a:0,y:16,d:2.15,t:[0,1.5,0],e:1},sh_char:{raw:1,a:0,y:26,d:1.85,t:[0,1.56,0],e:4},sh_tql:{raw:1,a:0,y:44,d:2.05,t:[0,1.53,0],e:1},sh_tqr:{raw:1,a:0,y:-44,d:2.05,t:[0,1.53,0],e:1},sh_left:{raw:1,a:0,y:73,d:2.05,t:[0,1.53,0],e:1},sh_right:{raw:1,a:0,y:-73,d:2.05,t:[0,1.53,0],e:1},sh_mid:{raw:1,a:6,d:2.75,t:[0,1.36,0],e:2},sh_full:{raw:1,a:6,d:4.7,t:[0,.95,0],e:4},sh_0:{raw:1,a:0,d:2.05,t:[0,1.53,0],e:1},duo:{a:8,d:4.9,t:[0,.92,0],e:5,w:1.12},wide:{a:12,d:5.2,t:[0,.95,0],e:5,w:.9},full:{a:14,d:4.7,t:[0,.9,0],e:5,w:.72},three:{a:38,d:4.7,t:[0,.88,.1],e:6,w:.8},side:{a:78,d:4.7,t:[0,.85,.05],e:4,w:.85},legs:{a:24,d:3.3,t:[0,.52,.08],e:8,w:.7},torso:{a:20,d:2.7,f:"Spine2",o:[0,.06,.05],t:[0,1.3,0],e:3,w:.75},torso2:{a:26,d:3,t:[0,1.14,.2],e:11,w:.8},breath:{a:60,d:2.7,t:[0,1.2,.03],e:3,w:.75},face:{a:22,d:1.75,f:"Head",o:[0,-.03,.03],t:[0,1.55,0],e:1,w:.8,sw:2},close:{a:6,d:1.35,f:"Head",o:[0,.02,.03],t:[0,1.55,0],e:0,w:.8,sw:1},mouth:{a:26,d:1.12,f:"Head",o:[0,-.02,.05],t:[0,1.55,0],e:0,w:.8,sw:2},sit:{a:32,d:4,t:[0,.75,0],e:7,w:.8},sitc:{a:22,d:2.5,f:"Spine2",o:[0,.02,.05],t:[0,1,0],e:4,w:.75},lie:{a:74,d:4.6,t:[0,.25,-.05],e:16,w:1.1},liex:{a:6,d:4.2,t:[0,.3,0],e:14,w:1.1},far:{a:16,d:6,t:[0,.95,0],e:6,w:.8}},gs={leadhead:()=>({Neck:[18,0,0],Head:[-6,0,0]}),leadchest:()=>({Spine1:[-7,0,0],Spine2:[-9,0,0],Neck:[8,0,0]}),leadbelly:()=>({Spine1:[-14,0,0],Spine2:[6,0,0],Neck:[4,0,0]}),leadhips:()=>({Spine1:[8,0,0],Spine2:[8,0,0],Neck:[-10,0,0]}),leadknees:()=>({Spine1:[6,0,0],Neck:[-5,0,0]}),cave:()=>({Spine1:[9,0,0],Spine2:[11,0,0],Neck:[-8,0,0]}),lift:()=>({Spine2:[-9,0,0],Neck:[4,0,0]}),tiny:()=>({Neck:[4,0,0]}),no:r=>({Head:[0,13*P(r,5),0]}),yes:r=>({Head:[7*P(r,5),0,0]}),sway:r=>({Spine1:[0,0,3*P(r,1.5)]}),turnhead:r=>({Neck:[0,Math.min(1,r/1.2)*22,0],Head:[0,Math.min(1,r/1.2)*20,0]}),nod1:r=>({Head:[r<.9?9*Math.sin(r/.9*Math.PI):0,0,0]}),rollhead:r=>({Neck:[16*Math.max(0,Math.cos(r*1.5)),0,15*P(r,1.5)],Head:[12*Math.max(0,Math.cos(r*1.5)),0,14*P(r,1.5)]}),look:r=>({Head:[2*P(r,.7),20*P(r,.6),0]}),down:()=>({Neck:[10,0,0],Head:[12,0,0]}),away:()=>({Neck:[4,-20,0],Head:[2,-18,0]}),up:()=>({Head:[-12,0,0]}),tilt:()=>({Head:[0,0,8]}),pulse:r=>({Spine2:[1.5*P(r,12.5),0,0]})},Ot=(r,e,t,n,i,a=.08)=>({fk:[r,e,t,n,i],c:a}),Ni=(r,e=Bt*1.8)=>Math.abs(Math.sin(r*e/2));Object.assign(Yt,{wave:{live:r=>({RA:Ot(150,26,34+26*P(r,9),0,0,.05),nk:[-2,0,4*P(r,3)],at:[0,-.01+.008*P(r,6),0]})},clap:{live:r=>{let e=Ni(r,Bt*3);return{A:{on:["Spine2",.015+.13*e,0,.3],el:[1,-.7,-.2],f:[-.1,.75,.65],n:[-1,0,0],c:.05},at:[0,-.01*e,0]}}},dance:{live:r=>{let e=P(r,Bt*.9),t=Math.cos(r*Bt*.9),n=Ni(r);return{at:[.09*e,-.05-.05*n,0],rt:[0,14*e,-5*e],sp:[4,10*e,9*e],nk:[0,-8*e,-10*e],LA:Ot(110+40*e,40,50-30*t,0,20*e),RA:Ot(110-40*e,40,50+30*t,0,-20*e),FL:[.15,.02,Math.max(0,e)*.07,0,14],FR:[.15,.02,Math.max(0,-e)*.07,0,14]}}},bhangra:{live:r=>{let e=Ni(r),t=P(r,Bt*.9);return{at:[0,-.04-.06*e,0],sp:[-4,0,6*t],nk:[-4,0,8*t],A:Ot(158+10*e,26,18+20*e,0,0,.1),FL:[.14,.1,Math.max(0,t)*.2,10,14],FR:[.14,.1,Math.max(0,-t)*.2,10,14]}}},jump:{live:r=>{let e=r*1.25%1,t=e<.62?Math.sin(e/.62*Math.PI):0,n=e>=.62?Math.sin((e-.62)/.38*Math.PI):0;return{at:[0,.26*t-.12*n,0],sp:[-4*t+10*n,0,0],A:Ot(40+130*t,30,30-20*t,0,0,.08),F:[.14,0,.25*t,24*t,14]}}},rockstar:{at:[0,-.05,0],sp:[-6,12,0],nk:[-8,0,-8],RA:{fk:[168,20,8,0,0],c:[.9,.02,1,1,.05]},LA:"hip",F:[.24,.02,0,0,18]},look1:{nk:[5,20,0],A:"long"},statue1:{at:[-.07,-.03,0],rt:[0,0,3],LA:Ot(120,50,40,0,0),RA:Ot(30,60,70,0,0),FL:[.2,.12,.28,20,12],nk:[0,0,-8],face:{wide:.6}},idea:{RA:{fk:[96,18,96,0,0],c:[.8,.02,1,1,1]},LA:"hip",nk:[-6,0,6],face:{browO:.6,cp:.5}},hide:{at:[0,-.1,0],sp:[16,-20,0],nk:[-8,30,0],A:"press0",face:{wide:.6,brow:.4}},laugh:{live:r=>({sp:[8+5*P(r,11),0,0],nk:[-10+4*P(r,11),0,0],cl:[5*P(r,11)+4,0],LA:"belly",RA:"belly",at:[0,-.02+.012*P(r,11),0]}),face:{cp:1,ck:.6,aa:.7,squint:.45}},king:{sp:[-10,0,0],nk:[-8,0,0],cl:[2,-10],A:"hip",F:[.2,.02,0,0,18]},servant:{sp:[34,0,0],nk:[-18,0,0],A:{on:["Spine2",.012,-.05,.2],el:[1,-.7,0],f:[-.05,1,.2],n:[-1,0,0],c:.03},cam:"three"},namaste:{sp:[7,0,0],nk:[6,0,0],A:{on:["Spine2",.012,0,.2],el:[1,-.5,0],f:[-.05,1,.1],n:[-1,0,0],c:.03}},forehead:{RA:{on:["Head",.03,.2,.13],el:[1,-.1,.2],f:[-.2,1,0],n:[0,0,-1],c:.1},props:["card:R"]},tiptoe:{live:r=>{let e=P(r,Bt*.45),t=Math.max(0,e),n=Math.max(0,-e);return{at:[-.05*e,-.06,0],sp:[18,8*e,0],nk:[-14,-10*e,0],FL:[.1,.2*t,.18*t,30,4,-24],FR:[.1,.2*n,.18*n,30,4,-24],A:{on:["Spine2",.08,0+.02*e,.2],el:[1,-.4,-.2],f:[-.1,.5,.8],n:[0,-1,0],c:.55}}}},hot:{live:r=>{let e=P(r,Bt*1.7),t=Math.max(0,e),n=Math.max(0,-e);return{at:[-.03*e,-.02,0],FL:[.13,.1*t,.24*t,10,10],FR:[.13,.1*n,.24*n,10,10],A:Ot(60,40+16*e,80,0,-20,.06),face:{ee:.5,brow:.6,wide:.4}}}},sad:{sp:[24,0,0],nk:[16,0,0],cl:[-6,12],A:"heavy",face:{frownL:.7,frownR:.7,brow:.8}},cold:{live:r=>({cl:[14+2*P(r,30),8],sp:[12,2*P(r,26),0],A:"hug",at:[.004*P(r,34),-.05,0]}),face:{ee:.4,brow:.6}}});for(let r of["","cup","book","umbrella","phone"])for(let e of["","_up"])Yt["cos"+(r?"_"+r:"")+e]={...r?{RA:r==="umbrella"?{fk:[40,10,70,0,0],c:.7}:"glass",props:[r+":R"]}:{},...e?{LA:{fk:[150,24,30,0,0],c:.08}}:{},cam:"wide"};Object.assign(Yt,{palms:{A:{fk:[44,24,100,0,-24],c:.02}},hold1:{RA:"phsee",of:"phsee"},type:{A:{on:["Spine2",.05,-.05,.3],el:[1,-.8,-.1],f:[-.4,.7,.5],n:[-.5,0,-.8],c:.4},props:["phone:R"],nk:[20,0,0],cam:"torso",live:r=>({nk:[20+1.5*P(r,2),0,0]})},film1:{A:{on:["Head",.05,-.03,.36],el:[1,-.9,-.1],f:[-.5,.85,.1],n:[-.5,0,-.8],c:.4},props:["phone:R"],nk:[2,0,0],cam:"torso"}});delete Yt.hold1;var ot=(r=0,e=0,t=0)=>new ze(r,e,t),Jt=Math.PI/180,xn=()=>new ke,st=(r=0,e=0,t=0)=>new ke().setFromEuler(new Xt(r*Jt,e*Jt,t*Jt,"YXZ")),_s=r=>r<=0?0:r>=1?1:r*r*(3-2*r),i0=ot(1),s0=ot(0,1),xs=ot(0,0,1),vs=null,Ms=async()=>vs??=await fetch((globalThis.COACH_DIR||"coach/")+"coach.anim").then(r=>{if(!r.ok)throw Error("anim");return r.arrayBuffer()}).then(r=>{let e=new DataView(r).getUint32(0,!0);return{...JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,e))),buf:r,at:4+e}}).catch(r=>{throw vs=null,r}),Ss=r=>{let t=new qt,n={};{let R=[];for(let[H,U,J,ae,_e]of ms){let j=new qt;j.position.set(...J),j.quaternion.set(...ae),j.scale.set(..._e),(U<0?t:R[U]).add(j),R.push(j),H!=="Bip01"&&(n[H]=j)}}t.updateMatrixWorld(!0);let i={},a={};for(let R in n)i[R]=n[R].getWorldQuaternion(xn()),a[R]=n[R].getWorldPosition(ot());let o=r.bones.filter(R=>n[R]),l=Object.fromEntries(o.map((R,H)=>[R,H])),s=o.map(R=>{let H=n[R].parent;return Object.keys(n).find(J=>n[J]===H)??null}),h=1,c=()=>({d:o.map(xn),r:ot(),feet:null,arm:{L:null,R:null}}),u=R=>{let H=n.Pelvis;for(let U=0;U<o.length;U++){let J=n[o[U]],ae=R.d[U].clone().multiply(i[o[U]]),_e=s[U]?R.d[l[s[U]]].clone().multiply(i[s[U]]):J.parent.getWorldQuaternion(xn());J.quaternion.copy(_e.invert().multiply(ae))}H.position.copy(H.parent.worldToLocal(a.Pelvis.clone().add(R.r))),t.updateMatrixWorld(!0)},d=R=>n[R].getWorldPosition(ot()),m=(R,H)=>{let U=new St,J=H.clone().sub(R.clone().multiplyScalar(H.dot(R))).normalize();return U.makeBasis(R,J,R.clone().cross(J))},f=(R,H,U,J,ae,_e,j)=>{let Fe=d(H),Se=a[H].distanceTo(a[U]),me=a[U].distanceTo(a[J]),C=ae.clone().sub(Fe),ge=Math.min(C.length(),(Se+me)*.998);ge=Math.max(ge,Math.abs(Se-me)+.02);let be=C.normalize(),Ce=(Se*Se-me*me+ge*ge)/(2*ge),k=Math.sqrt(Math.max(1e-6,Se*Se-Ce*Ce)),oe=_e.clone().sub(be.clone().multiplyScalar(_e.dot(be))).normalize(),ue=Fe.clone().add(be.clone().multiplyScalar(Ce)).add(oe.multiplyScalar(k)),Te=Fe.clone().add(be.clone().multiplyScalar(ge)),Xe=a[U].clone().sub(a[H]).normalize(),Ke=a[J].clone().sub(a[U]).normalize(),we=Xe.clone().cross(xs.clone().multiplyScalar(j)).normalize(),je=ue.clone().sub(Fe).normalize(),ut=Te.clone().sub(ue).normalize(),at=je.clone().cross(ut).normalize(),wt=(Tt,xt)=>new ke().setFromRotationMatrix(m(Tt,at).multiply(m(xt,we).transpose()));return R.d[l[H]].copy(wt(je,Xe)),R.d[l[U]].copy(wt(ut,Ke)),ue},p={};for(let R of["L","R"]){let H=a[R+" Hand"],U=a[R+" Finger2"].clone().sub(H).normalize(),J=a[R+" Finger1"].clone().sub(H),ae=a[R+" Finger4"].clone().sub(H),_e=J.cross(ae).normalize();_e.y>0&&_e.negate(),p[R]={f:U,n:_e.sub(U.clone().multiplyScalar(_e.dot(U))).normalize()}}let b=[0,1,2,3,4],S=(R,H,U,J=0)=>{let ae=R.d[l[H+" Hand"]],{f:_e,n:j}=p[H],Fe=_e.clone().cross(j).normalize();for(let Se of b){let me=Array.isArray(U)?U[Se]:U,C=Se?me*82:me*38,ge=ae.clone().multiply(new ke().setFromAxisAngle(j,(Se?Se-2.5:0)*J*7*Jt*(H==="L"?1:-1)));["","1","2"].forEach((be,Ce)=>{let k=`${H} Finger${Se}${be}`;k in l&&(ge=ge.clone().multiply(new ke().setFromAxisAngle(Se?Fe:Fe.clone().lerp(j,.6).normalize(),C*(Ce?1:.8)*Jt)),R.d[l[k]].copy(ge))})}},I=(R,H)=>H==="R"?ot(-R[0],R[1],R[2]):ot(...R),q={},M=(R,H)=>{if(!H&&q[R])return q[R];let U={},J=k=>{let oe=Yt[k];if(!oe)throw Error("pose "+k);oe.of&&J(oe.of),Object.assign(U,oe)};J(R),H&&Object.assign(U,H);let ae=c(),_e=U.rt||[0,0,0],j=st(..._e),Fe=U.sp||[0,0,0],Se=U.nk||[0,0,0],me=(k,oe)=>ae.d[l[k]].copy(oe);ae.r.set(...U.at||[0,0,0]).multiplyScalar(h),ae.o=U,me("Pelvis",j),me("Spine",j);let C=j.clone().multiply(st(Fe[0]*.5,Fe[1]*.5,Fe[2]*.5)),ge=C.clone().multiply(st(Fe[0]*.5,Fe[1]*.5,Fe[2]*.5));me("Spine1",C),me("Spine2",ge);let be=ge.clone().multiply(st(Se[0]*.45,Se[1]*.45,Se[2]*.45)),Ce=be.clone().multiply(st(Se[0]*.55,Se[1]*.55,Se[2]*.55));me("Neck",be),me("Head",Ce);for(let k of["L","R"]){let oe=k==="L"?1:-1,ue=U["c"+k]??U.cl??[0,0];me(k+" Clavicle",ge.clone().multiply(st(0,-oe*(ue[1]||0),oe*(ue[0]||0))));let Te=U[k+"A"]??U.A??"down";if(typeof Te=="string"&&(Te=ln[Te]||(()=>{throw Error("arm "+Te)})()),Te.fk){let[Xe,Ke,we,je=0,ut=0]=Te.fk,at=a[k+" Forearm"].clone().sub(a[k+" UpperArm"]).normalize(),wt=new ke().setFromUnitVectors(at,ot(0,-1,0)),Tt=ge.clone().multiply(st(-Xe,0,oe*Ke)).multiply(st(0,oe*je,0)).multiply(wt);me(k+" UpperArm",Tt);let xt=a[k+" Hand"].clone().sub(a[k+" Forearm"]).normalize(),jt=new ke().setFromUnitVectors(xt,at),Gt=ge.clone().multiply(st(-Xe,0,oe*Ke)).multiply(st(0,oe*je,0)).multiply(st(-we,0,0)).multiply(wt).multiply(jt);me(k+" Forearm",Gt),me(k+" Hand",Gt.clone().multiply(new ke().setFromAxisAngle(p[k].f.clone().cross(p[k].n).normalize(),ut*Jt)))}else for(let Xe of["UpperArm","Forearm","Hand"])me(k+" "+Xe,ge);ae.arm[k]=Te;for(let Xe=0;Xe<o.length;Xe++)o[Xe].startsWith(k+" Finger")&&ae.d[Xe].copy(ae.d[l[k+" Hand"]]);for(let Xe of["Thigh","Calf","Foot","Toe0"])me(`${k} ${Xe}`,j)}u(ae);for(let k of["L","R"]){let oe=U["F"+k]??U.F;if(oe!==null){let ue=oe?[...oe]:[.115,0,.02,0,8],Te=ot(ue[0]*(k==="L"?1:-1),(ue[2]??0)+a["L Foot"].y,ue[1]-.03).multiplyScalar(1),Xe=U["K"+k]??U.K??[.12,0,1],Ke=I(Xe,k);U.Fr&&(Te.applyQuaternion(j),Ke.applyQuaternion(j));let we=f(ae,k+" Thigh",k+" Calf",k+" Foot",Te,Ke,-1),je=st(ue[3]||0,(k==="L"?1:-1)*(ue[4]??8)+(U.Fr?_e[1]:0),0);ae.d[l[k+" Foot"]].copy(U.lie&&!U.flat?ae.d[l[k+" Calf"]].clone().multiply(st(ue[3]||0,0,0)):je),ae.d[l[k+" Toe0"]].copy(ae.d[l[k+" Foot"]]).multiply(st(ue[5]||0,0,0))}}u(ae);for(let k of["L","R"]){let oe=ae.arm[k];if(!oe.fk){let[ue,Te,Xe,Ke]=oe.on,we=ue==="world"?xn():ae.d[l[ue]]??ae.d[l.Head],je=(ue==="world"?ot():d(ue)).add(I([Te,Xe,Ke+0],k).applyQuaternion(we)),ut=oe.w?xn():ae.d[l.Spine2],at=I(oe.el||[.6,-.7,-.2],k).applyQuaternion(ut),wt=I(oe.f||[0,1,0],k).normalize(),Tt=I(oe.n||[0,0,-1],k).normalize(),xt=we.clone();wt.applyQuaternion(xt),Tt.applyQuaternion(xt);let jt=new ke().setFromRotationMatrix(m(wt,Tt).multiply(m(p[k].f,p[k].n).transpose())),Gt=oe.tip?.17:.085,Wn=je.clone().sub(wt.clone().multiplyScalar(Gt)).sub(Tt.clone().multiplyScalar(oe.lift??.022));f(ae,k+" UpperArm",k+" Forearm",k+" Hand",Wn,at,1),ae.d[l[k+" Hand"]].copy(jt)}S(ae,k,oe.c??.22,oe.s||0)}return u(ae),H?ae:q[R]=ae},_=(R,H,U)=>{let[J,ae]=r.clips[R],_e=r.bones.length,j=new Int16Array(r.buf.slice?r._i??(r._i=r.buf.slice(r.at)):r.buf),Fe=/^walk/.test(R),Se=J/2,me=ae*_e*4,C=Fe?H*r.fps%(ae-1):Math.min(ae-1.001,H*r.fps<ae-1?H*r.fps:F(H*r.fps,ae-1)),ge=Math.floor(C),be=C-ge;r.v??=j;let Ce=r.v;for(let oe=0;oe<_e;oe++){let ue=l[r.bones[oe]];if(ue==null)continue;let Te=Xe=>{let Ke=Se+(Xe*_e+oe)*4;return new ke(Ce[Ke]/32767,Ce[Ke+1]/32767,Ce[Ke+2]/32767,Ce[Ke+3]/32767)};U.d[ue].copy(Te(ge).slerp(Te(ge+1),be).normalize())}let k=oe=>{let ue=Se+me+oe*3;return ot(Ce[ue]/1e4,Ce[ue+1]/1e4,Ce[ue+2]/1e4)};return U.r.copy(k(ge).lerp(k(ge+1),be)),/^(sit|stand|turn)/.test(R)||(U.r.x*=.3,U.r.z*=.3),U},w=/^(sitD|standU|turn)$/,F=(R,H)=>{let U=R%(2*H);return U>H?2*H-U:U},te={},he={},A=(R,H)=>{B.m[R]=H},B={m:{}},O=c(),pe=c(),ye=c(),ie=c(),W=null,xe=0,He=0,Ne=!1,Ge=null,We=null,ct=1,ht=2,Vt=!1,Et=null,It=(R,H)=>{for(let U=0;U<o.length;U++)H.d[U].copy(R.d[U]);H.r.copy(R.r)},Kt=R=>{let[H,...U]=R.split("+");return{id:H,m:U}},vn=(R,H,U)=>{if(R.id[0]==="@"){let _e=R.id.slice(1),j=R.m.find(C=>/^x[\d.]+$/.test(C)),Fe=j?+j.slice(1):1,[,Se]=r.clips[_e],me=H*Fe;_(_e,w.test(_e)?Math.min(me,(Se-1.01)/r.fps):me,U);return}let J=Yt[R.id]?.live,ae=M(R.id,J?J(H):null);It(ae,U)},bt=(R,H,U)=>{for(let J of R.m){let ae=gs[J];if(ae){let _e=ae(H,U)||{};for(let j in _e){let Fe=st(..._e[j]),Se=l[j];if(j==="root")continue;let me=U.d[Se].clone(),C=me.clone().multiply(Fe),ge=C.multiply(me.invert()),be=Ce=>o.filter((k,oe)=>{let ue=o[oe];for(;ue;){if(ue===Ce)return!0;ue=s[l[ue]]}return!1});for(let Ce of be(j).filter(k=>/Foot/.test(j)||!/Thigh|Calf|Foot|Toe/.test(k)))U.d[l[Ce]].premultiply(ge)}_e.root&&U.r.add(ot(..._e.root))}}},Hn={to(R,H,U={}){let J=Kt(R);W&&(It(O,ye),Ne=!0),J.id==="same"&&(J.id=W?W.st.id:"stand",J.keep=!0);let ae=W&&W.st.id===J.id&&J.id[0]==="@"&&!w.test(J.id.slice(1));W={st:J,d:H,b:Math.min(J.id[0]==="@"?.7:Math.max(.5,H*(U.k??.6)),2.6),ct:ae?W.ct:0,feet:J.id[0]!=="@"&&!M(J.id).o.lie},xe=He;let _e=J.id[0]==="@"?null:M(J.id).o,j=/^@sit/.test(J.id)||J.id==="@standU";B.props=[...new Set([...U.props||[],..._e?.props||[],...j?["chair"]:[]])];let Fe=U.cam||_e?.cam||(j?"sit":"full");Fe!==We&&(We=Fe);for(let Se in he)he[Se]=0;for(let Se of J.m){let me=Wo[Se];me&&Object.assign(he,me)}_e?.face&&Object.assign(he,_e.face),W.br=J.m.find(Se=>/^(in|hold|out|high)$/.test(Se)),W.br0=nt,W.hi=J.m.includes("high")},tick(R,H){H||(He+=R);let U=He-xe;if(W){W.ct+=H?0:R,vn(W.st,W.ct,pe);let C=Math.min(1,U/W.b),ge=Ne?W.b<1.3?C>=1?1:1+Math.pow(2,-9*C)*Math.sin((C*7-.75)*Math.PI*.6667)*(C<1?1:0)*.55-.45*(1-_s(C*1.6)):_s(C):1;B.z=C;for(let be=0;be<o.length;be++)O.d[be].copy(ye.d[be]).slerp(pe.d[be],ge);O.r.copy(ye.r).lerp(pe.r,ge),bt(W.st,U,O),!W.br&&W.st.id[0]!=="@"&&(nt+=(.18+.14*Math.sin(He*1.5)-nt)*Math.min(1,R*2))}if(W?.br&&!H){let C=Math.min(1,U/Math.max(.2,W.d)),ge=.5-Math.cos(Math.PI*C)/2;nt=W.br==="in"||W.br==="high"?W.br0+(1-W.br0)*ge:W.br==="hold"?Math.max(W.br0,.96):W.br0*(1-ge)}let J=W?.hi?1:0;if(A("belly",(1-J)*nt*1.5),A("ribs",nt*(J?.4:.8)),A("chest",nt*(J?1.5:.35)),J)for(let C of["L","R"]){let ge=l[C+" Clavicle"],be=new ke().setFromAxisAngle(xs,(C==="L"?1:-1)*nt*13*Jt);for(let Ce=0;Ce<o.length;Ce++){let k=o[Ce],oe=!1;for(;k;){if(k===C+" Clavicle"){oe=!0;break}k=s[l[k]]}oe&&O.d[Ce].premultiply(be)}}u(O),ht-=R,ht<-.16&&(ht=2.2+Math.random()*3.5);let ae=ht<0?Math.sin(Math.PI*Math.min(1,-ht/.16)):0,_e=W?.st.m.find(C=>ys[C]);for(let C of un){let ge=he[C]||(hn[C]&&!he.browD&&!he.cp&&!he.frownL?hn[C]:0);_e&&(ge=Math.max(ge,ys[_e](C,He))),te[C]=(te[C]||0)+(ge-(te[C]||0))*Math.min(1,R*(_e?16:8));let be=te[C];(C==="blL"||C==="blR")&&(be=Math.max(be,W?.st.m.includes("noblink")?be:ae)),A(C,be)}let j=Fi[We]||Fi.full,Fe=Vt?0:Math.sin(He*.25)*(j.sw??3)*.4,Se=ot(...j.t);if(j.f){let C=d(j.f);Se.set(C.x+(j.o?.[0]||0),C.y+(j.o?.[1]||0),C.z+(j.o?.[2]||0))}let me=Ge?Math.min(1,R*3.2):1;Ge??={y:j.y||0,t:Se.clone(),a:j.a,e:j.e||4,d:j.d,w:j.w||.8},Ge.t.lerp(Se,me);for(let[C,ge]of[["y",j.y||0],["a",j.a],["e",j.e||4],["d",j.d],["w",j.w||.8]])Ge[C]+=(ge-Ge[C])*me;return B.cam={...Ge,a:Ge.a+(j.raw?0:Fe),raw:j.raw},B.breath=nt,B.hi=J,B.t=He,B},snap(){Ne=!1,Ge=null},still(R){Vt=R},at:d,turn:R=>O.d[l[R]]||O.d[l.Head],out:B,set:R=>{R(O),u(O)},blank:()=>{for(let R of O.d)R.identity();O.r.set(0,0,0),u(O)},pose:R=>{It(M(R),O),u(O)},ix:l,cur:O,put:()=>u(O)},nt=.2,hn={cp:.22,brow:.12},un=["jaw","aa","ee","eh","oh","oo","pp","ff","ss","nn","dd","kk","puck","funnel","puff","smile","cp","ck","part","frownL","frownR","press","tongue","tup","tdn","tl","tr","blL","blR","wide","brow","browO","browD","squint","nose","exL","inR","inL","exR","up","down"];return u(O),B.props=[],Hn};var Zt=(r,e,t)=>e[Math.floor(r*t)%e.length],ys={talk:(r,e)=>{let t=Zt(e,["aa","ee","oh","pp","eh","ss","aa","oo","dd"],5.5),n=.35+.35*Math.abs(Math.sin(e*2.1));return r===t?n:0},whisper:(r,e)=>{let t=Zt(e,["ee","ss","eh","dd","pp","oo"],5);return r===t?.42:0},big:(r,e)=>{let t=Zt(e,["aa","oh","ee","aa","oo","pp"],2.6);return r===t?.95:r==="jaw"&&/aa|oh/.test(t)?.35:0},fast:(r,e)=>{let t=Zt(e,["aa","pp","ee","dd","oh","kk","eh"],9);return r===t?.6:0},ptk:(r,e)=>{let t=Zt(e,["pp","aa","dd","aa","kk","aa"],6);return r===t?.65:0},trill:(r,e)=>r==="puck"?.45+.3*Math.sin(e*46):r==="pp"?.35+.35*Math.sin(e*46+1):r==="puff"?.35:0,siren:(r,e)=>r==="oo"?.75:r==="brow"?.35+.35*Math.sin(e*1.2):0,meemay:(r,e)=>{let t=Zt(e,["ee","eh","aa","oh","oo"],.9);return e*.9%1<.18?r==="pp"?.8:0:r===t?.8:0},chew:(r,e)=>r==="jaw"?.18+.18*Math.sin(e*5):r==="pp"?.3:0,sweep:(r,e)=>{let t=e*2.2;return r==="press"?.15:r==="puff"?0:r==="tl"?Math.max(0,Math.cos(t)):r==="tr"?Math.max(0,-Math.cos(t)):r==="tup"?Math.max(0,Math.sin(t)):r==="tdn"?Math.max(0,-Math.sin(t)):r==="jaw"?.3:0},count:(r,e)=>e*1.4%1<.55&&r===Zt(e,["aa","oo","ee","oh"],1.4)?.6:0,hey:(r,e)=>e/2.2%1<.35?r==="eh"?.8:r==="jaw"?.2:0:0,ho:(r,e)=>e/1.8%1<.35&&r==="oh"?.95:0},Wo={brow:{brow:.7,browO:.2},browD:{browD:.5},puck:{puck:.7},squint:{squint:.55,browD:.15},squint3:{squint:.18,brow:.08},look2:{squint:.35,browD:.3,press:.12},sss:{ss:.75,ee:.2},zzz:{ss:.65,ee:.2},hum:{pp:.35},nnn:{nn:.7,jaw:.06},ng:{jaw:.18,kk:.4},aah:{aa:.85,jaw:.2},open:{aa:.55,jaw:.12},ooh:{oo:.85},haa:{aa:.7},mee:{ee:.8},yawn:{jaw:.75,aa:.5,squint:.5,brow:.4},tongue:{tongue:.9,jaw:.42},jawd:{jaw:.4,aa:.15},blow:{puck:.6,funnel:.25},blowhard:{puck:.75,puff:.4},smile:{cp:.6,ck:.35},grin:{cp:1,ck:.7,part:.6,jaw:.16,squint:.25,brow:.15},warm:{cp:.62,ck:.4,squint:.12,brow:.12},sad:{frownL:.55,frownR:.55,brow:.7},worry:{brow:.75,browD:.25,press:.2},stern:{browD:.6,press:.3},angry:{browD:.85,press:.45,squint:.3},surprise:{wide:.7,browO:.8,brow:.5,jaw:.18},squeeze:{browD:1,squint:1,nose:1,press:.9,blL:.9,blR:.9},closed:{blL:1,blR:1},soft:{},press:{press:.7},alarm:{wide:1,browO:.7,brow:.7,jaw:.25},eyesL:{exL:.85,inR:.85},eyesR:{inL:.85,exR:.85},eyesU:{up:.8},eyesD:{down:.85,blL:.25,blR:.25},tired:{blL:.45,blR:.45,frownL:.15,frownR:.15},yes:{cp:.25,ck:.1},sniff:{nose:.5,squint:.2}};var bs=["Pelvis","Spine","Spine1","Spine2","Neck","Head","L Clavicle","L UpperArm","L Forearm","L Hand","L Finger0","L Finger01","L Finger02","L Finger1","L Finger11","L Finger12","L Finger2","L Finger21","L Finger22","L Finger3","L Finger31","L Finger32","L Finger4","L Finger41","L Finger42","R Clavicle","R UpperArm","R Forearm","R Hand","R Finger0","R Finger01","R Finger02","R Finger1","R Finger11","R Finger12","R Finger2","R Finger21","R Finger22","R Finger3","R Finger31","R Finger32","R Finger4","R Finger41","R Finger42","L Thigh","L Calf","L Foot","L Toe0","R Thigh","R Calf","R Foot","R Toe0"];var qo=r=>()=>(r=r*16807%2147483647)/2147483647,Re=(r,e,t,n,i={})=>{let a=i.j??5;for(let o=0;o<(i.n??3);o++)r.globalAlpha=(i.a??1)*(o?.35:.9),r.fillStyle=t,r.beginPath(),n.forEach(([l,s],h)=>{let[c,u]=n[(h+1)%n.length],d=l+(e()-.5)*a,m=s+(e()-.5)*a;h||r.moveTo(d,m),i.r?r.quadraticCurveTo(d,m,(l+c)/2,(s+u)/2):r.lineTo(d,m)}),r.closePath(),r.fill();r.globalAlpha=1},$e=(r,e,t,n)=>[[r,e],[r+t,e],[r+t,e+n],[r,e+n]],cn=(r,e,t,n,i,a=16,o=.22)=>Array.from({length:a},(l,s)=>{let h=s/a*6.283,c=1+(r()-.5)*o*2;return[e+Math.cos(h)*n*c,t+Math.sin(h)*i*c]}),lt=(r,e,t,n)=>{let i=r.createLinearGradient(0,e,0,t);return n.forEach((a,o)=>i.addColorStop(o/(n.length-1),a)),i},Yo=(r,e,t,n,i=900,a=.022)=>{for(let o=0;o<i;o++){r.globalAlpha=e()*a,r.fillStyle=e()>.5?"#fff":"#3a1a10";let l=3+e()*26;r.beginPath(),r.ellipse(e()*t,e()*n,l,l*(.3+e()*.5),e()*3,0,7),r.fill()}r.globalAlpha=1},Ui=(r,e,t,n,i,a,o,l=60)=>{for(let s=0;s<l;s++){let h=e()*6.283,c=Math.sqrt(e());Re(r,e,o[e()*o.length|0],cn(e,t+Math.cos(h)*i*c,n+Math.sin(h)*a*c,i*(.14+e()*.16),a*(.14+e()*.16),9,.4),{n:2,a:.75,r:1,j:3})}},ws=(r,e,t,n,i,a,o,l)=>{r.strokeStyle="#4a2a20",r.lineWidth=2,r.beginPath(),r.moveTo(e,t),r.quadraticCurveTo((e+n)/2,(t+i)/2+a*2,n,i),r.stroke();for(let s=1;s<o;s++){let h=s/o,c=(1-h)**2*e+2*h*(1-h)*(e+n)/2+h*h*n,u=(1-h)**2*t+2*h*(1-h)*((t+i)/2+a*2)+h*h*i;if(l){let d=r.createRadialGradient(c,u+6,0,c,u+6,26);d.addColorStop(0,"#ffd98acc"),d.addColorStop(1,"#ffd98a00"),r.fillStyle=d,r.fillRect(c-26,u-20,52,52)}r.fillStyle=l?"#fff0b8":["#d0392b","#e9b254","#2f8f86"][s%3],r.beginPath(),l?r.arc(c,u+6,4.5,0,7):(r.moveTo(c-8,u),r.lineTo(c+8,u),r.lineTo(c,u+20)),r.fill()}};var Ts={aangan(r,e,t){r.fillStyle=t?lt(r,0,640,["#1c2350","#4a3a78","#c8716a"]):lt(r,0,640,["#8fd0ea","#c5e8ef","#fdf0cf"]),r.fillRect(0,0,1500,640);for(let n=0;n<7;n++)Re(r,e,t?"#6a5490":"#ffffff",cn(e,e()*1500,60+e()*130,90+e()*90,18+e()*18),{a:.4,r:1,j:12});for(let n=0;n<9;n++){let i=n*185-40,a=80+e()*90;Re(r,e,t?["#3d3468","#4a3b70"][n%2]:["#f0c9a4","#e8b898","#d9c6b2"][n%3],$e(i,390-a,170,a+140),{a:.8}),Re(r,e,t?"#6e3a4a":"#c96f4c",[[i-12,390-a],[i+182,390-a],[i+160,355-a],[i+14,355-a]],{a:.9});for(let o=0;o<2;o++)Re(r,e,t&&e()>.4?"#ffd27a":t?"#2b2450":"#a9705a",$e(i+35+o*62,420-a,28,40),{a:.8})}Ui(r,e,1210,190,260,170,t?["#23405a","#2c5560","#1f3550"]:["#7fae52","#5f9648","#9cc466","#4d8444"],90),Re(r,e,t?"#3a2436":"#8a5a3c",[[1175,640],[1192,330],[1150,230],[1172,226],[1206,300],[1250,210],[1268,220],[1226,340],[1240,640]],{r:0}),Re(r,e,t?"#7a4664":"#f5dcb0",$e(0,450,1500,192),{j:3}),Re(r,e,t?"#8f5570":"#fff0cf",$e(0,444,1500,16),{j:2});for(let n=0;n<8;n++){let i=40+n*195;Re(r,e,t?"#5c3254":"#e4bd88",[[i,640],[i,530],[i+18,498],[i+45,484],[i+72,498],[i+90,530],[i+90,640]],{a:.85,j:2})}Re(r,e,t?"#5a2c3c":"#c7633f",$e(90,580,90,62),{j:3}),Ui(r,e,135,548,58,44,t?["#2b5a50"]:["#5f9648","#86b552"],16),ws(r,0,150,760,120,46,16,t),ws(r,760,120,1500,170,50,15,t),r.fillStyle=t?lt(r,640,900,["#6d4058","#4a2a44"]):lt(r,640,900,["#e9c08c","#d99f68"]),r.fillRect(0,640,1500,260);for(let n=0;n<5;n++){r.strokeStyle=t?"#3a203855":"#b97a4a55",r.lineWidth=2;let i=652+n*n*14;r.beginPath(),r.moveTo(0,i),r.lineTo(1500,i),r.stroke()}for(let n=-8;n<=8;n++)r.beginPath(),r.moveTo(750+n*100,640),r.lineTo(750+n*230,900),r.stroke()},stage(r,e,t){r.fillStyle=lt(r,0,640,["#5c0f1c","#8c1c28","#6a121e"]),r.fillRect(0,0,1500,640);for(let a=0;a<26;a++){let o=a*60;Re(r,e,a%2?"#a52a34":"#7a1622",[[o,0],[o+34,0],[o+42+e()*8,640],[o-6,640]],{a:.6,j:3})}for(let a of[0,1]){let o=l=>a?1500-l:l;Re(r,e,"#b8323a",[[o(0),0],[o(270),0],[o(250),180],[o(170),330],[o(110),640],[o(0),640]],{r:0});for(let l=0;l<4;l++)Re(r,e,"#8c1c28",[[o(40+l*58),0],[o(62+l*58),0],[o(50+l*30),340],[o(36+l*24),640],[o(22+l*24),640],[o(30+l*30),340]],{a:.6});Re(r,e,"#e9b254",$e(a?1310:60,318,130,18),{j:4})}Re(r,e,"#c23a3e",[[0,0],[1500,0],[1500,70],...Array.from({length:15},(a,o)=>[1450-o*100,o%2?70:112]),[0,70]],{r:1}),Re(r,e,"#e9b254",$e(0,0,1500,12),{j:2});let n=r.createRadialGradient(1500/2,520,30,1500/2,520,560);n.addColorStop(0,"#ffdf9e99"),n.addColorStop(1,"#ffdf9e00"),r.fillStyle=n,r.fillRect(0,0,1500,640),r.fillStyle=lt(r,640,900,["#a5643c","#7c4128"]),r.fillRect(0,640,1500,260),r.strokeStyle="#5a2c1a66",r.lineWidth=3;for(let a=-9;a<=9;a++)r.beginPath(),r.moveTo(750+a*95,640),r.lineTo(750+a*230,900),r.stroke();r.save(),r.translate(750,750),r.scale(1,.24);let i=r.createRadialGradient(0,0,20,0,0,430);i.addColorStop(0,"#ffe6ae"),i.addColorStop(.7,"#ffd98a66"),i.addColorStop(1,"#ffd98a00"),r.fillStyle=i,r.fillRect(-430,-430,860,860),r.restore()},studio(r,e,t){r.fillStyle=t?lt(r,0,640,["#6d5a78","#8f7488"]):lt(r,0,640,["#e9dfc9","#f6ecd6"]),r.fillRect(0,0,1500,640);let n=r.createLinearGradient(0,0,1500*.8,640);n.addColorStop(0,t?"#ffd8a055":"#ffffffcc"),n.addColorStop(1,"#ffffff00"),r.fillStyle=n,r.fillRect(0,0,1500,640);for(let i=0;i<12;i++)Re(r,e,t?"#7d6684":"#efe2c6",cn(e,e()*1500,e()*640,120+e()*140,50+e()*60),{a:.25,r:1,j:20});Re(r,e,t?"#8a6a74":"#d9bf98",$e(0,620,1500,20),{j:2}),r.fillStyle=t?lt(r,640,900,["#5c4352","#48323f"]):lt(r,640,900,["#d4a77a","#bd8a5c"]),r.fillRect(0,640,1500,260)},room(r,e,t){r.fillStyle=t?lt(r,0,640,["#4b3560","#7a4d68"]):lt(r,0,640,["#f7d9a8","#f9e8c4"]),r.fillRect(0,0,1500,640),Re(r,e,t?"#5e4170":"#f0c78e",$e(0,490,1500,152),{j:3,a:.8}),Re(r,e,"#8a5236",$e(140,130,290,300),{j:4}),Re(r,e,t?"#1f2a5a":"#a5dcee",$e(158,148,254,264),{j:2}),t?Re(r,e,"#fff0c4",cn(e,340,210,26,26,14,.05),{r:1,j:1}):Ui(r,e,330,300,80,80,["#7fae52","#9cc466"],14),Re(r,e,"#8a5236",$e(279,130,12,300),{j:2});for(let n of[0,1])Re(r,e,t?"#8c2a48":"#d9604a",n?[[408,110],[470,110],[466,470],[438,470],[420,300]]:[[162,110],[100,110],[104,470],[132,470],[150,300]],{r:0,a:.95});Re(r,e,"#6d3d28",$e(84,104,402,12),{j:2}),Re(r,e,"#8a5236",$e(1040,250,330,16),{j:2}),[["#7c1420",34,92],["#2f8f86",26,80],["#e9b254",30,98],["#4a5a88",24,74],["#c7633f",36,86]].reduce((n,[i,a,o])=>(Re(r,e,i,$e(n,250-o,a,o),{j:2}),n+a+4),1060),Re(r,e,t?"#2b5a50":"#5f9648",cn(e,1310,212,36,40,14,.4),{r:1});for(let[n,i,a]of[[640,"#7c1420","#e9b254"],[800,"#2f6f78","#f7e6c0"]])Re(r,e,"#fff6e0",$e(n,150,120,164),{j:3}),Re(r,e,i,$e(n+9,159,102,146),{j:2}),Re(r,e,a,cn(e,n+60,222,28,36,14,.1),{r:1,j:2}),r.fillStyle=i,r.beginPath(),r.arc(n+50,216,4,0,7),r.arc(n+70,216,4,0,7),r.fill();r.fillStyle=t?lt(r,640,900,["#6b3c42","#4c2834"]):lt(r,640,900,["#d59a66","#bb7a48"]),r.fillRect(0,640,1500,260),Re(r,e,t?"#8c2a48":"#c7473f",[[330,680],[1170,680],[1330,850],[170,850]],{j:4,a:.85}),Re(r,e,"#e9b254",[[372,696],[1128,696],[1262,830],[238,830]],{j:4,a:.35})},set(r,e,t){Ts.aangan(r,e,t);for(let n of[190,1290]){r.strokeStyle="#2a1a20",r.lineWidth=8,r.beginPath(),r.moveTo(n,710),r.lineTo(n,220),r.moveTo(n,630),r.lineTo(n-50,720),r.moveTo(n,630),r.lineTo(n+50,720),r.stroke(),Re(r,e,"#33232a",[[n-50,150],[n+50,170],[n+50,240],[n-50,250]],{j:2});let i=r.createRadialGradient(n+(n<700?50:-50),205,5,n+(n<700?50:-50),205,190);i.addColorStop(0,"#fff3c8ee"),i.addColorStop(1,"#fff3c800"),r.fillStyle=i,r.fillRect(n-240,0,480,420)}}},Zo={},As=(r,e)=>Zo[r+(e?1:0)]??=(()=>{let t=document.createElement("canvas");t.width=1500,t.height=900;let n=t.getContext("2d"),i=qo(r.length*7919+(e?3:1));return Ts[r](n,i,e),Yo(n,i,1500,900),{c:t,W:1500,H:900,B:640,ppm:190}})();var re=(r=0,e=0,t=0)=>new ze(r,e,t),Pt=Math.PI/180,ne="#1b1014",zt=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),_t=(r,e,t)=>r+(e-r)*t,Jo=(r,e,t)=>(t=zt((t-r)/(e-r)),t*t*(3-2*t)),Vn={f:{id:"f",name:"Woman",skin:"#c98556",shade:"#a9643f",hair:"#20141c",sheen:"#5b4a86",top:"#c2314b",top2:"#961f3a",trim:"#f0b64a",leg:"#fbeed3",leg2:"#dcc5a0",sh:.142,ch:[.128,.1],wa:[.1,.082],hip:[.142,.115],arm:.031,fore:.026,thigh:.068,calf:.046,kurta:.62,sleeve:.62,lash:1,bindi:"#c2142c",ring:"#f0b64a",lip:"#c8473f",blush:.5,rx:.174,ry:.214},m:{id:"m",name:"Man",skin:"#b97546",shade:"#985733",hair:"#17131c",sheen:"#40558c",top:"#1f8a83",top2:"#146560",trim:"#f3e3bd",leg:"#4a4058",leg2:"#352c42",sh:.172,ch:[.152,.108],wa:[.126,.096],hip:[.134,.108],arm:.037,fore:.031,thigh:.07,calf:.05,kurta:0,sleeve:.5,lash:0,stub:.16,lip:"#9c5140",blush:.18,rx:.175,ry:.222},t:{id:"t",name:"Transgender",skin:"#c07c4e",shade:"#9f5d39",hair:"#241420",sheen:"#7a4a8e",top:"#6b3fa0",top2:"#4d2a7a",trim:"#f6c453",leg:"#f6e9d2",leg2:"#d8c2a2",sh:.158,ch:[.138,.102],wa:[.112,.088],hip:[.138,.11],arm:.034,fore:.029,thigh:.069,calf:.048,kurta:.7,sleeve:.8,lash:1,ring:"#f0b64a",stud:1,lip:"#bf3f52",blush:.4,rx:.175,ry:.217,stole:"#ee8a3c"}},$o=(r,e)=>{let t=document.createElement("canvas");return t.width=r,t.height=e,t},rt=(r,e=7)=>{let t=[];if(r.length===2)t.push(...r);else{t.push(r[0]);for(let d=1;d<r.length-1;d++){let m=r[d-1],f=r[d],p=r[d+1],b=.42,S=f.map((q,M)=>_t(q,m[M],b)),I=f.map((q,M)=>_t(q,p[M],b));for(let q=0;q<=e;q++){let M=q/e;t.push([0,1,2].map(_=>(1-M)**2*S[_]+2*M*(1-M)*f[_]+M*M*I[_]))}}t.push(r.at(-1))}let n=[],i=[],a=0,o=1;for(let d=0;d<t.length;d++){let m=t[Math.max(0,d-1)],f=t[Math.min(t.length-1,d+1)],p=f[0]-m[0],b=f[1]-m[1],S=Math.hypot(p,b);S>.01&&(a=-b/S,o=p/S);let[I,q,M]=t[d];n.push([I+a*M,q+o*M]),i.push([I-a*M,q-o*M])}let l=new Path2D,s=[...n,...i.reverse()],h=0;s.forEach((d,m)=>{m?l.lineTo(...d):l.moveTo(...d);let f=s[(m+1)%s.length];h+=d[0]*f[1]-f[0]*d[1]}),l.closePath();let c=t[0],u=t.at(-1);for(let d of[c,u])l.moveTo(d[0]+d[2],d[1]),l.arc(d[0],d[1],d[2],0,h<0?-6.2831:6.2831,h<0);return l},kt=(r,e,t,n=!0)=>{let i=e.length;n&&r.moveTo(...e[0]);for(let a=0;a<(t?i:i-1);a++){let o=e[t?(a+i-1)%i:Math.max(0,a-1)],l=e[a],s=e[(a+1)%i],h=e[t?(a+2)%i:Math.min(i-1,a+2)],c=6;r.bezierCurveTo(l[0]+(s[0]-o[0])/c,l[1]+(s[1]-o[1])/c,s[0]-(h[0]-l[0])/c,s[1]-(h[1]-l[1])/c,s[0],s[1])}return r},$t=r=>{let e=new Path2D;return r.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),e.closePath(),e},Es=(r,e)=>{let t=Ss(e),n=Vn[r]||Vn.f,i=null,a=0,o=t.at;return{rig:t,set(s,h){n={...Vn[s]||Vn.f,...h},i=null},get look(){return n},view(s,h,c,u={}){let d=h/c,m=s.f==="Head"?1:0,f=s.d*Math.max(1,(s.w||.8)/Math.max(.45,d)),p=2.2,b=f*p,S=c/2/Math.tan(13.5*Pt)*p*(u.zoom||1),I=s.a*Pt,q=s.e*Pt,M=re(-Math.sin(I)*Math.cos(q),-Math.sin(q),-Math.cos(I)*Math.cos(q)),_=re(Math.cos(I),0,-Math.sin(I)),w=_.clone().cross(M),F=s.t.clone().sub(M.clone().multiplyScalar(b)),te=u.x??h/2,he=u.y??c/2;return{W:h,H:c,D:b,f:S,fw:M,rt:_,up:w,eye:F,a:s.a,s:S/b,p(A){let B=A.x-F.x,O=A.y-F.y,pe=A.z-F.z,ye=B*M.x+O*M.y+pe*M.z,ie=S/ye;return[te+(B*_.x+O*_.y+pe*_.z)*ie,he-(B*w.x+O*w.y+pe*w.z)*ie,ye,ie]},dir(A){return[A.dot(_),-A.dot(w),A.dot(M)]}}},draw(s,h,c,u={}){a++;let d=u.still?0:1,m=y=>d?Math.sin(a*2.399+y*12.9898)*.35:0,f=h.s,p=Math.max(1.6,f*.0085),b=t.turn("Head"),S=t.turn("Spine2"),I=t.turn("Spine1"),q=t.turn("Pelvis"),M=[],_=(y,g,L,v)=>re(g,L,v).applyQuaternion(y),w=(y,g)=>M.push([y,g]),F=(y,g,L,v)=>{s.strokeStyle=ne,s.lineWidth=p*2,s.lineJoin=s.lineCap="round",s.stroke(y),s.fillStyle=L||g,s.fill(y),L&&(s.save(),s.clip(y),s.translate(-(v??f*.03)*.8,-(v??f*.03)*.15),s.fillStyle=g,s.fill(y),s.restore())},te=o("Head"),he=_(b,0,1,0),A=_(b,0,0,1),B=_(b,1,0,0),O=n.rx,pe=n.ry,ye=te.clone().addScaledVector(he,pe*.8).addScaledVector(A,.028),ie=te.clone().addScaledVector(he,.075).addScaledVector(A,.03),W=y=>{let g=y.clone().sub(ie),L=g.length(),v=1-Jo(.15,.34,L);if(v<=0)return y.clone();let V=g.dot(B),X=g.dot(he),T=g.dot(A),x=ye.clone().addScaledVector(B,V*2.3).addScaledVector(he,X*1.62-0).addScaledVector(A,T*1.42);return y.clone().lerp(x,v)},xe=(y,g)=>{let L=h.p(y);return[L[0],L[1],g*L[3],L[2]]},He=o("Neck"),Ne=-A.dot(h.fw);for(let y of["L","R"]){let g=y==="L"?1:-1,L=o(y+" Clavicle"),v=o(y+" UpperArm"),V=v.clone().add(_(S,g*(n.sh-.165),-.012,0)),X=o(y+" Forearm"),T=o(y+" Hand"),x=t.ix[y+" Finger22"]!=null?o(y+" Finger22"):o(y+" Finger2"),N=x.distanceTo(ie)<T.distanceTo(ie)?x:T,Q=T.clone().add(W(N).sub(N)),K=Q.clone().sub(T),D=X.clone().addScaledVector(K,.35),Y=xe(V,n.arm*1.12),Z=xe(D,n.arm*.92),E=xe(Q,n.fore*.86),z=n.sleeve,ee=$=>{let Me=$*2;return Me<=1?Y.map((Ie,Ue)=>_t(Ie,Z[Ue],Me)):Z.map((Ie,Ue)=>_t(Ie,E[Ue],Me-1))},se=[0,1,2,3,4].map($=>{let Me=[`${y} Finger${$}`,`${y} Finger${$}1`,`${y} Finger${$}2`].map(Ue=>t.ix[Ue]==null?null:o(Ue)).filter(Boolean),Ie=Me.at(-1).clone().addScaledVector(Me.at(-1).clone().sub(Me.at(-2)),$?.95:.8);return[...Me,Ie].map(Ue=>Ue.clone().add(K).clone().sub(Q).multiplyScalar(1.22).add(Q))}),le=se[2][0].clone().lerp(Q,.4).lerp(se[4][0],.18),fe=_t(Z[3],E[3],.7),ce=fe-h.p(o("Spine1"))[2];w(Math.min(fe,(Z[3]+E[3])/2)-(ce<0?.06:-.02),()=>{F(rt([Y,Z,E]),n.skin,n.shade,f*n.fore*.55);let $=[Y,...z>.5?[Z]:[],ee(z)].map((De,qe,pt)=>[De[0],De[1],De[2]*(qe===pt.length-1?1.42:qe?1.3:1.22)]);F(rt($),n.top,n.top2,f*n.arm*.6);{let De=xe(V.clone().add(_(S,-g*n.arm*1.15,-.006,0)),n.arm*1.22);s.fillStyle=n.top,s.beginPath(),s.arc(De[0],De[1],De[2]-p*.2,0,7),s.fill(),s.beginPath(),s.arc($[0][0],$[0][1],$[0][2]-p*.6,0,7),s.fill()}let Me=$.at(-1),Ie=$.at(-2),Ue=Math.hypot(Me[0]-Ie[0],Me[1]-Ie[1])||1,de=-(Me[1]-Ie[1])/Ue,Pe=(Me[0]-Ie[0])/Ue,Oe=Me[2]*1.03;{let De=[Me[0]-(Me[0]-Ie[0])/Ue*Oe*.35,Me[1]-(Me[1]-Ie[1])/Ue*Oe*.35];s.strokeStyle=n.trim,s.lineWidth=p*2.4,s.beginPath(),s.moveTo(De[0]+de*Oe*.9,De[1]+Pe*Oe*.9),s.lineTo(De[0]-de*Oe*.9,De[1]-Pe*Oe*.9),s.stroke()}if(n.ring&&z<.9){let De=[_t(Z[0],E[0],.93),_t(Z[1],E[1],.93)],qe=[E[0]-Z[0],E[1]-Z[1]],pt=Math.hypot(...qe)||1;s.lineWidth=p*1.8;for(let[Qt,Fs]of[[0,n.trim],[p*2.2,"#d0392b"]])s.strokeStyle=Fs,s.beginPath(),s.moveTo(De[0]-qe[0]/pt*Qt-qe[1]/pt*E[2]*1.15,De[1]-qe[1]/pt*Qt+qe[0]/pt*E[2]*1.15),s.lineTo(De[0]-qe[0]/pt*Qt+qe[1]/pt*E[2]*1.15,De[1]-qe[1]/pt*Qt-qe[0]/pt*E[2]*1.15),s.stroke()}let Je=se.map((De,qe)=>[De.map((pt,Qt)=>xe(pt,(qe?.0125:.0145)*(1-Qt*.06))),qe]).sort((De,qe)=>qe[0][3][3]-De[0][3][3]),Be=Je.findIndex(De=>De[1]===0),Ht=rt([xe(Q,.024),xe(le,.036)]);s.strokeStyle=ne,s.lineWidth=p*2,s.stroke(Ht);for(let[De]of Je){let qe=rt(De,4);s.strokeStyle=ne,s.lineWidth=p*1.7,s.stroke(qe),s.fillStyle=n.skin,s.fill(qe)}s.fillStyle=n.skin,s.fill(Ht);let Xn=xe(Q,n.fore*.8);if(s.beginPath(),s.arc(Xn[0],Xn[1],Xn[2],0,7),s.fill(),Be>2){let De=rt(Je[Be][0],4);s.lineWidth=p*1.5,s.stroke(De),s.fill(De),s.fill(rt([Je[Be][0][0],xe(le,.022)]))}})}let Ge={};for(let y of["L","R"]){let g=y==="L"?1:-1,L=o(y+" Thigh").add(_(q,g*(n.hip[0]-.142)*.5,0,0)),v=o(y+" Calf"),V=o(y+" Foot"),X=o(y+" Toe0"),T=[xe(L,n.thigh),xe(v,n.calf*1.12),xe(V,n.calf*.72)];Ge[y]={A:T,h:L,k:v};let x=X.clone().sub(V),N=X.clone().addScaledVector(x.clone().setLength(1),.062),Q=V.clone().addScaledVector(x.clone().setLength(1),-.028).add(_(t.turn(y+" Foot"),0,-.045,0)),K=v.clone().sub(L).normalize().dot(_(q,0,-1,0))<.55,D=h.p(o("Spine1"))[2];w(!n.kurta&&K&&T[1][3]<D-.1?(T[0][3]+T[1][3]*2+T[2][3])/4:Math.max(D+.06,(T[0][3]+T[1][3]*2+T[2][3])/4+.04),()=>{let Y=rt([xe(Q,.032),xe(X.clone().add(_(t.turn(y+" Foot"),0,-.002,0)),.036),xe(N,.026)]),Z=rt([T[2],xe(Q,.03)]);s.strokeStyle=ne,s.lineWidth=p*2,s.lineJoin="round",s.stroke(Y),s.stroke(Z),s.fillStyle=n.shoe||n.skin,s.fill(Y),s.fillStyle=n.skin,s.fill(Z),n.shoe&&(s.fillStyle=n.shoe,s.fill(Y));let E=xe(N.clone().add(_(t.turn(y+" Foot"),g*-.012,.014,0)),.01);s.lineWidth=p*.8,s.beginPath(),s.arc(E[0],E[1],E[2],2.6,5.6),s.stroke(),F(rt(T),n.leg,n.leg2,f*n.calf*.6);let z=T[2],ee=T[1],se=Math.hypot(z[0]-ee[0],z[1]-ee[1])||1,le=[-(z[1]-ee[1])/se*z[2],(z[0]-ee[0])/se*z[2]];s.strokeStyle=ne,s.lineWidth=p*.9,s.beginPath(),s.moveTo(z[0]+le[0]*.8,z[1]+le[1]*.8),s.lineTo(z[0]-le[0]*.8,z[1]-le[1]*.8),s.stroke()})}let We=o("Pelvis"),ct=o("Spine1"),ht=o("Spine2"),Vt=o("Spine"),Et=c.belly||0,It=c.ribs||0,Kt=c.chest||0,vn=o("L UpperArm").lerp(o("R UpperArm"),.5),bt=(y,g,L,v,V=0)=>{let X=h.p(y.clone().add(_(g,0,0,V))),T=h.dir(_(g,1,0,0)),x=h.dir(_(g,0,0,1));return{c:X,l:[T[0]*L*X[3],T[1]*L*X[3]],z:[x[0]*v*X[3],x[1]*v*X[3]]}},Hn=He.clone().add(_(S,0,-.005,0)),nt=[bt(Hn,S,.052,.05),bt(vn.clone().add(_(S,0,.028,0)),S,n.sh*.82,.068,0),bt(vn.clone().add(_(S,0,-.03,0)),S,n.sh*1.02,.088+Kt*.012,.01),bt(ht.clone().add(_(S,0,0,0)),S,n.ch[0]+It*.022+Kt*.012,n.ch[1]+Kt*.03+It*.008,.018+Kt*.014),bt(ct.clone().add(_(I,0,.035,0)),I,n.wa[0]+It*.026+Et*.008,n.wa[1]+Et*.022+It*.008,.012+Et*.018),bt(ct.clone().lerp(Vt,.6),I,n.wa[0]*1.03+Et*.016,n.wa[1]+Et*.04,.012+Et*.034),bt(We.clone().add(_(q,0,.01,0)),q,n.hip[0],n.hip[1]+Et*.012,0),bt(We.clone().add(_(q,0,-.075,0)),q,n.hip[0]*.96,n.hip[1]*.92,0)],hn=y=>nt.map((g,L)=>{let v=nt[Math.max(0,L-1)].c,V=nt[Math.min(nt.length-1,L+1)].c,X=Math.hypot(V[0]-v[0],V[1]-v[1])||1,T=[-(V[1]-v[1])/X,(V[0]-v[0])/X],x=Math.hypot(g.l[0]*T[0]+g.l[1]*T[1],g.z[0]*T[0]+g.z[1]*T[1]);return[g.c[0]+T[0]*x*y+m(L)*p*.4,g.c[1]+T[1]*x*y]}),un=hn(1),R=hn(-1).reverse(),H=new Path2D;kt(H,un),H.lineTo(...R[0]),kt(H,R,!1,!1),H.closePath();let U=nt.slice(2).map((y,g)=>{let L=new Path2D,v=Array.from({length:18},(V,X)=>{let T=X/18*6.283;return[y.c[0]+Math.cos(T)*y.l[0]+Math.sin(T)*y.z[0],y.c[1]+Math.cos(T)*y.l[1]+Math.sin(T)*y.z[1]]});return $t(v)}),J=[];if(n.kurta)for(let y of["L","R"]){let{A:g}=Ge[y],L=n.kurta,v=L<1?g[0].map((V,X)=>_t(V,g[1][X],L)):g[1];J.push([[g[0][0],g[0][1],g[0][2]*1.3],[v[0],v[1],v[2]*1.72]])}let ae=(h.p(ct)[2]*2+h.p(We)[2])/3,_e=_(S,0,0,1).dot(h.fw)>.1;w(ae+.02,()=>{let y=[H,...U];if(J.length){y.push(...J.map(K=>rt(K)));let[x,N]=J;Math.hypot(x[1][0]-N[1][0],x[1][1]-N[1][1])<f*.42&&y.push($t([x[0],x[1],N[1],N[0]]),$t([x[0],N[1],x[1],N[0]]),rt([x[1],N[1]]))}s.strokeStyle=ne,s.lineWidth=p*2,s.lineJoin="round";for(let x of y)s.stroke(x);s.fillStyle=n.top;for(let x of y)s.fill(x);s.save();let g=new Path2D;for(let x of y)g.addPath(x);s.clip(g),s.fillStyle=n.top2;let L=f*.045;s.globalAlpha=.75;let v=new Path2D;R.forEach((x,N)=>N?v.lineTo(...x):v.moveTo(...x));let V=h.rt,X=un[3][0]>R.at(-4)[0]?un:[...R].reverse(),T=X.map(x=>[x[0]-L,x[1]]);if(s.fill($t([...X.map(x=>[x[0]+L*3,x[1]]),...T.reverse()])),s.globalAlpha=1,J.length){s.strokeStyle=n.trim,s.lineWidth=p*2.6;let[x,N]=J,Q=Math.hypot(x[1][0]-N[1][0],x[1][1]-N[1][1])<f*.42;for(let K of J){let D=[K[1][0]-K[0][0],K[1][1]-K[0][1]],Y=Math.hypot(...D)||1,Z=K[1][2];s.beginPath(),s.ellipse(K[1][0]+D[0]/Y*Z*.62,K[1][1]+D[1]/Y*Z*.62,Z*1.1,Z*.12,Math.atan2(D[1],D[0])+Math.PI/2,0,7),s.stroke()}}if(s.restore(),!_e){let x=(N,Q,K)=>h.p(ht.clone().add(_(S,N,Q,K)));if(n.kurta){let N=x(0,.13,.085),Q=x(0,0,.12),K=x(.05,.15,.06),D=x(-.05,.15,.06);s.fillStyle=n.skin,s.strokeStyle=ne,s.lineWidth=p;let Y=new Path2D;Y.moveTo(K[0],K[1]),Y.quadraticCurveTo(...x(.035,.07,.1).slice(0,2),...N.slice(0,2).map((Z,E)=>_t(Z,Q[E],.42))),Y.quadraticCurveTo(...x(-.035,.07,.1).slice(0,2),D[0],D[1]),s.fill(Y),s.strokeStyle=n.trim,s.lineWidth=p*3,s.stroke(Y),s.strokeStyle=ne,s.lineWidth=p*.7,s.stroke(Y),s.fillStyle=n.trim;for(let Z=0;Z<3;Z++){let E=x(0,.045-Z*.045,.122);s.beginPath(),s.arc(E[0],E[1],f*.006,0,7),s.fill()}}else{let N=x(.062,.15,.05),Q=x(-.062,.15,.05),K=x(0,.085,.1);s.strokeStyle=n.trim,s.lineWidth=p*3.4,s.beginPath(),s.moveTo(N[0],N[1]),s.quadraticCurveTo(K[0],K[1],Q[0],Q[1]),s.stroke(),s.strokeStyle=ne,s.lineWidth=p*.8,s.stroke();let D=[[.085,.03],[.035,.03],[.035,-.03],[.06,-.045],[.085,-.03]].map(([Z,E])=>x(Z,E,.115));s.fillStyle=n.trim,s.globalAlpha=.9;let Y=$t(D);s.fill(Y),s.globalAlpha=1,s.stroke(Y)}}if(n.stole){let x=(K,D,Y,Z=S,E=ht)=>h.p(E.clone().add(_(Z,K,D,Y))),N=_e?-1:1,Q=K=>{let D=[x(K*.55,.165,0),x(K*1.15,.1,.085*N),x(K*1.05,-.06,.128*N),xe(ct.clone().add(_(I,K*.95,-.02,(.115+Et*.03)*N)),.03),xe(We.clone().add(_(q,K*.9,.03,.125*N)),.036)].map((E,z)=>[E[0],E[1],f*[.022,.03,.033,.036,.04][z]]),Y=rt(D);F(Y,n.stole,"#c9641f",f*.022);let Z=D.at(-1);s.strokeStyle=n.trim,s.lineWidth=p*1.6,s.beginPath(),s.moveTo(Z[0]-Z[2]*.8,Z[1]+Z[2]*.2),s.lineTo(Z[0]+Z[2]*.8,Z[1]+Z[2]*.2),s.stroke()};if(_e){let K=x(.09,.14,-.05),D=x(0,.09,-.1),Y=x(-.09,.14,-.05);F(rt([[K[0],K[1],f*.026],[D[0],D[1],f*.036],[Y[0],Y[1],f*.026]]),n.stole,"#c9641f",f*.02)}else Q(.075),Q(-.075)}});let j=h.p(He)[2],Fe=xe(He.clone().add(_(S,0,-.02,0)),.05),Se=xe(te.clone().lerp(ye,.25),.047);w(Math.max(Math.min(ae+.03,j+.03),h.p(ye)[2]-.045),()=>F(rt([Fe,Se]),n.skin,n.shade,f*.05));let me=h.p(ye),C=me[3],ge=y=>h.dir(y),be=ge(he),Ce=ge(B),k=ge(A),oe=Math.atan2(be[0],-be[1]),ue=C*Math.hypot(pe*Math.hypot(be[0],be[1]),O*.95*Math.abs(be[2])),Te=C*O,Xe=(c.jaw||0)*.1+(c.aa||0)*.045+(c.oh||0)*.03,Ke=(c.puff||0)*.1,we=(y,g,L=1)=>{let v=y*Pt,V=g*Pt,X=Math.sin(v)*Math.cos(V),T=Math.sin(V),x=Math.cos(v)*Math.cos(V),N=[X*Ce[0]+T*be[0]+x*k[0],X*Ce[1]+T*be[1]+x*k[1],X*Ce[2]+T*be[2]+x*k[2]],Q=pe*(T<0,1),K=C*L;return[me[0]+(X*O*Ce[0]+T*Q*be[0]+x*O*k[0])*K,me[1]+(X*O*Ce[1]+T*Q*be[1]+x*O*k[1])*K,-N[2]]},je=Math.cos(oe),ut=Math.sin(oe),at=(y,g)=>[me[0]+y*je-g*ut,me[1]+y*ut+g*je],wt=Ce[2]*Math.sign(1)*0,Tt=(y=1,g=0)=>Array.from({length:26},(L,v)=>{let V=v/26*6.283,X=Math.cos(V),T=Math.sin(V),x=Math.max(0,T),N=Te*X*(1-.16*x*x+.03*(T<0?-T:0))*(1+Ke*Math.exp(-((T-.45)**2)*9)),Q=ue*T+x**3*Xe*C*.9;return at(N*y,Q*y-g)}),xt=Ne,jt={p:kt(new Path2D,Tt(),!0)},Gt=y=>{let g=we(y*88,-6,1.02);if(g[2]<-.35)return;let v=C*.03*(.5+.5*Math.abs(k[0])+.4),V=C*.045;s.save(),s.translate(g[0],g[1]),s.rotate(oe);let X=new Path2D;if(X.ellipse(0,0,v,V,0,0,7),s.restore(),s.save(),s.translate(g[0],g[1]),s.rotate(oe),s.strokeStyle=ne,s.lineWidth=p*2,s.stroke(X),s.fillStyle=n.skin,s.fill(X),s.lineWidth=p*.8,s.beginPath(),s.arc(0,0,v*.5,-1.8,1.6),s.stroke(),n.ring){let T=Math.sin(a*.7)*.08;s.rotate(-oe+T),s.translate(0,V*.95),s.fillStyle=n.ring,s.lineWidth=p*.9,s.beginPath(),s.arc(0,0,C*.007,0,7),s.fill(),s.beginPath(),s.moveTo(-C*.016,C*.03),s.quadraticCurveTo(0,-C*.004,C*.016,C*.03),s.closePath(),s.fill(),s.stroke();for(let x of[-1,0,1])s.beginPath(),s.arc(x*C*.01,C*.036,C*.0042,0,7),s.fill()}s.restore()},Wn={f:y=>{let g=Math.abs(y);return g<8?58:g<60?56-(g-8)*.5:g<100?30-(g-60)*.95:-8-(g-100)*.42},m:y=>{let g=Math.abs(y+0);return g<48?42+4*Math.sin(y*.09):g<72?42-(g-48)*1.1:g<88?14-(g-72)*1.3:g<112?-7+(g-88)*.1:-6-(g-112)*.45},t:y=>{let g=y+26;return Math.abs(g)<6?60:g>0?g<92?58-g*.56:g<128?6-(g-92)*.5:-12-(g-128)*.4:g>-50?58+g*.6:g>-76?28+(g+50)*1.1:-1+(g+76)*.35}}[At()];function At(){return n.id}let Oi=()=>{let g=Array.from({length:90},(T,x)=>{let N=x*360/90-180;return we(N,Math.max(-46,Wn(N)),1.012)}),L=g.map(T=>T[2]>=-.02),v=we(0,90)[2]>0,V;if(L.every(Boolean)){if(!v)return;V=kt(new Path2D,g.filter((T,x)=>x%3===0),!0)}else if(L.some(Boolean)){let T=[0,0];for(let ee=0;ee<90;ee++)if(L[ee]&&!L[(ee+90-1)%90]){let se=0;for(;se<90&&L[(ee+se)%90];)se++;se>T[1]&&(T=[ee,se])}let x=Array.from({length:T[1]},(ee,se)=>g[(T[0]+se)%90]),N=ee=>{let se=ee[0]-me[0],le=ee[1]-me[1];return Math.atan2((-se*ut+le*je)/ue,(se*je+le*ut)/Te)},Q=N(x.at(-1)),K=N(x[0]),D=-Math.PI/2,Y=(ee,se,le)=>{let fe=(se-ee)*le;for(;fe<0;)fe+=6.283185;for(;fe>6.283185;)fe-=6.283185;return fe},Z=we(0,90,.9),E=At()==="m"?ee=>1.05+.085*Math.sin(ee*Math.PI)+.045*Math.sin(ee*Math.PI*6.5+.6)*Math.sin(ee*Math.PI):At()==="t"?ee=>1.06+.055*Math.sin(ee*Math.PI)+.012*Math.sin(ee*22):ee=>1.035+.03*Math.sin(ee*Math.PI)-(Math.abs(ee-.5)<.05&&xt>.3?.015:0),z=ee=>{let se=Y(Q,K,ee),le=Math.max(8,Math.round(se/.14)),fe=[];for(let $=0;$<=le;$++){let Me=$/le,Ie=Q+ee*se*Me,Ue=E(Me),de=Math.max(0,Math.sin(Ie));fe.push(at(Te*Math.cos(Ie)*(1-.16*de*de)*Ue,ue*Math.sin(Ie)*Ue))}let ce=new Path2D;return kt(ce,x.filter(($,Me)=>Me%3===0||Me===x.length-1)),ce.lineTo(...fe[0]),kt(ce,fe,!1,!1),ce.closePath(),ce};Z[2]>.55?(V=z(1),s.save(),s.setTransform(1,0,0,1,0,0),s.isPointInPath(V,Z[0],Z[1])||(V=z(-1)),s.restore()):V=z(Y(Q,D,1)<Y(Q,K,1)?1:-1)}else{if(!v)return;V=kt(new Path2D,Tt(1.05),!0)}s.fillStyle=n.hair,s.strokeStyle=ne,s.lineWidth=p*1.8,s.stroke(V),s.fill(V),s.save(),s.clip(V),s.strokeStyle=n.sheen,s.lineCap="round",s.globalAlpha=.9;let X=At()==="m"?[[-34,60],[-10,66],[14,64],[40,56]]:[[-46,44],[-32,54],[30,54],[46,43],[60,30]];for(let[T,x]of X){let N=[0,1,2,3,4].map(Q=>we(T+(At()==="m"?Q*3:T*.02*Q*-1),x+Q*5.5-6,1.03));N[2][2]<.05||(s.lineWidth=C*.0085,s.beginPath(),N.forEach((Q,K)=>K?s.lineTo(Q[0],Q[1]):s.moveTo(Q[0],Q[1])),s.stroke())}if(At()!=="m"){for(let N of[150,180,210]){let Q=[0,1,2,3].map(K=>we(N,10+K*14,1.03));Q[1][2]<.05||(s.lineWidth=C*.0085,s.beginPath(),Q.forEach((K,D)=>D?s.lineTo(K[0],K[1]):s.moveTo(K[0],K[1])),s.stroke())}s.strokeStyle="#00000077";let T=At()==="t"?-26:0,x=[...Array(7)].map((N,Q)=>we(T,58+Q*10,1.05));x[1][2]>0&&(s.lineWidth=p*1.1,s.beginPath(),x.forEach((N,Q)=>Q?s.lineTo(N[0],N[1]):s.moveTo(N[0],N[1])),s.stroke())}if(s.restore(),At()==="m"&&xt>-.2){let T=we(8,74,1.1),x=we(20,80,1.27),N=we(26,70,1.1);s.strokeStyle=ne,s.lineWidth=C*.012,s.beginPath(),s.moveTo(T[0],T[1]),s.quadraticCurveTo(x[0],x[1],...we(34,74,1.24).slice(0,2)),s.stroke()}},Bi=()=>{let y=At();if(y==="m")return;let g=y==="t"?1:0,L=Math.sin(a*.35)*.012,v=g?1.62:1.06,V=g?1.24:1.1,X=re(0,-1,0),T=[];for(let E=0;E<=22;E++){let z=Math.PI*(1+E/22);T.push([Te*V*Math.cos(z),ue*1.06*Math.sin(z)])}let x=[],N=8;for(let E=1;E<=N;E++){let z=E/N;x.push([Te*(V+(g?.09*Math.sin(z*9):-.12*z)+L),ue*(v*z*.92)])}let Q=g?[[Te*.95,ue*v],[Te*.55,ue*(v+.05)],[Te*.1,ue*(v-.02)],[-Te*.4,ue*(v+.06)],[-Te*.9,ue*v]]:[[Te*.6,ue*1.12],[-Te*.6,ue*1.12]],K=[...T,...x,...Q,...x.slice().reverse().map(([E,z])=>[-E+Te*2*L,z])],D=Math.atan2(ge(X)[0],ge(X)[1]),Y=(E,z)=>{if(z<=0)return at(E,z);let ee=at(E,Math.min(z,ue*.5)),se=Math.max(0,z-ue*.5);return[ee[0]+Math.sin(D)*se,ee[1]+Math.cos(D)*se]},Z=kt(new Path2D,K.map(([E,z])=>Y(E-k[0]*Te*.28,z)),!0);if(s.fillStyle=n.hair,s.strokeStyle=ne,s.lineWidth=p*1.9,s.stroke(Z),s.fill(Z),g){s.save(),s.clip(Z),s.strokeStyle=n.sheen,s.lineWidth=C*.008,s.lineCap="round";for(let E of[-1.05,-.8,.8,1.05]){s.beginPath();for(let z=0;z<7;z++){let ee=Y(Te*(E+.05*Math.sin(z*1.3))-k[0]*Te*.28,ue*(.35+z*.17));z?s.lineTo(...ee):s.moveTo(...ee)}s.stroke()}s.restore()}},Is=()=>{s.save();let y=(D,Y,Z)=>{let E=we(D,Y,1),z=we(D+4,Y),ee=we(D-4,Y),se=8*Pt*O*Math.cos(Y*Pt)*C,le=(z[0]-ee[0])/se,fe=(z[1]-ee[1])/se,ce=Math.hypot(le,fe),$=.3;ce<$&&ce>.001&&(le*=$/ce,fe*=$/ce);let Me=E[2];return{c:E,vis:Me,go(Ie){s.save(),s.transform(le*C,fe*C,-ut*-1*C*-1,je*C,E[0],E[1]),Ie(),s.restore()}}};if(xt>-.1){if(s.save(),s.clip(jt.p),n.stub){let D=we(0,-44,.92),Y=s.createRadialGradient(D[0],D[1],C*.05,D[0],D[1],C*.17),Z=n.hair;Y.addColorStop(0,Z+"38"),Y.addColorStop(.7,Z+"26"),Y.addColorStop(1,Z+"00"),s.fillStyle=Y,s.fillRect(D[0]-C*.2,D[1]-C*.2,C*.4,C*.4)}for(let D of[1,-1]){let Y=y(D*42,-20);Y.vis>.12&&Y.go(()=>{s.globalAlpha=n.blush+(c.puff||0)*.3,s.fillStyle="#e0604f",s.beginPath(),s.ellipse(0,0,.03,.021,0,0,7),s.fill()})}s.restore()}let g=((c.exL||0)-(c.exR||0)+(c.inR||0)-(c.inL||0))*.5,L=(c.up||0)-(c.down||0),v=c.wide||0,V=c.squint||0,X=g*.021,T=-L*.02,x=(n.lash?.052:.05)*(1+v*.16),N=(n.lash?.06:.056)*(1+v*.2),Q=[1,-1].map(D=>({s:D,c:y(D*19.5,7)})).sort((D,Y)=>D.c.vis-Y.c.vis);s.lineJoin=s.lineCap="round";for(let{s:D,c:Y}of Q){if(Y.vis<.1)continue;let Z=zt(D>0?c.blL||0:c.blR||0),E=zt(Z+V*.32+(c.browD||0)*.12+(c.blL&&0)),z=zt(V*.5+(c.cp||0)*.16+(c.ck||0)*.1)*(1-Z),ee=new Path2D;if(Y.go(()=>{let se=s.getTransform(),le=new Path2D;le.ellipse(0,0,x,N,0,0,7),ee.addPath(le,se)}),Z>.86){Y.go(()=>{let se=new Path2D;if(se.moveTo(-x*.86,.012),se.quadraticCurveTo(0,.034,x*.86,.012),n.lash)for(let ce of[.5,.8])se.moveTo(D*x*ce,.02),se.lineTo(D*x*(ce+.22),.033);let le=new Path2D;le.addPath(se,s.getTransform()),s.resetTransform(),u.base&&s.setTransform(u.base),s.strokeStyle=ne,s.lineWidth=p*1.7;let fe=le;s.setTransform(1,0,0,1,0,0),s.stroke(fe)});continue}s.save(),s.setTransform(1,0,0,1,0,0),s.fillStyle="#fffdf8",s.fill(ee),s.clip(ee),s.setTransform(u.base||new DOMMatrix),Y.go(()=>{s.fillStyle="#d9cbd0",s.globalAlpha=.55,s.beginPath(),s.ellipse(0,-N*1.02,x*1.1,N*.42,0,0,7),s.fill(),s.globalAlpha=1;let se=-D*.011+X,le=.004+T;s.fillStyle=ne,s.beginPath(),s.ellipse(se,le,.0165,.021,0,0,7),s.fill(),s.fillStyle="#fff",s.beginPath(),s.ellipse(se+.006,le-.0085,.0052,.0062,0,0,7),s.fill();let fe=-N+E*N*1.9;E>.02&&(s.fillStyle=Gn(n.skin,n.shade,.25),s.beginPath(),s.moveTo(-x*1.2,-N*1.3),s.lineTo(x*1.2,-N*1.3),s.lineTo(x*1.2,fe+(c.browD||0)*D*-.012),s.quadraticCurveTo(0,fe+.012*E,-x*1.2,fe+(c.browD||0)*D*.012),s.fill()),z>.03&&(s.fillStyle=n.skin,s.beginPath(),s.moveTo(-x*1.2,N*1.3),s.lineTo(x*1.2,N*1.3),s.lineTo(x*1.2,N*(1-z*.9)),s.quadraticCurveTo(0,N*(1-z*1.15),-x*1.2,N*(1-z*.9)),s.fill());let ce=$=>{let Me=new Path2D;$(Me);let Ie=new Path2D;Ie.addPath(Me,s.getTransform()),s.save(),s.setTransform(1,0,0,1,0,0),s.strokeStyle=ne,s.lineWidth=p*1.5,s.stroke(Ie),s.restore()};E>.02&&ce($=>{$.moveTo(-x*1.2,fe+(c.browD||0)*D*.012),$.quadraticCurveTo(0,fe+.012*E,x*1.2,fe+(c.browD||0)*D*-.012)}),z>.06&&ce($=>{$.moveTo(-x*1.2,N*(1-z*.9)),$.quadraticCurveTo(0,N*(1-z*1.15),x*1.2,N*(1-z*.9))})}),s.restore(),s.save(),s.setTransform(1,0,0,1,0,0),s.strokeStyle=ne,s.lineWidth=p*1.5,s.stroke(ee),s.restore(),n.lash&&Y.go(()=>{let se=new Path2D,le=Math.max(-N*.9,-N+E*N*1.9);se.moveTo(-x*.75,le*.72+-.004),se.quadraticCurveTo(0,le*1.12-.004,D*x*.98>0?x*.98:x*.75,D>0?le*.42:le*.72);let fe=new Path2D;fe.moveTo(D*x*.8,le*.62),fe.lineTo(D*x*1.24,le*.92),fe.moveTo(D*x*.94,le*.36),fe.lineTo(D*x*1.32,le*.5);let ce=new Path2D;ce.addPath(fe,s.getTransform()),s.save(),s.setTransform(1,0,0,1,0,0),s.strokeStyle=ne,s.lineWidth=p*1.8,s.stroke(ce),new Path2D().addPath(se,Ns),s.restore()})}for(let D of[1,-1]){let Y=y(D*21,7);Y.vis<.06||Y.go(()=>{let Z=(c.browO||0)*.02+v*.012,E=(c.brow||0)*.03-(c.browD||0)*.034,z=(c.browO||0)*.016-(c.browD||0)*0+(c.brow||0)*-.006,ee=-N-.026-Z,se=[-D*.034,ee-E+.004],le=[D*.006,ee-.014-E*.4-z*.5],fe=[D*.05,ee+.004-z],ce=n.lash?.0062:.0098,$=new Path2D;$.moveTo(se[0],se[1]-ce),$.quadraticCurveTo(le[0],le[1]-ce,fe[0],fe[1]),$.quadraticCurveTo(le[0],le[1]+ce,se[0],se[1]+ce),$.closePath();let Me=new Path2D;Me.addPath($,s.getTransform()),s.save(),s.setTransform(1,0,0,1,0,0),s.fillStyle=s.strokeStyle=ne,s.lineWidth=p*.9,s.lineJoin="round",s.fill(Me),s.stroke(Me),s.restore()})}if(n.bindi){let D=we(0,33,1);D[2]>.15&&(s.fillStyle=n.bindi,s.beginPath(),s.ellipse(D[0],D[1],C*.0095*Math.max(.4,D[2]),C*.0095,0,0,7),s.fill())}if(xt>-.45){let D=we(0,-13,1.13),Y=we(0,4,1),Z=c.nose||0,E=Ce[2],z=C*.0215,ee=new Path2D,se=Math.abs(k[0]);if(D[2]>-.3){let le=Math.sign(k[0]||1),fe=[D[0],D[1]-Z*C*.008];if(se>.62){let ce=we(0,8,.97),$=we(0,-22,.985),Me=new Path2D;Me.moveTo(ce[0],ce[1]),Me.quadraticCurveTo(_t(ce[0],fe[0],.55),_t(ce[1],fe[1],.45),fe[0]+le*z*.6,fe[1]-z*.4),Me.quadraticCurveTo(fe[0]+le*z*.9,fe[1]+z*.9,$[0],$[1]);let Ie=new Path2D(Me);Ie.lineTo(...we(le*0+-Math.sign(k[0])*0,-8,.8).slice(0,2)),s.fillStyle=n.skin,s.fill(Ie),s.strokeStyle=ne,s.lineWidth=p*1.5,s.stroke(Me)}else s.strokeStyle=ne,s.fillStyle=Gn(n.skin,n.shade,.3),s.lineWidth=p*1.5,s.beginPath(),s.ellipse(fe[0],fe[1],z*1.05,z*.82,oe,0,7),s.fill(),s.beginPath(),s.ellipse(fe[0],fe[1],z*1.05,z*.82,oe,-.35,Math.PI+.35),s.stroke();n.stud&&(s.fillStyle="#ffe08a",s.strokeStyle=ne,s.lineWidth=p*.7,s.beginPath(),s.arc(fe[0]+je*z*.95,fe[1]+ut*z*.95,C*.0055,0,7),s.fill(),s.stroke())}}let K=y(0,-41);if(K.vis>-.25){let D=zt((c.jaw||0)*.85+(c.aa||0)*.95+(c.oh||0)*.62+(c.eh||0)*.42+(c.ee||0)*.2+(c.oo||0)*.2+(c.kk||0)*.18+(c.nn||0)*.12+(c.dd||0)*.18+(c.ss||0)*.1+(c.part||0)*.16+(c.wide||0)*.08)*(1-(c.pp||0)*.98)*(1-(c.press||0)*.95),Y=zt((c.puck||0)+(c.oo||0)*.92+(c.funnel||0)*.55+(c.oh||0)*.42),Z=.16+(c.cp||0)*.9+(c.ck||0)*.3-(c.frownL||0)*1.05,E=.054*(1+(c.ee||0)*.42+(c.ss||0)*.28+(c.cp||0)*.32+(c.eh||0)*.18-Y*.7+(c.press||0)*.06),z=D*.098*(Y>.5?.72:1),ee=(c.pp||0)>.3&&(c.puck||0)>.3,se=ee?Math.sin(a*2.2)*.004:0,le=zt((c.ee||0)*1.1+(c.ss||0)*1.3+(c.part||0)+(c.ff||0)+(c.aa||0)*.45+(c.eh||0)*.5+(c.cp||0)*.4-Y);K.go(()=>{let fe=s.getTransform(),ce=(de,Pe,Oe,Je)=>{let Be=new Path2D;de(Be);let Ht=new Path2D;return Ht.addPath(Be,fe),s.save(),s.setTransform(1,0,0,1,0,0),s.lineJoin=s.lineCap="round",Je&&(s.fillStyle=Je,s.fill(Ht)),Pe&&(s.strokeStyle=Pe,s.lineWidth=Oe,s.stroke(Ht)),s.restore(),Ht},$=-Z*.016,Me=-0,Ie=-z*.3,Ue=z*.86;if(c.press>.35&&D<.05)ce(de=>{de.moveTo(-E*.8,.002+$*.4),de.quadraticCurveTo(0,-.004-$*.4,E*.8,.002+$*.4)},ne,p*1.7),ce(de=>{de.moveTo(-E*.9,-.009),de.lineTo(-E*.8,.012),de.moveTo(E*.9,-.009),de.lineTo(E*.8,.012)},ne,p*1.1);else if(Y>.42&&D<.42){let de=.012+D*.05+(c.puck||0)*.004,Pe=.016+D*.062;ce(Oe=>Oe.ellipse(0,se,de+.013,Pe+.012,0,0,7),ne,p*1.5,n.lip),ce(Oe=>Oe.ellipse(0,se,de*(ee?.4:.78),Math.max(.003,(Pe-.006)*(ee?.3:.82)),0,0,7),ne,p,"#4a1016"),c.puck>.35&&ce(Oe=>{for(let Je of[1,-1])Oe.moveTo(Je*(de+.02),-.012),Oe.quadraticCurveTo(Je*(de+.029),0,Je*(de+.02),.012)},ne,p*.8)}else if(D<.07)ce(de=>{de.moveTo(-E,$),de.quadraticCurveTo(0,.004-$*1.7,E,$)},ne,p*1.7),Math.abs(Z)>.3&&ce(de=>{for(let Pe of[1,-1])de.moveTo(Pe*(E+.006),$-.009),de.quadraticCurveTo(Pe*(E+.012),$,Pe*(E+.004),$+.008)},ne,p*1.1),ce(de=>{de.moveTo(-E*.35,.022),de.quadraticCurveTo(0,.028,E*.35,.022)},n.shade,p*1.1);else{let de=Be=>{Be.moveTo(-E,$),Be.bezierCurveTo(-E*.6,Ie+$*.2-.004,E*.6,Ie+$*.2-.004,E,$),Be.bezierCurveTo(E*(.98+.1*D),Ue*.75,E*.55,Ue,0,Ue),Be.bezierCurveTo(-E*.55,Ue,-E*(.98+.1*D),Ue*.75,-E,$),Be.closePath()},Pe=C*(n.lash?.017:.008)*(.55+.45*Math.min(1,D*3)),Oe=ce(de,ne,p*2+Pe,n.lip);ce(de,n.lip,Pe),ce(de,null,0,"#4a1016"),s.save(),s.setTransform(1,0,0,1,0,0),s.clip(Oe);let Je=Ue*.62-(c.tup||0)*.05-(c.kk||0)*.02-(c.nn||0)*.03-(c.dd||0)*.03;ce(Be=>Be.ellipse(0,Je+z*.28,E*.72,z*.5+.006,0,0,7),"#a8323a",p*.9,"#e0626a"),le>.1&&(ce(Be=>{Be.moveTo(-E*1.1,-.06),Be.lineTo(E*1.1,-.06),Be.lineTo(E*1.1,Ie+$*.5+.013*le+z*.12),Be.quadraticCurveTo(0,Ie+.016*le+z*.17,-E*1.1,Ie+$*.5+.013*le+z*.12)},ne,p*.7,"#fffaf0"),(c.ss||0)+(c.ee||0)>.35&&ce(Be=>{Be.moveTo(-E*1.1,.08),Be.lineTo(E*1.1,.08),Be.lineTo(E*1.1,Ue*.62),Be.quadraticCurveTo(0,Ue*.66,-E*1.1,Ue*.62)},ne,p*.7,"#fffaf0")),s.restore(),ce(de,ne,p*1.2)}if(c.tongue>.15){let de=.03+.055*c.tongue,Pe=z*.25;ce(Oe=>{Oe.moveTo(-.022,Pe-.01),Oe.bezierCurveTo(-.03,Pe+de*.6,-.022,Pe+de,0,Pe+de),Oe.bezierCurveTo(.022,Pe+de,.03,Pe+de*.6,.022,Pe-.01)},ne,p*1.4,"#e0626a"),ce(Oe=>{Oe.moveTo(0,Pe),Oe.lineTo(0,Pe+de*.55)},"#a8323a",p)}for(let[de,Pe,Oe]of[["tl",.062,.004],["tr",-.062,.004],["tup",0,-.028],["tdn",0,.036]])if((c[de]||0)>.2&&!(de==="tup"&&D>.25)){let Je=c[de];ce(Be=>Be.ellipse(Pe*(1+Je*.15),Oe,.021*Je,.018*Je,0,0,7),ne,p*1.2,Gn(n.skin,"#ffffff",.12))}c.puff>.3&&ce(de=>{for(let Pe of[1,-1])de.moveTo(Pe*.07,-.034),de.quadraticCurveTo(Pe*(.112+.01*c.puff),-.004,Pe*.074,.03)},ne,p*1.2)})}s.restore()},Ls=()=>{let y=(g,L,v)=>{s.strokeStyle=L,s.lineWidth=v,s.lineJoin=s.lineCap="round",s.stroke(g)};if(n.specs&&Ne>-.1)for(let g of[1,-1]){let L=we(g*20,6,1.05);if(L[2]<.1)continue;let v=new Path2D;v.ellipse(L[0],L[1],C*.066*Math.max(.35,L[2]),C*.07,oe,0,7),s.fillStyle="#ffffff2e",s.fill(v),y(v,ne,p*2.6);let V=we(g*42,8,1.04),X=we(g*84,4,1.02);if(X[2]>-.1){let T=new Path2D;T.moveTo(V[0],V[1]),T.lineTo(X[0],X[1]),y(T,ne,p*2)}}if(n.mous&&Ne>0){let g=we(0,-27,1.06),L=new Path2D,v=C*.058;L.moveTo(g[0],g[1]-v*.16),L.bezierCurveTo(g[0]+v*.4,g[1]-v*.5,g[0]+v*.8,g[1]+v*.1,g[0]+v*1.25,g[1]-v*.28),L.bezierCurveTo(g[0]+v*.95,g[1]+v*.5,g[0]+v*.35,g[1]+v*.42,g[0],g[1]+v*.12),L.bezierCurveTo(g[0]-v*.35,g[1]+v*.42,g[0]-v*.95,g[1]+v*.5,g[0]-v*1.25,g[1]-v*.28),L.bezierCurveTo(g[0]-v*.8,g[1]+v*.1,g[0]-v*.4,g[1]-v*.5,g[0],g[1]-v*.16),s.fillStyle=n.hair,s.fill(L),y(L,ne,p*.8)}if(n.hat){let g=[at(-Te*1.06,-ue*.42),at(Te*1.06,-ue*.42)],L=(V,X)=>at(Te*V,ue*X),v=new Path2D;if(n.hat==="cap"){v.moveTo(...L(-1.07,-.44)),v.bezierCurveTo(...L(-1.05,-1.35),...L(1.05,-1.35),...L(1.07,-.44)),v.quadraticCurveTo(...L(0,-.62),...L(-1.07,-.44)),y(v,ne,p*2),s.fillStyle="#e8402c",s.fill(v);let V=new Path2D,X=Math.sign(k[0]||-1);V.moveTo(...L(-.95,-.5)),V.bezierCurveTo(...L(-.7+X*.5,-.15),...L(.7+X*.5,-.15),...L(.95,-.5)),V.quadraticCurveTo(...L(0,-.66),...L(-.95,-.5)),y(V,ne,p*2),s.fillStyle="#b92c1c",s.fill(V)}else n.hat==="topi"?(v.moveTo(...L(-1.02,-.5)),v.lineTo(...L(-.78,-1.22)),v.quadraticCurveTo(...L(0,-1.36),...L(.78,-1.22)),v.lineTo(...L(1.02,-.5)),v.quadraticCurveTo(...L(0,-.7),...L(-1.02,-.5)),y(v,ne,p*2),s.fillStyle="#fffaf0",s.fill(v)):(v.moveTo(...L(-1.05,-.34)),v.quadraticCurveTo(...L(0,-.62),...L(1.05,-.34)),v.lineTo(...L(1.07,-.54)),v.quadraticCurveTo(...L(0,-.86),...L(-1.07,-.54)),v.closePath(),y(v,ne,p*2),s.fillStyle="#f2b81f",s.fill(v))}},Ds=()=>{Ne>=-.05&&Bi();for(let y of[1,-1])we(y*88,-6)[2]<.2&&Gt(y);F(jt.p,n.skin,n.shade,C*.03),Ne<-.05?Bi():Oi();for(let y of[1,-1])we(y*88,-6)[2]>=.2&&Gt(y);Ne<-.05&&Oi(),Ne>-.6&&Is(),Ls()},Ns;if(w(me[2]-.05,Ds),At()==="f"){let y=ye.clone().addScaledVector(A,-O*.86).addScaledVector(he,-pe*.38).addScaledVector(B,.05);(!i||i[0].distanceTo(y)>.6)&&(i=Array.from({length:7},(v,V)=>y.clone().add(re(0,-.075*V,-.01*V))),i.v=i.map(v=>v.clone())),i[0].copy(y);for(let v=1;v<7;v++){let V=i[v],X=i.v[v],T=V.clone().multiplyScalar(1.82).addScaledVector(X,-.82).add(re(0,-.02,0));X.copy(V),V.copy(T)}for(let v=0;v<4;v++)for(let V=1;V<7;V++){let X=i[V-1],T=i[V],x=T.clone().sub(X);T.copy(X).add(x.setLength(.072));let N=T.clone().sub(ht),Q=_(S,0,0,1),K=N.dot(Q);K>-.125&&Math.abs(N.dot(_(S,1,0,0)))<.2&&N.dot(_(S,0,1,0))<.13&&T.addScaledVector(Q,-.125-K),T.y<.03&&(T.y=.03)}let g=i.map(v=>h.p(v)),L=g[3][2];w(L+(_e?-.12:.05),()=>{let v=rt(g.map((X,T)=>[X[0],X[1],X[3]*(.036-.0032*T)]));s.fillStyle=n.hair,s.strokeStyle=ne,s.lineWidth=p*1.9,s.stroke(v),s.fill(v),s.strokeStyle=n.sheen,s.lineWidth=C*.007;for(let X=1;X<6;X++){let T=g[X],x=g[X+1]||T,N=T[3]*.026;s.beginPath(),s.moveTo(T[0]-N,T[1]-N*.5),s.lineTo(T[0],T[1]+N*.5),s.lineTo(T[0]+N,T[1]-N*.5),s.stroke()}let V=g[5];s.fillStyle=n.trim,s.strokeStyle=ne,s.lineWidth=p,s.beginPath(),s.ellipse(V[0],V[1],V[3]*.028,V[3]*.016,0,0,7),s.fill(),s.stroke()})}for(let y of(u.props??t.out.props)||[])Ko(y,{rig:t,C:h,g:s,ink:p,warp:W,add:w,at:o,ax:_,hc:ye,hu:he,hf:A,hl:B,RX:O,RY:pe,qH:b});M.sort((y,g)=>g[0]-y[0]);for(let[,y]of M)y();return{Hc:me,hp:we,hs:C,mouth:we(0,-41,1.02),nose:we(0,-13,1.13),dir:k,ink:p}}}},Gn=(r,e,t)=>{let n=o=>[1,3,5].map(l=>parseInt(o.slice(l,l+2),16)),i=n(r),a=n(e);return"#"+i.map((o,l)=>Math.round(_t(o,a[l],t)).toString(16).padStart(2,"0")).join("")},Ko=(r,e)=>{let{rig:t,C:n,g:i,ink:a,warp:o,add:l,at:s,ax:h,hc:c,hu:u,hf:d,RY:m,RX:f,qH:p}=e,[b,S]=r.split(":"),I=new ke,q=(A,B,[O,pe,ye],ie)=>{let W=[];for(let He of[-1,1])for(let Ne of[-1,1])for(let Ge of[-1,1])W.push(n.p(A.clone().add(h(B,He*O/2,Ne*pe/2,Ge*ye/2))));let xe=[[0,1,3,2,[-1,0,0]],[4,5,7,6,[1,0,0]],[0,1,5,4,[0,-1,0]],[2,3,7,6,[0,1,0]],[0,2,6,4,[0,0,-1]],[1,3,7,5,[0,0,1]]];i.lineJoin="round";for(let[He,Ne,Ge,We,ct]of xe){let ht=h(B,...ct);if(ht.dot(n.fw)>=0)continue;let Vt=$t([W[He],W[Ne],W[Ge],W[We]]);i.fillStyle=Gn(ie,ct[1]>0?"#ffffff":"#1b1014",ct[1]>0?.18:Math.abs(ht.dot(n.rt))>.6?.22:0),i.fill(Vt),i.strokeStyle=ne,i.lineWidth=a*1.5,i.stroke(Vt)}},M=(A,B,O,pe=I,ye=0)=>l(n.p(A)[2]+ye,()=>q(A,pe,B,O)),_=(A,B,O,pe,ye,ie={})=>l(n.p(A)[2]+(ie.b||0),()=>{let W=n.p(A.clone().add(re(0,pe/2,0))),xe=n.p(A.clone().add(re(0,-pe/2,0))),He=Math.max(.16,Math.abs(n.fw.y)),Ne=B*W[3],Ge=O*xe[3],We=new Path2D;We.moveTo(W[0]-Ne,W[1]),We.lineTo(xe[0]-Ge,xe[1]),We.ellipse(xe[0],xe[1],Ge,Ge*He,0,Math.PI,0,!0),We.lineTo(W[0]+Ne,W[1]),We.closePath(),i.globalAlpha=ie.a??1,i.fillStyle=ye,i.fill(We),i.globalAlpha=1,i.strokeStyle=ne,i.lineWidth=a*1.5,i.stroke(We);let ct=new Path2D;ct.ellipse(W[0],W[1],Ne,Ne*He,0,0,7),i.fillStyle=ie.in||ye,i.globalAlpha=ie.a??1,i.fill(ct),i.globalAlpha=1,i.stroke(ct),ie.ear&&(i.beginPath(),i.arc(W[0]+Ne*1.05,(W[1]+xe[1])/2,Ne*.5,-1.4,1.5),i.stroke())}),w=A=>o(s(A+" Hand")),F=A=>{let B=w(A);return o(s(A+" Finger2")).sub(B).multiplyScalar(1.22).add(B)};if(b==="chair"){let A="#9a5a34";for(let B of[-.19,.19])for(let O of[-.45,-.09])M(re(B,.22,O),[.04,.44,.04],A,I,O<-.3?.14:.04);M(re(0,.445,-.27),[.46,.04,.44],A,I,.06);for(let B of[-.19,.19])M(re(B,.7,-.47),[.04,.48,.035],A,I,.12);M(re(0,.86,-.47),[.42,.13,.03],"#b8703f",I,.12);return}if(b==="mat"){M(re(0,.006,-.1),[.78,.014,2.05],"#d0503f",I,3);return}if(b==="table"){for(let A of[-.4,.4])for(let B of[.26,.54])M(re(A,.42,B),[.045,.82,.045],"#8a5230",I,B<.4?.06:0);M(re(0,.84,.4),[.95,.04,.4],"#c58148",I,-.05);return}if(b==="bag"){M(re(0,.21,.52),[.66,.42,.44],"#b97f4a",I,.02),M(re(0,.54,.52),[.52,.24,.32],"#4a6a9a",I,-.02),l(n.p(re(0,.66,.52))[2]-.03,()=>{let A=n.p(re(-.12,.66,.52)),B=n.p(re(.12,.66,.52)),O=n.p(re(0,.86,.52));i.strokeStyle=ne,i.lineWidth=a*6,i.beginPath(),i.moveTo(A[0],A[1]),i.quadraticCurveTo(O[0],O[1],B[0],B[1]),i.stroke(),i.strokeStyle="#e9b254",i.lineWidth=a*3,i.stroke()});return}if(b==="door"){M(re(-.26,1,.48),[.86,2.02,.04],"#a8623a",I,0);for(let A of[.55,1.45])M(re(-.26,A,.5),[.6,.68,.02],"#c07a48",I,-.02);M(re(.1,1,.44),[.05,.1,.05],"#e9b254",I,.02);return}if(b==="lens"){M(re(-.42,.7,.75),[.025,1.4,.025],"#33232a"),M(re(-.42,1.5,.75),[.1,.18,.016],"#1b1a22");return}if(b==="tcup"){_(re(.02,.9,.36),.05,.036,.085,"#f7efe0",{in:"#9a5422",b:-.12,ear:1});return}if(S==="head"){M(s("Head").clone().setY(.03).add(re(0,0,-.12)),[.3,.05,.2],"#c2314b",I,.3);return}if(S==="mouth"){let A=c.clone().addScaledVector(d,f*.86).addScaledVector(u,-m*.66),B=A.clone().addScaledVector(d,.15).addScaledVector(u,-.06);l(n.p(B)[2]-.12,()=>{let O=n.p(A),pe=n.p(B);i.lineCap="round",i.strokeStyle=ne,i.lineWidth=a*2+O[3]*.013,i.beginPath(),i.moveTo(O[0],O[1]),i.lineTo(pe[0],pe[1]),i.stroke(),i.strokeStyle="#ff6b4a",i.lineWidth=O[3]*.013,i.stroke()});return}if(S==="B"){let A=F("L").lerp(F("R"),.5);if(b==="cup")return _(A.add(re(0,.035,0)),.052,.038,.088,"#f7efe0",{in:"#9a5422",b:-.09});if(b==="paper"){let B=new ke().setFromAxisAngle(re(1),-.55),O=A.add(re(0,.06,.02));l(n.p(O)[2]+.03,()=>{let pe=[[-.13,-.17],[.13,-.17],[.13,.17],[-.13,.17]].map(([ie,W])=>n.p(O.clone().add(h(B,ie,W,0)))),ye=$t(pe);i.fillStyle="#fffaf0",i.fill(ye),i.strokeStyle=ne,i.lineWidth=a*1.5,i.stroke(ye),i.strokeStyle="#8a7468",i.lineWidth=a*.9;for(let ie=0;ie<7;ie++){let W=n.p(O.clone().add(h(B,-.09,.12-ie*.04,0))),xe=n.p(O.clone().add(h(B,ie%3===2?.02:.09,.12-ie*.04,0)));i.beginPath(),i.moveTo(W[0],W[1]),i.lineTo(xe[0],xe[1]),i.stroke()}});return}return}let te=F(S),he=t.turn(S+" Hand");if(b==="glass")_(te.add(re(0,.02,.03)),.042,.034,.13,"#cdeef7",{a:.8,in:"#eafaff",b:.01});else if(b==="pot"){let A=te.add(re(0,0,.02));_(A,.07,.085,.13,"#a9b0b8",{b:.01}),M(A.clone().add(re(.11,.01,0)),[.1,.03,.03],"#a9b0b8",new ke().setFromAxisAngle(re(0,0,1),.6),.02)}else if(b==="phone"){let A=s(S+" Finger2").sub(s(S+" Hand")).normalize(),B=new ke().setFromUnitVectors(re(0,1,0),A);M(te.clone().addScaledVector(A,.02),[.09,.175,.014],"#22222c",B,.02)}else b==="thing"?M(te.addScaledVector(re(0,1,0),.03),[.085,.07,.07],"#e9b254",I,-.01):b==="box"?M(F("L").lerp(F("R"),.5),[.38,.28,.3],"#c58f58"):b==="book"?M(te.add(re(0,.05,.03)),[.15,.21,.04],"#c2314b",I,-.03):b==="cup"?_(te.add(re(0,.02,.03)),.05,.038,.09,"#f7efe0",{in:"#9a5422",b:.01,ear:1}):b==="card"?M(te.add(re(0,.06,.02)),[.24,.13,.015],"#fffaf0",I,-.05):b==="umbrella"&&(M(te.clone().add(re(0,.2,0)),[.016,.7,.016],"#5a3a2a",I,.02),l(n.p(te)[2]-.02,()=>{let A=n.p(te.clone().add(re(0,.56,0))),B=A[3]*.36,O=new Path2D;O.moveTo(A[0]-B,A[1]),O.bezierCurveTo(A[0]-B*.9,A[1]-B*.95,A[0]+B*.9,A[1]-B*.95,A[0]+B,A[1]);for(let pe=0;pe<4;pe++){let ye=A[0]+B-B*.5*pe;O.quadraticCurveTo(ye-B*.25,A[1]-B*.16,ye-B*.5,A[1])}i.strokeStyle=ne,i.lineWidth=a*2,i.stroke(O),i.fillStyle="#2f6fe0",i.fill(O)}))},Rs=(r,e,t,n,i)=>{let a=e.hs,[o,l]=e.mouth,[s,h]=e.nose,c=e.dir,u=Math.hypot(c[0],c[1])||1,d=Math.max(.35,u),m=c[0]/u*(u>.25?1:0)||0,f=u>.25?c[0]/u:(c[0]>=0?1:-1)*.8,p=t.m,b=(...M)=>M.some(_=>p.includes(_)),S=(M,_,w,F)=>{r.globalAlpha=F,r.strokeStyle=ne,r.lineCap="round",r.lineWidth=w+e.ink*1.6,r.stroke(M),r.strokeStyle=_,r.lineWidth=w,r.stroke(M),r.globalAlpha=1},I=(M,_,w)=>{for(let F=0;F<3;F++){let te=(n*.9+F/3)%1,he=w?1-te:te,A=Math.sin(te*Math.PI),B=(F-1)*a*.045,O=new Path2D;for(let pe=0;pe<=6;pe++){let ye=he*a*.2+pe*a*.018+a*.03,ie=M+f*ye,W=_+B*(.35+ye/a*3)+1*ye*.35+Math.sin(pe*.9+n*6+F)*a*.006;pe?O.lineTo(ie,W):O.moveTo(ie,W)}S(O,w?"#8fe0f5":"#ffffff",a*.014,A)}};if(b("in","high")&&(b("puck","ooh","straw","aah")?I(o,l,1):I(s,h+a*.015,1)),b("out")&&I(o,l,0),b("aah","hum","siren","mee","meemay","big","hey","ho","haa","nnn","ng","sss","zzz","trill","count","talk","fast","ptk")&&!b("silent")){let M=b("hum","nnn","ng","talk"),_=b("big","hey","ho")?4:3;for(let w=0;w<_;w++){let F=(n*1.1+w/_)%1,te=a*(.06+F*(M?.11:.2)),he=Math.sin(F*Math.PI)*(M?.75:1),A=new Path2D,B=Math.atan2(.18,f),O=b("siren")?l-Math.sin(n*1.2)*a*.09:l;A.arc(o+f*a*.05,O,te,B-.5,B+.5),S(A,b("hum","nnn","ng")?"#ffd36a":b("sss","zzz")?"#c9f0d0":"#ffb35c",a*.015,he)}}if(b("sweat","tired")){let M=e.hp(48,34,1.12),_=n*.5%1;r.globalAlpha=1-_,r.fillStyle="#9fe0f5",r.strokeStyle=ne,r.lineWidth=e.ink;let w=new Path2D,F=M[0],te=M[1]+_*a*.12,he=a*.014;w.moveTo(F,te-he*1.9),w.quadraticCurveTo(F+he*1.3,te,F,te+he),w.quadraticCurveTo(F-he*1.3,te,F,te-he*1.9),r.fill(w),r.stroke(w),r.globalAlpha=1}if(b("surprise","alarm"))for(let M of[-40,-14,14,40]){let _=e.hp(M,74,1.28),w=e.hp(M,76,1.42),F=new Path2D;F.moveTo(_[0],_[1]),F.lineTo(w[0],w[1]),S(F,"#ffd36a",a*.012,.9)}},Cs=(r,e,t,n,i)=>{if(i>=1)return;let a=1-(1-i)**2;for(let o=0;o<11;o++){let l=o/11*6.283+.3,s=n*(.25+a*.75),h=n*(.42*(1-i*.8)+.05*(o%3));r.globalAlpha=1-i*i,r.fillStyle="#fffaf0",r.strokeStyle=ne,r.lineWidth=Math.max(1.5,n*.018),r.beginPath(),r.ellipse(e+Math.cos(l)*s*.8,t+Math.sin(l)*s*1.25,h,h,0,0,7),r.fill(),r.stroke()}r.globalAlpha=1};var jo=(r,e,t,n,i={})=>{let a=As(e,t),o=re(0,0,-1.5),l=n.p(re(0,0,0)),s=n.p(re(Math.sin(n.a*Pt),0,Math.cos(n.a*Pt)).multiplyScalar(-1.35)),h=Math.max(s[3]/a.ppm*.92,n.W/a.W,n.H/a.H*(i.min||1)),c=s[0]-a.W/2*h-(n.a-18)*h*2.2,u=s[1]-a.B*h,d=a.W*h,m=a.H*h,f=zt(c,n.W-d,0),p=u;r.fillStyle=t?"#4a2a44":"#d99f68",r.fillRect(0,0,n.W,n.H),n.s>430&&"filter"in r&&(r.filter=`blur(${Math.min(9,(n.s-430)/70)}px)`),p>0&&r.drawImage(a.c,0,16,a.W,4,f,0,d,p+17*h),r.drawImage(a.c,f,p,d,m),r.filter="none",i.dim&&(r.fillStyle=`rgba(20,6,10,${i.dim})`,r.fillRect(0,0,n.W,n.H))},Ps=(r,e,t)=>{let n=t.at("L Foot"),i=t.at("R Foot"),a=t.at("Pelvis"),o=a.y<.4,l=e.p(re(o?a.x:(n.x+i.x)/2,0,o?a.z+0:(n.z+i.z)/2+.05)),s=l[3]*(o?.62:.24+Math.abs(n.x-i.x)*.5+Math.abs(n.z-i.z)*.3);r.fillStyle="#2a0f1a44",r.beginPath(),r.ellipse(l[0],l[1],s,s*(o?.35:.2),0,0,7),r.fill()},d0=()=>!0,f0=async(r,e="f",t={})=>{let n=t.mocap?await Ms():{bones:bs,clips:{}},i=Es(e,n),a=t.two?Es(t.two,n):null,o=t.pair||{gap:.95,yaw:[-46,30]},l=$o(2,2),s=l.getContext("2d"),h=i.rig;r.prepend(l);let c=0,u=0,d=1,m=0,f=null,p={m:[]},b={m:[]},S=2,I={},q=()=>t.night?.()??document.documentElement.dataset.theme==="dark",M={dead:!1,who:e,rig:h,cv:l,scene:t.scene||"aangan",to(_,w,F={}){p={m:_.split("+").slice(1),id:_.split("+")[0]},h.to(_,w,F)},to2(_,w,F={}){b={m:_.split("+").slice(1)},a?.rig.to(_,w,F)},swap2(_){a?.set(_),d=1},size(){let _=r.clientWidth,w=r.clientHeight;if(!_||!w)return;let F=Math.min(2,devicePixelRatio||1);c=l.width=Math.round(_*F),u=l.height=Math.round(w*F),d=1},swap(_,w){_===M.who&&!w||(M.who=_,i.set(_,w),S=0,d=1)},tick(_,w){if(M.dead||!c)return;m+=w?0:_,S+=_,d+=_;let F=h.tick(_,w);a?.rig.tick(_,w),!(d<1/(t.fps||14)&&!t.every)&&(d=0,M.draw(F))},draw(_=h.out){let w={..._.cam},F=w.y||0;if(w.raw||(w.d<2.2?(w.d*=1.42,w.t=w.t.clone().add(re(0,.055,0))):w.d<3.2?(w.d*=1.16,w.t=w.t.clone().add(re(0,.05,0))):h.lying||(w.d*=1.06,w.t=w.t.clone().add(re(0,.06,0)))),f=i.view(w,c,u,{y:u*(t.mid??.5)}),t.bg!==!1?jo(s,M.scene,q(),f,{dim:t.dim}):s.clearRect(0,0,c,u),a){let he=(A,B,O,pe)=>{let ye={...w,a:w.a+o.yaw[B]},ie=A.view(ye,c,u,{y:u*(t.mid??.5),x:c/2+O*o.gap/2*f.s});Ps(s,ie,A.rig);let W=A.draw(s,ie,A.rig.out.m);return t.plain||Rs(s,W,pe,_.t,ie),W};if(he(a,1,1,b),I=he(i,0,-1,p),S<.7){let A=f.p(re(-o.gap/2,.95,0));Cs(s,A[0],A[1],A[3]*.62,S/.7)}return}F&&(f=i.view({...w,a:w.a+F},c,u,{y:u*(t.mid??.5)})),Ps(s,f,h);let te=t.face?{..._.m,...t.face(m)}:_.m;if(I=i.draw(s,f,te,{still:t.still}),t.plain||Rs(s,I,p,_.t,f),S<.7){let he=f.p(re(0,.95,0));Cs(s,he[0],he[1],he[3]*.62,S/.7)}},snap(){h.snap()},still(_){h.still(_)},where(_,w){let F=c/(r.clientWidth||1),te;if(!f)return[-99,-99];let he={MNose:[0,-13],MJaw:[0,-41]}[_]||(_==="Head"?w?w[0]>.07?[88,-6]:w[0]?[60,-30]:[0,8]:[0,10]:null);return he&&I.hp?te=I.hp(...he):te=f.p((h.ix[_]!=null?h.at(_):re(0,1,0)).add(re(...w||{Spine1:[0,.03,.12],Spine2:[0,.05,.12]}[_]||[0,0,.03]).applyQuaternion(h.turn(_)))),[te[0]/F,te[1]/F]},dispose(){M.dead=!0,l.remove()}};return M};export{Vn as CAST,jo as backdrop,f0 as coach,Ps as ground,Rs as marks,Es as person,Cs as puff,d0 as supported};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
