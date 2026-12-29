var Ai=1;var Ti=3;var Rn=0,Cn=1,In=2,Pn=3,Ln=4,Dn=5,Nn=6,Un=7,Ei=0,Ri=1,Ci=2;var Jn=1,$n=2,Kn=3,Qn=4,jn=5,ti=6,ei=7;var ni=300;var Ii=302;var Fn=1e3,ke=1001,On=1002;var Pi=1006;var Li=1008;var Di=1009;var Ni=1023;var Ve=2300,tn=2301,Qe=2302,Bn=2303,kn=2400,zn=2401,Vn=2402;var ii="",Jt="srgb",Gn="srgb-linear",Hn="linear",je="srgb";var ze=2e3,Wn=2001;var es={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(es.Float16Array=Float16Array);function ns(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Xn(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var ui={},en=null;function Ui(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ot(...s){s=Ui(s);let t="THREE."+s.shift();if(en)en("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function wt(...s){s=Ui(s);let t="THREE."+s.shift();if(en)en("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ue(...s){let t=s.join(" ");t in ui||(ui[t]=!0,Ot(...s))}var is={[Rn]:Rn,[In]:Nn,[Ln]:Ln,[Pn]:Dn,[Cn]:Cn,[Nn]:In,[Un]:Un,[Dn]:Pn},Ge=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _o=Math.PI/180,ss=180/Math.PI;function si(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[s&255]+Ut[s>>8&255]+Ut[s>>16&255]+Ut[s>>24&255]+"-"+Ut[t&255]+Ut[t>>8&255]+"-"+Ut[t>>16&15|64]+Ut[t>>24&255]+"-"+Ut[e&63|128]+Ut[e>>8&255]+"-"+Ut[e>>16&255]+Ut[e>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function it(s,t,e){return Math.max(t,Math.min(e,s))}function rs(s,t){return(s%t+t)%t}function vn(s,t,e){return(1-e)*s+e*t}var jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=it(this.x,t.x,e.x),this.y=it(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=it(this.x,t,e),this.y=it(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(it(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,l){let c=n[i+0],o=n[i+1],h=n[i+2],d=n[i+3],f=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||c!==f||o!==u||h!==m){let g=c*f+o*u+h*m+d*x;g<0&&(f=-f,u=-u,m=-m,x=-x,g=-g);let _=1-l;if(g<.9995){let y=Math.acos(g),T=Math.sin(y);_=Math.sin(_*y)/T,l=Math.sin(l*y)/T,c=c*_+f*l,o=o*_+u*l,h=h*_+m*l,d=d*_+x*l}else{c=c*_+f*l,o=o*_+u*l,h=h*_+m*l,d=d*_+x*l;let y=1/Math.sqrt(c*c+o*o+h*h+d*d);c*=y,o*=y,h*=y,d*=y}}t[e]=c,t[e+1]=o,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let l=n[i],c=n[i+1],o=n[i+2],h=n[i+3],d=r[a],f=r[a+1],u=r[a+2],m=r[a+3];return t[e]=l*m+h*d+c*u-o*f,t[e+1]=c*m+h*f+o*d-l*u,t[e+2]=o*m+h*u+l*f-c*d,t[e+3]=h*m-l*d-c*f-o*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(i/2),d=l(r/2),f=c(n/2),u=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*d+o*u*m,this._y=o*u*d-f*h*m,this._z=o*h*m+f*u*d,this._w=o*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+o*u*m,this._y=o*u*d-f*h*m,this._z=o*h*m-f*u*d,this._w=o*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-o*u*m,this._y=o*u*d+f*h*m,this._z=o*h*m+f*u*d,this._w=o*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-o*u*m,this._y=o*u*d+f*h*m,this._z=o*h*m-f*u*d,this._w=o*h*d+f*u*m;break;case"YZX":this._x=f*h*d+o*u*m,this._y=o*u*d+f*h*m,this._z=o*h*m-f*u*d,this._w=o*h*d-f*u*m;break;case"XZY":this._x=f*h*d-o*u*m,this._y=o*u*d-f*h*m,this._z=o*h*m+f*u*d,this._w=o*h*d+f*u*m;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],h=e[6],d=e[10],f=n+l+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-o)*u,this._z=(a-i)*u}else if(n>l&&n>d){let u=2*Math.sqrt(1+n-l-d);this._w=(h-c)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+o)/u}else if(l>d){let u=2*Math.sqrt(1+l-n-d);this._w=(r-o)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-l);this._w=(a-i)/u,this._x=(r+o)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(it(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,h=e._w;return this._x=n*h+a*l+i*o-r*c,this._y=i*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-i*l,this._w=a*h-n*l-i*c-r*o,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,i=-i,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,e=Math.sin(e*o)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(di.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(di.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*i-l*n),h=2*(l*e-r*i),d=2*(r*n-a*e);return this.x=e+c*o+a*d-l*h,this.y=n+c*h+l*o-r*d,this.z=i+c*d+r*h-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=it(this.x,t.x,e.x),this.y=it(this.y,t.y,e.y),this.z=it(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=it(this.x,t,e),this.y=it(this.y,t,e),this.z=it(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=i*c-r*l,this.y=r*a-n*c,this.z=n*l-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yn.copy(this).projectOnVector(t),this.sub(yn)}reflect(t){return this.sub(yn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(it(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yn=new vt,di=new St,Z=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,c,o)}set(t,e,n,i,r,a,l,c,o){let h=this.elements;return h[0]=t,h[1]=i,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],x=i[0],g=i[3],_=i[6],y=i[1],T=i[4],L=i[7],U=i[2],P=i[5],J=i[8];return r[0]=a*x+l*y+c*U,r[3]=a*g+l*T+c*P,r[6]=a*_+l*L+c*J,r[1]=o*x+h*y+d*U,r[4]=o*g+h*T+d*P,r[7]=o*_+h*L+d*J,r[2]=f*x+u*y+m*U,r[5]=f*g+u*T+m*P,r[8]=f*_+u*L+m*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8];return e*a*h-e*l*o-n*r*h+n*l*c+i*r*o-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],d=h*a-l*o,f=l*c-h*r,u=o*r-a*c,m=e*d+n*f+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(i*o-h*n)*x,t[2]=(l*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-l*e)*x,t[6]=u*x,t[7]=(n*c-o*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+t,-i*o,i*c,-i*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return ue("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mn.makeScale(t,e)),this}rotate(t){return ue("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mn.makeRotation(-t)),this}translate(t,e){return ue("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mn=new Z,fi=new Z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pi=new Z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function as(){let s={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===je&&(i.r=ae(i.r),i.g=ae(i.g),i.b=ae(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(i.r=Ne(i.r),i.g=Ne(i.g),i.b=Ne(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?Hn:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Gn]:{primaries:t,whitePoint:n,transfer:Hn,toXYZ:fi,fromXYZ:pi,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:t,whitePoint:n,transfer:je,toXYZ:fi,fromXYZ:pi,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),s}var Zt=as();function ae(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ne(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ce,nn=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ce===void 0&&(Ce=Xn("canvas")),Ce.width=t.width,Ce.height=t.height;let i=Ce.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ce}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xn("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ae(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ae(e[n]/255)*255):e[n]=ae(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},os=0,sn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?r.push(Sn(i[a].image)):r.push(Sn(i[a]))}else r=Sn(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sn(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?nn.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var ls=0,bn=new vt,Ue=class s extends Ge{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ke,i=ke,r=Pi,a=Li,l=Ni,c=Di,o=s.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ls++}),this.uuid=si(),this.name="",this.source=new sn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bn).x}get height(){return this.source.getSize(bn).y}get depth(){return this.source.getSize(bn).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ni)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fn:t.x=t.x-Math.floor(t.x);break;case ke:t.x=t.x<0?0:1;break;case On:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fn:t.y=t.y-Math.floor(t.y);break;case ke:t.y=t.y<0?0:1;break;case On:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=ni;Ue.DEFAULT_ANISOTROPY=1;var qn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=it(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,o=c[0],h=c[4],d=c[8],f=c[1],u=c[5],m=c[9],x=c[2],g=c[6],_=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(o+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(o+1)/2,L=(u+1)/2,U=(_+1)/2,P=(h+f)/4,J=(d+x)/4,yt=(m+g)/4;return T>L&&T>U?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=P/n,r=J/n):L>U?L<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(L),n=P/i,r=yt/i):U<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(U),n=J/r,i=yt/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-x)/y,this.z=(f-h)/y,this.w=Math.acos((o+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=it(this.x,t.x,e.x),this.y=it(this.y,t.y,e.y),this.z=it(this.z,t.z,e.z),this.w=it(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=it(this.x,t,e),this.y=it(this.y,t,e),this.z=it(this.z,t,e),this.w=it(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var te=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,l,c,o,h,d,f,u,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,c,o,h,d,f,u,m,x,g)}set(t,e,n,i,r,a,l,c,o,h,d,f,u,m,x,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=l,_[13]=c,_[2]=o,_[6]=h,_[10]=d,_[14]=f,_[3]=u,_[7]=m,_[11]=x,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ie.setFromMatrixColumn(t,0).length(),r=1/Ie.setFromMatrixColumn(t,1).length(),a=1/Ie.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(i),o=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,m=l*h,x=l*d;e[0]=c*h,e[4]=-c*d,e[8]=o,e[1]=u+m*o,e[5]=f-x*o,e[9]=-l*c,e[2]=x-f*o,e[6]=m+u*o,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,u=c*d,m=o*h,x=o*d;e[0]=f+x*l,e[4]=m*l-u,e[8]=a*o,e[1]=a*d,e[5]=a*h,e[9]=-l,e[2]=u*l-m,e[6]=x+f*l,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,u=c*d,m=o*h,x=o*d;e[0]=f-x*l,e[4]=-a*d,e[8]=m+u*l,e[1]=u+m*l,e[5]=a*h,e[9]=x-f*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,u=a*d,m=l*h,x=l*d;e[0]=c*h,e[4]=m*o-u,e[8]=f*o+x,e[1]=c*d,e[5]=x*o+f,e[9]=u*o-m,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,u=a*o,m=l*c,x=l*o;e[0]=c*h,e[4]=x-f*d,e[8]=m*d+u,e[1]=d,e[5]=a*h,e[9]=-l*h,e[2]=-o*h,e[6]=u*d+m,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*c,u=a*o,m=l*c,x=l*o;e[0]=c*h,e[4]=-d,e[8]=o*h,e[1]=f*d+x,e[5]=a*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=l*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cs,t,hs)}lookAt(t,e,n){let i=this.elements;return qt.subVectors(t,e),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),he.crossVectors(n,qt),he.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),he.crossVectors(n,qt)),he.normalize(),Ze.crossVectors(qt,he),i[0]=he.x,i[4]=Ze.x,i[8]=qt.x,i[1]=he.y,i[5]=Ze.y,i[9]=qt.y,i[2]=he.z,i[6]=Ze.z,i[10]=qt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],x=n[6],g=n[10],_=n[14],y=n[3],T=n[7],L=n[11],U=n[15],P=i[0],J=i[4],yt=i[8],Mt=i[12],Dt=i[1],_t=i[5],et=i[9],Et=i[13],kt=i[2],ht=i[6],$=i[10],Ct=i[14],Nt=i[3],ee=i[7],S=i[11],M=i[15];return r[0]=a*P+l*Dt+c*kt+o*Nt,r[4]=a*J+l*_t+c*ht+o*ee,r[8]=a*yt+l*et+c*$+o*S,r[12]=a*Mt+l*Et+c*Ct+o*M,r[1]=h*P+d*Dt+f*kt+u*Nt,r[5]=h*J+d*_t+f*ht+u*ee,r[9]=h*yt+d*et+f*$+u*S,r[13]=h*Mt+d*Et+f*Ct+u*M,r[2]=m*P+x*Dt+g*kt+_*Nt,r[6]=m*J+x*_t+g*ht+_*ee,r[10]=m*yt+x*et+g*$+_*S,r[14]=m*Mt+x*Et+g*Ct+_*M,r[3]=y*P+T*Dt+L*kt+U*Nt,r[7]=y*J+T*_t+L*ht+U*ee,r[11]=y*yt+T*et+L*$+U*S,r[15]=y*Mt+T*Et+L*Ct+U*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],x=t[7],g=t[11],_=t[15],y=c*u-o*f,T=l*u-o*d,L=l*f-c*d,U=a*u-o*h,P=a*f-c*h,J=a*d-l*h;return e*(x*y-g*T+_*L)-n*(m*y-g*U+_*P)+i*(m*T-x*U+_*J)-r*(m*L-x*P+g*J)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],h=t[10];return e*(a*h-l*o)-n*(r*h-l*c)+i*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],x=t[13],g=t[14],_=t[15],y=e*l-n*a,T=e*c-i*a,L=e*o-r*a,U=n*c-i*l,P=n*o-r*l,J=i*o-r*c,yt=h*x-d*m,Mt=h*g-f*m,Dt=h*_-u*m,_t=d*g-f*x,et=d*_-u*x,Et=f*_-u*g,kt=y*Et-T*et+L*_t+U*Dt-P*Mt+J*yt;if(kt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ht=1/kt;return t[0]=(l*Et-c*et+o*_t)*ht,t[1]=(i*et-n*Et-r*_t)*ht,t[2]=(x*J-g*P+_*U)*ht,t[3]=(f*P-d*J-u*U)*ht,t[4]=(c*Dt-a*Et-o*Mt)*ht,t[5]=(e*Et-i*Dt+r*Mt)*ht,t[6]=(g*L-m*J-_*T)*ht,t[7]=(h*J-f*L+u*T)*ht,t[8]=(a*et-l*Dt+o*yt)*ht,t[9]=(n*Dt-e*et-r*yt)*ht,t[10]=(m*P-x*L+_*y)*ht,t[11]=(d*L-h*P-u*y)*ht,t[12]=(l*Mt-a*_t-c*yt)*ht,t[13]=(e*_t-n*Mt+i*yt)*ht,t[14]=(x*T-m*U-g*y)*ht,t[15]=(h*U-d*T+f*y)*ht,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-i*c,o*c+i*l,0,o*l+i*c,h*l+n,h*c-i*a,0,o*c-i*l,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,h=a+a,d=l+l,f=r*o,u=r*h,m=r*d,x=a*h,g=a*d,_=l*d,y=c*o,T=c*h,L=c*d,U=n.x,P=n.y,J=n.z;return i[0]=(1-(x+_))*U,i[1]=(u+L)*U,i[2]=(m-T)*U,i[3]=0,i[4]=(u-L)*P,i[5]=(1-(f+_))*P,i[6]=(g+y)*P,i[7]=0,i[8]=(m+T)*J,i[9]=(g-y)*J,i[10]=(1-(f+x))*J,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ie.set(i[0],i[1],i[2]).length(),l=Ie.set(i[4],i[5],i[6]).length(),c=Ie.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Kt.copy(this);let o=1/a,h=1/l,d=1/c;return Kt.elements[0]*=o,Kt.elements[1]*=o,Kt.elements[2]*=o,Kt.elements[4]*=h,Kt.elements[5]*=h,Kt.elements[6]*=h,Kt.elements[8]*=d,Kt.elements[9]*=d,Kt.elements[10]*=d,e.setFromRotationMatrix(Kt),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,i,r,a,l=ze,c=!1){let o=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(l===ze)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Wn)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=d,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=x,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,r,a,l=ze,c=!1){let o=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(l===ze)m=-2/(a-r),x=-(a+r)/(a-r);else if(l===Wn)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=d,o[9]=0,o[13]=u,o[2]=0,o[6]=0,o[10]=m,o[14]=x,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ie=new vt,Kt=new te,cs=new vt(0,0,0),hs=new vt(1,1,1),he=new vt,Ze=new vt,qt=new vt,mi=new te,gi=new St,ye=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],l=i[8],c=i[1],o=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mi.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mi,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gi.setFromEuler(this),this.setFromQuaternion(gi,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ye.DEFAULT_ORDER="XYZ";var rn=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},us=0,_i=new vt,Pe=new St,re=new te,Je=new vt,Be=new vt,ds=new vt,fs=new St,xi=new vt(1,0,0),vi=new vt(0,1,0),yi=new vt(0,0,1),Mi={type:"added"},ps={type:"removed"},Le={type:"childadded",child:null},wn={type:"childremoved",child:null},An=!0,Tn=!0,Me=class s extends Ge{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:us++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new vt,e=new ye,n=new St,i=new vt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Z}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=An,this.matrixWorldAutoUpdate=Tn,this.matrixWorldNeedsUpdate=!1,this.layers=new rn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pe.setFromAxisAngle(t,e),this.quaternion.multiply(Pe),this}rotateOnWorldAxis(t,e){return Pe.setFromAxisAngle(t,e),this.quaternion.premultiply(Pe),this}rotateX(t){return this.rotateOnAxis(xi,t)}rotateY(t){return this.rotateOnAxis(vi,t)}rotateZ(t){return this.rotateOnAxis(yi,t)}translateOnAxis(t,e){return _i.copy(t).applyQuaternion(this.quaternion),this.position.add(_i.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xi,t)}translateY(t){return this.translateOnAxis(vi,t)}translateZ(t){return this.translateOnAxis(yi,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(re.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Je.copy(t):Je.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Be.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?re.lookAt(Be,Je,this.up):re.lookAt(Je,Be,this.up),this.quaternion.setFromRotationMatrix(re),i&&(re.extractRotation(i.matrixWorld),Pe.setFromRotationMatrix(re),this.quaternion.premultiply(Pe.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mi),Le.child=t,this.dispatchEvent(Le),Le.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ps),wn.child=t,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),re.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),re.multiply(t.parent.matrixWorld)),t.applyMatrix4(re),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mi),Le.child=t,this.dispatchEvent(Le),Le.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Be,t,ds),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Be,fs,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let d=c[o];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));i.material=l}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];i.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),m=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ue('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),An}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ue('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),An=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ue('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ue('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tn=t}};Me.DEFAULT_UP=new vt(0,1,0);var Fi={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qt={h:0,s:0,l:0},ve={h:0,s:0,l:0};function En(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=rs(t,1),e=it(e,0,1),n=it(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=En(a,r,t+1/3),this.g=En(a,r,t),this.b=En(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,i),this}setStyle(t,e=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jt){let n=Fi[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ae(t.r),this.g=ae(t.g),this.b=ae(t.b),this}copyLinearToSRGB(t){return this.r=Ne(t.r),this.g=Ne(t.g),this.b=Ne(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jt){return Zt.workingToColorSpace(Ft.copy(this),t),Math.round(it(Ft.r*255,0,255))*65536+Math.round(it(Ft.g*255,0,255))*256+Math.round(it(Ft.b*255,0,255))}getHexString(t=Jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Ft.copy(this),e);let n=Ft.r,i=Ft.g,r=Ft.b,a=Math.max(n,i,r),l=Math.min(n,i,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let d=a-l;switch(o=h<=.5?d/(a+l):d/(2-a-l),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=o,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Ft.copy(this),e),t.r=Ft.r,t.g=Ft.g,t.b=Ft.b,t}getStyle(t=Jt){Zt.workingToColorSpace(Ft.copy(this),t);let e=Ft.r,n=Ft.g,i=Ft.b;return t!==Jt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qt),this.setHSL(Qt.h+t,Qt.s+e,Qt.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qt),t.getHSL(ve),Qt.s===0&&(Qt.h=ve.h),ve.s===0&&(ve.h=Qt.h);let n=vn(Qt.h,ve.h,e),i=vn(Qt.s,ve.s,e),r=vn(Qt.l,ve.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Rt;Rt.NAMES=Fi;function Oi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Si(i))i.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Si(i[0])){let r=[];for(let a=0,l=i.length;a<l;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function zt(s){let t={};for(let e=0;e<s.length;e++){let n=Oi(s[e]);for(let i in n)t[i]=n[i]}return t}function Si(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function De(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function $e(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var de=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let l=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},an=class extends de{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kn,endingEnd:kn}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,l=i[r],c=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case zn:r=t,l=2*e-n;break;case Vn:r=i.length-2,l=e+i[r]-i[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zn:a=t,c=2*n-e;break;case Vn:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let o=(n-e)*.5,h=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,_=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,T=(-1-u)*g+(1.5+u)*x+.5*m,L=u*g-u*x;for(let U=0;U!==l;++U)r[U]=_*a[h+U]+y*a[o+U]+T*a[c+U]+L*a[d+U];return r}},on=class extends de{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==l;++f)r[f]=a[o+f]*d+a[c+f]*h;return r}},ln=class extends de{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},cn=class extends de{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(i-e),x=1-m;for(let g=0;g!==l;++g)r[g]=a[o+g]*x+a[c+g]*m;return r}let f=l*2,u=t-1;for(let m=0;m!==l;++m){let x=a[o+m],g=a[c+m],_=u*f+m*2,y=d[_],T=d[_+1],L=t*f+m*2,U=h[L],P=h[L+1],J=gs(n,e,y,U,i);r[m]=Bi(J,x,T,P,g)}return r}};function Bi(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function ms(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function gs(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let l=Bi(r,t,e,n,i)-s;if(Math.abs(l)<1e-10)break;let c=ms(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Yt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=De(e,this.TimeBufferType),this.values=De(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:De(t.times,Array),values:De(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),$e(t.settings)&&(n.settings={inTangents:De(t.settings.inTangents,Array),outTangents:De(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ln(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new on(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new an(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cn(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ve:e=this.InterpolantFactoryMethodDiscrete;break;case tn:e=this.InterpolantFactoryMethodLinear;break;case Qe:e=this.InterpolantFactoryMethodSmooth;break;case Bn:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ve;case this.InterpolantFactoryMethodLinear:return tn;case this.InterpolantFactoryMethodSmooth:return Qe;case this.InterpolantFactoryMethodBezier:return Bn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;$e(this.settings)&&(bi(this.settings.inTangents,t),bi(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;$e(this.settings)&&(wi(this.settings.inTangents,t),wi(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){wt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){wt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(i!==void 0&&ns(i))for(let l=0,c=i.length;l!==c;++l){let o=i[l];if(isNaN(o)){wt("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qe,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],h=t[l+1];if(o!==h&&(l!==1||o!==t[0]))if(i)c=!0;else{let d=l*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[f+m]||x!==e[u+m]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let d=l*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,$e(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function bi(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function wi(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Yt.prototype.ValueTypeName="";Yt.prototype.TimeBufferType=Float32Array;Yt.prototype.ValueBufferType=Float32Array;Yt.prototype.DefaultInterpolation=tn;var fe=class extends Yt{constructor(t,e,n){super(t,e,n)}};fe.prototype.ValueTypeName="bool";fe.prototype.ValueBufferType=Array;fe.prototype.DefaultInterpolation=Ve;fe.prototype.InterpolantFactoryMethodLinear=void 0;fe.prototype.InterpolantFactoryMethodSmooth=void 0;var hn=class extends Yt{constructor(t,e,n,i){super(t,e,n,i)}};hn.prototype.ValueTypeName="color";var un=class extends Yt{constructor(t,e,n,i){super(t,e,n,i)}};un.prototype.ValueTypeName="number";var dn=class extends de{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(i-e),o=t*l;for(let h=o+l;o!==h;o+=4)St.slerpFlat(r,0,a,o-l,a,o,c);return r}},He=class extends Yt{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new dn(this.times,this.values,this.getValueSize(),t)}};He.prototype.ValueTypeName="quaternion";He.prototype.InterpolantFactoryMethodSmooth=void 0;var pe=class extends Yt{constructor(t,e,n){super(t,e,n)}};pe.prototype.ValueTypeName="string";pe.prototype.ValueBufferType=Array;pe.prototype.DefaultInterpolation=Ve;pe.prototype.InterpolantFactoryMethodLinear=void 0;pe.prototype.InterpolantFactoryMethodSmooth=void 0;var fn=class extends Yt{constructor(t,e,n,i){super(t,e,n,i)}};fn.prototype.ValueTypeName="vector";var pn=class{constructor(t,e,n){let i=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return o.push(h,d),this},this.removeHandler=function(h){let d=o.indexOf(h);return d!==-1&&o.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=o.length;d<f;d+=2){let u=o[d],m=o[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ki=new pn,mn=class{constructor(t){this.manager=t!==void 0?t:ki,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ri="\\[\\]\\.:\\/",_s=new RegExp("["+ri+"]","g"),ai="[^"+ri+"]",xs="[^"+ri.replace("\\.","")+"]",vs=/((?:WC+[\/:])*)/.source.replace("WC",ai),ys=/(WCOD+)?/.source.replace("WCOD",xs),Ms=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ai),Ss=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ai),bs=new RegExp("^"+vs+ys+Ms+Ss+"$"),ws=["material","materials","bones","map"],Ke=["__proto__","constructor","prototype"],Yn=class{constructor(t,e,n){let i=n||gt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},gt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_s,"")}static parseTrackName(t){let e=bs.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ws.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ke.includes(n)||Ke.includes(e.objectIndex)||Ke.includes(i)||Ke.includes(r)){wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===o){o=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[i];if(a===void 0){let o=e.nodeName;wt("PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Yn;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xo=new Float32Array(1);var Zn=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var As=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ts=`#ifdef USE_ALPHAHASH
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
#endif`,Es=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Is=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ps=`#ifdef USE_AOMAP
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
#endif`,Ls=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ds=`#ifdef USE_BATCHING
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
#endif`,Ns=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Us=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Os=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bs=`#ifdef USE_IRIDESCENCE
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
#endif`,ks=`#ifdef USE_BUMPMAP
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
#endif`,zs=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ws=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ys=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zs=`#define PI 3.141592653589793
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
} // validated`,Js=`vec3 transformedNormal = objectNormal;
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
#endif`,$s=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ks=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,js=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tr="gl_FragColor = linearToOutputTexel( gl_FragColor );",er=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nr=`#ifdef USE_ENVMAP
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
#endif`,ir=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sr=`#ifdef USE_ENVMAP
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
#endif`,rr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ar=`#ifdef USE_ENVMAP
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
#endif`,or=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ur=`#ifdef USE_GRADIENTMAP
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
}`,dr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mr=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gr=`#ifdef USE_ANISOTROPY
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
#endif`,_r=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mr=`PhysicalMaterial material;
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
#endif`,Sr=`uniform sampler2D dfgLUT;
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
}`,br=`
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
#endif`,wr=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ar=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tr=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Er=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rr=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cr=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ir=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pr=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dr=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nr=`#if defined( USE_POINTS_UV )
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
#endif`,Ur=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fr=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Or=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Br=`#if defined( USE_MORPHCOLORS )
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
#endif`,kr=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zr=`#ifdef USE_MORPHTARGETS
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
#endif`,Vr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gr=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hr=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qr=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yr=`#ifdef USE_NORMALMAP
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
#endif`,Zr=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jr=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$r=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kr=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qr=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jr=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ta=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ea=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,na=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ia=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sa=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ra=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aa=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oa=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,la=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ca=`float getShadowMask() {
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
}`,ha=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ua=`#ifdef USE_SKINNING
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
#endif`,da=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fa=`#ifdef USE_SKINNING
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
#endif`,pa=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ma=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ga=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_a=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xa=`#ifdef USE_TRANSMISSION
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
#endif`,va=`#ifdef USE_TRANSMISSION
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
#endif`,ya=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ma=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sa=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ba=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wa=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Aa=`uniform sampler2D t2D;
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
}`,Ta=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ea=`uniform float backgroundBlurriness;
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
}`,Ra=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ca=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ia=`#include <common>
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
}`,Pa=`#if DEPTH_PACKING == 3200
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
}`,La=`#define DISTANCE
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
}`,Da=`#define DISTANCE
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
}`,Na=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ua=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fa=`uniform float scale;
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
}`,Oa=`uniform vec3 diffuse;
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
}`,Ba=`#include <common>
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
}`,ka=`uniform vec3 diffuse;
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
}`,za=`#define LAMBERT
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
}`,Va=`#define LAMBERT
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
}`,Ga=`#define MATCAP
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
}`,Ha=`#define MATCAP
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
}`,Wa=`#define NORMAL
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
}`,Xa=`#define NORMAL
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
}`,qa=`#define PHONG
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
}`,Ya=`#define PHONG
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
}`,Za=`#define STANDARD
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
}`,Ja=`#define STANDARD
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
}`,$a=`#define TOON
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
}`,Ka=`#define TOON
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
}`,Qa=`uniform float size;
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
}`,ja=`uniform vec3 diffuse;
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
}`,to=`#include <common>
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
}`,eo=`uniform vec3 color;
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
}`,no=`uniform float rotation;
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
}`,io=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:As,alphahash_pars_fragment:Ts,alphamap_fragment:Es,alphamap_pars_fragment:Rs,alphatest_fragment:Cs,alphatest_pars_fragment:Is,aomap_fragment:Ps,aomap_pars_fragment:Ls,batching_pars_vertex:Ds,batching_vertex:Ns,begin_vertex:Us,beginnormal_vertex:Fs,bsdfs:Os,iridescence_fragment:Bs,bumpmap_pars_fragment:ks,clipping_planes_fragment:zs,clipping_planes_pars_fragment:Vs,clipping_planes_pars_vertex:Gs,clipping_planes_vertex:Hs,color_fragment:Ws,color_pars_fragment:Xs,color_pars_vertex:qs,color_vertex:Ys,common:Zs,defaultnormal_vertex:Js,displacementmap_pars_vertex:$s,displacementmap_vertex:Ks,emissivemap_fragment:Qs,emissivemap_pars_fragment:js,colorspace_fragment:tr,colorspace_pars_fragment:er,envmap_fragment:nr,envmap_common_pars_fragment:ir,envmap_pars_fragment:sr,envmap_pars_vertex:rr,envmap_physical_pars_fragment:gr,envmap_vertex:ar,fog_vertex:or,fog_pars_vertex:lr,fog_fragment:cr,fog_pars_fragment:hr,gradientmap_pars_fragment:ur,lightmap_pars_fragment:dr,lights_lambert_fragment:fr,lights_lambert_pars_fragment:pr,lights_pars_begin:mr,lights_toon_fragment:_r,lights_toon_pars_fragment:xr,lights_phong_fragment:vr,lights_phong_pars_fragment:yr,lights_physical_fragment:Mr,lights_physical_pars_fragment:Sr,lights_fragment_begin:br,lights_fragment_maps:wr,lights_fragment_end:Ar,lightprobes_pars_fragment:Tr,logdepthbuf_fragment:Er,logdepthbuf_pars_fragment:Rr,logdepthbuf_pars_vertex:Cr,logdepthbuf_vertex:Ir,map_fragment:Pr,map_pars_fragment:Lr,map_particle_fragment:Dr,map_particle_pars_fragment:Nr,metalnessmap_fragment:Ur,metalnessmap_pars_fragment:Fr,morphinstance_vertex:Or,morphcolor_vertex:Br,morphnormal_vertex:kr,morphtarget_pars_vertex:zr,morphtarget_vertex:Vr,normal_fragment_begin:Gr,normal_fragment_maps:Hr,normal_pars_fragment:Wr,normal_pars_vertex:Xr,normal_vertex:qr,normalmap_pars_fragment:Yr,clearcoat_normal_fragment_begin:Zr,clearcoat_normal_fragment_maps:Jr,clearcoat_pars_fragment:$r,iridescence_pars_fragment:Kr,opaque_fragment:Qr,packing:jr,premultiplied_alpha_fragment:ta,project_vertex:ea,dithering_fragment:na,dithering_pars_fragment:ia,roughnessmap_fragment:sa,roughnessmap_pars_fragment:ra,shadowmap_pars_fragment:aa,shadowmap_pars_vertex:oa,shadowmap_vertex:la,shadowmask_pars_fragment:ca,skinbase_vertex:ha,skinning_pars_vertex:ua,skinning_vertex:da,skinnormal_vertex:fa,specularmap_fragment:pa,specularmap_pars_fragment:ma,tonemapping_fragment:ga,tonemapping_pars_fragment:_a,transmission_fragment:xa,transmission_pars_fragment:va,uv_pars_fragment:ya,uv_pars_vertex:Ma,uv_vertex:Sa,worldpos_vertex:ba,background_vert:wa,background_frag:Aa,backgroundCube_vert:Ta,backgroundCube_frag:Ea,cube_vert:Ra,cube_frag:Ca,depth_vert:Ia,depth_frag:Pa,distance_vert:La,distance_frag:Da,equirect_vert:Na,equirect_frag:Ua,linedashed_vert:Fa,linedashed_frag:Oa,meshbasic_vert:Ba,meshbasic_frag:ka,meshlambert_vert:za,meshlambert_frag:Va,meshmatcap_vert:Ga,meshmatcap_frag:Ha,meshnormal_vert:Wa,meshnormal_frag:Xa,meshphong_vert:qa,meshphong_frag:Ya,meshphysical_vert:Za,meshphysical_frag:Ja,meshtoon_vert:$a,meshtoon_frag:Ka,points_vert:Qa,points_frag:ja,shadow_vert:to,shadow_frag:eo,sprite_vert:no,sprite_frag:io};var I={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Z}},envmap:{envMap:{value:null},envMapRotation:{value:new Z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Z},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0},uvTransform:{value:new Z}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}}},zi={basic:{uniforms:zt([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:zt([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:zt([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:zt([I.common,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.roughnessmap,I.metalnessmap,I.fog,I.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:zt([I.common,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.gradientmap,I.fog,I.lights,{emissive:{value:new Rt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:zt([I.common,I.bumpmap,I.normalmap,I.displacementmap,I.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:zt([I.points,I.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:zt([I.common,I.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:zt([I.common,I.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:zt([I.common,I.bumpmap,I.normalmap,I.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:zt([I.sprite,I.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Z}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:zt([I.common,I.displacementmap,{referencePosition:{value:new vt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:zt([I.lights,I.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};zi.physical={uniforms:zt([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Z},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Z},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Z},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Z},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Z},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Z}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var so=new Z;so.set(-1,0,0,0,1,0,0,0,1);var rp={[Jn]:"LINEAR_TONE_MAPPING",[$n]:"REINHARD_TONE_MAPPING",[Kn]:"CINEON_TONE_MAPPING",[Qn]:"ACES_FILMIC_TONE_MAPPING",[ti]:"AGX_TONE_MAPPING",[ei]:"NEUTRAL_TONE_MAPPING",[jn]:"CUSTOM_TONE_MAPPING"};var ap=new Float32Array(16),op=new Float32Array(9),lp=new Float32Array(4);var cp={[Jn]:"Linear",[$n]:"Reinhard",[Kn]:"Cineon",[Qn]:"ACESFilmic",[ti]:"AgX",[ei]:"Neutral",[jn]:"Custom"};var hp={[Ai]:"SHADOWMAP_TYPE_PCF",[Ti]:"SHADOWMAP_TYPE_VSM"};var up={[Ii]:"ENVMAP_MODE_REFRACTION"};var dp={[Ei]:"ENVMAP_BLENDING_MULTIPLY",[Ri]:"ENVMAP_BLENDING_MIX",[Ci]:"ENVMAP_BLENDING_ADD"};var ro=new Z;ro.set(-1,0,0,0,1,0,0,0,1);var fp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Vi=[["Bip01",-1,[0,.92329,0],[0,-.70711,0,.70711],[.01,.01,.01]],["Pelvis",0,[-0,1e-5,0],[.70711,.70711,-0,0],[1,1,1]],["Spine",1,[12.02631,-.16055,-2e-5],[-0,0,-.0109,.99994],[1,1,1]],["L Thigh",2,[-12.02692,-.10164,8.83685],[.04547,-.98888,-.13938,.02488],[1,1,1]],["L Calf",3,[42.60605,0,1e-5],[-0,-0,-55e-5,1],[1,1,1]],["L Foot",4,[40.04542,1e-5,-0],[.01478,-.0279,.04091,.99866],[1,1,1]],["L Toe0",5,[9.96946,13.37084,-1e-5],[-0,0,.70711,.70711],[1,1,1]],["R Thigh",2,[-12.02693,-.10159,-8.83684],[-.04547,.98888,-.13937,.02488],[1,1,1]],["R Calf",7,[42.60604,0,0],[0,0,-55e-5,1],[1,1,1]],["R Foot",8,[40.04541,0,-0],[-.01478,.0279,.04091,.99866],[1,1,1]],["R Toe0",9,[9.96946,13.37084,3e-5],[0,-0,.70711,.70711],[1,1,1]],["Spine1",2,[12.40818,-.0097,-0],[-0,0,-.04302,.99907],[1,1,1]],["Spine2",11,[12.19214,-.00985,0],[0,0,-.02614,.99966],[1,1,1]],["Neck",12,[17.1538,-2.70904,0],[0,-0,.1907,.98165],[1,1,1]],["Head",13,[7.03011,12e-5,-0],[-0,0,-.03249,.99947],[1,1,1]],["LCaninus",14,[5.79936,10.03615,2.81177],[.19062,-.17509,.65283,.71191],[1,1,1]],["LCheek",14,[7.86666,8.96022,3.95059],[.13257,-.13495,.69992,.68871],[1,1,1]],["LEye",14,[10.20783,7.02705,3.00003],[0,-0,.64503,.76416],[1,1,1]],["LEyeBlinkBottom",14,[9.6294,8.12185,3.25705],[.09613,-.0883,.6701,.7307],[1,1,1]],["LEyeBlinkTop",14,[11.01531,7.83323,3.18521],[.1019,-.10862,.56186,.81372],[1,1,1]],["LInnerEyebrow",14,[12.07119,8.78503,2.52209],[.06419,-.05896,.67331,.7342],[1,1,1]],["LMasseter",14,[4.25139,7.16638,5.46117],[.2582,-.28246,.6814,.62389],[1,1,1]],["LMouthCorner",14,[3.78947,9.94453,2.6451],[.15813,-.20155,.71463,.65091],[1,1,1]],["LOuterEyebrow",14,[11.6406,7.69714,4.70423],[.18039,-.18559,.656,.709],[1,1,1]],["LUpperlip",14,[4.66391,10.84474,1.36122],[.17033,-.17056,.68654,.68598],[1,1,1]],["MJaw",14,[3.05389,1.15098,0],[.0012,-.00426,.7641,.64508],[1,1,1]],["LMouthBottom",25,[10.33537,-2.43573,1.30728],[-.0383,-.21562,-.16943,.9609],[1,1,1]],["MBottomLip",25,[10.55407,-2.33331,-.08901],[-0,0,-.17365,.98481],[1,1,1]],["MTongue",25,[7.25117,-1.56666,.06097],[.00303,.01334,-.1757,.98435],[1,1,1]],["RMouthBottom",25,[10.315,-2.42166,-1.4825],[.03838,.21604,-.16941,.96081],[1,1,1]],["MMiddleEyebrow",14,[11.79378,9.29352,1e-5],[-0,-0,.6769,.73607],[1,1,1]],["MNose",14,[8.08278,11.31724,2e-5],[-0,-0,.67313,.73953],[1,1,1]],["MUpperLip",14,[4.71668,10.98139,2e-5],[-0,-0,.67588,.73701],[1,1,1]],["RCaninus",14,[5.79942,10.03616,-2.81172],[-.19061,.17508,.65283,.71191],[1,1,1]],["RCheek",14,[7.86665,8.96019,-3.95052],[-.13255,.13493,.69992,.68872],[1,1,1]],["REye",14,[10.20784,7.02707,-2.99999],[-0,-0,.64503,.76416],[1,1,1]],["REyeBlinkBottom",14,[9.62935,8.12187,-3.25701],[-.09613,.0883,.6701,.7307],[1,1,1]],["REyeBlinkTop",14,[11.01531,7.83325,-3.18515],[-.1019,.10862,.56186,.81372],[1,1,1]],["RInnerEyebrow",14,[12.07115,8.78505,-2.52203],[-.06419,.05896,.67331,.7342],[1,1,1]],["RMasseter",14,[4.25129,7.16626,-5.46109],[-.2582,.28245,.6814,.62389],[1,1,1]],["RMouthCorner",14,[3.78944,9.94455,-2.64505],[-.15813,.20154,.71463,.65091],[1,1,1]],["ROuterEyebrow",14,[11.64071,7.69715,-4.70419],[-.18039,.18559,.656,.709],[1,1,1]],["RUpperlip",14,[4.66399,10.84474,-1.36115],[-.17002,.17025,.68662,.68605],[1,1,1]],["L Clavicle",13,[-4.63106,2.64623,7.65054],[.60582,-.15081,.77129,.12391],[1,1,1]],["L UpperArm",43,[9.83862,-3e-5,-2e-5],[.07617,.25037,.00896,.96511],[1,1,1]],["L Forearm",44,[25.2676,2e-5,-3e-5],[-0,-0,-.2029,.9792],[1,1,1]],["L Hand",45,[24.01576,-2e-5,-3e-5],[-.67395,.09312,.06877,.72966],[1,1,1]],["L Finger0",46,[3.1262,.52554,-3.07159],[.70684,.30751,-.01598,.63684],[1,1,1]],["L Finger01",47,[2.67387,-5e-5,0],[0,0,.124,.99228],[1,1,1]],["L Finger02",48,[3.79118,4e-5,-1e-5],[-0,-0,.02795,.99961],[1,1,1]],["L Finger1",46,[9.36187,-.10405,-1.71367],[.03186,-.03443,.02576,.99857],[1,1,1]],["L Finger11",50,[3.7778,2e-5,-2e-5],[-0,0,.1048,.99449],[1,1,1]],["L Finger12",51,[2.23821,-4e-5,-2e-5],[0,-0,.06649,.99779],[1,1,1]],["L Finger2",46,[9.36962,-.46042,.3779],[-.11839,-.07825,.07841,.98677],[1,1,1]],["L Finger21",53,[4.27606,-1e-5,1e-5],[-0,0,.06424,.99793],[1,1,1]],["L Finger22",54,[2.83837,-1e-5,1e-5],[0,0,.14158,.98993],[1,1,1]],["L Finger3",46,[8.81913,.01429,2.53546],[-.13886,-.0715,.08907,.9837],[1,1,1]],["L Finger31",56,[3.88552,-2e-5,1e-5],[-0,0,.09401,.99557],[1,1,1]],["L Finger32",57,[2.17469,5e-5,5e-5],[-0,0,.07835,.99693],[1,1,1]],["L Finger4",46,[7.93598,.88547,4.16687],[-.29078,-.11159,.18722,.93163],[1,1,1]],["L Finger41",59,[2.99156,1e-5,3e-5],[0,-0,.049,.9988],[1,1,1]],["L Finger42",60,[1.6002,4e-5,3e-5],[0,0,.00305,1],[1,1,1]],["R Clavicle",13,[-4.63108,2.64627,-7.65055],[-.60581,.15081,.77129,.12391],[1,1,1]],["R UpperArm",62,[9.8386,-3e-5,-3e-5],[-.07617,-.25037,.00896,.96511],[1,1,1]],["R Forearm",63,[25.26764,-1e-5,5e-5],[0,0,-.2029,.9792],[1,1,1]],["R Hand",64,[24.01574,3e-5,3e-5],[.67395,-.09312,.06877,.72966],[1,1,1]],["R Finger0",65,[3.12621,.52556,3.07164],[-.70684,-.30751,-.01598,.63684],[1,1,1]],["R Finger01",66,[2.67386,-4e-5,0],[0,0,.124,.99228],[1,1,1]],["R Finger02",67,[3.79117,6e-5,-0],[0,0,.02795,.99961],[1,1,1]],["R Finger1",65,[9.36189,-.10407,1.71372],[-.03186,.03443,.02576,.99857],[1,1,1]],["R Finger11",69,[3.77781,3e-5,3e-5],[0,-0,.1048,.99449],[1,1,1]],["R Finger12",70,[2.23823,-2e-5,-5e-5],[0,0,.06649,.99779],[1,1,1]],["R Finger2",65,[9.36959,-.46043,-.37786],[.11839,.07825,.07841,.98677],[1,1,1]],["R Finger21",72,[4.2761,1e-5,-1e-5],[-0,-0,.06424,.99793],[1,1,1]],["R Finger22",73,[2.83837,-2e-5,-1e-5],[-0,-0,.14158,.98993],[1,1,1]],["R Finger3",65,[8.81917,.01433,-2.53542],[.13886,.0715,.08907,.9837],[1,1,1]],["R Finger31",75,[3.88548,-2e-5,-0],[0,0,.09401,.99557],[1,1,1]],["R Finger32",76,[2.17468,-1e-5,-5e-5],[0,0,.07835,.99693],[1,1,1]],["R Finger4",65,[7.936,.88551,-4.16687],[.29078,.11159,.18722,.93163],[1,1,1]],["R Finger41",78,[2.99154,1e-5,3e-5],[-0,-0,.049,.9988],[1,1,1]],["R Finger42",79,[1.60018,1e-5,-8e-5],[0,-0,.00304,1],[1,1,1]]];var w=(s,t=1)=>Math.sin(s*t),ge=Math.PI*2,Fe={down:{fk:[3,7,14,0,0],c:.24},long:{fk:[0,6,6,0,0],c:.18},belly:{on:["Spine1",.045,-.1,.125],el:[1,-.5,-.35],f:[-1,-.12,.12],n:[0,0,-1],c:.1},bellyU:{on:["Spine1",.02,-.02,.125],el:[1,-.3,-.3],f:[-1,.05,.12],n:[0,0,-1],c:.1},chest:{on:["Spine2",.03,0,.135],el:[1,-.5,-.1],f:[-.9,.3,.05],n:[0,0,-1],c:.1},heart:{on:["Spine2",-.02,.05,.13],el:[1,-.6,0],f:[-.85,.4,.05],n:[0,0,-1],c:.1},ribs:{on:["Spine1",.142,-.03,.03],el:[1,-.25,-.7],f:[-.3,-.25,1],n:[-1,0,-.1],c:.12},lips:{on:["Head",.012,.022,.13],el:[.7,-1,.1],f:[-.35,1,.1],n:[0,.05,-1],tip:1,c:[.5,.05,.12,.85,.95]},nose:{on:["Head",.035,.035,.11],el:[.8,-1,.1],f:[-.35,1,.05],n:[0,0,-1],tip:1,c:[.5,.05,.1,.8,.9]},jaw:{on:["Head",.068,.062,.045],el:[1,-.7,.1],f:[-.15,1,-.1],n:[-1,0,0],tip:1,c:.1},jawdn:{on:["Head",.052,0,.075],el:[1,-.9,.15],f:[-.2,1,-.1],n:[-.9,0,-.4],tip:1,c:.12},temple:{on:["Head",.075,.1,.05],el:[1,-.4,.1],f:[-.2,1,0],n:[-1,0,0],tip:1,c:.2},straw:{on:["Head",.02,-.01,.2],el:[.8,-1,.1],f:[-.9,.5,-.15],n:[-.2,0,-1],tip:1,c:[.4,.35,.5,.7,.8]},cup1:{on:["Head",.05,-.02,.19],el:[.9,-1,.1],f:[-.7,.5,.3],n:[-.7,-.1,-.6],tip:1,c:.42},call:{on:["Head",.055,-.02,.12],el:[1,-.6,.1],f:[-.45,.9,.1],n:[-.8,0,-.35],tip:1,c:.25},whisper:{on:["Head",.07,-.02,.1],el:[1,-.7,.2],f:[-.2,1,.15],n:[-.6,0,-.7],tip:1,c:.12},lap:{on:["world",.12,.63,.29],w:1,el:[1,.1,-.3],f:[-.3,-.05,1],n:[0,-1,0],c:.15},table:{on:["world",.17,.88,.3],w:1,el:[1,-.2,-.3],f:[-.35,0,1],n:[0,-1,0],c:.15},hip:{on:["Pelvis",.155,.13,.03],el:[1,0,-.6],f:[-.7,-.3,.6],n:[-.8,0,-.5],c:.25},up:{fk:[172,8,6,0,0],c:.08},upsoft:{fk:[160,18,22,0,0],c:.15},side90:{fk:[0,88,6,0,0],c:.08},fwd:{fk:[88,-6,6,0,0],c:.1},half:{fk:[45,8,20,0,0],c:.2},back:{fk:[-34,10,6,0,0],c:.2},fist:{fk:[8,9,58,0,0],c:1},fistlow:{fk:[3,8,18,0,0],c:1},heavy:{fk:[0,3,3,0,0],c:.3},hang:{fk:[88,4,4,0,0],c:.25},point:{fk:[78,4,4,0,0],c:[.8,.02,.95,1,1]},pointup:{fk:[104,4,4,0,0],c:[.8,.02,.95,1,1]},pointlow:{fk:[55,4,6,0,0],c:[.8,.02,.95,1,1]},come:{fk:[42,6,62,20,-20],c:.1},come2:{fk:[42,6,100,20,35],c:.6},stop:{fk:[70,2,28,0,-70],c:.03},go:{fk:[70,38,6,0,0],c:.1},open:{fk:[24,26,62,40,0],c:.12},offer:{fk:[34,12,58,30,-15],c:.12},glass:{fk:[22,6,74,18,0],c:[.35,.5,.5,.52,.55]},cupw:{on:["Spine2",.045,-.07,.27],el:[1,-.8,-.1],f:[-.35,.25,1],n:[-1,0,.1],c:.36},cupsip:{on:["Head",.045,-.105,.18],el:[1,-.9,.1],f:[-.35,.4,1],n:[-1,0,.1],c:.36},read:{on:["Spine2",.09,-.03,.31],el:[1,-.9,-.1],f:[-.35,.55,.8],n:[-.7,.3,-.5],c:.3},look:{on:["Head",.04,-.11,.27],el:[.9,-1,0],f:[-.4,.8,.2],n:[-.6,.1,-.7],tip:1,c:.42},thread:{on:["Head",.022,-.13,.235],el:[1,-.8,0],f:[-.7,.6,.2],n:[-.3,0,-1],tip:1,c:[.35,.35,.6,.8,.85]},phone:{on:["Head",.092,.02,.035],el:[.9,-1,.35],f:[-.1,1,.1],n:[-1,0,.1],c:[.35,.45,.55,.6,.6]},chin:{on:["Head",.02,-.075,.1],el:[.6,-1,.2],f:[-.5,.8,0],n:[-.2,0,-1],tip:1,c:[.3,.3,.7,.85,.9]},neck:{on:["Neck",.02,.03,-.07],el:[1,.35,.1],f:[-.8,.2,-.4],n:[0,-.1,1],c:.2},hug:{on:["Spine2",-.13,-.02,.14],el:[.7,-1,.2],f:[-.9,.25,-.1],n:[.25,0,-1],c:.2},wipe:{on:["Head",0,.13,.115],el:[1,.1,.2],f:[-1,.1,-.1],n:[0,-.2,-1],c:.1},knock:{fk:[74,4,62,0,0],c:.95},pull:{on:["world",.13,1,.4],w:1,el:[.7,-.8,-.4],f:[-.1,.1,1],n:[0,-1,0],c:.7},wall:{on:["world",.12,1.3,.52],w:1,el:[.8,-.7,-.2],f:[0,1,.15],n:[0,-.1,1],c:.05},floor:{on:["world",.2,.02,.35],w:1,el:[1,.2,-.4],f:[-.2,0,1],n:[0,-1,0],c:.1},press:{on:["Spine2",.1,0,.42],el:[1,-.5,0],f:[-.1,1,.2],n:[0,0,1],c:.05},press0:{on:["Spine2",.12,-.02,.2],el:[1,-.7,-.2],f:[-.1,1,.1],n:[0,0,1],c:.05},punch0:{on:["Spine2",.13,-.1,.12],el:[.7,-.6,-.7],f:[0,.1,1],n:[-1,0,0],c:1},punch1:{on:["Spine2",.03,.05,.52],el:[1,-.3,0],f:[0,0,1],n:[-.3,-1,0],c:1},box:{on:["world",.19,.5,.4],w:1,el:[1,-.2,-.4],f:[-.15,-.1,1],n:[-1,0,0],c:.12},boxup:{on:["Spine1",.18,-.12,.33],el:[1,-.4,-.4],f:[-.15,0,1],n:[-1,0,0],c:.12},bagin:{on:["world",.12,.62,.5],w:1,el:[1,-.1,-.3],f:[-.2,-.4,1],n:[-.3,-1,0],c:.3},lieup:{fk:[92,0,2,0,0],c:.1},lieside:{fk:[8,28,8,0,0],c:.15},liebel:{on:["Spine1",.03,-.09,.12],el:[1,-.1,-.4],f:[-1,-.1,.1],n:[0,0,-1],c:.1}};var ct=(...s)=>({fk:s,c:.2}),oo={at:[0,-.34,-.17],sp:[30,0,0],nk:[-14,0,0],rt:[14,0,0],F:[.15,0,0,0,16],K:[.3,0,1],A:"fwd"},Se={stand:{},tall:{A:"long"},ready:{A:"long",nk:[-2,0,0]},eyes:{A:"long",face:{blL:1,blR:1}},bc:{LA:"belly",RA:"chest"},bb:{A:"belly"},b1:{RA:"belly"},ch1:{RA:"heart"},rib:{A:"ribs"},lip:{RA:"lips"},cheek:{A:"nose"},jawh:{A:"jaw"},jawd:{A:"jawdn"},strw:{RA:"straw",props:["straw:mouth"]},temple:{A:"temple"},jawc:{live:s=>({A:{...Fe.jaw,on:["Head",.066+.004*w(s,5),.062+.012*w(s,5),.045+.012*Math.cos(s*5)]}})},slump:{at:[0,-.02,.02],sp:[26,0,0],nk:[-16,0,0],cl:[-4,16],A:"heavy"},tuck:{at:[0,-.035,.05],rt:[-12,0,0],sp:[16,0,0],K:[.1,0,1]},arch:{at:[0,-.01,-.03],rt:[14,0,0],sp:[-18,0,0],nk:[4,0,0]},lock:{at:[0,.012,0],sp:[-6,0,0],nk:[6,0,0]},soft:{at:[0,-.03,0],A:"long"},chinup:{nk:[-28,0,0]},chindn:{nk:[30,0,0],A:"long"},r1:{at:[0,-.02,-.02],sp:[22,0,0],nk:[38,0,0],A:"heavy"},r2:{at:[0,-.05,-.07],rt:[22,0,0],sp:[56,0,0],nk:[36,0,0],A:ct(34,3,4)},r3:{at:[0,-.09,-.13],rt:[58,0,0],sp:[72,0,0],nk:[30,0,0],A:"hang",cam:"side"},hangn:{of:"r3",live:s=>({nk:[30,16*w(s,3),0]})},hangy:{of:"r3",live:s=>({nk:[28+12*w(s,3),0,0]})},sideL:{at:[-.05,0,0],sp:[0,0,-26],nk:[0,0,-10],RA:"up",LA:"hip"},sideR:{at:[.05,0,0],sp:[0,0,26],nk:[0,0,10],LA:"up",RA:"hip"},upr:{sp:[-5,0,0],nk:[-8,0,0],A:"up",F:[.115,.02,.03,14,8,-16]},twL:{sp:[0,42,0],nk:[0,26,0],A:ct(20,20,50)},twR:{sp:[0,-42,0],nk:[0,-26,0],A:ct(20,20,50)},earL:{nk:[0,0,-32],A:"long"},earR:{nk:[0,0,32],A:"long"},lookL:{nk:[0,45,0]},lookR:{nk:[0,-45,0]},shU:{cl:[22,0],A:"long"},shB:{cl:[2,-20],sp:[-4,0,0],A:"long"},shF:{cl:[4,22],A:"long"},shD:{cl:[-6,-4],A:"heavy"},shroll:{live:s=>({cl:[8-12*Math.cos(s*2.4),-15*w(s,2.4)],A:"long"})},wrist:{A:ct(40,12,60),live:s=>({A:{fk:[40,12,60,35*w(s,4),30*Math.cos(s*4)],c:.25+.25*w(s,2)}})},hipc:{A:"hip",live:s=>({at:[.075*w(s,2.2),-.02,.06*Math.cos(s*2.2)],rt:[8*Math.cos(s*2.2),0,-8*w(s,2.2)],sp:[-8*Math.cos(s*2.2),0,8*w(s,2.2)]})},ankL:{at:[-.085,0,0],A:"hip",live:s=>({FL:[.13,.16,.1,20+22*w(s,4),14*Math.cos(s*4)]}),cam:"legs"},ankR:{at:[.085,0,0],A:"hip",live:s=>({FR:[.13,.16,.1,20+22*w(s,4),14*Math.cos(s*4)]}),cam:"legs"},knee:{F:[.07,.02,0,0,4],K:[.02,0,1],live:s=>({at:[.05*w(s,2.6),-.1,.02+.04*Math.cos(s*2.6)],rt:[14,0,0],sp:[14,0,0],nk:[-14,0,0],A:{on:["world",.09,.56,.12],w:1,el:[1,-.2,-.3],f:[0,-.8,.6],n:[0,-.3,-1],c:.25}}),cam:"full"},shA:{live:s=>{let t=w(s,19);return{A:{fk:[22+7*t,20+8*w(s,17),42+18*t,30*w(s,21),25*t],c:.2},cl:[3*w(s,13),0]}}},shLL:{at:[-.09,-.01,0],live:s=>({FL:[.16+.02*w(s,21),.18,.13+.03*w(s,19),25+18*w(s,20),8],A:ct(10,24,20)})},shLR:{at:[.09,-.01,0],live:s=>({FR:[.16+.02*w(s,21),.18,.13+.03*w(s,19),25+18*w(s,20),8],A:ct(10,24,20)})},shall:{live:s=>({at:[.012*w(s,15),-.05+.022*w(s,16),0],cl:[7*w(s,16),0],A:{fk:[8+8*w(s,16),12+7*w(s,15),24+12*w(s,17),14*w(s,16),0],c:.2},nk:[3*w(s,8),4*w(s,7),0]})},swing:{live:s=>{let t=(1-Math.cos(s*2.7))/2;return{at:[0,-.02-.13*Math.sin(t*Math.PI)**2,-.02],sp:[16*Math.sin(t*Math.PI),0,0],A:{fk:[-25+165*t,6,8,0,0],c:.15}}}},swingback:{at:[0,-.09,-.04],rt:[10,0,0],sp:[16,0,0],A:ct(-35,8,6)},rock:{live:s=>{let t=Math.max(.15,1-s/9);return{rt:[4.5*t*w(s,2.4),0,0],at:[0,0,.07*t*w(s,2.4)],A:"long"}}},squat:{...oo},up2:{at:[0,-.02,0],A:ct(20,6,20),F:[.15,0,0,0,16]},marchL:{at:[-.05,0,0],FL:[.1,.14,.3,18,4],LA:ct(-18,7,60),RA:ct(34,5,70)},marchR:{at:[.05,0,0],FR:[.1,.14,.3,18,4],RA:ct(-18,7,60),LA:ct(34,5,70)},mch:{live:s=>{let t=w(s,ge*.5*100/60),e=Math.max(0,t),n=Math.max(0,-t);return{at:[-.045*t,0,0],FL:[.11,.13*e,.27*e,18*e,6],FR:[.11,.13*n,.27*n,18*n,6],LA:ct(8-26*t,7,62),RA:ct(8+26*t,7,62)}}},oneR:{at:[-.095,0,0],rt:[0,0,1.5],FL:[.12,.04,.2,18,6],A:ct(8,16,14)},oneL:{at:[.095,0,0],rt:[0,0,-1.5],FR:[.12,.04,.2,18,6],A:ct(8,16,14)},shR:{at:[-.085,-.01,0]},shL:{at:[.085,-.01,0]},leanF:{rt:[9,0,0],at:[0,0,.09],F:[.115,.02,.012,12,8,-14],A:"long"},step:{at:[0,-.05,.2],sp:[4,0,0],FL:[.11,.4,0,0,6],FR:[.115,-.02,.045,28,8,-28],A:ct(12,14,22)},leanS:{rt:[0,0,-8],at:[.09,0,0],A:"long"},stepS:{at:[.18,-.06,0],FL:[.36,.02,0,0,14],A:ct(8,24,20)},fwdstep:{at:[0,-.01,.12],FL:[.11,.16,0,0,8],FR:[.11,.12,0,0,8],A:"long"},lie:{lie:1,rt:[-90,0,0],at:[0,-.79,0],Fr:0,props:["mat"],cam:"lie",FL:null,FR:null,F:null,A:"lieside"},lieK:{of:"lie",flat:1,F:[.13,.44,0,0,0],FL:[.13,.44,0,0,0],FR:[.13,.44,0,0,0],K:[.05,1,0],props:["mat","book:head"]},lieKb:{of:"lieK",A:"liebel"},lieKa:{of:"lieK",RA:"lieup"},sidelie:{rt:[0,0,90],at:[0,-.79,0],FL:[.62,.22,.1,0,0],FR:[-.6,.24,0,0,0],K:[0,.2,1],nk:[0,0,-18],A:{fk:[60,4,40],c:.2},props:["mat"],cam:"liex",lie:1},crouch:{at:[0,-.42,-.1],rt:[24,0,0],sp:[36,0,0],nk:[-38,0,0],F:[.17,.04,.03,10,18,-10],K:[.35,0,1],A:ct(48,6,30)},prowl:{live:s=>({at:[.05*w(s,1.3),-.3+.02*w(s,2.6),-.05],rt:[26,10*w(s,1.3),0],sp:[30,8*w(s,1.3),0],nk:[-34,-24*w(s,.9),0],F:[.17,.03,0,0,14],K:[.3,0,1],LA:ct(44+16*w(s,1.3),6,30),RA:ct(44-16*w(s,1.3),6,30)})},liftd:{at:[0,-.4,-.17],rt:[34,0,0],sp:[18,0,0],nk:[-26,0,0],F:[.19,.02,0,0,20],K:[.4,0,1],A:"box",cam:"side"},liftu:{at:[0,-.03,-.04],rt:[-5,0,0],sp:[-3,0,0],A:"boxup",cam:"side"},fists:{A:"fist"},fistsd:{A:"fistlow",cl:[4,0]},shhold:{cl:[24,0],A:"fistlow"},facesq:{A:"long",cl:[6,0],face:{browD:1,squint:1,nose:1,press:.9,blL:.9,blR:.9}},bellyT:{sp:[9,0,0],A:"fist",at:[0,-.03,0]},allT:{cl:[22,4],sp:[10,0,0],nk:[6,0,0],A:"fist",at:[0,-.04,0],face:{browD:1,squint:1,press:.9,nose:.8}},tired:{at:[0,-.05,.02],sp:[34,0,6],nk:[18,0,10],cl:[-6,14],A:"heavy",face:{blL:.5,blR:.5,frownL:.2,frownR:.2}},alert:{sp:[-3,14,0],nk:[0,30,0],cl:[6,0],A:ct(12,10,28),face:{wide:.5,brow:.3}},panic:{at:[0,-.08,-.05],sp:[-6,0,0],nk:[-4,0,0],cl:[18,0],A:{fk:[48,22,84,0,-30],c:.05},face:{wide:1,browO:.8,jaw:.25}},proud:{sp:[-9,0,0],nk:[2,0,0],cl:[2,-12],A:"long"},caved:{sp:[24,0,0],nk:[-10,0,0],cl:[2,18],A:"heavy"},pt:{RA:"point"},pthalf:{RA:"pointlow"},ptup:{RA:"pointup",nk:[-6,0,0]},come1:{RA:"come"},come2:{RA:"come2"},stop:{RA:"stop",at:[0,0,.02]},go:{RA:"go",nk:[0,-24,0],sp:[0,-10,0]},shrug:{cl:[20,0],A:"open",nk:[0,0,7]},shrugs:{cl:[18,0],A:"long",nk:[0,0,5]},open:{A:"open"},offer:{RA:"offer",sp:[4,0,0]},wish:{sp:[4,0,0],A:"long",cl:[1,4]},call:{A:"call"},whis:{RA:"whisper",sp:[6,0,0],nk:[4,10,0]},listen:{nk:[4,14,-9],A:"down"},near:{RA:"offer"},far:{A:ct(58,18,18),sp:[-3,0,0]},crowd:{A:ct(62,42,14),sp:[-5,0,0]},hushp:{RA:"lips",sp:[7,0,0]},glass:{RA:"glass",props:["glass:R"],cam:"torso"},glass0:{RA:"glass",cam:"torso"},reachg:{sp:[8,0,0],RA:ct(58,2,22),cam:"torso"},cupw:{A:"cupw",props:["cup:B"],nk:[14,0,0],cam:"torso"},cupn:{A:"cupw",nk:[14,0,0],cam:"torso"},sip:{A:"cupsip",nk:[-6,0,0],props:["cup:B"],cam:"torso"},sipn:{A:"cupsip",nk:[-6,0,0],cam:"torso"},read:{A:"read",nk:[20,0,0],props:["paper:B"],cam:"torso"},read0:{A:"read",nk:[2,0,0],props:["paper:B"],cam:"torso"},obj:{A:"look",nk:[8,0,0],props:["thing:R"],cam:"torso"},objt:{A:"look",props:["thing:R"],cam:"torso",live:s=>({nk:[8,6*w(s,.8),8*w(s,.8)],A:{...Fe.look,on:["Head",.04,-.11+.02*w(s,1.1),.27]}})},thread:{A:"thread",nk:[10,0,0],cam:"torso"},phn:{RA:"phone",props:["phone:R"],nk:[0,0,-6],cam:"torso"},phsee:{RA:"glass",props:["phone:R"],nk:[24,-10,0],cam:"torso"},chin:{RA:"chin",LA:"belly",nk:[8,-10,0]},hug:{A:"hug",cl:[9,10],sp:[10,0,0],nk:[8,0,0]},sweat:{RA:"wipe",nk:[-4,0,0]},neckw:{RA:"neck",nk:[10,0,8]},door:{RA:"pull",props:["door"],cam:"side"},doorp:{RA:"pull",props:["door"],cam:"side",at:[0,-.03,-.09],rt:[-9,0,0]},wall:{RA:"wall",at:[0,0,.04]},winl:{nk:[-3,24,0],LA:"wall"},tea:{A:"table",props:["table","tcup"],sp:[10,0,0],nk:[22,0,0],cam:"torso2"},stir:{props:["table","tcup"],nk:[24,0,0],sp:[9,0,0],cam:"torso2",live:s=>({LA:{on:["world",.07,.93,.3],w:1,el:[1,-.3,-.3],f:[-.4,0,1],n:[-1,0,0],c:.35},RA:{on:["world",0+.02*w(s,5),1.06,.32+.02*Math.cos(s*5)],w:1,el:[1,-.2,-.3],f:[-.5,-.5,.6],n:[-.3,-.8,0],tip:1,c:[.4,.4,.7,.8,.8]}})},pour:{props:["table","tcup","pot:R"],nk:[24,0,0],sp:[9,0,0],cam:"torso2",LA:{on:["world",.07,.93,.3],w:1,el:[1,-.3,-.3],f:[-.4,0,1],n:[-1,0,0],c:.35},RA:{on:["world",.06,1.16,.3],w:1,el:[1,.1,-.3],f:[-.7,-.2,.5],n:[0,-1,.2],c:.6}},serve:{props:["cup:B"],A:{...Fe.cupw,on:["Spine2",.045,-.06,.38]},sp:[8,0,0],cam:"torso"},bag:{A:"bagin",props:["bag"],rt:[14,0,0],sp:[24,0,0],nk:[8,0,0],at:[0,-.03,-.09],cam:"three"},bagl:{props:["bag"],nk:[4,40,0],sp:[6,14,0],A:ct(30,8,40),cam:"three"},photo:{props:["bag","paper:B"],A:"read",nk:[24,0,0],sp:[10,0,0],cam:"three"},punch0:{sp:[4,-20,0],A:"punch0",FL:[.12,.16,0,0,4],FR:[.13,-.1,0,0,24]},punch1:{sp:[6,24,0],at:[0,-.03,.05],RA:"punch1",LA:"punch0",FL:[.12,.16,0,0,4],FR:[.13,-.1,.02,14,24,-14]},press0:{A:"press0",at:[0,-.04,-.05],FL:[.12,.16,0,0,4],FR:[.13,-.12,0,0,24]},press1:{A:"press",at:[0,-.07,.06],rt:[8,0,0],FL:[.12,.16,0,0,4],FR:[.13,-.12,0,0,24]},slash0:{sp:[-4,-38,0],RA:ct(120,40,40),LA:"half"},slash1:{sp:[20,42,0],at:[0,-.09,.03],RA:ct(38,-34,10),LA:"back",F:[.17,0,0,0,14]},wring:{live:s=>({sp:[12+8*w(s,1.6),26*w(s,1.6),8*Math.cos(s*1.6)],at:[.03*w(s,1.6),-.07,0],F:[.16,0,0,0,14],A:{...Fe.press0,on:["Spine2",.03,-.12+.04*w(s,1.6),.26],f:[-.6,.5,.4],n:[0,-.4,-1],c:.75}})},dab:{live:s=>{let t=Math.max(0,w(s,7))**2;return{sp:[3,6,0],RA:{fk:[64+16*t,2,58-50*t,0,-10],c:[.4,.1,.5,.7,.8]}}}},glide:{live:s=>({sp:[0,16*w(s,.9),0],at:[.05*w(s,.9),-.01,0],A:{fk:[62,26+22*w(s,.9),14,0,-10],c:.06},LA:{fk:[62,26-22*w(s,.9),14,0,-10],c:.06}})},flick:{live:s=>{let t=Math.abs(w(s,5));return{sp:[-2,9*w(s,2.5),4*w(s,5)],A:{fk:[52+24*t,20+18*t,70-46*t,40*w(s,5),35*t-20],c:.1}}}},float:{live:s=>({at:[.03*w(s,.8),0,.02*Math.cos(s*.7)],rt:[2*Math.cos(s*.8),0,-3*w(s,.8)],sp:[-4,6*w(s,.6),5*w(s,.8)],nk:[-6,8*w(s,.6),4*w(s,.8)],LA:{fk:[74+16*w(s,.9),40+12*w(s,.7),30,0,-20*w(s,.9)],c:.08},RA:{fk:[74+16*w(s,.8+.1),40+12*Math.cos(s*.7),30,0,-20*Math.cos(s*.9)],c:.08}})},pg0:{at:[0,-.14,-.05],sp:[34,0,0],nk:[20,0,0],F:[.18,0,0,0,18],K:[.3,0,1],A:"hug"},pg1:{sp:[-14,0,0],nk:[-16,0,0],at:[0,0,.05],FL:[.18,.2,0,0,10],FR:[.18,-.12,0,0,22],A:ct(118,48,10)},pgs:{sp:[-4,0,0],nk:[-3,0,0],A:ct(38,20,44)},face:{A:"long",cam:"face"},cu:{A:"long",cam:"close"},cuL:{A:"long",cam:"close",nk:[0,8,0]}},li={sh_head:{raw:1,a:4,d:2.05,t:[0,1.53,0],e:1},sh_neutral:{raw:1,a:0,d:1.5,t:[0,1.66,0],e:0},sh_smile:{raw:1,a:0,y:16,d:2.15,t:[0,1.5,0],e:1},sh_char:{raw:1,a:0,y:26,d:1.85,t:[0,1.56,0],e:4},sh_tql:{raw:1,a:0,y:44,d:2.05,t:[0,1.53,0],e:1},sh_tqr:{raw:1,a:0,y:-44,d:2.05,t:[0,1.53,0],e:1},sh_left:{raw:1,a:0,y:73,d:2.05,t:[0,1.53,0],e:1},sh_right:{raw:1,a:0,y:-73,d:2.05,t:[0,1.53,0],e:1},sh_mid:{raw:1,a:6,d:2.75,t:[0,1.36,0],e:2},sh_full:{raw:1,a:6,d:4.7,t:[0,.95,0],e:4},sh_0:{raw:1,a:0,d:2.05,t:[0,1.53,0],e:1},duo:{a:8,d:4.9,t:[0,.92,0],e:5,w:1.12},wide:{a:12,d:5.2,t:[0,.95,0],e:5,w:.9},full:{a:14,d:4.7,t:[0,.9,0],e:5,w:.72},three:{a:38,d:4.7,t:[0,.88,.1],e:6,w:.8},side:{a:78,d:4.7,t:[0,.85,.05],e:4,w:.85},legs:{a:24,d:3.3,t:[0,.52,.08],e:8,w:.7},torso:{a:20,d:2.7,f:"Spine2",o:[0,.06,.05],t:[0,1.3,0],e:3,w:.75},torso2:{a:26,d:3,t:[0,1.14,.2],e:11,w:.8},breath:{a:60,d:2.7,t:[0,1.2,.03],e:3,w:.75},face:{a:22,d:1.75,f:"Head",o:[0,-.03,.03],t:[0,1.55,0],e:1,w:.8,sw:2},close:{a:6,d:1.35,f:"Head",o:[0,.02,.03],t:[0,1.55,0],e:0,w:.8,sw:1},mouth:{a:26,d:1.12,f:"Head",o:[0,-.02,.05],t:[0,1.55,0],e:0,w:.8,sw:2},sit:{a:32,d:4,t:[0,.75,0],e:7,w:.8},sitc:{a:22,d:2.5,f:"Spine2",o:[0,.02,.05],t:[0,1,0],e:4,w:.75},lie:{a:74,d:4.6,t:[0,.25,-.05],e:16,w:1.1},liex:{a:6,d:4.2,t:[0,.3,0],e:14,w:1.1},far:{a:16,d:6,t:[0,.95,0],e:6,w:.8}},Gi={leadhead:()=>({Neck:[18,0,0],Head:[-6,0,0]}),leadchest:()=>({Spine1:[-7,0,0],Spine2:[-9,0,0],Neck:[8,0,0]}),leadbelly:()=>({Spine1:[-14,0,0],Spine2:[6,0,0],Neck:[4,0,0]}),leadhips:()=>({Spine1:[8,0,0],Spine2:[8,0,0],Neck:[-10,0,0]}),leadknees:()=>({Spine1:[6,0,0],Neck:[-5,0,0]}),cave:()=>({Spine1:[9,0,0],Spine2:[11,0,0],Neck:[-8,0,0]}),lift:()=>({Spine2:[-9,0,0],Neck:[4,0,0]}),tiny:()=>({Neck:[4,0,0]}),no:s=>({Head:[0,13*w(s,5),0]}),yes:s=>({Head:[7*w(s,5),0,0]}),sway:s=>({Spine1:[0,0,3*w(s,1.5)]}),turnhead:s=>({Neck:[0,Math.min(1,s/1.2)*22,0],Head:[0,Math.min(1,s/1.2)*20,0]}),nod1:s=>({Head:[s<.9?9*Math.sin(s/.9*Math.PI):0,0,0]}),rollhead:s=>({Neck:[16*Math.max(0,Math.cos(s*1.5)),0,15*w(s,1.5)],Head:[12*Math.max(0,Math.cos(s*1.5)),0,14*w(s,1.5)]}),look:s=>({Head:[2*w(s,.7),20*w(s,.6),0]}),down:()=>({Neck:[10,0,0],Head:[12,0,0]}),away:()=>({Neck:[4,-20,0],Head:[2,-18,0]}),up:()=>({Head:[-12,0,0]}),tilt:()=>({Head:[0,0,8]}),pulse:s=>({Spine2:[1.5*w(s,12.5),0,0]})},me=(s,t,e,n,i,r=.08)=>({fk:[s,t,e,n,i],c:r}),oi=(s,t=ge*1.8)=>Math.abs(Math.sin(s*t/2));Object.assign(Se,{wave:{live:s=>({RA:me(150,26,34+26*w(s,9),0,0,.05),nk:[-2,0,4*w(s,3)],at:[0,-.01+.008*w(s,6),0]})},clap:{live:s=>{let t=oi(s,ge*3);return{A:{on:["Spine2",.015+.13*t,0,.3],el:[1,-.7,-.2],f:[-.1,.75,.65],n:[-1,0,0],c:.05},at:[0,-.01*t,0]}}},dance:{live:s=>{let t=w(s,ge*.9),e=Math.cos(s*ge*.9),n=oi(s);return{at:[.09*t,-.05-.05*n,0],rt:[0,14*t,-5*t],sp:[4,10*t,9*t],nk:[0,-8*t,-10*t],LA:me(110+40*t,40,50-30*e,0,20*t),RA:me(110-40*t,40,50+30*e,0,-20*t),FL:[.15,.02,Math.max(0,t)*.07,0,14],FR:[.15,.02,Math.max(0,-t)*.07,0,14]}}},bhangra:{live:s=>{let t=oi(s),e=w(s,ge*.9);return{at:[0,-.04-.06*t,0],sp:[-4,0,6*e],nk:[-4,0,8*e],A:me(158+10*t,26,18+20*t,0,0,.1),FL:[.14,.1,Math.max(0,e)*.2,10,14],FR:[.14,.1,Math.max(0,-e)*.2,10,14]}}},jump:{live:s=>{let t=s*1.25%1,e=t<.62?Math.sin(t/.62*Math.PI):0,n=t>=.62?Math.sin((t-.62)/.38*Math.PI):0;return{at:[0,.26*e-.12*n,0],sp:[-4*e+10*n,0,0],A:me(40+130*e,30,30-20*e,0,0,.08),F:[.14,0,.25*e,24*e,14]}}},rockstar:{at:[0,-.05,0],sp:[-6,12,0],nk:[-8,0,-8],RA:{fk:[168,20,8,0,0],c:[.9,.02,1,1,.05]},LA:"hip",F:[.24,.02,0,0,18]},look1:{nk:[5,20,0],A:"long"},statue1:{at:[-.07,-.03,0],rt:[0,0,3],LA:me(120,50,40,0,0),RA:me(30,60,70,0,0),FL:[.2,.12,.28,20,12],nk:[0,0,-8],face:{wide:.6}},idea:{RA:{fk:[96,18,96,0,0],c:[.8,.02,1,1,1]},LA:"hip",nk:[-6,0,6],face:{browO:.6,cp:.5}},hide:{at:[0,-.1,0],sp:[16,-20,0],nk:[-8,30,0],A:"press0",face:{wide:.6,brow:.4}},laugh:{live:s=>({sp:[8+5*w(s,11),0,0],nk:[-10+4*w(s,11),0,0],cl:[5*w(s,11)+4,0],LA:"belly",RA:"belly",at:[0,-.02+.012*w(s,11),0]}),face:{cp:1,ck:.6,aa:.7,squint:.45}},king:{sp:[-10,0,0],nk:[-8,0,0],cl:[2,-10],A:"hip",F:[.2,.02,0,0,18]},servant:{sp:[34,0,0],nk:[-18,0,0],A:{on:["Spine2",.012,-.05,.2],el:[1,-.7,0],f:[-.05,1,.2],n:[-1,0,0],c:.03},cam:"three"},namaste:{sp:[7,0,0],nk:[6,0,0],A:{on:["Spine2",.012,0,.2],el:[1,-.5,0],f:[-.05,1,.1],n:[-1,0,0],c:.03}},forehead:{RA:{on:["Head",.03,.2,.13],el:[1,-.1,.2],f:[-.2,1,0],n:[0,0,-1],c:.1},props:["card:R"]},tiptoe:{live:s=>{let t=w(s,ge*.45),e=Math.max(0,t),n=Math.max(0,-t);return{at:[-.05*t,-.06,0],sp:[18,8*t,0],nk:[-14,-10*t,0],FL:[.1,.2*e,.18*e,30,4,-24],FR:[.1,.2*n,.18*n,30,4,-24],A:{on:["Spine2",.08,0+.02*t,.2],el:[1,-.4,-.2],f:[-.1,.5,.8],n:[0,-1,0],c:.55}}}},hot:{live:s=>{let t=w(s,ge*1.7),e=Math.max(0,t),n=Math.max(0,-t);return{at:[-.03*t,-.02,0],FL:[.13,.1*e,.24*e,10,10],FR:[.13,.1*n,.24*n,10,10],A:me(60,40+16*t,80,0,-20,.06),face:{ee:.5,brow:.6,wide:.4}}}},sad:{sp:[24,0,0],nk:[16,0,0],cl:[-6,12],A:"heavy",face:{frownL:.7,frownR:.7,brow:.8}},cold:{live:s=>({cl:[14+2*w(s,30),8],sp:[12,2*w(s,26),0],A:"hug",at:[.004*w(s,34),-.05,0]}),face:{ee:.4,brow:.6}}});for(let s of["","cup","book","umbrella","phone"])for(let t of["","_up"])Se["cos"+(s?"_"+s:"")+t]={...s?{RA:s==="umbrella"?{fk:[40,10,70,0,0],c:.7}:"glass",props:[s+":R"]}:{},...t?{LA:{fk:[150,24,30,0,0],c:.08}}:{},cam:"wide"};Object.assign(Se,{palms:{A:{fk:[44,24,100,0,-24],c:.02}},hold1:{RA:"phsee",of:"phsee"},type:{A:{on:["Spine2",.05,-.05,.3],el:[1,-.8,-.1],f:[-.4,.7,.5],n:[-.5,0,-.8],c:.4},props:["phone:R"],nk:[20,0,0],cam:"torso",live:s=>({nk:[20+1.5*w(s,2),0,0]})},film1:{A:{on:["Head",.05,-.03,.36],el:[1,-.9,-.1],f:[-.5,.85,.1],n:[-.5,0,-.8],c:.4},props:["phone:R"],nk:[2,0,0],cam:"torso"}});delete Se.hold1;var Wt=(s=0,t=0,e=0)=>new vt(s,t,e),we=Math.PI/180,We=()=>new St,Vt=(s=0,t=0,e=0)=>new St().setFromEuler(new ye(s*we,t*we,e*we,"YXZ")),Hi=s=>s<=0?0:s>=1?1:s*s*(3-2*s),Mp=Wt(1),Sp=Wt(0,1),Wi=Wt(0,0,1),Xi=null,Yi=async()=>Xi??=await fetch((globalThis.COACH_DIR||"coach/")+"coach.anim").then(s=>{if(!s.ok)throw Error("anim");return s.arrayBuffer()}).then(s=>{let t=new DataView(s).getUint32(0,!0);return{...JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,t))),buf:s,at:4+t}}).catch(s=>{throw Xi=null,s}),Zi=s=>{let e=new Me,n={};{let A=[];for(let[N,E,B,W,Q]of Vi){let k=new Me;k.position.set(...B),k.quaternion.set(...W),k.scale.set(...Q),(E<0?e:A[E]).add(k),A.push(k),N!=="Bip01"&&(n[N]=k)}}e.updateMatrixWorld(!0);let i={},r={};for(let A in n)i[A]=n[A].getWorldQuaternion(We()),r[A]=n[A].getWorldPosition(Wt());let a=s.bones.filter(A=>n[A]),l=Object.fromEntries(a.map((A,N)=>[A,N])),c=a.map(A=>{let N=n[A].parent;return Object.keys(n).find(B=>n[B]===N)??null}),o=1,h=()=>({d:a.map(We),r:Wt(),feet:null,arm:{L:null,R:null}}),d=A=>{let N=n.Pelvis;for(let E=0;E<a.length;E++){let B=n[a[E]],W=A.d[E].clone().multiply(i[a[E]]),Q=c[E]?A.d[l[c[E]]].clone().multiply(i[c[E]]):B.parent.getWorldQuaternion(We());B.quaternion.copy(Q.invert().multiply(W))}N.position.copy(N.parent.worldToLocal(r.Pelvis.clone().add(A.r))),e.updateMatrixWorld(!0)},f=A=>n[A].getWorldPosition(Wt()),u=(A,N)=>{let E=new te,B=N.clone().sub(A.clone().multiplyScalar(N.dot(A))).normalize();return E.makeBasis(A,B,A.clone().cross(B))},m=(A,N,E,B,W,Q,k)=>{let mt=f(N),tt=r[N].distanceTo(r[E]),rt=r[E].distanceTo(r[B]),G=W.clone().sub(mt),j=Math.min(G.length(),(tt+rt)*.998);j=Math.max(j,Math.abs(tt-rt)+.02);let dt=G.normalize(),xt=(tt*tt-rt*rt+j*j)/(2*j),D=Math.sqrt(Math.max(1e-6,tt*tt-xt*xt)),Y=Q.clone().sub(dt.clone().multiplyScalar(Q.dot(dt))).normalize(),ot=mt.clone().add(dt.clone().multiplyScalar(xt)).add(Y.multiplyScalar(D)),Lt=mt.clone().add(dt.clone().multiplyScalar(j)),bt=r[E].clone().sub(r[N]).normalize(),Ht=r[B].clone().sub(r[E]).normalize(),_e=bt.clone().cross(Wi.clone().multiplyScalar(k)).normalize(),ie=ot.clone().sub(mt).normalize(),Te=Lt.clone().sub(ot).normalize(),Ee=ie.clone().cross(Te).normalize(),se=(xe,Re)=>new St().setFromRotationMatrix(u(xe,Ee).multiply(u(Re,_e).transpose()));return A.d[l[N]].copy(se(ie,bt)),A.d[l[E]].copy(se(Te,Ht)),ot},x={};for(let A of["L","R"]){let N=r[A+" Hand"],E=r[A+" Finger2"].clone().sub(N).normalize(),B=r[A+" Finger1"].clone().sub(N),W=r[A+" Finger4"].clone().sub(N),Q=B.cross(W).normalize();Q.y>0&&Q.negate(),x[A]={f:E,n:Q.sub(E.clone().multiplyScalar(Q.dot(E))).normalize()}}let g=[0,1,2,3,4],_=(A,N,E,B=0)=>{let W=A.d[l[N+" Hand"]],{f:Q,n:k}=x[N],mt=Q.clone().cross(k).normalize();for(let tt of g){let rt=Array.isArray(E)?E[tt]:E,G=tt?rt*82:rt*38,j=W.clone().multiply(new St().setFromAxisAngle(k,(tt?tt-2.5:0)*B*7*we*(N==="L"?1:-1)));["","1","2"].forEach((dt,xt)=>{let D=`${N} Finger${tt}${dt}`;D in l&&(j=j.clone().multiply(new St().setFromAxisAngle(tt?mt:mt.clone().lerp(k,.6).normalize(),G*(xt?1:.8)*we)),A.d[l[D]].copy(j))})}},y=(A,N)=>N==="R"?Wt(-A[0],A[1],A[2]):Wt(...A),T={},L=(A,N)=>{if(!N&&T[A])return T[A];let E={},B=D=>{let Y=Se[D];if(!Y)throw Error("pose "+D);Y.of&&B(Y.of),Object.assign(E,Y)};B(A),N&&Object.assign(E,N);let W=h(),Q=E.rt||[0,0,0],k=Vt(...Q),mt=E.sp||[0,0,0],tt=E.nk||[0,0,0],rt=(D,Y)=>W.d[l[D]].copy(Y);W.r.set(...E.at||[0,0,0]).multiplyScalar(o),W.o=E,rt("Pelvis",k),rt("Spine",k);let G=k.clone().multiply(Vt(mt[0]*.5,mt[1]*.5,mt[2]*.5)),j=G.clone().multiply(Vt(mt[0]*.5,mt[1]*.5,mt[2]*.5));rt("Spine1",G),rt("Spine2",j);let dt=j.clone().multiply(Vt(tt[0]*.45,tt[1]*.45,tt[2]*.45)),xt=dt.clone().multiply(Vt(tt[0]*.55,tt[1]*.55,tt[2]*.55));rt("Neck",dt),rt("Head",xt);for(let D of["L","R"]){let Y=D==="L"?1:-1,ot=E["c"+D]??E.cl??[0,0];rt(D+" Clavicle",j.clone().multiply(Vt(0,-Y*(ot[1]||0),Y*(ot[0]||0))));let Lt=E[D+"A"]??E.A??"down";if(typeof Lt=="string"&&(Lt=Fe[Lt]||(()=>{throw Error("arm "+Lt)})()),Lt.fk){let[bt,Ht,_e,ie=0,Te=0]=Lt.fk,Ee=r[D+" Forearm"].clone().sub(r[D+" UpperArm"]).normalize(),se=new St().setFromUnitVectors(Ee,Wt(0,-1,0)),xe=j.clone().multiply(Vt(-bt,0,Y*Ht)).multiply(Vt(0,Y*ie,0)).multiply(se);rt(D+" UpperArm",xe);let Re=r[D+" Hand"].clone().sub(r[D+" Forearm"]).normalize(),xn=new St().setFromUnitVectors(Re,Ee),Ye=j.clone().multiply(Vt(-bt,0,Y*Ht)).multiply(Vt(0,Y*ie,0)).multiply(Vt(-_e,0,0)).multiply(se).multiply(xn);rt(D+" Forearm",Ye),rt(D+" Hand",Ye.clone().multiply(new St().setFromAxisAngle(x[D].f.clone().cross(x[D].n).normalize(),Te*we)))}else for(let bt of["UpperArm","Forearm","Hand"])rt(D+" "+bt,j);W.arm[D]=Lt;for(let bt=0;bt<a.length;bt++)a[bt].startsWith(D+" Finger")&&W.d[bt].copy(W.d[l[D+" Hand"]]);for(let bt of["Thigh","Calf","Foot","Toe0"])rt(`${D} ${bt}`,k)}d(W);for(let D of["L","R"]){let Y=E["F"+D]??E.F;if(Y!==null){let ot=Y?[...Y]:[.115,0,.02,0,8],Lt=Wt(ot[0]*(D==="L"?1:-1),(ot[2]??0)+r["L Foot"].y,ot[1]-.03).multiplyScalar(1),bt=E["K"+D]??E.K??[.12,0,1],Ht=y(bt,D);E.Fr&&(Lt.applyQuaternion(k),Ht.applyQuaternion(k));let _e=m(W,D+" Thigh",D+" Calf",D+" Foot",Lt,Ht,-1),ie=Vt(ot[3]||0,(D==="L"?1:-1)*(ot[4]??8)+(E.Fr?Q[1]:0),0);W.d[l[D+" Foot"]].copy(E.lie&&!E.flat?W.d[l[D+" Calf"]].clone().multiply(Vt(ot[3]||0,0,0)):ie),W.d[l[D+" Toe0"]].copy(W.d[l[D+" Foot"]]).multiply(Vt(ot[5]||0,0,0))}}d(W);for(let D of["L","R"]){let Y=W.arm[D];if(!Y.fk){let[ot,Lt,bt,Ht]=Y.on,_e=ot==="world"?We():W.d[l[ot]]??W.d[l.Head],ie=(ot==="world"?Wt():f(ot)).add(y([Lt,bt,Ht+0],D).applyQuaternion(_e)),Te=Y.w?We():W.d[l.Spine2],Ee=y(Y.el||[.6,-.7,-.2],D).applyQuaternion(Te),se=y(Y.f||[0,1,0],D).normalize(),xe=y(Y.n||[0,0,-1],D).normalize(),Re=_e.clone();se.applyQuaternion(Re),xe.applyQuaternion(Re);let xn=new St().setFromRotationMatrix(u(se,xe).multiply(u(x[D].f,x[D].n).transpose())),Ye=Y.tip?.17:.085,ts=ie.clone().sub(se.clone().multiplyScalar(Ye)).sub(xe.clone().multiplyScalar(Y.lift??.022));m(W,D+" UpperArm",D+" Forearm",D+" Hand",ts,Ee,1),W.d[l[D+" Hand"]].copy(xn)}_(W,D,Y.c??.22,Y.s||0)}return d(W),N?W:T[A]=W},U=(A,N,E)=>{let[B,W]=s.clips[A],Q=s.bones.length,k=new Int16Array(s.buf.slice?s._i??(s._i=s.buf.slice(s.at)):s.buf),mt=/^walk/.test(A),tt=B/2,rt=W*Q*4,G=mt?N*s.fps%(W-1):Math.min(W-1.001,N*s.fps<W-1?N*s.fps:J(N*s.fps,W-1)),j=Math.floor(G),dt=G-j;s.v??=k;let xt=s.v;for(let Y=0;Y<Q;Y++){let ot=l[s.bones[Y]];if(ot==null)continue;let Lt=bt=>{let Ht=tt+(bt*Q+Y)*4;return new St(xt[Ht]/32767,xt[Ht+1]/32767,xt[Ht+2]/32767,xt[Ht+3]/32767)};E.d[ot].copy(Lt(j).slerp(Lt(j+1),dt).normalize())}let D=Y=>{let ot=tt+rt+Y*3;return Wt(xt[ot]/1e4,xt[ot+1]/1e4,xt[ot+2]/1e4)};return E.r.copy(D(j).lerp(D(j+1),dt)),/^(sit|stand|turn)/.test(A)||(E.r.x*=.3,E.r.z*=.3),E},P=/^(sitD|standU|turn)$/,J=(A,N)=>{let E=A%(2*N);return E>N?2*N-E:E},yt={},Mt={},Dt=(A,N)=>{_t.m[A]=N},_t={m:{}},et=h(),Et=h(),kt=h(),ht=h(),$=null,Ct=0,Nt=0,ee=!1,S=null,M=null,R=1,O=2,K=!1,nt=null,ut=(A,N)=>{for(let E=0;E<a.length;E++)N.d[E].copy(A.d[E]);N.r.copy(A.r)},X=A=>{let[N,...E]=A.split("+");return{id:N,m:E}},ft=(A,N,E)=>{if(A.id[0]==="@"){let Q=A.id.slice(1),k=A.m.find(G=>/^x[\d.]+$/.test(G)),mt=k?+k.slice(1):1,[,tt]=s.clips[Q],rt=N*mt;U(Q,P.test(Q)?Math.min(rt,(tt-1.01)/s.fps):rt,E);return}let B=Se[A.id]?.live,W=L(A.id,B?B(N):null);ut(W,E)},It=(A,N,E)=>{for(let B of A.m){let W=Gi[B];if(W){let Q=W(N,E)||{};for(let k in Q){let mt=Vt(...Q[k]),tt=l[k];if(k==="root")continue;let rt=E.d[tt].clone(),G=rt.clone().multiply(mt),j=G.multiply(rt.invert()),dt=xt=>a.filter((D,Y)=>{let ot=a[Y];for(;ot;){if(ot===xt)return!0;ot=c[l[ot]]}return!1});for(let xt of dt(k).filter(D=>/Foot/.test(k)||!/Thigh|Calf|Foot|Toe/.test(D)))E.d[l[xt]].premultiply(j)}Q.root&&E.r.add(Wt(...Q.root))}}},Gt={to(A,N,E={}){let B=X(A);$&&(ut(et,kt),ee=!0),B.id==="same"&&(B.id=$?$.st.id:"stand",B.keep=!0);let W=$&&$.st.id===B.id&&B.id[0]==="@"&&!P.test(B.id.slice(1));$={st:B,d:N,b:Math.min(B.id[0]==="@"?.7:Math.max(.5,N*(E.k??.6)),2.6),ct:W?$.ct:0,feet:B.id[0]!=="@"&&!L(B.id).o.lie},Ct=Nt;let Q=B.id[0]==="@"?null:L(B.id).o,k=/^@sit/.test(B.id)||B.id==="@standU";_t.props=[...new Set([...E.props||[],...Q?.props||[],...k?["chair"]:[]])];let mt=E.cam||Q?.cam||(k?"sit":"full");mt!==M&&(M=mt);for(let tt in Mt)Mt[tt]=0;for(let tt of B.m){let rt=lo[tt];rt&&Object.assign(Mt,rt)}Q?.face&&Object.assign(Mt,Q.face),$.br=B.m.find(tt=>/^(in|hold|out|high)$/.test(tt)),$.br0=Pt,$.hi=B.m.includes("high")},tick(A,N){N||(Nt+=A);let E=Nt-Ct;if($){$.ct+=N?0:A,ft($.st,$.ct,Et);let G=Math.min(1,E/$.b),j=ee?$.b<1.3?G>=1?1:1+Math.pow(2,-9*G)*Math.sin((G*7-.75)*Math.PI*.6667)*(G<1?1:0)*.55-.45*(1-Hi(G*1.6)):Hi(G):1;_t.z=G;for(let dt=0;dt<a.length;dt++)et.d[dt].copy(kt.d[dt]).slerp(Et.d[dt],j);et.r.copy(kt.r).lerp(Et.r,j),It($.st,E,et),!$.br&&$.st.id[0]!=="@"&&(Pt+=(.18+.14*Math.sin(Nt*1.5)-Pt)*Math.min(1,A*2))}if($?.br&&!N){let G=Math.min(1,E/Math.max(.2,$.d)),j=.5-Math.cos(Math.PI*G)/2;Pt=$.br==="in"||$.br==="high"?$.br0+(1-$.br0)*j:$.br==="hold"?Math.max($.br0,.96):$.br0*(1-j)}let B=$?.hi?1:0;if(Dt("belly",(1-B)*Pt*1.5),Dt("ribs",Pt*(B?.4:.8)),Dt("chest",Pt*(B?1.5:.35)),B)for(let G of["L","R"]){let j=l[G+" Clavicle"],dt=new St().setFromAxisAngle(Wi,(G==="L"?1:-1)*Pt*13*we);for(let xt=0;xt<a.length;xt++){let D=a[xt],Y=!1;for(;D;){if(D===G+" Clavicle"){Y=!0;break}D=c[l[D]]}Y&&et.d[xt].premultiply(dt)}}d(et),O-=A,O<-.16&&(O=2.2+Math.random()*3.5);let W=O<0?Math.sin(Math.PI*Math.min(1,-O/.16)):0,Q=$?.st.m.find(G=>qi[G]);for(let G of _n){let j=Mt[G]||(ne[G]&&!Mt.browD&&!Mt.cp&&!Mt.frownL?ne[G]:0);Q&&(j=Math.max(j,qi[Q](G,Nt))),yt[G]=(yt[G]||0)+(j-(yt[G]||0))*Math.min(1,A*(Q?16:8));let dt=yt[G];(G==="blL"||G==="blR")&&(dt=Math.max(dt,$?.st.m.includes("noblink")?dt:W)),Dt(G,dt)}let k=li[M]||li.full,mt=K?0:Math.sin(Nt*.25)*(k.sw??3)*.4,tt=Wt(...k.t);if(k.f){let G=f(k.f);tt.set(G.x+(k.o?.[0]||0),G.y+(k.o?.[1]||0),G.z+(k.o?.[2]||0))}let rt=S?Math.min(1,A*3.2):1;S??={y:k.y||0,t:tt.clone(),a:k.a,e:k.e||4,d:k.d,w:k.w||.8},S.t.lerp(tt,rt);for(let[G,j]of[["y",k.y||0],["a",k.a],["e",k.e||4],["d",k.d],["w",k.w||.8]])S[G]+=(j-S[G])*rt;return _t.cam={...S,a:S.a+(k.raw?0:mt),raw:k.raw},_t.breath=Pt,_t.hi=B,_t.t=Nt,_t},snap(){ee=!1,S=null},still(A){K=A},at:f,turn:A=>et.d[l[A]]||et.d[l.Head],out:_t,set:A=>{A(et),d(et)},blank:()=>{for(let A of et.d)A.identity();et.r.set(0,0,0),d(et)},pose:A=>{ut(L(A),et),d(et)},ix:l,cur:et,put:()=>d(et)},Pt=.2,ne={cp:.22,brow:.12},_n=["jaw","aa","ee","eh","oh","oo","pp","ff","ss","nn","dd","kk","puck","funnel","puff","smile","cp","ck","part","frownL","frownR","press","tongue","tup","tdn","tl","tr","blL","blR","wide","brow","browO","browD","squint","nose","exL","inR","inL","exR","up","down"];return d(et),_t.props=[],Gt};var be=(s,t,e)=>t[Math.floor(s*e)%t.length],qi={talk:(s,t)=>{let e=be(t,["aa","ee","oh","pp","eh","ss","aa","oo","dd"],5.5),n=.35+.35*Math.abs(Math.sin(t*2.1));return s===e?n:0},whisper:(s,t)=>{let e=be(t,["ee","ss","eh","dd","pp","oo"],5);return s===e?.42:0},big:(s,t)=>{let e=be(t,["aa","oh","ee","aa","oo","pp"],2.6);return s===e?.95:s==="jaw"&&/aa|oh/.test(e)?.35:0},fast:(s,t)=>{let e=be(t,["aa","pp","ee","dd","oh","kk","eh"],9);return s===e?.6:0},ptk:(s,t)=>{let e=be(t,["pp","aa","dd","aa","kk","aa"],6);return s===e?.65:0},trill:(s,t)=>s==="puck"?.45+.3*Math.sin(t*46):s==="pp"?.35+.35*Math.sin(t*46+1):s==="puff"?.35:0,siren:(s,t)=>s==="oo"?.75:s==="brow"?.35+.35*Math.sin(t*1.2):0,meemay:(s,t)=>{let e=be(t,["ee","eh","aa","oh","oo"],.9);return t*.9%1<.18?s==="pp"?.8:0:s===e?.8:0},chew:(s,t)=>s==="jaw"?.18+.18*Math.sin(t*5):s==="pp"?.3:0,sweep:(s,t)=>{let e=t*2.2;return s==="press"?.15:s==="puff"?0:s==="tl"?Math.max(0,Math.cos(e)):s==="tr"?Math.max(0,-Math.cos(e)):s==="tup"?Math.max(0,Math.sin(e)):s==="tdn"?Math.max(0,-Math.sin(e)):s==="jaw"?.3:0},count:(s,t)=>t*1.4%1<.55&&s===be(t,["aa","oo","ee","oh"],1.4)?.6:0,hey:(s,t)=>t/2.2%1<.35?s==="eh"?.8:s==="jaw"?.2:0:0,ho:(s,t)=>t/1.8%1<.35&&s==="oh"?.95:0},lo={brow:{brow:.7,browO:.2},browD:{browD:.5},puck:{puck:.7},squint:{squint:.55,browD:.15},squint3:{squint:.18,brow:.08},look2:{squint:.35,browD:.3,press:.12},sss:{ss:.75,ee:.2},zzz:{ss:.65,ee:.2},hum:{pp:.35},nnn:{nn:.7,jaw:.06},ng:{jaw:.18,kk:.4},aah:{aa:.85,jaw:.2},open:{aa:.55,jaw:.12},ooh:{oo:.85},haa:{aa:.7},mee:{ee:.8},yawn:{jaw:.75,aa:.5,squint:.5,brow:.4},tongue:{tongue:.9,jaw:.42},jawd:{jaw:.4,aa:.15},blow:{puck:.6,funnel:.25},blowhard:{puck:.75,puff:.4},smile:{cp:.6,ck:.35},grin:{cp:1,ck:.7,part:.6,jaw:.16,squint:.25,brow:.15},warm:{cp:.62,ck:.4,squint:.12,brow:.12},sad:{frownL:.55,frownR:.55,brow:.7},worry:{brow:.75,browD:.25,press:.2},stern:{browD:.6,press:.3},angry:{browD:.85,press:.45,squint:.3},surprise:{wide:.7,browO:.8,brow:.5,jaw:.18},squeeze:{browD:1,squint:1,nose:1,press:.9,blL:.9,blR:.9},closed:{blL:1,blR:1},soft:{},press:{press:.7},alarm:{wide:1,browO:.7,brow:.7,jaw:.25},eyesL:{exL:.85,inR:.85},eyesR:{inL:.85,exR:.85},eyesU:{up:.8},eyesD:{down:.85,blL:.25,blR:.25},tired:{blL:.45,blR:.45,frownL:.15,frownR:.15},yes:{cp:.25,ck:.1},sniff:{nose:.5,squint:.2}};var ce=Math.PI*2,Tt=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),V=s=>(s=Tt(s),s*s*(3-2*s)),at=(s,t,e)=>s+(t-s)*e,C=Math.sin,H=Math.cos,co=Float32Array.from({length:4096},(s,t)=>{let e=C(t*127.1+311.7)*43758.5453;return e-Math.floor(e)}),Oe=s=>co[((s|0)%4096+4096)%4096],b,p={ink:"#241a2b",acc:"#a81423",soft:"#8b7d86",pap:"#f7f1e5",dim:"#6d5f6b"},Ji=12,F=(s,t)=>{let e=s.length,n=[],i=r=>t?s[(r+e)%e]:s[Tt(r,0,e-1)];for(let r=0;r<(t?e:e-1);r++){let a=i(r-1),l=i(r),c=i(r+1),o=i(r+2);for(let h=0;h<Ji;h++){let d=h/Ji,f=u=>.5*(2*l[u]+(c[u]-a[u])*d+(2*a[u]-5*l[u]+4*c[u]-o[u])*d*d+(3*l[u]-a[u]-3*c[u]+o[u])*d*d*d);n.push([f(0),f(1)])}}return n.push(t?n[0]:s[e-1]),n},z=(s,t,e=10)=>Array.from({length:e+1},(n,i)=>[at(s[0],t[0],i/e),at(s[1],t[1],i/e)]),pt=(s,t,e,n=e,i=0,r=12)=>F(Array.from({length:r},(a,l)=>{let c=l/r*ce,o=H(c)*e,h=C(c)*n;return[s+o*H(i)-h*C(i),t+o*C(i)+h*H(i)]}),1),hi=s=>{b.beginPath();for(let t=0;t<s.length;t++)b[t?"lineTo":"moveTo"](s[t][0],s[t][1])},v=(s,{w:t=4.5,c:e=p.ink,p:n=1,s:i=1,dash:r,rough:a=1.6,a:l=1}={})=>{if(n<=0||l<=.01)return;let c=Math.min(s.length,Math.max(2,Math.round(s.length*Math.min(1,n))));if(!(c<2)){b.save(),b.lineCap=b.lineJoin="round",b.strokeStyle=e;for(let o of r?[0]:[0,1]){b.globalAlpha*=o?.45:l,b.lineWidth=o?t*.55:t,r&&b.setLineDash(r);let h=2*a*(o?1.7:1),d=i*17+o*91;b.beginPath();for(let f=0;f<c;f++){let u=f/9+d,m=Math.floor(u),x=u-m,g=x*x*(3-2*x);b[f?"lineTo":"moveTo"](s[f][0]+(Oe(m)*(1-g)+Oe(m+1)*g-.5)*h,s[f][1]+(Oe(m+50)*(1-g)+Oe(m+51)*g-.5)*h)}b.stroke()}b.restore()}},lt=(s,t,e=1)=>{b.save(),b.globalAlpha*=e,b.fillStyle=t,hi(s),b.closePath(),b.fill(),b.restore()},Xe=(s,t,e=16,n=.45)=>{let i=1e9,r=-1e9,a=1e9,l=-1e9;for(let[o,h]of s)i=Math.min(i,o),r=Math.max(r,o),a=Math.min(a,h),l=Math.max(l,h);let c=l-a;b.save(),hi(s),b.closePath(),b.clip(),b.globalAlpha*=n,b.strokeStyle=t,b.lineWidth=2.2,b.beginPath();for(let o=i-c;o<r;o+=e){let h=Oe(o*3)*5;b.moveTo(o+h,l),b.lineTo(o+c*.8+h,a)}b.stroke(),b.restore()},At=(s,t,e=8,n=p.acc,i=1)=>{b.save(),b.globalAlpha*=i,b.fillStyle=n,b.beginPath(),b.arc(s,t,e,0,ce),b.fill(),b.restore()},Xt=(s,t,{c:e=p.acc,p:n=1,w:i=5,z:r=20,al:a=1}={})=>{if(n<=.02)return;let l=[at(s[0],t[0],n),at(s[1],t[1],n)],c=Math.atan2(t[1]-s[1],t[0]-s[0]);v(z(s,l),{w:i,c:e,rough:1,a});for(let o of[-.45,.45])v(z(l,[l[0]-r*H(c+o),l[1]-r*C(c+o)],3),{w:i,c:e,rough:.5,a})},gn=(s,t={})=>{let e=s.length-1,n=s[e],i=s[Math.max(0,e-5)];v(s,t);let r=Math.atan2(n[1]-i[1],n[0]-i[0]);for(let a of[-.45,.45])v(z(n,[n[0]-20*H(r+a),n[1]-20*C(r+a)],3),{...t,p:1,dash:0,rough:.5})},q=(s,t,e,{c:n=p.ink,s:i=38,b:r=700,al:a="left",a:l=1,h:c=0}={})=>{l<=.01||(b.save(),b.globalAlpha*=l,b.fillStyle=n,b.font=c?`400 ${i}px "Rozha One",Georgia,serif`:`${r} ${i}px ${p.font||"sans-serif"}`,b.textAlign=a,b.fillText(s,t,e),b.restore())},$t=(s,t,e,n,i,r=p.ink,a="left")=>{v(z(s,t),{w:2.6,c:p.soft,p:i,rough:.8}),i>0&&At(...s,7,r);let l=Tt(i*3-2),c=a==="left"?14:-14;q(e,t[0]+c,t[1]+6,{c:r,al:a,a:l}),n&&q(n,t[0]+c,t[1]+48,{c:p.dim,s:34,b:400,al:a,a:l})},Bt=(s,t,e,{r:n=20,R:i=90,n:r=3,c:a=p.acc,k:l=.72,w:c=5}={})=>{for(let o=0;o<r;o++){let h=(e*.9+o/r)%1;b.save(),b.globalAlpha*=(1-h)*.9,b.strokeStyle=a,b.lineWidth=c,b.beginPath(),b.ellipse(s,t,at(n,i,h),at(n,i,h)*l,0,0,ce),b.stroke(),b.restore()}},qe=(s,t,e,{q:n=0,sp:i=.8,n:r=5,D:a=420,c:l=p.acc,a:c=1}={})=>{for(let o=0;o<r;o++){let h=(e*.55+o/r)%1,d=40+h*a;b.save(),b.globalAlpha*=C(h*Math.PI)*c,b.strokeStyle=l,b.lineWidth=5,b.beginPath(),b.arc(s,t,d,n-i/2,n+i/2),b.stroke(),b.restore()}},Qi=s=>new Set(s.split("+").slice(1)),le=(s,...t)=>t.some(e=>s.M.has(e)),Ae=(s,t=930,e=120)=>{if(s.nl||!(s.x.g||[s.p]).some(g=>/\+(in|out|hold)\b/.test(g.p)))return;let n=s.x.g||[s.p],i=n.reduce((g,_)=>g+_.d,0),r=70,a=930,l=g=>at(r,a,g/i),c=V(s.t/.7),o=[],h=.12,d=0,f=0;n.forEach((g,_)=>{let y=g.p.match(/\+(in|out|hold)\b/)?.[1],T=y==="in"?1:y==="out"||/\+(sss|zzz|count|hum|aah)\b/.test(g.p)?.08:h,L=h;for(let U=0;U<=16;U++)o.push([l(d+g.d*U/16),t-e*at(L,T,V(U/16))]);_===s.x.f&&(f=d+g.d*s.u),_<s.x.f&&(f=d+g.d),d+=g.d,h=T,v(z([l(d),t+8],[l(d),t+24],2),{w:3,a:c})}),v(z([r,t+16],[a,t+16],30),{w:3,p:c}),v(o,{w:3,c:p.soft,dash:[3,12],p:c});let u=f/i,m=Math.max(1,Math.round(o.length*u));v(o.slice(0,m+1),{w:7,c:p.acc});let x=o[Math.min(m,o.length-1)];At(x[0],x[1],14)},$i={sss:"Sss",zzz:"Zzz",hum:"Mmm",nnn:"Nnn",ng:"Ng",aah:"Aaa",ooh:"Ooo",haa:"Haaa",mee:"Mee",siren:"Ooo",trill:"Brrr",meemay:"Mee may maa",ho:"Ho",hey:"Hey",count:"1 2 3",ptk:"Pa ta ka",whisper:"Whisper"},oe=s=>{for(let t of s.M)if($i[t])return $i[t];return""},ji={breath(s){let t=Tt(s.b),e=V(s.t/1),n=V((s.t-.5)/.7),i=s.hi;b.save(),b.translate(30,-12),b.scale(.87,.87);let r=F([[300,20],[284,95],[238,200],[232,330],[272,470],[318,590],[300,700],[262,800]]),a=(_,y)=>F([[405,20],[412,92],[480,150-20*y],[548+8*_+40*y,260],[556+12*_+30*y,370],[540+62*_,480],[548+112*_,590],[520+78*_,700],[478,800]]),l=i?0:t,c=a(l,i?t:0);v(r,{p:e,w:6}),t>.03&&v(a(0,0),{dash:[4,16],c:p.soft,w:3,s:5}),v(c,{p:e,s:2,w:6});for(let _=0;_<15;_++){let y=Math.floor(12+_*4.8),T=r[y],L=r[y+2];if(!L||e*16<=_)continue;let U=Math.atan2(L[1]-T[1],L[0]-T[0])-Math.PI/2;v(F([[-13,-11],[13,-11],[13,11],[-13,11]].map(([P,J])=>[T[0]+34+P*H(U)-J*C(U),T[1]+P*C(U)+J*H(U)]),1),{w:2.8,c:p.soft,s:_,rough:.7})}let o=118*l,h=i?22*t:0,d=F([[388,150],[338-h*.4,212],[314,330],[330,430+o*.6],[352,432+o*.75],[430,384+o],[505+h,424+o*.72],[532+7*t+h,390],[520+7*t+h,280],[462,178-h*.4]],1),f=F([[322,508],[352,440+o*.75],[430,392+o],[506,430+o*.75],[553+20*l,492]]);lt(d,p.acc,(.08+.17*t)*n),Xe(d,p.acc,21-7*t,.45*n),v(d,{w:4.5,c:p.acc,p:n,s:7}),v(f,{w:10,p:n,s:9}),v(F([[352,20],[356,90],[388,152]]),{w:3.5,c:p.acc,p:n}),v(F([[374,20],[380,84],[414,150]]),{w:3.5,c:p.acc,p:n});let u=s.br,m=u==="in",x=u==="out"||!u&&!!oe(s);if(m||x)for(let _=0;_<6;_++){let y=(s.t*.75+_/6)%1,T=m?y:1-y;At(at(362,398,T*T)+C(_*9)*4,at(0,250,T),7,p.acc,C(y*Math.PI))}let g=s.p.mk;$t([430,392+o],[665,350],m?"Diaphragm goes down":x?"Diaphragm rises":u==="hold"?"Diaphragm stays low":"Diaphragm","the muscle that breathes",n),i?$t([570+36*t,250],[665,190],"Chest lifts","high and quick",n,p.acc):$t([500,190],[665,185],"Chest stays quiet","shoulders too",n,g==="chest"||g==="shoulders"?p.acc:p.ink),l>.05&&Xt([556,610],[552+108*l,610],{p:1}),$t([546+112*l,555],[735,525],m?"Belly moves out":x?"Belly goes in":"Belly","",n,i?p.ink:p.acc),g==="back"&&Bt(262,390,s.t,{R:70}),oe(s)&&x&&q(oe(s),520,76,{s:84,h:1,c:p.acc,a:n}),b.restore(),Ae(s)},ribs(s){let t=Tt(s.b),e=V(s.t/1),n=V((s.t-.5)/.7),i=430;for(let c=0;c<12;c++)e*14>c&&v(F([[-17,-13],[17,-13],[17,13],[-17,13]].map(([o,h])=>[i+o,120+c*50+h]),1),{w:3,c:p.soft,s:c,rough:.8});let r=c=>[120,165,196,212,214,196][c],a=.14*t;for(let c=0;c<6;c++)for(let o of[-1,1]){let h=r(c)*(1+a*(c/3+.5)),d=130+c*74,f=34*t,u=F([[i+o*18,d],[i+o*h*.72,d-26-f*.4],[i+o*h,d+44-f],[i+o*h*.82,d+104-f],[i+o*h*(c<5?.3:.5),d+112-f*.6]]);v(u,{w:c>2?6:4.5,c:c>2?p.acc:p.ink,p:e*1.4-c*.07,s:c*2+o})}v(F([[i-8,240],[i-14,420],[i,560],[i+14,420],[i+8,240]]),{w:4,p:e});let l=214*(1+a*1.8);for(let c of[-1,1])v(F([[i+c*(l+16),410],[i+c*(l+34),470],[i+c*(l+16),545]]),{w:9,p:n,s:3+c}),s.br==="in"?Xt([i+c*(l+44),478],[i+c*(l+110),478],{p:V(s.t*1.4%1.2)}):s.br==="out"&&Xt([i+c*(l+112),478],[i+c*(l+46),478],{p:V(s.t*1.1%1.2)});q(s.br==="in"?"Open sideways":s.br==="out"?"Come together":s.br==="hold"||oe(s)?"Keep them wide":"Palms on the side ribs",i,772,{al:"center",a:n,c:p.acc}),oe(s)&&q(oe(s),880,190,{s:84,h:1,c:p.acc,al:"right",a:n}),Ae(s)},mouth(s){let t=s.m,e=g=>t[g]||0,n=V((s.t-.3)/.6),i=V(s.t/.7),r=e("pp"),a=150*Tt(e("jaw")*1.1+e("aa")*.72+e("oh")*.6+e("eh")*.4+e("ee")*.22+e("oo")*.24+e("ss")*.07+e("kk")*.2+e("dd")*.18+e("nn")*.05+e("funnel")*.3-r*.3,0,1.15),l=165*(1+.3*e("ee")+.22*e("cp")+.12*e("ss")-.45*e("oo")-.42*e("puck")-.3*e("funnel")-.22*e("oh")),c=500,o=400,h=s.M.has("trill"),d=h?C(s.t*60)*9:le(s,"hum","nnn","zzz")?C(s.t*55)*2.5:0,f=1+.25*e("puck"),u=F([[-l-78,0],[-l*.55-26,-a*.8-56*f],[-28,-a-68*f],[0,-a-54*f],[28,-a-68*f],[l*.55+26,-a*.8-56*f],[l+78,0],[l*.5+18,a*.85+70*f],[0,a+90*f],[-l*.5-18,a*.85+70*f]].map(g=>[c+g[0],o+g[1]+(g[1]>0?d:-d)]),1),m=F([[-l-14,0],[-l*.6,-a*.82-1],[0,-a-2],[l*.6,-a*.82-1],[l+14,0],[l*.55,a*.86+1],[0,a+2],[-l*.55,a*.86+1]].map(g=>[c+g[0],o+g[1]+(g[1]>0?d:-d)*.6]),1);if(lt(u,p.acc,.12*i),Xe(u,p.acc,18,.3*i),a>5&&(lt(m,p.night?"#000":"#241a2b"),a>26)){b.save(),hi(m),b.clip(),lt(F([[c-l*.7,o-a*1.05],[c,o-a*1.1],[c+l*.7,o-a*1.05],[c+l*.56,o-a*.52],[c,o-a*.62],[c-l*.56,o-a*.52]],1),p.night?"#e9e4da":"#f7f1e5");let g=e("tup")-e("tdn");lt(pt(c+(e("tl")-e("tr"))*l*.6,o+a*(.95-g*.7),l*.62,a*.55),p.acc,.75),b.restore()}if(v(u,{w:6,c:p.acc,p:i,s:4}),v(m,{w:4.5,p:i,s:6}),e("tongue")>.1){let g=a*.4+190*e("tongue"),_=F([[c-l*.42,o+a*.2],[c-l*.46,o+g*.75],[c,o+g+30],[c+l*.46,o+g*.75],[c+l*.42,o+a*.2]]);lt(_,p.pap),lt(_,p.acc,.3),v(_,{w:5,c:p.acc}),v(z([c,o+a*.4],[c,o+g*.8]),{w:3,c:p.acc}),Xt([c+l*.7+40,o+60],[c+l*.7+40,o+230],{})}if(s.M.has("sweep")){let g=s.t*2.2;At(c+H(g)*(l+34),o+C(g)*(a+36),18),gn(pt(c,o,l+120,a+140).slice(0,40),{w:4,c:p.soft})}if(/^strw/.test(s.id)){v(z([c,o-9],[c+330,o+220]),{w:4}),v(z([c-4,o+9],[c+318,o+236]),{w:4});for(let g=0;g<5;g++){let _=(s.t*.8+g/5)%1,y=s.br==="in"?1-_:_;At(at(c,c+390,y),at(o,o+274,y),7,p.acc,C(_*Math.PI))}}else if(h||le(s,"blow","blowhard","sss","zzz"))for(let g=0;g<5;g++){let _=o-50+g*25,y=(s.t*1.3+g*.21)%1;v(z([c+l+110+y*110,_],[c+l+170+y*130,_+(g-2)*7],5),{w:4.5,c:p.acc,a:C(y*Math.PI)})}if(le(s,"hum","nnn","ng")&&Bt(c,o,s.t,{r:l+90,R:l+230,k:.62,w:4}),s.p.mk==="nose"&&(v(F([[c-60,130],[c-66,190],[c-30,214],[c,200],[c+30,214],[c+66,190],[c+60,130]]),{w:5,p:i}),Bt(c,190,s.t,{R:90})),/^(lip|cheek|jawh)/.test(s.id)){let g=s.id==="cheek"?l+120:0,_=s.id==="cheek"?-90:0;for(let y of g?[-1,1]:[1])At(c+y*g,o+_,13),Bt(c+y*g,o+_,s.t,{R:58,n:2});q(g?"Touch here, both sides":"Finger on the lips",500,150,{al:"center",a:n,c:p.acc})}if(a>40&&!e("tongue")){let g=c-l-140;for(let _ of[-1,1])v(z([g-18,o+_*a],[g+18,o+_*a],3),{w:3.5,a:n}),Xt([g,o],[g,o+_*(a-4)],{c:p.ink,w:3.5,p:n})}let x=oe(s);x?q(x,c,745,{s:104,h:1,c:p.acc,al:"center",a:n}):s.nl||q(e("tongue")>.2?"Tongue out and down":s.br==="in"?"Air comes in":a>60?"Open":/^Rest/.test(s.p.t)?"Rest":"Loose and closed",c,730,{al:"center",a:n}),Ae(s,935,90)},om(s){let t=V(s.t/.8);s.nl=1,b.save(),b.translate(-10,10),b.scale(.62,.62),ji.mouth(s),b.restore(),ci(s,790,250,1.02,s.p.mk),q(s.p.mk==="belly"?"Belly":s.p.mk==="chest"?"Chest":s.p.mk==="head"?"Head":"",790,625,{al:"center",c:p.acc,a:t,s:42});let e=s.x.g,n=/\+(aah|ooh|hum)/.test(s.p.p),i=e.reduce((f,u)=>f+u.d,0),r=e.slice(0,s.x.f).reduce((f,u)=>f+u.d,0)+s.p.d*s.u,a=f=>60+f/i*880,l=775,c=f=>{let u=0;for(let m of e){if(f<=u+m.d){let x=(f-u)/m.d,g=m.p;return g.includes("+aah")?at(20,80,V(x*2.5)):g.includes("+ooh")?at(80,56,V(x*3)):g.includes("+hum")?at(56,30,V(x*3))*(1-V((x-.65)/.35)):2}u+=m.d}return 0},o=0,h=[];for(let f=0;f<=420;f++){let u=i*f/420;o+=u>0&&/hum/.test((()=>{let m=0;for(let x of e){if(u<=m+x.d)return x.p;m+=x.d}return""})())?.72:.42,h.push([a(u),l+C(o)*c(u)])}v(z([60,l],[940,l],30),{w:2.4,c:p.soft,dash:[3,12],p:t}),v(h.slice(0,Math.max(2,Math.round(421*r/i))),{w:5,c:p.acc,rough:.4}),At(a(r),l,12);let d=0;e.forEach((f,u)=>{let m=/\+aah/.test(f.p)?"A":/\+ooh/.test(f.p)?"O":/\+hum/.test(f.p)?"M":/\+in/.test(f.p)?"in":"",x=a(d+f.d/2),g=u===s.x.f;v(z([a(d),878],[a(d),904],2),{w:3,p:t}),d+=f.d,q(m,x,m==="in"?942:956,{al:"center",s:m==="in"?36:g?88:66,h:m!=="in",b:400,c:g?p.acc:p.soft,a:t})})},jaw(s){let t=V(s.t/.9),e=V((s.t-.4)/.6),n=Tt((s.m.jaw||0)*1.2+(s.m.aa||0)*.35+.05),i=n*.42,r=330,a=330,l=o=>o.map(([h,d])=>{let f=h-r,u=d-a;return[r+f*H(i)-u*C(i),a+f*C(i)+u*H(i)]});v(F([[250,120],[232,220],[262,300],[330,318],[420,300],[560,318],[690,350]]),{w:5.5,p:t});for(let o=0;o<6;o++)v(F([[520+o*30,322+o*6],[518+o*30,362+o*6],[536+o*30,372+o*6],[546+o*30,330+o*6]]),{w:3.5,p:t*1.5-o*.1,s:o});let c=F(l([[322,322],[300,420],[330,520],[420,560],[560,556],[690,520],[716,470],[690,430],[560,466],[440,470],[392,440],[372,340]]),1);lt(c,p.acc,.12),Xe(c,p.acc,18,.35*t),v(c,{w:6,c:p.acc,p:t,s:3});for(let o=0;o<6;o++)v(F(l([[520+o*30,466-o*6],[520+o*30,424-o*6],[540+o*30,420-o*6],[546+o*30,460-o*6]])),{w:3.5,p:t*1.5-o*.1,s:o+9});if(At(r,a,16),/^jawc/.test(s.id)){let o=s.x.f%2?-1:1,h=86;gn(Array.from({length:40},(d,f)=>{let u=o*(s.t*2.4)+o*f/40*4.6;return[r+H(u)*h,a+C(u)*h]}),{w:5.5,c:p.acc}),$t([r-60,a-60],[330,90],"Small circles here","just in front of the ear",e)}else if(/^jawd/.test(s.id)){let o=V(s.t%1.8/1.4);Xt([420,300],[510,640],{p:o,w:7}),$t([430,310],[560,200],"Stroke down","let the weight drop it",e)}else Bt(r,a,s.t,{R:80}),$t([r,a],[430,140],"The hinge","loose, never forced",e);n>.35&&Xt([760,430],[760,430+160*n],{}),q(n>.4?"Drop, do not push":"Soft and heavy",500,790,{al:"center",a:e,c:p.acc}),Ae(s,935,80)},pitch(s){let t=V(s.t/.8),e=a=>at(330,930,a),n=a=>at(690,250,a),i=s.M.has("siren")?a=>.5-.5*H(a*ce):s.M.has("haa")?a=>1-a*.95:s.M.has("meemay")?a=>.42:a=>.38+.02*C(a*30);for(let a=0;a<5;a++)v(z([310,n(a/4)],[950,n(a/4)],20),{w:2.4,c:p.soft,p:t,s:a,a:.8});q("high",950,215,{al:"right",s:34,b:400,c:p.dim,a:t}),q("low",950,745,{al:"right",s:34,b:400,c:p.dim,a:t});let r=Array.from({length:81},(a,l)=>[e(l/80),n(i(l/80))]);v(r,{dash:[3,13],c:p.soft,w:4,p:t}),v(r,{w:9,c:p.acc,p:s.u}),At(e(s.u),n(i(s.u)),20),Bt(e(s.u),n(i(s.u)),s.t*1.6,{R:70,n:2}),ci(s,150,330,.62,s.p.mk||(s.M.has("haa")?"chest":"lips")),q(oe(s),620,880,{s:104,h:1,c:p.acc,al:"center",a:t})},voice(s){let t=V(s.t/.8),e=le(s,"talk","big","whisper","fast","ptk","count","hey","ho","aah","haa","hum","sss"),n=le(s,"big","hey","ho"),i=s.M.has("whisper"),r=s.p.cam,a=n||/^(far|crowd|call|open)/.test(s.id)||r==="far"||r==="full"?2:r==="close"||/^(cu|near|whis|offer)/.test(s.id)?0:1;ci(s,210,400,.95,s.p.mk);let l=250,c=275,o=[560,730,860][a];if(a===2)for(let h=0;h<3;h++)for(let d=0;d<4+h;d++){let f=640+h*112,u=at(140,560,(d+.5)/(4+h));v(F([[f-20,u+20],[f-22,u-18],[f+22,u-18],[f+20,u+20]]),{w:4,c:h===2?p.acc:p.ink,s:h*7+d,p:t})}else v(pt(o,c,46),{w:5.5,p:t}),v(F([[o-80,c+170],[o-66,c+86],[o,c+66],[o+66,c+86],[o+80,c+170]]),{w:5.5,p:t});e?qe(l,c,s.t*(s.M.has("fast")?1.7:1),{D:o-l-(a===2?-60:90),sp:n?.8:i?.35:.6,a:i?.5:1}):(s.p.mk==="ear"||/listen|Rest|Watch|They/.test(s.p.t))&&qe(o-40,c,s.t,{q:Math.PI,D:o-l-110,c:p.ink,a:.7}),q(["One person, one arm away","Across the table","To the last row"][a],o+(a?70:80),640,{al:a?"right":"center",a:t,c:p.dim,b:600,s:36}),v(z([l+30,585],[o,585]),{w:3,c:p.soft,p:t});for(let h of[l+30,o])v(z([h,572],[h,598],2),{w:3,c:p.soft,p:t});ho(s,820,e)},eye(s){let t=s.m,e=g=>t[g]||0,n=V(s.t/.8),i=V((s.t-.4)/.6),r=Tt(Math.max(e("blL"),e("blR"))),a=s.M.has("look")?C(s.t*.9):s.M.has("eyesL")?-.8:s.M.has("eyesR")?.8:s.M.has("away")?-.7:C(s.t*.35)*.12,l=s.M.has("up")||s.M.has("eyesU")?-.8:s.M.has("down")||s.M.has("eyesD")?.7:0,c=400,o=400,h=(1-r)*(1+.25*e("wide")-.35*e("squint")),d=F([[130,410],[230,410-110*h],[c,410-158*h+18*(1-h)],[570,410-110*h],[680,425]]),f=F([[680,425],[570,410+72*at(1,.9,1-h)],[c,506],[230,476],[130,410]]);if(h>.12){b.save(),b.beginPath(),d.forEach((y,T)=>b[T?"lineTo":"moveTo"](...y)),f.forEach(y=>b.lineTo(...y)),b.closePath(),b.clip();let g=c+a*95,_=o+l*52;lt(pt(g,_,104),p.acc,.14);for(let y=0;y<30;y++){let T=y/30*ce;v(z([g+H(T)*50,_+C(T)*50],[g+H(T)*96,_+C(T)*96],3),{w:2.4,c:p.acc,s:y,a:.6})}v(pt(g,_,104),{w:5,c:p.acc,p:n}),lt(pt(g,_,46),p.ink),At(g+18,_-20,12,p.pap),b.restore()}v(d,{w:7,p:n}),v(f,{w:4.5,p:n,s:3});for(let g=0;g<9;g++){let _=d[Math.floor((g+1.5)*d.length/11)];v(z(_,[_[0]+(g-4)*9,_[1]-44*(h>.3?1:-.8)],3),{w:3.5,p:n*1.4-g*.05,s:g})}let u=60*e("brow")-46*e("browD");if(v(F([[150,205-u*.6],[290,150-u],[440,138-u],[640,196-u*.2+e("browD")*20]]),{w:10,p:n,s:5}),r>.7)q("Eyes closed. See it inside",400,650,{al:"center",a:i,c:p.acc});else{let _=410+l*190-a*30;v(F([[690,415],[780,at(415,_,.55)],[828,_]]),{dash:[5,14],w:4.5,c:p.acc,p:i}),Bt(880,_,s.t,{R:64,n:2}),At(880,_,17),q(s.M.has("look")?"Really look. Take it in":/partner|them|They/.test(s.p.t)?"On the other person":"On one exact thing",500,650,{al:"center",a:i})}let m=850;v(z([80,m],[920,m],40),{w:3,c:p.soft,p:i});let x=[];for(let g=0;g<=80;g++){let _=80+g*10.5,y=(g/80*6+s.t*.35)%2.6;x.push([_,m-(y<.12?46*C(y/.12*Math.PI):0)])}s.M.has("noblink")||v(x,{w:5,c:p.acc}),q("blinks: few and real",80,m+66,{c:p.dim,s:34,b:400,a:i})},page(s){let t=V(s.t/.9),e=V((s.t-.4)/.6),n=-.035,i=(u,m)=>[500+(u-500)*H(n)-(m-480)*C(n),480+(u-500)*C(n)+(m-480)*H(n)],r=F([i(210,90),i(500,86),i(790,90),i(794,480),i(790,880),i(500,884),i(210,880),i(206,480)],1),a=[i(210,90),i(790,90),i(790,880),i(210,880),i(210,90)],l=a.slice(1).flatMap((u,m)=>z(a[m],u,24));v(l,{w:5.5,p:t});for(let u=1;u<4;u++)v(z(i(210+u*5,880+u*7),i(790+u*7,880+u*7),20),{w:2.5,c:p.soft,p:e});let c=[[380,620],[290,700],[290,640],[290,560],0,[390,600],[290,690],[290,720],[290,470],0,[390,610],[290,650],[290,520]],o=/^read$/.test(s.id),h=c.filter(Boolean).length,d=s.t*(o?1.1:.55)%h,f=0;if(c.forEach((u,m)=>{let x=165+m*54;if(!u)return;let g=f===Math.floor(d),_=u[0]>=380;g&&lt([i(u[0]-14,x-24),i(u[1]+14,x-24),i(u[1]+14,x+18),i(u[0]-14,x+18)],p.acc,.2),v(z(i(u[0],x),i(u[1]*(_?.9:1),x),18),{w:_?8:5,c:g?p.acc:_?p.ink:p.soft,s:m,p:t*2-m*.08}),f++}),!o)v(z(i(470,293),i(452,357),6),{w:8,c:p.acc,p:e}),q("breath",...i(480,373),{c:p.acc,s:32,a:e}),v(F([i(300,565),i(420,573),i(560,563)]),{w:5,c:p.acc,p:V(s.t-1)});else{let u=165+c.reduce((m,x,g)=>x&&m.n++<=d?{n:m.n,y:g}:m,{n:0,y:0}).y*54;Xt(i(90,u),i(180,u),{})}q(o?"Read it for the picture":/turn|breath/i.test(s.p.t)?"Mark where the thought turns":"One thought, one mark",500,968,{al:"center",a:e,c:p.dim,b:600})},rings3(s){let t=V(s.t/1),e=V((s.t-.4)/.6),n=430,i=460,r=[120,250,395],a=/far/.test(s.p.cam)||s.p.mk==="ear"&&!/One|Three|touch/i.test(s.p.t)?2:s.M.has("look")||s.p.cam==="full"?1:s.M.has("closed")?2:0;r.forEach((c,o)=>{o===a&&lt(pt(n,i,c,c*.98),p.acc,.09),v(pt(n,i,c,c*.98,0,16),{w:o===a?7:3.5,c:o===a?p.acc:p.soft,p:t*1.3-o*.12,s:o*5,dash:o>a?[4,16]:0})}),At(n,i,18,p.ink);let l=[["You","what your hands touch"],["The room","within three steps"],["The street","as far as you can hear"]][a];$t([n+r[a]*.72,i-r[a]*.69],[690,a===2?120:150],a?l[0]:"Only this",l[1],e,p.acc);for(let c=0;c<9;c++){let o=c*2.4+1,h=[60,95,160,200,290,330,350,220,375][c],d=n+H(o)*h,f=i+C(o)*h*.98,u=h<r[a],m=(s.t*.5+c*.37)%3;v(pt(d,f,u?11:7,u?11:7,0,8),{w:3.5,c:u?p.ink:p.soft,p:t,s:c}),u&&m<1.1&&(s.p.mk==="ear"||s.p.mk==="eyes"||a)&&Bt(d,f,m*.9,{R:66,n:1,r:10})}Ae(s,940,50)},plan(s){let t=V(s.t/1.2),e=V((s.t-.5)/.6),n=[[160,170],[160,760],[840,760],[840,560]],i=[[840,430],[840,170],[660,170]],r=[[460,170],[160,170]],a=(_,y)=>_.slice(1).forEach((T,L)=>v(z(_[L],T,20),{w:12,p:t,s:L,...y}));a(n),a(i),a(r);let l=/^winl/.test(s.id)||/window|light/i.test(s.p.t),c=/^door/.test(s.id)||/door|out|leav/i.test(s.p.t),o=/^wall/.test(s.id)||/belong|touch|object/i.test(s.p.t);for(let _ of[-7,7])v(z([460,170+_],[660,170+_],10),{w:3.5,p:t,c:l?p.acc:p.ink});if(l){let _=[[460,178],[660,178],[760,600],[420,600]];lt(_,p.acc,.12*e),Xe(_,p.acc,26,.3*e)}v(Array.from({length:20},(_,y)=>{let T=-Math.PI/2*y/19+Math.PI;return[840+H(T)*130,560-C(Math.PI-T)*130]}),{w:3.5,dash:[4,10],p:t,c:c?p.acc:p.soft}),v(z([840,560],[748,468],8),{w:6,p:t,c:c?p.acc:p.ink}),v(F([[210,560],[380,556],[384,710],[212,712]],1),{w:4,p:t,s:4}),v(z([215,610],[380,608],8),{w:3,p:t,c:p.soft}),v(pt(610,440,66,64),{w:4,p:t,c:o?p.acc:p.ink}),v(F([[190,200],[330,200],[330,250],[190,250]],1),{w:4,p:t,s:9});let h=/walk/.test(s.id),d=[[740,520],[640,560],[480,540],[440,400],[540,260]],f=F(d),u=l?.98:c?.03:o?.55:.62,m=h?V(s.u*1.05%1.05):u,x=f[Math.floor(Tt(m)*(f.length-1))];v(f,{dash:[4,14],c:p.soft,w:4,p:e}),h&&v(f.slice(0,Math.floor(Tt(m)*(f.length-1))+1),{w:6,c:p.acc});let g=s.M.has("closed")||/^eyes/.test(s.id)?null:l?-1.57:c?0:o?.2:C(s.t*.8)*.9-1.2;if(g!=null){let _=[x,...Array.from({length:9},(y,T)=>[x[0]+H(g-.45+T*.1125)*190,x[1]+C(g-.45+T*.1125)*190])];lt(_,p.acc,.16*e)}At(x[0],x[1],20),Bt(x[0],x[1],s.t,{R:60,n:2}),q(l?"The window":c?"The door":o?"Touch it":h?"Walk inside it":"Every wall has a place",500,860,{al:"center",a:e,c:p.acc}),q("floor plan of the room",500,912,{al:"center",a:e,c:p.dim,s:34,b:400})},object(s){let t=V(s.t/.9),e=V((s.t-.4)/.6);if(/^(cup|sip|glass|tea|stir|pour|@drink)/.test(s.id)){let h=/^sip|drink/.test(s.id)?V(C(s.t*.8)*.5+.5)*.45:0,d=m=>m.map(([x,g])=>[440+(x*H(h)-g*C(h)),440+(x*C(h)+g*H(h))]),f=F(d([[-150,-130],[-142,40],[-92,170],[0,190],[92,170],[142,40],[150,-130]]));lt(f,p.acc,.08),v(f,{w:6,p:t}),v(F(d([[-150,-130],[0,-165],[150,-130],[0,-98]]),1),{w:5,p:t}),v(F(d([[-128,-122],[0,-146],[128,-122],[0,-100]]),1),{w:3.5,c:p.acc,p:t}),v(F(d([[146,-90],[235,-80],[230,50],[128,74]])),{w:6,p:t});for(let m=0;m<3;m++){let x=(s.t*.28+m/3)%1,g=370+m*70;v(F([[g,250-x*70],[g+24,205-x*80],[g-18,150-x*85],[g+14,96-x*85]]),{w:4.5,c:p.acc,a:C(x*Math.PI)*.9,s:m})}$t([300,500],[250,760],"Weight","it gets lighter as you drink",e),$t([500,316],[690,250],"Heat","lips, palm, face",e,p.acc);let u=700;Xt([290,u-40],[590,u-40],{c:p.ink,w:3.5,p:e}),Xt([590,u-40],[290,u-40],{c:p.ink,w:3.5,p:e});return}let i=s.t*.5,r=150,a=[];for(let c of[-1,1])for(let o of[-.62,.62])for(let h of[-1,1]){let d=c*H(i)+h*C(i)*.7,f=-c*C(i)+h*H(i);a.push([460+d*r*(1+f*.1),430+o*r*(1+f*.1)+f*34,f])}for(let[c,o]of[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]]){let h=a[c][2]+a[o][2]<-.9;v(z(a[c],a[o],10),{w:h?3:6,c:h?p.soft:p.ink,p:t,s:c*8+o,dash:h?[4,12]:0})}let l=a.reduce((c,o)=>o[2]>c[2]?o:c);$t([l[0],l[1]],[700,300],"Edge","sharp or worn?",e,p.acc),$t([460,540],[250,720],"Weight","let the wrist feel it",e),Xt([460,560],[460,650],{p:e}),Bt(460,430,s.t,{r:200,R:290,n:2,k:.7,w:3})},heat(s){let t=V(s.t/.9),e=V((s.t-.4)/.6),n=/^sweat|sun/.test(s.id)||/hot|heat|sun|May/i.test(s.p.t),i=at(.5,n?.95:.12,V(s.t/2.5)),r=330;v(F([[r-34,640],[r-34,170],[r,130],[r+34,170],[r+34,640],[r+66,712],[r,780],[r-66,712]],1),{w:6,p:t}),lt(pt(r,712,44),p.acc,.85*e),lt([[r-14,700],[r-14,at(640,190,i)],[r+14,at(640,190,i)],[r+14,700]],p.acc,.85*e);for(let a=0;a<9;a++)v(z([r+46,190+a*55],[r+(a%4?66:86),190+a*55],3),{w:3.5,p:t});for(let a=0;a<5;a++){let l=(s.t*.4+a/5)%1;if(n)v(F([[600+a*62,600-l*120],[624+a*62,540-l*130],[590+a*62,480-l*140],[616+a*62,420-l*150]]),{w:5,c:p.acc,a:C(l*Math.PI),s:a});else{let c=600+a*66,o=250+l*380;for(let h=0;h<3;h++)v(z([c-22*H(h*1.05),o-22*C(h*1.05)],[c+22*H(h*1.05),o+22*C(h*1.05)],3),{w:4,c:p.ink,a:C(l*Math.PI)})}}q(n?"Where does the heat sit?":"Where does the cold get in?",500,890,{al:"center",a:e,c:p.acc})},six(s){let t=V(s.t/1),e=V((s.t-.4)/.6),n=["Who am I?","Where?","When?","What just happened?","What do I want?","What stops me?"],i=(s.x.c*2+s.x.f)%6,r=500,a=440;v(pt(r,a,92),{w:6,p:t}),q("ME",r,a+22,{al:"center",s:62,h:1,a:t}),n.forEach((l,c)=>{let o=-Math.PI/2+c*ce/6,h=r+H(o)*330,d=a+C(o)*315,f=c===i;v(z([r+H(o)*104,a+C(o)*104],[h-H(o)*62,d-C(o)*62],14),{w:f?6:3,c:f?p.acc:p.soft,p:t*1.4-c*.06,s:c}),f&&(lt(pt(h,d,46),p.acc,.2),Bt(h,d,s.t,{r:46,R:96,n:2,k:1})),v(pt(h,d,46,46,0,10),{w:f?7:4,c:f?p.acc:p.ink,p:t*1.4-c*.06,s:c+3}),q(String(c+1),h,d+16,{al:"center",s:46,h:1,c:f?p.acc:p.ink,a:e})}),q(n[i],500,930,{al:"center",s:58,h:1,c:p.acc,a:e})},action(s){let t=V(s.t/.8),e=V(s.t/.7),n=(s.x.c+s.x.f)%4,i=le(s,"talk","big","whisper","fast"),r=V(s.t*.55%1.35),a=210,l=430,c=i?20*C(Tt(r-.7,0,.3)/.3*Math.PI):0,o=790+(n===3?-1:1)*c;for(let[d,f,u]of[[a,"You",p.ink],[o,"Them",p.ink]])v(pt(d,l,112),{w:6.5,p:e,s:d,c:u}),q(f,d,l+20,{al:"center",s:54,h:1,a:e});let h=[F([[a+126,l],[500,l],[o-130,l]]),F([[a+90,l-90],[420,l-250],[620,l-250],[o-96,l-92]]),F([[a+126,l+10],[420,l+70],[470,l-60],[560,l+60],[610,l-40],[o-130,l+4]]),F([[o-128,l],[500,l],[a+130,l]])][n];v(h,{dash:[4,14],c:p.soft,w:4,p:t}),i?gn(h.slice(0,Math.max(6,Math.floor(h.length*Tt(r)))),{w:9,c:p.acc}):qe(o-60,l,s.t,{q:Math.PI,D:330,a:.7,c:p.ink}),q(i?["Go straight at it","Go round it","Tease it out","Pull it towards you"][n]:"Did it work? Look",500,690,{al:"center",s:48,h:1,c:p.acc,a:t}),q(i?"one verb, one line":"their face tells you the next move",500,748,{al:"center",c:p.dim,b:400,s:36,a:t}),Ae(s,940,60)},listen(s){let t=V(s.t/.8),e=V(s.t/.7),n=le(s,"talk","big","whisper","fast"),i=390,r=n?0:C(s.t*5)*7;v(pt(790,i,112),{w:6.5,p:e}),q("Them",790,i+20,{al:"center",s:54,h:1,a:e});let a=F(Array.from({length:14},(h,d)=>{let f=d/14*ce,u=116+(H(f)>.4&&!n?r-12:0);return[215+H(f)*u,i+C(f)*u]}),1);n||lt(a,p.acc,.14),v(a,{w:6.5,c:n?p.ink:p.acc,p:e}),q("You",215,i+20,{al:"center",s:54,h:1,a:e}),n?qe(270,i,s.t,{D:420}):qe(730,i,s.t,{q:Math.PI,D:430}),q(n?"Now it comes out":"Let it land first",500,620,{al:"center",s:52,h:1,c:p.acc,a:t});let l=800,c=h=>90+h*820,o=[];for(let h=0;h<=160;h++){let d=h/160,f=d>.58;o.push([c(d),l+C(d*(f?120:90))*(d<.42?50:f?56:0)*C((d<.42?d/.42:f?(d-.58)/.42:0)*Math.PI)])}v(o,{w:5,p:t,c:p.ink}),v(z([c(.42),l+64],[c(.58),l+64]),{w:8,c:p.acc,p:t}),q("the gap",c(.5),l+118,{al:"center",c:p.acc,a:t}),q("they speak",c(.2),l+118,{al:"center",c:p.dim,b:400,s:36,a:t}),q("you answer",c(.8),l+118,{al:"center",c:p.dim,b:400,s:36,a:t})},frames(s){let t=V(s.t/1),e=V((s.t-.4)/.6),n=Math.floor(s.t/1.6)%4,i=s.M.has("closed")||/^eyes/.test(s.id),r=[a=>{v(z([a+70,250],[a+70,120]),{w:5}),v(F([[a+70,120],[a+210,110],[a+212,250]]),{w:5}),At(a+188,190,8)},a=>{v(pt(a+140,170,56),{w:5});for(let l=0;l<8;l++)v(z([a+140+H(l*.785)*70,170+C(l*.785)*70],[a+140+H(l*.785)*92,170+C(l*.785)*92],3),{w:4})},a=>{v(F([[a+50,220],[a+100,180],[a+150,222],[a+200,182],[a+236,220]]),{w:5}),v(F([[a+96,190],[a+146,96],[a+190,184]]),{w:5})},a=>{v(F([[a+64,130],[a+216,130],[a+216,232],[a+64,232]],1),{w:5}),v(F([[a+64,132],[a+140,192],[a+216,132]]),{w:4})}];[0,1,2,3].forEach(a=>{let l=a%2?530:110,c=a>1?430:70,o=a===n,h=[[l,c],[l+360,c],[l+360,c+270],[l,c+270],[l,c]],d=h.slice(1).flatMap((u,m)=>z(h[m],u,14));o&&lt(h,p.acc,.1),v(d,{w:o?8:4,c:o?p.acc:p.ink,p:t*1.5-a*.12,s:a}),b.save(),b.translate(l+40-0,c+6),b.scale(1,1.12);let f=p.ink;o&&(p.ink=p.acc),r[a](0),p.ink=f,b.restore(),q(String(a+1),l+22,c+52,{s:42,h:1,c:o?p.acc:p.ink,a:e}),i||v(z([l,c+306],[l+(a%2?300:340),c+306]),{w:5,c:o?p.acc:p.soft,p:e,s:a+7})}),Xt([478,205],[518,205],{p:e,w:4,c:p.ink}),Xt([478,565],[518,565],{p:e,w:4,c:p.ink}),q(i?"Pictures only. No words yet":"One picture for every thought",500,860,{al:"center",a:e,c:p.acc}),Ae(s,960,30)},still(s){let t=V(s.t/.8),e=V((s.t-.4)/.6),n=/^(facesq|fists|shhold|bellyT|allT|lock)/.test(s.id)&&s.br!=="out",i=n?Tt(s.br==="in"?s.u:1):0,r=500,a=350;for(let[c,o,h,d]of[[190,90,1,1],[810,90,-1,1],[190,610,1,-1],[810,610,-1,-1]])v([...z([c,o+d*90],[c,o],8),...z([c,o],[c+h*90,o],8)],{w:8,p:t,s:c+o});for(let c of[a-88])v(z([200,c],[800,c],24),{w:2.5,c:p.soft,dash:[4,14],p:e});if(n||s.p.mk==="face"){for(let o=0;o<12;o++){let h=o/12*ce,d=at(215,120,i);Xt([r+H(h)*(d+62),a+C(h)*(d+62)*.9],[r+H(h)*d,a+C(h)*d*.9],{p:n?1:e*.99,w:4,z:14,c:n?p.acc:p.soft})}let c=pt(r,a,at(110,60,i),at(104,56,i));lt(c,p.acc,.1+.4*i),Xe(c,p.acc,at(20,8,i),.6),v(c,{w:at(5,9,i),c:p.acc}),q(n?"Tighten":"Let go",r,720,{al:"center",s:58,h:1,c:p.acc,a:e})}else{v(pt(r,a-20,104,132),{w:4.5,c:p.soft,p:t,dash:[5,12]});let c=r+C(s.t*.5)*5,o=a-60+H(s.t*.4)*3;Bt(c,o,s.t*.7,{R:110,k:.7}),At(c,o,15),q(s.p.mk==="lips"||s.p.mk==="mouth"?"Not in the mouth":s.br==="in"?"Let it reach the breath":"Only the thought moves",r,720,{al:"center",s:54,h:1,c:p.acc,a:e})}let l=[];for(let c=0;c<=150;c++){let o=c/150,h=(Oe(c+s.t*24)-.5)*(n?44*i:s.br==="in"?14:5);l.push([70+o*860,870+h])}v(z([70,870],[930,870],20),{w:2.4,c:p.soft,dash:[3,12]}),v(l,{w:5,c:p.acc,p:e,rough:.4}),q(n?"tension":"stillness",70,955,{c:p.dim,b:400,s:36,a:e})},bones(s){po(s)}},ho=(s,t,e)=>{let n=e?le(s,"big","hey","ho")?88:s.M.has("whisper")?20:58:4,i=s.M.has("fast")||s.M.has("ptk")?.62:.36,r=[];for(let l=0;l<=230;l++){let c=l/230,o=60+c*880,h=.35+.65*Math.abs(C(c*7+s.t*2.2)*H(c*3.1-s.t));r.push([o,t+C(l*i-s.t*13)*n*h*C(c*Math.PI)])}v(z([60,t],[940,t],30),{w:2.4,c:p.soft,dash:[3,12]}),v(r,{w:5,c:p.acc,rough:.4,p:V(s.t/.8)});let a=oe(s);a?q(a,500,t+138,{s:70,h:1,al:"center",c:p.acc}):q(e?s.M.has("fast")?"fast and clean":n>80?"big, never pushed":"easy and clear":"silence",500,t+128,{al:"center",c:p.dim,b:400,s:36})},uo={belly:[0,250],ribs:[0,185],chest:[0,120],back:[0,130],shoulders:[-118,62],lips:[0,-98],mouth:[0,-98],nose:[0,-126],face:[0,-126],head:[0,-122],eyes:[0,-140],ear:[70,-136],jaw:[0,-88],neck:[0,-40]},ci=(s,t,e,n,i)=>{let r=V(s.t/.9),a=s.b*8,l=[[-128-a*.4,300],[-140,150],[-146,62],[-72,18],[-40,-8],[-50,-44],[-66,-104],[-44,-172],[0,-192],[44,-172],[66,-104],[50,-44],[40,-8],[72,18],[146,62],[140,150],[128+a*.4,300]].map(o=>[t+o[0]*n,e+o[1]*n]);v(F(l),{w:5.5,p:r});for(let o=0;o<7;o++)v(z([t-9*n,e+(4+o*42)*n],[t+9*n,e+(4+o*42)*n],2),{w:3.5,c:p.soft,p:r*1.5-o*.1});let c=uo[i];if(c){let o=t+c[0]*n,h=e+c[1]*n;Bt(o,h,s.t,{r:12*n,R:104*n}),At(o,h,13)}else if(le(s,"hum","nnn","ng","aah","mee")){let o=e+(s.M.has("aah")?120:-110)*n;Bt(t,o,s.t,{R:100*n}),At(t,o,12)}},Ki={belly:"Belly",ribs:"Ribs",chest:"Chest",back:"Back",shoulders:"Shoulders",neck:"Neck",head:"Head",hands:"Hands",hips:"Hips",knees:"Knees",feet:"Feet",eyes:"Look here",ear:"Listen",face:"Head"},fo={hands:/Hand|Forearm/,feet:/Foot|Calf/,knees:/Calf|Thigh/,shoulders:/Clavicle|UpperArm/,hips:/Pelvis|Thigh/,neck:/Neck/,head:/Head|Neck/,face:/Head/,eyes:/Head/,ear:/Head/,back:/Spine/,chest:/Ribs/,ribs:/Ribs/,belly:/Belly/},po=s=>{let t=s.rig,e=s.cam,n=s.W,i=s.H,r=e.a*Math.PI/180,a=e.e*Math.PI/180,l=e.d,c=[H(r),0,-C(r)],o=[-C(r)*H(a),-C(a),-H(r)*H(a)],h=[-C(r)*C(a),H(a),-H(r)*C(a)],d=[e.t.x-o[0]*l,e.t.y-o[1]*l,e.t.z-o[2]*l],f=Math.min(i/(2*l*.231),n/(e.w||.8)/1.05)*l,u=S=>{let M=S.x-d[0],R=S.y-d[1],O=S.z-d[2],K=Math.max(.3,M*o[0]+R*o[1]+O*o[2]),nt=f/K;return[500+(M*c[0]+O*c[2])*nt,i/2+20-(M*h[0]+R*h[1]+O*h[2])*nt,nt,K]},m=S=>u(t.at(S)),x=(S,M,R)=>({x:S,y:M,z:R}),g=V(s.t/1),_=s.p.mk,y=S=>fo[_]?.test(S),T=[],L=u(x(-.95*H(r),0,.95*C(r))),U=u(x(.95*H(r),0,-.95*C(r)));if(L[1]<i+40){v(z([Math.max(40,L[0]),L[1]],[Math.min(960,U[0]),U[1]],40),{w:5,p:g});for(let S=0;S<22;S++){let M=at(Math.max(40,L[0]),Math.min(960,U[0]),S/22);v(z([M,L[1]+22],[M+18,L[1]+3],2),{w:2,c:p.soft,p:g})}}let P=t.at("Pelvis"),J=t.at("L Foot"),yt=t.at("R Foot"),Mt=P.y<.45&&t.at("Head").y<.6;if(s.x.mod==="align"||s.x.mod==="weight"||e.a>60&&!Mt){let S=u(x(P.x,0,P.z)),M=u(x(P.x,1.78,P.z));v(z(S,M,30),{dash:[5,16],c:p.acc,w:3.5,a:.8,p:g});let R=pt((u(J)[0]+u(yt)[0])/2,S[1],Math.abs(u(J)[0]-u(yt)[0])/2+.13*S[2],.05*S[2]);v(R,{w:3.5,c:p.acc,dash:[4,10],p:g}),At(S[0],S[1],11)}if(s.props.includes("chair")){let M=P.z-.2,R=P.z+.24,O=.23,K=(nt,ut)=>v(z(u(x(...nt)),u(x(...ut)),10),{w:4,c:p.soft,p:g});for(let nt of[-O,O])K([nt,0,M],[nt,.95,M-.05]),K([nt,0,R],[nt,.46,R]),K([nt,.46,M],[nt,.46,R]);K([-O,.46,M],[O,.46,M]),K([-O,.46,R],[O,.46,R]),K([-O,.95,M-.05],[O,.95,M-.05]),K([-O,.72,M-.03],[O,.72,M-.03])}let Dt=[],_t=(S,M)=>{let R=S.map(m),O=y(M),K=R.reduce((nt,ut)=>nt+ut[3],0)/R.length;T.push([K,()=>{let nt=R[0][2],ut=Tt(nt*.021,5,11);for(let X=0;X<R.length-1;X++)v(z(R[X],R[X+1],12),{w:ut+9,c:p.pap,rough:0});for(let X=0;X<R.length-1;X++){let ft=y(S[X])||y(S[X+1])&&X===R.length-2;v(z(R[X],R[X+1],14),{w:ft?ut*1.25:ut,c:ft?p.acc:p.ink,p:g,s:X+S[0].length+(S[0][0]==="L"?7:0),rough:1.2})}for(let X=0;X<R.length-1;X++){let ft=Tt(nt*.022,7,14),It=y(S[X]);lt(pt(R[X][0],R[X][1],ft,ft,0,8),p.pap),v(pt(R[X][0],R[X][1],ft,ft,0,8),{w:4,c:It?p.acc:p.ink,p:g,rough:.5})}}])};for(let S of["L ","R "]){_t([S+"UpperArm",S+"Forearm",S+"Hand"],S+"Forearm"),_t([S+"Thigh",S+"Calf",S+"Foot",S+"Toe0"],S+"Calf");let M=m(S+"Hand"),R=M[2];T.push([M[3]-.02,()=>{let O=y("Hand"),K=_n=>{let A=`${S}Finger${_n}`,N=t.ix[A+"2"]!=null?A+"2":A+"1",E=m(A),B=m(N);return[[E[0],E[1]],[B[0]+(B[0]-E[0])*.3,B[1]+(B[1]-E[1])*.3]]},nt=K(2),ut=K(4),X=K(1),ft=K(0),It=[M[0],M[1]],Gt=Math.max(3.5,Math.min(6,R*.012)),Pt=O?p.acc:p.ink,ne=F([It,X[0],X[1],nt[1],ut[1],ut[0]],1);lt(ne,p.pap),O&&lt(ne,p.acc,.25),v(ne,{w:Gt,c:Pt,rough:.5,p:g}),v(F([It,ft[0],ft[1]]),{w:Gt*1.2,c:Pt,rough:.5,p:g})}])}{let S=m("L UpperArm"),M=m("R UpperArm"),R=m("Neck"),O=y("Clavicle");T.push([R[3]+.01,()=>v(F([[S[0],S[1]],[at(S[0],R[0],.6),at(S[1],R[1],.55)],[R[0],R[1]+.03*R[2]],[at(M[0],R[0],.6),at(M[1],R[1],.55)],[M[0],M[1]]]),{w:6,c:O?p.acc:p.ink,p:g})])}let et=["Pelvis","Spine","Spine1","Spine2","Neck","Head"].map(m),Et=F(et.map(S=>[S[0],S[1]])),kt=y("Spine");T.push([et[2][3]+.02,()=>{for(let M=0;M<17;M++){let R=Math.floor((M+.5)/17*(Et.length-3)),O=Et[R],K=Et[R+2],nt=Math.atan2(K[1]-O[1],K[0]-O[0])+Math.PI/2,ut=at(.034,.02,M/17)*et[2][2],X=ut*.62,ft=[[-ut,-X],[ut,-X],[ut,X],[-ut,X],[-ut,-X]].map(([It,Gt])=>[O[0]+It*H(nt)-Gt*C(nt),O[1]+It*C(nt)+Gt*H(nt)]);lt(ft,p.pap),kt&&lt(ft,p.acc,.35),v(ft,{w:kt?4.5:3,c:kt?p.acc:p.ink,s:M,rough:.6,p:g*1.6-M*.04})}}]);let ht=(S,M,R,O)=>{let K=t.at(S).clone(),nt=t.turn(S),ut=K.clone().set(M,R,O).applyQuaternion(nt);return u(K.add(ut))};if(T.push([et[3][3],()=>{let S=y("Ribs"),M=1+.12*s.b;for(let R of S?[0,1,2,3]:[2]){let O=.09-R*.055,K=[.1,.128,.14,.142][R]*M,nt=[.07,.088,.095,.09][R]*M,ut=Array.from({length:25},(Gt,Pt)=>{let ne=Pt/24*ce;return ht("Spine2",H(ne)*K,O-.03*C(ne)-.02,.02+C(ne)*nt)}),X=[],ft=null,It=()=>{X.length>1&&v(X,{w:ft?2.4:S?5.5:3.5,c:S&&!ft?p.acc:p.soft,s:R,rough:.8,p:g,dash:ft?[4,10]:0}),X=X.slice(-1)};for(let Gt of ut){let Pt=Gt[3]>et[3][3];Pt!==ft&&(It(),ft=Pt),X.push(Gt)}It()}}]),T.push([et[0][3]-.01,()=>{let S=y("Pelvis"),M=F([[-.13,.09,0],[-.06,.075,-.06],[.06,.075,-.06],[.13,.09,0],[.1,-.02,.05],[.045,-.075,.04],[0,-.05,.06],[-.045,-.075,.04],[-.1,-.02,.05]].map(R=>ht("Pelvis",...R)),1);lt(M,p.pap,.8),S&&lt(M,p.acc,.22),v(M,{w:S?6:4.5,c:S?p.acc:p.ink,p:g,s:3})}]),_==="belly"||s.br){let S=ht("Spine1",0,-.04,.09+.05*s.b);T.push([S[3]-.1,()=>{let M=(.05+.05*s.b)*S[2];lt(pt(S[0],S[1],M,M*1.1),p.acc,.2),v(pt(S[0],S[1],M,M*1.1),{w:4.5,c:p.acc})}])}let $=[0,.1,.02],Ct=(S,M,R)=>ht("Head",$[0]+S,$[1]+M,$[2]+R);T.push([Ct(0,0,0)[3],()=>{let S=y("Head"),M=Ct(0,0,0),R=Ct(0,.13,0),O=Ct(0,-.13,.01),K=Math.atan2(O[1]-R[1],O[0]-R[0])-Math.PI/2,nt=pt(M[0],M[1],.088*M[2],Math.max(.094,Math.hypot(R[0]-O[0],R[1]-O[1])/2/M[2])*M[2],K);lt(nt,p.pap),S&&lt(nt,p.acc,.16),v(nt,{w:S?6:4.5,c:S?p.acc:p.ink,p:g,s:12});for(let ut of[0,1]){let X=[];for(let ft=0;ft<=20;ft++){let It=(ft/20-.5)*Math.PI*1.1,Gt=ut?Ct(C(It)*.086,.012,H(It)*.1):Ct(0,C(It)*.128,H(It)*.1);Gt[3]<M[3]+.005?X.push(Gt):X.length>1&&(v(X,{w:2.6,c:p.soft,rough:.6,p:g}),X=[])}X.length>1&&v(X,{w:2.6,c:p.soft,rough:.6,p:g})}}]),T.sort((S,M)=>M[3]-S[3]||M[0]-S[0]).forEach(S=>S[1]());let Nt=s.props.find(S=>!/chair|straw/.test(S));if(Nt){let S=m("R Hand"),M=S[2],R=S[0],O=S[1]-.02*M,K={w:4.5,c:p.acc,p:g};/glass|cup|tea|jug|kettle|pan/.test(Nt)?v(F([[R-.035*M,O-.07*M],[R-.03*M,O+.05*M],[R+.03*M,O+.05*M],[R+.035*M,O-.07*M]],1),K):/phone|photo|page|script|letter/.test(Nt)?v(z([R-.04*M,O-.07*M],[R+.04*M,O-.07*M],4).concat(z([R+.04*M,O+.06*M],[R-.04*M,O+.06*M],4),[[R-.04*M,O-.07*M]]),K):v(pt(R,O,.075*M),{...K,dash:[6,10]})}let ee={hands:["L Hand","R Hand"],feet:["L Foot","R Foot"],head:["Head"],hips:["Pelvis"],shoulders:["L UpperArm","R UpperArm"],knees:["L Calf","R Calf"]}[_]||[];for(let S of ee){let M=s.trail[S]??=[],R=m(S);s.pause||M.push([R[0],R[1]]),M.length>26&&M.shift(),M.length>5&&Math.hypot(M[0][0]-R[0],M[0][1]-R[1])>34&&gn(M.filter((O,K)=>K%2===0||K===M.length-1),{w:5,c:p.acc,a:.85,rough:.4})}if(_==="eyes"||_==="face"&&!1){let S=Ct(0,.01,.11),M=Ct(0,.01,.62);v(z(S,M,14),{dash:[5,13],w:4.5,c:p.acc,p:g}),At(M[0],M[1],12),Bt(M[0],M[1],s.t,{R:46,n:2})}if(_==="ear"&&Bt(...Ct(.09,0,0).slice(0,2),s.t,{R:80}),_&&Ki[_]){let S={hands:"R Hand",feet:"L Foot",knees:"L Calf",shoulders:"L UpperArm",hips:"Pelvis",neck:"Neck",head:"Head",face:"Head",eyes:"Head",ear:"Head",back:"Spine1",chest:"Spine2",ribs:"Spine1",belly:"Spine1"}[_],M=m(S),R=M[0]<500,O=R?Tt(M[0]-150,40,250):Tt(M[0]+150,750,960),K=Tt(M[1]-60,70,i-70);s.lab??=[O,K],s.lab[0]+=(O-s.lab[0])*.12,s.lab[1]+=(K-s.lab[1])*.12;let nt=V((s.t-.5)/.6);v(z(M,s.lab,10),{w:2.6,c:p.soft,p:nt,rough:.8}),q(Ki[_],s.lab[0]+(R?-6:6),s.lab[1]-10,{c:p.acc,al:s.lab[0]<200?"left":s.lab[0]>800||R?"right":"left",a:nt,s:40})}};var mo=/^(@walk|squat|up2|mch|@turn|crouch|prowl)/,go=(s,t)=>{let e=s.p.split("+")[0],n=Qi(s.p),i=s.mk,r=s.cam,a=t.k,l=t.mod,c=/\+(in|out|hold)\b/.test(s.p),o=(...f)=>f.some(u=>n.has(u)),h=/^(@sit|@sitN|@sitT|ready|cu|tall|bc|bb|b1|ch1|face|slump|proud|lieK\w*|read0?|caved)$/.test(e),d=/^read0?$/.test(e);return o("om")?"om":i==="jaw"||/^jaw/.test(e)?"jaw":r==="mouth"||/^strw/.test(e)?"mouth":e==="rib"||i==="ribs"&&a==="voice"?"ribs":a==="body"?r==="breath"||c&&h&&i==="belly"?"breath":r==="close"||r==="face"?i==="eyes"?"eye":i==="ear"?"listen":"still":d?"page":"bones":mo.test(e)&&a==="voice"||r==="side"?"bones":d?"page":r==="breath"||c&&h&&i!=="ribs"&&i!=="shoulders"?"breath":o("siren","haa","meemay")||o("hum","nnn","ng","mee")&&i!=="lips"?"pitch":i==="lips"||i==="mouth"||i==="nose"?"mouth":a==="voice"?i==="eyes"&&!o("talk","big")?"eye":"voice":/^(cup|sip)/.test(e)||/^(obj|thread)/.test(e)?"object":/^(sweat|hug|neckw)/.test(e)?"heat":l==="senses"||/^(winl|wall|door)/.test(e)?"plan":l==="attention"||l==="warm"?o("talk")?"voice":/^@walk/.test(e)?"plan":"rings3":i==="eyes"&&!o("talk")&&l!=="action"?o("closed")?"frames":"eye":l==="listening"?"listen":l==="action"?"action":l==="circumstances"?o("talk")&&r==="close"?"voice":"six":l==="lines"?o("talk")&&t.c%2?"voice":"frames":o("talk")?"voice":i==="ear"?"rings3":"eye"},Ap=()=>{try{return!!document.createElement("canvas").getContext("2d")}catch{return!1}},Tp=async s=>{let t=await Yi(),e=Zi(t),n=document.createElement("canvas"),i=n.getContext("2d");s.prepend(n);let r=1e3,a=1e3,l=1,c=null,o=null,h=0,d="",f=0,u={},m=0,x=()=>{let _=getComputedStyle(s),y=L=>_.getPropertyValue(L).trim(),T=document.documentElement.dataset.theme||"";T===d&&m++%40||(d=T,p={ink:y("--sk-ink")||"#241a2b",acc:y("--sk-acc")||"#a81423",soft:y("--sk-soft")||"#8b7d86",dim:y("--sk-dim")||"#6d5f6b",pap:y("--sk-pap")||"#f7f1e5",grid:y("--sk-grid")||"#241a2b0d",font:_.fontFamily,night:T==="dark"})},g={dead:!1,size(){let _=Math.min(2,devicePixelRatio||1),y=s.clientWidth,T=s.clientHeight;!y||!T||(n.width=y*_,n.height=T*_,u={w:y,h:T,r:_})},to(_,y,T={}){let L=typeof _=="string"?{p:_,d:y,cam:T.cam,t:"",mk:null}:_,U={g:[L],f:0,c:0,k:"voice",mod:"",...T},P=go(L,U);e.to(L.p,y,{cam:L.cam});let J=c&&c.v===P;c&&!J&&(o=c,h=0),c={v:P,p:L,d:y,x:U,id:L.p.split("+")[0],M:Qi(L.p),br:L.p.match(/\+(in|out|hold)\b/)?.[1],t:J?Math.max(1.2,c.t):0,pt:0,u:0,trail:{},lab:J?c.lab:null,rig:e}},tick(_,y){if(g.dead||!u.w||(x(),f+=_,f<1/31))return;_=Math.min(.12,f),f=0;let T=e.tick(_,y);if(!c)return;y||(c.t+=_,c.pt+=_,h+=_*2.6),b=i,b.setTransform(1,0,0,1,0,0),b.clearRect(0,0,n.width,n.height);let L=26*u.r;b.strokeStyle=p.grid,b.lineWidth=u.r,b.beginPath();for(let P=L/2;P<n.width;P+=L)b.moveTo(P,0),b.lineTo(P,n.height);for(let P=L/2;P<n.height;P+=L)b.moveTo(0,P),b.lineTo(n.width,P);b.stroke();let U=(P,J)=>{P.u=Tt(P.pt/P.d),P.b=T.breath,P.hi=T.hi,P.m=T.m,P.cam=T.cam,P.props=T.props||[],P.pause=y,b.save(),P.v==="bones"?(l=u.w/1e3,r=1e3,a=u.h/l):(l=Math.min(u.w,u.h)/1e3,r=a=1e3),P.W=r,P.H=a,b.setTransform(l*u.r,0,0,l*u.r,P.v==="bones"?0:(u.w-1e3*l)/2*u.r,P.v==="bones"?0:(u.h-1e3*l)/2*u.r),b.globalAlpha=J,ji[P.v](P),b.restore()};o&&h<1&&o.v!=="bones"?U(o,1-h):o=null,U(c,Math.min(1,.25+h*1.2))},view:()=>c?.v,dispose(){g.dead=!0,n.remove()}};return g.size(),g};export{go as choose,Tp as sketch,Ap as supported};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
