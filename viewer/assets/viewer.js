var ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ku=0,yl=1,Lu=2;var xl=1,Ta=2,In=3,mn=0,Ht=1,sn=2,jn=0,Mi=1,bl=2,Sl=3,Ml=4,Du=5,ri=100,Nu=101,Fu=102,Uu=103,Bu=104,Ou=200,zu=201,Hu=202,Vu=203,oa=204,la=205,Gu=206,Wu=207,Xu=208,qu=209,ju=210,$u=211,Ju=212,Yu=213,Ku=214,wa=0,Aa=1,Ra=2,Ei=3,Ca=4,Pa=5,Ia=6,ka=7,El=0,Zu=1,Qu=2,$n=0,ed=1,td=2,nd=3,La=4,id=5,sd=6,rd=7,ol="attached",ad="detached",Tl=300,Ni=301,Fi=302,Da=303,Na=304,Sr=306,ai=1e3,Sn=1001,ls=1002,At=1003,Fa=1004;var Ui=1005;var Ut=1006,Ms=1007;var yn=1008;var xn=1009,wl=1010,Al=1011,Es=1012,Ua=1013,hi=1014,rn=1015,Ts=1016,Ba=1017,Oa=1018,ws=1020,Rl=35902,Cl=35899,Pl=1021,Il=1022,Zt=1023,cs=1026,As=1027,za=1028,Ha=1029,kl=1030,Va=1031;var Ga=1033,Mr=33776,Er=33777,Tr=33778,wr=33779,Wa=35840,Xa=35841,qa=35842,ja=35843,$a=36196,Ja=37492,Ya=37496,Ka=37808,Za=37809,Qa=37810,eo=37811,to=37812,no=37813,io=37814,so=37815,ro=37816,ao=37817,oo=37818,lo=37819,co=37820,uo=37821,ho=36492,fo=36494,po=36495,mo=36283,go=36284,vo=36285,_o=36286;var Ti=2300,wi=2301,aa=2302,ll=2400,cl=2401,ul=2402,od=2500;var Ll=0,Ar=1,Rs=2,ld=3200,cd=3201;var Dl=0,ud=1,Jn="",_t="srgb",Rt="srgb-linear",js="linear",Ze="srgb";var Si=7680;var dl=519,dd=512,hd=513,fd=514,Nl=515,pd=516,md=517,gd=518,vd=519,ca=35044;var Fl="300 es",hn=2e3,$s=2001;var En=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$c=1234567,Xs=Math.PI/180,Ai=180/Math.PI;function pn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Ul(i,e){return(i%e+e)%e}function Lh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Dh(i,e,t){return i!==e?(t-i)/(e-i):0}function qs(i,e,t){return(1-t)*i+t*e}function Nh(i,e,t,n){return qs(i,e,1-Math.exp(-t*n))}function Fh(i,e=1){return e-Math.abs(Ul(i,e*2)-e)}function Uh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Oh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zh(i,e){return i+Math.random()*(e-i)}function Hh(i){return i*(.5-Math.random())}function Vh(i){i!==void 0&&($c=i);let e=$c+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gh(i){return i*Xs}function Wh(i){return i*Ai}function Xh(i){return(i&i-1)===0&&i!==0}function qh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $h(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Rr={DEG2RAD:Xs,RAD2DEG:Ai,generateUUID:pn,clamp:He,euclideanModulo:Ul,mapLinear:Lh,inverseLerp:Dh,lerp:qs,damp:Nh,pingpong:Fh,smoothstep:Uh,smootherstep:Bh,randInt:Oh,randFloat:zh,randFloatSpread:Hh,seededRandom:Vh,degToRad:Gh,radToDeg:Wh,isPowerOfTwo:Xh,ceilPowerOfTwo:qh,floorPowerOfTwo:jh,setQuaternionFromProperEuler:$h,normalize:Ke,denormalize:dn},Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==h||c!==p||u!==g){let m=1-o,f=l*h+c*p+u*g+d*v,T=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){let A=Math.sqrt(E),R=Math.atan2(A,f*T);m=Math.sin(m*R)/A,o=Math.sin(o*R)/A}let x=o*T;if(l=l*m+h*x,c=c*m+p*x,u=u*m+g*x,d=d*m+v*x,m===1-o){let A=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=A,c*=A,u*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*p-c*h,e[t+1]=l*g+u*h+c*d-o*p,e[t+2]=c*g+u*p+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Do.copy(this).projectOnVector(e),this.sub(Do)}reflect(e){return this.sub(Do.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Do=new P,Jc=new Bt,Ue=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],T=s[1],E=s[4],x=s[7],A=s[2],R=s[5],k=s[8];return r[0]=a*v+o*T+l*A,r[3]=a*m+o*E+l*R,r[6]=a*f+o*x+l*k,r[1]=c*v+u*T+d*A,r[4]=c*m+u*E+d*R,r[7]=c*f+u*x+d*k,r[2]=h*v+p*T+g*A,r[5]=h*m+p*E+g*R,r[8]=h*f+p*x+g*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,g=t*d+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(No.makeScale(e,t)),this}rotate(e){return this.premultiply(No.makeRotation(-e)),this}translate(e,t){return this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},No=new Ue;function Bl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=us("canvas");return i.style.display="block",i}var Yc={};function ds(i){i in Yc||(Yc[i]=!0,console.warn(i))}function yd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kc=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jh(){let i={enabled:!0,workingColorSpace:Rt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ze&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rt]:{primaries:e,whitePoint:n,transfer:js,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:Ze,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}var We=Jh();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=us("canvas")),ji.width=e.width,ji.height=e.height;let s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yh=0,hs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fo(s[a].image)):r.push(Fo(s[a]))}else r=Fo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kh=0,Uo=new P,Tt=class i extends En{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=Ut,a=yn,o=Zt,l=xn,c=i.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=pn(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case ls:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case ls:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Tl;Tt.DEFAULT_ANISOTROPY=1;var $e=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(p+1)/2,A=(f+1)/2,R=(u+h)/4,k=(d+v)/4,F=(g+m)/4;return E>x&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=k/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=R/s,r=F/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=k/r,s=F/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-v)/T,this.z=(h-u)/T,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends En{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Tt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Js=class extends Tt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends Tt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ct=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Us),Ur.subVectors(this.max,Us),$i.subVectors(e.a,Us),Ji.subVectors(e.b,Us),Yi.subVectors(e.c,Us),Zn.subVectors(Ji,$i),Qn.subVectors(Yi,Ji),_i.subVectors($i,Yi);let t=[0,-Zn.z,Zn.y,0,-Qn.z,Qn.y,0,-_i.z,_i.y,Zn.z,0,-Zn.x,Qn.z,0,-Qn.x,_i.z,0,-_i.x,-Zn.y,Zn.x,0,-Qn.y,Qn.x,0,-_i.y,_i.x,0];return!Bo(t,$i,Ji,Yi,Ur)||(t=[1,0,0,0,1,0,0,0,1],!Bo(t,$i,Ji,Yi,Ur))?!1:(Br.crossVectors(Zn,Qn),t=[Br.x,Br.y,Br.z],Bo(t,$i,Ji,Yi,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new P,new P,new P,new P,new P,new P,new P,new P],ln=new P,Fr=new Ct,$i=new P,Ji=new P,Yi=new P,Zn=new P,Qn=new P,_i=new P,Us=new P,Ur=new P,Br=new P,yi=new P;function Bo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);let o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=e.dot(yi),c=t.dot(yi),u=n.dot(yi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Zh=new Ct,Bs=new P,Oo=new P,Wt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(Oo)),this.expandByPoint(Bs.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Un=new P,zo=new P,Or=new P,ei=new P,Ho=new P,zr=new P,Vo=new P,wn=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zo.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(zo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Or),o=ei.dot(this.direction),l=-ei.dot(Or),c=ei.lengthSq(),u=Math.abs(1-a*a),d,h,p,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zo).addScaledVector(Or,h),p}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){Ho.subVectors(t,e),zr.subVectors(n,e),Vo.crossVectors(Ho,zr);let a=this.direction.dot(Vo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,e);let l=o*this.direction.dot(zr.crossVectors(ei,zr));if(l<0)return null;let c=o*this.direction.dot(Ho.cross(ei));if(c<0||l+c>a)return null;let u=-o*ei.dot(Vo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,s,r,a,o,l,c,u,d,h,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,u,d,h,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,p=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,g=c*u,v=c*d;t[0]=h+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,g=c*u,v=c*d;t[0]=h-v*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,p=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-h*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qh,e,ef)}lookAt(e,t,n){let s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),ti.crossVectors(n,Yt),ti.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),ti.crossVectors(n,Yt)),ti.normalize(),Hr.crossVectors(Yt,ti),s[0]=ti.x,s[4]=Hr.x,s[8]=Yt.x,s[1]=ti.y,s[5]=Hr.y,s[9]=Yt.y,s[2]=ti.z,s[6]=Hr.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],T=n[3],E=n[7],x=n[11],A=n[15],R=s[0],k=s[4],F=s[8],S=s[12],b=s[1],I=s[5],H=s[9],V=s[13],q=s[2],J=s[6],W=s[10],C=s[14],B=s[3],ne=s[7],ie=s[11],he=s[15];return r[0]=a*R+o*b+l*q+c*B,r[4]=a*k+o*I+l*J+c*ne,r[8]=a*F+o*H+l*W+c*ie,r[12]=a*S+o*V+l*C+c*he,r[1]=u*R+d*b+h*q+p*B,r[5]=u*k+d*I+h*J+p*ne,r[9]=u*F+d*H+h*W+p*ie,r[13]=u*S+d*V+h*C+p*he,r[2]=g*R+v*b+m*q+f*B,r[6]=g*k+v*I+m*J+f*ne,r[10]=g*F+v*H+m*W+f*ie,r[14]=g*S+v*V+m*C+f*he,r[3]=T*R+E*b+x*q+A*B,r[7]=T*k+E*I+x*J+A*ne,r[11]=T*F+E*H+x*W+A*ie,r[15]=T*S+E*V+x*C+A*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*l*d-s*c*d-r*o*h+n*c*h+s*o*p-n*l*p)+v*(+t*l*p-t*c*h+r*a*h-s*a*p+s*c*u-r*l*u)+m*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*u-n*c*u)+f*(-s*o*u-t*l*d+t*o*h+s*a*d-n*a*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],T=d*m*c-v*h*c+v*l*p-o*m*p-d*l*f+o*h*f,E=g*h*c-u*m*c-g*l*p+a*m*p+u*l*f-a*h*f,x=u*v*c-g*d*c+g*o*p-a*v*p-u*o*f+a*d*f,A=g*d*l-u*v*l-g*o*h+a*v*h+u*o*m-a*d*m,R=t*T+n*E+s*x+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/R;return e[0]=T*k,e[1]=(v*h*r-d*m*r-v*s*p+n*m*p+d*s*f-n*h*f)*k,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*f+n*l*f)*k,e[3]=(d*l*r-o*h*r-d*s*c+n*h*c+o*s*p-n*l*p)*k,e[4]=E*k,e[5]=(u*m*r-g*h*r+g*s*p-t*m*p-u*s*f+t*h*f)*k,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*k,e[7]=(a*h*r-u*l*r+u*s*c-t*h*c-a*s*p+t*l*p)*k,e[8]=x*k,e[9]=(g*d*r-u*v*r-g*n*p+t*v*p+u*n*f-t*d*f)*k,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*f+t*o*f)*k,e[11]=(u*o*r-a*d*r-u*n*c+t*d*c+a*n*p-t*o*p)*k,e[12]=A*k,e[13]=(u*v*s-g*d*s+g*n*h-t*v*h-u*n*m+t*d*m)*k,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*k,e[15]=(a*d*s-u*o*s+u*n*l-t*d*l-a*n*h+t*o*h)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,g=r*d,v=a*u,m=a*d,f=o*d,T=l*c,E=l*u,x=l*d,A=n.x,R=n.y,k=n.z;return s[0]=(1-(v+f))*A,s[1]=(p+x)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(p-x)*R,s[5]=(1-(h+f))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(g+E)*k,s[9]=(m-T)*k,s[10]=(1-(h+v))*k,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),a=Ki.set(s[4],s[5],s[6]).length(),o=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],cn.copy(this);let c=1/r,u=1/a,d=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,t.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=hn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===hn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===$s)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===hn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===$s)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ki=new P,cn=new Fe,Qh=new P(0,0,0),ef=new P(1,1,1),ti=new P,Hr=new P,Yt=new P,Qc=new Fe,eu=new Bt,gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eu.setFromEuler(this),this.setFromQuaternion(eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tf=0,tu=new P,Zi=new Bt,Bn=new Fe,Vr=new P,Os=new P,nf=new P,sf=new Bt,nu=new P(1,0,0),iu=new P(0,1,0),su=new P(0,0,1),ru={type:"added"},rf={type:"removed"},Qi={type:"childadded",child:null},Go={type:"childremoved",child:null},ct=class i extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new gn,n=new Bt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ue}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,t){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Os,Vr,this.up):Bn.lookAt(Vr,Os,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ru),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rf),Go.child=e,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ru),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,sf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ct.DEFAULT_UP=new P(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new P,On=new P,Wo=new P,zn=new P,es=new P,ts=new P,au=new P,Xo=new P,qo=new P,jo=new P,$o=new $e,Jo=new $e,Yo=new $e,si=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),On.subVectors(n,t),Wo.subVectors(e,t);let a=un.dot(un),o=un.dot(On),l=un.dot(Wo),c=On.dot(On),u=On.dot(Wo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return $o.setScalar(0),Jo.setScalar(0),Yo.setScalar(0),$o.fromBufferAttribute(e,t),Jo.fromBufferAttribute(e,n),Yo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($o,r.x),a.addScaledVector(Jo,r.y),a.addScaledVector(Yo,r.z),a}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),On.subVectors(e,t),un.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),On.subVectors(this.a,this.b),un.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,n),ts.subVectors(r,n),Xo.subVectors(e,n);let l=es.dot(Xo),c=ts.dot(Xo);if(l<=0&&c<=0)return t.copy(n);qo.subVectors(e,s);let u=es.dot(qo),d=ts.dot(qo);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(es,a);jo.subVectors(e,r);let p=es.dot(jo),g=ts.dot(jo);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ts,o);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return au.subVectors(r,s),o=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(au,o);let f=1/(m+v+h);return a=v*f,o=h*f,t.copy(n).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Ko(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=We.workingColorSpace){if(e=Ul(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ko(a,r,e+1/3),this.g=Ko(a,r,e),this.b=Ko(a,r,e-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(e,t=_t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return We.workingToColorSpace(kt.copy(this),e),Math.round(He(kt.r*255,0,255))*65536+Math.round(He(kt.g*255,0,255))*256+Math.round(He(kt.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(kt.copy(this),t);let n=kt.r,s=kt.g,r=kt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=_t){We.workingToColorSpace(kt.copy(this),e);let t=kt.r,n=kt.g,s=kt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(Gr);let n=qs(ni.h,Gr.h,t),s=qs(ni.s,Gr.s,t),r=qs(ni.l,Gr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new Te;Te.NAMES=xd;var af=0,Ot=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=pn(),this.name="",this.type="Material",this.blending=Mi,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=la,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ei&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vn=class extends Ot{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var gt=new P,Wr=new Ae,of=0,pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:of++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ca,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wr.fromBufferAttribute(this,t),Wr.applyMatrix3(e),this.setXY(t,Wr.x,Wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ca&&(e.usage=this.usage),e}};var Ys=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Lt=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},lf=0,tn=new Fe,Zo=new ct,ns=new P,Kt=new Ct,zs=new Ct,Et=new P,zt=class i extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bl(e)?Ks:Ys)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Zo.lookAt(e),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ct);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(Kt.min,zs.min),Kt.expandByPoint(Et),Et.addVectors(Kt.max,zs.max),Kt.expandByPoint(Et)):(Kt.expandByPoint(zs.min),Kt.expandByPoint(zs.max))}Kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Et.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Et.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(e,c),Et.add(ns)),s=Math.max(s,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<n.count;F++)o[F]=new P,l[F]=new P;let c=new P,u=new P,d=new P,h=new Ae,p=new Ae,g=new Ae,v=new P,m=new P;function f(F,S,b){c.fromBufferAttribute(n,F),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),h.fromBufferAttribute(r,F),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),u.sub(c),d.sub(c),p.sub(h),g.sub(h);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),o[F].add(v),o[S].add(v),o[b].add(v),l[F].add(m),l[S].add(m),l[b].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,S=T.length;F<S;++F){let b=T[F],I=b.start,H=b.count;for(let V=I,q=I+H;V<q;V+=3)f(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let E=new P,x=new P,A=new P,R=new P;function k(F){A.fromBufferAttribute(s,F),R.copy(A);let S=o[F];E.copy(S),E.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(R,S);let I=x.dot(l[F])<0?-1:1;a.setXYZW(F,E.x,E.y,E.z,I)}for(let F=0,S=T.length;F<S;++F){let b=T[F],I=b.start,H=b.count;for(let V=I,q=I+H;V<q;V+=3)k(e.getX(V+0)),k(e.getX(V+1)),k(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,d=new P;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new pt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ou=new Fe,xi=new wn,Xr=new Wt,lu=new P,qr=new P,jr=new P,$r=new P,Qo=new P,Jr=new P,cu=new P,Yr=new P,yt=class extends ct{constructor(e=new zt,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Qo.fromBufferAttribute(d,e),a?Jr.addScaledVector(Qo,u):Jr.addScaledVector(Qo.sub(t),u))}t.add(Jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(Xr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Xr,lu)===null||xi.origin.distanceToSquared(lu)>(e.far-e.near)**2))&&(ou.copy(r).invert(),xi.copy(e.ray).applyMatrix4(ou),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let m=h[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,A=E;x<A;x+=3){let R=o.getX(x),k=o.getX(x+1),F=o.getX(x+2);s=Kr(this,f,e,n,c,u,d,R,k,F),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let T=o.getX(m),E=o.getX(m+1),x=o.getX(m+2);s=Kr(this,a,e,n,c,u,d,T,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let m=h[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,A=E;x<A;x+=3){let R=x,k=x+1,F=x+2;s=Kr(this,f,e,n,c,u,d,R,k,F),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let T=m,E=m+1,x=m+2;s=Kr(this,a,e,n,c,u,d,T,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function cf(i,e,t,n,s,r,a,o){let l;if(e.side===Ht?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===mn,o),l===null)return null;Yr.copy(o),Yr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:i}}function Kr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,qr),i.getVertexPosition(l,jr),i.getVertexPosition(c,$r);let u=cf(i,e,t,n,qr,jr,$r,cu);if(u){let d=new P;si.getBarycoord(cu,qr,jr,$r,d),s&&(u.uv=si.getInterpolatedAttribute(s,o,l,c,d,new Ae)),r&&(u.uv1=si.getInterpolatedAttribute(r,o,l,c,d,new Ae)),a&&(u.normal=si.getInterpolatedAttribute(a,o,l,c,d,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new P,materialIndex:0};si.getNormal(qr,jr,$r,h.normal),u.face=h,u.barycoord=d}return u}var ps=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(d,2));function g(v,m,f,T,E,x,A,R,k,F,S){let b=x/k,I=A/F,H=x/2,V=A/2,q=R/2,J=k+1,W=F+1,C=0,B=0,ne=new P;for(let ie=0;ie<W;ie++){let he=ie*I-V;for(let De=0;De<J;De++){let it=De*b-H;ne[v]=it*T,ne[m]=he*E,ne[f]=q,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[f]=R>0?1:-1,u.push(ne.x,ne.y,ne.z),d.push(De/k),d.push(1-ie/F),C+=1}}for(let ie=0;ie<F;ie++)for(let he=0;he<k;he++){let De=h+he+J*ie,it=h+he+J*(ie+1),at=h+(he+1)+J*(ie+1),Je=h+(he+1)+J*ie;l.push(De,it,Je),l.push(it,at,Je),B+=6}o.addGroup(p,B,S),p+=B,h+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Dt(i){let e={};for(let t=0;t<i.length;t++){let n=Bi(i[t]);for(let s in n)e[s]=n[s]}return e}function uf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ol(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var bd={clone:Bi,merge:Dt},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Ot{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bi(e.uniforms),this.uniformsGroups=uf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Zs=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ii=new P,uu=new Ae,du=new Ae,vt=class extends Zs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ai*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ai*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,uu,du),t.subVectors(du,uu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,ss=1,fa=class extends ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vt(is,ss,e,t);s.layers=this.layers,this.add(s);let r=new vt(is,ss,e,t);r.layers=this.layers,this.add(r);let a=new vt(is,ss,e,t);a.layers=this.layers,this.add(a);let o=new vt(is,ss,e,t);o.layers=this.layers,this.add(o);let l=new vt(is,ss,e,t);l.layers=this.layers,this.add(l);let c=new vt(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qs=class extends Tt{constructor(e=[],t=Ni,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pa=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ps(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:jn});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===yn&&(t.minFilter=Ut),new fa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},fn=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},ff={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ff)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var er=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ca,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ft=new P,vs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var hu=new P,fu=new $e,pu=new $e,pf=new P,mu=new Fe,Zr=new P,el=new Wt,gu=new Fe,tl=new wn,tr=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ol,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ct),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zr),this.boundingBox.expandByPoint(Zr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zr),this.boundingSphere.expandByPoint(Zr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(s),e.ray.intersectsSphere(el)!==!1&&(gu.copy(s).invert(),tl.copy(e.ray).applyMatrix4(gu),!(this.boundingBox!==null&&tl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $e,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ol?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;fu.fromBufferAttribute(s.attributes.skinIndex,e),pu.fromBufferAttribute(s.attributes.skinWeight,e),hu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=pu.getComponent(r);if(a!==0){let o=fu.getComponent(r);mu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(pf.copy(hu).applyMatrix4(mu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},_s=class extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},nr=class extends Tt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=At,u=At,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vu=new Fe,mf=new Fe,ir=class i{constructor(e=[],t=[]){this.uuid=pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:mf;vu.multiplyMatrices(o,t[r]),vu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nr(t,e,e,Zt,rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new _s),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},oi=class extends pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rs=new Fe,_u=new Fe,Qr=[],yu=new Ct,gf=new Fe,Hs=new yt,Vs=new Wt,sr=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ct),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),yu.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(yu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),Vs.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),e.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),_u.multiplyMatrices(n,rs),Hs.matrixWorld=_u,Hs.raycast(e,Qr);for(let a=0,o=Qr.length;a<o;a++){let l=Qr[a];l.instanceId=r,l.object=this,t.push(l)}Qr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new nr(new Float32Array(s*this.count),s,this.count,za,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nl=new P,vf=new P,_f=new Ue,nn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nl.subVectors(n,t).cross(vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_f.getNormalMatrix(e),s=this.coplanarPoint(nl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new Wt,yf=new Ae(.5,.5),ea=new P,ys=class{constructor(e=new nn,t=new nn,n=new nn,s=new nn,r=new nn,a=new nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],v=r[9],m=r[10],f=r[11],T=r[12],E=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,p-u,f-g,A-T).normalize(),s[1].setComponents(c+a,p+u,f+g,A+T).normalize(),s[2].setComponents(c+o,p+d,f+v,A+E).normalize(),s[3].setComponents(c-o,p-d,f-v,A-E).normalize(),n)s[4].setComponents(l,h,m,x).normalize(),s[5].setComponents(c-l,p-h,f-m,A-x).normalize();else if(s[4].setComponents(c-l,p-h,f-m,A-x).normalize(),t===hn)s[5].setComponents(c+l,p+h,f+m,A+x).normalize();else if(t===$s)s[5].setComponents(l,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=yf.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var li=class extends Ot{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ma=new P,ga=new P,xu=new Fe,Gs=new wn,ta=new Wt,il=new P,bu=new P,Ri=class extends ct{constructor(e=new zt,t=new li){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ma.fromBufferAttribute(t,s-1),ga.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ma.distanceTo(ga);e.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;xu.copy(s).invert(),Gs.copy(e.ray).applyMatrix4(xu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let f=u.getX(v),T=u.getX(v+1),E=na(this,e,Gs,l,f,T,v);E&&t.push(E)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(p),f=na(this,e,Gs,l,v,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let f=na(this,e,Gs,l,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=na(this,e,Gs,l,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function na(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ma.fromBufferAttribute(o,s),ga.fromBufferAttribute(o,r),t.distanceSqToSegment(ma,ga,il,bu)>n)return;il.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(il);if(!(c<e.near||c>e.far))return{distance:c,point:bu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Su=new P,Mu=new P,Ci=class extends Ri{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Su.fromBufferAttribute(t,s),Mu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Su.distanceTo(Mu);e.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rr=class extends Ri{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xs=class extends Ot{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eu=new Fe,hl=new wn,ia=new Wt,sa=new P,ar=class extends ct{constructor(e=new zt,t=new xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;Eu.copy(s).invert(),hl.copy(e.ray).applyMatrix4(Eu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=h,v=p;g<v;g++){let m=c.getX(g);sa.fromBufferAttribute(d,m),Tu(sa,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=h,v=p;g<v;g++)sa.fromBufferAttribute(d,g),Tu(sa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(i,e,t,n,s,r,a){let o=hl.distanceSqToPoint(i);if(o<t){let l=new P;hl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var or=class extends Tt{constructor(e,t,n=hi,s,r,a,o=At,l=At,c,u=cs,d=1){if(u!==cs&&u!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lr=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Pi=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<u;f++){let T=f*h-a;for(let E=0;E<c;E++){let x=E*d-r;g.push(x,-T,0),v.push(0,0,1),m.push(E/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<o;T++){let E=T+c*f,x=T+c*(f+1),A=T+1+c*(f+1),R=T+1+c*f;p.push(E,x,R),p.push(x,A,R)}this.setIndex(p),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(v,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var cr=class extends Ot{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Te(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Ii=class extends Ot{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xt=class extends Ii{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var va=class extends Ot{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_a=class extends Ot{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ra(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bf(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function wu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Sd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Gn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ya=class extends Gn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ll,endingEnd:ll}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cl:r=e,o=2*t-n;break;case ul:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cl:a=e,l=2*n-t;break;case ul:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,f=-h*m+2*h*v-h*g,T=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,E=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let A=0;A!==o;++A)r[A]=f*a[u+A]+T*a[c+A]+E*a[l+A]+x*a[d+A];return r}},xa=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},ba=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ya(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ti:t=this.InterpolantFactoryMethodDiscrete;break;case wi:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ti;case this.InterpolantFactoryMethodLinear:return wi;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&xf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qt.prototype.ValueTypeName="";qt.prototype.TimeBufferType=Float32Array;qt.prototype.ValueBufferType=Float32Array;qt.prototype.DefaultInterpolation=wi;var Wn=class extends qt{constructor(e,t,n){super(e,t,n)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Ti;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends qt{constructor(e,t,n,s){super(e,t,n,s)}};ur.prototype.ValueTypeName="color";var An=class extends qt{constructor(e,t,n,s){super(e,t,n,s)}};An.prototype.ValueTypeName="number";var Sa=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Bt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rn=class extends qt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}};Rn.prototype.ValueTypeName="quaternion";Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends qt{constructor(e,t,n){super(e,t,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Ti;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Cn=class extends qt{constructor(e,t,n,s){super(e,t,n,s)}};Cn.prototype.ValueTypeName="vector";var dr=class{constructor(e="",t=-1,n=[],s=od){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Mf(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(qt.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=bf(l);l=wu(l,1,u),c=wu(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new An(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,h,p,g,v){if(p.length!==0){let m=[],f=[];Sd(p,m,f,g),m.length!==0&&v.push(new d(h,m,f))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let p={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)p[h[g].morphTargets[v]]=-1;for(let v in p){let m=[],f=[];for(let T=0;T!==h[g].morphTargets.length;++T){let E=h[g];m.push(E.time),f.push(E.morphTarget===v?1:0)}s.push(new An(".morphTargetInfluence["+v+"]",m,f))}l=p.length*a}else{let p=".bones["+t[d].name+"]";n(Cn,p+".position",h,"pos",s),n(Rn,p+".quaternion",h,"rot",s),n(Cn,p+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Sf(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return An;case"vector":case"vector2":case"vector3":case"vector4":return Cn;case"color":return ur;case"quaternion":return Rn;case"bool":case"boolean":return Wn;case"string":return Xn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Mf(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Sf(i.type);if(i.times===void 0){let t=[],n=[];Sd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Mn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},bs=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Md=new bs,Pn=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hn={},fl=class extends Error{constructor(e,t){super(e),this.response=t}},Ss=class extends Pn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Hn[e]!==void 0){Hn[e].push({onLoad:t,onProgress:n,onError:s});return}Hn[e]=[],Hn[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Hn[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0,v=0,m=new ReadableStream({start(f){T();function T(){d.read().then(({done:E,value:x})=>{if(E)f.close();else{v+=x.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let R=0,k=u.length;R<k;R++){let F=u[R];F.onProgress&&F.onProgress(A)}f.enqueue(x),T()}},E=>{f.error(E)})}}});return new Response(m)}else throw new fl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Mn.add(`file:${e}`,c);let u=Hn[e];delete Hn[e];for(let d=0,h=u.length;d<h;d++){let p=u[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Hn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Hn[e];for(let d=0,h=u.length;d<h;d++){let p=u[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var as=new WeakMap,Ma=class extends Pn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Mn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=as.get(a);d===void 0&&(d=[],as.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=us("img");function l(){u(),t&&t(this);let d=as.get(this)||[];for(let h=0;h<d.length;h++){let p=d[h];p.onLoad&&p.onLoad(this)}as.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Mn.remove(`image:${e}`);let h=as.get(this)||[];for(let p=0;p<h.length;p++){let g=h[p];g.onError&&g.onError(d)}as.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var hr=class extends Pn{constructor(e){super(e)}load(e,t,n,s){let r=new Tt,a=new Ma(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ki=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fr=class extends ki{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sl=new Fe,Au=new P,Ru=new P,pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Au.setFromMatrixPosition(e.matrixWorld),t.position.copy(Au),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=class extends pr{constructor(){super(new vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ai*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},mr=class extends ki{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Cu=new Fe,Ws=new P,rl=new P,ml=class extends pr{constructor(){super(new vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ws),rl.copy(n.position),rl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rl),n.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Cu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cu,n.coordinateSystem,n.reversedDepth)}},gr=class extends ki{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ml}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Li=class extends Zs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gl=class extends pr{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends ki{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new gl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var al=new WeakMap,vr=class extends Pn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Mn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(al.has(a)===!0)s&&s(al.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Mn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),al.set(l,c),Mn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ea=class extends vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zl="\\[\\]\\.:\\/",Ef=new RegExp("["+zl+"]","g"),Hl="[^"+zl+"]",Tf="[^"+zl.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",Hl),Af=/(WCOD+)?/.source.replace("WCOD",Tf),Rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),Cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),Pf=new RegExp("^"+wf+Af+Rf+Cf+"$"),If=["material","materials","bones","map"],vl=class{constructor(e,t,n){let s=n||nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ef,"")}static parseTrackName(e){let t=Pf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);If.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=vl;nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray];nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);var Pu=new Fe,_r=class{constructor(e,t,n=0,s=1/0){this.ray=new wn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pu),this}intersectObject(e,t=!0,n=[]){return _l(e,this,n,t),n.sort(Iu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_l(e[s],this,n,t);return n.sort(Iu),n}};function Iu(i,e){return i.distance-e.distance}function _l(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)_l(r[a],e,t,!0)}}var ci=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var yr=class extends Ci{constructor(e=10,t=10,n=4473924,s=8947848){n=new Te(n),s=new Te(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let h=0,p=0,g=-o;h<=t;h++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);let v=h===r?n:s;v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3}let u=new zt;u.setAttribute("position",new Lt(l,3)),u.setAttribute("color",new Lt(c,3));let d=new li({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var xr=class extends Ci{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new zt;r.setIndex(new pt(n,1)),r.setAttribute("position",new Lt(s,3)),super(r,new li({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}};var br=class extends En{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Vl(i,e,t,n){let s=kf(n);switch(t){case Pl:return i*e;case za:return i*e/s.components*s.byteLength;case Ha:return i*e/s.components*s.byteLength;case kl:return i*e*2/s.components*s.byteLength;case Va:return i*e*2/s.components*s.byteLength;case Il:return i*e*3/s.components*s.byteLength;case Zt:return i*e*4/s.components*s.byteLength;case Ga:return i*e*4/s.components*s.byteLength;case Mr:case Er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tr:case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:case ja:return Math.max(i,16)*Math.max(e,8)/4;case Wa:case qa:return Math.max(i,8)*Math.max(e,8)/2;case $a:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ho:case fo:case po:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mo:case go:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vo:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kf(i){switch(i){case xn:case wl:return{byteLength:1,components:1};case Es:case Al:case Ts:return{byteLength:2,components:1};case Ba:case Oa:return{byteLength:2,components:4};case hi:case Ua:case rn:return{byteLength:4,components:1};case Rl:case Cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Df(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,Vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$f=`#ifdef USE_IRIDESCENCE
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
#endif`,Jf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,Mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Ap=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Lp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,ym=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Vm=`#define DISTANCE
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
}`,Gm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,Km=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,tg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,ag=`#define TOON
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
}`,og=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hg=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Nf,alphahash_pars_fragment:Ff,alphamap_fragment:Uf,alphamap_pars_fragment:Bf,alphatest_fragment:Of,alphatest_pars_fragment:zf,aomap_fragment:Hf,aomap_pars_fragment:Vf,batching_pars_vertex:Gf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:jf,iridescence_fragment:$f,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:Qf,color_fragment:ep,color_pars_fragment:tp,color_pars_vertex:np,color_vertex:ip,common:sp,cube_uv_reflection_fragment:rp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:up,colorspace_fragment:dp,colorspace_pars_fragment:hp,envmap_fragment:fp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ap,envmap_vertex:vp,fog_vertex:_p,fog_pars_vertex:yp,fog_fragment:xp,fog_pars_fragment:bp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:Mp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:Tp,lights_pars_begin:wp,lights_toon_fragment:Rp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Ip,lights_physical_fragment:kp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Dp,lights_fragment_maps:Np,lights_fragment_end:Fp,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:zp,map_fragment:Hp,map_pars_fragment:Vp,map_particle_fragment:Gp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphinstance_vertex:jp,morphcolor_vertex:$p,morphnormal_vertex:Jp,morphtarget_pars_vertex:Yp,morphtarget_vertex:Kp,normal_fragment_begin:Zp,normal_fragment_maps:Qp,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:am,iridescence_pars_fragment:om,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:um,project_vertex:dm,dithering_fragment:hm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:vm,shadowmap_vertex:_m,shadowmask_pars_fragment:ym,skinbase_vertex:xm,skinning_pars_vertex:bm,skinning_vertex:Sm,skinnormal_vertex:Mm,specularmap_fragment:Em,specularmap_pars_fragment:Tm,tonemapping_fragment:wm,tonemapping_pars_fragment:Am,transmission_fragment:Rm,transmission_pars_fragment:Cm,uv_pars_fragment:Pm,uv_pars_vertex:Im,uv_vertex:km,worldpos_vertex:Lm,background_vert:Dm,background_frag:Nm,backgroundCube_vert:Fm,backgroundCube_frag:Um,cube_vert:Bm,cube_frag:Om,depth_vert:zm,depth_frag:Hm,distanceRGBA_vert:Vm,distanceRGBA_frag:Gm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:jm,meshbasic_vert:$m,meshbasic_frag:Jm,meshlambert_vert:Ym,meshlambert_frag:Km,meshmatcap_vert:Zm,meshmatcap_frag:Qm,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:ag,meshtoon_frag:og,points_vert:lg,points_frag:cg,shadow_vert:ug,shadow_frag:dg,sprite_vert:hg,sprite_frag:fg},ae={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},kn={basic:{uniforms:Dt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Dt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Te(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Dt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Dt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Dt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Te(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Dt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Dt([ae.points,ae.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Dt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Dt([ae.common,ae.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Dt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Dt([ae.sprite,ae.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Dt([ae.common,ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Dt([ae.lights,ae.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};kn.physical={uniforms:Dt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var yo={r:0,b:0,g:0},Oi=new gn,pg=new Fe;function mg(i,e,t,n,s,r,a){let o=new Te(0),l=r===!0?0:1,c,u,d=null,h=0,p=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?t:e).get(x)),x}function v(E){let x=!1,A=g(E);A===null?f(o,l):A&&A.isColor&&(f(A,1),x=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===Sr)?(u===void 0&&(u=new yt(new ps(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Bi(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,k,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Oi.copy(x.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(Oi)),u.material.toneMapped=We.getTransfer(A.colorSpace)!==Ze,(d!==A||h!==A.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=A,h=A.version,p=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new yt(new Pi(2,2),new _n({name:"BackgroundMaterial",uniforms:Bi(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=We.getTransfer(A.colorSpace)!==Ze,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||h!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=A,h=A.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,x){E.getRGB(yo,Ol(i)),n.buffers.color.setClear(yo.r,yo.g,yo.b,x,a)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,x=1){o.set(E),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(o,l)},render:v,addToRenderList:m,dispose:T}}function gg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(b,I,H,V,q){let J=!1,W=d(V,H,I);r!==W&&(r=W,c(r.object)),J=p(b,V,H,q),J&&g(b,V,H,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,x(b,I,H,V),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function d(b,I,H){let V=H.wireframe===!0,q=n[b.id];q===void 0&&(q={},n[b.id]=q);let J=q[I.id];J===void 0&&(J={},q[I.id]=J);let W=J[V];return W===void 0&&(W=h(l()),J[V]=W),W}function h(b){let I=[],H=[],V=[];for(let q=0;q<t;q++)I[q]=0,H[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:V,object:b,attributes:{},index:null}}function p(b,I,H,V){let q=r.attributes,J=I.attributes,W=0,C=H.getAttributes();for(let B in C)if(C[B].location>=0){let ie=q[B],he=J[B];if(he===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(he=b.instanceColor)),ie===void 0||ie.attribute!==he||he&&ie.data!==he.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function g(b,I,H,V){let q={},J=I.attributes,W=0,C=H.getAttributes();for(let B in C)if(C[B].location>=0){let ie=J[B];ie===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor));let he={};he.attribute=ie,ie&&ie.data&&(he.data=ie.data),q[B]=he,W++}r.attributes=q,r.attributesNum=W,r.index=V}function v(){let b=r.newAttributes;for(let I=0,H=b.length;I<H;I++)b[I]=0}function m(b){f(b,0)}function f(b,I){let H=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;H[b]=1,V[b]===0&&(i.enableVertexAttribArray(b),V[b]=1),q[b]!==I&&(i.vertexAttribDivisor(b,I),q[b]=I)}function T(){let b=r.newAttributes,I=r.enabledAttributes;for(let H=0,V=I.length;H<V;H++)I[H]!==b[H]&&(i.disableVertexAttribArray(H),I[H]=0)}function E(b,I,H,V,q,J,W){W===!0?i.vertexAttribIPointer(b,I,H,q,J):i.vertexAttribPointer(b,I,H,V,q,J)}function x(b,I,H,V){v();let q=V.attributes,J=H.getAttributes(),W=I.defaultAttributeValues;for(let C in J){let B=J[C];if(B.location>=0){let ne=q[C];if(ne===void 0&&(C==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),C==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),ne!==void 0){let ie=ne.normalized,he=ne.itemSize,De=e.get(ne);if(De===void 0)continue;let it=De.buffer,at=De.type,Je=De.bytesPerElement,j=at===i.INT||at===i.UNSIGNED_INT||ne.gpuType===Ua;if(ne.isInterleavedBufferAttribute){let K=ne.data,pe=K.stride,ke=ne.offset;if(K.isInstancedInterleavedBuffer){for(let Me=0;Me<B.locationSize;Me++)f(B.location+Me,K.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Me=0;Me<B.locationSize;Me++)m(B.location+Me);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Me=0;Me<B.locationSize;Me++)E(B.location+Me,he/B.locationSize,at,ie,pe*Je,(ke+he/B.locationSize*Me)*Je,j)}else{if(ne.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)f(B.location+K,ne.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let K=0;K<B.locationSize;K++)m(B.location+K);i.bindBuffer(i.ARRAY_BUFFER,it);for(let K=0;K<B.locationSize;K++)E(B.location+K,he/B.locationSize,at,ie,he*Je,he/B.locationSize*K*Je,j)}}else if(W!==void 0){let ie=W[C];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(B.location,ie);break;case 3:i.vertexAttrib3fv(B.location,ie);break;case 4:i.vertexAttrib4fv(B.location,ie);break;default:i.vertexAttrib1fv(B.location,ie)}}}}T()}function A(){F();for(let b in n){let I=n[b];for(let H in I){let V=I[H];for(let q in V)u(V[q].object),delete V[q];delete I[H]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let H in I){let V=I[H];for(let q in V)u(V[q].object),delete V[q];delete I[H]}delete n[b.id]}function k(b){for(let I in n){let H=n[I];if(H[b.id]===void 0)continue;let V=H[b.id];for(let q in V)u(V[q].object),delete V[q];delete H[b.id]}}function F(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function vg(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function l(c,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*h[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _g(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(k){return!(k!==Zt&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(k){let F=k===Ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==xn&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==rn&&!F)}function l(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:A,maxSamples:R}}function yg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new nn,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let T=r?0:n,E=T*4,x=f.clippingState||null;l.value=x,x=u(g,h,E,p);for(let A=0;A!==E;++A)x[A]=t[A];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,T=h.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,x=p;E!==v;++E,x+=4)a.copy(d[E]).applyMatrix4(T,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function xg(i){let e=new WeakMap;function t(a,o){return o===Da?a.mapping=Ni:o===Na&&(a.mapping=Fi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Da||o===Na)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new pa(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ps=4,Ed=[.125,.215,.35,.446,.526,.582],Vi=20,Gl=new Li,Td=new Te,Wl=null,Xl=0,ql=0,jl=!1,Hi=(1+Math.sqrt(5))/2,Cs=1/Hi,wd=[new P(-Hi,Cs,0),new P(Hi,Cs,0),new P(-Cs,0,Hi),new P(Cs,0,Hi),new P(0,Hi,-Cs),new P(0,Hi,Cs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],bg=new P,So=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=bg}=r;Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wl,Xl,ql),this._renderer.xr.enabled=jl,e.scissorTest=!1,xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ni||e.mapping===Fi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Ts,format:Zt,colorSpace:Rt,depthBuffer:!1},s=Ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ad(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=Mg(r,e,t)}return s}_compileMaterial(e){let t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,Gl)}_sceneToCubeUV(e,t,n,s,r){let l=new vt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Td),d.toneMapping=$n,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let v=new vn({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),m=new yt(new ps,v),f=!1,T=e.background;T?T.isColor&&(v.color.copy(T),e.background=null,f=!0):(v.color.copy(Td),f=!0);for(let E=0;E<6;E++){let x=E%3;x===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[E],r.y,r.z)):x===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[E]));let A=this._cubeSize;xo(s,x*A,E>2?A:0,A,A),d.setRenderTarget(s),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ni||e.mapping===Fi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;xo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Gl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=wd[(s-r-1)%wd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new yt(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Vi-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);let f=[],T=0;for(let k=0;k<Vi;++k){let F=k/v,S=Math.exp(-F*F/2);f.push(S),k===0?T+=S:k<m&&(T+=2*S)}for(let k=0;k<f.length;k++)f[k]=f[k]/T;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-n;let x=this._sizeLods[s],A=3*x*(s>E-Ps?s-E+Ps:0),R=4*(this._cubeSize-x);xo(t,A,R,3*x,2*x),l.setRenderTarget(t),l.render(d,Gl)}};function Sg(i){let e=[],t=[],n=[],s=i,r=i-Ps+1+Ed.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ps?l=Ed[a-i+Ps-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,v=3,m=2,f=1,T=new Float32Array(v*g*p),E=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let R=0;R<p;R++){let k=R%3*2/3-1,F=R>2?0:-1,S=[k,F,0,k+2/3,F,0,k+2/3,F+1,0,k,F,0,k+2/3,F+1,0,k,F+1,0];T.set(S,v*g*R),E.set(h,m*g*R);let b=[R,R,R,R,R,R];x.set(b,f*g*R)}let A=new zt;A.setAttribute("position",new pt(T,v)),A.setAttribute("uv",new pt(E,m)),A.setAttribute("faceIndex",new pt(x,f)),e.push(A),s>Ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ad(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=Sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Mg(i,e,t){let n=new Float32Array(Vi),s=new P(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Rd(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Cd(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function ic(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Eg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Da||l===Na,u=l===Ni||l===Fi;if(c||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new So(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new So(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Tg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ds("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wg(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let T=p.array;v=p.version;for(let E=0,x=T.length;E<x;E+=3){let A=T[E+0],R=T[E+1],k=T[E+2];h.push(A,R,R,k,k,A)}}else if(g!==void 0){let T=g.array;v=g.version;for(let E=0,x=T.length/3-1;E<x;E+=3){let A=E+0,R=E+1,k=E+2;h.push(A,R,R,k,k,A)}}else return;let m=new(Bl(h)?Ks:Ys)(h,1);m.version=v;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function u(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Ag(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(n,p,r,h*a),t.update(p,n,1)}function c(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,h*a,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(h,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,v,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*v[T];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Rg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cg(i,e,t){let n=new WeakMap,s=new $e;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let S=function(){k.dispose(),n.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let x=o.attributes.position.count*E,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*A*4*d),k=new Js(R,x,A,d);k.type=rn,k.needsUpdate=!0;let F=E*4;for(let b=0;b<d;b++){let I=m[b],H=f[b],V=T[b],q=x*A*4*b;for(let J=0;J<I.count;J++){let W=J*F;p===!0&&(s.fromBufferAttribute(I,J),R[q+W+0]=s.x,R[q+W+1]=s.y,R[q+W+2]=s.z,R[q+W+3]=0),g===!0&&(s.fromBufferAttribute(H,J),R[q+W+4]=s.x,R[q+W+5]=s.y,R[q+W+6]=s.z,R[q+W+7]=0),v===!0&&(s.fromBufferAttribute(V,J),R[q+W+8]=s.x,R[q+W+9]=s.y,R[q+W+10]=s.z,R[q+W+11]=V.itemSize===4?s.w:1)}}h={count:d,texture:k,size:new Ae(x,A)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Pg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var $d=new Tt,Pd=new or(1,1),Jd=new Js,Yd=new ha,Kd=new Qs,Id=[],kd=[],Ld=new Float32Array(16),Dd=new Float32Array(9),Nd=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Eo(i,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function Ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(xt(t,n))return;Nd.set(n),i.uniformMatrix2fv(this.addr,!1,Nd),bt(t,n)}}function Fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(xt(t,n))return;Dd.set(n),i.uniformMatrix3fv(this.addr,!1,Dd),bt(t,n)}}function Ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(xt(t,n))return;Ld.set(n),i.uniformMatrix4fv(this.addr,!1,Ld),bt(t,n)}}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function Vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pd.compareFunction=Nl,r=Pd):r=$d,t.setTexture2D(e||r,s)}function jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yd,s)}function $g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Kd,s)}function Jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jd,s)}function Yg(i){switch(i){case 5126:return Ig;case 35664:return kg;case 35665:return Lg;case 35666:return Dg;case 35674:return Ng;case 35675:return Fg;case 35676:return Ug;case 5124:case 35670:return Bg;case 35667:case 35671:return Og;case 35668:case 35672:return zg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Jg}}function Kg(i,e){i.uniform1fv(this.addr,e)}function Zg(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function Qg(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function e0(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function t0(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n0(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i0(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function s0(i,e){i.uniform1iv(this.addr,e)}function r0(i,e){i.uniform2iv(this.addr,e)}function a0(i,e){i.uniform3iv(this.addr,e)}function o0(i,e){i.uniform4iv(this.addr,e)}function l0(i,e){i.uniform1uiv(this.addr,e)}function c0(i,e){i.uniform2uiv(this.addr,e)}function u0(i,e){i.uniform3uiv(this.addr,e)}function d0(i,e){i.uniform4uiv(this.addr,e)}function h0(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||$d,r[a])}function f0(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yd,r[a])}function p0(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Kd,r[a])}function m0(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jd,r[a])}function g0(i){switch(i){case 5126:return Kg;case 35664:return Zg;case 35665:return Qg;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return l0;case 36294:return c0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}var Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yg(t.type)}},Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g0(t.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$l=/(\w+)(\])?(\[|\.)?/g;function Fd(i,e){i.seq.push(e),i.map[e.id]=e}function v0(i,e,t){let n=i.name,s=n.length;for($l.lastIndex=0;;){let r=$l.exec(n),a=$l.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fd(t,c===void 0?new Jl(o,i,e):new Yl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Kl(o),Fd(t,d)),t=d}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);v0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _0=37297,y0=0;function x0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bd=new Ue;function b0(i){We._getMatrix(Bd,We.workingColorSpace,i);let e=`mat3( ${Bd.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+x0(i.getShaderSource(e),o)}else return r}function S0(i,e){let t=b0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M0(i,e){let t;switch(e){case ed:t="Linear";break;case td:t="Reinhard";break;case nd:t="Cineon";break;case La:t="ACESFilmic";break;case sd:t="AgX";break;case rd:t="Neutral";break;case id:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bo=new P;function E0(){We.getLuminanceCoefficients(bo);let i=bo.x.toFixed(4),e=bo.y.toFixed(4),t=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function w0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Cr(i){return i!==""}function zd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(R0,P0)}var C0=new Map;function P0(i,e){let t=ze[e];if(t===void 0){let n=C0.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zl(t)}var I0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(i){return i.replace(I0,k0)}function k0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function L0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ta?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function D0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ni:case Fi:e="ENVMAP_TYPE_CUBE";break;case Sr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fi&&(e="ENVMAP_MODE_REFRACTION"),e}function F0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case El:e="ENVMAP_BLENDING_MULTIPLY";break;case Zu:e="ENVMAP_BLENDING_MIX";break;case Qu:e="ENVMAP_BLENDING_ADD";break}return e}function U0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function B0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=L0(t),c=D0(t),u=N0(t),d=F0(t),h=U0(t),p=T0(t),g=w0(r),v=s.createProgram(),m,f,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),f.length>0&&(f+=`
`)):(m=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),f=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?ze.tonemapping_pars_fragment:"",t.toneMapping!==$n?M0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,S0("linearToOutputTexel",t.outputColorSpace),E0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),a=Zl(a),a=zd(a,t),a=Hd(a,t),o=Zl(o),o=zd(o,t),o=Hd(o,t),a=Vd(a),o=Vd(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=T+m+a,x=T+f+o,A=Ud(s,s.VERTEX_SHADER,E),R=Ud(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function k(I){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(A)||"",q=s.getShaderInfoLog(R)||"",J=H.trim(),W=V.trim(),C=q.trim(),B=!0,ne=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,R);else{let ie=Od(s,A,"vertex"),he=Od(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+J+`
`+ie+`
`+he)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(W===""||C==="")&&(ne=!1);ne&&(I.diagnostics={runnable:B,programLog:J,vertexShader:{log:W,prefix:m},fragmentShader:{log:C,prefix:f}})}s.deleteShader(A),s.deleteShader(R),F=new Is(s,v),S=A0(s,v)}let F;this.getUniforms=function(){return F===void 0&&k(this),F};let S;this.getAttributes=function(){return S===void 0&&k(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,_0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=R,this}var O0=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ec(e),t.set(e,n)),n}},ec=class{constructor(e){this.id=O0++,this.code=e,this.usedTimes=0}};function z0(i,e,t,n,s,r,a){let o=new fs,l=new Ql,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,I,H,V){let q=H.fog,J=V.geometry,W=S.isMeshStandardMaterial?H.environment:null,C=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),B=C&&C.mapping===Sr?C.image.height:null,ne=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ie=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,he=ie!==void 0?ie.length:0,De=0;J.morphAttributes.position!==void 0&&(De=1),J.morphAttributes.normal!==void 0&&(De=2),J.morphAttributes.color!==void 0&&(De=3);let it,at,Je,j;if(ne){let Ye=kn[ne];it=Ye.vertexShader,at=Ye.fragmentShader}else it=S.vertexShader,at=S.fragmentShader,l.update(S),Je=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);let K=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),ke=V.isInstancedMesh===!0,Me=V.isBatchedMesh===!0,Xe=!!S.map,Pt=!!S.matcap,w=!!C,ot=!!S.aoMap,Ne=!!S.lightMap,Pe=!!S.bumpMap,ve=!!S.normalMap,lt=!!S.displacementMap,_e=!!S.emissiveMap,Oe=!!S.metalnessMap,Mt=!!S.roughnessMap,ft=S.anisotropy>0,M=S.clearcoat>0,_=S.dispersion>0,U=S.iridescence>0,X=S.sheen>0,Y=S.transmission>0,G=ft&&!!S.anisotropyMap,Se=M&&!!S.clearcoatMap,se=M&&!!S.clearcoatNormalMap,ye=M&&!!S.clearcoatRoughnessMap,xe=U&&!!S.iridescenceMap,ee=U&&!!S.iridescenceThicknessMap,ce=X&&!!S.sheenColorMap,Ce=X&&!!S.sheenRoughnessMap,be=!!S.specularMap,oe=!!S.specularColorMap,Be=!!S.specularIntensityMap,L=Y&&!!S.transmissionMap,te=Y&&!!S.thicknessMap,re=!!S.gradientMap,fe=!!S.alphaMap,Z=S.alphaTest>0,$=!!S.alphaHash,ge=!!S.extensions,Le=$n;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Le=i.toneMapping);let st={shaderID:ne,shaderType:S.type,shaderName:S.name,vertexShader:it,fragmentShader:at,defines:S.defines,customVertexShaderID:Je,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Me,batchingColor:Me&&V._colorsTexture!==null,instancing:ke,instancingColor:ke&&V.instanceColor!==null,instancingMorph:ke&&V.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Rt,alphaToCoverage:!!S.alphaToCoverage,map:Xe,matcap:Pt,envMap:w,envMapMode:w&&C.mapping,envMapCubeUVHeight:B,aoMap:ot,lightMap:Ne,bumpMap:Pe,normalMap:ve,displacementMap:h&&lt,emissiveMap:_e,normalMapObjectSpace:ve&&S.normalMapType===ud,normalMapTangentSpace:ve&&S.normalMapType===Dl,metalnessMap:Oe,roughnessMap:Mt,anisotropy:ft,anisotropyMap:G,clearcoat:M,clearcoatMap:Se,clearcoatNormalMap:se,clearcoatRoughnessMap:ye,dispersion:_,iridescence:U,iridescenceMap:xe,iridescenceThicknessMap:ee,sheen:X,sheenColorMap:ce,sheenRoughnessMap:Ce,specularMap:be,specularColorMap:oe,specularIntensityMap:Be,transmission:Y,transmissionMap:L,thicknessMap:te,gradientMap:re,opaque:S.transparent===!1&&S.blending===Mi&&S.alphaToCoverage===!1,alphaMap:fe,alphaTest:Z,alphaHash:$,combine:S.combine,mapUv:Xe&&v(S.map.channel),aoMapUv:ot&&v(S.aoMap.channel),lightMapUv:Ne&&v(S.lightMap.channel),bumpMapUv:Pe&&v(S.bumpMap.channel),normalMapUv:ve&&v(S.normalMap.channel),displacementMapUv:lt&&v(S.displacementMap.channel),emissiveMapUv:_e&&v(S.emissiveMap.channel),metalnessMapUv:Oe&&v(S.metalnessMap.channel),roughnessMapUv:Mt&&v(S.roughnessMap.channel),anisotropyMapUv:G&&v(S.anisotropyMap.channel),clearcoatMapUv:Se&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&v(S.sheenRoughnessMap.channel),specularMapUv:be&&v(S.specularMap.channel),specularColorMapUv:oe&&v(S.specularColorMap.channel),specularIntensityMapUv:Be&&v(S.specularIntensityMap.channel),transmissionMapUv:L&&v(S.transmissionMap.channel),thicknessMapUv:te&&v(S.thicknessMap.channel),alphaMapUv:fe&&v(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ve||ft),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!J.attributes.uv&&(Xe||fe),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:V.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:De,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Xe&&S.map.isVideoTexture===!0&&We.getTransfer(S.map.colorSpace)===Ze,decodeVideoTextureEmissive:_e&&S.emissiveMap.isVideoTexture===!0&&We.getTransfer(S.emissiveMap.colorSpace)===Ze,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===sn,flipSided:S.side===Ht,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&S.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function f(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)b.push(I),b.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(T(b,S),E(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function T(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function E(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let b=g[S.type],I;if(b){let H=kn[b];I=bd.clone(H.uniforms)}else I=S.uniforms;return I}function A(S,b){let I;for(let H=0,V=u.length;H<V;H++){let q=u[H];if(q.cacheKey===b){I=q,++I.usedTimes;break}}return I===void 0&&(I=new B0(i,b,S,r),u.push(I)),I}function R(S){if(--S.usedTimes===0){let b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function k(S){l.remove(S)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:A,releaseProgram:R,releaseShaderCache:k,programs:u,dispose:F}}function H0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,h,p,g,v,m){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=m),e++,f}function o(d,h,p,g,v,m){let f=a(d,h,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,h,p,g,v,m){let f=a(d,h,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||V0),n.length>1&&n.sort(h||Wd),s.length>1&&s.sort(h||Wd)}function u(){for(let d=e,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function G0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xd,i.set(n,[a])):s>=r.length?(a=new Xd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function W0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Te};break;case"SpotLight":t={position:new P,direction:new P,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function X0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q0=0;function j0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $0(i){let e=new W0,t=X0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Fe,a=new Fe;function o(c){let u=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,T=0,E=0,x=0,A=0,R=0,k=0;c.sort(j0);for(let S=0,b=c.length;S<b;S++){let I=c[S],H=I.color,V=I.intensity,q=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=H.r*V,d+=H.g*V,h+=H.b*V;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],V);k++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let C=I.shadow,B=t.get(I);B.shadowIntensity=C.intensity,B.shadowBias=C.bias,B.shadowNormalBias=C.normalBias,B.shadowRadius=C.radius,B.shadowMapSize=C.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=I.shadow.matrix,T++}n.directional[p]=W,p++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(H).multiplyScalar(V),W.distance=q,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[v]=W;let C=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,C.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=C.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=C.intensity,B.shadowBias=C.bias,B.shadowNormalBias=C.normalBias,B.shadowRadius=C.radius,B.shadowMapSize=C.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=J,x++}v++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(H).multiplyScalar(V),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let C=I.shadow,B=t.get(I);B.shadowIntensity=C.intensity,B.shadowBias=C.bias,B.shadowNormalBias=C.normalBias,B.shadowRadius=C.radius,B.shadowMapSize=C.mapSize,B.shadowCameraNear=C.camera.near,B.shadowCameraFar=C.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(V),W.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[f]=W,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let F=n.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==v||F.rectAreaLength!==m||F.hemiLength!==f||F.numDirectionalShadows!==T||F.numPointShadows!==E||F.numSpotShadows!==x||F.numSpotMaps!==A||F.numLightProbes!==k)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=k,F.directionalLength=p,F.pointLength=g,F.spotLength=v,F.rectAreaLength=m,F.hemiLength=f,F.numDirectionalShadows=T,F.numPointShadows=E,F.numSpotShadows=x,F.numSpotMaps=A,F.numLightProbes=k,n.version=q0++)}function l(c,u){let d=0,h=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){let E=c[f];if(E.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(E.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(m),h++}else if(E.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function qd(i){let e=new $0(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function J0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qd(i),e.set(s,[o])):r>=a.length?(o=new qd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Z0(i,e,t){let n=new ys,s=new Ae,r=new Ae,a=new $e,o=new va({depthPacking:cd}),l=new _a,c={},u=t.maxTextureSize,d={[mn]:Ht,[Ht]:mn,[sn]:sn},h=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Y0,fragmentShader:K0}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new zt;g.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new yt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xl;let f=this.type;this.render=function(R,k,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(jn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let V=f!==In&&this.type===In,q=f===In&&this.type!==In;for(let J=0,W=R.length;J<W;J++){let C=R[J],B=C.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ne=B.getFrameExtents();if(s.multiply(ne),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,B.mapSize.y=r.y)),B.map===null||V===!0||q===!0){let he=this.type!==In?{minFilter:At,magFilter:At}:{};B.map!==null&&B.map.dispose(),B.map=new Tn(s.x,s.y,he),B.map.texture.name=C.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ie=B.getViewportCount();for(let he=0;he<ie;he++){let De=B.getViewport(he);a.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),H.viewport(a),B.updateMatrices(C,he),n=B.getFrustum(),x(k,F,B.camera,C,this.type)}B.isPointLightShadow!==!0&&this.type===In&&T(B,F),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,I)};function T(R,k){let F=e.update(v);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Tn(s.x,s.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(k,null,F,h,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(k,null,F,p,v,null)}function E(R,k,F,S){let b=null,I=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)b=I;else if(b=F.isPointLight===!0?l:o,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let H=b.uuid,V=k.uuid,q=c[H];q===void 0&&(q={},c[H]=q);let J=q[V];J===void 0&&(J=b.clone(),q[V]=J,k.addEventListener("dispose",A)),b=J}if(b.visible=k.visible,b.wireframe=k.wireframe,S===In?b.side=k.shadowSide!==null?k.shadowSide:k.side:b.side=k.shadowSide!==null?k.shadowSide:d[k.side],b.alphaMap=k.alphaMap,b.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,b.map=k.map,b.clipShadows=k.clipShadows,b.clippingPlanes=k.clippingPlanes,b.clipIntersection=k.clipIntersection,b.displacementMap=k.displacementMap,b.displacementScale=k.displacementScale,b.displacementBias=k.displacementBias,b.wireframeLinewidth=k.wireframeLinewidth,b.linewidth=k.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let H=i.properties.get(b);H.light=F}return b}function x(R,k,F,S,b){if(R.visible===!1)return;if(R.layers.test(k.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===In)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);let V=e.update(R),q=R.material;if(Array.isArray(q)){let J=V.groups;for(let W=0,C=J.length;W<C;W++){let B=J[W],ne=q[B.materialIndex];if(ne&&ne.visible){let ie=E(R,ne,S,b);R.onBeforeShadow(i,R,k,F,V,ie,B),i.renderBufferDirect(F,null,V,ie,R,B),R.onAfterShadow(i,R,k,F,V,ie,B)}}}else if(q.visible){let J=E(R,q,S,b);R.onBeforeShadow(i,R,k,F,V,J,null),i.renderBufferDirect(F,null,V,J,R,null),R.onAfterShadow(i,R,k,F,V,J,null)}}let H=R.children;for(let V=0,q=H.length;V<q;V++)x(H[V],k,F,S,b)}function A(R){R.target.removeEventListener("dispose",A);for(let F in c){let S=c[F],b=R.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Q0={[wa]:Aa,[Ra]:Ia,[Ca]:ka,[Ei]:Pa,[Aa]:wa,[Ia]:Ra,[ka]:Ca,[Pa]:Ei};function ev(i,e){function t(){let L=!1,te=new $e,re=null,fe=new $e(0,0,0,0);return{setMask:function(Z){re!==Z&&!L&&(i.colorMask(Z,Z,Z,Z),re=Z)},setLocked:function(Z){L=Z},setClear:function(Z,$,ge,Le,st){st===!0&&(Z*=Le,$*=Le,ge*=Le),te.set(Z,$,ge,Le),fe.equals(te)===!1&&(i.clearColor(Z,$,ge,Le),fe.copy(te))},reset:function(){L=!1,re=null,fe.set(-1,0,0,0)}}}function n(){let L=!1,te=!1,re=null,fe=null,Z=null;return{setReversed:function($){if(te!==$){let ge=e.get("EXT_clip_control");$?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),te=$;let Le=Z;Z=null,this.setClear(Le)}},getReversed:function(){return te},setTest:function($){$?K(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function($){re!==$&&!L&&(i.depthMask($),re=$)},setFunc:function($){if(te&&($=Q0[$]),fe!==$){switch($){case wa:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case Ei:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=$}},setLocked:function($){L=$},setClear:function($){Z!==$&&(te&&($=1-$),i.clearDepth($),Z=$)},reset:function(){L=!1,re=null,fe=null,Z=null,te=!1}}}function s(){let L=!1,te=null,re=null,fe=null,Z=null,$=null,ge=null,Le=null,st=null;return{setTest:function(Ye){L||(Ye?K(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(Ye){te!==Ye&&!L&&(i.stencilMask(Ye),te=Ye)},setFunc:function(Ye,Nn,bn){(re!==Ye||fe!==Nn||Z!==bn)&&(i.stencilFunc(Ye,Nn,bn),re=Ye,fe=Nn,Z=bn)},setOp:function(Ye,Nn,bn){($!==Ye||ge!==Nn||Le!==bn)&&(i.stencilOp(Ye,Nn,bn),$=Ye,ge=Nn,Le=bn)},setLocked:function(Ye){L=Ye},setClear:function(Ye){st!==Ye&&(i.clearStencil(Ye),st=Ye)},reset:function(){L=!1,te=null,re=null,fe=null,Z=null,$=null,ge=null,Le=null,st=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,p=[],g=null,v=!1,m=null,f=null,T=null,E=null,x=null,A=null,R=null,k=new Te(0,0,0),F=0,S=!1,b=null,I=null,H=null,V=null,q=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,C=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=C>=1):B.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=C>=2);let ne=null,ie={},he=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),it=new $e().fromArray(he),at=new $e().fromArray(De);function Je(L,te,re,fe){let Z=new Uint8Array(4),$=i.createTexture();i.bindTexture(L,$),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<re;ge++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(te+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return $}let j={};j[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Ei),Pe(!1),ve(yl),K(i.CULL_FACE),ot(jn);function K(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function pe(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function ke(L,te){return d[L]!==te?(i.bindFramebuffer(L,te),d[L]=te,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Me(L,te){let re=p,fe=!1;if(L){re=h.get(te),re===void 0&&(re=[],h.set(te,re));let Z=L.textures;if(re.length!==Z.length||re[0]!==i.COLOR_ATTACHMENT0){for(let $=0,ge=Z.length;$<ge;$++)re[$]=i.COLOR_ATTACHMENT0+$;re.length=Z.length,fe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,fe=!0);fe&&i.drawBuffers(re)}function Xe(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Pt={[ri]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};Pt[Uu]=i.MIN,Pt[Bu]=i.MAX;let w={[Ou]:i.ZERO,[zu]:i.ONE,[Hu]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Gu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[la]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[$u]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[Yu]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(L,te,re,fe,Z,$,ge,Le,st,Ye){if(L===jn){v===!0&&(pe(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),L!==Du){if(L!==m||Ye!==S){if((f!==ri||x!==ri)&&(i.blendEquation(i.FUNC_ADD),f=ri,x=ri),Ye)switch(L){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFunc(i.ONE,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,E=null,A=null,R=null,k.set(0,0,0),F=0,m=L,S=Ye}return}Z=Z||te,$=$||re,ge=ge||fe,(te!==f||Z!==x)&&(i.blendEquationSeparate(Pt[te],Pt[Z]),f=te,x=Z),(re!==T||fe!==E||$!==A||ge!==R)&&(i.blendFuncSeparate(w[re],w[fe],w[$],w[ge]),T=re,E=fe,A=$,R=ge),(Le.equals(k)===!1||st!==F)&&(i.blendColor(Le.r,Le.g,Le.b,st),k.copy(Le),F=st),m=L,S=!1}function Ne(L,te){L.side===sn?pe(i.CULL_FACE):K(i.CULL_FACE);let re=L.side===Ht;te&&(re=!re),Pe(re),L.blending===Mi&&L.transparent===!1?ot(jn):ot(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let fe=L.stencilWrite;o.setTest(fe),fe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),_e(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(L){b!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),b=L)}function ve(L){L!==ku?(K(i.CULL_FACE),L!==I&&(L===yl?i.cullFace(i.BACK):L===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),I=L}function lt(L){L!==H&&(W&&i.lineWidth(L),H=L)}function _e(L,te,re){L?(K(i.POLYGON_OFFSET_FILL),(V!==te||q!==re)&&(i.polygonOffset(te,re),V=te,q=re)):pe(i.POLYGON_OFFSET_FILL)}function Oe(L){L?K(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function Mt(L){L===void 0&&(L=i.TEXTURE0+J-1),ne!==L&&(i.activeTexture(L),ne=L)}function ft(L,te,re){re===void 0&&(ne===null?re=i.TEXTURE0+J-1:re=ne);let fe=ie[re];fe===void 0&&(fe={type:void 0,texture:void 0},ie[re]=fe),(fe.type!==L||fe.texture!==te)&&(ne!==re&&(i.activeTexture(re),ne=re),i.bindTexture(L,te||j[L]),fe.type=L,fe.texture=te)}function M(){let L=ie[ne];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(L){it.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),it.copy(L))}function Ce(L){at.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),at.copy(L))}function be(L,te){let re=c.get(te);re===void 0&&(re=new WeakMap,c.set(te,re));let fe=re.get(L);fe===void 0&&(fe=i.getUniformBlockIndex(te,L.name),re.set(L,fe))}function oe(L,te){let fe=c.get(te).get(L);l.get(te)!==fe&&(i.uniformBlockBinding(te,fe,L.__bindingPointIndex),l.set(te,fe))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ne=null,ie={},d={},h=new WeakMap,p=[],g=null,v=!1,m=null,f=null,T=null,E=null,x=null,A=null,R=null,k=new Te(0,0,0),F=0,S=!1,b=null,I=null,H=null,V=null,q=null,it.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:pe,bindFramebuffer:ke,drawBuffers:Me,useProgram:Xe,setBlending:ot,setMaterial:Ne,setFlipSided:Pe,setCullFace:ve,setLineWidth:lt,setPolygonOffset:_e,setScissorTest:Oe,activeTexture:Mt,bindTexture:ft,unbindTexture:M,compressedTexImage2D:_,compressedTexImage3D:U,texImage2D:xe,texImage3D:ee,updateUBOMapping:be,uniformBlockBinding:oe,texStorage2D:se,texStorage3D:ye,texSubImage2D:X,texSubImage3D:Y,compressedTexSubImage2D:G,compressedTexSubImage3D:Se,scissor:ce,viewport:Ce,reset:Be}}function tv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,_){return p?new OffscreenCanvas(M,_):us("canvas")}function v(M,_,U){let X=1,Y=ft(M);if((Y.width>U||Y.height>U)&&(X=U/Math.max(Y.width,Y.height)),X<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let G=Math.floor(X*Y.width),Se=Math.floor(X*Y.height);d===void 0&&(d=g(G,Se));let se=_?g(G,Se):d;return se.width=G,se.height=Se,se.getContext("2d").drawImage(M,0,0,G,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+G+"x"+Se+")."),se}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),M;return M}function m(M){return M.generateMipmaps}function f(M){i.generateMipmap(M)}function T(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(M,_,U,X,Y=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let G=_;if(_===i.RED&&(U===i.FLOAT&&(G=i.R32F),U===i.HALF_FLOAT&&(G=i.R16F),U===i.UNSIGNED_BYTE&&(G=i.R8)),_===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.R8UI),U===i.UNSIGNED_SHORT&&(G=i.R16UI),U===i.UNSIGNED_INT&&(G=i.R32UI),U===i.BYTE&&(G=i.R8I),U===i.SHORT&&(G=i.R16I),U===i.INT&&(G=i.R32I)),_===i.RG&&(U===i.FLOAT&&(G=i.RG32F),U===i.HALF_FLOAT&&(G=i.RG16F),U===i.UNSIGNED_BYTE&&(G=i.RG8)),_===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.RG8UI),U===i.UNSIGNED_SHORT&&(G=i.RG16UI),U===i.UNSIGNED_INT&&(G=i.RG32UI),U===i.BYTE&&(G=i.RG8I),U===i.SHORT&&(G=i.RG16I),U===i.INT&&(G=i.RG32I)),_===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.RGB8UI),U===i.UNSIGNED_SHORT&&(G=i.RGB16UI),U===i.UNSIGNED_INT&&(G=i.RGB32UI),U===i.BYTE&&(G=i.RGB8I),U===i.SHORT&&(G=i.RGB16I),U===i.INT&&(G=i.RGB32I)),_===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),U===i.UNSIGNED_INT&&(G=i.RGBA32UI),U===i.BYTE&&(G=i.RGBA8I),U===i.SHORT&&(G=i.RGBA16I),U===i.INT&&(G=i.RGBA32I)),_===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),_===i.RGBA){let Se=Y?js:We.getTransfer(X);U===i.FLOAT&&(G=i.RGBA32F),U===i.HALF_FLOAT&&(G=i.RGBA16F),U===i.UNSIGNED_BYTE&&(G=Se===Ze?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function x(M,_){let U;return M?_===null||_===hi||_===ws?U=i.DEPTH24_STENCIL8:_===rn?U=i.DEPTH32F_STENCIL8:_===Es&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===hi||_===ws?U=i.DEPTH_COMPONENT24:_===rn?U=i.DEPTH_COMPONENT32F:_===Es&&(U=i.DEPTH_COMPONENT16),U}function A(M,_){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==At&&M.minFilter!==Ut?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function R(M){let _=M.target;_.removeEventListener("dispose",R),F(_),_.isVideoTexture&&u.delete(_)}function k(M){let _=M.target;_.removeEventListener("dispose",k),b(_)}function F(M){let _=n.get(M);if(_.__webglInit===void 0)return;let U=M.source,X=h.get(U);if(X){let Y=X[_.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&S(M),Object.keys(X).length===0&&h.delete(U)}n.remove(M)}function S(M){let _=n.get(M);i.deleteTexture(_.__webglTexture);let U=M.source,X=h.get(U);delete X[_.__cacheKey],a.memory.textures--}function b(M){let _=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(_.__webglFramebuffer[X]))for(let Y=0;Y<_.__webglFramebuffer[X].length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[X][Y]);else i.deleteFramebuffer(_.__webglFramebuffer[X]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[X])}else{if(Array.isArray(_.__webglFramebuffer))for(let X=0;X<_.__webglFramebuffer.length;X++)i.deleteFramebuffer(_.__webglFramebuffer[X]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let X=0;X<_.__webglColorRenderbuffer.length;X++)_.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[X]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let U=M.textures;for(let X=0,Y=U.length;X<Y;X++){let G=n.get(U[X]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(U[X])}n.remove(M)}let I=0;function H(){I=0}function V(){let M=I;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),I+=1,M}function q(M){let _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function J(M,_){let U=n.get(M);if(M.isVideoTexture&&Oe(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&U.__version!==M.version){let X=M.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(U,M,_);return}}else M.isExternalTexture&&(U.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+_)}function W(M,_){let U=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){j(U,M,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+_)}function C(M,_){let U=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){j(U,M,_);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+_)}function B(M,_){let U=n.get(M);if(M.version>0&&U.__version!==M.version){K(U,M,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+_)}let ne={[ai]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[ls]:i.MIRRORED_REPEAT},ie={[At]:i.NEAREST,[Fa]:i.NEAREST_MIPMAP_NEAREST,[Ui]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[Ms]:i.LINEAR_MIPMAP_NEAREST,[yn]:i.LINEAR_MIPMAP_LINEAR},he={[dd]:i.NEVER,[vd]:i.ALWAYS,[hd]:i.LESS,[Nl]:i.LEQUAL,[fd]:i.EQUAL,[gd]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function De(M,_){if(_.type===rn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ut||_.magFilter===Ms||_.magFilter===Ui||_.magFilter===yn||_.minFilter===Ut||_.minFilter===Ms||_.minFilter===Ui||_.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,ne[_.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,ne[_.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,ne[_.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ie[_.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ie[_.minFilter]),_.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,he[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===At||_.minFilter!==Ui&&_.minFilter!==yn||_.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function it(M,_){let U=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",R));let X=_.source,Y=h.get(X);Y===void 0&&(Y={},h.set(X,Y));let G=q(_);if(G!==M.__cacheKey){Y[G]===void 0&&(Y[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Y[G].usedTimes++;let Se=Y[M.__cacheKey];Se!==void 0&&(Y[M.__cacheKey].usedTimes--,Se.usedTimes===0&&S(_)),M.__cacheKey=G,M.__webglTexture=Y[G].texture}return U}function at(M,_,U){return Math.floor(Math.floor(M/U)/_)}function Je(M,_,U,X){let G=M.updateRanges;if(G.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,U,X,_.data);else{G.sort((ee,ce)=>ee.start-ce.start);let Se=0;for(let ee=1;ee<G.length;ee++){let ce=G[Se],Ce=G[ee],be=ce.start+ce.count,oe=at(Ce.start,_.width,4),Be=at(ce.start,_.width,4);Ce.start<=be+1&&oe===Be&&at(Ce.start+Ce.count-1,_.width,4)===oe?ce.count=Math.max(ce.count,Ce.start+Ce.count-ce.start):(++Se,G[Se]=Ce)}G.length=Se+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),xe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ee=0,ce=G.length;ee<ce;ee++){let Ce=G[ee],be=Math.floor(Ce.start/4),oe=Math.ceil(Ce.count/4),Be=be%_.width,L=Math.floor(be/_.width),te=oe,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Be,L,te,re,U,X,_.data)}M.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function j(M,_,U){let X=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(X=i.TEXTURE_3D);let Y=it(M,_),G=_.source;t.bindTexture(X,M.__webglTexture,i.TEXTURE0+U);let Se=n.get(G);if(G.version!==Se.__version||Y===!0){t.activeTexture(i.TEXTURE0+U);let se=We.getPrimaries(We.workingColorSpace),ye=_.colorSpace===Jn?null:We.getPrimaries(_.colorSpace),xe=_.colorSpace===Jn||se===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let ee=v(_.image,!1,s.maxTextureSize);ee=Mt(_,ee);let ce=r.convert(_.format,_.colorSpace),Ce=r.convert(_.type),be=E(_.internalFormat,ce,Ce,_.colorSpace,_.isVideoTexture);De(X,_);let oe,Be=_.mipmaps,L=_.isVideoTexture!==!0,te=Se.__version===void 0||Y===!0,re=G.dataReady,fe=A(_,ee);if(_.isDepthTexture)be=x(_.format===As,_.type),te&&(L?t.texStorage2D(i.TEXTURE_2D,1,be,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,be,ee.width,ee.height,0,ce,Ce,null));else if(_.isDataTexture)if(Be.length>0){L&&te&&t.texStorage2D(i.TEXTURE_2D,fe,be,Be[0].width,Be[0].height);for(let Z=0,$=Be.length;Z<$;Z++)oe=Be[Z],L?re&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,oe.width,oe.height,ce,Ce,oe.data):t.texImage2D(i.TEXTURE_2D,Z,be,oe.width,oe.height,0,ce,Ce,oe.data);_.generateMipmaps=!1}else L?(te&&t.texStorage2D(i.TEXTURE_2D,fe,be,ee.width,ee.height),re&&Je(_,ee,ce,Ce)):t.texImage2D(i.TEXTURE_2D,0,be,ee.width,ee.height,0,ce,Ce,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,be,Be[0].width,Be[0].height,ee.depth);for(let Z=0,$=Be.length;Z<$;Z++)if(oe=Be[Z],_.format!==Zt)if(ce!==null)if(L){if(re)if(_.layerUpdates.size>0){let ge=Vl(oe.width,oe.height,_.format,_.type);for(let Le of _.layerUpdates){let st=oe.data.subarray(Le*ge/oe.data.BYTES_PER_ELEMENT,(Le+1)*ge/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,Le,oe.width,oe.height,1,ce,st)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,oe.width,oe.height,ee.depth,ce,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,be,oe.width,oe.height,ee.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,oe.width,oe.height,ee.depth,ce,Ce,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,be,oe.width,oe.height,ee.depth,0,ce,Ce,oe.data)}else{L&&te&&t.texStorage2D(i.TEXTURE_2D,fe,be,Be[0].width,Be[0].height);for(let Z=0,$=Be.length;Z<$;Z++)oe=Be[Z],_.format!==Zt?ce!==null?L?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,oe.width,oe.height,ce,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,be,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?re&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,oe.width,oe.height,ce,Ce,oe.data):t.texImage2D(i.TEXTURE_2D,Z,be,oe.width,oe.height,0,ce,Ce,oe.data)}else if(_.isDataArrayTexture)if(L){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,be,ee.width,ee.height,ee.depth),re)if(_.layerUpdates.size>0){let Z=Vl(ee.width,ee.height,_.format,_.type);for(let $ of _.layerUpdates){let ge=ee.data.subarray($*Z/ee.data.BYTES_PER_ELEMENT,($+1)*Z/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,ce,Ce,ge)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ce,Ce,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,ee.width,ee.height,ee.depth,0,ce,Ce,ee.data);else if(_.isData3DTexture)L?(te&&t.texStorage3D(i.TEXTURE_3D,fe,be,ee.width,ee.height,ee.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ce,Ce,ee.data)):t.texImage3D(i.TEXTURE_3D,0,be,ee.width,ee.height,ee.depth,0,ce,Ce,ee.data);else if(_.isFramebufferTexture){if(te)if(L)t.texStorage2D(i.TEXTURE_2D,fe,be,ee.width,ee.height);else{let Z=ee.width,$=ee.height;for(let ge=0;ge<fe;ge++)t.texImage2D(i.TEXTURE_2D,ge,be,Z,$,0,ce,Ce,null),Z>>=1,$>>=1}}else if(Be.length>0){if(L&&te){let Z=ft(Be[0]);t.texStorage2D(i.TEXTURE_2D,fe,be,Z.width,Z.height)}for(let Z=0,$=Be.length;Z<$;Z++)oe=Be[Z],L?re&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ce,Ce,oe):t.texImage2D(i.TEXTURE_2D,Z,be,ce,Ce,oe);_.generateMipmaps=!1}else if(L){if(te){let Z=ft(ee);t.texStorage2D(i.TEXTURE_2D,fe,be,Z.width,Z.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Ce,ee)}else t.texImage2D(i.TEXTURE_2D,0,be,ce,Ce,ee);m(_)&&f(X),Se.__version=G.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function K(M,_,U){if(_.image.length!==6)return;let X=it(M,_),Y=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+U);let G=n.get(Y);if(Y.version!==G.__version||X===!0){t.activeTexture(i.TEXTURE0+U);let Se=We.getPrimaries(We.workingColorSpace),se=_.colorSpace===Jn?null:We.getPrimaries(_.colorSpace),ye=_.colorSpace===Jn||Se===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let xe=_.isCompressedTexture||_.image[0].isCompressedTexture,ee=_.image[0]&&_.image[0].isDataTexture,ce=[];for(let $=0;$<6;$++)!xe&&!ee?ce[$]=v(_.image[$],!0,s.maxCubemapSize):ce[$]=ee?_.image[$].image:_.image[$],ce[$]=Mt(_,ce[$]);let Ce=ce[0],be=r.convert(_.format,_.colorSpace),oe=r.convert(_.type),Be=E(_.internalFormat,be,oe,_.colorSpace),L=_.isVideoTexture!==!0,te=G.__version===void 0||X===!0,re=Y.dataReady,fe=A(_,Ce);De(i.TEXTURE_CUBE_MAP,_);let Z;if(xe){L&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Be,Ce.width,Ce.height);for(let $=0;$<6;$++){Z=ce[$].mipmaps;for(let ge=0;ge<Z.length;ge++){let Le=Z[ge];_.format!==Zt?be!==null?L?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,0,0,Le.width,Le.height,be,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,Be,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,0,0,Le.width,Le.height,be,oe,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,Be,Le.width,Le.height,0,be,oe,Le.data)}}}else{if(Z=_.mipmaps,L&&te){Z.length>0&&fe++;let $=ft(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Be,$.width,$.height)}for(let $=0;$<6;$++)if(ee){L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ce[$].width,ce[$].height,be,oe,ce[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Be,ce[$].width,ce[$].height,0,be,oe,ce[$].data);for(let ge=0;ge<Z.length;ge++){let st=Z[ge].image[$].image;L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,0,0,st.width,st.height,be,oe,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,Be,st.width,st.height,0,be,oe,st.data)}}else{L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,be,oe,ce[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Be,be,oe,ce[$]);for(let ge=0;ge<Z.length;ge++){let Le=Z[ge];L?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,0,0,be,oe,Le.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,Be,be,oe,Le.image[$])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),G.__version=Y.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function pe(M,_,U,X,Y,G){let Se=r.convert(U.format,U.colorSpace),se=r.convert(U.type),ye=E(U.internalFormat,Se,se,U.colorSpace),xe=n.get(_),ee=n.get(U);if(ee.__renderTarget=_,!xe.__hasExternalTextures){let ce=Math.max(1,_.width>>G),Ce=Math.max(1,_.height>>G);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,G,ye,ce,Ce,_.depth,0,Se,se,null):t.texImage2D(Y,G,ye,ce,Ce,0,Se,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Y,ee.__webglTexture,0,lt(_)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Y,ee.__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(M,_,U){if(i.bindRenderbuffer(i.RENDERBUFFER,M),_.depthBuffer){let X=_.depthTexture,Y=X&&X.isDepthTexture?X.type:null,G=x(_.stencilBuffer,Y),Se=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=lt(_);_e(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,G,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,G,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,G,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,M)}else{let X=_.textures;for(let Y=0;Y<X.length;Y++){let G=X[Y],Se=r.convert(G.format,G.colorSpace),se=r.convert(G.type),ye=E(G.internalFormat,Se,se,G.colorSpace),xe=lt(_);U&&_e(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ye,_.width,_.height):_e(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ye,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ye,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(M,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(_.depthTexture);X.__renderTarget=_,(!X.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),J(_.depthTexture,0);let Y=X.__webglTexture,G=lt(_);if(_.depthTexture.format===cs)_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(_.depthTexture.format===As)_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Xe(M){let _=n.get(M),U=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){let X=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),X){let Y=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,X.removeEventListener("dispose",Y)};X.addEventListener("dispose",Y),_.__depthDisposeCallback=Y}_.__boundDepthTexture=X}if(M.depthTexture&&!_.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let X=M.texture.mipmaps;X&&X.length>0?Me(_.__webglFramebuffer[0],M):Me(_.__webglFramebuffer,M)}else if(U){_.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[X]),_.__webglDepthbuffer[X]===void 0)_.__webglDepthbuffer[X]=i.createRenderbuffer(),ke(_.__webglDepthbuffer[X],M,!1);else{let Y=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,G)}}else{let X=M.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ke(_.__webglDepthbuffer,M,!1);else{let Y=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,G)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(M,_,U){let X=n.get(M);_!==void 0&&pe(X.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Xe(M)}function w(M){let _=M.texture,U=n.get(M),X=n.get(_);M.addEventListener("dispose",k);let Y=M.textures,G=M.isWebGLCubeRenderTarget===!0,Se=Y.length>1;if(Se||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=_.version,a.memory.textures++),G){U.__webglFramebuffer=[];for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer[se]=[];for(let ye=0;ye<_.mipmaps.length;ye++)U.__webglFramebuffer[se][ye]=i.createFramebuffer()}else U.__webglFramebuffer[se]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){U.__webglFramebuffer=[];for(let se=0;se<_.mipmaps.length;se++)U.__webglFramebuffer[se]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(Se)for(let se=0,ye=Y.length;se<ye;se++){let xe=n.get(Y[se]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&_e(M)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let se=0;se<Y.length;se++){let ye=Y[se];U.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[se]);let xe=r.convert(ye.format,ye.colorSpace),ee=r.convert(ye.type),ce=E(ye.internalFormat,xe,ee,ye.colorSpace,M.isXRRenderTarget===!0),Ce=lt(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ce,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,U.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(U.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),De(i.TEXTURE_CUBE_MAP,_);for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)pe(U.__webglFramebuffer[se][ye],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye);else pe(U.__webglFramebuffer[se],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(_)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let se=0,ye=Y.length;se<ye;se++){let xe=Y[se],ee=n.get(xe),ce=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ce=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ee.__webglTexture),De(ce,xe),pe(U.__webglFramebuffer,M,xe,i.COLOR_ATTACHMENT0+se,ce,0),m(xe)&&f(ce)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(se=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,X.__webglTexture),De(se,_),_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)pe(U.__webglFramebuffer[ye],M,_,i.COLOR_ATTACHMENT0,se,ye);else pe(U.__webglFramebuffer,M,_,i.COLOR_ATTACHMENT0,se,0);m(_)&&f(se),t.unbindTexture()}M.depthBuffer&&Xe(M)}function ot(M){let _=M.textures;for(let U=0,X=_.length;U<X;U++){let Y=_[U];if(m(Y)){let G=T(M),Se=n.get(Y).__webglTexture;t.bindTexture(G,Se),f(G),t.unbindTexture()}}}let Ne=[],Pe=[];function ve(M){if(M.samples>0){if(_e(M)===!1){let _=M.textures,U=M.width,X=M.height,Y=i.COLOR_BUFFER_BIT,G=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(M),se=_.length>1;if(se)for(let xe=0;xe<_.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let ye=M.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let xe=0;xe<_.length;xe++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[xe]);let ee=n.get(_[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,U,X,0,0,U,X,Y,i.NEAREST),l===!0&&(Ne.length=0,Pe.length=0,Ne.push(i.COLOR_ATTACHMENT0+xe),M.depthBuffer&&M.resolveDepthBuffer===!1&&(Ne.push(G),Pe.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let xe=0;xe<_.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Se.__webglColorRenderbuffer[xe]);let ee=n.get(_[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let _=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function lt(M){return Math.min(s.maxSamples,M.samples)}function _e(M){let _=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Oe(M){let _=a.render.frame;u.get(M)!==_&&(u.set(M,_),M.update())}function Mt(M,_){let U=M.colorSpace,X=M.format,Y=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||U!==Rt&&U!==Jn&&(We.getTransfer(U)===Ze?(X!==Zt||Y!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),_}function ft(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.setTexture2D=J,this.setTexture2DArray=W,this.setTexture3D=C,this.setTextureCube=B,this.rebindTextures=Pt,this.setupRenderTarget=w,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=_e}function nv(i,e){function t(n,s=Jn){let r,a=We.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wl)return i.BYTE;if(n===Al)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===Ua)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===Ts)return i.HALF_FLOAT;if(n===Pl)return i.ALPHA;if(n===Il)return i.RGB;if(n===Zt)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===za)return i.RED;if(n===Ha)return i.RED_INTEGER;if(n===kl)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===Ga)return i.RGBA_INTEGER;if(n===Mr||n===Er||n===Tr||n===wr)if(a===Ze)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ja||n===Ya)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ja)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ya)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===Za||n===Qa||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eo)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===to)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===no)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===io)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===so)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lo)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===fo||n===po)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ho)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mo||n===go||n===vo||n===_o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends En{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new tc,f={},T=t.getContextAttributes(),E=null,x=null,A=[],R=[],k=new Ae,F=null,S=new vt;S.viewport=new $e;let b=new vt;b.viewport=new $e;let I=[S,b],H=new Ea,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let K=A[j];return K===void 0&&(K=new ms,A[j]=K),K.getTargetRaySpace()},this.getControllerGrip=function(j){let K=A[j];return K===void 0&&(K=new ms,A[j]=K),K.getGripSpace()},this.getHand=function(j){let K=A[j];return K===void 0&&(K=new ms,A[j]=K),K.getHandSpace()};function J(j){let K=R.indexOf(j.inputSource);if(K===-1)return;let pe=A[K];pe!==void 0&&(pe.update(j.inputSource,j.frame,c||a),pe.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",C);for(let j=0;j<A.length;j++){let K=R[j];K!==null&&(R[j]=null,A[j].disconnect(K))}V=null,q=null,m.reset();for(let j in f)delete f[j];e.setRenderTarget(E),p=null,h=null,d=null,s=null,x=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",C),T.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(k),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ke=null,Me=null;T.depth&&(Me=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=T.stencil?As:cs,ke=T.stencil?ws:hi);let Xe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Xe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Tn(h.textureWidth,h.textureHeight,{format:Zt,type:xn,depthTexture:new or(h.textureWidth,h.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let pe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Tn(p.framebufferWidth,p.framebufferHeight,{format:Zt,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(j){for(let K=0;K<j.removed.length;K++){let pe=j.removed[K],ke=R.indexOf(pe);ke>=0&&(R[ke]=null,A[ke].disconnect(pe))}for(let K=0;K<j.added.length;K++){let pe=j.added[K],ke=R.indexOf(pe);if(ke===-1){for(let Xe=0;Xe<A.length;Xe++)if(Xe>=R.length){R.push(pe),ke=Xe;break}else if(R[Xe]===null){R[Xe]=pe,ke=Xe;break}if(ke===-1)break}let Me=A[ke];Me&&Me.connect(pe)}}let B=new P,ne=new P;function ie(j,K,pe){B.setFromMatrixPosition(K.matrixWorld),ne.setFromMatrixPosition(pe.matrixWorld);let ke=B.distanceTo(ne),Me=K.projectionMatrix.elements,Xe=pe.projectionMatrix.elements,Pt=Me[14]/(Me[10]-1),w=Me[14]/(Me[10]+1),ot=(Me[9]+1)/Me[5],Ne=(Me[9]-1)/Me[5],Pe=(Me[8]-1)/Me[0],ve=(Xe[8]+1)/Xe[0],lt=Pt*Pe,_e=Pt*ve,Oe=ke/(-Pe+ve),Mt=Oe*-Pe;if(K.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Mt),j.translateZ(Oe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Me[10]===-1)j.projectionMatrix.copy(K.projectionMatrix),j.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ft=Pt+Oe,M=w+Oe,_=lt-Mt,U=_e+(ke-Mt),X=ot*w/M*ft,Y=Ne*w/M*ft;j.projectionMatrix.makePerspective(_,U,X,Y,ft,M),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function he(j,K){K===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(K.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let K=j.near,pe=j.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),H.near=b.near=S.near=K,H.far=b.far=S.far=pe,(V!==H.near||q!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),V=H.near,q=H.far),H.layers.mask=j.layers.mask|6,S.layers.mask=H.layers.mask&3,b.layers.mask=H.layers.mask&5;let ke=j.parent,Me=H.cameras;he(H,ke);for(let Xe=0;Xe<Me.length;Xe++)he(Me[Xe],ke);Me.length===2?ie(H,S,b):H.projectionMatrix.copy(S.projectionMatrix),De(j,H,ke)};function De(j,K,pe){pe===null?j.matrix.copy(K.matrixWorld):(j.matrix.copy(pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(K.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(K.projectionMatrix),j.projectionMatrixInverse.copy(K.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ai*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(j){return f[j]};let it=null;function at(j,K){if(u=K.getViewerPose(c||a),g=K,u!==null){let pe=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ke=!1;pe.length!==H.cameras.length&&(H.cameras.length=0,ke=!0);for(let w=0;w<pe.length;w++){let ot=pe[w],Ne=null;if(p!==null)Ne=p.getViewport(ot);else{let ve=d.getViewSubImage(h,ot);Ne=ve.viewport,w===0&&(e.setRenderTargetTextures(x,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(x))}let Pe=I[w];Pe===void 0&&(Pe=new vt,Pe.layers.enable(w),Pe.viewport=new $e,I[w]=Pe),Pe.matrix.fromArray(ot.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(ot.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),w===0&&(H.matrix.copy(Pe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ke===!0&&H.cameras.push(Pe)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let w=d.getDepthInformation(pe[0]);w&&w.isValid&&w.texture&&m.init(w,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let w=0;w<pe.length;w++){let ot=pe[w].camera;if(ot){let Ne=f[ot];Ne||(Ne=new lr,f[ot]=Ne);let Pe=d.getCameraImage(ot);Ne.sourceTexture=Pe}}}}for(let pe=0;pe<A.length;pe++){let ke=R[pe],Me=A[pe];ke!==null&&Me!==void 0&&Me.update(ke,K,c||a)}it&&it(j,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Je=new jd;Je.setAnimationLoop(at),this.setAnimationLoop=function(j){it=j},this.dispose=function(){}}},zi=new gn,rv=new Fe;function av(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ol(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,E,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,T,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ht&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ht&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=e.get(f),E=T.envMap,x=T.envMapRotation;E&&(m.envMap.value=E,zi.copy(x),zi.x*=-1,zi.y*=-1,zi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),m.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(zi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=E*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ht&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let T=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,E){let x=E.program;n.uniformBlockBinding(T,x)}function c(T,E){let x=s[T.id];x===void 0&&(g(T),x=u(T),s[T.id]=x,T.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(T,A);let R=e.render.frame;r[T.id]!==R&&(h(T),r[T.id]=R)}function u(T){let E=d();T.__bindingPointIndex=E;let x=i.createBuffer(),A=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,x),x}function d(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(T){let E=s[T.id],x=T.uniforms,A=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,k=x.length;R<k;R++){let F=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,b=F.length;S<b;S++){let I=F[S];if(p(I,R,S,A)===!0){let H=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],q=0;for(let J=0;J<V.length;J++){let W=V[J],C=v(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,H+q,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,q),q+=C.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,E,x,A){let R=T.value,k=E+"_"+x;if(A[k]===void 0)return typeof R=="number"||typeof R=="boolean"?A[k]=R:A[k]=R.clone(),!0;{let F=A[k];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return A[k]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function g(T){let E=T.uniforms,x=0,A=16;for(let k=0,F=E.length;k<F;k++){let S=Array.isArray(E[k])?E[k]:[E[k]];for(let b=0,I=S.length;b<I;b++){let H=S[b],V=Array.isArray(H.value)?H.value:[H.value];for(let q=0,J=V.length;q<J;q++){let W=V[q],C=v(W),B=x%A,ne=B%C.boundary,ie=B+ne;x+=ne,ie!==0&&A-ie<C.storage&&(x+=A-ie),H.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=C.storage}}}let R=x%A;return R>0&&(x+=A-R),T.__size=x,T.__cache={},this}function v(T){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function m(T){let E=T.target;E.removeEventListener("dispose",m);let x=a.indexOf(E.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Mo=class{constructor(e={}){let{canvas:t=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,T=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=_t;let R=0,k=0,F=null,S=-1,b=null,I=new $e,H=new $e,V=null,q=new Te(0),J=0,W=t.width,C=t.height,B=1,ne=null,ie=null,he=new $e(0,0,W,C),De=new $e(0,0,W,C),it=!1,at=new ys,Je=!1,j=!1,K=new Fe,pe=new P,ke=new $e,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Pt(){return F===null?B:1}let w=n;function ot(y,D){return t.getContext(y,D)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",Z,!1),w===null){let D="webgl2";if(w=ot(D,y),w===null)throw ot(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ne,Pe,ve,lt,_e,Oe,Mt,ft,M,_,U,X,Y,G,Se,se,ye,xe,ee,ce,Ce,be,oe,Be;function L(){Ne=new Tg(w),Ne.init(),be=new nv(w,Ne),Pe=new _g(w,Ne,e,be),ve=new ev(w,Ne),Pe.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),lt=new Rg(w),_e=new H0,Oe=new tv(w,Ne,ve,_e,Pe,be,lt),Mt=new xg(x),ft=new Eg(x),M=new Df(w),oe=new gg(w,M),_=new wg(w,M,lt,oe),U=new Pg(w,_,M,lt),ee=new Cg(w,Pe,Oe),se=new yg(_e),X=new z0(x,Mt,ft,Ne,Pe,oe,se),Y=new av(x,_e),G=new G0,Se=new J0(Ne),xe=new mg(x,Mt,ft,ve,U,p,l),ye=new Z0(x,U,Pe),Be=new ov(w,lt,Pe,ve),ce=new vg(w,Ne,lt),Ce=new Ag(w,Ne,lt),lt.programs=X.programs,x.capabilities=Pe,x.extensions=Ne,x.properties=_e,x.renderLists=G,x.shadowMap=ye,x.state=ve,x.info=lt}L();let te=new nc(x,w);this.xr=te,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let y=Ne.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ne.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(y){y!==void 0&&(B=y,this.setSize(W,C,!1))},this.getSize=function(y){return y.set(W,C)},this.setSize=function(y,D,O=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=y,C=D,t.width=Math.floor(y*B),t.height=Math.floor(D*B),O===!0&&(t.style.width=y+"px",t.style.height=D+"px"),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(W*B,C*B).floor()},this.setDrawingBufferSize=function(y,D,O){W=y,C=D,B=O,t.width=Math.floor(y*O),t.height=Math.floor(D*O),this.setViewport(0,0,y,D)},this.getCurrentViewport=function(y){return y.copy(I)},this.getViewport=function(y){return y.copy(he)},this.setViewport=function(y,D,O,z){y.isVector4?he.set(y.x,y.y,y.z,y.w):he.set(y,D,O,z),ve.viewport(I.copy(he).multiplyScalar(B).round())},this.getScissor=function(y){return y.copy(De)},this.setScissor=function(y,D,O,z){y.isVector4?De.set(y.x,y.y,y.z,y.w):De.set(y,D,O,z),ve.scissor(H.copy(De).multiplyScalar(B).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(y){ve.setScissorTest(it=y)},this.setOpaqueSort=function(y){ne=y},this.setTransparentSort=function(y){ie=y},this.getClearColor=function(y){return y.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,O=!0){let z=0;if(y){let N=!1;if(F!==null){let Q=F.texture.format;N=Q===Ga||Q===Va||Q===Ha}if(N){let Q=F.texture.type,le=Q===xn||Q===hi||Q===Es||Q===ws||Q===Ba||Q===Oa,me=xe.getClearColor(),de=xe.getClearAlpha(),Re=me.r,Ie=me.g,Ee=me.b;le?(g[0]=Re,g[1]=Ie,g[2]=Ee,g[3]=de,w.clearBufferuiv(w.COLOR,0,g)):(v[0]=Re,v[1]=Ie,v[2]=Ee,v[3]=de,w.clearBufferiv(w.COLOR,0,v))}else z|=w.COLOR_BUFFER_BIT}D&&(z|=w.DEPTH_BUFFER_BIT),O&&(z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),xe.dispose(),G.dispose(),Se.dispose(),_e.dispose(),Mt.dispose(),ft.dispose(),U.dispose(),oe.dispose(),Be.dispose(),X.dispose(),te.dispose(),te.removeEventListener("sessionstart",bn),te.removeEventListener("sessionend",Vc),gi.stop()};function re(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let y=lt.autoReset,D=ye.enabled,O=ye.autoUpdate,z=ye.needsUpdate,N=ye.type;L(),lt.autoReset=y,ye.enabled=D,ye.autoUpdate=O,ye.needsUpdate=z,ye.type=N}function Z(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function $(y){let D=y.target;D.removeEventListener("dispose",$),ge(D)}function ge(y){Le(y),_e.remove(y)}function Le(y){let D=_e.get(y).programs;D!==void 0&&(D.forEach(function(O){X.releaseProgram(O)}),y.isShaderMaterial&&X.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,O,z,N,Q){D===null&&(D=Me);let le=N.isMesh&&N.matrixWorld.determinant()<0,me=Ah(y,D,O,z,N);ve.setMaterial(z,le);let de=O.index,Re=1;if(z.wireframe===!0){if(de=_.getWireframeAttribute(O),de===void 0)return;Re=2}let Ie=O.drawRange,Ee=O.attributes.position,Ge=Ie.start*Re,Qe=(Ie.start+Ie.count)*Re;Q!==null&&(Ge=Math.max(Ge,Q.start*Re),Qe=Math.min(Qe,(Q.start+Q.count)*Re)),de!==null?(Ge=Math.max(Ge,0),Qe=Math.min(Qe,de.count)):Ee!=null&&(Ge=Math.max(Ge,0),Qe=Math.min(Qe,Ee.count));let ht=Qe-Ge;if(ht<0||ht===1/0)return;oe.setup(N,z,me,O,de);let rt,tt=ce;if(de!==null&&(rt=M.get(de),tt=Ce,tt.setIndex(rt)),N.isMesh)z.wireframe===!0?(ve.setLineWidth(z.wireframeLinewidth*Pt()),tt.setMode(w.LINES)):tt.setMode(w.TRIANGLES);else if(N.isLine){let we=z.linewidth;we===void 0&&(we=1),ve.setLineWidth(we*Pt()),N.isLineSegments?tt.setMode(w.LINES):N.isLineLoop?tt.setMode(w.LINE_LOOP):tt.setMode(w.LINE_STRIP)}else N.isPoints?tt.setMode(w.POINTS):N.isSprite&&tt.setMode(w.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))tt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let we=N._multiDrawStarts,ut=N._multiDrawCounts,je=N._multiDrawCount,$t=de?M.get(de).bytesPerElement:1,qi=_e.get(z).currentProgram.getUniforms();for(let Jt=0;Jt<je;Jt++)qi.setValue(w,"_gl_DrawID",Jt),tt.render(we[Jt]/$t,ut[Jt])}else if(N.isInstancedMesh)tt.renderInstances(Ge,ht,N.count);else if(O.isInstancedBufferGeometry){let we=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ut=Math.min(O.instanceCount,we);tt.renderInstances(Ge,ht,ut)}else tt.render(Ge,ht)};function st(y,D,O){y.transparent===!0&&y.side===sn&&y.forceSinglePass===!1?(y.side=Ht,y.needsUpdate=!0,Nr(y,D,O),y.side=mn,y.needsUpdate=!0,Nr(y,D,O),y.side=sn):Nr(y,D,O)}this.compile=function(y,D,O=null){O===null&&(O=y),f=Se.get(O),f.init(D),E.push(f),O.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),y!==O&&y.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let z=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let Q=N.material;if(Q)if(Array.isArray(Q))for(let le=0;le<Q.length;le++){let me=Q[le];st(me,O,N),z.add(me)}else st(Q,O,N),z.add(Q)}),f=E.pop(),z},this.compileAsync=function(y,D,O=null){let z=this.compile(y,D,O);return new Promise(N=>{function Q(){if(z.forEach(function(le){_e.get(le).currentProgram.isReady()&&z.delete(le)}),z.size===0){N(y);return}setTimeout(Q,10)}Ne.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Ye=null;function Nn(y){Ye&&Ye(y)}function bn(){gi.stop()}function Vc(){gi.start()}let gi=new jd;gi.setAnimationLoop(Nn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(y){Ye=y,te.setAnimationLoop(y),y===null?gi.stop():gi.start()},te.addEventListener("sessionstart",bn),te.addEventListener("sessionend",Vc),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(D),D=te.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,D,F),f=Se.get(y,E.length),f.init(D),E.push(f),K.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),at.setFromProjectionMatrix(K,hn,D.reversedDepth),j=this.localClippingEnabled,Je=se.init(this.clippingPlanes,j),m=G.get(y,T.length),m.init(),T.push(m),te.enabled===!0&&te.isPresenting===!0){let Q=x.xr.getDepthSensingMesh();Q!==null&&ko(Q,D,-1/0,x.sortObjects)}ko(y,D,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,ie),Xe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Xe&&xe.addToRenderList(m,y),this.info.render.frame++,Je===!0&&se.beginShadows();let O=f.state.shadowsArray;ye.render(O,y,D),Je===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,N=m.transmissive;if(f.setupLights(),D.isArrayCamera){let Q=D.cameras;if(N.length>0)for(let le=0,me=Q.length;le<me;le++){let de=Q[le];Wc(z,N,y,de)}Xe&&xe.render(y);for(let le=0,me=Q.length;le<me;le++){let de=Q[le];Gc(m,y,de,de.viewport)}}else N.length>0&&Wc(z,N,y,D),Xe&&xe.render(y),Gc(m,y,D);F!==null&&k===0&&(Oe.updateMultisampleRenderTarget(F),Oe.updateRenderTargetMipmap(F)),y.isScene===!0&&y.onAfterRender(x,y,D),oe.resetDefaultState(),S=-1,b=null,E.pop(),E.length>0?(f=E[E.length-1],Je===!0&&se.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function ko(y,D,O,z){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)O=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||at.intersectsSprite(y)){z&&ke.setFromMatrixPosition(y.matrixWorld).applyMatrix4(K);let le=U.update(y),me=y.material;me.visible&&m.push(y,le,me,O,ke.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||at.intersectsObject(y))){let le=U.update(y),me=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ke.copy(y.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),ke.copy(le.boundingSphere.center)),ke.applyMatrix4(y.matrixWorld).applyMatrix4(K)),Array.isArray(me)){let de=le.groups;for(let Re=0,Ie=de.length;Re<Ie;Re++){let Ee=de[Re],Ge=me[Ee.materialIndex];Ge&&Ge.visible&&m.push(y,le,Ge,O,ke.z,Ee)}}else me.visible&&m.push(y,le,me,O,ke.z,null)}}let Q=y.children;for(let le=0,me=Q.length;le<me;le++)ko(Q[le],D,O,z)}function Gc(y,D,O,z){let N=y.opaque,Q=y.transmissive,le=y.transparent;f.setupLightsView(O),Je===!0&&se.setGlobalState(x.clippingPlanes,O),z&&ve.viewport(I.copy(z)),N.length>0&&Dr(N,D,O),Q.length>0&&Dr(Q,D,O),le.length>0&&Dr(le,D,O),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Wc(y,D,O,z){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new Tn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Ts:xn,minFilter:yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let Q=f.state.transmissionRenderTarget[z.id],le=z.viewport||I;Q.setSize(le.z*x.transmissionResolutionScale,le.w*x.transmissionResolutionScale);let me=x.getRenderTarget(),de=x.getActiveCubeFace(),Re=x.getActiveMipmapLevel();x.setRenderTarget(Q),x.getClearColor(q),J=x.getClearAlpha(),J<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&xe.render(O);let Ie=x.toneMapping;x.toneMapping=$n;let Ee=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),Je===!0&&se.setGlobalState(x.clippingPlanes,z),Dr(y,O,z),Oe.updateMultisampleRenderTarget(Q),Oe.updateRenderTargetMipmap(Q),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Qe=0,ht=D.length;Qe<ht;Qe++){let rt=D[Qe],tt=rt.object,we=rt.geometry,ut=rt.material,je=rt.group;if(ut.side===sn&&tt.layers.test(z.layers)){let $t=ut.side;ut.side=Ht,ut.needsUpdate=!0,Xc(tt,O,z,we,ut,je),ut.side=$t,ut.needsUpdate=!0,Ge=!0}}Ge===!0&&(Oe.updateMultisampleRenderTarget(Q),Oe.updateRenderTargetMipmap(Q))}x.setRenderTarget(me,de,Re),x.setClearColor(q,J),Ee!==void 0&&(z.viewport=Ee),x.toneMapping=Ie}function Dr(y,D,O){let z=D.isScene===!0?D.overrideMaterial:null;for(let N=0,Q=y.length;N<Q;N++){let le=y[N],me=le.object,de=le.geometry,Re=le.group,Ie=le.material;Ie.allowOverride===!0&&z!==null&&(Ie=z),me.layers.test(O.layers)&&Xc(me,D,O,de,Ie,Re)}}function Xc(y,D,O,z,N,Q){y.onBeforeRender(x,D,O,z,N,Q),y.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(x,D,O,z,y,Q),N.transparent===!0&&N.side===sn&&N.forceSinglePass===!1?(N.side=Ht,N.needsUpdate=!0,x.renderBufferDirect(O,D,z,N,y,Q),N.side=mn,N.needsUpdate=!0,x.renderBufferDirect(O,D,z,N,y,Q),N.side=sn):x.renderBufferDirect(O,D,z,N,y,Q),y.onAfterRender(x,D,O,z,N,Q)}function Nr(y,D,O){D.isScene!==!0&&(D=Me);let z=_e.get(y),N=f.state.lights,Q=f.state.shadowsArray,le=N.state.version,me=X.getParameters(y,N.state,Q,D,O),de=X.getProgramCacheKey(me),Re=z.programs;z.environment=y.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(y.isMeshStandardMaterial?ft:Mt).get(y.envMap||z.environment),z.envMapRotation=z.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Re===void 0&&(y.addEventListener("dispose",$),Re=new Map,z.programs=Re);let Ie=Re.get(de);if(Ie!==void 0){if(z.currentProgram===Ie&&z.lightsStateVersion===le)return jc(y,me),Ie}else me.uniforms=X.getUniforms(y),y.onBeforeCompile(me,x),Ie=X.acquireProgram(me,de),Re.set(de,Ie),z.uniforms=me.uniforms;let Ee=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ee.clippingPlanes=se.uniform),jc(y,me),z.needsLights=Ch(y),z.lightsStateVersion=le,z.needsLights&&(Ee.ambientLightColor.value=N.state.ambient,Ee.lightProbe.value=N.state.probe,Ee.directionalLights.value=N.state.directional,Ee.directionalLightShadows.value=N.state.directionalShadow,Ee.spotLights.value=N.state.spot,Ee.spotLightShadows.value=N.state.spotShadow,Ee.rectAreaLights.value=N.state.rectArea,Ee.ltc_1.value=N.state.rectAreaLTC1,Ee.ltc_2.value=N.state.rectAreaLTC2,Ee.pointLights.value=N.state.point,Ee.pointLightShadows.value=N.state.pointShadow,Ee.hemisphereLights.value=N.state.hemi,Ee.directionalShadowMap.value=N.state.directionalShadowMap,Ee.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ee.spotShadowMap.value=N.state.spotShadowMap,Ee.spotLightMatrix.value=N.state.spotLightMatrix,Ee.spotLightMap.value=N.state.spotLightMap,Ee.pointShadowMap.value=N.state.pointShadowMap,Ee.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Ie,z.uniformsList=null,Ie}function qc(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Is.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function jc(y,D){let O=_e.get(y);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function Ah(y,D,O,z,N){D.isScene!==!0&&(D=Me),Oe.resetTextureUnits();let Q=D.fog,le=z.isMeshStandardMaterial?D.environment:null,me=F===null?x.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Rt,de=(z.isMeshStandardMaterial?ft:Mt).get(z.envMap||le),Re=z.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ie=!!O.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ee=!!O.morphAttributes.position,Ge=!!O.morphAttributes.normal,Qe=!!O.morphAttributes.color,ht=$n;z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ht=x.toneMapping);let rt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,tt=rt!==void 0?rt.length:0,we=_e.get(z),ut=f.state.lights;if(Je===!0&&(j===!0||y!==b)){let Nt=y===b&&z.id===S;se.setState(z,y,Nt)}let je=!1;z.version===we.__version?(we.needsLights&&we.lightsStateVersion!==ut.state.version||we.outputColorSpace!==me||N.isBatchedMesh&&we.batching===!1||!N.isBatchedMesh&&we.batching===!0||N.isBatchedMesh&&we.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&we.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&we.instancing===!1||!N.isInstancedMesh&&we.instancing===!0||N.isSkinnedMesh&&we.skinning===!1||!N.isSkinnedMesh&&we.skinning===!0||N.isInstancedMesh&&we.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&we.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&we.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&we.instancingMorph===!1&&N.morphTexture!==null||we.envMap!==de||z.fog===!0&&we.fog!==Q||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==se.numPlanes||we.numIntersection!==se.numIntersection)||we.vertexAlphas!==Re||we.vertexTangents!==Ie||we.morphTargets!==Ee||we.morphNormals!==Ge||we.morphColors!==Qe||we.toneMapping!==ht||we.morphTargetsCount!==tt)&&(je=!0):(je=!0,we.__version=z.version);let $t=we.currentProgram;je===!0&&($t=Nr(z,D,N));let qi=!1,Jt=!1,Fs=!1,dt=$t.getUniforms(),Qt=we.uniforms;if(ve.useProgram($t.program)&&(qi=!0,Jt=!0,Fs=!0),z.id!==S&&(S=z.id,Jt=!0),qi||b!==y){ve.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),dt.setValue(w,"projectionMatrix",y.projectionMatrix),dt.setValue(w,"viewMatrix",y.matrixWorldInverse);let Gt=dt.map.cameraPosition;Gt!==void 0&&Gt.setValue(w,pe.setFromMatrixPosition(y.matrixWorld)),Pe.logarithmicDepthBuffer&&dt.setValue(w,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&dt.setValue(w,"isOrthographic",y.isOrthographicCamera===!0),b!==y&&(b=y,Jt=!0,Fs=!0)}if(N.isSkinnedMesh){dt.setOptional(w,N,"bindMatrix"),dt.setOptional(w,N,"bindMatrixInverse");let Nt=N.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),dt.setValue(w,"boneTexture",Nt.boneTexture,Oe))}N.isBatchedMesh&&(dt.setOptional(w,N,"batchingTexture"),dt.setValue(w,"batchingTexture",N._matricesTexture,Oe),dt.setOptional(w,N,"batchingIdTexture"),dt.setValue(w,"batchingIdTexture",N._indirectTexture,Oe),dt.setOptional(w,N,"batchingColorTexture"),N._colorsTexture!==null&&dt.setValue(w,"batchingColorTexture",N._colorsTexture,Oe));let en=O.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&ee.update(N,O,$t),(Jt||we.receiveShadow!==N.receiveShadow)&&(we.receiveShadow=N.receiveShadow,dt.setValue(w,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Qt.envMap.value=de,Qt.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(Qt.envMapIntensity.value=D.environmentIntensity),Jt&&(dt.setValue(w,"toneMappingExposure",x.toneMappingExposure),we.needsLights&&Rh(Qt,Fs),Q&&z.fog===!0&&Y.refreshFogUniforms(Qt,Q),Y.refreshMaterialUniforms(Qt,z,B,C,f.state.transmissionRenderTarget[y.id]),Is.upload(w,qc(we),Qt,Oe)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Is.upload(w,qc(we),Qt,Oe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&dt.setValue(w,"center",N.center),dt.setValue(w,"modelViewMatrix",N.modelViewMatrix),dt.setValue(w,"normalMatrix",N.normalMatrix),dt.setValue(w,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Nt=z.uniformsGroups;for(let Gt=0,Lo=Nt.length;Gt<Lo;Gt++){let vi=Nt[Gt];Be.update(vi,$t),Be.bind(vi,$t)}}return $t}function Rh(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function Ch(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(y,D,O){let z=_e.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),_e.get(y.texture).__webglTexture=D,_e.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:O,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let O=_e.get(y);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0};let Ph=w.createFramebuffer();this.setRenderTarget=function(y,D=0,O=0){F=y,R=D,k=O;let z=!0,N=null,Q=!1,le=!1;if(y){let de=_e.get(y);if(de.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(w.FRAMEBUFFER,null),z=!1;else if(de.__webglFramebuffer===void 0)Oe.setupRenderTarget(y);else if(de.__hasExternalTextures)Oe.rebindTextures(y,_e.get(y.texture).__webglTexture,_e.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ee=y.depthTexture;if(de.__boundDepthTexture!==Ee){if(Ee!==null&&_e.has(Ee)&&(y.width!==Ee.image.width||y.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(y)}}let Re=y.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(le=!0);let Ie=_e.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ie[D])?N=Ie[D][O]:N=Ie[D],Q=!0):y.samples>0&&Oe.useMultisampledRTT(y)===!1?N=_e.get(y).__webglMultisampledFramebuffer:Array.isArray(Ie)?N=Ie[O]:N=Ie,I.copy(y.viewport),H.copy(y.scissor),V=y.scissorTest}else I.copy(he).multiplyScalar(B).floor(),H.copy(De).multiplyScalar(B).floor(),V=it;if(O!==0&&(N=Ph),ve.bindFramebuffer(w.FRAMEBUFFER,N)&&z&&ve.drawBuffers(y,N),ve.viewport(I),ve.scissor(H),ve.setScissorTest(V),Q){let de=_e.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+D,de.__webglTexture,O)}else if(le){let de=D;for(let Re=0;Re<y.textures.length;Re++){let Ie=_e.get(y.textures[Re]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Re,Ie.__webglTexture,O,de)}}else if(y!==null&&O!==0){let de=_e.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,de.__webglTexture,O)}S=-1},this.readRenderTargetPixels=function(y,D,O,z,N,Q,le,me=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=_e.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&le!==void 0&&(de=de[le]),de){ve.bindFramebuffer(w.FRAMEBUFFER,de);try{let Re=y.textures[me],Ie=Re.format,Ee=Re.type;if(!Pe.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-z&&O>=0&&O<=y.height-N&&(y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+me),w.readPixels(D,O,z,N,be.convert(Ie),be.convert(Ee),Q))}finally{let Re=F!==null?_e.get(F).__webglFramebuffer:null;ve.bindFramebuffer(w.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(y,D,O,z,N,Q,le,me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=_e.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&le!==void 0&&(de=de[le]),de)if(D>=0&&D<=y.width-z&&O>=0&&O<=y.height-N){ve.bindFramebuffer(w.FRAMEBUFFER,de);let Re=y.textures[me],Ie=Re.format,Ee=Re.type;if(!Pe.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Ge),w.bufferData(w.PIXEL_PACK_BUFFER,Q.byteLength,w.STREAM_READ),y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+me),w.readPixels(D,O,z,N,be.convert(Ie),be.convert(Ee),0);let Qe=F!==null?_e.get(F).__webglFramebuffer:null;ve.bindFramebuffer(w.FRAMEBUFFER,Qe);let ht=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await yd(w,ht,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Ge),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Q),w.deleteBuffer(Ge),w.deleteSync(ht),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,O=0){let z=Math.pow(2,-O),N=Math.floor(y.image.width*z),Q=Math.floor(y.image.height*z),le=D!==null?D.x:0,me=D!==null?D.y:0;Oe.setTexture2D(y,0),w.copyTexSubImage2D(w.TEXTURE_2D,O,0,0,le,me,N,Q),ve.unbindTexture()};let Ih=w.createFramebuffer(),kh=w.createFramebuffer();this.copyTextureToTexture=function(y,D,O=null,z=null,N=0,Q=null){Q===null&&(N!==0?(ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=N,N=0):Q=0);let le,me,de,Re,Ie,Ee,Ge,Qe,ht,rt=y.isCompressedTexture?y.mipmaps[Q]:y.image;if(O!==null)le=O.max.x-O.min.x,me=O.max.y-O.min.y,de=O.isBox3?O.max.z-O.min.z:1,Re=O.min.x,Ie=O.min.y,Ee=O.isBox3?O.min.z:0;else{let en=Math.pow(2,-N);le=Math.floor(rt.width*en),me=Math.floor(rt.height*en),y.isDataArrayTexture?de=rt.depth:y.isData3DTexture?de=Math.floor(rt.depth*en):de=1,Re=0,Ie=0,Ee=0}z!==null?(Ge=z.x,Qe=z.y,ht=z.z):(Ge=0,Qe=0,ht=0);let tt=be.convert(D.format),we=be.convert(D.type),ut;D.isData3DTexture?(Oe.setTexture3D(D,0),ut=w.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Oe.setTexture2DArray(D,0),ut=w.TEXTURE_2D_ARRAY):(Oe.setTexture2D(D,0),ut=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,D.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,D.unpackAlignment);let je=w.getParameter(w.UNPACK_ROW_LENGTH),$t=w.getParameter(w.UNPACK_IMAGE_HEIGHT),qi=w.getParameter(w.UNPACK_SKIP_PIXELS),Jt=w.getParameter(w.UNPACK_SKIP_ROWS),Fs=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,rt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,rt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Re),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ie),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ee);let dt=y.isDataArrayTexture||y.isData3DTexture,Qt=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let en=_e.get(y),Nt=_e.get(D),Gt=_e.get(en.__renderTarget),Lo=_e.get(Nt.__renderTarget);ve.bindFramebuffer(w.READ_FRAMEBUFFER,Gt.__webglFramebuffer),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,Lo.__webglFramebuffer);for(let vi=0;vi<de;vi++)dt&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_e.get(y).__webglTexture,N,Ee+vi),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_e.get(D).__webglTexture,Q,ht+vi)),w.blitFramebuffer(Re,Ie,le,me,Ge,Qe,le,me,w.DEPTH_BUFFER_BIT,w.NEAREST);ve.bindFramebuffer(w.READ_FRAMEBUFFER,null),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||_e.has(y)){let en=_e.get(y),Nt=_e.get(D);ve.bindFramebuffer(w.READ_FRAMEBUFFER,Ih),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,kh);for(let Gt=0;Gt<de;Gt++)dt?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,en.__webglTexture,N,Ee+Gt):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,en.__webglTexture,N),Qt?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Nt.__webglTexture,Q,ht+Gt):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Nt.__webglTexture,Q),N!==0?w.blitFramebuffer(Re,Ie,le,me,Ge,Qe,le,me,w.COLOR_BUFFER_BIT,w.NEAREST):Qt?w.copyTexSubImage3D(ut,Q,Ge,Qe,ht+Gt,Re,Ie,le,me):w.copyTexSubImage2D(ut,Q,Ge,Qe,Re,Ie,le,me);ve.bindFramebuffer(w.READ_FRAMEBUFFER,null),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Qt?y.isDataTexture||y.isData3DTexture?w.texSubImage3D(ut,Q,Ge,Qe,ht,le,me,de,tt,we,rt.data):D.isCompressedArrayTexture?w.compressedTexSubImage3D(ut,Q,Ge,Qe,ht,le,me,de,tt,rt.data):w.texSubImage3D(ut,Q,Ge,Qe,ht,le,me,de,tt,we,rt):y.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Q,Ge,Qe,le,me,tt,we,rt.data):y.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Q,Ge,Qe,rt.width,rt.height,tt,rt.data):w.texSubImage2D(w.TEXTURE_2D,Q,Ge,Qe,le,me,tt,we,rt);w.pixelStorei(w.UNPACK_ROW_LENGTH,je),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,$t),w.pixelStorei(w.UNPACK_SKIP_PIXELS,qi),w.pixelStorei(w.UNPACK_SKIP_ROWS,Jt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Fs),Q===0&&D.generateMipmaps&&w.generateMipmap(ut),ve.unbindTexture()},this.initRenderTarget=function(y){_e.get(y).__webglFramebuffer===void 0&&Oe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Oe.setTextureCube(y,0):y.isData3DTexture?Oe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Oe.setTexture2DArray(y,0):Oe.setTexture2D(y,0),ve.unbindTexture()},this.resetState=function(){R=0,k=0,F=null,ve.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};function sc(i,e){if(e===Ll)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Rs||e===Ar){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Rs)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var To=class extends Pn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dc(t)}),this.register(function(t){return new hc(t)}),this.register(function(t){return new bc(t)}),this.register(function(t){return new Sc(t)}),this.register(function(t){return new Mc(t)}),this.register(function(t){return new pc(t)}),this.register(function(t){return new mc(t)}),this.register(function(t){return new gc(t)}),this.register(function(t){return new vc(t)}),this.register(function(t){return new uc(t)}),this.register(function(t){return new _c(t)}),this.register(function(t){return new fc(t)}),this.register(function(t){return new xc(t)}),this.register(function(t){return new yc(t)}),this.register(function(t){return new lc(t)}),this.register(function(t){return new Ec(t)}),this.register(function(t){return new Tc(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=qn.extractUrlBase(e);a=qn.resolveURL(c,this.path)}else a=qn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ss(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===nh){try{a[Ve.KHR_BINARY_GLTF]=new wc(e)}catch(d){s&&s(d);return}r=JSON.parse(a[Ve.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Lc(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case Ve.KHR_MATERIALS_UNLIT:a[d]=new cc;break;case Ve.KHR_DRACO_MESH_COMPRESSION:a[d]=new Ac(r,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:a[d]=new Rc;break;case Ve.KHR_MESH_QUANTIZATION:a[d]=new Cc;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function lv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},lc=class{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Te(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Rt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Di(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new gr(u),c.distance=d;break;case"spot":c=new mr(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ln(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},cc=class{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return vn}extendParams(e,t,n){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Rt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,_t))}return Promise.all(s)}},uc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},dc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(o,o)}return Promise.all(r)}},hc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},fc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},pc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Rt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,_t)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},mc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},gc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(o[0],o[1],o[2],Rt),Promise.all(r)}},vc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},_c=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(o[0],o[1],o[2],Rt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,_t)),Promise.all(r)}},yc=class{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},xc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},bc=class{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Sc=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Mc=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ec=class{constructor(e){this.name=Ve.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(p),u,d,h,s.mode,s.filter),p})})}else return null}},Tc=class{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==an.TRIANGLES&&c.mode!==an.TRIANGLE_STRIP&&c.mode!==an.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,p=[];for(let g of d){let v=new Fe,m=new P,f=new Bt,T=new P(1,1,1),E=new sr(g.geometry,g.material,h);for(let x=0;x<h;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,x),l.SCALE&&T.fromBufferAttribute(l.SCALE,x),E.setMatrixAt(x,v.compose(m,f,T));for(let x in l)if(x==="_COLOR_0"){let A=l[x];E.instanceColor=new oi(A.array,A.itemSize,A.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);ct.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),p.push(E)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},nh="glTF",Pr=12,Zd={JSON:1313821514,BIN:5130562},wc=class{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==nh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Pr,r=new DataView(e,Pr),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Zd.JSON){let c=new Uint8Array(e,Pr+a,o);this.content=n.decode(c)}else if(l===Zd.BIN){let c=Pr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ac=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let d=Ic[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=Ic[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],p=Ls[h.componentType];c[d]=p.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(p){for(let g in p.attributes){let v=p.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}d(p)},o,c,Rt,h)})})}},Rc=class{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Cc=class{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}},wo=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,d=(n-t)/u,h=d*d,p=h*d,g=e*c,v=g-c,m=-2*p+3*h,f=p-h,T=1-m,E=f-h+d;for(let x=0;x!==o;x++){let A=a[v+x+o],R=a[v+x+l]*u,k=a[g+x+o],F=a[g+x]*u;r[x]=T*A+E*R+m*k+f*F}return r}},cv=new Bt,Pc=class extends wo{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return cv.fromArray(r).normalize().toArray(r),r}},an={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ls={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qd={9728:At,9729:Ut,9984:Fa,9985:Ms,9986:Ui,9987:yn},eh={33071:Sn,33648:ls,10497:ai},rc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ic={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uv={CUBICSPLINE:void 0,LINEAR:wi,STEP:Ti},ac={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ii({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mn})),i.DefaultMaterial}function Gi(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ln(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function fv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pv(i){let e,t=i.extensions&&i.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+oc(t.attributes):e=i.indices+":"+oc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+oc(i.targets[n]);return e}function oc(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function kc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gv=new Fe,Lc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new hr(this.options.manager):this.textureLoader=new vr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ss(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Gi(r,o,s),Ln(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(qn.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=rc[s.type],o=Ls[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new pt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=rc[s.type],c=Ls[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(p&&p!==d){let f=Math.floor(h/p),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,E=t.cache.get(T);E||(v=new c(o,f*p,s.count*p/u),E=new gs(v,p/u),t.cache.add(T,E)),m=new vs(E,l,h%p/u,g)}else o===null?v=new c(s.count*l):v=new c(o,h,s.count*l),m=new pt(v,l,g);if(s.sparse!==void 0){let f=rc.SCALAR,T=Ls[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,A=new T(a[1],E,s.sparse.count*f),R=new c(a[2],x,s.sparse.count*l);o!==null&&(m=new pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let k=0,F=A.length;k<F;k++){let S=A[k];if(m.setX(S,R[k*l]),l>=2&&m.setY(S,R[k*l+1]),l>=3&&m.setZ(S,R[k*l+2]),l>=4&&m.setW(S,R[k*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=Qd[h.magFilter]||Ut,u.minFilter=Qd[h.minFilter]||yn,u.wrapS=eh[h.wrapS]||ai,u.wrapT=eh[h.wrapT]||ai,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==At&&u.minFilter!==Ut,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let h=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(d){return new Promise(function(h,p){let g=h;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Tt(v);m.needsUpdate=!0,h(m)}),t.load(qn.resolveURL(d,r.path),g,void 0,p)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),Ln(d,a),d.userData.mimeType=a.mimeType||mv(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ve.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new xs,Ot.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new li,Ot.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ii}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ve.KHR_MATERIALS_UNLIT]){let d=s[Ve.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Rt),o.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,_t)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=sn);let u=r.alphaMode||ac.OPAQUE;if(u===ac.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===ac.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==vn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ae(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==vn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==vn){let d=r.emissiveFactor;o.emissive=new Te().setRGB(d[0],d[1],d[2],Rt)}return r.emissiveTexture!==void 0&&a!==vn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,_t)),Promise.all(c).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Ln(d,r),t.associations.set(d,{materials:e}),r.extensions&&Gi(s,d,r),d})}createUniqueName(e){let t=nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return th(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=pv(c),d=s[u];if(d)a.push(d.promise);else{let h;c.extensions&&c.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=th(new zt,c,t),s[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?dv(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let p=0,g=u.length;p<g;p++){let v=u[p],m=a[p],f,T=c[p];if(m.mode===an.TRIANGLES||m.mode===an.TRIANGLE_STRIP||m.mode===an.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new tr(v,T):new yt(v,T),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===an.TRIANGLE_STRIP?f.geometry=sc(f.geometry,Ar):m.mode===an.TRIANGLE_FAN&&(f.geometry=sc(f.geometry,Rs));else if(m.mode===an.LINES)f=new Ci(v,T);else if(m.mode===an.LINE_STRIP)f=new Ri(v,T);else if(m.mode===an.LINE_LOOP)f=new rr(v,T);else if(m.mode===an.POINTS)f=new ar(v,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&fv(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Ln(f,r),m.extensions&&Gi(s,f,m),t.assignFinalMaterial(f),d.push(f)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&Gi(s,d[0],r),d[0];let h=new fn;r.extensions&&Gi(s,h,r),t.associations.set(h,{meshes:e});for(let p=0,g=d.length;p<g;p++)h.add(d[p]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new vt(Rr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Li(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ln(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let d=a[c];if(d){o.push(d);let h=new Fe;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ir(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let p=s.channels[d],g=s.samplers[p.sampler],v=p.target,m=v.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,T=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",T)),c.push(g),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let h=d[0],p=d[1],g=d[2],v=d[3],m=d[4],f=[];for(let E=0,x=h.length;E<x;E++){let A=h[E],R=p[E],k=g[E],F=v[E],S=m[E];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let b=n._createAnimationTracks(A,R,k,F,S);if(b)for(let I=0;I<b.length;I++)f.push(b[I])}let T=new dr(r,void 0,f);return Ln(T,s),T})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(h,gv)});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new _s:c.length>1?u=new fn:c.length===1?u=c[0]:u=new ct,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Ln(u,r),r.extensions&&Gi(n,u,r),r.matrix!==void 0){let d=new Fe;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new fn;n.name&&(r.name=s.createUniqueName(n.name)),Ln(r,n),n.extensions&&Gi(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,d=l.length;u<d;u++)r.add(l[u]);let c=u=>{let d=new Map;for(let[h,p]of s.associations)(h instanceof Ot||h instanceof Tt)&&d.set(h,p);return u.traverse(h=>{let p=s.associations.get(h);p!=null&&d.set(h,p)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];fi[r.path]===fi.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(o);let c;switch(fi[r.path]){case fi.weights:c=An;break;case fi.rotation:c=Rn;break;case fi.translation:case fi.scale:c=Cn;break;default:n.itemSize===1?c=An:c=Cn;break}let u=s.interpolation!==void 0?uv[s.interpolation]:wi,d=this._getArrayFromAccessor(n);for(let h=0,p=l.length;h<p;h++){let g=new c(l[h]+"."+fi[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=kc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Rn?Pc:wo;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vv(i,e,t){let n=e.attributes,s=new Ct;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=kc(Ls[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let d=r[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){let v=kc(Ls[h.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Wt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function th(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Ic[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return We.workingColorSpace!==Rt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${We.workingColorSpace}" not supported.`),Ln(i,e),vv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?hv(i,e.targets,t):i})}var ih={type:"change"},Nc={type:"start"},rh={type:"end"},Ao=new wn,sh=new nn,_v=Math.cos(70*Rr.DEG2RAD),St=new P,jt=2*Math.PI,et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dc=1e-6,Ro=class extends br{constructor(e,t=null){super(e,t),this.state=et.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ui.ROTATE,MIDDLE:ui.DOLLY,RIGHT:ui.PAN},this.touches={ONE:di.ROTATE,TWO:di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Bt,this._lastTargetPosition=new P,this._quat=new Bt().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ci,this._sphericalDelta=new ci,this._scale=1,this._panOffset=new P,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new P,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xv.bind(this),this._onPointerDown=yv.bind(this),this._onPointerUp=bv.bind(this),this._onContextMenu=Rv.bind(this),this._onMouseWheel=Ev.bind(this),this._onKeyDown=Tv.bind(this),this._onTouchStart=wv.bind(this),this._onTouchMove=Av.bind(this),this._onMouseDown=Sv.bind(this),this._onMouseMove=Mv.bind(this),this._interceptControlDown=Cv.bind(this),this._interceptControlUp=Pv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ih),this.update(),this.state=et.NONE}update(e=null){let t=this.object.position;St.copy(t).sub(this.target),St.applyQuaternion(this._quat),this._spherical.setFromVector3(St),this.autoRotate&&this.state===et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=jt:n>Math.PI&&(n-=jt),s<-Math.PI?s+=jt:s>Math.PI&&(s-=jt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(St.setFromSpherical(this._spherical),St.applyQuaternion(this._quatInverse),t.copy(this.target).add(St),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=St.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=St.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ao.origin.copy(this.object.position),Ao.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ao.direction))<_v?this.object.lookAt(this.target):(sh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ao.intersectPlane(sh,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Dc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dc||this._lastTargetPosition.distanceToSquared(this.target)>Dc?(this.dispatchEvent(ih),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?jt/60*this.autoRotateSpeed*e:jt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){St.setFromMatrixColumn(t,0),St.multiplyScalar(-e),this._panOffset.add(St)}_panUp(e,t){this.screenSpacePanning===!0?St.setFromMatrixColumn(t,1):(St.setFromMatrixColumn(t,0),St.crossVectors(this.object.up,St)),St.multiplyScalar(e),this._panOffset.add(St)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;St.copy(s).sub(this.target);let r=St.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function yv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function xv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function bv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rh),this.state=et.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Sv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=et.DOLLY;break;case ui.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=et.ROTATE}break;case ui.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=et.PAN}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(Nc)}function Mv(i){switch(this.state){case et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ev(i){this.enabled===!1||this.enableZoom===!1||this.state!==et.NONE||(i.preventDefault(),this.dispatchEvent(Nc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(rh))}function Tv(i){this.enabled!==!1&&this._handleKeyDown(i)}function wv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=et.TOUCH_ROTATE;break;case di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=et.TOUCH_PAN;break;default:this.state=et.NONE}break;case 2:switch(this.touches.TWO){case di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=et.TOUCH_DOLLY_PAN;break;case di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=et.TOUCH_DOLLY_ROTATE;break;default:this.state=et.NONE}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(Nc)}function Av(i){switch(this._trackPointer(i),this.state){case et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=et.NONE}}function Rv(i){this.enabled!==!1&&i.preventDefault()}function Cv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Pv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ir={boq:{no:[{code:"P01",chapter:"1. Forunders\xF8kelser og prosjektering",desc:"Innm\xE5ling av tomt, utstikking av akser X=0/-3 og kabelp\xE5visning",unit:"RS",qtyEps:1,qtyMin:1,unitCost:18500,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"Anslag landm\xE5ling og kabelp\xE5visning i Bergen"},{code:"P02",chapter:"1. Forunders\xF8kelser og prosjektering",desc:"Pr\xF8vegraving ved rampekant, asfaltkjerne og platebelastningspr\xF8ve under asfalt",unit:"RS",qtyEps:1,qtyMin:1,unitCost:32e3,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"Lokal geotekniker (TEK17 \xA7 10-2 / NS-EN 1997)"},{code:"P03",chapter:"1. Forunders\xF8kelser og prosjektering",desc:"Konstruksjonsteknikk (RIB), arbeidstegninger, SHA-plan og oppf\xF8lging H1\u2013H5",unit:"RS",qtyEps:1,qtyMin:1,unitCost:62e3,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"RIB-honorar Norge (~48 timer)"},{code:"P04",chapter:"2. Rigg, asfaltskj\xE6ring og grunnarbeid",desc:"Rigg og drift, HMS-gjerde, sikring av adkomsttrapp og rydding av plass",unit:"RS",qtyEps:1,qtyMin:1,unitCost:26e3,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"Lokal grunn- og betongentrepren\xF8r"},{code:"P05",chapter:"2. Rigg, asfaltskj\xE6ring og grunnarbeid",desc:"Asfaltskj\xE6ring med v\xE5tsag og fjerning av asfalt i fundamentsone",unit:"m\xB2",qtyEps:24,qtyMin:24,unitCost:520,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"Arbeidsflate 3,55 \xD7 6,75 m inkl. skj\xE6resone"},{code:"P06",chapter:"2. Rigg, asfaltskj\xE6ring og grunnarbeid",desc:"Maskinell utgraving for stripefundament og masseutskifting",unit:"m\xB3",qtyEps:14.5,qtyMin:14.5,unitCost:680,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"Minigraver med f\xF8rer (ref. Eide Utleie + arbeid)"},{code:"P07",chapter:"2. Rigg, asfaltskj\xE6ring og grunnarbeid",desc:"Opplasting, bortkj\xF8ring og deponiavgift for asfalt og gravemasser",unit:"tonn",qtyEps:30,qtyMin:30,unitCost:490,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"Godkjent mottak / BIR Bergen"},{code:"P08",chapter:"3. Fundament og ringmur",desc:"Omfangsdren PE 110/95, drensgrus 16/32 og fiberduk klasse N2",unit:"m",qtyEps:12,qtyMin:12,unitCost:690,qtyStatus:"M\xE5lt",priceStatus:"Publisert pris",isPublished:!0,source:"Felleskj\xF8pet + KnustStein + Byggmax + legging"},{code:"P09",chapter:"3. Fundament og ringmur",desc:"Konstruksjonsbetong B35 M45 for stripefundament, ringmur og forsterket sokkel X=0",unit:"m\xB3",qtyEps:6.4,qtyMin:6.4,unitCost:2459,qtyStatus:"M\xE5lt",priceStatus:"Publisert pris",isPublished:!0,source:"Unicon Bergen 2025 (2 380 + 79 milj\xF8avgift)"},{code:"P10",chapter:"3. Fundament og ringmur",desc:"Tosidig systemforskaling for stripefundament og U-formet ringmur (t = 250 mm, h = 0,85 m)",unit:"m\xB2",qtyEps:29,qtyMin:29,unitCost:1180,qtyStatus:"M\xE5lt",priceStatus:"Parametrisk",isPublished:!1,source:"Systemforskaling inkl. oppsett og riving"},{code:"P11",chapter:"3. Fundament og ringmur",desc:"Kamst\xE5l B500NC i fundament, ringmur og forsterket s\xF8ylefot X=0 (ferdig lagt)",unit:"kg",qtyEps:710,qtyMin:710,unitCost:36,qtyStatus:"Forel\xF8pig",priceStatus:"Publisert pris",isPublished:!0,source:"Ref. Byggmakker B500NC + kapp og jernbinding"},{code:"P12",chapter:"3. Fundament og ringmur",desc:"Betongpumpe 24 m bom, sm\xE5lass-tillegg (<6 m\xB3) og utst\xF8ping (2 st\xF8peetapper)",unit:"RS",qtyEps:1,qtyMin:1,unitCost:18900,qtyStatus:"Forel\xF8pig",priceStatus:"Publisert pris",isPublished:!0,source:"Unicon Bergen: 2\xD7(min. pumpe + transport + <6 m\xB3)"},{code:"P13A",chapter:"4. Fyllingskjerne (+1,05 m)",desc:"Pukkfylling: komprimert pukk 0/32 (12,16 m\xB3 = 24,8 t) inkl. frakt og komprimering",unit:"tonn",qtyEps:0,qtyMin:24.8,unitCost:980,qtyStatus:"M\xE5lt",priceStatus:"Publisert pris",isPublished:!0,source:"KnustStein 362 NOK/t + frakt + komprimering"},{code:"P13B",chapter:"4. Fyllingskjerne (+1,05 m)",desc:"EPS-alternativ: drenerende avrettingslag pukk 8/16 (2,86 m\xB3 = 5,8 t) og avretting",unit:"tonn",qtyEps:5.8,qtyMin:0,unitCost:1050,qtyStatus:"M\xE5lt",priceStatus:"Publisert pris",isPublished:!0,source:"KnustStein 408 NOK/t + frakt + utlegging"},{code:"P14",chapter:"4. Fyllingskjerne (+1,05 m)",desc:"Lettfylling EPS S150 blokker (NS-EN 14933, 9,30 m\xB3) inkl. oljebestandig PE-folie",unit:"m\xB3",qtyEps:9.3,qtyMin:0,unitCost:2350,qtyStatus:"M\xE5lt",priceStatus:"Parametrisk",isPublished:!1,source:"Sundolitt / BEWI EPS S150 + membran + legging"},{code:"P15",chapter:"5. Industrigulv og fuge J1",desc:"Betong B35 M45 til armert industrigulv t = 200 mm (17,10 m\xB2)",unit:"m\xB3",qtyEps:3.42,qtyMin:3.42,unitCost:2553,qtyStatus:"M\xE5lt",priceStatus:"Publisert pris",isPublished:!0,source:"Unicon Bergen 2025 (2 474 + 79 milj\xF8avgift)"},{code:"P16",chapter:"5. Industrigulv og fuge J1",desc:"Dobbel armeringsmatte K257, legging, maskinell st\xE5lglatting og herding",unit:"m\xB2",qtyEps:17.1,qtyMin:17.1,unitCost:1120,qtyStatus:"M\xE5lt",priceStatus:"Publisert pris",isPublished:!0,source:"Byggmakker K257 + jernbinding og st\xE5lglatting"},{code:"P17",chapter:"5. Industrigulv og fuge J1",desc:"Pansret fuge J1 (dobbel vinkel L 80\xD780\xD78 varmforsinket + dybler \xD820 c/c 300 i epoksy)",unit:"m",qtyEps:5.7,qtyMin:5.7,unitCost:4850,qtyStatus:"M\xE5lt",priceStatus:"Parametrisk",isPublished:!1,source:"Truckfuge for PU-hjul + boring og epoksyinjeksjon"},{code:"P18",chapter:"6. St\xE5lkonstruksjon og tak",desc:"Konstruksjonsst\xE5l S355 R8: hoveds\xF8yle X=0, 4 takbjelker, gavlramme, 2 vindkryss og skr\xE5stiver",unit:"kg",qtyEps:2150,qtyMin:2150,unitCost:58,qtyStatus:"Forel\xF8pig",priceStatus:"Publisert pris",isPublished:!0,source:"Referansepris konstruksjonsst\xE5l S355 Norge"},{code:"P19",chapter:"6. St\xE5lkonstruksjon og tak",desc:"Verkstedproduksjon sertifisert NS-EN 1090-2 EXC2 (skj\xF8ter, fotplater og vindkryss)",unit:"t",qtyEps:76,qtyMin:76,unitCost:960,qtyStatus:"Forel\xF8pig",priceStatus:"Publisert pris",isPublished:!0,source:"Norsk mekanisk verksted inkl. EXC2-dokumentasjon"},{code:"P20",chapter:"6. St\xE5lkonstruksjon og tak",desc:"Varmforsinking NS-EN ISO 1461 (~58 m\xB2 overflate) inkl. ankerbolter M20 8.8 og skruer 10.9",unit:"m\xB2",qtyEps:58,qtyMin:58,unitCost:540,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"Korrosjonsbeskyttelse + forankringsbolter"},{code:"P21",chapter:"6. St\xE5lkonstruksjon og tak",desc:"Selvb\xE6rende takplater TRP 130 (0,9 mm) med beslag og tett overgang mot eksisterende tak",unit:"m\xB2",qtyEps:32.5,qtyMin:32.5,unitCost:590,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"29,4 m\xB2 netto + 10 % omlegg og beslag"},{code:"P22",chapter:"6. St\xE5lkonstruksjon og tak",desc:"Ny gavlvegg X=-2,91 m og bakvegg i profilerte st\xE5lplater inkl. bl\xE5tt hj\xF8rnebeslag",unit:"m\xB2",qtyEps:42,qtyMin:42,unitCost:440,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"Industrielle veggplater + bl\xE5tt beslag + tetting"},{code:"P23",chapter:"7. Montasje, kran og \xE5pning",desc:"Transport av st\xE5l og materialer, kranbil med f\xF8rer (22 t) og elektrisk sakselift (6 dager)",unit:"RS",qtyEps:1,qtyMin:1,unitCost:52800,qtyStatus:"Forel\xF8pig",priceStatus:"Publisert pris",isPublished:!0,source:"Kimkran 1 690/t + Bergen Liftservice 1 050/dag + frakt"},{code:"P24",chapter:"7. Montasje, kran og \xE5pning",desc:"Montasje av st\xE5lbygg R8, takplater TRP 130, vegger og kontrollert \xE5pning av vegg X=0",unit:"t",qtyEps:120,qtyMin:120,unitCost:1180,qtyStatus:"Forel\xF8pig",priceStatus:"Publisert pris",isPublished:!0,source:"Norsk montasjelag (st\xE5l og fasade)"},{code:"P25",chapter:"7. Montasje, kran og \xE5pning",desc:"Flytting av adkomsttrapp til X=-3,00 m samt flytting av truckladere og LED-armaturer",unit:"RS",qtyEps:1,qtyMin:1,unitCost:34500,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"Autorisert elektriker (NEK 400) + trappemontasje"},{code:"P26",chapter:"7. Montasje, kran og \xE5pning",desc:"Kvalitetskontroll (betongterninger, komprimering, NDT-sveis) og komplett FDV-dokumentasjon",unit:"RS",qtyEps:1,qtyMin:1,unitCost:24e3,qtyStatus:"Forel\xF8pig",priceStatus:"Parametrisk",isPublished:!1,source:"Akkreditert betonglab + visuell/MT kontroll + FDV"}],en:[{code:"P01",chapter:"1. Surveys & Engineering (RIB)",desc:"Site topographic survey, axis set-out (X=0/-3) and underground utility detection",unit:"lump",qtyEps:1,qtyMin:1,unitCost:18500,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"Bergen survey & cable-location estimate"},{code:"P02",chapter:"1. Surveys & Engineering (RIB)",desc:"Dock-edge trial pit, asphalt core and subgrade plate-bearing test",unit:"lump",qtyEps:1,qtyMin:1,unitCost:32e3,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"Local geotech engineer (TEK17 \xA710-2 / EC7)"},{code:"P03",chapter:"1. Surveys & Engineering (RIB)",desc:"Structural engineering (RIB), construction drawings, HSE plan and Hold Points H1-H5",unit:"lump",qtyEps:1,qtyMin:1,unitCost:62e3,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"Norwegian RIB engineering fees (~48 h)"},{code:"P04",chapter:"2. Site Setup, Demolition & Excavation",desc:"Site mobilization (rigg og drift), HSE fencing, stair protection and yard clearing",unit:"lump",qtyEps:1,qtyMin:1,unitCost:26e3,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"Local civil contractor"},{code:"P05",chapter:"2. Site Setup, Demolition & Excavation",desc:"Diamond saw-cutting and asphalt demolition along footing and excavation footprint",unit:"m\xB2",qtyEps:24,qtyMin:24,unitCost:520,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"3.55 \xD7 6.75 m footprint incl. over-cut"},{code:"P06",chapter:"2. Site Setup, Demolition & Excavation",desc:"Mechanical excavation of subgrade for strip footing and soft-spot replacement",unit:"m\xB3",qtyEps:14.5,qtyMin:14.5,unitCost:680,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"Mini-excavator with operator (Eide ref. + labor)"},{code:"P07",chapter:"2. Site Setup, Demolition & Excavation",desc:"Loading, haulage and licensed landfill tipping fees (asphalt and spoil)",unit:"t",qtyEps:30,qtyMin:30,unitCost:490,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"Licensed BIR / Bergen disposal facility"},{code:"P08",chapter:"3. Strip Footing & Ringmur",desc:"Perimeter land drain PE 110/95, 16/32 drainage gravel and separation geotextile N2",unit:"m",qtyEps:12,qtyMin:12,unitCost:690,qtyStatus:"Measured",priceStatus:"Published tariff",isPublished:!0,source:"Felleskj\xF8pet + KnustStein + Byggmax + labor"},{code:"P09",chapter:"3. Strip Footing & Ringmur",desc:"Structural concrete B35 M45 for strip footing, perimeter ringmur and reinforced X=0 base",unit:"m\xB3",qtyEps:6.4,qtyMin:6.4,unitCost:2459,qtyStatus:"Measured",priceStatus:"Published tariff",isPublished:!0,source:"Unicon Bergen 2025 (2,380 + 79 eco-levy)"},{code:"P10",chapter:"3. Strip Footing & Ringmur",desc:"Double-sided modular formwork for footing and U-shaped ringmur (t = 250 mm, h = 0.85 m)",unit:"m\xB2",qtyEps:29,qtyMin:29,unitCost:1180,qtyStatus:"Measured",priceStatus:"Parametric",isPublished:!1,source:"System formwork incl. erection and striking"},{code:"P11",chapter:"3. Strip Footing & Ringmur",desc:"Deformed rebar B500NC in footing, ringmur and X=0 pedestal (supplied & fixed)",unit:"kg",qtyEps:710,qtyMin:710,unitCost:36,qtyStatus:"Provisional",priceStatus:"Published tariff",isPublished:!0,source:"Byggmakker B500NC ref. + cut/bend/fix"},{code:"P12",chapter:"3. Strip Footing & Ringmur",desc:"24 m boom concrete pump, small-load surcharge (<6 m\xB3) and placement (2 pours)",unit:"lump",qtyEps:1,qtyMin:1,unitCost:18900,qtyStatus:"Provisional",priceStatus:"Published tariff",isPublished:!0,source:"Unicon Bergen: 2\xD7(min. pump + haulage + <6 m\xB3)"},{code:"P13A",chapter:"4. Core Fill (+1.05 m)",desc:"Mineral fill option: compacted 0/32 crushed rock (12.16 m\xB3 = 24.8 t) incl. haulage & compaction",unit:"t",qtyEps:0,qtyMin:24.8,unitCost:980,qtyStatus:"Measured",priceStatus:"Published tariff",isPublished:!0,source:"KnustStein 362 NOK/t + haulage + compaction"},{code:"P13B",chapter:"4. Core Fill (+1.05 m)",desc:"EPS option: 8/16 drainage leveling bed (2.86 m\xB3 = 5.8 t) incl. haulage & grading",unit:"t",qtyEps:5.8,qtyMin:0,unitCost:1050,qtyStatus:"Measured",priceStatus:"Published tariff",isPublished:!0,source:"KnustStein 408 NOK/t + haulage + spreading"},{code:"P14",chapter:"4. Core Fill (+1.05 m)",desc:"Engineered EPS S150 geofoam blocks (EN 14933, 9.30 m\xB3) + hydrocarbon-resistant PE sheet",unit:"m\xB3",qtyEps:9.3,qtyMin:0,unitCost:2350,qtyStatus:"Measured",priceStatus:"Parametric",isPublished:!1,source:"Sundolitt / BEWI EPS S150 + membrane + placing"},{code:"P15",chapter:"5. Industrial Slab & Joint J1",desc:"Structural concrete B35 M45 for 200 mm reinforced industrial slab (17.10 m\xB2)",unit:"m\xB3",qtyEps:3.42,qtyMin:3.42,unitCost:2553,qtyStatus:"Measured",priceStatus:"Published tariff",isPublished:!0,source:"Unicon Bergen 2025 (2,474 + 79 eco-levy)"},{code:"P16",chapter:"5. Industrial Slab & Joint J1",desc:"Double K257 reinforcement mesh, fixing, power-trowel industrial finish and curing",unit:"m\xB2",qtyEps:17.1,qtyMin:17.1,unitCost:1120,qtyStatus:"Measured",priceStatus:"Published tariff",isPublished:!0,source:"Byggmakker K257 + fixing + power-trowel/curing"},{code:"P17",chapter:"5. Industrial Slab & Joint J1",desc:"Armored joint J1 (twin galv. L 80\xD780\xD78 angles + \xD820 smooth dowels @ 300 mm in epoxy)",unit:"m",qtyEps:5.7,qtyMin:5.7,unitCost:4850,qtyStatus:"Measured",priceStatus:"Parametric",isPublished:!1,source:"PU-wheel armored edge + drilling & epoxy grouting"},{code:"P18",chapter:"6. Structural Steel & Roof Deck",desc:"Structural steel S355 R8: X=0 column, 4 roof beams, end posts, girts, 2 X-braces & prop",unit:"kg",qtyEps:2150,qtyMin:2150,unitCost:58,qtyStatus:"Provisional",priceStatus:"Published tariff",isPublished:!0,source:"Norway structural steel S355 market reference"},{code:"P19",chapter:"6. Structural Steel & Roof Deck",desc:"Workshop fabrication certified EN 1090-2 EXC2 (splices, base plates & 2 X-braces)",unit:"h",qtyEps:76,qtyMin:76,unitCost:960,qtyStatus:"Provisional",priceStatus:"Published tariff",isPublished:!0,source:"Norwegian fabrication shop incl. EXC2 dossier"},{code:"P20",chapter:"6. Structural Steel & Roof Deck",desc:"Hot-dip galvanizing EN ISO 1461 (~58 m\xB2 surface) + M20 8.8 anchors & 10.9 structural bolts",unit:"m\xB2",qtyEps:58,qtyMin:58,unitCost:540,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"Corrosion protection + anchor bolt sets"},{code:"P21",chapter:"6. Structural Steel & Roof Deck",desc:"Self-supporting trapezoidal roof deck TRP 130 (0.9 mm) with flashings & weather seal",unit:"m\xB2",qtyEps:32.5,qtyMin:32.5,unitCost:590,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"29.4 m\xB2 net + 10% laps & ridge/tie-in flashings"},{code:"P22",chapter:"6. Structural Steel & Roof Deck",desc:"New left gable wall (X=-2.91 m) and rear cladding in corrugated steel + blue corner trim",unit:"m\xB2",qtyEps:42,qtyMin:42,unitCost:440,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"Industrial wall sheeting + blue trim + sealants"},{code:"P23",chapter:"7. Erection, Crane & Wall Opening",desc:"Steel/material delivery, articulated crane truck with operator (22 h) & scissor lift (6 days)",unit:"lump",qtyEps:1,qtyMin:1,unitCost:52800,qtyStatus:"Provisional",priceStatus:"Published tariff",isPublished:!0,source:"Kimkran 1,690/h + Bergen Lift 1,050/d + freight"},{code:"P24",chapter:"7. Erection, Crane & Wall Opening",desc:"Site erection of R8 steel frame, TRP 130 roof, cladding & controlled X=0 wall opening",unit:"h",qtyEps:120,qtyMin:120,unitCost:1180,qtyStatus:"Provisional",priceStatus:"Published tariff",isPublished:!0,source:"Norwegian steel erection crew"},{code:"P25",chapter:"7. Erection, Crane & Wall Opening",desc:"Relocation of exterior stair to X=-3.00 m + electrical relocation of chargers & LED lighting",unit:"lump",qtyEps:1,qtyMin:1,unitCost:34500,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"Authorized electrician (NEK 400) + stair refit"},{code:"P26",chapter:"7. Erection, Crane & Wall Opening",desc:"Quality testing (concrete cubes, plate/compaction tests, weld NDT) and final FDV dossier",unit:"lump",qtyEps:1,qtyMin:1,unitCost:24e3,qtyStatus:"Provisional",priceStatus:"Parametric",isPublished:!1,source:"Accredited lab + visual/MT inspection + FDV"}],es:[{code:"P01",chapter:"1. Estudios y dise\xF1o",desc:"Levantamiento topogr\xE1fico, replanteo de ejes X=0/-3 y detecci\xF3n de servicios",unit:"lote",qtyEps:1,qtyMin:1,unitCost:18500,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"Estimaci\xF3n topograf\xEDa y detecci\xF3n en Bergen"},{code:"P02",chapter:"1. Estudios y dise\xF1o",desc:"Cala en borde de muelle, testigo de asfalto y ensayo de placa bajo subrasante",unit:"lote",qtyEps:1,qtyMin:1,unitCost:32e3,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"Geot\xE9cnico local (TEK17 \xA710-2 y EC7)"},{code:"P03",chapter:"1. Estudios y dise\xF1o",desc:"Ingenier\xEDa estructural RIB, planos de obra, SHA y seguimiento de hitos H1-H5",unit:"lote",qtyEps:1,qtyMin:1,unitCost:62e3,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"Honorarios ingenier\xEDa RIB Noruega (~48 h)"},{code:"P04",chapter:"2. Preliminares y demolici\xF3n",desc:"Implantaci\xF3n en sitio (rigg og drift), vallado HMS, protecci\xF3n de escalera y despeje",unit:"lote",qtyEps:1,qtyMin:1,unitCost:26e3,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"Contratista civil local"},{code:"P05",chapter:"2. Preliminares y demolici\xF3n",desc:"Corte con sierra de disco y demolici\xF3n de asfalto en zona de zapata",unit:"m\xB2",qtyEps:24,qtyMin:24,unitCost:520,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"Huella 3,55 \xD7 6,75 m incluido sobreancho"},{code:"P06",chapter:"2. Preliminares y demolici\xF3n",desc:"Excavaci\xF3n mec\xE1nica en terreno y subbase para zapata corrida y saneo",unit:"m\xB3",qtyEps:14.5,qtyMin:14.5,unitCost:680,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"Miniexcavadora con operador (ref. Eide + MO)"},{code:"P07",chapter:"2. Preliminares y demolici\xF3n",desc:"Carga, transporte y canon de vertedero autorizado para asfalto y tierras",unit:"t",qtyEps:30,qtyMin:30,unitCost:490,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"Gesti\xF3n de residuos BIR / vertedero Bergen"},{code:"P08",chapter:"3. Cimentaci\xF3n y ringmur",desc:"Drenaje perimetral PE 110/95, grava drenante 16/32 y geotextil separador N2",unit:"m",qtyEps:12,qtyMin:12,unitCost:690,qtyStatus:"Medida",priceStatus:"Tarifa publicada",isPublished:!0,source:"Felleskj\xF8pet + KnustStein + Byggmax + MO"},{code:"P09",chapter:"3. Cimentaci\xF3n y ringmur",desc:"Zapata corrida y ringmur perimetral B35 M45 con apoyo reforzado en X=0",unit:"m\xB3",qtyEps:6.4,qtyMin:6.4,unitCost:2459,qtyStatus:"Medida",priceStatus:"Tarifa publicada",isPublished:!0,source:"Unicon Bergen 2025 (2.380 + 79 milj\xF8avgift)"},{code:"P10",chapter:"3. Cimentaci\xF3n y ringmur",desc:"Encofrado a dos caras para zapata y ringmur en U (e = 250 mm, h = 0,85 m)",unit:"m\xB2",qtyEps:29,qtyMin:29,unitCost:1180,qtyStatus:"Medida",priceStatus:"Param\xE9trico",isPublished:!1,source:"Sistema modular con montaje y desencofrado"},{code:"P11",chapter:"3. Cimentaci\xF3n y ringmur",desc:"Armadura B500NC en zapata, ringmur y pedestal reforzado X=0 colocada",unit:"kg",qtyEps:710,qtyMin:710,unitCost:36,qtyStatus:"Provisional",priceStatus:"Tarifa publicada",isPublished:!0,source:"Ref. Byggmakker B500NC + corte y ferralla"},{code:"P12",chapter:"3. Cimentaci\xF3n y ringmur",desc:"Bomba de hormig\xF3n de 24 m, suplemento carga menor (<6 m\xB3) y dos vertidos",unit:"lote",qtyEps:1,qtyMin:1,unitCost:18900,qtyStatus:"Provisional",priceStatus:"Tarifa publicada",isPublished:!0,source:"Unicon Bergen: 2 bombeos con transporte"},{code:"P13A",chapter:"4. N\xFAcleo de relleno (+1,05 m)",desc:"Relleno mineral: piedra compactada pukk 0/32 (12,16 m\xB3 = 24,8 t) y compactaci\xF3n",unit:"t",qtyEps:0,qtyMin:24.8,unitCost:980,qtyStatus:"Medida",priceStatus:"Tarifa publicada",isPublished:!0,source:"KnustStein 362 NOK/t + flete + compactado"},{code:"P13B",chapter:"4. N\xFAcleo de relleno (+1,05 m)",desc:"Relleno EPS: cama granular drenante pukk 8/16 (2,86 m\xB3 = 5,8 t) y nivelaci\xF3n",unit:"t",qtyEps:5.8,qtyMin:0,unitCost:1050,qtyStatus:"Medida",priceStatus:"Tarifa publicada",isPublished:!0,source:"KnustStein 408 NOK/t + flete + extendido"},{code:"P14",chapter:"4. N\xFAcleo de relleno (+1,05 m)",desc:"Bloques EPS de ingenier\xEDa S150 (EN 14933, 9,30 m\xB3) y l\xE1mina PE anti-hidrocarburos",unit:"m\xB3",qtyEps:9.3,qtyMin:0,unitCost:2350,qtyStatus:"Medida",priceStatus:"Param\xE9trico",isPublished:!1,source:"Sundolitt / BEWI EPS S150 + membrana"},{code:"P15",chapter:"5. Losa industrial y junta J1",desc:"Hormig\xF3n B35 M45 para losa armada de espesor 200 mm (17,10 m\xB2)",unit:"m\xB3",qtyEps:3.42,qtyMin:3.42,unitCost:2553,qtyStatus:"Medida",priceStatus:"Tarifa publicada",isPublished:!0,source:"Unicon Bergen 2025 (2.474 + 79 milj\xF8avgift)"},{code:"P16",chapter:"5. Losa industrial y junta J1",desc:"Armadura doble malla K257, colocaci\xF3n, fratasado industrial y curado",unit:"m\xB2",qtyEps:17.1,qtyMin:17.1,unitCost:1120,qtyStatus:"Medida",priceStatus:"Tarifa publicada",isPublished:!0,source:"Byggmakker K257 + colocaci\xF3n y acabado"},{code:"P17",chapter:"5. Losa industrial y junta J1",desc:"Junta blindada J1 con doble perfil L 80\xD780\xD78 galv. y pasadores \xD820 c/c 300 en epoxi",unit:"m",qtyEps:5.7,qtyMin:5.7,unitCost:4850,qtyStatus:"Medida",priceStatus:"Param\xE9trico",isPublished:!1,source:"Perfil para ruedas PU + perforaci\xF3n e inyecci\xF3n"},{code:"P18",chapter:"6. Estructura de acero y cubierta",desc:"Acero S355 R8: pilar X=0, 4 vigas techo, poste int., correas, 2 cruces X y puntal",unit:"kg",qtyEps:2150,qtyMin:2150,unitCost:58,qtyStatus:"Provisional",priceStatus:"Tarifa publicada",isPublished:!0,source:"Referencia mercado acero S355 en Noruega"},{code:"P19",chapter:"6. Estructura de acero y cubierta",desc:"Fabricaci\xF3n en taller certificado EN 1090 EXC2 (empalmes, placas y cruces X)",unit:"h",qtyEps:76,qtyMin:76,unitCost:960,qtyStatus:"Provisional",priceStatus:"Tarifa publicada",isPublished:!0,source:"Taller mec\xE1nico Noruega con marcado EXC2"},{code:"P20",chapter:"6. Estructura de acero y cubierta",desc:"Galvanizado EN ISO 1461 (~58 m\xB2) con pernos M20 8.8 y torniller\xEDa 10.9",unit:"m\xB2",qtyEps:58,qtyMin:58,unitCost:540,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"Protecci\xF3n anticorrosiva + anclajes estructurales"},{code:"P21",chapter:"6. Estructura de acero y cubierta",desc:"Cubierta autoportante trapezoidal TRP 130 (0,9 mm) y remates estancos",unit:"m\xB2",qtyEps:32.5,qtyMin:32.5,unitCost:590,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"29,4 m\xB2 \xFAtiles + 10 % de solape estanco"},{code:"P22",chapter:"6. Estructura de acero y cubierta",desc:"Cerramiento lateral X=-2,91 y trasero en chapa grecada con remater\xEDa azul",unit:"m\xB2",qtyEps:42,qtyMin:42,unitCost:440,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"Chapa industrial + esquina azul + sellados"},{code:"P23",chapter:"7. Montaje, medios y apertura",desc:"Transporte de estructura, cami\xF3n-gr\xFAa con operador (22 h) y tijera el\xE9ctrica (6 d)",unit:"lote",qtyEps:1,qtyMin:1,unitCost:52800,qtyStatus:"Provisional",priceStatus:"Tarifa publicada",isPublished:!0,source:"Kimkran 1.690/h + Bergen Lift 1.050/d + fletes"},{code:"P24",chapter:"7. Montaje, medios y apertura",desc:"Montaje estructural R8, cubierta TRP, fachada y apertura controlada de muro X=0",unit:"h",qtyEps:120,qtyMin:120,unitCost:1180,qtyStatus:"Provisional",priceStatus:"Tarifa publicada",isPublished:!0,source:"Cuadrilla de montadores en Noruega"},{code:"P25",chapter:"7. Montaje, medios y apertura",desc:"Reubicaci\xF3n de escalera en X=-3,00 m y traslado el\xE9ctrico de cargadores y LED",unit:"lote",qtyEps:1,qtyMin:1,unitCost:34500,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"Instalador autorizado NEK 400 + ajuste mec\xE1nico"},{code:"P26",chapter:"7. Montaje, medios y apertura",desc:"Ensayos de control (probetas de hormig\xF3n, placa, END) y dossier final FDV",unit:"lote",qtyEps:1,qtyMin:1,unitCost:24e3,qtyStatus:"Provisional",priceStatus:"Param\xE9trico",isPublished:!1,source:"Laboratorio acreditado + inspecci\xF3n + FDV"}]},schedule:{no:[{id:"PRE-1",startWd:1,endWd:1,stage3d:"existing",workers:2,hoursPerWorker:7.5,closureType:"none",hold:"H1",phase:"Forarbeid",activity:"Innm\xE5ling av koter, kabelp\xE5visning og pr\xF8vegraving med b\xE6reevnetest under asfalt",trade:"Landm\xE5ling + Geoteknikk + RIB",closure:"Ingen stengning (ute)"},{id:"PRE-2",startWd:2,endWd:21,stage3d:"existing",workers:0,hoursPerWorker:0,closureType:"none",hold:"",phase:"Verksted (parallelt)",activity:"Detaljprosjektering RIB og verkstedproduksjon / varmforsinking S355 (3\u20134 uker parallelt)",trade:"Verksted EN 1090 + RIB",closure:"Ingen stengning"},{id:"J01",startWd:6,endWd:6,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"1. Fundament",activity:"Rigg og HMS-gjerde, rydding av plass, demontering av trapp X=0 og asfaltskj\xE6ring",trade:"Grunnarbeiderlag + sag",closure:"Delvis avsperring venstre"},{id:"J02",startWd:7,endWd:7,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H1",phase:"1. Fundament",activity:"Maskinell graving for stripefundament, bortkj\xF8ring av masser og godkjenning av grunn",trade:"Maskinf\xF8rer + 2 fagarbeidere",closure:"Rampe \xE5pen"},{id:"J03",startWd:8,endWd:8,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"1. Fundament",activity:"Omfangsdren PE \xD8110, drensgrus 16/32, fiberduk N2, forskaling og armering av s\xE5le",trade:"Forskaling / jernbindere",closure:"Rampe \xE5pen"},{id:"J04",startWd:9,endWd:9,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H2",phase:"1. Fundament",activity:"St\xF8ping av stripefundament (etappe 1 med pumpe) og utstikking av forankringer",trade:"Betonglag + pumpe",closure:"Rampe \xE5pen"},{id:"J05",startWd:10,endWd:10,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H2",phase:"1. Fundament",activity:"Tosidig forskaling og armering av U-ringmur inkl. innst\xF8pte boltemaler M20",trade:"Forskaling / jernbindere",closure:"Rampe \xE5pen"},{id:"J06",startWd:11,endWd:11,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"2. Kjerne og dekke",activity:"St\xF8ping av ringmur (etappe 2), riving av forskaling og drenslag pukk 8/16",trade:"Betonglag + pumpe",closure:"Rampe \xE5pen"},{id:"J07",startWd:12,endWd:12,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"2. Kjerne og dekke",activity:"Legging av EPS S150 blokker (eller komprimering pukk 0/32) og oljebestandig PE-folie",trade:"Grunn- og betonglag",closure:"Rampe \xE5pen"},{id:"J08",startWd:13,endWd:13,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"partial",hold:"H2",phase:"2. Kjerne og dekke",activity:"Boring i eksisterende kant, dybler \xD820 i epoksy, pansret fuge J1 og armeringsnett K257",trade:"Betonglag + jernbindere",closure:"Delvis sone X=0 (4 t)"},{id:"J09",startWd:14,endWd:14,stage3d:"civil-eps",workers:4,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"2. Kjerne og dekke",activity:"St\xF8ping av armert gulvplate t=200 mm (+1,05 m), st\xE5lglatting, herding og trapp i X=-3",trade:"Betonglag + gulvsliping",closure:"Delvis sone X=0 (4 t)"},{id:"ESP-1",startWd:15,endWd:21,stage3d:"civil-eps",workers:0,hoursPerWorker:0,closureType:"none",hold:"H3",phase:"Herdevindu",activity:"Herding av betong (~10 kalenderdager) og terningpr\xF8ve (\u226570 % fck) f\xF8r st\xE5lmontasje",trade:"Betonglab + RIB",closure:"Rampe 100 % i drift"},{id:"J10",startWd:22,endWd:22,stage3d:"steel",workers:4,hoursPerWorker:7.5,closureType:"full",hold:"",phase:"3. St\xE5l og tak",activity:"Kranheising av hoveds\xF8yler, utkraget bjelke, skr\xE5stiver og de 4 langsg\xE5ende takbjelkene",trade:"St\xE5lmont\xF8rer + kranbil",closure:"Full stengning (4 t heis)"},{id:"J11",startWd:23,endWd:23,stage3d:"steel",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"3. St\xE5l og tak",activity:"Montasje av avstivningskjerne i L (2 vindkryss), vegg\xE5ser og takavstivning",trade:"St\xE5lmont\xF8rer + sakselift",closure:"Rampe \xE5pen"},{id:"J12",startWd:24,endWd:24,stage3d:"steel",workers:3,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"3. St\xE5l og tak",activity:"Legging av selvb\xE6rende takplater TRP 130, overgangsbeslag og vanntett tetting",trade:"Takmont\xF8rer + kranbil",closure:"Delvis avsperring venstre"},{id:"J13",startWd:25,endWd:25,stage3d:"steel",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H4",phase:"3. St\xE5l og tak",activity:"Montasje av ny gavlvegg X=-2,91 m, bl\xE5tt hj\xF8rnebeslag og RIB-kontroll f\xF8r \xE5pning",trade:"Mont\xF8rer + RIB",closure:"Rampe \xE5pen"},{id:"J14",startWd:26,endWd:26,stage3d:"finished",workers:2,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"4. \xC5pning og overlevering",activity:"Frakobling og flytting av truckladere og LED-belysning til ny yttervegg (NEK 400)",trade:"Autorisert elektriker",closure:"Delvis sone venstre"},{id:"J15",startWd:27,endWd:27,stage3d:"finished",workers:3,hoursPerWorker:7.5,closureType:"full",hold:"",phase:"4. \xC5pning og overlevering",activity:"Kontrollert \xE5pning av eksisterende vegg X=0 (fjerning av plater, \xE5ser og gammelt kryss)",trade:"St\xE5lmont\xF8rer",closure:"Full stengning (6 t)"},{id:"J16",startWd:28,endWd:28,stage3d:"finished",workers:2,hoursPerWorker:7.5,closureType:"partial",hold:"H5",phase:"4. \xC5pning og overlevering",activity:"Sluttfuging av J1, pr\xF8vekj\xF8ring med lastet truck og FDV-overlevering til DHL",trade:"Prosjektleder + RIB + DHL",closure:"Felles test (2 t)"}],en:[{id:"PRE-1",startWd:1,endWd:1,stage3d:"existing",workers:2,hoursPerWorker:7.5,closureType:"none",hold:"H1",phase:"Pre-construction",activity:"Topographic survey, cable detection and trial pit with bearing test under asphalt",trade:"Survey + Geotech + RIB",closure:"No closure (exterior)"},{id:"PRE-2",startWd:2,endWd:21,stage3d:"existing",workers:0,hoursPerWorker:0,closureType:"none",hold:"",phase:"Offsite fabrication",activity:"RIB detailed engineering and S355 shop fabrication / galvanizing (3-4 wks in parallel)",trade:"EN 1090 Shop + RIB",closure:"No closure"},{id:"J01",startWd:6,endWd:6,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"1. Foundation",activity:"HSE fencing, yard clearing, removal of existing X=0 stair and asphalt saw-cutting",trade:"Civil crew + floor saw",closure:"Partial left corner"},{id:"J02",startWd:7,endWd:7,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H1",phase:"1. Foundation",activity:"Mechanical excavation for strip footing, spoil disposal and subgrade sign-off",trade:"Excavator + 2 civil ops",closure:"Dock open"},{id:"J03",startWd:8,endWd:8,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"1. Foundation",activity:"Perimeter drain PE \xD8110, 16/32 gravel, N2 geotextile and footing rebar/formwork",trade:"Formwork / steel fixers",closure:"Dock open"},{id:"J04",startWd:9,endWd:9,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H2",phase:"1. Foundation",activity:"Strip footing concrete pour (Pour 1 with pump) and ringmur starter bars",trade:"Concrete crew + pump",closure:"Dock open"},{id:"J05",startWd:10,endWd:10,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H2",phase:"1. Foundation",activity:"Double-sided U-ringmur formwork, rebar cage and M20 anchor bolt templates",trade:"Formwork / steel fixers",closure:"Dock open"},{id:"J06",startWd:11,endWd:11,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"2. Fill & Slab",activity:"Ringmur concrete pour (Pour 2), striking formwork and 8/16 drainage leveling bed",trade:"Concrete crew + pump",closure:"Dock open"},{id:"J07",startWd:12,endWd:12,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"2. Fill & Slab",activity:"Placing EPS S150 geofoam blocks (or compacting 0/32 rock) + hydrocarbon PE sheet",trade:"Civil crew",closure:"Dock open"},{id:"J08",startWd:13,endWd:13,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"partial",hold:"H2",phase:"2. Fill & Slab",activity:"Drilling existing edge, \xD820 epoxy dowels, armored joint J1 angles & K257 mesh",trade:"Concrete + steel fixers",closure:"Partial X=0 strip (4 h)"},{id:"J09",startWd:14,endWd:14,stage3d:"civil-eps",workers:4,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"2. Fill & Slab",activity:"Pouring 200 mm slab (+1.05 m), industrial power-troweling, curing & stair at X=-3",trade:"Concrete + finishing",closure:"Partial X=0 strip (4 h)"},{id:"ESP-1",startWd:15,endWd:21,stage3d:"civil-eps",workers:0,hoursPerWorker:0,closureType:"none",hold:"H3",phase:"Curing Window",activity:"Concrete curing (~10 calendar days) and cube strength test (\u226570% fck) pre-erection",trade:"Concrete lab + RIB",closure:"Dock 100% operational"},{id:"J10",startWd:22,endWd:22,stage3d:"steel",workers:4,hoursPerWorker:7.5,closureType:"full",hold:"",phase:"3. Steel & Roof",activity:"Crane lifting of columns, cantilever rafter, exterior prop and all 4 roof beams",trade:"Steel erectors + crane",closure:"Full closure (4 h lift)"},{id:"J11",startWd:23,endWd:23,stage3d:"steel",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"3. Steel & Roof",activity:"Installing L-corner bracing core (2 X-braces), continuous girts and roof bracing",trade:"Steel erectors + lift",closure:"Dock open"},{id:"J12",startWd:24,endWd:24,stage3d:"steel",workers:3,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"3. Steel & Roof",activity:"Fixing self-supporting TRP 130 roof deck, tie-in flashings and weather sealing",trade:"Roofing crew + crane",closure:"Partial left corner"},{id:"J13",startWd:25,endWd:25,stage3d:"steel",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H4",phase:"3. Steel & Roof",activity:"New left gable cladding at X=-2.91 m, blue trim and RIB pre-opening inspection",trade:"Erectors + RIB",closure:"Dock open"},{id:"J14",startWd:26,endWd:26,stage3d:"finished",workers:2,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"4. Opening & Handover",activity:"Disconnecting and relocating forklift chargers & LED luminaires (NEK 400)",trade:"Authorized electrician",closure:"Partial left zone"},{id:"J15",startWd:27,endWd:27,stage3d:"finished",workers:3,hoursPerWorker:7.5,closureType:"full",hold:"",phase:"4. Opening & Handover",activity:"Controlled opening of existing X=0 wall (removing sheets, girts, mid-post & old brace)",trade:"Steel erectors",closure:"Full closure (6 h)"},{id:"J16",startWd:28,endWd:28,stage3d:"finished",workers:2,hoursPerWorker:7.5,closureType:"partial",hold:"H5",phase:"4. Opening & Handover",activity:"Final elastic sealing of joint J1, loaded forklift crossing trial and FDV handover",trade:"Site mgr + RIB + DHL",closure:"Joint trial (2 h)"}],es:[{id:"PRE-1",startWd:1,endWd:1,stage3d:"existing",workers:2,hoursPerWorker:7.5,closureType:"none",hold:"H1",phase:"Pre-obra",activity:"Levantamiento topogr\xE1fico, detecci\xF3n de cables y cala con ensayo bajo asfalto",trade:"Topograf\xEDa + Geotecnia + RIB",closure:"Sin cierre (exterior)"},{id:"PRE-2",startWd:2,endWd:21,stage3d:"existing",workers:0,hoursPerWorker:0,closureType:"none",hold:"",phase:"Taller externo",activity:"Ingenier\xEDa de detalle RIB y fabricaci\xF3n galvanizada S355 (en paralelo a obra civil)",trade:"Taller EN 1090 + RIB",closure:"Sin cierre"},{id:"J01",startWd:6,endWd:6,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"1. Cimentaci\xF3n",activity:"Implantaci\xF3n HMS, despeje de patio, desmontaje de escalera X=0 y corte de asfalto",trade:"Cuadrilla civil + cortadora",closure:"Acotado esquina izq."},{id:"J02",startWd:7,endWd:7,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H1",phase:"1. Cimentaci\xF3n",activity:"Excavaci\xF3n mec\xE1nica para zapata corrida, retiro a vertedero e inspecci\xF3n de estrato",trade:"Excavadora + 2 oficiales",closure:"Muelle libre"},{id:"J03",startWd:8,endWd:8,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"1. Cimentaci\xF3n",activity:"Drenaje perimetral PE \xD8110, grava 16/32, geotextil N2 y armado de zapata",trade:"Encofradores y ferrallas",closure:"Muelle libre"},{id:"J04",startWd:9,endWd:9,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H2",phase:"1. Cimentaci\xF3n",activity:"Hormigonado de zapata corrida (colado 1 con bomba) y replanteo de ringmur",trade:"Oficiales civiles + bomba",closure:"Muelle libre"},{id:"J05",startWd:10,endWd:10,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H2",phase:"1. Cimentaci\xF3n",activity:"Encofrado a dos caras y armadura de ringmur en U con plantillas M20",trade:"Encofradores y ferrallas",closure:"Muelle libre"},{id:"J06",startWd:11,endWd:11,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"2. Base y losa",activity:"Hormigonado de ringmur (colado 2), desencofrado y cama drenante pukk 8/16",trade:"Oficiales civiles + bomba",closure:"Muelle libre"},{id:"J07",startWd:12,endWd:12,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"2. Base y losa",activity:"Colocaci\xF3n de bloques EPS S150 (o compactado 0/32) y l\xE1mina anti-hidrocarburos",trade:"Oficiales civiles",closure:"Muelle libre"},{id:"J08",startWd:13,endWd:13,stage3d:"civil-eps",workers:3,hoursPerWorker:7.5,closureType:"partial",hold:"H2",phase:"2. Base y losa",activity:"Perforaci\xF3n en borde actual, pasadores \xD820 epoxi, junta blindada J1 y malla K257",trade:"Oficiales civiles + ferrallas",closure:"Acotado franja X=0 (4 h)"},{id:"J09",startWd:14,endWd:14,stage3d:"civil-eps",workers:4,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"2. Base y losa",activity:"Hormigonado de losa e=200 mm (+1,05 m), fratasado mec\xE1nico y escalera en X=-3",trade:"Oficiales civiles + fratasado",closure:"Acotado franja X=0 (4 h)"},{id:"ESP-1",startWd:15,endWd:21,stage3d:"civil-eps",workers:0,hoursPerWorker:0,closureType:"none",hold:"H3",phase:"Curado losa",activity:"Curado de hormig\xF3n (~10 d\xEDas naturales) y ensayo \u226570 % fck previo al izado",trade:"Laboratorio + RIB",closure:"Muelle 100 % operativo"},{id:"J10",startWd:22,endWd:22,stage3d:"steel",workers:4,hoursPerWorker:7.5,closureType:"full",hold:"",phase:"3. Estructura",activity:"Izado con cami\xF3n-gr\xFAa de pilares, voladizo, puntal exterior y 4 vigas de techo",trade:"Montadores acero + gr\xFAa",closure:"Cierre total (4 h izado)"},{id:"J11",startWd:23,endWd:23,stage3d:"steel",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"",phase:"3. Estructura",activity:"Montaje de esquina arriostrada en L (2 cruces X), correas continuas y techo",trade:"Montadores + tijera",closure:"Muelle libre"},{id:"J12",startWd:24,endWd:24,stage3d:"steel",workers:3,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"3. Estructura",activity:"Colocaci\xF3n de cubierta autoportante TRP 130, remates de encuentro y sellado",trade:"Montadores cubierta + gr\xFAa",closure:"Acotado esquina izq."},{id:"J13",startWd:25,endWd:25,stage3d:"steel",workers:3,hoursPerWorker:7.5,closureType:"none",hold:"H4",phase:"3. Estructura",activity:"Cerramiento lateral X=-2,91 m, perfil azul e inspecci\xF3n RIB previa a apertura",trade:"Montadores + RIB",closure:"Muelle libre"},{id:"J14",startWd:26,endWd:26,stage3d:"finished",workers:2,hoursPerWorker:7.5,closureType:"partial",hold:"",phase:"4. Entrega DHL",activity:"Desconexi\xF3n y traslado de cargadores de apiladores y luminaria LED (NEK 400)",trade:"Electricista autorizado",closure:"Acotado zona izq."},{id:"J15",startWd:27,endWd:27,stage3d:"finished",workers:3,hoursPerWorker:7.5,closureType:"full",hold:"",phase:"4. Entrega DHL",activity:"Apertura controlada del muro X=0 (retiro de chapa, correas, poste y cruz antigua)",trade:"Montadores acero",closure:"Cierre total (6 h)"},{id:"J16",startWd:28,endWd:28,stage3d:"finished",workers:2,hoursPerWorker:7.5,closureType:"partial",hold:"H5",phase:"4. Entrega DHL",activity:"Sellado el\xE1stico de junta J1, prueba con montacargas cargado y entrega FDV",trade:"Jefe de obra + RIB + DHL",closure:"Prueba conjunta (2 h)"}]},equipment:{no:[{name:"Kranbil (35\u201350 tm) med sertifisert kranf\xF8rer",days:"22 timer i J10 og J12",rate:"1 690 NOK/t eks. mva.",ref:"Ref. Kimkran, post P23"},{name:"Betongpumpe med 24 m bom inkl. transport og operat\xF8r",days:"2\u20133 pumping i J04, J06 og J09",rate:"Min. 4 951 NOK/oppm\xF8te + 1 654 NOK/t",ref:"Prisliste Unicon Bergen, post P12"},{name:"Minigraver 3,5\u20135 tonn med graveskuffe og pusseskuffe",days:"2\u20133 dager i J02\u2013J03",rate:"1 600 NOK/dag eks. mva. (kun maskin)",ref:"Prisliste Eide Utleie, post P06"},{name:"Elektrisk sakselift (8\u201310 m arbeidsh\xF8yde)",days:"6 dager i J10\u2013J15",rate:"1 050 NOK/dag eks. mva. + levering",ref:"Prisliste Bergen Liftservice, post P23"},{name:"V\xE5tsag for asfaltskj\xE6ring med \xD8450 mm diamantblad",days:"1 dag i J01",rate:"950 NOK/dag eks. mva. + bladslitasje",ref:"Lokal utleie Bergen, post P05"},{name:"Reversibel vibroplate 200\u2013300 kg for komprimering",days:"2\u20133 dager i J03 og J06\u2013J07",rate:"600 NOK/dag eks. mva.",ref:"Prisliste Eide Utleie, post P13A/B"},{name:"Tosidig systemforskaling for ringmur (29 m\xB2) inkl. stempler",days:"1 uke i J03\u2013J06",rate:"Inkludert i forskalingspost",ref:"Inkludert i post P10"},{name:"HMS-byggegjerde, sperringer, kjegler og vintermatter",days:"Hele byggeperioden J01\u2013J16",rate:"Inkludert i rigg og drift",ref:"Inkludert i post P04"}],en:[{name:"Articulated crane truck (35-50 tm) with certified operator",days:"22 hours on J10 & J12",rate:"1,690 NOK/h excl. VAT",ref:"Ref. Kimkran, item P23"},{name:"24 m boom concrete pump with haulage and operator",days:"2-3 pours on J04, J06 & J09",rate:"Min. 4,951 NOK/visit + 1,654 NOK/h",ref:"Unicon Bergen tariff, item P12"},{name:"3.5-5 t mini-excavator with trenching & grading buckets",days:"2-3 days on J02-J03",rate:"1,600 NOK/day excl. VAT (plant only)",ref:"Eide Utleie tariff, item P06"},{name:"Electric scissor lift (8-10 m working height)",days:"6 days on J10-J15",rate:"1,050 NOK/day excl. VAT + delivery",ref:"Bergen Liftservice tariff, item P23"},{name:"Wet diamond asphalt floor saw \xD8450 mm",days:"1 day on J01",rate:"950 NOK/day excl. VAT + blade wear",ref:"Local Bergen hire, item P05"},{name:"Reversible vibratory plate compactor (200-300 kg)",days:"2-3 days on J03 & J06-J07",rate:"600 NOK/day excl. VAT",ref:"Eide Utleie tariff, item P13A/B"},{name:"Modular double-sided ringmur formwork (29 m\xB2) & props",days:"1 week on J03-J06",rate:"Included in formwork item",ref:"Included in item P10"},{name:"HSE perimeter fencing, pedestrian barriers & curing blankets",days:"Full site duration J01-J16",rate:"Included in mobilization",ref:"Included in item P04"}],es:[{name:"Cami\xF3n-gr\xFAa articulado (35 a 50 tm) con operador certificado",days:"22 horas en J10 y J12",rate:"1.690 NOK/h s/IVA",ref:"Ref. Kimkran, partida P23"},{name:"Bomba de hormig\xF3n con pluma de 24 m y operador",days:"2 a 3 bombeos en J04, J06 y J09",rate:"M\xEDn. 4.951 NOK/visita + 1.654 NOK/h",ref:"Tarifa Unicon Bergen, partida P12"},{name:"Miniexcavadora de 3,5 a 5 t con cazo de zanjeo y limpieza",days:"2 a 3 d\xEDas en J02-J03",rate:"1.600 NOK/d\xEDa s/IVA (m\xE1quina)",ref:"Tarifa Eide Utleie, partida P06"},{name:"Plataforma elevadora el\xE9ctrica de tijera (8 a 10 m)",days:"6 d\xEDas en J10-J15",rate:"1.050 NOK/d\xEDa s/IVA + entrega",ref:"Tarifa Bergen Liftservice, partida P23"},{name:"Cortadora de pavimento asf\xE1ltico en h\xFAmedo \xD8450 mm",days:"1 d\xEDa en J01",rate:"950 NOK/d\xEDa s/IVA + disco",ref:"Alquiler local Bergen, partida P05"},{name:"Placa vibratoria reversible de 200 a 300 kg",days:"2 a 3 d\xEDas en J03 y J06-J07",rate:"600 NOK/d\xEDa s/IVA",ref:"Tarifa Eide Utleie, partida P13A/B"},{name:"Sistema modular de encofrado a dos caras (29 m\xB2) y puntales",days:"1 semana en J03-J06",rate:"Integrado en partida de encofrado",ref:"Incluido en partida P10"},{name:"Vallado perimetral HMS, barreras peatonales y mantas t\xE9rmicas",days:"Obra completa J01-J16",rate:"Integrado en implantaci\xF3n",ref:"Incluido en partida P04"}]},tools:{no:[{name:"Selvnivellerende rotasjonslaser og kabelp\xE5viser",phase:"PRE-1 og J01\u2013J10",purpose:"N\xF8yaktig h\xF8ydekontroll p\xE5 +1,05 m ved fuge J1 samt kabels\xF8k f\xF8r graving."},{name:"Platebelastningsutstyr og komprimeringsm\xE5ler",phase:"PRE-1, J02 og J07",purpose:"Dokumentasjon av b\xE6reevne i grunn under asfalt i henhold til TEK17 \xA7 10-2 (H1)."},{name:"Borhammer SDS-Max \xD824 mm og doseringspistol for epoksy",phase:"Dag J08",purpose:"Innst\xF8ping av glatte dybler \xD820 c/c 300 mm i eksisterende rampekant (fuge J1)."},{name:"H\xF8yfrekvent stavvibrator, vibrasjonsbjelke og pussemaskin (helikopter)",phase:"J04, J06 og J09",purpose:"Komprimering av B35 M45 betong og plan st\xE5lglattet overflate for PU-truckhjul."},{name:"Muttertrekker, kalibrert momentn\xF8kkel og sertifisert l\xF8fteutstyr EN 13155",phase:"Dag J10\u2013J13",purpose:"Kontrollert tiltrekking av M20 8.8 / 10.9 bolter (NS-EN 1090 EXC2) og sikker heising."},{name:"Momentstyrte skrutrekkere og platesaks / nibbler",phase:"Dag J12\u2013J15",purpose:"Tett innfesting av TRP 130 takplater og veggplater uten \xE5 brenne sinklaget."},{name:"Multifunksjonell installasjonstester NEK 400 (autorisert elektriker)",phase:"Dag J14",purpose:"Sluttkontroll og samsvarserkl\xE6ring etter flytting av truckladere og LED-belysning."}],en:[{name:"Self-leveling rotary laser and underground utility locator",phase:"PRE-1 & J01-J10",purpose:"Precision flush leveling at +1.05 m across joint J1 and pre-excavation cable check."},{name:"Plate-bearing test rig and compaction gauge",phase:"PRE-1, J02 & J07",purpose:"Verifying subgrade bearing capacity beneath asphalt per TEK17 \xA710-2 (H1)."},{name:"SDS-Max \xD824 mm rotary hammer and structural epoxy dispenser",phase:"Day J08",purpose:"Drilling and anchoring \xD820 smooth dowels at 300 mm centers into existing dock edge."},{name:"High-frequency poker vibrator, screed beam and power trowel",phase:"J04, J06 & J09",purpose:"Consolidating B35 M45 concrete and achieving flat industrial finish for PU wheels."},{name:"Impact wrench, calibrated torque wrench and EN 13155 lifting slings",phase:"Days J10-J13",purpose:"Controlled EN 1090 EXC2 tightening of M20 8.8 / 10.9 bolts and certified lifts."},{name:"Torque-controlled screwdrivers and sheet-metal nibbler",phase:"Days J12-J15",purpose:"Weather-tight fixing of TRP 130 roof deck and cladding without scorching galvanizing."},{name:"NEK 400 multifunction electrical tester (authorized electrician)",phase:"Day J14",purpose:"Statutory testing and certification after relocating forklift chargers and LED lights."}],es:[{name:"L\xE1ser rotativo autonivelante y detector de servicios (kabelp\xE5viser)",phase:"PRE-1 y J01-J10",purpose:"Nivelaci\xF3n exacta a +1,05 m en la junta J1 y detecci\xF3n previa a excavar."},{name:"Equipo de ensayo de placa de carga y dens\xEDmetro de compactaci\xF3n",phase:"PRE-1, J02 y J07",purpose:"Comprobaci\xF3n de capacidad portante bajo el asfalto seg\xFAn TEK17 \xA710-2 (H1)."},{name:"Rotomartillo SDS-Max \xD824 mm y pistola de inyecci\xF3n epoxi",phase:"Jornada J08",purpose:"Anclaje de pasadores lisos \xD820 cada 300 mm en el borde del muelle actual."},{name:"Vibrador de alta frecuencia, regla vibrante y fratasadora mec\xE1nica",phase:"J04, J06 y J09",purpose:"Compactaci\xF3n del hormig\xF3n B35 M45 y planitud industrial para ruedas de poliuretano."},{name:"Llave de impacto, llave dinamom\xE9trica calibrada y eslingas EN 13155",phase:"Jornadas J10-J13",purpose:"Apriete controlado EN 1090 EXC2 de pernos M20 8.8 / 10.9 e izado seguro."},{name:"Atornilladoras con control de par y recortadora de chapa (nibbler)",phase:"Jornadas J12-J15",purpose:"Fijaci\xF3n estanca de cubierta TRP 130 y cerramiento sin da\xF1ar el galvanizado."},{name:"Analizador multifunci\xF3n de instalaciones el\xE9ctricas NEK 400",phase:"Jornada J14",purpose:"Verificaci\xF3n reglamentaria tras reubicar cargadores de apiladores y luminarias LED."}]},nodes:{"Adjacent dock deck crop":{no:"Tilst\xF8tende rampeplate (utsnitt)",en:"Adjacent dock deck (crop)",es:"Superficie muelle contiguo (recorte)"},"Adjacent dock face crop":{no:"Tilst\xF8tende rampefront (utsnitt)",en:"Adjacent dock front face (crop)",es:"Frente muelle contiguo (recorte)"},"Asfalto existente cortado (eps)":{no:"Eksisterende asfalt (sk\xE5ret kant) (EPS)",en:"Saw-cut existing asphalt (EPS)",es:"Asfalto existente cortado (EPS)"},"Asfalto existente cortado (mineral)":{no:"Eksisterende asfalt (sk\xE5ret kant) (pukk)",en:"Saw-cut existing asphalt (rock fill)",es:"Asfalto existente cortado (piedra)"},"Bloques EPS de ingenieria S150 (0.65 m)":{no:"Lettfylling EPS S150 (0,65 m)",en:"Engineered EPS S150 blocks (0.65 m)",es:"Bloques EPS de ingenier\xEDa S150 (0,65 m)"},"Brown upper rear patch":{no:"Eksisterende bakveggfelt (brunt panel)",en:"Existing rear wall brown patch",es:"Panel superior trasero existente"},"Capa granular drenante pukk 8/16 (0.20 m)":{no:"Drenerende lag pukk 8/16 (0,20 m)",en:"8/16 granular drainage bed (0.20 m)",es:"Cama granular drenante pukk 8/16 (0,20 m)"},"Correa horizontal lateral nueva 1 (Z=2.09m)":{no:"Ny horisontal gavl\xE5s 1 (Z = 2,09 m)",en:"New left horizontal wall girt 1 (Z = 2.09 m)",es:"Correa horizontal lateral nueva 1 (Z = 2,09 m)"},"Correa horizontal lateral nueva 2 (Z=3.40m)":{no:"Ny horisontal gavl\xE5s 2 (Z = 3,40 m)",en:"New left horizontal wall girt 2 (Z = 3.40 m)",es:"Correa horizontal lateral nueva 2 (Z = 3,40 m)"},"Correa horizontal trasera nueva 1 (Z=2.09m)":{no:"Ny horisontal bakvegg\xE5s 1 (Z = 2,09 m)",en:"New rear horizontal wall girt 1 (Z = 2.09 m)",es:"Correa horizontal trasera nueva 1 (Z = 2,09 m)"},"Correa horizontal trasera nueva 2 (Z=3.40m)":{no:"Ny horisontal bakvegg\xE5s 2 (Z = 3,40 m)",en:"New rear horizontal wall girt 2 (Z = 3.40 m)",es:"Correa horizontal trasera nueva 2 (Z = 3,40 m)"},"Corrugated roof sheet zone 1":{no:"Eksisterende trapesplate tak sone 1",en:"Existing corrugated roof sheet zone 1",es:"Chapa cubierta existente zona 1"},"Corrugated roof sheet zone 2":{no:"Eksisterende trapesplate tak sone 2",en:"Existing corrugated roof sheet zone 2",es:"Chapa cubierta existente zona 2"},"Cruz San Andres lateral trasera 1 (X=-2.91)":{no:"Nytt vindkryss gavlvegg bak 1 (X = -2,91 m)",en:"New left rear wall X-brace 1 (X = -2.91 m)",es:"Cruz San Andr\xE9s lateral trasera 1 (X = -2,91 m)"},"Cruz San Andres lateral trasera 2 (X=-2.91)":{no:"Nytt vindkryss gavlvegg bak 2 (X = -2,91 m)",en:"New left rear wall X-brace 2 (X = -2.91 m)",es:"Cruz San Andr\xE9s lateral trasera 2 (X = -2,91 m)"},"Cruz San Andres trasera nueva 1 (X=-2.91 a X=0)":{no:"Nytt bakre vindkryss 1 (X = -2,91 til 0)",en:"New rear corner X-brace 1 (X = -2.91 to 0)",es:"Cruz San Andr\xE9s trasera nueva 1 (X = -2,91 a 0)"},"Cruz San Andres trasera nueva 2 (X=-2.91 a X=0)":{no:"Nytt bakre vindkryss 2 (X = -2,91 til 0)",en:"New rear corner X-brace 2 (X = -2.91 to 0)",es:"Cruz San Andr\xE9s trasera nueva 2 (X = -2,91 a 0)"},"Cruz arriostramiento cubierta nueva 1 (X=-2.91 a X=0)":{no:"Nytt takvindkryss 1 (X = -2,91 til 0)",en:"New roof diaphragm X-brace 1 (X = -2.91 to 0)",es:"Cruz arriostramiento cubierta nueva 1 (X = -2,91 a 0)"},"Cruz arriostramiento cubierta nueva 2 (X=-2.91 a X=0)":{no:"Nytt takvindkryss 2 (X = -2,91 til 0)",en:"New roof diaphragm X-brace 2 (X = -2.91 to 0)",es:"Cruz arriostramiento cubierta nueva 2 (X = -2,91 a 0)"},"Dock deck surface":{no:"Eksisterende rampeplate",en:"Existing dock deck surface",es:"Superficie del muelle existente"},"Dock deck surface at the new joint":{no:"Eksisterende rampeplate ved ny fuge J1",en:"Existing dock deck at new joint J1",es:"Superficie del muelle junto a junta J1"},"Drenaje perimetral PE 110 (eps)":{no:"Omfangsdren PE \xD8110 (EPS)",en:"Perimeter land drain PE \xD8110 (EPS)",es:"Drenaje perimetral PE \xD8110 (EPS)"},"Drenaje perimetral PE 110 (mineral)":{no:"Omfangsdren PE \xD8110 (pukk)",en:"Perimeter land drain PE \xD8110 (rock fill)",es:"Drenaje perimetral PE \xD8110 (piedra)"},"First open-front post":{no:"Eksisterende fremre hoveds\xF8yle (akse 2)",en:"Existing first open-front column",es:"Primer pilar frontal abierto existente"},"First open-front post visible foot plate":{no:"Fotplate p\xE5 fremre hoveds\xF8yle (akse 2)",en:"First open-front column base plate",es:"Placa base del primer pilar frontal"},"First roof bay X brace 1":{no:"Eksisterende takvindkryss felt 1 (stang 1)",en:"Existing roof bay X-brace 1",es:"Cruz de cubierta vano 1 (barra 1)"},"First roof bay X brace 2":{no:"Eksisterende takvindkryss felt 1 (stang 2)",en:"Existing roof bay X-brace 2",es:"Cruz de cubierta vano 1 (barra 2)"},"First transverse cantilever rafter":{no:"Eksisterende tverrg\xE5ende utkragerbjelke",en:"Existing transverse cantilever rafter",es:"Viga transversal voladiza existente"},"Front blue corner flashing":{no:"Eksisterende bl\xE5tt hj\xF8rnebeslag front",en:"Existing front blue corner flashing",es:"Remate azul de esquina frontal existente"},"Front blue corner flashing return leg":{no:"Eksisterende bl\xE5tt hj\xF8rnebeslag front (retur)",en:"Existing front blue flashing return",es:"Retorno de remate azul frontal existente"},"Front concrete dock face":{no:"Eksisterende fremre betongfront p\xE5 rampe",en:"Existing front concrete dock face",es:"Frente de hormig\xF3n del muelle existente"},"Front concrete dock face at the new joint":{no:"Eksisterende rampefront ved ny fuge J1",en:"Existing front dock face at joint J1",es:"Frente del muelle junto a junta J1"},"Front eave beam":{no:"Eksisterende fremre takutstikkbjelke",en:"Existing front eave beam",es:"Viga de alero frontal existente"},"Front eave beam crop":{no:"Eksisterende fremre takutstikkbjelke (utsnitt)",en:"Existing front eave beam (crop)",es:"Viga de alero frontal (recorte)"},"Junta blindada montacargas J1 (eps)":{no:"Pansret truckfuge J1 (L 80\xD780\xD78) (EPS)",en:"Armored forklift joint J1 (L 80\xD780\xD78) (EPS)",es:"Junta blindada para montacargas J1 (EPS)"},"Junta blindada montacargas J1 (mineral)":{no:"Pansret truckfuge J1 (L 80\xD780\xD78) (pukk)",en:"Armored forklift joint J1 (L 80\xD780\xD78) (rock fill)",es:"Junta blindada para montacargas J1 (piedra)"},"Junta blindada montacargas J1 (terminada)":{no:"Pansret truckfuge J1 (L 80\xD780\xD78) (ferdigstilt)",en:"Armored forklift joint J1 (L 80\xD780\xD78) (finished)",es:"Junta blindada para montacargas J1 (terminada)"},"Leading edge fascia 1":{no:"Eksisterende forkantbeslag tak 1",en:"Existing leading-edge roof fascia 1",es:"Remate frontal de cubierta 1"},"Leading edge fascia 2":{no:"Eksisterende forkantbeslag tak 2",en:"Existing leading-edge roof fascia 2",es:"Remate frontal de cubierta 2"},"Left closed-bay X brace 1":{no:"Eksisterende gavl-vindkryss 1 (X = 0)",en:"Existing left wall X-brace 1 (X = 0)",es:"Cruz lateral existente 1 (X = 0)"},"Left closed-bay X brace 2":{no:"Eksisterende gavl-vindkryss 2 (X = 0)",en:"Existing left wall X-brace 2 (X = 0)",es:"Cruz lateral existente 2 (X = 0)"},"Left concrete plinth return":{no:"Eksisterende betongkant venstre gavl",en:"Existing left concrete plinth return",es:"Retorno de z\xF3calo de hormig\xF3n existente"},"Left continuous wall girt 1":{no:"Eksisterende vegg\xE5s venstre gavl 1 (X = 0)",en:"Existing left wall girt 1 (X = 0)",es:"Correa lateral existente 1 (X = 0)"},"Left continuous wall girt 2":{no:"Eksisterende vegg\xE5s venstre gavl 2 (X = 0)",en:"Existing left wall girt 2 (X = 0)",es:"Correa lateral existente 2 (X = 0)"},"Left corner post":{no:"Eksisterende fremre hj\xF8rnes\xF8yle (X = 0)",en:"Existing left front corner column (X = 0)",es:"Pilar esquinero frontal existente (X = 0)"},"Left corner post visible foot plate":{no:"Fotplate fremre hj\xF8rnes\xF8yle (X = 0)",en:"Left front corner column base plate",es:"Placa base pilar frontal (X = 0)"},"Left covered rafter":{no:"Eksisterende gavlbjelke over rampe (X = 0)",en:"Existing left covered rafter (X = 0)",es:"Viga transversal cubierta existente (X = 0)"},"Left eave tip plate":{no:"Eksisterende endeplate takutstikk (X = 0)",en:"Existing left eave tip plate (X = 0)",es:"Placa de remate alero existente (X = 0)"},"Left end cladding bay 1":{no:"Eksisterende gavlplater felt 1 (X = 0)",en:"Existing left end cladding bay 1 (X = 0)",es:"Chapa lateral existente pa\xF1o 1 (X = 0)"},"Left end cladding bay 2":{no:"Eksisterende gavlplater felt 2 (X = 0)",en:"Existing left end cladding bay 2 (X = 0)",es:"Chapa lateral existente pa\xF1o 2 (X = 0)"},"Left overhang edge beam":{no:"Eksisterende utkragerbjelke venstre (X = 0)",en:"Existing left overhang edge beam (X = 0)",es:"Viga voladiza izquierda existente (X = 0)"},"Left rear corner post":{no:"Eksisterende bakre hj\xF8rnes\xF8yle (X = 0)",en:"Existing left rear corner column (X = 0)",es:"Pilar esquinero trasero existente (X = 0)"},"Left rear corner post visible foot plate":{no:"Fotplate bakre hj\xF8rnes\xF8yle (X = 0)",en:"Left rear corner column base plate",es:"Placa base pilar trasero (X = 0)"},"Left roof edge flashing":{no:"Eksisterende vindski venstre takkant",en:"Existing left roof edge flashing",es:"Remate lateral de cubierta existente"},"Left roof-to-cladding flashing":{no:"Eksisterende overgangsbeslag tak/vegg",en:"Existing roof-to-cladding flashing",es:"Remate encuentro cubierta-fachada"},"Left wall intermediate post":{no:"Eksisterende melloms\xF8yle gavl (X = 0)",en:"Existing left wall intermediate post (X = 0)",es:"Poste intermedio lateral existente (X = 0)"},"Left wall intermediate post visible foot plate":{no:"Fotplate melloms\xF8yle gavl (X = 0)",en:"Left intermediate post base plate",es:"Placa base poste intermedio (X = 0)"},"Losa armada de rodadura B35 M45 (eps)":{no:"Armert industrigulv B35 M45 (t = 200 mm) (EPS)",en:"Reinforced B35 M45 industrial slab (200 mm) (EPS)",es:"Losa armada de rodadura B35 M45 (EPS)"},"Losa armada de rodadura B35 M45 (mineral)":{no:"Armert industrigulv B35 M45 (t = 200 mm) (pukk)",en:"Reinforced B35 M45 industrial slab (200 mm) (rock fill)",es:"Losa armada de rodadura B35 M45 (piedra)"},"Losa armada de rodadura B35 M45 (terminada)":{no:"Armert industrigulv B35 M45 (t = 200 mm) (ferdigstilt)",en:"Reinforced B35 M45 industrial slab (200 mm) (finished)",es:"Losa armada de rodadura B35 M45 (terminada)"},"Luminaria LED estanca nueva 1":{no:"Ny IP65 LED-armatur 1",en:"New IP65 LED luminaire 1",es:"Luminaria LED estanca nueva 1"},"Luminaria LED estanca nueva 2":{no:"Ny IP65 LED-armatur 2",en:"New IP65 LED luminaire 2",es:"Luminaria LED estanca nueva 2"},"Main rear post":{no:"Eksisterende bakre hoveds\xF8yle (akse 2)",en:"Existing main rear column",es:"Pilar principal trasero existente"},"Main rear post visible foot plate":{no:"Fotplate bakre hoveds\xF8yle (akse 2)",en:"Main rear column base plate",es:"Placa base pilar principal trasero"},"Middle longitudinal roof beam":{no:"Eksisterende midtre langsg\xE5ende takbjelke",en:"Existing middle longitudinal roof beam",es:"Viga longitudinal central de techo existente"},"Middle longitudinal roof beam crop":{no:"Midtre langsg\xE5ende takbjelke (utsnitt)",en:"Middle longitudinal roof beam (crop)",es:"Viga longitudinal central (recorte)"},"New blue front corner trim":{no:"Nytt bl\xE5tt hj\xF8rnebeslag front (X = -2,91 m)",en:"New blue front corner trim (X = -2.91 m)",es:"Nuevo remate azul frontal (X = -2,91 m)"},"New blue rear corner trim":{no:"Nytt bl\xE5tt hj\xF8rnebeslag bak (X = -2,91 m)",en:"New blue rear corner trim (X = -2.91 m)",es:"Nuevo remate azul trasero (X = -2,91 m)"},"New corrugated roof":{no:"Nye selvb\xE6rende takplater TRP 130",en:"New self-supporting TRP 130 roof deck",es:"Nueva cubierta autoportante TRP 130"},"New front roof lip":{no:"Nytt fremre forkantbeslag tak (3,00 m)",en:"New front roof leading fascia (3.00 m)",es:"Nuevo remate frontal de cubierta (3,00 m)"},"New outer end cladding":{no:"Ny gavlvegg i st\xE5lplater (X = -2,91 m)",en:"New outer left gable cladding (X = -2.91 m)",es:"Nuevo cerramiento lateral exterior (X = -2,91 m)"},"New rear cladding":{no:"Ny bakvegg i st\xE5lplater (3,00 m felt)",en:"New rear wall cladding (3.00 m bay)",es:"Nuevo cerramiento trasero (vano 3,00 m)"},"Open-face longitudinal beam":{no:"Eksisterende fremre langsg\xE5ende takbjelke",en:"Existing open-face longitudinal beam",es:"Viga longitudinal frontal existente"},"Open-face longitudinal beam crop":{no:"Fremre langsg\xE5ende takbjelke (utsnitt)",en:"Open-face longitudinal beam (crop)",es:"Viga longitudinal frontal (recorte)"},"Pilar esquina frontal nuevo X=-2.91 (SHS 160x160)":{no:"Ny fremre hj\xF8rnes\xF8yle X = -2,91 m (SHS 160)",en:"New front corner column X = -2.91 m (SHS 160)",es:"Pilar esquinero frontal nuevo X = -2,91 m (SHS 160)"},"Pilar esquina trasera nuevo X=-2.91 (SHS 160x160)":{no:"Ny bakre hj\xF8rnes\xF8yle X = -2,91 m (SHS 160)",en:"New rear corner column X = -2.91 m (SHS 160)",es:"Pilar esquinero trasero nuevo X = -2,91 m (SHS 160)"},"Placa base Pilar esquina frontal nuevo ":{no:"Fotplate ny fremre hj\xF8rnes\xF8yle (X = -2,91 m)",en:"New front corner column base plate",es:"Placa base pilar frontal nuevo"},"Placa base Pilar esquina frontal nuevo":{no:"Fotplate ny fremre hj\xF8rnes\xF8yle (X = -2,91 m)",en:"New front corner column base plate",es:"Placa base pilar frontal nuevo"},"Placa base Pilar esquina trasera nuevo ":{no:"Fotplate ny bakre hj\xF8rnes\xF8yle (X = -2,91 m)",en:"New rear corner column base plate",es:"Placa base pilar trasero nuevo"},"Placa base Pilar esquina trasera nuevo":{no:"Fotplate ny bakre hj\xF8rnes\xF8yle (X = -2,91 m)",en:"New rear corner column base plate",es:"Placa base pilar trasero nuevo"},"Placa remate alero nueva X=-2.91":{no:"Ny endeplate takutstikk (X = -2,91 m)",en:"New eave tip plate (X = -2.91 m)",es:"Placa remate de alero nueva (X = -2,91 m)"},"Placa y anclajes M20 B1 Esq Frontal X=-3 (eps)":{no:"Forankringsplate B1 (M20, fremre hj\xF8rne X = -3) (EPS)",en:"Base plate & M20 anchors B1 (front corner X = -3) (EPS)",es:"Placa y anclajes M20 B1 esquina frontal X = -3 (EPS)"},"Placa y anclajes M20 B1 Esq Frontal X=-3 (mineral)":{no:"Forankringsplate B1 (M20, fremre hj\xF8rne X = -3) (pukk)",en:"Base plate & M20 anchors B1 (front corner X = -3) (rock fill)",es:"Placa y anclajes M20 B1 esquina frontal X = -3 (piedra)"},"Placa y anclajes M20 B2 Intermedio Lat X=-3 (eps)":{no:"Forankringsplate B2 (M20, gavl mellom X = -3) (EPS)",en:"Base plate & M20 anchors B2 (mid gable X = -3) (EPS)",es:"Placa y anclajes M20 B2 intermedio X = -3 (EPS)"},"Placa y anclajes M20 B2 Intermedio Lat X=-3 (mineral)":{no:"Forankringsplate B2 (M20, gavl mellom X = -3) (pukk)",en:"Base plate & M20 anchors B2 (mid gable X = -3) (rock fill)",es:"Placa y anclajes M20 B2 intermedio X = -3 (piedra)"},"Placa y anclajes M20 B3 Esq Trasera X=-3 (eps)":{no:"Forankringsplate B3 (M20, bakre hj\xF8rne X = -3) (EPS)",en:"Base plate & M20 anchors B3 (rear corner X = -3) (EPS)",es:"Placa y anclajes M20 B3 esquina trasera X = -3 (EPS)"},"Placa y anclajes M20 B3 Esq Trasera X=-3 (mineral)":{no:"Forankringsplate B3 (M20, bakre hj\xF8rne X = -3) (pukk)",en:"Base plate & M20 anchors B3 (rear corner X = -3) (rock fill)",es:"Placa y anclajes M20 B3 esquina trasera X = -3 (piedra)"},"Placa y anclajes M20 B5 Portal Frontal X=0 (eps)":{no:"Forankringsplate B5 (M20, fremre akse X = 0) (EPS)",en:"Base plate & M20 anchors B5 (front X = 0) (EPS)",es:"Placa y anclajes M20 B5 portal frontal X = 0 (EPS)"},"Placa y anclajes M20 B5 Portal Frontal X=0 (mineral)":{no:"Forankringsplate B5 (M20, fremre akse X = 0) (pukk)",en:"Base plate & M20 anchors B5 (front X = 0) (rock fill)",es:"Placa y anclajes M20 B5 portal frontal X = 0 (piedra)"},"Placa y anclajes M20 B6 Thick Frame Trasero X=0 (eps)":{no:"Forankringsplate B6 (M20, hoveds\xF8yle X = 0) (EPS)",en:"Base plate & M20 anchors B6 (Thick Frame X = 0) (EPS)",es:"Placa y anclajes M20 B6 Thick Frame trasero X = 0 (EPS)"},"Placa y anclajes M20 B6 Thick Frame Trasero X=0 (mineral)":{no:"Forankringsplate B6 (M20, hoveds\xF8yle X = 0) (pukk)",en:"Base plate & M20 anchors B6 (Thick Frame X = 0) (rock fill)",es:"Placa y anclajes M20 B6 Thick Frame trasero X = 0 (piedra)"},"Poste intermedio lateral nuevo X=-2.91 (SHS 130x130)":{no:"Ny melloms\xF8yle gavl X = -2,91 m (SHS 130)",en:"New left intermediate post X = -2.91 m (SHS 130)",es:"Poste intermedio lateral nuevo X = -2,91 m (SHS 130)"},"Puntal inclinado exterior nuevo X=-2.91":{no:"Ny utvendig skr\xE5stiver X = -2,91 m",en:"New exterior inclined prop X = -2.91 m",es:"Puntal inclinado exterior nuevo X = -2,91 m"},"Rafter strip light":{no:"Eksisterende lysarmatur under bjelke",en:"Existing rafter strip light",es:"Luminaria existente bajo viga"},"Rear blue corner flashing":{no:"Eksisterende bl\xE5tt hj\xF8rnebeslag bak",en:"Existing rear blue corner flashing",es:"Remate azul trasero existente"},"Rear blue corner flashing return leg":{no:"Eksisterende bl\xE5tt hj\xF8rnebeslag bak (retur)",en:"Existing rear blue flashing return",es:"Retorno remate azul trasero existente"},"Rear continuous wall girt 1":{no:"Eksisterende bakvegg\xE5s 1",en:"Existing rear wall girt 1",es:"Correa trasera existente 1"},"Rear continuous wall girt 1 crop":{no:"Eksisterende bakvegg\xE5s 1 (utsnitt)",en:"Existing rear wall girt 1 (crop)",es:"Correa trasera existente 1 (recorte)"},"Rear continuous wall girt 2":{no:"Eksisterende bakvegg\xE5s 2",en:"Existing rear wall girt 2",es:"Correa trasera existente 2"},"Rear continuous wall girt 2 crop":{no:"Eksisterende bakvegg\xE5s 2 (utsnitt)",en:"Existing rear wall girt 2 (crop)",es:"Correa trasera existente 2 (recorte)"},"Rear longitudinal roof beam":{no:"Eksisterende bakre langsg\xE5ende takbjelke",en:"Existing rear longitudinal roof beam",es:"Viga longitudinal trasera existente"},"Rear longitudinal roof beam crop":{no:"Bakre langsg\xE5ende takbjelke (utsnitt)",en:"Rear longitudinal roof beam (crop)",es:"Viga longitudinal trasera (recorte)"},"Rear wall cladding 01":{no:"Eksisterende bakveggpanel 01",en:"Existing rear wall cladding 01",es:"Chapa muro trasero existente 01"},"Rear wall cladding 02":{no:"Eksisterende bakveggpanel 02",en:"Existing rear wall cladding 02",es:"Chapa muro trasero existente 02"},"Rear wall cladding 03":{no:"Eksisterende bakveggpanel 03",en:"Existing rear wall cladding 03",es:"Chapa muro trasero existente 03"},"Rear wall cladding 04":{no:"Eksisterende bakveggpanel 04",en:"Existing rear wall cladding 04",es:"Chapa muro trasero existente 04"},"Rear wall cladding 05":{no:"Eksisterende bakveggpanel 05",en:"Existing rear wall cladding 05",es:"Chapa muro trasero existente 05"},"Rear wall cladding 06":{no:"Eksisterende bakveggpanel 06",en:"Existing rear wall cladding 06",es:"Chapa muro trasero existente 06"},"Rear wall post 01":{no:"Eksisterende bakveggs\xF8yle 01",en:"Existing rear wall post 01",es:"Poste muro trasero existente 01"},"Rear wall post 02":{no:"Eksisterende bakveggs\xF8yle 02",en:"Existing rear wall post 02",es:"Poste muro trasero existente 02"},"Rear wall post 03":{no:"Eksisterende bakveggs\xF8yle 03",en:"Existing rear wall post 03",es:"Poste muro trasero existente 03"},"Rear wall post 04":{no:"Eksisterende bakveggs\xF8yle 04",en:"Existing rear wall post 04",es:"Poste muro trasero existente 04"},"Relleno mineral compactado pukk 0/32 (0.85 m)":{no:"Komprimert pukk 0/32 (0,85 m)",en:"Compacted 0/32 crushed rock fill (0.85 m)",es:"Relleno mineral compactado pukk 0/32 (0,85 m)"},"Ringmur frontal continuo B35 M45":{no:"Gjennomg\xE5ende fremre ringmur B35 M45",en:"Continuous front ringmur B35 M45",es:"Ringmur frontal continuo B35 M45"},"Ringmur frontal der (eps)":{no:"Fremre ringmur h\xF8yre del (B35 M45) (EPS)",en:"Front ringmur right segment (B35 M45) (EPS)",es:"Ringmur frontal derecho (B35 M45) (EPS)"},"Ringmur frontal der (mineral)":{no:"Fremre ringmur h\xF8yre del (B35 M45) (pukk)",en:"Front ringmur right segment (B35 M45) (rock fill)",es:"Ringmur frontal derecho (B35 M45) (piedra)"},"Ringmur frontal izq (eps)":{no:"Fremre ringmur venstre del (B35 M45) (EPS)",en:"Front ringmur left segment (B35 M45) (EPS)",es:"Ringmur frontal izquierdo (B35 M45) (EPS)"},"Ringmur frontal izq (mineral)":{no:"Fremre ringmur venstre del (B35 M45) (pukk)",en:"Front ringmur left segment (B35 M45) (rock fill)",es:"Ringmur frontal izquierdo (B35 M45) (piedra)"},"Ringmur lateral X=-3 (eps)":{no:"Gavlringmur langs X = -3,00 m (B35 M45) (EPS)",en:"Left gable ringmur at X = -3.00 m (B35 M45) (EPS)",es:"Ringmur lateral en X = -3,00 m (B35 M45) (EPS)"},"Ringmur lateral X=-3 (mineral)":{no:"Gavlringmur langs X = -3,00 m (B35 M45) (pukk)",en:"Left gable ringmur at X = -3.00 m (B35 M45) (rock fill)",es:"Ringmur lateral en X = -3,00 m (B35 M45) (piedra)"},"Ringmur lateral X=-3 continuo":{no:"Gjennomg\xE5ende gavlringmur X = -3,00 m",en:"Continuous left gable ringmur X = -3.00 m",es:"Ringmur lateral continuo X = -3,00 m"},"Ringmur posterior (eps)":{no:"Bakre ringmur (B35 M45) (EPS)",en:"Rear perimeter ringmur (B35 M45) (EPS)",es:"Ringmur posterior (B35 M45) (EPS)"},"Ringmur posterior (mineral)":{no:"Bakre ringmur (B35 M45) (pukk)",en:"Rear perimeter ringmur (B35 M45) (rock fill)",es:"Ringmur posterior (B35 M45) (piedra)"},"Ringmur posterior continuo":{no:"Gjennomg\xE5ende bakre ringmur B35 M45",en:"Continuous rear perimeter ringmur B35 M45",es:"Ringmur posterior continuo B35 M45"},"Sloping left edge prop":{no:"Eksisterende utvendig skr\xE5stiver (X = 0)",en:"Existing exterior inclined prop (X = 0)",es:"Puntal inclinado exterior existente (X = 0)"},"Sloping stair handrail 1":{no:"Trapperekkverk skr\xE5stang 1",en:"Sloping stair handrail 1",es:"Barandilla inclinada de escalera 1"},"Sloping stair handrail 1 (reubicada X=-3)":{no:"Trapperekkverk skr\xE5stang 1 (flyttet til X = -3)",en:"Sloping stair handrail 1 (relocated X = -3)",es:"Barandilla inclinada de escalera 1 (reubicada X = -3)"},"Sloping stair handrail 2":{no:"Trapperekkverk skr\xE5stang 2",en:"Sloping stair handrail 2",es:"Barandilla inclinada de escalera 2"},"Sloping stair handrail 2 (reubicada X=-3)":{no:"Trapperekkverk skr\xE5stang 2 (flyttet til X = -3)",en:"Sloping stair handrail 2 (relocated X = -3)",es:"Barandilla inclinada de escalera 2 (reubicada X = -3)"},"Stair landing handrail 1":{no:"Rekkverk \xF8vre trapperepos 1",en:"Upper stair landing handrail 1",es:"Barandilla descansillo escalera 1"},"Stair landing handrail 1 (reubicada X=-3)":{no:"Rekkverk \xF8vre trapperepos 1 (flyttet til X = -3)",en:"Upper stair landing handrail 1 (relocated X = -3)",es:"Barandilla descansillo escalera 1 (reubicada X = -3)"},"Stair landing handrail 2":{no:"Rekkverk \xF8vre trapperepos 2",en:"Upper stair landing handrail 2",es:"Barandilla descansillo escalera 2"},"Stair landing handrail 2 (reubicada X=-3)":{no:"Rekkverk \xF8vre trapperepos 2 (flyttet til X = -3)",en:"Upper stair landing handrail 2 (relocated X = -3)",es:"Barandilla descansillo escalera 2 (reubicada X = -3)"},"Stair railing post 1.1":{no:"Rekkverksstolpe trapp 1.1",en:"Stair railing post 1.1",es:"Poste barandilla escalera 1.1"},"Stair railing post 1.1 (reubicada X=-3)":{no:"Rekkverksstolpe trapp 1.1 (flyttet til X = -3)",en:"Stair railing post 1.1 (relocated X = -3)",es:"Poste barandilla escalera 1.1 (reubicada X = -3)"},"Stair railing post 1.2":{no:"Rekkverksstolpe trapp 1.2",en:"Stair railing post 1.2",es:"Poste barandilla escalera 1.2"},"Stair railing post 1.2 (reubicada X=-3)":{no:"Rekkverksstolpe trapp 1.2 (flyttet til X = -3)",en:"Stair railing post 1.2 (relocated X = -3)",es:"Poste barandilla escalera 1.2 (reubicada X = -3)"},"Stair railing post 2.1":{no:"Rekkverksstolpe trapp 2.1",en:"Stair railing post 2.1",es:"Poste barandilla escalera 2.1"},"Stair railing post 2.1 (reubicada X=-3)":{no:"Rekkverksstolpe trapp 2.1 (flyttet til X = -3)",en:"Stair railing post 2.1 (relocated X = -3)",es:"Poste barandilla escalera 2.1 (reubicada X = -3)"},"Stair railing post 2.2":{no:"Rekkverksstolpe trapp 2.2",en:"Stair railing post 2.2",es:"Poste barandilla escalera 2.2"},"Stair railing post 2.2 (reubicada X=-3)":{no:"Rekkverksstolpe trapp 2.2 (flyttet til X = -3)",en:"Stair railing post 2.2 (relocated X = -3)",es:"Poste barandilla escalera 2.2 (reubicada X = -3)"},"Stair side stringer 1":{no:"Trappevange 1",en:"Stair side stringer 1",es:"Zanca lateral de escalera 1"},"Stair side stringer 1 (reubicada X=-3)":{no:"Trappevange 1 (flyttet til X = -3)",en:"Stair side stringer 1 (relocated X = -3)",es:"Zanca lateral de escalera 1 (reubicada X = -3)"},"Stair side stringer 2":{no:"Trappevange 2",en:"Stair side stringer 2",es:"Zanca lateral de escalera 2"},"Stair side stringer 2 (reubicada X=-3)":{no:"Trappevange 2 (flyttet til X = -3)",en:"Stair side stringer 2 (relocated X = -3)",es:"Zanca lateral de escalera 2 (reubicada X = -3)"},"Stair tread 01":{no:"Trappetrinn 01",en:"Stair tread 01",es:"Pelda\xF1o de escalera 01"},"Stair tread 01 (reubicada X=-3)":{no:"Trappetrinn 01 (flyttet til X = -3)",en:"Stair tread 01 (relocated X = -3)",es:"Pelda\xF1o de escalera 01 (reubicada X = -3)"},"Stair tread 02":{no:"Trappetrinn 02",en:"Stair tread 02",es:"Pelda\xF1o de escalera 02"},"Stair tread 02 (reubicada X=-3)":{no:"Trappetrinn 02 (flyttet til X = -3)",en:"Stair tread 02 (relocated X = -3)",es:"Pelda\xF1o de escalera 02 (reubicada X = -3)"},"Stair tread 03":{no:"Trappetrinn 03",en:"Stair tread 03",es:"Pelda\xF1o de escalera 03"},"Stair tread 03 (reubicada X=-3)":{no:"Trappetrinn 03 (flyttet til X = -3)",en:"Stair tread 03 (relocated X = -3)",es:"Pelda\xF1o de escalera 03 (reubicada X = -3)"},"Stair tread 04":{no:"Trappetrinn 04",en:"Stair tread 04",es:"Pelda\xF1o de escalera 04"},"Stair tread 04 (reubicada X=-3)":{no:"Trappetrinn 04 (flyttet til X = -3)",en:"Stair tread 04 (relocated X = -3)",es:"Pelda\xF1o de escalera 04 (reubicada X = -3)"},"Stair tread 05":{no:"Trappetrinn 05",en:"Stair tread 05",es:"Pelda\xF1o de escalera 05"},"Stair tread 05 (reubicada X=-3)":{no:"Trappetrinn 05 (flyttet til X = -3)",en:"Stair tread 05 (relocated X = -3)",es:"Pelda\xF1o de escalera 05 (reubicada X = -3)"},"Stair upper landing":{no:"\xD8vre trapperepos",en:"Upper stair landing",es:"Descansillo superior de escalera"},"Stair upper landing (reubicada X=-3)":{no:"\xD8vre trapperepos (flyttet til X = -3)",en:"Upper stair landing (relocated X = -3)",es:"Descansillo superior de escalera (reubicada X = -3)"},"Suspended strip light 1.1":{no:"Eksisterende LED-armatur 1.1",en:"Existing suspended strip light 1.1",es:"Luminaria suspendida 1.1"},"Suspended strip light 1.2":{no:"Eksisterende LED-armatur 1.2",en:"Existing suspended strip light 1.2",es:"Luminaria suspendida 1.2"},"Suspended strip light 2.1":{no:"Eksisterende LED-armatur 2.1",en:"Existing suspended strip light 2.1",es:"Luminaria suspendida 2.1"},"Suspended strip light 2.2":{no:"Eksisterende LED-armatur 2.2",en:"Existing suspended strip light 2.2",es:"Luminaria suspendida 2.2"},"Thick Frame \xB7 Columna maestra trasera X=0 (HEB 220 acoplada)":{no:"Thick Frame \xB7 Forsterket hoveds\xF8yle X = 0 (HEB)",en:"Thick Frame \xB7 Master rear column X = 0 (HEB)",es:"Thick Frame \xB7 Columna maestra trasera X = 0 (HEB)"},"Thick Frame \xB7 Placa base trasera X=0":{no:"Thick Frame \xB7 Forsterket fotplate bak X = 0",en:"Thick Frame \xB7 Reinforced rear base plate X = 0",es:"Thick Frame \xB7 Placa base trasera X = 0"},"Viga alero frontal prolongada":{no:"Forlenget fremre takutstikkbjelke (3,00 m)",en:"Extended front eave beam (3.00 m)",es:"Viga de alero frontal prolongada"},"Viga longitudinal central prolongada Y=2.76":{no:"Forlenget midtre langsg\xE5ende takbjelke (Y = 2,76 m)",en:"Extended middle longitudinal roof beam (Y = 2.76 m)",es:"Viga longitudinal central prolongada (Y = 2,76 m)"},"Viga longitudinal frontal prolongada":{no:"Forlenget fremre langsg\xE5ende takbjelke",en:"Extended front longitudinal roof beam",es:"Viga longitudinal frontal prolongada"},"Viga longitudinal trasera prolongada":{no:"Forlenget bakre langsg\xE5ende takbjelke",en:"Extended rear longitudinal roof beam",es:"Viga longitudinal trasera prolongada"},"Viga transversal cubierta nueva X=-2.91":{no:"Ny tverrbjelke over rampe (X = -2,91 m)",en:"New transverse covered rafter (X = -2.91 m)",es:"Viga transversal de cubierta nueva (X = -2,91 m)"},"Viga voladizo frontal nueva X=-2.91":{no:"Ny fremre utkragerbjelke (X = -2,91 m)",en:"New front cantilever rafter (X = -2.91 m)",es:"Viga voladiza frontal nueva (X = -2,91 m)"},"Visible beam interface plate first frame 1":{no:"Skj\xF8teplate takbjelke akse 2 (1)",en:"Beam splice plate first frame 1",es:"Placa de empalme viga p\xF3rtico 1 (1)"},"Visible beam interface plate first frame 2":{no:"Skj\xF8teplate takbjelke akse 2 (2)",en:"Beam splice plate first frame 2",es:"Placa de empalme viga p\xF3rtico 1 (2)"},"Visible beam interface plate first frame 3":{no:"Skj\xF8teplate takbjelke akse 2 (3)",en:"Beam splice plate first frame 3",es:"Placa de empalme viga p\xF3rtico 1 (3)"},"Visible beam interface plate left 1":{no:"Skj\xF8teplate takbjelke X = 0 (1)",en:"Beam splice plate left frame 1",es:"Placa de empalme viga izquierda (1)"},"Visible beam interface plate left 2":{no:"Skj\xF8teplate takbjelke X = 0 (2)",en:"Beam splice plate left frame 2",es:"Placa de empalme viga izquierda (2)"},"Visible beam interface plate left 3":{no:"Skj\xF8teplate takbjelke X = 0 (3)",en:"Beam splice plate left frame 3",es:"Placa de empalme viga izquierda (3)"},"Zapata corrida frontal (eps)":{no:"Fremre stripefundament (B35 M45) (EPS)",en:"Front strip footing (B35 M45) (EPS)",es:"Zapata corrida frontal (B35 M45) (EPS)"},"Zapata corrida frontal (mineral)":{no:"Fremre stripefundament (B35 M45) (pukk)",en:"Front strip footing (B35 M45) (rock fill)",es:"Zapata corrida frontal (B35 M45) (piedra)"},"Zapata corrida lateral X=-3 (eps)":{no:"Gavl-stripefundament X = -3,00 m (EPS)",en:"Left gable strip footing X = -3.00 m (EPS)",es:"Zapata corrida lateral X = -3,00 m (EPS)"},"Zapata corrida lateral X=-3 (mineral)":{no:"Gavl-stripefundament X = -3,00 m (pukk)",en:"Left gable strip footing X = -3.00 m (rock fill)",es:"Zapata corrida lateral X = -3,00 m (piedra)"},"Zapata corrida posterior reforzada (eps)":{no:"Forsterket bakre stripefundament (X = 0) (EPS)",en:"Reinforced rear strip footing (X = 0) (EPS)",es:"Zapata corrida posterior reforzada (EPS)"},"Zapata corrida posterior reforzada (mineral)":{no:"Forsterket bakre stripefundament (X = 0) (pukk)",en:"Reinforced rear strip footing (X = 0) (rock fill)",es:"Zapata corrida posterior reforzada (piedra)"}},bases:{"Cama nivelante y drenante de piedra triturada 8/16 (0,20 m) bajo EPS.":{no:"Drenerende avrettingslag i pukk 8/16 (0,20 m) under EPS-blokker.",en:"Drainage and leveling bed of crushed rock 8/16 (0.20 m) beneath EPS.",es:"Cama nivelante y drenante de piedra triturada 8/16 (0,20 m) bajo EPS."},"Columna maestra reforzada en esquina trasera X=0 (soporta viga longitudinal y cruz trasera).":{no:"Forsterket hoveds\xF8yle i bakre hj\xF8rne X=0 (b\xE6rer langsg\xE5ende bjelke og bakre vindkryss).",en:"Reinforced master column at rear corner X=0 (supports longitudinal beam and rear X-brace).",es:"Columna maestra reforzada en esquina trasera X=0 (soporta viga longitudinal y cruz trasera)."},"Concept allows matching rear closure. Extent requires survey.":{no:"Konseptet \xE5pner for tilsvarende bakvegg. N\xF8yaktig omfang m\xE5 verifiseres ved innm\xE5ling.",en:"Concept allows matching rear closure. Exact extent requires site survey.",es:"El concepto contempla cierre trasero equivalente. Su alcance exacto requiere levantamiento."},"Contradiagonal de diafragma de cubierta en el nuevo vano de 3,00 m.":{no:"Motdiagonal i takskivens vindavstivning over det nye feltet p\xE5 3,00 m.",en:"Counter-diagonal of roof diaphragm bracing across the new 3.00 m bay.",es:"Contradiagonal de diafragma de cubierta en el nuevo vano de 3,00 m."},"Contradiagonal en mitad trasera del muro lateral X=-2,91 m (mitad frontal despejada).":{no:"Motdiagonal i bakre halvdel av ny gavlvegg X=-2,91 m (fremre halvdel holdes \xE5pen).",en:"Counter-diagonal in rear half of new left end wall X=-2.91 m (front half kept clear).",es:"Contradiagonal en mitad trasera del muro lateral X=-2,91 m (mitad frontal despejada)."},"Contradiagonal trasera en el nuevo pano (X=-2,91 a 0,00 m).":{no:"Bakre motdiagonal i det nye 3,00 m feltet (X=-2,91 til 0,00 m).",en:"Rear counter-diagonal inside the new 3.00 m bay (X=-2.91 to 0.00 m).",es:"Contradiagonal trasera en el nuevo pa\xF1o (X=-2,91 a 0,00 m)."},"Correa horizontal continua en el nuevo cierre lateral X = -2,91 m.":{no:"Gjennomg\xE5ende horisontal vegg\xE5s i ny gavlvegg ved X = -2,91 m.",en:"Continuous horizontal wall girt in the new left end wall at X = -2.91 m.",es:"Correa horizontal continua en el nuevo cierre lateral X = -2,91 m."},"Cruz de San Andres en mitad trasera del muro lateral X=-2,91 m (identica a 1 \xB7 Existente).":{no:"Vindkryss i bakre halvdel av ny gavlvegg X=-2,91 m (identisk geometri med eksisterende).",en:"X-brace in rear half of new left end wall X=-2.91 m (matching existing dock framing).",es:"Cruz de San Andr\xE9s en mitad trasera del muro lateral X=-2,91 m (id\xE9ntica al estado existente)."},"Diagonal de diafragma de cubierta en el nuevo vano de 3,00 m.":{no:"Diagonal i takskivens vindavstivning over det nye feltet p\xE5 3,00 m.",en:"Roof diaphragm bracing diagonal across the new 3.00 m bay.",es:"Diagonal de diafragma de cubierta en el nuevo vano de 3,00 m."},"Escalera existente desmontada y reubicada al nuevo extremo X = -3,00 m.":{no:"Eksisterende st\xE5ltrapp demontert og flyttet til ny gavlende ved X = -3,00 m.",en:"Existing steel access stair dismantled and relocated to the new outer end X = -3.00 m.",es:"Escalera existente desmontada y reubicada al nuevo extremo X = -3,00 m."},"Existing photo model with its nominal end set to the frame axis for the opening concept.":{no:"Eksisterende fotobasert modell tilpasset rammeaksen for \xE5pningskonseptet.",en:"Existing photo-based model aligned to the frame axis for the opening concept.",es:"Modelo existente basado en fotos ajustado al eje del p\xF3rtico para la apertura."},"Existing stair position for access review. Retention, clearance and relocation are unresolved.":{no:"Eksisterende trappeplassering i n\xE5v\xE6rende tilstand f\xF8r flytting til X = -3,00 m.",en:"Existing stair position prior to relocation to the new outer end X = -3.00 m.",es:"Posici\xF3n actual de la escalera antes de su reubicaci\xF3n al extremo X = -3,00 m."},"Junta blindada a ras (L 80x80x8 + pasadores lisos \xD820 c/c 300 mm).":{no:"Plan pansret truckfuge (dobbel L 80\xD780\xD78 og glatte dybler \xD820 c/c 300 mm).",en:"Flush armored forklift joint (twin L 80\xD780\xD78 angles + smooth \xD820 dowels @ 300 mm).",es:"Junta blindada a ras (L 80\xD780\xD78 y pasadores lisos \xD820 c/c 300 mm)."},"Losa industrial armada e = 200 mm a cota provisional +1,05 m, acabado fratasado.":{no:"Armert industrigulv t = 200 mm p\xE5 forel\xF8pig kote +1,05 m, st\xE5lglattet overflate.",en:"Reinforced 200 mm industrial slab at provisional level +1.05 m, power-troweled finish.",es:"Losa industrial armada e = 200 mm a cota provisional +1,05 m, acabado fratasado."},"Losa industrial armada e = 200 mm a cota provisional +1,05 m.":{no:"Armert industrigulv t = 200 mm p\xE5 forel\xF8pig kote +1,05 m.",en:"Reinforced 200 mm industrial slab at provisional level +1.05 m.",es:"Losa industrial armada e = 200 mm a cota provisional +1,05 m."},"Luminaria LED industrial IP65 bajo viga longitudinal nueva.":{no:"Ny IP65 industri-LED armatur montert under forlenget langsg\xE5ende takbjelke.",en:"New IP65 industrial LED luminaire mounted beneath extended longitudinal roof beam.",es:"Luminaria LED industrial IP65 bajo nueva viga longitudinal."},"Matching outer end cladding shown for comparison. Confirm with owner.":{no:"Tilsvarende platekledning p\xE5 ny yttervegg. Detaljer bekreftes med byggherre.",en:"Matching outer end wall cladding shown for review. Confirm profile and finish with owner.",es:"Cerramiento exterior equivalente mostrado para evaluaci\xF3n. Confirmar con el propietario."},"Muro perimetral de contencion en hormigon armado B35 M45 (e = 250 mm).":{no:"Armert ringmur i konstruksjonsbetong B35 M45 (t = 250 mm).",en:"Reinforced concrete perimeter stem wall (ringmur) B35 M45 (t = 250 mm).",es:"Muro perimetral de contenci\xF3n en hormig\xF3n armado B35 M45 (e = 250 mm)."},"Muro perimetral frontal continuo en hormigon armado B35 M45 (e = 250 mm).":{no:"Gjennomg\xE5ende fremre ringmur i armert betong B35 M45 (t = 250 mm).",en:"Continuous front perimeter ringmur in reinforced concrete B35 M45 (t = 250 mm).",es:"Muro perimetral frontal continuo en hormig\xF3n armado B35 M45 (e = 250 mm)."},"Muro perimetral lateral continuo en hormigon armado B35 M45.":{no:"Gjennomg\xE5ende gavlringmur i armert betong B35 M45 langs X = -3,00 m.",en:"Continuous left gable ringmur in reinforced concrete B35 M45.",es:"Muro perimetral lateral continuo en hormig\xF3n armado B35 M45."},"Muro perimetral lateral en hormigon armado B35 M45 (e = 250 mm).":{no:"Gavlringmur i armert betong B35 M45 (t = 250 mm).",en:"Left end perimeter ringmur in reinforced concrete B35 M45 (t = 250 mm).",es:"Muro perimetral lateral en hormig\xF3n armado B35 M45 (e = 250 mm)."},"Muro perimetral posterior continuo en hormigon armado B35 M45.":{no:"Gjennomg\xE5ende bakre ringmur i armert betong B35 M45.",en:"Continuous rear perimeter ringmur in reinforced concrete B35 M45.",es:"Muro perimetral posterior continuo en hormig\xF3n armado B35 M45."},"Muro perimetral posterior en hormigon armado B35 M45 (e = 250 mm).":{no:"Bakre ringmur i armert betong B35 M45 (t = 250 mm).",en:"Rear perimeter ringmur in reinforced concrete B35 M45 (t = 250 mm).",es:"Muro perimetral posterior en hormig\xF3n armado B35 M45 (e = 250 mm)."},"Pavimento asfaltico existente cortado con sierra fuera de la traza de zapata.":{no:"Eksisterende asfaltdekke sk\xE5ret rent med v\xE5tsag utenfor fundamentsonen.",en:"Existing asphalt pavement saw-cut cleanly outside the strip footing zone.",es:"Pavimento asf\xE1ltico existente cortado con sierra fuera de la traza de zapata."},"Pilar esquinero igual al existente, apoyado sobre el ringmur.":{no:"Hj\xF8rnes\xF8yle tilsvarende eksisterende dimensjon, forankret til ringmur.",en:"Corner column matching existing profile, anchored onto the concrete ringmur.",es:"Pilar esquinero igual al existente, apoyado sobre el ringmur."},"Placa base con 4 pernos M20 8.8.":{no:"Fotplate i st\xE5l med 4 stk. ankerbolter M20 8.8.",en:"Steel base plate with 4\xD7 M20 grade 8.8 anchor bolts.",es:"Placa base con 4 pernos M20 8.8."},"Placa base de acero S355 con anclajes M20 8.8 sobre pedestal armado.":{no:"Fotplate i S355 st\xE5l med M20 8.8 ankerbolter p\xE5 armert betongsokkel.",en:"S355 steel base plate with M20 8.8 anchors on reinforced concrete pedestal.",es:"Placa base de acero S355 con anclajes M20 8.8 sobre pedestal armado."},"Placa base reforzada con anclajes M20.":{no:"Forsterket fotplate med M20 forankringsbolter.",en:"Reinforced base plate with M20 anchor bolts.",es:"Placa base reforzada con anclajes M20."},"Poste intermedio lateral exacto al existente en Y = 2,81 m.":{no:"Melloms\xF8yle i gavlvegg ved Y = 2,81 m, identisk med eksisterende vegg.",en:"Intermediate gable wall post at Y = 2.81 m matching existing framing.",es:"Poste intermedio lateral id\xE9ntico al existente en Y = 2,81 m."},"Profile and placement interpreted from photographs. Section dimensions assumed.":{no:"Profil og plassering tolket fra befaringfoto. Eksakte tverrsnitt verifiseres ved innm\xE5ling.",en:"Profile and placement interpreted from site photographs. Exact sections require survey.",es:"Perfil y posici\xF3n interpretados desde fotograf\xEDas. Dimensiones sujetas a levantamiento."},"Prolongacion continua a ras de viga longitudinal de techo.":{no:"Kontinuerlig forlengelse i flukt med eksisterende langsg\xE5ende takbjelke.",en:"Flush continuous extension of existing longitudinal roof beam.",es:"Prolongaci\xF3n continua a ras de la viga longitudinal de techo."},"Prolongacion continua de correa horizontal trasera existente hasta X = -2,91 m.":{no:"Kontinuerlig forlengelse av eksisterende horisontal bakvegg\xE5s frem til X = -2,91 m.",en:"Continuous extension of existing rear horizontal wall girt to X = -2.91 m.",es:"Prolongaci\xF3n continua de la correa horizontal trasera existente hasta X = -2,91 m."},"Relleno granular compactado 0/32 por tongadas (0,85 m). Presion media total 22,0 kPa.":{no:"Komprimert pukk 0/32 lagt lagvis (0,85 m). Gjennomsnittlig grunnlast 22,0 kPa.",en:"Compacted 0/32 crushed rock fill placed in lifts (0.85 m). Mean ground pressure 22.0 kPa.",es:"Relleno granular compactado 0/32 por tongadas (0,85 m). Presi\xF3n media total 22,0 kPa."},"Relleno ligero EPS Lettfylling S150 (EN 14933, 0,65 m). Presion media total 9,65 kPa (-56%).":{no:"Lettfylling i EPS S150 (NS-EN 14933, 0,65 m). Gjennomsnittlig grunnlast 9,65 kPa (\u221256 %).",en:"Lightweight EPS S150 geofoam fill (EN 14933, 0.65 m). Mean ground pressure 9.65 kPa (-56%).",es:"Relleno ligero EPS S150 (EN 14933, 0,65 m). Presi\xF3n media total 9,65 kPa (-56 %)."},"Replica exacta del perfil y pendiente existentes desplazada a X = -2,91 m.":{no:"Eksakt kopi av eksisterende takprofil og helning flyttet til akse X = -2,91 m.",en:"Exact match of existing roof profile and slope replicated at axis X = -2.91 m.",es:"R\xE9plica exacta del perfil y pendiente existentes desplazada al eje X = -2,91 m."},"Surface appearance matches R2. Material specification and weather details require design.":{no:"Visuell utforming tilsvarende eksisterende bygg. Material- og beslagsdetaljer fastsettes i detaljprosjektering.",en:"Surface appearance matched to existing structure. Final flashing details set in detailed design.",es:"Apariencia adaptada al edificio actual. Remates y sellados a confirmar en proyecto de ejecuci\xF3n."},"Tuberia ranurada PE 110/95 con grava drenante 16/32 y geotextil N2.":{no:"Slisset drensr\xF8r PE 110/95 omhyllet med drensgrus 16/32 og fiberduk N2.",en:"Slotted PE 110/95 land drain surrounded by 16/32 drainage gravel and N2 geotextile.",es:"Tuber\xEDa ranurada PE 110/95 con grava drenante 16/32 y geotextil N2."},"Unica cruz trasera en el nuevo pano (X=-2,91 a 0,00 m), formando esquina arriostrada simetrica sin tocar el muro existente.":{no:"Enkelt bakre vindkryss i det nye 3,00 m feltet (X=-2,91 til 0,00 m), som danner symmetrisk avstivningshj\xF8rne uten inngrep i eksisterende bakvegg.",en:"Single rear X-brace inside the new 3.00 m bay (X=-2.91 to 0.00 m), forming a symmetric corner core without touching the existing rear wall.",es:"\xDAnica cruz trasera en el nuevo pa\xF1o (X=-2,91 a 0,00 m), formando esquina arriostrada sim\xE9trica sin tocar el muro existente."},"Visible continuation of the adjacent bay, cropped at a model limit before the undocumented building end.":{no:"Synlig fortsettelse av tilst\xF8tende byggefag, avgrenset ved modellgrensen.",en:"Visible continuation of the adjacent bay, cropped at the model boundary.",es:"Continuaci\xF3n visible del vano contiguo, acotada en el l\xEDmite del modelo."},"Visible surface interpreted from photographs. Thickness and edge geometry assumed.":{no:"Synlig overflate tolket fra befaringfoto. Tykkelse og kantgeometri verifiseres p\xE5 sted.",en:"Visible surface interpreted from photographs. Exact thickness and edge geometry assumed.",es:"Superficie visible interpretada desde fotograf\xEDas. Espesor y borde sujetos a verificaci\xF3n."},"Zapata corrida armada bajo muro frontal, tras corte y retiro de asfalto.":{no:"Armert stripefundament under fremre ringmur etter asfaltskj\xE6ring og utgraving.",en:"Reinforced strip footing under front ringmur after asphalt saw-cut and excavation.",es:"Zapata corrida armada bajo muro frontal tras corte y retiro de asfalto."},"Zapata corrida armada bajo muro lateral exterior X = -3,00 m.":{no:"Armert stripefundament under ny gavlringmur ved X = -3,00 m.",en:"Reinforced strip footing under new outer gable ringmur at X = -3.00 m.",es:"Zapata corrida armada bajo muro lateral exterior X = -3,00 m."},"Zapata corrida posterior ensanchada bajo Thick Frame X = 0,00 m.":{no:"Utvidet bakre stripefundament under forsterket hoveds\xF8yle (Thick Frame) ved X = 0,00 m.",en:"Widened rear strip footing beneath the Thick Frame master column at X = 0.00 m.",es:"Zapata corrida posterior ensanchada bajo la columna maestra Thick Frame en X = 0,00 m."}}};var ah=["no","en","es"];function oh(){let e=(new URL(location.href).searchParams.get("lang")||"").toLowerCase();if(ah.includes(e))return e;try{let t=(localStorage.getItem("kjerreidvika_lang")||"").toLowerCase();if(ah.includes(t))return t}catch{}return"no"}function lh(i){try{localStorage.setItem("kjerreidvika_lang",i)}catch{}let e=new URL(location.href);e.searchParams.set("lang",i),history.replaceState(null,"",e.toString())}function Fc(i,e){let t=Ir.nodes[i]||Ir.nodes[(i||"").replaceAll("_"," ").trim()];return t&&t[e]?t[e]:(i||"").replaceAll("_"," ").trim()}function ch(i,e){if(!i)return"";let t=Ir.bases[i];return t&&t[e]?t[e]:i}var Wi=Ir,uh={no:{offerPdf:"../extension-R8/Tilbud-DHL-Kjerreidvika-R8-NO.pdf",steelBriefPdf:"../extension-R8/Kjerreidvika-R8-Stalkonstruksjon-Mal-NO.pdf",drawingsPdf:"../extension-R8/drawings/Kjerreidvika-R8-Tegninger-NO.pdf",drawingsDxf:"../extension-R8/drawings/Kjerreidvika-R8-Tegninger-NO.dxf",excel:"../extension-R8/Kjerreidvika-R8-Kalkyle-Fremdrift-DHL-NO.xlsx",step:"../extension-R8/model/Kjerreidvika-R8-Utvidelse-NO.step",ifc:"../extension-R8/model/Kjerreidvika-R8-Utvidelse-NO.ifc"},en:{offerPdf:"../extension-R8/Proposal-DHL-Kjerreidvika-R8-EN.pdf",steelBriefPdf:"../extension-R8/Kjerreidvika-R8-Steel-Dimensions-Brief-EN.pdf",drawingsPdf:"../extension-R8/drawings/Kjerreidvika-R8-Drawings-EN.pdf",drawingsDxf:"../extension-R8/drawings/Kjerreidvika-R8-Drawings-EN.dxf",excel:"../extension-R8/Kjerreidvika-R8-Budget-Schedule-DHL-EN.xlsx",step:"../extension-R8/model/Kjerreidvika-R8-Extension-EN.step",ifc:"../extension-R8/model/Kjerreidvika-R8-Extension-EN.ifc"},es:{offerPdf:"../extension-R8/Oferta-Preliminar-DHL-Kjerreidvika-R8-ES.pdf",steelBriefPdf:"../extension-R8/Kjerreidvika-R8-Dimensiones-Acero-ES.pdf",drawingsPdf:"../extension-R8/drawings/Kjerreidvika-R8-Planos-ES.pdf",drawingsDxf:"../extension-R8/drawings/Kjerreidvika-R8-Planos-ES.dxf",excel:"../extension-R8/Kjerreidvika-R8-Presupuesto-Cronograma-DHL-ES.xlsx",step:"../extension-R8/model/Kjerreidvika-R8-Ampliacion-ES.step",ifc:"../extension-R8/model/Kjerreidvika-R8-Ampliacion-ES.ifc"}},Uc={no:[["C1",'Hoveds\xF8yle bak ("Thick Frame", X = 0, Y = 5 600)',"HEB 240","240 \xD7 240 \xD7 10/17","H = 4 900 mm","1","Fotplate 340\xD7340\xD730 \xB7 4\xD7 M20"],["C2 / C3","Nye hj\xF8rnes\xF8yler gavl (X = -2 910, front og bak)","SHS 160\xD7160\xD78","160 \xD7 160 \xD7 8","H = 5 140 / 4 900 mm","2","Fotplate 300\xD7300\xD720 \xB7 4\xD7 M20"],["C4","Ny melloms\xF8yle i gavlvegg (X = -2 910, Y = 2 815)","SHS 130\xD7130\xD76.3","130 \xD7 130 \xD7 6,3","H = 5 010 mm","1","Fotplate 260\xD7260\xD720 \xB7 4\xD7 M20"],["B1 / B2","Ny tverrg\xE5ende takbjelke (5 600) + utkrager i front (4 020)","IPE 300 / 270","300 \xD7 150 mm","L = 5 600 + 4 020 mm","1 + 1","Total takdybde st\xE5l: 9 620 mm"],["B3 / B6","Forlenget forkantbjelke (Y = -4 020) og bakre takbjelke (Y = 5 600)","IPE 220","220 \xD7 110 mm","L = 2 910 mm","2","Skj\xF8tes i flukt ved X = 0"],["B4 / B5","Forlenget fremre (Y = +60) og midtre takbjelke (Y = +2 760)","IPE 270","270 \xD7 135 mm","L = 2 910 mm","2","Kontinuerlig over 3 000 mm \xE5pning"],["P1","Ny utvendig skr\xE5stiver for takutkraging (X = -2 910)","SHS 100\xD7100\xD76.3","100 \xD7 100 \xD7 6,3","L = 5 240 mm","1","Utstikk dY = 1 450 mm (16,0\xB0)"],["G1 / G2","Gjennomg\xE5ende vegg\xE5ser bak (2\xD7 2 990) og gavl (2\xD7 5 460)","RHS 70\xD755\xD74","70 \xD7 55 \xD7 4","L = 2 990 / 5 460 mm","2 + 2","Kote Z = +2 090 og +3 400 mm"],["X1 / X2","Symmetrisk L-avstivning i vegg (bakfelt + bakre halvdel gavl)","SHS 80\xD780\xD76","80 \xD7 80 \xD7 6","L = 5 460 / 5 430 mm","2 + 2","2 vindkryss \xB7 Fremre gavl \xE5pen"],["X3 / J1","Takvindkryss (SHS 50\xD750\xD74) + Pansret truckfuge J1 (2\xD7 L 80\xD780\xD78)","SHS 50 / L 80","50\xD750\xD74 / 80\xD780\xD78","L = 6 130 / 5 700 mm","2 + 1","Takskive + \xD820 dybler c/c 300"]],en:[["C1",'Master rear column ("Thick Frame", X = 0, Y = 5,600)',"HEB 240","240 \xD7 240 \xD7 10/17","H = 4,900 mm","1","Base plate 340\xD7340\xD730 \xB7 4\xD7 M20"],["C2 / C3","New gable corner pillars (X = -2,910, front & rear)","SHS 160\xD7160\xD78","160 \xD7 160 \xD7 8","H = 5,140 / 4,900 mm","2","Base plate 300\xD7300\xD720 \xB7 4\xD7 M20"],["C4","New gable intermediate post (X = -2,910, Y = 2,815)","SHS 130\xD7130\xD76.3","130 \xD7 130 \xD7 6.3","H = 5,010 mm","1","Base plate 260\xD7260\xD720 \xB7 4\xD7 M20"],["B1 / B2","New transverse gable rafter (5,600) + front cantilever (4,020)","IPE 300 / 270","300 \xD7 150 mm","L = 5,600 + 4,020 mm","1 + 1","Total steel roof depth: 9,620 mm"],["B3 / B6","Extended front eave (Y = -4,020) & rear roof beam (Y = 5,600)","IPE 220","220 \xD7 110 mm","L = 2,910 mm","2","Flush bolted splice at X = 0"],["B4 / B5","Extended front main (Y = +60) & middle roof beam (Y = +2,760)","IPE 270","270 \xD7 135 mm","L = 2,910 mm","2","Continuous across 3,000 mm bay"],["P1","New exterior inclined cantilever prop (X = -2,910)","SHS 100\xD7100\xD76.3","100 \xD7 100 \xD7 6.3","L = 5,240 mm","1","Projection dY = 1,450 mm (16.0\xB0)"],["G1 / G2","Horizontal wall girts: rear (2\xD7 2,990) & gable (2\xD7 5,460)","RHS 70\xD755\xD74","70 \xD7 55 \xD7 4","L = 2,990 / 5,460 mm","2 + 2","Elevations Z = +2,090 & +3,400 mm"],["X1 / X2","Symmetric L-corner wall X-bracing (rear bay + gable rear half)","SHS 80\xD780\xD76","80 \xD7 80 \xD7 6","L = 5,460 / 5,430 mm","2 + 2","2 X-braces \xB7 Gable front half open"],["X3 / J1","Roof diaphragm X-brace (SHS 50\xD74) + Armored floor joint J1","SHS 50 / L 80","50\xD750\xD74 / 80\xD780\xD78","L = 6,130 / 5,700 mm","2 + 1","Roof brace + \xD820 dowels @ 300 mm"]],es:[["C1",'Columna maestra trasera ("Thick Frame", X = 0, Y = 5.600)',"HEB 240","240 \xD7 240 \xD7 10/17","H = 4.900 mm","1","Placa base 340\xD7340\xD730 \xB7 4\xD7 M20"],["C2 / C3","Nuevos pilares esquineros laterales (X = -2.910, frente y fondo)","SHS 160\xD7160\xD78","160 \xD7 160 \xD7 8","H = 5.140 / 4.900 mm","2","Placa base 300\xD7300\xD720 \xB7 4\xD7 M20"],["C4","Nuevo poste intermedio lateral (X = -2.910, Y = 2.815)","SHS 130\xD7130\xD76.3","130 \xD7 130 \xD7 6,3","H = 5.010 mm","1","Placa base 260\xD7260\xD720 \xB7 4\xD7 M20"],["B1 / B2","Nueva viga transversal (5.600) + voladizo frontal (4.020)","IPE 300 / 270","300 \xD7 150 mm","L = 5.600 + 4.020 mm","1 + 1","Fondo total cubierta: 9.620 mm"],["B3 / B6","Vigas prolongadas de alero (Y = -4.020) y trasera (Y = 5.600)","IPE 220","220 \xD7 110 mm","L = 2.910 mm","2","Empalme a ras en X = 0"],["B4 / B5","Vigas prolongadas frontal (Y = +60) y central (Y = +2.760)","IPE 270","270 \xD7 135 mm","L = 2.910 mm","2","Continuas sobre vano de 3.000 mm"],["P1","Nuevo puntal exterior inclinado de voladizo (X = -2.910)","SHS 100\xD7100\xD76.3","100 \xD7 100 \xD7 6,3","L = 5.240 mm","1","Vuelo dY = 1.450 mm (16,0\xB0)"],["G1 / G2","Correas horizontales: fondo (2\xD7 2.990) y lateral (2\xD7 5.460)","RHS 70\xD755\xD74","70 \xD7 55 \xD7 4","L = 2.990 / 5.460 mm","2 + 2","Cotas Z = +2.090 y +3.400 mm"],["X1 / X2","Cruces San Andr\xE9s en L (vano trasero + mitad trasera lateral)","SHS 80\xD780\xD76","80 \xD7 80 \xD7 6","L = 5.460 / 5.430 mm","2 + 2","2 cruces X \xB7 Frente lateral libre"],["X3 / J1","Cruz de techo (SHS 50\xD74) + Junta blindada de piso J1","SHS 50 / L 80","50\xD750\xD74 / 80\xD780\xD78","L = 6.130 / 5.700 mm","2 + 1","Diafragma + pasadores \xD820 c/c 300"]]},Vt={no:{htmlLang:"nb",locale:"nb-NO",headerLabel:"Kjerreidvika \xB7 DHL-lasterampe",activeRev:"Aktiv revisjon",langGroupLabel:"Velg spr\xE5k",h1Sub:"Utvidelse p\xE5 3,00 m i plan med lasterampen ved adkomsttrappen",locLabel:"Koordinater Bergen",stageNavLabel:"Byggefaser revisjon R8",viewOrbit:"3D-visning",viewIsolated:"Isolert del",viewStatic:"Statisk visning",loadingModel:"Laster 3D-modell\u2026",loadingPct:i=>`Laster 3D-modell \xB7 ${i} %`,fitBtn:"Tilpass",resetBtn:"Tilbakestill",zoomIn:"Zoom inn",zoomOut:"Zoom ut",helpDesktop:"Dra eller bruk piltaster for \xE5 rotere \xB7 Rull eller + / \u2212 for zoom",helpTouch:"Dra for \xE5 rotere \xB7 Knip for zoom \xB7 Trykk p\xE5 en del",helpStatic:"Interaktive kontroller krever aktiv 3D-modell",retainedLabel:"Omfang i fasen",civilLink:"Se oppbygning av fundament og gulv \u2193",dashJump:"G\xE5 til prisoverslag, fremdrift og tilbud \u2193",inspectorTitle:"Deler i modellen",partsCount:(i,e,t)=>t?`${e} av ${i} modellerte deler`:`${i} modellerte deler`,filterPlaceholder:"Filtrer deler\u2026",isolate:"Isoler del",showAll:"Vis alle",clearSel:"Fjern valg",basisHeading:"Modellgrunnlag",basisText:"Fotobasert geometri og 3D-kontrollert st\xE5lkonstruksjon (R8). Fundament og gulv bygges ferdig f\xF8r st\xE5lrammen reises.",downloadGlb:"Last ned 3D-modell (.glb) \u2197",civilTitle:"Konstruktiv oppbygning p\xE5 forel\xF8pig kote +1,05 m",civilIntro:"Nytt industrigulv legges i flukt med eksisterende rampe inne i en U-formet ringmur i armert betong (t = 250 mm) med pansret truckfuge J1.",civilEpsTitle:"Lettfylling i EPS S150 blokker (anbefalt)",civilEpsCap:"20 cm armert betongdekke over 65 cm EPS S150 og 20 cm drenerende pukk 8/16. Gjennomsnittlig grunnlast: 9,65 kPa (-56 %).",civilMinTitle:"Komprimert pukk 0/32 (alternativ)",civilMinCap:"20 cm armert betongdekke over 85 cm komprimert pukk 0/32 innenfor ringmuren. Gjennomsnittlig grunnlast: 22,0 kPa.",stages:{existing:{title:"1 \xB7 Eksisterende",retained:"Dagens lasterampe, utvendig trapp ved X = 0,00 m, skr\xE5stiver og lukket gavlvegg med vindkryss.",gate:"F\xF8r byggestart (H1)",condition:"Innm\xE5ling av koter og fall, kabelp\xE5visning, pr\xF8vegraving under asfalt og rydding av plass."},"civil-eps":{title:"2A \xB7 Fundament og dekke (EPS)",retained:"Eksisterende vegg X = 0 forblir lukket og ur\xF8rt. Stripefundament, ringmur B35, EPS S150 (9,65 kPa), gulv 200 mm, fuge J1, ankerbolter M20 og flyttet trapp ved X = -3,00 m.",gate:"F\xF8r st\xE5lmontasje (H2 og H3)",condition:"Dokumenter betongfasthet (\u226570 % fck), plan h\xF8yde ved fuge J1 og innst\xF8pte boltemaler."},"civil-mineral":{title:"2B \xB7 Fundament og dekke (Pukk)",retained:"Eksisterende vegg X = 0 forblir lukket og ur\xF8rt. Stripefundament, ringmur, komprimert pukk 0/32 (22,0 kPa), gulv 200 mm, fuge J1 og flyttet trapp ved X = -3,00 m.",gate:"F\xF8r st\xE5lmontasje (H2 og H3)",condition:"Dokumenter komprimering, betongfasthet (\u226570 % fck) og eksakt niv\xE5 ved fuge J1."},steel:{title:"3 \xB7 Forsterket st\xE5lbygg",retained:"Forsterket hoveds\xF8yle i X = 0, 1 nytt bakre vindkryss, ny gavlvegg X = -2,91 m identisk med eksisterende (1 bakre kryss), 2 vegg\xE5ser, 4 takbjelker, utvendig skr\xE5stiver og TRP 130 tak. Vegg X = 0 fortsatt lukket.",gate:"F\xF8r vegg\xE5pning (H4)",condition:"RIB verifiserer 3D-stabilitet og avstivningsvei f\xF8r eksisterende vegg X = 0 \xE5pnes."},finished:{title:"4 \xB7 Ferdigstilt (DHL)",retained:"Samme rene uttrykk som 1 \xB7 Eksisterende: fri kj\xF8re\xE5pning over pansret fuge J1, symmetrisk avstivningshj\xF8rne (2 vindkryss), 4 gjennomg\xE5ende takbjelker, ny skr\xE5stiver og flyttet trapp ved X = -3,00 m.",gate:"Overlevering til DHL (H5)",condition:"Sluttkontroll av 3D-stabilitet, fuge J1, kj\xF8retest med lastet truck, flyttet el-anlegg og FDV-perm."}},dash:{h2:"Klar lasterampe i flukt med dagens gulv p\xE5 seks uker",subDhl:"Forel\xF8pig teknisk og kommersielt tilbud til DHL i Kjerreidvika (+17,10 m\xB2 netto flate, 3,00 \xD7 5,70 m) med S355 st\xE5lbygg, pansret fuge J1 og 30 dagers gyldighet.",subInt:"Intern kostnads- og marginanalyse: selvkost (26 poster), 10 % adm., 15 % reserve, m\xE5lresultat og eksakt nullpunkt.",modeDhl:"DHL-presentasjon",modeInt:"Intern kalkyle",fillEps:"EPS S150 (anbefalt)",fillMin:"Pukk 0/32",printBtn:"Skriv ut / lagre PDF",kpi1Label:i=>`Forel\xF8pig tilbudspris eks. mva. (${i})`,kpi1Vat:"Inkl. 25 % mva.:",kpi1Fee:i=>`Kommunalt byggesaksgebyr kommer i tillegg (~${i} mva-fritt)`,kpi2Label:"Estimert overlevering til DHL",kpi2Start:"Oppstart Dag 1:",kpi2Meta:(i,e,t,n)=>`${i} kalenderdager (~${e} uker) \xB7 Grunnarbeid: ${t} \xB7 Ferdig: ${n}`,kpi3Label:"Driftsp\xE5virkning p\xE5 DHL-rampen",kpi3Val:"Kun ca. 10 timer",kpi3Meta:"Lasterampen holdes i drift 96 % av byggetiden: 4 t kranheising (J10) og 6 t vegg\xE5pning (J15)",kpi4Label:"Bemanning og arbeidsomfang",kpi4Val:i=>`${i} timeverk`,kpi4Meta:(i,e)=>`${i} aktive dager p\xE5 plass \xB7 2 til ${e} fagarbeidere (7,5 t/dag) og parallell st\xE5lproduksjon`,intTitle:"Intern kontroll av selvkost, margin og tapsgrense",intSub:i=>`Skjult i kundevisning. Prosjektet g\xE5r med tap dersom faktisk totalkostnad overstiger ${i} eks. mva.`,intM1:"Direkte selvkost (26 poster)",intM2:"Adm. (10 %) + usikkerhetsreserve (15 %)",intM2Sub:(i,e)=>`${i} adm. og ${e} reserve`,intM3:"M\xE5lresultat (15,0 % av salgspris)",intM3Sub:i=>`Forventet totalkostnad: ${i}`,intM4:"Buffer f\xF8r nullpunkt (resultat = 0)",intM4Sub:i=>`T\xE5ler inntil +${i} % over direkte selvkost`,intTh1:i=>`Risikoscenario under tilbudspris (${i})`,intTh2:"Direkte selvkost",intTh3:"Faktisk totalkostnad",intTh4:"Netto resultat",intTh5:"Reell margin",intSc1:["Gunstig utfall","(-8 % selvkost og 8 % brukt reserve)"],intSc2:["Basisscenario (m\xE5l)","(0 % avvik og 15 % kalkulert reserve)"],intSc3:["Ugunstig utfall","(+18 % ved skjulte grunnforhold og 25 % reserve)"],tabs:["Oversikt og tilbud","Kalkyle (26 poster)","Fremdrift og bemanning","Maskiner og verkt\xF8y"],stepTitle:"Steg-for-steg gjennomf\xF8ringsplan (byggefaser og kontrollpunkter)",stepSub:"Hver fase l\xE5ses med et obligatorisk kontrollpunkt f\xF8r neste steg starter. Klikk p\xE5 et steg for \xE5 se tilh\xF8rende 3D-modell.",steps:[{n:"Steg 1",stage:"existing",days:"PRE-1 til J05",title:"Forunders\xF8kelse og ringmur",desc:"Innm\xE5ling, pr\xF8vegraving (H1), asfaltskj\xE6ring, drenering PE \xD8110, stripefundament og U-ringmur B35. Eksisterende vegg X=0 forblir lukket.",gate:"H1 \xB7 H2"},{n:"Steg 2",stage:"civil-eps",days:"J06 til J09 + herding",title:"Kjerne EPS/pukk, gulv og fuge J1",desc:"Legging av EPS S150 (-56 % vekt), pansret truckfuge J1 med \xD820 dybler, 200 mm betongdekke (+1,05 m), flyttet trapp og herding til \u226570 % fck.",gate:"H2 \xB7 H3"},{n:"Steg 3",stage:"steel",days:"J10 til J13",title:"St\xE5lbygg S355, tak TRP og vindkryss",desc:"Kranheising (4 t stengning), hoveds\xF8yle X=0, 4 takbjelker, symmetrisk avstivningshj\xF8rne (2 kryss), TRP 130 takplater og ny gavlvegg.",gate:"H4 (RIB)"},{n:"Steg 4",stage:"finished",days:"J14 til J16",title:"Elektro, vegg\xE5pning X=0 og FDV",desc:"NEK 400 flytting av truckladere, kontrollert \xE5pning av vegg X=0 (6 t stengning), pr\xF8vekj\xF8ring med lastet truck og FDV-overlevering.",gate:"H5 \xB7 DHL"}],chapTitle:"Tilbudssum fordelt p\xE5 fagkapitler",chapSubDhl:"Tilbudspriser eks. mva. Klikk p\xE5 et kapittel for \xE5 \xE5pne detaljpostene.",chapSubInt:"Direkte selvkost eks. mva. f\xF8r p\xE5slag og margin.",chapSeeAll:"Se alle 26 poster \u2192",fillTitle:"Halvert vektbelastning p\xE5 eksisterende grunn",fillSub:"Sammenlign lettfylling EPS S150 mot komprimert pukk 0/32 og oppdater hele kalkylen.",optEpsTitle:"Anbefalt valg: lettfylling i EPS S150 blokker",optEpsDesc:"Reduserer permanent grunnlast med 56 % (9,65 vs. 22,0 kPa) og minimerer risiko for differansesetning ved fuge J1 for kun +5 419 NOK (+0,4 %).",optMinTitle:"Konvensjonelt alternativ: komprimert pukk 0/32",optMinDesc:"Tilf\xF8rer 24,8 tonn komprimert pukk (22,0 kPa). Kun aktuelt dersom pr\xF8vegraving H1 dokumenterer fast b\xE6relag eller fjell under asfalten.",ms1:"Forunders\xF8kelse og st\xE5lbestilling",ms2:"Oppstart grunn- og betongarbeid",ms3:"Kranheising st\xE5lbygg (4 t stengning)",ms4:"Vegg\xE5pning X=0 og overlevering DHL",fpTitle:"Fire avklaringer for bindende fastpris",fpIntro:"Gjennomf\xF8res p\xE5 5 til 7 virkedager f\xF8r mobilisering av anleggsmaskiner:",fpList:[["Faktisk innm\xE5ling p\xE5 sted:","bekrefte n\xF8yaktig rampekote (+1,05 m forel\xF8pig) og bakre klaring mot gjerde og fjellskj\xE6ring."],["Pr\xF8vegraving under asfalt (TEK17 \xA7 10-2):","verifisere asfalttykkelse, b\xE6reevne i grunn og kant p\xE5 eksisterende rampe."],["Datablad for DHLs tyngste truck:","bekrefte maks. hjul- og aksellast med PU-hjul for endelig detaljering av gulv og fuge J1."],["Fire bindende lokale tilbud:","bekrefte fastpriser fra grunnentrepren\xF8r, EPS-leverand\xF8r, EN 1090-verksted og elektriker NEK 400."]],excTitle:"Avgrensninger og unntak i tilbudet",excIntro:"F\xF8lgende punkter inng\xE5r ikke med mindre annet avtales skriftlig:",excList:["Kommunalt byggesaksgebyr og eventuell s\xF8knadsprosess (~14 500 NOK mva-fritt, viderefaktureres etter selvkost).","Fjellsprengning, mikropeler eller sanering av uforutsette forurensede masser.","Utbedring av tidligere skader p\xE5 eksisterende lasterampe, tak eller b\xE6resystem.","Tillegg for uavtalt natt-/helgearbeid og flytting av DHLs container p\xE5 venstre side."],boqTitle:i=>`Mengdebeskrivelse og kalkyle for alle 26 poster (${i})`,boqSubDhl:"Kommersielle enhetspriser og delsummer i NOK eks. og inkl. 25 % mva.",boqSubInt:"Direkte utf\xF8relseskostnader (selvkost) f\xF8r administrasjon, reserve og fortjeneste.",boqAllChap:i=>`Alle kapitler (${i})`,boqCollapse:"Lukk alle kapitler",boqExpand:"\xC5pne alle kapitler",boqItemsWord:"poster",boqTh:["Post","Beskrivelse og prisgrunnlag","Mengde","Enh.","Enhetspris","Sum eks. mva.","Sum inkl. mva.","Prisgrunnlag"],boqThIntUnit:"Selvkost/enh.",boqGrandDhl:"Sum forel\xF8pig tilbud hele prosjektet",boqGrandInt:"Sum direkte selvkost (26 poster)",boqGrandFee:i=>`Kommunalt byggesaksgebyr kommer i tillegg: ~${i} (mva-fritt)`,exVat:"eks. mva.",incVat:"inkl. mva.",totExVat:"Totalt eks. mva.",totIncVat:"Totalt inkl. 25 % mva.",schTitle:"Fremdrift dag for dag med 96 % tilgjengelig lasterampe",schSub:(i,e)=>`Normalarbeidsdag i Norge (7,5 t/person): ${i} timeverk fordelt p\xE5 ${e} aktive dager pluss betongherding.`,schFAll:i=>`Alle (${i})`,schFClos:"Med rampep\xE5virkning",schFHolds:"Kontrollpunkter (H1-H5)",ganttTitle:i=>`Byggefaser over 28 virkedager (~${i} uker)`,ganttBars:["Forarbeid, RIB og st\xE5lproduksjon i parallell","Fase 1: asfaltskj\xE6ring, graving og ringmur (J01-J05)","Fase 2: EPS/pukk, fuge J1 og betongdekke (J06-J09)","Betongherding \u226570 % fck (rampe 100 % \xE5pen)","Fase 3: st\xE5lmontasje R8 og takplater TRP (J10-J13)","Fase 4: elektro, vegg\xE5pning X=0 og FDV (J14-J16)"],crewTitle:"Daglig bemanning p\xE5 plass og status for DHL-rampen",legFree:"Rampe fri",legPart:"Delvis avsperret",legFull:"Kort stengning (4 t / 6 t)",schTh:["Dag","Estimert dato","3D-fase","Arbeidsoperasjon","Fag / lag","Pers.","t/pers.","Timeverk","Status DHL-rampe"],toWord:"til",eqTitle:"Maskiner i leie, kran og spesialverkt\xF8y inkludert i prisen",eqSub:"Alle maskinleier, sertifiserte f\xF8rere og lokale transporter i Bergen er inkludert i totalprisen.",eqH1:"Maskiner og utstyr i leie eller underentreprise (8 poster)",eqH2:"Fagverkt\xF8y og m\xE5leutstyr for utf\xF8relse og kontroll (7 systemer)",eqIncluded:"Inkludert i tilbudet",footTitle:"Komplett dokumentasjon p\xE5 norsk klar for m\xF8te med DHL",footSub:i=>`Alle filer er synkronisert med revisjon R8 (${i} eks. mva.).`,steelTitle:"M\xE5lsatte dimensjoner for st\xE5ls\xF8yler, takbjelker og avstivning (S355J2 \xB7 ~2 150 kg)",steelSub:"Nytt st\xE5lfelt 2 910 mm c/c (3 000 mm dekke) \xB7 Total takdybde 9 620 mm (5 600 mm + 4 020 mm takutkraging) \xB7 Varmforsinket NS-EN ISO 1461.",steelPdfBtn:"\xC5pne utskriftsvennlig st\xE5l-PDF (bilder, m\xE5l og tegninger) \u2197",steelTh:["Pos.","Bygningsdel og plassering","St\xE5lprofil","Tverrsnitt (mm)","Lengde / H\xF8yde","Ant.","Knutepunkt / Fotplate"],dlOffer:"\xC5pne tilbud til DHL (PDF)",dlSteelBrief:"St\xE5lm\xE5l og bilder A4 (PDF)",dlDraw:"6 tekniske tegninger A3 (PDF)",dlExcel:"Kalkyle og fremdrift (.xlsx)",dlStep:"3D CAD (.step)",dlIfc:"BIM IFC4 (.ifc)"}},en:{htmlLang:"en",locale:"en-GB",headerLabel:"Kjerreidvika \xB7 DHL Loading Dock",activeRev:"Active revision",langGroupLabel:"Select language",h1Sub:"3.00 m flush loading-dock extension beside the exterior access stair",locLabel:"Bergen coordinates",stageNavLabel:"Revision R8 construction stages",viewOrbit:"3D Orbit View",viewIsolated:"Isolated part",viewStatic:"Static preview",loadingModel:"Loading 3D model\u2026",loadingPct:i=>`Loading 3D model \xB7 ${i}%`,fitBtn:"Fit",resetBtn:"Reset",zoomIn:"Zoom in",zoomOut:"Zoom out",helpDesktop:"Drag or use arrow keys to orbit \xB7 Scroll or + / \u2212 to zoom",helpTouch:"Drag to orbit \xB7 Pinch to zoom \xB7 Tap any part",helpStatic:"Interactive controls require WebGL 3D rendering",retainedLabel:"Stage scope",civilLink:"View foundation & core fill sections \u2193",dashJump:"Jump to budget, timeline & DHL proposal \u2193",inspectorTitle:"Model components",partsCount:(i,e,t)=>t?`${e} of ${i} modeled parts`:`${i} modeled parts`,filterPlaceholder:"Filter components\u2026",isolate:"Isolate",showAll:"Show all",clearSel:"Clear selection",basisHeading:"Model basis",basisText:"Photo-based geometry with 3D-verified R8 steel framing. Foundation and slab are completed prior to steel erection.",downloadGlb:"Download 3D model (.glb) \u2197",civilTitle:"Substructure cross-sections at provisional level +1.05 m",civilIntro:"The new industrial slab sits flush with the existing dock inside a U-shaped reinforced concrete ringmur (t = 250 mm) tied via armored joint J1.",civilEpsTitle:"Lightweight EPS S150 geofoam core (recommended)",civilEpsCap:"20 cm reinforced slab over 65 cm EPS S150 blocks and 20 cm 8/16 drainage bed. Mean ground pressure: 9.65 kPa (-56%).",civilMinTitle:"Compacted crushed rock 0/32 (alternative)",civilMinCap:"20 cm reinforced slab over 85 cm compacted 0/32 rock inside the concrete ringmur. Mean ground pressure: 22.0 kPa.",stages:{existing:{title:"1 \xB7 Existing Dock",retained:"Current loading dock, access stair at X = 0.00 m, exterior inclined prop and closed end wall with X-bracing.",gate:"Pre-construction (H1)",condition:"Site level survey, underground cable scan, trial pit beneath asphalt and left yard clearance."},"civil-eps":{title:"2A \xB7 Foundation & Slab (EPS)",retained:"Existing X = 0 wall remains closed and intact. Strip footing, B35 ringmur, EPS S150 (9.65 kPa), 200 mm slab, joint J1, M20 pedestals and relocated stair at X = -3.00 m.",gate:"Before steel lift (H2 & H3)",condition:"Confirm \u226570% fck cube strength, flush alignment across joint J1 and M20 anchor bolt templates."},"civil-mineral":{title:"2B \xB7 Foundation & Slab (Rock)",retained:"Existing X = 0 wall remains closed and intact. Strip footing, B35 ringmur, compacted 0/32 rock (22.0 kPa), 200 mm slab, joint J1 and relocated stair at X = -3.00 m.",gate:"Before steel lift (H2 & H3)",condition:"Confirm rock compaction, concrete strength (\u226570% fck) and flush joint J1 tolerance."},steel:{title:"3 \xB7 Reinforced Steel Frame",retained:"Reinforced X = 0 column, 1 new rear X-brace, new left gable at X = -2.91 m matching existing framing (1 rear X-brace), 2 continuous girts, 4 roof beams, exterior prop and TRP 130 roof. Wall X = 0 still closed.",gate:"Before opening wall (H4)",condition:"RIB structural engineer signs off 3D wind stability before opening the existing X = 0 wall."},finished:{title:"4 \xB7 Finished (DHL)",retained:"Same clean framing language as 1 \xB7 Existing: flush forklift opening over armored joint J1, symmetric corner bracing (2 X-braces), 4 continuous roof beams, exterior prop and stair at X = -3.00 m.",gate:"Operational handover (H5)",condition:"Final sign-off of 3D stability, joint J1, loaded forklift test, relocated chargers and FDV dossier."}},dash:{h2:"Flush loading-dock extension operational in six weeks",subDhl:"Preliminary technical and commercial proposal for DHL Kjerreidvika (+17.10 m\xB2 usable area, 3.00 \xD7 5.70 m) with S355 steel frame, armored joint J1 and 30-day validity.",subInt:"Internal financial audit: direct cost (26 items), 10% overhead, 15% contingency, target profit margin and exact break-even threshold.",modeDhl:"DHL Presentation",modeInt:"Internal Cost & Margin",fillEps:"EPS S150 (recommended)",fillMin:"Crushed rock 0/32",printBtn:"Print / Save PDF",kpi1Label:i=>`Preliminary Selling Price excl. VAT (${i})`,kpi1Vat:"Incl. 25% VAT:",kpi1Fee:i=>`Municipal permit fee separate (~${i} VAT-exempt)`,kpi2Label:"Estimated Handover to DHL",kpi2Start:"Day 1 Start:",kpi2Meta:(i,e,t,n)=>`${i} calendar days (~${e} wks) \xB7 Civil start: ${t} \xB7 Handover: ${n}`,kpi3Label:"DHL Dock Continuity",kpi3Val:"Only ~10 hours",kpi3Meta:"Dock stays operational 96% of duration: 4 h crane lift (J10) and 6 h X=0 wall opening (J15)",kpi4Label:"Crew & Labor Effort",kpi4Val:i=>`${i} person-hours`,kpi4Meta:(i,e)=>`${i} active site days \xB7 2 to ${e} specialists (7.5 h/day) with parallel steel fabrication`,intTitle:"Internal Direct Cost, Target Margin & Break-Even Audit",intSub:i=>`Hidden in DHL client mode. Project enters net loss if actual total cost exceeds ${i} excl. VAT.`,intM1:"Direct Cost (26 items)",intM2:"Overhead (10%) + Contingency (15%)",intM2Sub:(i,e)=>`${i} overhead & ${e} contingency`,intM3:"Target Net Profit (15.0% on sales)",intM3Sub:i=>`Expected total cost: ${i}`,intM4:"Overrun Buffer to Break-Even (Profit = 0)",intM4Sub:i=>`Absorbs up to +${i}% over Direct Cost`,intTh1:i=>`Sensitivity Scenario under Fixed Offer (${i})`,intTh2:"Direct Cost",intTh3:"Actual Total Cost",intTh4:"Net Profit / Loss",intTh5:"Realized Margin",intSc1:["Favorable outcome","(-8% direct cost & 8% contingency spent)"],intSc2:["Base target scenario","(0% variance & 15% planned contingency)"],intSc3:["Unfavorable outcome","(+18% unforeseen ground works & 25% contingency)"],tabs:["Executive overview","Detailed BOQ (26 items)","Schedule & crew","Plant & tools"],stepTitle:"Step-by-step construction workflow & Hold Points (H1-H5)",stepSub:"Each construction step is released only after its RIB Hold Point is signed off. Click any step to inspect the matching 3D stage.",steps:[{n:"Step 1",stage:"existing",days:"PRE-1 to J05",title:"Survey, excavation & ringmur",desc:"Site survey, trial pit (H1), asphalt saw-cut, PE \xD8110 drain, strip footing and U-ringmur B35. Existing X=0 wall stays closed.",gate:"H1 \xB7 H2"},{n:"Step 2",stage:"civil-eps",days:"J06 to J09 + curing",title:"EPS/rock fill, slab & joint J1",desc:"EPS S150 blocks (-56% weight), armored forklift joint J1 with \xD820 dowels, 200 mm slab (+1.05 m), relocated stair and curing to \u226570% fck.",gate:"H2 \xB7 H3"},{n:"Step 3",stage:"steel",days:"J10 to J13",title:"S355 steel frame, roof & bracing",desc:"Crane lift (4 h closure), X=0 column, 4 roof beams, symmetric L-corner bracing (2 X-braces), TRP 130 roof deck and new gable.",gate:"H4 (RIB)"},{n:"Step 4",stage:"finished",days:"J14 to J16",title:"Electrical, X=0 opening & FDV",desc:"NEK 400 charger relocation, selective X=0 wall opening (6 h closure), loaded forklift crossing trial and final FDV handover.",gate:"H5 \xB7 DHL"}],chapTitle:"Budget distribution by construction chapter",chapSubDhl:"Offer prices excl. VAT. Select any chapter to inspect all line items.",chapSubInt:"Internal direct cost excl. VAT before overhead and profit.",chapSeeAll:"View all 26 items \u2192",fillTitle:"Minimal dead load on existing yard subgrade",fillSub:"Compare lightweight EPS S150 blocks against compacted 0/32 rock and update the full quote live.",optEpsTitle:"Recommended option: engineered EPS S150 blocks",optEpsDesc:"Cuts permanent ground pressure by 56% (9.65 vs. 22.0 kPa) and minimizes differential settlement at joint J1 for just +5,419 NOK (+0.4%).",optMinTitle:"Conventional alternative: compacted rock 0/32",optMinDesc:"Adds 24.8 tonnes of compacted aggregate (22.0 kPa). Recommended only if trial pit H1 confirms competent subgrade down to bedrock.",ms1:"Survey, trial pit & S355 steel order",ms2:"Start of civil & foundation works",ms3:"Steel crane lift (4 h dock closure)",ms4:"Wall X=0 opening & DHL handover",fpTitle:"Four verifications required for binding Fixed Price (Fastpris)",fpIntro:"Completed within 5 to 7 working days prior to civil mobilization:",fpList:[["Actual site topographic survey:","confirm exact dock level (+1.05 m prov.) and rear clearance to perimeter fence and rock slope."],["Sub-asphalt trial pit & bearing test (TEK17 \xA710-2):","verify asphalt thickness, subgrade capacity and existing dock edge geometry."],["Heaviest DHL forklift datasheet:","confirm max polyurethane wheel/axle load for final slab and armored joint J1 detailing."],["Four binding Bergen quotes:","lock firm prices with civil contractor, EPS S150 supplier, EN 1090 steel shop and NEK 400 electrician."]],excTitle:"Explicit scope exclusions",excIntro:"Items outside this preliminary offer unless separately instructed:",excList:["Municipal building permit fees & formal filing (~14,500 NOK VAT-exempt, pass-through at cost if required).","Bulk rock blasting (sprengning), deep micropiling or contaminated soil remediation.","Diversion of undeclared underground utilities or repair of pre-existing dock defects.","Unscheduled night/holiday shift premiums and off-site removal of DHL\u2019s 20 ft yard container."],boqTitle:i=>`Complete 26-item Bill of Quantities (${i})`,boqSubDhl:"Commercial unit rates and subtotals in NOK excl. and incl. 25% Norwegian VAT.",boqSubInt:"Internal direct construction costs prior to overhead, contingency and profit.",boqAllChap:i=>`All chapters (${i})`,boqCollapse:"Collapse chapters",boqExpand:"Expand chapters",boqItemsWord:"items",boqTh:["Code","Item description & pricing basis","Qty","Unit","Offer rate","Subtotal ex. VAT","Total inc. VAT","Rate basis"],boqThIntUnit:"Direct rate",boqGrandDhl:"Total preliminary proposal (full project)",boqGrandInt:"Total internal direct cost (26 items)",boqGrandFee:i=>`Estimated municipal fee separate: ~${i} (VAT-exempt)`,exVat:"ex. VAT",incVat:"inc. VAT",totExVat:"Total excl. VAT",totIncVat:"Total incl. 25% VAT",schTitle:"Day-by-day schedule maintaining 96% dock availability",schSub:(i,e)=>`Standard Norwegian 7.5 h shift: ${i} person-hours across ${e} active site days plus curing.`,schFAll:i=>`All (${i})`,schFClos:"Dock impact only",schFHolds:"Hold Points (H1-H5)",ganttTitle:i=>`Construction phases across 28 working days (~${i} weeks)`,ganttBars:["Pre-construction, RIB & offsite steel fabrication (parallel)","Phase 1: asphalt saw-cut, excavation & ringmur (J01-J05)","Phase 2: EPS/rock fill, joint J1 & 200 mm slab (J06-J09)","Concrete curing \u226570% fck (DHL dock 100% open)","Phase 3: R8 steel erection & TRP 130 roof (J10-J13)","Phase 4: electrical, X=0 opening & handover (J14-J16)"],crewTitle:"Daily site headcount & DHL dock status",legFree:"Dock open",legPart:"Partial cordoning",legFull:"Brief closure (4 h / 6 h)",schTh:["Shift","Est. date","3D Stage","Daily work activity","Trade / crew","Crew","h/pers.","Total HH","DHL dock impact"],toWord:"to",eqTitle:"Rental plant, crane hire & specialized crew tools included",eqSub:"All equipment rentals, certified operators and Bergen transport are 100% included in the total offer.",eqH1:"Hired machinery, lifting plant & subcontracted equipment (8 items)",eqH2:"Specialized crew tooling & QA instrumentation (7 systems)",eqIncluded:"Included in offer",footTitle:"Complete English documentation ready for DHL review",footSub:i=>`All deliverables match revision R8 (${i} excl. VAT).`,steelTitle:"Noted Dimensions of Steel Pillars, Roof Beams & Bracing (S355J2 \xB7 ~2,150 kg)",steelSub:"New steel bay 2,910 mm c/c (3,000 mm slab) \xB7 Total roof depth 9,620 mm (5,600 mm bay + 4,020 mm front cantilever) \xB7 Hot-dip galvanized ISO 1461.",steelPdfBtn:"Open Printable Steel Brief PDF (Photos, Dimensions & Drawings) \u2197",steelTh:["Mark","Structural Member & Position","Profile","Section (mm)","Length / Height","Qty","Connection / Base Plate"],dlOffer:"Open DHL Proposal (PDF)",dlSteelBrief:"Steel Dimensions & Photos (PDF)",dlDraw:"6 Engineering Drawings A3 (PDF)",dlExcel:"Master Budget & Schedule (.xlsx)",dlStep:"3D CAD (.step)",dlIfc:"BIM IFC4 (.ifc)"}},es:{htmlLang:"es",locale:"es-ES",headerLabel:"Kjerreidvika \xB7 Muelle DHL",activeRev:"Revisi\xF3n activa",langGroupLabel:"Seleccionar idioma",h1Sub:"Ampliaci\xF3n de 3,00 m a ras de muelle junto a la escalera",locLabel:"Coordenadas Bergen",stageNavLabel:"Etapas constructivas R8",viewOrbit:"Vista orbital 3D",viewIsolated:"Pieza aislada",viewStatic:"Vista est\xE1tica",loadingModel:"Cargando modelo 3D\u2026",loadingPct:i=>`Cargando modelo 3D \xB7 ${i} %`,fitBtn:"Encuadrar",resetBtn:"Restablecer",zoomIn:"Acercar",zoomOut:"Alejar",helpDesktop:"Arrastra o usa flechas para rotar \xB7 Rueda o + / \u2212 para acercar",helpTouch:"Arrastra para rotar \xB7 Pellizca para zoom \xB7 Toca una pieza",helpStatic:"Los controles interactivos requieren el modelo 3D",retainedLabel:"Alcance de la etapa",civilLink:"Ver soluci\xF3n constructiva de la base \u2193",dashJump:"Ir al presupuesto y cronograma \u2193",inspectorTitle:"Elementos del modelo",partsCount:(i,e,t)=>t?`${e} de ${i} piezas modeladas`:`${i} piezas modeladas`,filterPlaceholder:"Filtrar elementos\u2026",isolate:"Aislar pieza",showAll:"Mostrar todo",clearSel:"Limpiar selecci\xF3n",basisHeading:"Base geom\xE9trica",basisText:"Geometr\xEDa basada en fotograf\xEDas con estructura met\xE1lica R8 verificada en 3D. La base se ejecuta antes del acero.",downloadGlb:"Descargar modelo 3D (.glb) \u2197",civilTitle:"Soluci\xF3n constructiva de la base nivelada a +1,05 m",civilIntro:"El piso nuevo queda enrasado con el muelle actual dentro de un muro perimetral de hormig\xF3n armado (ringmur e = 250 mm) y junta blindada J1.",civilEpsTitle:"N\xFAcleo ligero con bloques EPS S150 (recomendado)",civilEpsCap:"Losa armada de 20 cm sobre 65 cm de EPS S150 y 20 cm de cama drenante. Presi\xF3n media sobre el terreno: 9,65 kPa (-56 %).",civilMinTitle:"Relleno mineral compactado 0/32 (alternativa)",civilMinCap:"Losa armada de 20 cm sobre 85 cm de grava compactada 0/32 dentro del ringmur. Presi\xF3n media sobre el terreno: 22,0 kPa.",stages:{existing:{title:"1 \xB7 Existente",retained:"Muelle actual, escalera en X = 0,00 m, puntal inclinado y muro lateral cerrado con arriostramiento en X.",gate:"Antes de la obra (H1)",condition:"Levantamiento de cotas, localizaci\xF3n de cables, cala bajo asfalto y despeje de acopios."},"civil-eps":{title:"2A \xB7 Base y piso (EPS)",retained:"Muro X = 0 cerrado e intacto. Zapata corrida, ringmur perimetral, EPS S150 (9,65 kPa), losa armada, junta J1, pedestales M20 y escalera en X = -3,00 m.",gate:"Antes de montar acero (H2 y H3)",condition:"Confirmar curado del hormig\xF3n (\u226570 % fck), nivel a ras en J1 y plantillas de anclaje."},"civil-mineral":{title:"2B \xB7 Base y piso (Piedra)",retained:"Muro X = 0 cerrado e intacto. Zapata corrida, ringmur, relleno mineral compactado 0/32 (22,0 kPa), losa armada, junta J1, pedestales y escalera en X = -3,00 m.",gate:"Antes de montar acero (H2 y H3)",condition:"Confirmar compactaci\xF3n del relleno, curado del hormig\xF3n y nivel de junta J1."},steel:{title:"3 \xB7 Acero reforzado",retained:"Pilar X = 0 reforzado, 1 cruz trasera nueva, muro lateral X = -2,91 m igual a existente (1 cruz trasera), 2 correas continuas, 4 vigas de techo, puntal exterior y cubierta TRP. Muro X = 0 a\xFAn cerrado.",gate:"Antes de abrir el muro (H4)",condition:"El RIB verifica la estabilidad 3D antes de abrir el muro X = 0."},finished:{title:"4 \xB7 Terminado (DHL)",retained:"Mismo lenguaje limpio que 1 \xB7 Existente: paso abierto a ras sobre junta J1, esquina arriostrada sim\xE9trica (2 cruces X), 4 vigas de techo continuas, puntal exterior y escalera en X = -3,00 m.",gate:"Entrega operativa (H5)",condition:"Aceptaci\xF3n final de estabilidad 3D, junta blindada J1, prueba con montacargas, cargadores y dossier FDV."}},dash:{h2:"Ampliaci\xF3n operativa a ras de muelle lista en seis semanas",subDhl:"Propuesta preliminar para DHL en Kjerreidvika (+17,10 m\xB2 \xFAtiles, 3,00 \xD7 5,70 m) con estructura S355 arriostrada, junta blindada J1 y validez de 30 d\xEDas.",subInt:"Vista interna de auditor\xEDa financiera: costes directos, contingencia del 15 %, margen objetivo y umbral de equilibrio.",modeDhl:"Presentaci\xF3n DHL",modeInt:"Coste y margen",fillEps:"EPS S150 (recomendado)",fillMin:"Piedra 0/32",printBtn:"Imprimir o guardar PDF",kpi1Label:i=>`Inversi\xF3n total sin IVA (${i})`,kpi1Vat:"Con 25 % MVA:",kpi1Fee:i=>`Tasa municipal aparte (~${i} exenta MVA)`,kpi2Label:"Entrega operativa estimada",kpi2Start:"Inicio D\xEDa 1:",kpi2Meta:(i,e,t,n)=>`${i} d\xEDas naturales (~${e} sem.) \xB7 Obra civil: ${t} \xB7 Entrega: ${n}`,kpi3Label:"Continuidad del muelle DHL",kpi3Val:"Solo ~10 horas",kpi3Meta:"Muelle operativo el 96 % del plazo: 4 h en izado con gr\xFAa (J10) y 6 h al abrir el muro X=0 (J15)",kpi4Label:"Equipo y carga de trabajo",kpi4Val:i=>`${i} HH totales`,kpi4Meta:(i,e)=>`${i} jornadas activas en sitio \xB7 Cuadrilla de 2 a ${e} especialistas (7,5 h/d\xEDa) y acero en paralelo`,intTitle:"Control interno de coste directo, margen y punto de equilibrio",intSub:i=>`Oculto en modo cliente. La obra entra en p\xE9rdida si el coste real ejecutado supera ${i} s/IVA.`,intM1:"Coste directo (26 partidas)",intM2:"Gastos generales (10 %) + contingencia (15 %)",intM2Sub:(i,e)=>`${i} GG y ${e} riesgo`,intM3:"Beneficio neto objetivo (15,0 % s/venta)",intM3Sub:i=>`Coste total previsto: ${i}`,intM4:"Colch\xF3n hasta beneficio cero",intM4Sub:i=>`Admite hasta +${i} % sobre coste directo`,intTh1:i=>`Escenario financiero bajo precio ofertado (${i})`,intTh2:"Coste directo",intTh3:"Coste total real",intTh4:"Resultado neto",intTh5:"Margen real",intSc1:["Favorable","(-8 % en coste directo y 8 % de contingencia consumida)"],intSc2:["Base objetivo","(0 % de desv\xEDo y 15 % de contingencia prevista)"],intSc3:["Desfavorable","(+18 % por hallazgos bajo asfalto y 25 % de contingencia)"],tabs:["Resumen ejecutivo","Presupuesto (26 partidas)","Cronograma y personal","Maquinaria y herramientas"],stepTitle:"Diagrama paso a paso de ejecuci\xF3n y puntos de control (H1-H5)",stepSub:"Cada etapa constructiva se libera tras aprobar su punto de parada RIB. Pulsa cualquier paso para ver su modelo 3D.",steps:[{n:"Paso 1",stage:"existing",days:"PRE-1 a J05",title:"Cala, excavaci\xF3n y ringmur",desc:"Levantamiento, cala bajo asfalto (H1), corte con sierra, drenaje PE \xD8110, zapata corrida y ringmur en U B35. Muro X=0 cerrado.",gate:"H1 \xB7 H2"},{n:"Paso 2",stage:"civil-eps",days:"J06 a J09 + curado",title:"Relleno EPS/piedra, losa y J1",desc:"Bloques EPS S150 (-56 % peso), junta blindada J1 con pasadores \xD820, losa 200 mm (+1,05 m), escalera en X=-3 y curado \u226570 % fck.",gate:"H2 \xB7 H3"},{n:"Paso 3",stage:"steel",days:"J10 a J13",title:"Acero S355, cubierta y cruces",desc:"Izado con gr\xFAa (4 h cierre), pilar X=0, 4 vigas techo, esquina arriostrada en L (2 cruces X), cubierta TRP 130 y fachada nueva.",gate:"H4 (RIB)"},{n:"Paso 4",stage:"finished",days:"J14 a J16",title:"Electricidad, apertura X=0 y FDV",desc:"Traslado NEK 400 de cargadores, apertura selectiva del muro X=0 (6 h cierre), prueba con montacargas cargado y entrega FDV.",gate:"H5 \xB7 DHL"}],chapTitle:"Inversi\xF3n desglosada por cap\xEDtulo constructivo",chapSubDhl:"Precios de oferta sin IVA; selecciona cualquier cap\xEDtulo para inspeccionar sus partidas.",chapSubInt:"Importes internos de coste directo sin IVA.",chapSeeAll:"Ver las 26 partidas \u2192",fillTitle:"M\xEDnima carga sobre el asfalto existente",fillSub:"Comparativa directa entre n\xFAcleo aligerado EPS S150 y relleno mineral tradicional.",optEpsTitle:"Opci\xF3n recomendada: bloques EPS S150",optEpsDesc:"Reduce un 56 % la presi\xF3n sobre la explanada (9,65 kPa frente a 22,0 kPa), minimizando asientos diferenciales en la junta J1 por solo +5 419 NOK (+0,4 %).",optMinTitle:"Alternativa convencional: piedra compactada 0/32",optMinDesc:"Aporta 24,8 toneladas de grava compactada (22,0 kPa). Solo recomendable si la cala previa H1 confirma subbase granular competente.",ms1:"Cala, topograf\xEDa y pedido S355",ms2:"Inicio cimentaci\xF3n y ringmur",ms3:"Izado acero R8 (4 h cierre)",ms4:"Apertura X=0 y entrega DHL",fpTitle:"Cuatro verificaciones previas para cerrar precio fijo (Fastpris)",fpIntro:"Ejecutables en 5 a 7 d\xEDas h\xE1biles antes de movilizar maquinaria en el patio:",fpList:[["Levantamiento real del patio:","confirmar cota exacta del muelle (+1,05 m provisional) y despeje trasero junto a valla y talud de roca."],["Cala y ensayo bajo asfalto (TEK17 \xA710-2):","verificar espesor de pavimento, capacidad portante de subbase y borde interior actual."],["Ficha del montacargas de DHL:","confirmar carga m\xE1xima por rueda de poliuretano para dimensionado definitivo de la junta blindada J1."],["Cierre de cuatro ofertas locales:","confirmaci\xF3n firme con contratista civil, suministro EPS S150, taller EN 1090 y electricista NEK 400."]],excTitle:"Alcance excluido de esta propuesta preliminar",excIntro:"Conceptos no incluidos salvo solicitud expresa o hallazgo geot\xE9cnico:",excList:["Tasas de tramitaci\xF3n municipal (Byggesaksgebyr ~14 500 NOK exenta de MVA, refacturable al coste si aplica).","Voladura de roca (sprengning), micropilotes o saneo de suelos contaminados no visibles en superficie.","Desv\xEDo de conducciones enterradas no declaradas o reparaci\xF3n de patolog\xEDas previas de la nave actual.","Recargos por trabajo nocturno o festivo no acordado y traslado del contenedor mar\xEDtimo de DHL."],boqTitle:i=>`Mediciones y presupuesto de las 26 partidas (${i})`,boqSubDhl:"Precios unitarios y subtotales de oferta comercial en NOK sin y con 25 % MVA.",boqSubInt:"Importes de coste directo interno antes de gastos generales, contingencia y beneficio.",boqAllChap:i=>`Todos los cap\xEDtulos (${i})`,boqCollapse:"Contraer cap\xEDtulos",boqExpand:"Expandir cap\xEDtulos",boqItemsWord:"partidas",boqTh:["C\xF3digo","Partida y referencia t\xE9cnica","Cantidad","Unidad","P.U. oferta","Subtotal s/IVA","Total c/IVA","Base de precio"],boqThIntUnit:"Coste unitario",boqGrandDhl:"Total propuesta proyecto completo",boqGrandInt:"Total coste directo interno",boqGrandFee:i=>`Tasa municipal estimada aparte: ~${i} (exenta de MVA)`,exVat:"s/IVA",incVat:"c/IVA",totExVat:"Total sin IVA",totIncVat:"Total con 25 % MVA",schTitle:"Secuencia de obra con el muelle operativo al 96 %",schSub:(i,e)=>`Jornada laboral noruega de 7,5 h/persona: ${i} horas-persona en ${e} jornadas activas m\xE1s curado estructural.`,schFAll:i=>`Todas (${i})`,schFClos:"Afectaci\xF3n muelle",schFHolds:"Control RIB (H1-H5)",ganttTitle:i=>`Fases constructivas sobre 28 d\xEDas h\xE1biles (~${i} semanas)`,ganttBars:["Pre-obra, RIB y fabricaci\xF3n de acero en paralelo","Fase 1: corte de asfalto, excavaci\xF3n y ringmur (J01-J05)","Fase 2: n\xFAcleo EPS/piedra, junta J1 y losa (J06-J09)","Curado de hormig\xF3n \u226570 % fck (muelle 100 % libre)","Fase 3: izado de acero R8 y cubierta TRP (J10-J13)","Fase 4: electricidad, apertura X=0 y entrega (J14-J16)"],crewTitle:"Personal diario en sitio y disponibilidad del muelle",legFree:"Muelle libre",legPart:"Acotado parcial",legFull:"Cierre puntual (4 h / 6 h)",schTh:["Jornada","Fecha estimada","Etapa en visor","Actividad ejecutada","Especialidad","Personas","h/pers.","Total HH","Operaci\xF3n muelle DHL"],toWord:"a",eqTitle:"Medios de elevaci\xF3n, maquinaria en alquiler y utillaje incluidos",eqSub:"Todos los equipos, operadores certificados y transportes locales en Bergen forman parte del presupuesto ofertado.",eqH1:"Maquinaria y equipos en alquiler o subcontrata (8 partidas)",eqH2:"Herramientas de cuadrilla e instrumentaci\xF3n de control (7 sistemas)",eqIncluded:"Incluido en oferta",footTitle:"Documentaci\xF3n ejecutiva en espa\xF1ol lista para reuni\xF3n",footSub:i=>`Todos los entregables reflejan la revisi\xF3n R8 (${i} s/IVA).`,steelTitle:"Dimensiones Acotadas de Pilares, Vigas de Cubierta y Cruces (S355J2 \xB7 ~2.150 kg)",steelSub:"Nuevo vano acero 2.910 mm e/e (losa 3.000 mm) \xB7 Fondo total cubierta 9.620 mm (5.600 mm + 4.020 mm voladizo) \xB7 Galvanizado EN ISO 1461.",steelPdfBtn:"Abrir PDF Imprimible de Acero (Fotos, Medidas y Planos) \u2197",steelTh:["Marca","Elemento Estructural y Ubicaci\xF3n","Perfil","Secci\xF3n (mm)","Longitud / Altura","Ud.","Uni\xF3n / Placa Base"],dlOffer:"Abrir oferta ejecutiva DHL (PDF)",dlSteelBrief:"Medidas Acero y Fotos (PDF)",dlDraw:"Planos A3 (PDF)",dlExcel:"Excel maestro (.xlsx)",dlStep:"CAD 3D (.step)",dlIfc:"BIM IFC4 (.ifc)"}}};var Co=.25,Oc=.1,hh=.15,fh=.15,kv=(1+Oc)*(1+hh)/(1-fh),dh=14500;function qe(i,e){return Math.round(i).toLocaleString(e)+" NOK"}function on(i,e,t=1){return Number(i).toLocaleString(e,{minimumFractionDigits:t,maximumFractionDigits:t})}function pi(i,e){let[t,n,s]=i.split("-").map(Number),r=new Date(Date.UTC(t,n-1,s)),a=l=>{let c=l.getUTCMonth()+1,u=l.getUTCDate();return c===12&&(u===24||u===25||u===26||u===31)||c===1&&u===1};for(;r.getUTCDay()===0||r.getUTCDay()===6||a(r);)r.setUTCDate(r.getUTCDate()+1);let o=e-1;for(;o>0;)r.setUTCDate(r.getUTCDate()+1),r.getUTCDay()!==0&&r.getUTCDay()!==6&&!a(r)&&(o-=1);return r}function kr(i,e){return i.toLocaleDateString(e,{day:"2-digit",month:"short",year:"numeric",timeZone:"UTC"})}function Xi(i,e){return i.toLocaleDateString(e,{day:"2-digit",month:"2-digit",timeZone:"UTC"})}function Bc(i,e="no"){let t=i==="eps",s=(Wi.boq[e]||Wi.boq.no).reduce((v,m)=>v+(t?m.qtyEps:m.qtyMin)*m.unitCost,0),r=s*Oc,a=s+r,o=a*hh,l=a+o,c=l/(1-fh),u=c-l,d=c*Co,h=c+d,p=o+u,g=(v,m)=>{let f=s*(1+v),T=f*Oc,E=(f+T)*m,x=f+T+E,A=c-x;return{cd:f,tc:x,pf:A,marginPct:100*A/c}};return{directCost:s,overhead:r,subCdGg:a,contingency:o,totalCost:l,profit:u,sellingExVat:c,vat:d,sellingIncVat:h,breakEvenOverrun:p,breakEvenPctCd:100*p/s,scenarios:{favorable:g(-.08,.08),base:g(0,.15),desfavorable:g(.18,.25)}}}function ph(i,e="no"){let t=document.getElementById("r8-project-dashboard");if(!t)return{setLanguage(){}};t.hidden=!1;let n={lang:e,viewMode:"dhl",fillOption:i==="civil-mineral"?"mineral":"eps",activeTab:"overview",startDate:"2026-11-30",chapterFilter:"all",boqExpanded:!0,scheduleFilter:"all"};function s(){let r=n.lang,a=Vt[r],o=a.dash,l=a.locale,c=uh[r],u=Wi.boq[r],d=Wi.schedule[r],h=Wi.equipment[r],p=Wi.tools[r];t.lang=a.htmlLang;let g=Bc(n.fillOption,r),v=Bc("eps",r),m=Bc("mineral",r),f=n.viewMode==="internal",T=f?1:kv,E=f?g.directCost:g.sellingExVat,x=n.fillOption==="eps"?"EPS S150":r==="no"?"Pukk 0/32":r==="en"?"Rock 0/32":"Piedra 0/32",A=pi(n.startDate,1),R=pi(n.startDate,6),k=pi(n.startDate,22),F=pi(n.startDate,28),S=Math.round((F-A)/864e5)+1,b=on(S/7,l,1),I=new Map;for(let C of u){let B=n.fillOption==="eps"?C.qtyEps:C.qtyMin;if(B===0)continue;let ne=C.chapter,ie=B*C.unitCost*T;I.has(ne)||I.set(ne,{ex:0,items:[]});let he=I.get(ne);he.ex+=ie,he.items.push({...C,qty:B,unitShown:C.unitCost*T,lineEx:ie,lineInc:ie*(1+Co)})}n.chapterFilter!=="all"&&!I.has(n.chapterFilter)&&(n.chapterFilter="all");let H=d.reduce((C,B)=>C+B.workers*B.hoursPerWorker,0),V=d.filter(C=>C.id.startsWith("J")).length,q=Math.max(...d.map(C=>C.workers)),J=d.filter(C=>n.scheduleFilter==="closures"?C.closureType!=="none":n.scheduleFilter==="holds"?!!C.hold:!0),W=C=>`./?revision=R8&stage=${C}&lang=${r}`;t.innerHTML=`
      <header class="dhl-topbar">
        <div class="dhl-topbar-title">
          <h2>${o.h2}</h2>
          <p class="dhl-subtitle">${f?o.subInt:o.subDhl}</p>
        </div>

        <div class="dhl-controls" role="toolbar" aria-label="${o.h2}">
          <div class="dhl-segmented" role="group">
            <button type="button" data-mode="dhl" aria-pressed="${!f}">${o.modeDhl}</button>
            <button type="button" data-mode="internal" aria-pressed="${f}">${o.modeInt}</button>
          </div>
          <div class="dhl-segmented" role="group">
            <button type="button" data-fill="eps" aria-pressed="${n.fillOption==="eps"}">${o.fillEps}</button>
            <button type="button" data-fill="mineral" aria-pressed="${n.fillOption==="mineral"}">${o.fillMin}</button>
          </div>
          <button type="button" class="dhl-print-link" id="dhl-print-btn">${o.printBtn}</button>
        </div>
      </header>

      <!-- ARCHITECTURAL 4-COLUMN SUMMARY LEDGER -->
      <div class="dhl-ledger">
        <div class="dhl-ledger-col is-primary">
          <span class="dhl-ledger-label">${o.kpi1Label(x)}</span>
          <strong class="dhl-ledger-value" id="kpi-price-ex">${qe(g.sellingExVat,l)}</strong>
          <p class="dhl-ledger-sub">
            ${o.kpi1Vat} <b id="kpi-price-inc">${qe(g.sellingIncVat,l)}</b><br>
            ${o.kpi1Fee(qe(dh,l))}
          </p>
        </div>

        <div class="dhl-ledger-col">
          <span class="dhl-ledger-label">${o.kpi2Label}</span>
          <strong class="dhl-ledger-value" id="kpi-finish-date">${kr(F,l)}</strong>
          <div class="dhl-date-inline">
            <label for="dhl-start-date">${o.kpi2Start}</label>
            <input type="date" id="dhl-start-date" value="${n.startDate}">
          </div>
          <p class="dhl-ledger-sub" id="summary-end-date">
            ${o.kpi2Meta(S,b,kr(R,l),kr(F,l))}
          </p>
        </div>

        <div class="dhl-ledger-col">
          <span class="dhl-ledger-label">${o.kpi3Label}</span>
          <strong class="dhl-ledger-value">${o.kpi3Val}</strong>
          <div class="dhl-mini-meter" aria-hidden="true"><span style="width:94%"></span></div>
          <p class="dhl-ledger-sub">${o.kpi3Meta}</p>
        </div>

        <div class="dhl-ledger-col">
          <span class="dhl-ledger-label">${o.kpi4Label}</span>
          <strong class="dhl-ledger-value">${o.kpi4Val(on(H,l,1))}</strong>
          <p class="dhl-ledger-sub">${o.kpi4Meta(V,q)}</p>
        </div>
      </div>

      <!-- INTERNAL AUDIT STRIP (STRICTLY HIDDEN IN DHL MODE) -->
      <section class="dhl-internal-panel" id="dhl-internal-panel" ${f?"":"hidden"}>
        <div class="dhl-internal-header">
          <h3>${o.intTitle}</h3>
          <p>${o.intSub(qe(g.sellingExVat,l))}</p>
        </div>

        <div class="dhl-internal-metrics">
          <div>
            <span>${o.intM1}</span>
            <strong>${qe(g.directCost,l)}</strong>
          </div>
          <div>
            <span>${o.intM2}</span>
            <strong>${qe(g.overhead+g.contingency,l)}</strong>
            <small>${o.intM2Sub(qe(g.overhead,l),qe(g.contingency,l))}</small>
          </div>
          <div class="is-profit">
            <span>${o.intM3}</span>
            <strong>+${qe(g.profit,l)}</strong>
            <small>${o.intM3Sub(qe(g.totalCost,l))}</small>
          </div>
          <div>
            <span>${o.intM4}</span>
            <strong>+${qe(g.breakEvenOverrun,l)}</strong>
            <small>${o.intM4Sub(on(g.breakEvenPctCd,l,1))}</small>
          </div>
        </div>

        <div class="dhl-table-wrap">
          <table class="dhl-table">
            <thead>
              <tr>
                <th>${o.intTh1(qe(g.sellingExVat,l))}</th>
                <th class="num">${o.intTh2}</th>
                <th class="num">${o.intTh3}</th>
                <th class="num">${o.intTh4}</th>
                <th class="num">${o.intTh5}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>${o.intSc1[0]}</b> <span class="muted-inline">${o.intSc1[1]}</span></td>
                <td class="num">${qe(g.scenarios.favorable.cd,l)}</td>
                <td class="num">${qe(g.scenarios.favorable.tc,l)}</td>
                <td class="num pos">+${qe(g.scenarios.favorable.pf,l)}</td>
                <td class="num pos">${on(g.scenarios.favorable.marginPct,l,1)} %</td>
              </tr>
              <tr class="row-highlight">
                <td><b>${o.intSc2[0]}</b> <span class="muted-inline">${o.intSc2[1]}</span></td>
                <td class="num">${qe(g.scenarios.base.cd,l)}</td>
                <td class="num">${qe(g.scenarios.base.tc,l)}</td>
                <td class="num pos">+${qe(g.scenarios.base.pf,l)}</td>
                <td class="num pos">${on(g.scenarios.base.marginPct,l,1)} %</td>
              </tr>
              <tr class="row-loss">
                <td><b>${o.intSc3[0]}</b> <span class="muted-inline">${o.intSc3[1]}</span></td>
                <td class="num">${qe(g.scenarios.desfavorable.cd,l)}</td>
                <td class="num">${qe(g.scenarios.desfavorable.tc,l)}</td>
                <td class="num neg">${qe(g.scenarios.desfavorable.pf,l)}</td>
                <td class="num neg">${on(g.scenarios.desfavorable.marginPct,l,1)} %</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- CLEAN UNDERLINE TABS -->
      <nav class="dhl-tabs" role="tablist">
        <button type="button" role="tab" data-tab="overview" aria-selected="${n.activeTab==="overview"}">${o.tabs[0]}</button>
        <button type="button" role="tab" data-tab="boq" aria-selected="${n.activeTab==="boq"}">${o.tabs[1]}</button>
        <button type="button" role="tab" data-tab="schedule" aria-selected="${n.activeTab==="schedule"}">${o.tabs[2]}</button>
        <button type="button" role="tab" data-tab="equipment" aria-selected="${n.activeTab==="equipment"}">${o.tabs[3]}</button>
      </nav>

      <!-- TAB 1: EXECUTIVE OVERVIEW + INTERACTIVE 4-STEP DIAGRAM -->
      <section class="dhl-tab-panel ${n.activeTab==="overview"?"is-active":""}" data-panel="overview">
        <div class="dhl-step-diagram-block" id="dhl-step-diagram">
          <div class="dhl-block-head">
            <div>
              <h3>${o.stepTitle}</h3>
              <p>${o.stepSub}</p>
            </div>
          </div>
          <ol class="dhl-step-flow">
            ${o.steps.map(C=>{let B=C.stage==="civil-eps"&&n.fillOption==="mineral"?"civil-mineral":C.stage;return`
                <li>
                  <a class="dhl-step-node" href="${W(B)}">
                    <div class="step-node-top">
                      <strong>${C.n}</strong>
                      <span>${C.days}</span>
                    </div>
                    <h4>${C.title}</h4>
                    <p>${C.desc}</p>
                    <span class="step-node-gate">${C.gate} \u2197</span>
                  </a>
                </li>
              `}).join("")}
          </ol>
        </div>

        <div class="dhl-step-diagram-block" id="dhl-steel-schedule-block">
          <div class="dhl-block-head">
            <div>
              <h3>${o.steelTitle}</h3>
              <p>${o.steelSub}</p>
            </div>
            <a class="dhl-inline-action" href="${c.steelBriefPdf}" target="_blank" rel="noopener">${o.steelPdfBtn}</a>
          </div>
          <div class="dhl-table-wrap">
            <table class="dhl-table" id="dhl-steel-schedule-table">
              <thead>
                <tr>
                  <th>${o.steelTh[0]}</th>
                  <th>${o.steelTh[1]}</th>
                  <th>${o.steelTh[2]}</th>
                  <th>${o.steelTh[3]}</th>
                  <th class="num">${o.steelTh[4]}</th>
                  <th class="num">${o.steelTh[5]}</th>
                  <th>${o.steelTh[6]}</th>
                </tr>
              </thead>
              <tbody>
                ${(Uc[r]||Uc.no).map(C=>`
                  <tr>
                    <td class="code-cell">${C[0]}</td>
                    <td><b>${C[1]}</b></td>
                    <td class="nowrap"><b>${C[2]}</b></td>
                    <td class="nowrap">${C[3]}</td>
                    <td class="num nowrap"><b>${C[4]}</b></td>
                    <td class="num nowrap">${C[5]}</td>
                    <td>${C[6]}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="dhl-editorial-split">
          <div class="dhl-editorial-block">
            <div class="dhl-block-head">
              <div>
                <h3>${o.chapTitle}</h3>
                <p>${f?o.chapSubInt:o.chapSubDhl}</p>
              </div>
              <button type="button" class="dhl-inline-action" data-goto-tab="boq">${o.chapSeeAll}</button>
            </div>

            <div class="dhl-chapter-bars">
              ${[...I.entries()].map(([C,B])=>{let ne=100*B.ex/E;return`
                  <button type="button" class="dhl-cbar-row" data-jump-chapter="${C}">
                    <div class="dhl-cbar-labels">
                      <span class="dhl-cbar-title">${C}</span>
                      <span class="dhl-cbar-amount"><b>${qe(B.ex,l)}</b> <span class="muted-inline">(${on(ne,l,1)} %)</span></span>
                    </div>
                    <div class="dhl-cbar-track"><span style="width:${Math.max(4,ne).toFixed(1)}%"></span></div>
                  </button>
                `}).join("")}
            </div>
          </div>

          <div class="dhl-editorial-block">
            <div class="dhl-block-head">
              <div>
                <h3>${o.fillTitle}</h3>
                <p>${o.fillSub}</p>
              </div>
            </div>

            <div class="dhl-option-selector" role="radiogroup">
              <button type="button" class="dhl-option-row ${n.fillOption==="eps"?"is-selected":""}" data-fill="eps" role="radio" aria-checked="${n.fillOption==="eps"}">
                <div class="dhl-option-head">
                  <strong>${o.optEpsTitle}</strong>
                  <span class="dhl-option-price">${qe(v.sellingExVat,l)} ${o.exVat}</span>
                </div>
                <p>${o.optEpsDesc}</p>
              </button>

              <button type="button" class="dhl-option-row ${n.fillOption==="mineral"?"is-selected":""}" data-fill="mineral" role="radio" aria-checked="${n.fillOption==="mineral"}">
                <div class="dhl-option-head">
                  <strong>${o.optMinTitle}</strong>
                  <span class="dhl-option-price">${qe(m.sellingExVat,l)} ${o.exVat}</span>
                </div>
                <p>${o.optMinDesc}</p>
              </button>
            </div>

            <div class="dhl-milestone-strip">
              <div><span>PRE-1 (${Xi(A,l)})</span><b>${o.ms1}</b></div>
              <div><span>J01 (${Xi(R,l)})</span><b>${o.ms2}</b></div>
              <div><span>J10 (${Xi(k,l)})</span><b>${o.ms3}</b></div>
              <div><span>J16 (${Xi(F,l)})</span><b>${o.ms4}</b></div>
            </div>
          </div>
        </div>

        <div class="dhl-divider-split">
          <div>
            <h3>${o.fpTitle}</h3>
            <p class="dhl-prose-intro">${o.fpIntro}</p>
            <ol class="dhl-body-list">
              ${o.fpList.map(([C,B])=>`<li><b>${C}</b> ${B}</li>`).join("")}
            </ol>
          </div>

          <div>
            <h3>${o.excTitle}</h3>
            <p class="dhl-prose-intro">${o.excIntro}</p>
            <ul class="dhl-body-list">
              ${o.excList.map(C=>`<li>${C}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>

      <!-- TAB 2: 26-ITEM DETAILED BOQ -->
      <section class="dhl-tab-panel ${n.activeTab==="boq"?"is-active":""}" data-panel="boq">
        <div class="dhl-section-toolbar">
          <div>
            <h3>${o.boqTitle(x)}</h3>
            <p>${f?o.boqSubInt:o.boqSubDhl}</p>
          </div>
          <div class="dhl-toolbar-actions">
            <select id="dhl-chapter-filter" aria-label="${o.boqAllChap(I.size)}">
              <option value="all">${o.boqAllChap(I.size)}</option>
              ${[...I.keys()].map(C=>`<option value="${C}" ${n.chapterFilter===C?"selected":""}>${C}</option>`).join("")}
            </select>
            <button type="button" class="dhl-inline-action" id="dhl-toggle-boq">
              ${n.boqExpanded?o.boqCollapse:o.boqExpand}
            </button>
          </div>
        </div>

        <div class="dhl-boq-accordion" id="dhl-boq-table">
          ${[...I.entries()].filter(([C])=>n.chapterFilter==="all"||n.chapterFilter===C).map(([C,B])=>{let ne=100*B.ex/E;return`
                <details class="dhl-boq-chapter" ${n.boqExpanded?"open":""}>
                  <summary>
                    <div class="boq-sum-left">
                      <span class="boq-chevron" aria-hidden="true">\u25B8</span>
                      <strong>${C}</strong>
                      <span class="muted-inline">${B.items.length} ${o.boqItemsWord} (${on(ne,l,1)} %)</span>
                    </div>
                    <div class="boq-sum-right">
                      <strong>${qe(B.ex,l)} <span class="muted-inline">${o.exVat}</span></strong>
                      <span class="muted-inline">${qe(B.ex*(1+Co),l)} ${o.incVat}</span>
                    </div>
                  </summary>
                  <div class="dhl-table-wrap boq-inner-table">
                    <table class="dhl-table">
                      <thead>
                        <tr>
                          <th>${o.boqTh[0]}</th>
                          <th>${o.boqTh[1]}</th>
                          <th class="num">${o.boqTh[2]}</th>
                          <th>${o.boqTh[3]}</th>
                          <th class="num">${f?o.boqThIntUnit:o.boqTh[4]}</th>
                          <th class="num">${o.boqTh[5]}</th>
                          <th class="num">${o.boqTh[6]}</th>
                          <th>${o.boqTh[7]}</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${B.items.map(ie=>`
                          <tr>
                            <td class="code-cell">${ie.code}</td>
                            <td>
                              <div class="boq-item-title">${ie.desc}</div>
                              <div class="boq-item-sub">${ie.source}</div>
                            </td>
                            <td class="num">${on(ie.qty,l,ie.qty%1===0?0:2)}</td>
                            <td>${ie.unit}</td>
                            <td class="num">${qe(ie.unitShown,l)}</td>
                            <td class="num"><b>${qe(ie.lineEx,l)}</b></td>
                            <td class="num muted-inline">${qe(ie.lineInc,l)}</td>
                            <td>
                              <span class="status-badge ${ie.isPublished?"badge-verified":"badge-param"}">${ie.priceStatus}</span>
                            </td>
                          </tr>
                        `).join("")}
                      </tbody>
                    </table>
                  </div>
                </details>
              `}).join("")}
        </div>

        <div class="dhl-grand-total-bar">
          <div>
            <strong>${f?o.boqGrandInt:o.boqGrandDhl} (${x})</strong>
            <span>${o.boqGrandFee(qe(dh,l))}</span>
          </div>
          <div class="dhl-gt-numbers">
            <div><span>${o.totExVat}</span><strong>${qe(E,l)}</strong></div>
            <div><span>${o.totIncVat}</span><strong>${qe(E*(1+Co),l)}</strong></div>
          </div>
        </div>
      </section>

      <!-- TAB 3: SCHEDULE & CREW PLAN -->
      <section class="dhl-tab-panel ${n.activeTab==="schedule"?"is-active":""}" data-panel="schedule">
        <div class="dhl-section-toolbar">
          <div>
            <h3>${o.schTitle}</h3>
            <p>${o.schSub(on(H,l,1),V)}</p>
          </div>
          <div class="dhl-segmented" role="group">
            <button type="button" data-sched-filter="all" aria-pressed="${n.scheduleFilter==="all"}">${o.schFAll(d.length)}</button>
            <button type="button" data-sched-filter="closures" aria-pressed="${n.scheduleFilter==="closures"}">${o.schFClos}</button>
            <button type="button" data-sched-filter="holds" aria-pressed="${n.scheduleFilter==="holds"}">${o.schFHolds}</button>
          </div>
        </div>

        <div class="dhl-sched-visuals">
          <div class="dhl-tint-surface">
            <h4>${o.ganttTitle(b)}</h4>
            <div class="dhl-gantt">
              ${[{s:1,e:21,cls:"g-prep",stage:"existing"},{s:6,e:10,cls:"g-civil",stage:n.fillOption==="mineral"?"civil-mineral":"civil-eps"},{s:11,e:14,cls:"g-civil",stage:n.fillOption==="mineral"?"civil-mineral":"civil-eps"},{s:15,e:21,cls:"g-wait",stage:n.fillOption==="mineral"?"civil-mineral":"civil-eps"},{s:22,e:25,cls:"g-steel",stage:"steel"},{s:26,e:28,cls:"g-finish",stage:"finished"}].map((C,B)=>{let ne=(C.s-1)/28*100,ie=(C.e-C.s+1)/28*100,he=Xi(pi(n.startDate,C.s),l),De=Xi(pi(n.startDate,C.e),l);return`
                  <div class="dhl-gantt-row">
                    <div class="dhl-gantt-label">
                      <a href="${W(C.stage)}">${o.ganttBars[B]} \u2197</a>
                      <span>${he} ${o.toWord} ${De}</span>
                    </div>
                    <div class="dhl-gantt-track">
                      <div class="dhl-gantt-bar ${C.cls}" style="left:${ne.toFixed(1)}%;width:${ie.toFixed(1)}%" title="${he} ${o.toWord} ${De}"></div>
                    </div>
                  </div>
                `}).join("")}
            </div>
          </div>

          <div class="dhl-tint-surface">
            <h4>${o.crewTitle}</h4>
            <p class="dhl-chart-legend">
              <span><i class="dot-none"></i> ${o.legFree}</span>
              <span><i class="dot-partial"></i> ${o.legPart}</span>
              <span><i class="dot-full"></i> ${o.legFull}</span>
            </p>
            <div class="dhl-crew-bars" role="img" aria-label="${o.crewTitle}">
              ${d.filter(C=>C.id!=="PRE-2").map(C=>{let B=C.workers===0?8:C.workers/4*100;return`
                  <div class="crew-col" title="${C.id}: ${C.workers} \xB7 ${C.closure}">
                    <span class="crew-val">${C.workers}</span>
                    <div class="crew-bar-wrap">
                      <div class="crew-bar is-${C.closureType}" style="height:${B}%"></div>
                    </div>
                    <span class="crew-id">${C.id==="PRE-1"?"PRE":C.id.replace("ESP-1","CUR")}</span>
                  </div>
                `}).join("")}
            </div>
          </div>
        </div>

        <div class="dhl-table-wrap">
          <table class="dhl-table" id="dhl-schedule-table">
            <thead>
              <tr>
                <th>${o.schTh[0]}</th>
                <th>${o.schTh[1]}</th>
                <th>${o.schTh[2]}</th>
                <th>${o.schTh[3]}</th>
                <th>${o.schTh[4]}</th>
                <th class="num">${o.schTh[5]}</th>
                <th class="num">${o.schTh[6]}</th>
                <th class="num">${o.schTh[7]}</th>
                <th>${o.schTh[8]}</th>
              </tr>
            </thead>
            <tbody>
              ${J.map(C=>{let B=pi(n.startDate,C.startWd),ne=pi(n.startDate,C.endWd),ie=C.startWd===C.endWd?kr(B,l):`${Xi(B,l)} ${o.toWord} ${kr(ne,l)}`,he=C.workers*C.hoursPerWorker,De=C.stage3d==="civil-eps"&&n.fillOption==="mineral"?"civil-mineral":C.stage3d;return`
                  <tr class="${C.workers===0?"row-wait":""}">
                    <td class="code-cell">${C.id}</td>
                    <td class="nowrap">${ie}</td>
                    <td class="nowrap"><a class="table-link" href="${W(De)}">${C.phase} \u2197</a></td>
                    <td>${C.activity}</td>
                    <td>${C.trade}</td>
                    <td class="num"><b>${C.workers}</b></td>
                    <td class="num">${C.hoursPerWorker>0?on(C.hoursPerWorker,l,1):"0"}</td>
                    <td class="num"><b>${he>0?on(he,l,1):"0"}</b></td>
                    <td>
                      <div class="closure-cell">
                        <span class="closure-chip closure-${C.closureType}">${C.closure}</span>
                        ${C.hold?`<span class="hold-chip">${C.hold}</span>`:""}
                      </div>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <!-- TAB 4: EQUIPMENT RENTAL & CREW TOOLS -->
      <section class="dhl-tab-panel ${n.activeTab==="equipment"?"is-active":""}" data-panel="equipment">
        <div class="dhl-section-toolbar">
          <div>
            <h3>${o.eqTitle}</h3>
            <p>${o.eqSub}</p>
          </div>
        </div>

        <div class="dhl-editorial-split">
          <div>
            <h4 class="dhl-list-heading">${o.eqH1}</h4>
            <ul class="dhl-spec-list">
              ${h.map(C=>`
                <li>
                  <div class="spec-row-top">
                    <strong>${C.name}</strong>
                    <span class="spec-meta-right">${C.days}</span>
                  </div>
                  <div class="spec-row-sub">
                    <span class="${f?"rate-internal":"rate-included"}">${f?C.rate:o.eqIncluded}</span>
                    <span>${C.ref}</span>
                  </div>
                </li>
              `).join("")}
            </ul>
          </div>

          <div>
            <h4 class="dhl-list-heading">${o.eqH2}</h4>
            <ul class="dhl-spec-list">
              ${p.map(C=>`
                <li>
                  <div class="spec-row-top">
                    <strong>${C.name}</strong>
                    <span class="spec-meta-right">${C.phase}</span>
                  </div>
                  <p class="spec-purpose">${C.purpose}</p>
                </li>
              `).join("")}
            </ul>
          </div>
        </div>
      </section>

      <!-- LOCALIZED DELIVERABLE FOOTER (AUTO-SWITCHES PDF, A3 DRAWINGS, EXCEL, STEP & IFC BY LANGUAGE!) -->
      <footer class="dhl-footer-bar">
        <div class="dhl-footer-copy">
          <strong>${o.footTitle}</strong>
          <p>${o.footSub(qe(g.sellingExVat,l))}</p>
        </div>
        <nav class="dhl-downloads" aria-label="${o.footTitle}">
          <a class="dhl-cta-primary" href="${c.offerPdf}" target="_blank" rel="noopener">${o.dlOffer}</a>
          <div class="dhl-doc-links">
            <a href="${c.steelBriefPdf}" target="_blank" rel="noopener"><b>${o.dlSteelBrief}</b></a>
            <a href="${c.drawingsPdf}" target="_blank" rel="noopener">${o.dlDraw}</a>
            <a href="${c.excel}" download>${o.dlExcel}</a>
            <a href="${c.step}" download>${o.dlStep}</a>
            <a href="${c.ifc}" download>${o.dlIfc}</a>
          </div>
        </nav>
      </footer>
    `;for(let C of t.querySelectorAll("[data-mode]"))C.addEventListener("click",()=>{n.viewMode=C.dataset.mode,s()});for(let C of t.querySelectorAll("[data-fill]"))C.addEventListener("click",()=>{n.fillOption=C.dataset.fill,s()});for(let C of t.querySelectorAll("[data-tab]"))C.addEventListener("click",()=>{n.activeTab=C.dataset.tab,s()});for(let C of t.querySelectorAll("[data-goto-tab]"))C.addEventListener("click",()=>{n.activeTab=C.dataset.gotoTab,n.chapterFilter="all",n.boqExpanded=!0,s()});for(let C of t.querySelectorAll("[data-jump-chapter]"))C.addEventListener("click",()=>{n.activeTab="boq",n.chapterFilter=C.dataset.jumpChapter,n.boqExpanded=!0,s()});for(let C of t.querySelectorAll("[data-sched-filter]"))C.addEventListener("click",()=>{n.scheduleFilter=C.dataset.schedFilter,s()});t.querySelector("#dhl-start-date")?.addEventListener("change",C=>{C.target.value&&(n.startDate=C.target.value,s())}),t.querySelector("#dhl-chapter-filter")?.addEventListener("change",C=>{n.chapterFilter=C.target.value,s()}),t.querySelector("#dhl-toggle-boq")?.addEventListener("click",()=>{n.boqExpanded=!n.boqExpanded,s()}),t.querySelector("#dhl-print-btn")?.addEventListener("click",()=>window.print())}return s(),{setLanguage(r){n.lang!==r&&(n.lang=r,n.chapterFilter="all",s())}}}var ue=i=>document.getElementById(i),Ds=ue("scene"),xh=ue("viewport"),mh=ue("view-status"),Lv=new URL(location.href).searchParams,Ns="R8",bh=["existing","civil-eps","civil-mineral","steel","finished"],gh=Lv.get("stage"),mi=bh.includes(gh)?gh:"finished",Dv=mi.startsWith("civil");for(let i of["civil-base","civil-base-link"])ue(i).hidden=!Dv;var Nv=`../extension-${Ns}/model/Kjerreidvika-Extension-${Ns}-${mi}`,vh=new URL(Nv+".glb",document.baseURI).href,Fv=`../extension-${Ns}/model/${Ns}-${mi}.png`,Uv=new P(0,1,0),Bv=new P(-.86,.48,1.3).normalize(),Ov=window.matchMedia("(prefers-reduced-motion: reduce)"),Sh=window.matchMedia("(pointer: coarse)"),Mh=["fit","reset","zoom-in","zoom-out"],wt=oh(),Eh=null,Dn=null,Yn=!1,mt,Kn=new Map;function Po(i){mh.textContent=i,mh.hidden=!i}function zv(i){let e=new Map,t=new Map;return i.scene.updateMatrixWorld(!0),i.scene.traverse(n=>{if(!n.isMesh||!n.geometry.attributes.position)return;let s=n;for(let u=n;u&&u!==i.scene;u=u.parent)if(typeof u.userData.part_id=="string"&&u.userData.part_id){s=u;break}let r=i.parser.associations.get(s)?.nodes,o=i.parser.json.nodes?.[r]?.name||s.name||"Model component",l=s.userData.part_id||s.uuid;if(!e.has(l)){let u=s.userData.basis??n.userData.basis;e.set(l,{rawName:o,rawBasis:typeof u=="string"?u:"",meshes:[],box:new Ct})}let c=e.get(l);n.geometry.boundingBox||n.geometry.computeBoundingBox(),c.box.union(n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld)),c.meshes.push(n),t.set(n,l)}),{groups:e,meshes:t}}function Hv(i,e,t,n){let s=i.getCenter(new P),r=new P().crossVectors(Uv,e).normalize(),a=new P().crossVectors(e,r),o=Math.tan(t*Math.PI/360),l=o*n,c=0;for(let u of[i.min.x,i.max.x])for(let d of[i.min.y,i.max.y])for(let h of[i.min.z,i.max.z]){let p=new P(u,d,h).sub(s),g=Math.max(Math.abs(p.dot(a))/o,Math.abs(p.dot(r))/l);c=Math.max(c,1.12*g+p.dot(e))}return c}var zc=class{scene=new er;camera=new vt(37,1,.025,500);raycaster=new _r;frame=0;downAt=null;initialized=!1;constructor(e,t){if(this.root=e,this.partsByMesh=t,this.fullBounds=new Ct().setFromObject(e),this.fullBounds.isEmpty())throw new Error("The model has no exterior geometry.");this.viewBounds=this.fullBounds;let n=this.fullBounds.getCenter(new P),s=this.fullBounds.getSize(new P),r=Math.max(s.x,s.y,s.z);this.camera.near=Math.max(.01,r/1e3),this.camera.far=r*150,this.renderer=new Mo({antialias:!0,powerPreference:"low-power"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.toneMapping=La,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ta,this.canvas=this.renderer.domElement,this.canvas.addEventListener("webglcontextlost",this.contextLost),Ds.replaceChildren(this.canvas),Ds.hidden=!1,this.scene.background=new Te(14871279),this.scene.add(e,new fr(16186367,10069680,2.05));let a=new Di(16773595,3.2);a.position.copy(n).addScaledVector(new P(-.45,1,.66),r),a.target.position.copy(n),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.left=-r*.77,a.shadow.camera.right=r*.77,a.shadow.camera.top=r*.77,a.shadow.camera.bottom=-r*.77,a.shadow.camera.near=r/120,a.shadow.camera.far=r*4,a.shadow.normalBias=r/2300,this.scene.add(a,a.target);for(let u of t.keys())u.castShadow=!0,u.receiveShadow=!0;let o=this.fullBounds.min.y-r*.001,l=new yt(new Pi(r*7,r*7),new cr({opacity:.21}));l.rotation.x=-Math.PI/2,l.position.set(n.x,o,n.z),l.receiveShadow=!0,this.scene.add(l);let c=new yr(r*2.7,46,9808053,10860483);c.position.set(n.x,o+r*5e-5,n.z),c.material.transparent=!0,c.material.opacity=.34,this.scene.add(c),this.highlight=new xr(new Ct,937838),this.highlight.material.transparent=!0,this.highlight.material.opacity=.85,this.highlight.visible=!1,this.scene.add(this.highlight),this.controls=new Ro(this.camera,this.canvas),this.controls.enableDamping=!Ov.matches,this.controls.dampingFactor=.12,this.controls.minDistance=r*.046,this.controls.maxDistance=r*12,this.controls.maxPolarAngle=Math.PI*.485,this.controls.addEventListener("change",this.invalidate),this.observer=new ResizeObserver(this.resize),this.observer.observe(Ds),this.canvas.addEventListener("pointerdown",this.pointerDown),this.canvas.addEventListener("pointerup",this.pointerUp),this.canvas.addEventListener("pointercancel",this.cancelPointer),this.resize()}resize=()=>{let e=Ds.clientWidth,t=Ds.clientHeight;if(!e||!t)return;let n=e/t,s=n<this.camera.aspect-.1;this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),(!this.initialized||s)&&(this.fit(!this.initialized),this.initialized=!0),this.invalidate()};fit(e=!1){let t=e?Bv:this.camera.position.clone().sub(this.controls.target).normalize(),n=this.viewBounds.getCenter(new P),s=Hv(this.viewBounds,t,this.camera.fov,this.camera.aspect);this.controls.target.copy(n),this.camera.position.copy(n).addScaledVector(t,Math.max(this.controls.minDistance,s)),this.controls.update(),this.invalidate()}zoom(e){let t=this.camera.position.clone().sub(this.controls.target);t.setLength(Math.max(this.controls.minDistance,Math.min(this.controls.maxDistance,t.length()*e))),this.camera.position.copy(this.controls.target).add(t),this.controls.update(),this.invalidate()}rotate(e,t){let n=this.camera.position.clone().sub(this.controls.target),s=new ci().setFromVector3(n);s.theta+=e,s.phi=Math.max(.08,Math.min(this.controls.maxPolarAngle,s.phi+t)),this.camera.position.copy(this.controls.target).add(n.setFromSpherical(s)),this.controls.update(),this.invalidate()}updateSelection(e,t){for(let[s,r]of this.partsByMesh)s.visible=!t||e===r;let n=Kn.get(e);this.highlight.visible=!!n&&!t,n&&this.highlight.box.copy(n.box),this.viewBounds=t&&n?n.box:this.fullBounds,this.invalidate()}invalidate=()=>{this.frame||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.controls.update(),this.renderer.render(this.scene,this.camera)}))};pointerDown=e=>{e.isPrimary&&e.button===0&&(this.downAt=[e.clientX,e.clientY])};pointerUp=e=>{let t=this.downAt;if(this.downAt=null,!t||!e.isPrimary||Math.hypot(e.clientX-t[0],e.clientY-t[1])>6)return;let n=this.canvas.getBoundingClientRect(),s=new Ae(2*(e.clientX-n.left)/n.width-1,1-2*(e.clientY-n.top)/n.height);this.raycaster.setFromCamera(s,this.camera);let r=[...this.partsByMesh.keys()].filter(o=>o.visible),a=this.raycaster.intersectObjects(r,!1)[0];Io(a?this.partsByMesh.get(a.object):null)};cancelPointer=()=>{this.downAt=null};contextLost=e=>{e.preventDefault(),Hc(Vt[wt].helpStatic)};dispose(){this.frame&&cancelAnimationFrame(this.frame),this.observer.disconnect(),this.controls.dispose(),this.canvas.removeEventListener("webglcontextlost",this.contextLost),this.renderer.dispose(),this.canvas.remove()}};function Io(i){let e=Yn;Dn=Kn.has(i)?i:null,Dn||(Yn=!1),Lr(),e&&mt?.fit()}function Lr(){let i=Vt[wt];ue("component-toolbar").hidden=!Dn,ue("isolate").setAttribute("aria-pressed",String(Yn)),ue("isolate").textContent=Yn?i.showAll:i.isolate,ue("clear").textContent=i.clearSel,ue("view-type").textContent=Yn?i.viewIsolated:i.viewOrbit;let e=Kn.get(Dn)?.rawBasis||"",t=ch(e,wt);ue("part-basis").textContent=t,ue("part-basis").hidden=!t;for(let n of ue("component-list").querySelectorAll("button"))n.setAttribute("aria-pressed",String(n.dataset.part===Dn));mt?.updateSelection(Dn,Yn)}function Th(){let i=Vt[wt],e=ue("component-filter").value.trim().toLowerCase(),t=0;for(let n of ue("component-list").querySelectorAll("button")){let r=Fc(Kn.get(n.dataset.part).rawName,wt).toLowerCase().includes(e);n.parentElement.hidden=!r,r&&t++}ue("component-count").textContent=i.partsCount(Kn.size,t,e)}function wh(){let i=ue("component-list");i.replaceChildren();for(let[t,n]of Kn){let s=document.createElement("li"),r=document.createElement("button"),a=document.createElement("span");a.className="component-marker",a.setAttribute("aria-hidden","true"),r.type="button",r.dataset.part=t,r.setAttribute("aria-pressed",String(t===Dn)),r.append(a,document.createTextNode(Fc(n.rawName,wt))),r.addEventListener("click",()=>Io(Dn===t?null:t)),s.append(r),i.append(s)}let e=ue("component-filter");e.hidden=Kn.size<=8,Th()}function _h(i){wt=i;let e=Vt[i];document.documentElement.lang=e.htmlLang;let t=ue("header-label");t&&(t.textContent=e.headerLabel);let n=ue("active-rev-label");n&&(n.textContent=e.activeRev);let s=ue("brand-home");s&&(s.href=`./?revision=R8&stage=${mi}&lang=${i}`);let r=document.querySelector('.revisions [data-revision="R8"]');r&&(r.href=`./?revision=R8&stage=${mi}&lang=${i}`);for(let l of document.querySelectorAll("#lang-switcher [data-lang]"))l.setAttribute("aria-pressed",String(l.dataset.lang===i));ue("model-description").textContent=e.h1Sub,ue("location-label").textContent=e.locLabel;let a=ue("extension-stages");a.setAttribute("aria-label",e.stageNavLabel),a.replaceChildren();for(let l of bh){let c=document.createElement("a");c.href=`./?revision=${Ns}&stage=${l}&lang=${i}`,c.dataset.stage=l,c.textContent=e.stages[l].title,l===mi&&c.setAttribute("aria-current","page"),a.append(c)}a.hidden=!1;let o=e.stages[mi];ue("stage-heading").textContent=o.title,ue("retained-label").textContent=e.retainedLabel,ue("retained-description").textContent=o.retained,ue("stage-gate-label").textContent=o.gate,ue("stage-gate-description").textContent=o.condition,ue("stage-notes").hidden=!1,ue("civil-base-link").textContent=e.civilLink,ue("dashboard-jump-link").textContent=e.dashJump,ue("fit-label").textContent=e.fitBtn,ue("reset-label").textContent=e.resetBtn,ue("zoom-in").setAttribute("aria-label",e.zoomIn),ue("zoom-out").setAttribute("aria-label",e.zoomOut),mt&&(ue("view-help").textContent=Sh.matches?e.helpTouch:e.helpDesktop),ue("inspector-title").textContent=e.inspectorTitle,ue("component-filter").placeholder=e.filterPlaceholder,ue("component-filter").setAttribute("aria-label",e.filterPlaceholder),ue("basis-heading").textContent=e.basisHeading,ue("model-basis").textContent=e.basisText,ue("download").textContent=e.downloadGlb,ue("civil-base-title").textContent=e.civilTitle,ue("civil-base-intro").textContent=e.civilIntro,ue("civil-eps-title").textContent=e.civilEpsTitle,ue("civil-eps-cap").textContent=e.civilEpsCap,ue("civil-min-title").textContent=e.civilMinTitle,ue("civil-min-cap").textContent=e.civilMinCap,document.title=`Kjerreidvika ${Ns} \xB7 ${o.title} | ELINGE`,Kn.size&&(wh(),Lr()),Eh?.setLanguage(i)}function yh(){Dn=null,Yn=!1,Lr(),mt.fit(!0)}function Hc(i){mt?.dispose(),mt=void 0;let e=ue("fallback-image");Ds.hidden=!0,ue("view-type").textContent=Vt[wt].viewStatic,ue("view-help").textContent=Vt[wt].helpStatic,ue("component-toolbar").hidden=!0,ue("component-filter").hidden=!0,ue("part-basis").hidden=!0,ue("component-list").replaceChildren();for(let t of Mh)ue(t).disabled=!0;e.addEventListener("load",()=>{e.hidden=!1,xh.classList.add("has-fallback")},{once:!0}),e.src=Fv,Po(i)}function Vv(){for(let i of Mh)ue(i).disabled=!1;ue("fit").addEventListener("click",()=>mt?.fit()),ue("reset").addEventListener("click",()=>mt&&yh()),ue("zoom-in").addEventListener("click",()=>mt?.zoom(.8)),ue("zoom-out").addEventListener("click",()=>mt?.zoom(1.25)),ue("clear").addEventListener("click",()=>Io(null)),ue("isolate").addEventListener("click",()=>{!mt||!Dn||(Yn=!Yn,Lr(),mt.fit())}),ue("component-filter").addEventListener("input",Th),xh.addEventListener("keydown",i=>{if(!mt||i.ctrlKey||i.metaKey||i.altKey)return;let e={ArrowLeft:()=>mt.rotate(-.15,0),ArrowRight:()=>mt.rotate(.15,0),ArrowUp:()=>mt.rotate(0,-.13),ArrowDown:()=>mt.rotate(0,.13),"+":()=>mt.zoom(.8),"=":()=>mt.zoom(.8),"-":()=>mt.zoom(1.25),Home:yh,Escape:()=>Io(null)};Object.hasOwn(e,i.key)&&(i.preventDefault(),e[i.key]())}),ue("view-help").textContent=Sh.matches?Vt[wt].helpTouch:Vt[wt].helpDesktop}async function Gv(){Eh=ph(mi,wt),ue("download").href=vh;for(let e of document.querySelectorAll("#lang-switcher [data-lang]"))e.addEventListener("click",()=>{let t=e.dataset.lang;t!==wt&&(lh(t),_h(t))});if(_h(wt),Po(Vt[wt].loadingModel),location.protocol==="file:"){Hc(Vt[wt].helpStatic);return}let i=new To(new bs().setURLModifier(e=>{let t=new URL(e,document.baseURI);if(["blob:","data:"].includes(t.protocol)||t.origin===location.origin)return t.href;throw new Error("External resource blocked.")}));try{let e=await i.loadAsync(vh,({lengthComputable:s,loaded:r,total:a})=>{s&&a>0&&Po(Vt[wt].loadingPct(Math.round(100*r/a)))});ue("download").hidden=!1;let{groups:t,meshes:n}=zv(e);if(!t.size)throw new Error("No modeled components.");Kn=t,mt=new zc(e.scene,n),wh(),Vv(),Lr(),Po("")}catch{Hc(Vt[wt].helpStatic)}}Gv();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
