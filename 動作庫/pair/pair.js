var ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yf=0,Pl=1,Zf=2;var ru=1,Jf=2,ii=3,Ri=0,yn=1,lt=2;var Ti=0,Is=1,Il=2,Ll=3,Hl=4,Kf=5,Wi=100,jf=101,$f=102,Dl=103,Ul=104,Qf=200,ed=201,td=202,nd=203,Ka=204,ja=205,id=206,sd=207,rd=208,od=209,ad=210,cd=211,ld=212,hd=213,ud=214,fd=0,dd=1,pd=2,co=3,md=4,gd=5,yd=6,xd=7,Nc=0,_d=1,Ed=2,Si=0,vd=1,Md=2,bd=3,Td=4,Sd=5,wd=6;var ou=300,Ds=301,Us=302,$a=303,Qa=304,zo=306,sn=1e3,Fn=1001,ec=1002,pn=1003,Nl=1004;var ga=1005;var wn=1006,Rd=1007;var cr=1008;var wi=1009,Ad=1010,Cd=1011,Oc=1012,au=1013,Mi=1014,bi=1015,lr=1016,cu=1017,lu=1018,Yi=1020,Pd=1021,Bn=1023,Id=1024,Ld=1025,Zi=1026,Ns=1027,Hd=1028,hu=1029,Dd=1030,uu=1031,fu=1033,ya=33776,xa=33777,_a=33778,Ea=33779,Ol=35840,Fl=35841,Bl=35842,zl=35843,du=36196,Gl=37492,kl=37496,Vl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,Jl=37814,Kl=37815,jl=37816,$l=37817,Ql=37818,eh=37819,th=37820,nh=37821,va=36492,ih=36494,sh=36495,Ud=36283,rh=36284,oh=36285,ah=36286;var lo=2300,ho=2301,Ma=2302,ch=2400,lh=2401,hh=2402;var pu=3e3,Ji=3001,Nd=3200,Od=3201,Fc=0,Fd=1,Rn="",ot="srgb",ri="srgb-linear",Bc="display-p3",Go="display-p3-linear",uo="linear",Dt="srgb",fo="rec709",po="p3";var cs=7680;var uh=519,Bd=512,zd=513,Gd=514,mu=515,kd=516,Vd=517,Wd=518,Xd=519,tc=35044,zc=35048;var fh="300 es",nc=1035,si=2e3,mo=2001,qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=1234567,nr=Math.PI/180,hr=180/Math.PI;function Xn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function Gc(n,e){return(n%e+e)%e}function qd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Yd(n,e,t){return n!==e?(t-n)/(e-n):0}function ir(n,e,t){return(1-t)*n+t*e}function Zd(n,e,t,i){return ir(n,e,1-Math.exp(-t*i))}function Jd(n,e=1){return e-Math.abs(Gc(n,e*2)-e)}function Kd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function jd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $d(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qd(n,e){return n+Math.random()*(e-n)}function ep(n){return n*(.5-Math.random())}function tp(n){n!==void 0&&(dh=n);let e=dh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function np(n){return n*nr}function ip(n){return n*hr}function ic(n){return(n&n-1)===0&&n!==0}function sp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function go(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rp(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ft={DEG2RAD:nr,RAD2DEG:hr,generateUUID:Xn,clamp:qt,euclideanModulo:Gc,mapLinear:qd,inverseLerp:Yd,lerp:ir,damp:Zd,pingpong:Jd,smoothstep:Kd,smootherstep:jd,randInt:$d,randFloat:Qd,randFloatSpread:ep,seededRandom:tp,degToRad:np,radToDeg:ip,isPowerOfTwo:ic,ceilPowerOfTwo:sp,floorPowerOfTwo:go,setQuaternionFromProperEuler:rp,normalize:wt,denormalize:Wn},ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],y=s[0],m=s[3],p=s[6],_=s[1],x=s[4],S=s[7],I=s[2],A=s[5],C=s[8];return r[0]=o*y+a*_+c*I,r[3]=o*m+a*x+c*A,r[6]=o*p+a*S+c*C,r[1]=l*y+h*_+u*I,r[4]=l*m+h*x+u*A,r[7]=l*p+h*S+u*C,r[2]=f*y+d*_+g*I,r[5]=f*m+d*x+g*A,r[8]=f*p+d*S+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*l-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ba.makeScale(e,t)),this}rotate(e){return this.premultiply(ba.makeRotation(-e)),this}translate(e,t){return this.premultiply(ba.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ba=new mt;function gu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function op(){let n=yo("canvas");return n.style.display="block",n}var ph={};function sr(n){n in ph||(ph[n]=!0,console.warn(n))}var mh=new mt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),gh=new mt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Hr={[ri]:{transfer:uo,primaries:fo,toReference:n=>n,fromReference:n=>n},[ot]:{transfer:Dt,primaries:fo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Go]:{transfer:uo,primaries:po,toReference:n=>n.applyMatrix3(gh),fromReference:n=>n.applyMatrix3(mh)},[Bc]:{transfer:Dt,primaries:po,toReference:n=>n.convertSRGBToLinear().applyMatrix3(gh),fromReference:n=>n.applyMatrix3(mh).convertLinearToSRGB()}},ap=new Set([ri,Go]),Rt={enabled:!0,_workingColorSpace:ri,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ap.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Hr[e].toReference,s=Hr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Hr[n].primaries},getTransfer:function(n){return n===Rn?uo:Hr[n].transfer}};function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ta(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ls,xo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ls===void 0&&(ls=yo("canvas")),ls.width=e.width,ls.height=e.height;let i=ls.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ls(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cp=0,_o=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Xn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sa(s[o].image)):r.push(Sa(s[o]))}else r=Sa(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lp=0,xn=class n extends qn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fn,s=Fn,r=wn,o=cr,a=Bn,c=wi,l=n.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Xn(),this.name="",this.source=new _o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ji?ot:Rn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sn:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sn:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ot?Ji:pu}set encoding(e){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ji?ot:Rn}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=ou;xn.DEFAULT_ANISOTROPY=1;var Qt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,S=(d+1)/2,I=(p+1)/2,A=(h+f)/4,C=(u+y)/4,X=(g+m)/4;return x>S&&x>I?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=A/i,r=C/i):S>I?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=X/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=C/r,s=X/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends qn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ji?ot:Rn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _o(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends sc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Eo=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rc=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(u!==y||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*y,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let I=Math.sqrt(x),A=Math.atan2(I,p*_);m=Math.sin(m*A)/I,a=Math.sin(a*A)/I}let S=a*_;if(c=c*m+f*S,l=l*m+d*S,h=h*m+g*S,u=u*m+y*S,m===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wa=new R,yh=new Yt,ji=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dr.copy(i.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),Ur.subVectors(this.max,Js),hs.subVectors(e.a,Js),us.subVectors(e.b,Js),fs.subVectors(e.c,Js),yi.subVectors(us,hs),xi.subVectors(fs,us),Bi.subVectors(hs,fs);let t=[0,-yi.z,yi.y,0,-xi.z,xi.y,0,-Bi.z,Bi.y,yi.z,0,-yi.x,xi.z,0,-xi.x,Bi.z,0,-Bi.x,-yi.y,yi.x,0,-xi.y,xi.x,0,-Bi.y,Bi.x,0];return!Ra(t,hs,us,fs,Ur)||(t=[1,0,0,0,1,0,0,0,1],!Ra(t,hs,us,fs,Ur))?!1:(Nr.crossVectors(yi,xi),t=[Nr.x,Nr.y,Nr.z],Ra(t,hs,us,fs,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$n=[new R,new R,new R,new R,new R,new R,new R,new R],Dn=new R,Dr=new ji,hs=new R,us=new R,fs=new R,yi=new R,xi=new R,Bi=new R,Js=new R,Ur=new R,Nr=new R,zi=new R;function Ra(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zi.fromArray(n,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),c=e.dot(zi),l=t.dot(zi),h=i.dot(zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var hp=new ji,Ks=new R,Aa=new R,ur=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ks,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(Aa)),this.expandByPoint(Ks.copy(e.center).sub(Aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new R,Ca=new R,Or=new R,_i=new R,Pa=new R,Fr=new R,Ia=new R,fr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ca.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(Ca);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Or),a=_i.dot(this.direction),c=-_i.dot(Or),l=_i.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ca).addScaledVector(Or,f),d}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let i=Qn.dot(this.direction),s=Qn.dot(Qn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,i,s,r){Pa.subVectors(t,e),Fr.subVectors(i,e),Ia.crossVectors(Pa,Fr);let o=this.direction.dot(Ia),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,e);let c=a*this.direction.dot(Fr.crossVectors(_i,Fr));if(c<0)return null;let l=a*this.direction.dot(Pa.cross(_i));if(l<0||c+l>o)return null;let h=-a*_i.dot(Ia);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,y,m)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ds.setFromMatrixColumn(e,0).length(),r=1/ds.setFromMatrixColumn(e,1).length(),o=1/ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,y=l*u;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,y=l*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+y,t[1]=c*u,t[5]=y*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=y-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(up,e,fp)}lookAt(e,t,i){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Ei.crossVectors(i,En),Ei.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ei.crossVectors(i,En)),Ei.normalize(),Br.crossVectors(En,Ei),s[0]=Ei.x,s[4]=Br.x,s[8]=En.x,s[1]=Ei.y,s[5]=Br.y,s[9]=En.y,s[2]=Ei.z,s[6]=Br.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],y=i[6],m=i[10],p=i[14],_=i[3],x=i[7],S=i[11],I=i[15],A=s[0],C=s[4],X=s[8],b=s[12],T=s[1],G=s[5],Z=s[9],pe=s[13],U=s[2],z=s[6],W=s[10],se=s[14],re=s[3],ie=s[7],ye=s[11],de=s[15];return r[0]=o*A+a*T+c*U+l*re,r[4]=o*C+a*G+c*z+l*ie,r[8]=o*X+a*Z+c*W+l*ye,r[12]=o*b+a*pe+c*se+l*de,r[1]=h*A+u*T+f*U+d*re,r[5]=h*C+u*G+f*z+d*ie,r[9]=h*X+u*Z+f*W+d*ye,r[13]=h*b+u*pe+f*se+d*de,r[2]=g*A+y*T+m*U+p*re,r[6]=g*C+y*G+m*z+p*ie,r[10]=g*X+y*Z+m*W+p*ye,r[14]=g*b+y*pe+m*se+p*de,r[3]=_*A+x*T+S*U+I*re,r[7]=_*C+x*G+S*z+I*ie,r[11]=_*X+x*Z+S*W+I*ye,r[15]=_*b+x*pe+S*se+I*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+y*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],_=u*m*l-y*f*l+y*c*d-a*m*d-u*c*p+a*f*p,x=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,S=h*y*l-g*u*l+g*a*d-o*y*d-h*a*p+o*u*p,I=g*u*c-h*y*c-g*a*f+o*y*f+h*a*m-o*u*m,A=t*_+i*x+s*S+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=_*C,e[1]=(y*f*r-u*m*r-y*s*d+i*m*d+u*s*p-i*f*p)*C,e[2]=(a*m*r-y*c*r+y*s*l-i*m*l-a*s*p+i*c*p)*C,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*C,e[4]=x*C,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*C,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*C,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*C,e[8]=S*C,e[9]=(g*u*r-h*y*r-g*i*d+t*y*d+h*i*p-t*u*p)*C,e[10]=(o*y*r-g*a*r+g*i*l-t*y*l-o*i*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*C,e[12]=I*C,e[13]=(h*y*s-g*u*s+g*i*f-t*y*f-h*i*m+t*u*m)*C,e[14]=(g*a*s-o*y*s-g*i*c+t*y*c+o*i*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,y=o*h,m=o*u,p=a*u,_=c*l,x=c*h,S=c*u,I=i.x,A=i.y,C=i.z;return s[0]=(1-(y+p))*I,s[1]=(d+S)*I,s[2]=(g-x)*I,s[3]=0,s[4]=(d-S)*A,s[5]=(1-(f+p))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(g+x)*C,s[9]=(m-_)*C,s[10]=(1-(f+y))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ds.set(s[0],s[1],s[2]).length(),o=ds.set(s[4],s[5],s[6]).length(),a=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Un.copy(this);let l=1/r,h=1/o,u=1/a;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=si){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(a===si)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===mo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=si){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(o-r),f=(t+e)*l,d=(i+s)*h,g,y;if(a===si)g=(o+r)*u,y=-2*u;else if(a===mo)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ds=new R,Un=new Wt,up=new R(0,0,0),fp=new R(1,1,1),Ei=new R,Br=new R,En=new R,xh=new Wt,_h=new Yt,vo=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vo.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dp=0,Eh=new R,ps=new Yt,ei=new Wt,zr=new R,js=new R,pp=new R,mp=new Yt,vh=new R(1,0,0),Mh=new R(0,1,0),bh=new R(0,0,1),gp={type:"added"},yp={type:"removed"},un=class n extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new R,t=new vo,i=new Yt,s=new R(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new mt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return Eh.copy(e).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zr.copy(e):zr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(js,zr,this.up):ei.lookAt(zr,js,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ei),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(gp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};un.DEFAULT_UP=new R(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new R,ti=new R,La=new R,ni=new R,ms=new R,gs=new R,Th=new R,Ha=new R,Da=new R,Ua=new R,Gr=!1,qi=class n{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Nn.subVectors(s,t),ti.subVectors(i,t),La.subVectors(e,t);let o=Nn.dot(Nn),a=Nn.dot(ti),c=Nn.dot(La),l=ti.dot(ti),h=ti.dot(La),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getUV(e,t,i,s,r,o,a,c){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),this.getInterpolation(e,t,i,s,r,o,a,c)}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(a,ni.z),c)}static isFrontFacing(e,t,i,s){return Nn.subVectors(i,t),ti.subVectors(e,t),Nn.cross(ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Nn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,i),gs.subVectors(r,i),Ha.subVectors(e,i);let c=ms.dot(Ha),l=gs.dot(Ha);if(c<=0&&l<=0)return t.copy(i);Da.subVectors(e,s);let h=ms.dot(Da),u=gs.dot(Da);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(ms,o);Ua.subVectors(e,r);let d=ms.dot(Ua),g=gs.dot(Ua);if(g>=0&&d<=g)return t.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(gs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Th.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Th,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(i).addScaledVector(ms,o).addScaledVector(gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Na(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var it=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Rt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Rt.workingColorSpace){if(e=Gc(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Na(o,r,e+1/3),this.g=Na(o,r,e),this.b=Na(o,r,e-1/3)}return Rt.toWorkingColorSpace(this,s),this}setStyle(e,t=ot){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){let i=yu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return Rt.fromWorkingColorSpace(hn.copy(this),e),Math.round(qt(hn.r*255,0,255))*65536+Math.round(qt(hn.g*255,0,255))*256+Math.round(qt(hn.b*255,0,255))}getHexString(e=ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(hn.copy(this),t);let i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=ot){Rt.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,i=hn.g,s=hn.b;return e!==ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(kr);let i=ir(vi.h,kr.h,t),s=ir(vi.s,kr.s,t),r=ir(vi.l,kr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new it;it.NAMES=yu;var xp=0,ai=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=Is,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=ja,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ka&&(i.blendSrc=this.blendSrc),this.blendDst!==ja&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bt=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new R,Vr=new ue,kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}};var bo=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var To=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ye=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var _p=0,Sn=new Wt,Oa=new un,ys=new R,vn=new ji,$s=new ji,$t=new R,at=class n extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?To:bo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return Oa.lookAt(e),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ye(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$s.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(vn.min,$s.min),vn.expandByPoint($t),$t.addVectors(vn.max,$s.max),vn.expandByPoint($t)):(vn.expandByPoint($s.min),vn.expandByPoint($s.max))}vn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$t.fromBufferAttribute(a,l),c&&(ys.fromBufferAttribute(e,l),$t.add(ys)),s=Math.max(s,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<a;T++)l[T]=new R,h[T]=new R;let u=new R,f=new R,d=new R,g=new ue,y=new ue,m=new ue,p=new R,_=new R;function x(T,G,Z){u.fromArray(s,T*3),f.fromArray(s,G*3),d.fromArray(s,Z*3),g.fromArray(o,T*2),y.fromArray(o,G*2),m.fromArray(o,Z*2),f.sub(u),d.sub(u),y.sub(g),m.sub(g);let pe=1/(y.x*m.y-m.x*y.y);isFinite(pe)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-y.y).multiplyScalar(pe),_.copy(d).multiplyScalar(y.x).addScaledVector(f,-m.x).multiplyScalar(pe),l[T].add(p),l[G].add(p),l[Z].add(p),h[T].add(_),h[G].add(_),h[Z].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let T=0,G=S.length;T<G;++T){let Z=S[T],pe=Z.start,U=Z.count;for(let z=pe,W=pe+U;z<W;z+=3)x(i[z+0],i[z+1],i[z+2])}let I=new R,A=new R,C=new R,X=new R;function b(T){C.fromArray(r,T*3),X.copy(C);let G=l[T];I.copy(G),I.sub(C.multiplyScalar(C.dot(G))).normalize(),A.crossVectors(X,G);let pe=A.dot(h[T])<0?-1:1;c[T*4]=I.x,c[T*4+1]=I.y,c[T*4+2]=I.z,c[T*4+3]=pe}for(let T=0,G=S.length;T<G;++T){let Z=S[T],pe=Z.start,U=Z.count;for(let z=pe,W=pe+U;z<W;z+=3)b(i[z+0]),b(i[z+1]),b(i[z+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=new Wt,Gi=new fr,Wr=new ur,wh=new R,xs=new R,_s=new R,Es=new R,Fa=new R,Xr=new R,qr=new ue,Yr=new ue,Zr=new ue,Rh=new R,Ah=new R,Ch=new R,Jr=new R,Kr=new R,Xe=class extends un{constructor(e=new at,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Fa.fromBufferAttribute(u,e),o?Xr.addScaledVector(Fa,h):Xr.addScaledVector(Fa.sub(t),h))}t.add(Xr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(Wr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Wr,wh)===null||Gi.origin.distanceToSquared(wh)>(e.far-e.near)**2))&&(Sh.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(Sh),!(i.boundingBox!==null&&Gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=_,I=x;S<I;S+=3){let A=a.getX(S),C=a.getX(S+1),X=a.getX(S+2);s=jr(this,p,e,i,l,h,u,A,C,X),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=a.getX(m),x=a.getX(m+1),S=a.getX(m+2);s=jr(this,o,e,i,l,h,u,_,x,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=_,I=x;S<I;S+=3){let A=S,C=S+1,X=S+2;s=jr(this,p,e,i,l,h,u,A,C,X),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=m,x=m+1,S=m+2;s=jr(this,o,e,i,l,h,u,_,x,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ep(n,e,t,i,s,r,o,a){let c;if(e.side===yn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ri,a),c===null)return null;Kr.copy(a),Kr.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Kr);return l<t.near||l>t.far?null:{distance:l,point:Kr.clone(),object:n}}function jr(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,xs),n.getVertexPosition(c,_s),n.getVertexPosition(l,Es);let h=Ep(n,e,t,i,xs,_s,Es,Jr);if(h){s&&(qr.fromBufferAttribute(s,a),Yr.fromBufferAttribute(s,c),Zr.fromBufferAttribute(s,l),h.uv=qi.getInterpolation(Jr,xs,_s,Es,qr,Yr,Zr,new ue)),r&&(qr.fromBufferAttribute(r,a),Yr.fromBufferAttribute(r,c),Zr.fromBufferAttribute(r,l),h.uv1=qi.getInterpolation(Jr,xs,_s,Es,qr,Yr,Zr,new ue),h.uv2=h.uv1),o&&(Rh.fromBufferAttribute(o,a),Ah.fromBufferAttribute(o,c),Ch.fromBufferAttribute(o,l),h.normal=qi.getInterpolation(Jr,xs,_s,Es,Rh,Ah,Ch,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new R,materialIndex:0};qi.getNormal(xs,_s,Es,u.normal),h.face=u}return h}var rn=class n extends at{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function g(y,m,p,_,x,S,I,A,C,X,b){let T=S/C,G=I/X,Z=S/2,pe=I/2,U=A/2,z=C+1,W=X+1,se=0,re=0,ie=new R;for(let ye=0;ye<W;ye++){let de=ye*G-pe;for(let we=0;we<z;we++){let te=we*T-Z;ie[y]=te*_,ie[m]=de*x,ie[p]=U,l.push(ie.x,ie.y,ie.z),ie[y]=0,ie[m]=0,ie[p]=A>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(we/C),u.push(1-ye/X),se+=1}}for(let ye=0;ye<X;ye++)for(let de=0;de<C;de++){let we=f+de+z*ye,te=f+de+z*(ye+1),me=f+(de+1)+z*(ye+1),Pe=f+(de+1)+z*ye;c.push(we,te,Pe),c.push(te,me,Pe),re+=6}a.addGroup(d,re,b),d+=re,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=Os(n[t]);for(let s in i)e[s]=i[s]}return e}function vp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xu(n){return n.getRenderTarget()===null?n.outputColorSpace:Rt.workingColorSpace}var Mp={clone:Os,merge:dn},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},So=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mn=class extends So{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vs=-90,Ms=1,oc=class extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(vs,Ms,e,t);s.layers=this.layers,this.add(s);let r=new Mn(vs,Ms,e,t);r.layers=this.layers,this.add(r);let o=new Mn(vs,Ms,e,t);o.layers=this.layers,this.add(o);let a=new Mn(vs,Ms,e,t);a.layers=this.layers,this.add(a);let c=new Mn(vs,Ms,e,t);c.layers=this.layers,this.add(c);let l=new Mn(vs,Ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},wo=class extends xn{constructor(e,t,i,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ds,super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ji?ot:Rn),this.texture=new wo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Ti});r.uniforms.tEquirect.value=t;let o=new Xe(s,r),a=t.minFilter;return t.minFilter===cr&&(t.minFilter=wn),new oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ba=new R,Sp=new R,wp=new mt,On=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ba.subVectors(i,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ba),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wp.getNormalMatrix(e),s=this.coplanarPoint(Ba).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new ur,$r=new R,dr=class{constructor(e=new On,t=new On,i=new On,s=new On,r=new On,o=new On){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],y=s[10],m=s[11],p=s[12],_=s[13],x=s[14],S=s[15];if(i[0].setComponents(c-r,f-l,m-d,S-p).normalize(),i[1].setComponents(c+r,f+l,m+d,S+p).normalize(),i[2].setComponents(c+o,f+h,m+g,S+_).normalize(),i[3].setComponents(c-o,f-h,m-g,S-_).normalize(),i[4].setComponents(c-a,f-u,m-y,S-x).normalize(),t===si)i[5].setComponents(c+a,f+u,m+y,S+x).normalize();else if(t===mo)i[5].setComponents(a,u,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if($r.x=s.normal.x>0?e.max.x:e.min.x,$r.y=s.normal.y>0?e.max.y:e.min.y,$r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _u(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rp(n,e){let t=e.isWebGL2,i=new WeakMap;function s(l,h){let u=l.array,f=l.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,f),l.onUploadCallback();let y;if(u instanceof Float32Array)y=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=n.SHORT;else if(u instanceof Uint32Array)y=n.UNSIGNED_INT;else if(u instanceof Int32Array)y=n.INT;else if(u instanceof Int8Array)y=n.BYTE;else if(u instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,l),d.count===-1&&g.length===0&&n.bufferSubData(u,0,f),g.length!==0){for(let y=0,m=g.length;y<m;y++){let p=g[y];t?n.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var mn=class n extends at{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let x=0;x<l;x++){let S=x*u-r;g.push(S,-_,0),y.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let x=_+l*p,S=_+l*(p+1),I=_+1+l*(p+1),A=_+1+l*p;d.push(x,S,A),d.push(S,I,A)}this.setIndex(d),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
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
#endif`,Pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,jp=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qp=`vec3 transformedNormal = objectNormal;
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
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,o0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,v0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,R0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,A0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,D0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,V0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mm=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Am=`uniform sampler2D t2D;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Dm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Um=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gm=`#include <common>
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
}`,km=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Vm=`#define LAMBERT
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
}`,Wm=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ym=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jm=`#define PHONG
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
}`,Km=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jm=`#define STANDARD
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
}`,$m=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qm=`#define TOON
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
}`,eg=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,tg=`uniform float size;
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
}`,ng=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ig=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,sg=`uniform vec3 color;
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
}`,rg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,og=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,dt={alphahash_fragment:Ap,alphahash_pars_fragment:Cp,alphamap_fragment:Pp,alphamap_pars_fragment:Ip,alphatest_fragment:Lp,alphatest_pars_fragment:Hp,aomap_fragment:Dp,aomap_pars_fragment:Up,batching_pars_vertex:Np,batching_vertex:Op,begin_vertex:Fp,beginnormal_vertex:Bp,bsdfs:zp,iridescence_fragment:Gp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Wp,clipping_planes_pars_vertex:Xp,clipping_planes_vertex:qp,color_fragment:Yp,color_pars_fragment:Zp,color_pars_vertex:Jp,color_vertex:Kp,common:jp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:Qp,displacementmap_pars_vertex:e0,displacementmap_vertex:t0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:o0,envmap_common_pars_fragment:a0,envmap_pars_fragment:c0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:v0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:f0,fog_fragment:d0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_fragment:g0,lightmap_pars_fragment:y0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:_0,lights_pars_begin:E0,lights_toon_fragment:M0,lights_toon_pars_fragment:b0,lights_phong_fragment:T0,lights_phong_pars_fragment:S0,lights_physical_fragment:w0,lights_physical_pars_fragment:R0,lights_fragment_begin:A0,lights_fragment_maps:C0,lights_fragment_end:P0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:D0,map_fragment:U0,map_pars_fragment:N0,map_particle_fragment:O0,map_particle_pars_fragment:F0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:z0,morphcolor_vertex:G0,morphnormal_vertex:k0,morphtarget_pars_vertex:V0,morphtarget_vertex:W0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:em,opaque_fragment:tm,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:om,roughnessmap_fragment:am,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:hm,shadowmap_vertex:um,shadowmask_pars_fragment:fm,skinbase_vertex:dm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:ym,specularmap_pars_fragment:xm,tonemapping_fragment:_m,tonemapping_pars_fragment:Em,transmission_fragment:vm,transmission_pars_fragment:Mm,uv_pars_fragment:bm,uv_pars_vertex:Tm,uv_vertex:Sm,worldpos_vertex:wm,background_vert:Rm,background_frag:Am,backgroundCube_vert:Cm,backgroundCube_frag:Pm,cube_vert:Im,cube_frag:Lm,depth_vert:Hm,depth_frag:Dm,distanceRGBA_vert:Um,distanceRGBA_frag:Nm,equirect_vert:Om,equirect_frag:Fm,linedashed_vert:Bm,linedashed_frag:zm,meshbasic_vert:Gm,meshbasic_frag:km,meshlambert_vert:Vm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:qm,meshnormal_vert:Ym,meshnormal_frag:Zm,meshphong_vert:Jm,meshphong_frag:Km,meshphysical_vert:jm,meshphysical_frag:$m,meshtoon_vert:Qm,meshtoon_frag:eg,points_vert:tg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:og},Le={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Vn={basic:{uniforms:dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new it(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:dn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:dn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new it(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:dn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:dn([Le.points,Le.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:dn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:dn([Le.common,Le.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:dn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:dn([Le.sprite,Le.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:dn([Le.common,Le.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:dn([Le.lights,Le.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Vn.physical={uniforms:dn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Qr={r:0,b:0,g:0};function ag(n,e,t,i,s,r,o){let a=new it(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(m,p){let _=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?y(a,c):x&&x.isColor&&(y(x,1),_=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===zo)?(h===void 0&&(h=new Xe(new rn(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Os(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Dt,(u!==x||f!==x.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Xe(new mn(2,2),new An({name:"BackgroundMaterial",uniforms:Os(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function y(m,p){m.getRGB(Qr,xu(n)),i.buffers.color.setClear(Qr.r,Qr.g,Qr.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,y(a,c)},render:g}}function cg(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(U,z,W,se,re){let ie=!1;if(o){let ye=y(se,W,z);l!==ye&&(l=ye,d(l.object)),ie=p(U,se,W,re),ie&&_(U,se,W,re)}else{let ye=z.wireframe===!0;(l.geometry!==se.id||l.program!==W.id||l.wireframe!==ye)&&(l.geometry=se.id,l.program=W.id,l.wireframe=ye,ie=!0)}re!==null&&t.update(re,n.ELEMENT_ARRAY_BUFFER),(ie||h)&&(h=!1,X(U,z,W,se),re!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(re).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function y(U,z,W){let se=W.wireframe===!0,re=a[U.id];re===void 0&&(re={},a[U.id]=re);let ie=re[z.id];ie===void 0&&(ie={},re[z.id]=ie);let ye=ie[se];return ye===void 0&&(ye=m(f()),ie[se]=ye),ye}function m(U){let z=[],W=[],se=[];for(let re=0;re<s;re++)z[re]=0,W[re]=0,se[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:W,attributeDivisors:se,object:U,attributes:{},index:null}}function p(U,z,W,se){let re=l.attributes,ie=z.attributes,ye=0,de=W.getAttributes();for(let we in de)if(de[we].location>=0){let me=re[we],Pe=ie[we];if(Pe===void 0&&(we==="instanceMatrix"&&U.instanceMatrix&&(Pe=U.instanceMatrix),we==="instanceColor"&&U.instanceColor&&(Pe=U.instanceColor)),me===void 0||me.attribute!==Pe||Pe&&me.data!==Pe.data)return!0;ye++}return l.attributesNum!==ye||l.index!==se}function _(U,z,W,se){let re={},ie=z.attributes,ye=0,de=W.getAttributes();for(let we in de)if(de[we].location>=0){let me=ie[we];me===void 0&&(we==="instanceMatrix"&&U.instanceMatrix&&(me=U.instanceMatrix),we==="instanceColor"&&U.instanceColor&&(me=U.instanceColor));let Pe={};Pe.attribute=me,me&&me.data&&(Pe.data=me.data),re[we]=Pe,ye++}l.attributes=re,l.attributesNum=ye,l.index=se}function x(){let U=l.newAttributes;for(let z=0,W=U.length;z<W;z++)U[z]=0}function S(U){I(U,0)}function I(U,z){let W=l.newAttributes,se=l.enabledAttributes,re=l.attributeDivisors;W[U]=1,se[U]===0&&(n.enableVertexAttribArray(U),se[U]=1),re[U]!==z&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,z),re[U]=z)}function A(){let U=l.newAttributes,z=l.enabledAttributes;for(let W=0,se=z.length;W<se;W++)z[W]!==U[W]&&(n.disableVertexAttribArray(W),z[W]=0)}function C(U,z,W,se,re,ie,ye){ye===!0?n.vertexAttribIPointer(U,z,W,re,ie):n.vertexAttribPointer(U,z,W,se,re,ie)}function X(U,z,W,se){if(i.isWebGL2===!1&&(U.isInstancedMesh||se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let re=se.attributes,ie=W.getAttributes(),ye=z.defaultAttributeValues;for(let de in ie){let we=ie[de];if(we.location>=0){let te=re[de];if(te===void 0&&(de==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),de==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let me=te.normalized,Pe=te.itemSize,Be=t.get(te);if(Be===void 0)continue;let be=Be.buffer,qe=Be.type,ke=Be.bytesPerElement,Fe=i.isWebGL2===!0&&(qe===n.INT||qe===n.UNSIGNED_INT||te.gpuType===au);if(te.isInterleavedBufferAttribute){let Ve=te.data,H=Ve.stride,ve=te.offset;if(Ve.isInstancedInterleavedBuffer){for(let oe=0;oe<we.locationSize;oe++)I(we.location+oe,Ve.meshPerAttribute);U.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let oe=0;oe<we.locationSize;oe++)S(we.location+oe);n.bindBuffer(n.ARRAY_BUFFER,be);for(let oe=0;oe<we.locationSize;oe++)C(we.location+oe,Pe/we.locationSize,qe,me,H*ke,(ve+Pe/we.locationSize*oe)*ke,Fe)}else{if(te.isInstancedBufferAttribute){for(let Ve=0;Ve<we.locationSize;Ve++)I(we.location+Ve,te.meshPerAttribute);U.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ve=0;Ve<we.locationSize;Ve++)S(we.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,be);for(let Ve=0;Ve<we.locationSize;Ve++)C(we.location+Ve,Pe/we.locationSize,qe,me,Pe*ke,Pe/we.locationSize*Ve*ke,Fe)}}else if(ye!==void 0){let me=ye[de];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(we.location,me);break;case 3:n.vertexAttrib3fv(we.location,me);break;case 4:n.vertexAttrib4fv(we.location,me);break;default:n.vertexAttrib1fv(we.location,me)}}}}A()}function b(){Z();for(let U in a){let z=a[U];for(let W in z){let se=z[W];for(let re in se)g(se[re].object),delete se[re];delete z[W]}delete a[U]}}function T(U){if(a[U.id]===void 0)return;let z=a[U.id];for(let W in z){let se=z[W];for(let re in se)g(se[re].object),delete se[re];delete z[W]}delete a[U.id]}function G(U){for(let z in a){let W=a[z];if(W[U.id]===void 0)continue;let se=W[U.id];for(let re in se)g(se[re].object),delete se[re];delete W[U.id]}}function Z(){pe(),h=!0,l!==c&&(l=c,d(l.object))}function pe(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:Z,resetDefaultState:pe,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:G,initAttributes:x,enableAttribute:S,disableUnusedAttributes:A}}function lg(n,e,t,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,f){if(f===0)return;let d,g;if(s)d=n,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),t.update(u,r,f)}function l(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function hg(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,S=o||e.has("OES_texture_float"),I=x&&S,A=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:S,floatVertexTextures:I,maxSamples:A}}function ug(n){let e=this,t=null,i=0,s=!1,r=!1,o=new On,a=new mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:i,x=_*4,S=p.clippingState||null;c.value=S,S=h(g,f,x,d);for(let I=0;I!==x;++I)S[I]=t[I];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,S=d;x!==y;++x,S+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function fg(n){let e=new WeakMap;function t(o,a){return a===$a?o.mapping=Ds:a===Qa&&(o.mapping=Us),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$a||a===Qa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ac(c.height/2);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Fs=class extends So{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},As=4,Ph=[.125,.215,.35,.446,.526,.582],Xi=20,za=new Fs,Ih=new it,Ga=null,ka=0,Va=0,Vi=(1+Math.sqrt(5))/2,bs=1/Vi,Lh=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Vi,bs),new R(0,Vi,-bs),new R(bs,0,Vi),new R(-bs,0,Vi),new R(Vi,bs,0),new R(-Vi,bs,0)],Ro=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ga=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ga,ka,Va),e.scissorTest=!1,eo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ga=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:lr,format:Bn,colorSpace:ri,depthBuffer:!1},s=Hh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dg(r)),this._blurMaterial=pg(r,e,t)}return s}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,za)}_sceneToCubeUV(e,t,i,s){let a=new Mn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ih),h.toneMapping=Si,h.autoClear=!1;let d=new bt({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new Xe(new rn,d),y=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy(Ih),y=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;eo(s,_*x,p>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ds||e.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;eo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,za)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Lh[(s-1)%Lh.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xi-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Xi;m>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);let p=[],_=0;for(let C=0;C<Xi;++C){let X=C/y,b=Math.exp(-X*X/2);p.push(b),C===0?_+=b:C<m&&(_+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;let S=this._sizeLods[s],I=3*S*(s>x-As?s-x+As:0),A=4*(this._cubeSize-S);eo(t,I,A,3*S,2*S),c.setRenderTarget(t),c.render(u,za)}};function dg(n){let e=[],t=[],i=[],s=n,r=n-As+1+Ph.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-As?c=Ph[o-n+As-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,_=new Float32Array(y*g*d),x=new Float32Array(m*g*d),S=new Float32Array(p*g*d);for(let A=0;A<d;A++){let C=A%3*2/3-1,X=A>2?0:-1,b=[C,X,0,C+2/3,X,0,C+2/3,X+1,0,C,X,0,C+2/3,X+1,0,C,X+1,0];_.set(b,y*g*A),x.set(f,m*g*A);let T=[A,A,A,A,A,A];S.set(T,p*g*A)}let I=new at;I.setAttribute("position",new kt(_,y)),I.setAttribute("uv",new kt(x,m)),I.setAttribute("faceIndex",new kt(S,p)),e.push(I),s>As&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Hh(n,e,t){let i=new oi(n,e,t);return i.texture.mapping=zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function eo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function pg(n,e,t){let i=new Float32Array(Xi),s=new R(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Dh(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Uh(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}function mg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===$a||c===Qa,h=c===Ds||c===Us;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Ro(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Ro(n));let f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function gg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function yg(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let _=d.array;y=d.version;for(let x=0,S=_.length;x<S;x+=3){let I=_[x+0],A=_[x+1],C=_[x+2];f.push(I,A,A,C,C,I)}}else if(g!==void 0){let _=g.array;y=g.version;for(let x=0,S=_.length/3-1;x<S;x+=3){let I=x+0,A=x+1,C=x+2;f.push(I,A,A,C,C,I)}}else return;let m=new(gu(f)?To:bo)(f,1);m.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function xg(n,e,t,i){let s=i.isWebGL2,r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function h(d,g){n.drawElements(r,g,a,d*c),t.update(g,r,1)}function u(d,g,y){if(y===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,d*c,y),t.update(g,r,y)}function f(d,g,y){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<y;p++)this.render(d[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,y);let p=0;for(let _=0;_<y;_++)p+=g[_];t.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function _g(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Eg(n,e){return n[0]-e[0]}function vg(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Mg(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new Qt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,y=r.get(h);if(y===void 0||y.count!==g){let U=function(){Z.dispose(),r.delete(h),h.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();let _=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,I=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],X=0;_===!0&&(X=1),x===!0&&(X=2),S===!0&&(X=3);let b=h.attributes.position.count*X,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let G=new Float32Array(b*T*4*g),Z=new Eo(G,b,T,g);Z.type=bi,Z.needsUpdate=!0;let pe=X*4;for(let z=0;z<g;z++){let W=I[z],se=A[z],re=C[z],ie=b*T*4*z;for(let ye=0;ye<W.count;ye++){let de=ye*pe;_===!0&&(o.fromBufferAttribute(W,ye),G[ie+de+0]=o.x,G[ie+de+1]=o.y,G[ie+de+2]=o.z,G[ie+de+3]=0),x===!0&&(o.fromBufferAttribute(se,ye),G[ie+de+4]=o.x,G[ie+de+5]=o.y,G[ie+de+6]=o.z,G[ie+de+7]=0),S===!0&&(o.fromBufferAttribute(re,ye),G[ie+de+8]=o.x,G[ie+de+9]=o.y,G[ie+de+10]=o.z,G[ie+de+11]=re.itemSize===4?o.w:1)}}y={count:g,texture:Z,size:new ue(b,T)},r.set(h,y),h.addEventListener("dispose",U)}let m=0;for(let _=0;_<f.length;_++)m+=f[_];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",f),u.getUniforms().setValue(n,"morphTargetsTexture",y.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let d=f===void 0?0:f.length,g=i[h.id];if(g===void 0||g.length!==d){g=[];for(let x=0;x<d;x++)g[x]=[x,0];i[h.id]=g}for(let x=0;x<d;x++){let S=g[x];S[0]=x,S[1]=f[x]}g.sort(vg);for(let x=0;x<8;x++)x<d&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Eg);let y=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let S=a[x],I=S[0],A=S[1];I!==Number.MAX_SAFE_INTEGER&&A?(y&&h.getAttribute("morphTarget"+x)!==y[I]&&h.setAttribute("morphTarget"+x,y[I]),m&&h.getAttribute("morphNormal"+x)!==m[I]&&h.setAttribute("morphNormal"+x,m[I]),s[x]=A,p+=A):(y&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let _=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",_),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function bg(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ao=class extends xn{constructor(e,t,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:Zi,h!==Zi&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Zi&&(i=Mi),i===void 0&&h===Ns&&(i=Yi),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Eu=new xn,vu=new Ao(1,1);vu.compareFunction=mu;var Mu=new Eo,bu=new rc,Tu=new wo,Nh=[],Oh=[],Fh=new Float32Array(16),Bh=new Float32Array(9),zh=new Float32Array(4);function Gs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Nh[s];if(r===void 0&&(r=new Float32Array(s),Nh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ko(n,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function wg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function Rg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function Ag(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;zh.set(i),n.uniformMatrix2fv(this.addr,!1,zh),Jt(t,i)}}function Cg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Bh.set(i),n.uniformMatrix3fv(this.addr,!1,Bh),Jt(t,i)}}function Pg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Fh.set(i),n.uniformMatrix4fv(this.addr,!1,Fh),Jt(t,i)}}function Ig(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function Hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function Dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function Ug(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ng(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function Og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function Fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function Bg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?vu:Eu;t.setTexture2D(e||r,s)}function zg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||bu,s)}function Gg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Tu,s)}function kg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Mu,s)}function Vg(n){switch(n){case 5126:return Tg;case 35664:return Sg;case 35665:return wg;case 35666:return Rg;case 35674:return Ag;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Hg;case 35669:case 35673:return Dg;case 5125:return Ug;case 36294:return Ng;case 36295:return Og;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return kg}}function Wg(n,e){n.uniform1fv(this.addr,e)}function Xg(n,e){let t=Gs(e,this.size,2);n.uniform2fv(this.addr,t)}function qg(n,e){let t=Gs(e,this.size,3);n.uniform3fv(this.addr,t)}function Yg(n,e){let t=Gs(e,this.size,4);n.uniform4fv(this.addr,t)}function Zg(n,e){let t=Gs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jg(n,e){let t=Gs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Kg(n,e){let t=Gs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jg(n,e){n.uniform1iv(this.addr,e)}function $g(n,e){n.uniform2iv(this.addr,e)}function Qg(n,e){n.uniform3iv(this.addr,e)}function e1(n,e){n.uniform4iv(this.addr,e)}function t1(n,e){n.uniform1uiv(this.addr,e)}function n1(n,e){n.uniform2uiv(this.addr,e)}function i1(n,e){n.uniform3uiv(this.addr,e)}function s1(n,e){n.uniform4uiv(this.addr,e)}function r1(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Eu,r[o])}function o1(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bu,r[o])}function a1(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Tu,r[o])}function c1(n,e,t){let i=this.cache,s=e.length,r=ko(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Mu,r[o])}function l1(n){switch(n){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return jg;case 35667:case 35671:return $g;case 35668:case 35672:return Qg;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return c1}}var cc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vg(t.type)}},lc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l1(t.type)}},hc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Wa=/(\w+)(\])?(\[|\.)?/g;function Gh(n,e){n.seq.push(e),n.map[e.id]=e}function h1(n,e,t){let i=n.name,s=i.length;for(Wa.lastIndex=0;;){let r=Wa.exec(i),o=Wa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gh(t,l===void 0?new cc(a,n,e):new lc(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new hc(a),Gh(t,u)),t=u}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);h1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function kh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var u1=37297,f1=0;function d1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function p1(n){let e=Rt.getPrimaries(Rt.workingColorSpace),t=Rt.getPrimaries(n),i;switch(e===t?i="":e===po&&t===fo?i="LinearDisplayP3ToLinearSRGB":e===fo&&t===po&&(i="LinearSRGBToLinearDisplayP3"),n){case ri:case Go:return[i,"LinearTransferOETF"];case ot:case Bc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Vh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+d1(n.getShaderSource(e),o)}else return s}function m1(n,e){let t=p1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function g1(n,e){let t;switch(e){case vd:t="Linear";break;case Md:t="Reinhard";break;case bd:t="OptimizedCineon";break;case Td:t="ACESFilmic";break;case wd:t="AgX";break;case Sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function y1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Cs).join(`
`)}function x1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Cs).join(`
`)}function _1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function E1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Cs(n){return n!==""}function Wh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(n){return n.replace(v1,b1)}var M1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function b1(n,e){let t=dt[e];if(t===void 0){let i=M1.get(e);if(i!==void 0)t=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return uc(t)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(n){return n.replace(T1,S1)}function S1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function w1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ru?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Jf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function R1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:e="ENVMAP_TYPE_CUBE";break;case zo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function A1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(e="ENVMAP_MODE_REFRACTION"),e}function C1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nc:e="ENVMAP_BLENDING_MULTIPLY";break;case _d:e="ENVMAP_BLENDING_MIX";break;case Ed:e="ENVMAP_BLENDING_ADD";break}return e}function P1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function I1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=w1(t),l=R1(t),h=A1(t),u=C1(t),f=P1(t),d=t.isWebGL2?"":y1(t),g=x1(t),y=_1(r),m=s.createProgram(),p,_,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Cs).join(`
`),p.length>0&&(p+=`
`),_=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Cs).join(`
`),_.length>0&&(_+=`
`)):(p=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),_=[d,Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?dt.tonemapping_pars_fragment:"",t.toneMapping!==Si?g1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,m1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),o=uc(o),o=Wh(o,t),o=Xh(o,t),a=uc(a),a=Wh(a,t),a=Xh(a,t),o=qh(o),a=qh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let S=x+p+o,I=x+_+a,A=kh(s,s.VERTEX_SHADER,S),C=kh(s,s.FRAGMENT_SHADER,I);s.attachShader(m,A),s.attachShader(m,C),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function X(Z){if(n.debug.checkShaderErrors){let pe=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(A).trim(),z=s.getShaderInfoLog(C).trim(),W=!0,se=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,A,C);else{let re=Vh(s,A,"vertex"),ie=Vh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+pe+`
`+re+`
`+ie)}else pe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",pe):(U===""||z==="")&&(se=!1);se&&(Z.diagnostics={runnable:W,programLog:pe,vertexShader:{log:U,prefix:p},fragmentShader:{log:z,prefix:_}})}s.deleteShader(A),s.deleteShader(C),b=new Hs(s,m),T=E1(s,m)}let b;this.getUniforms=function(){return b===void 0&&X(this),b};let T;this.getAttributes=function(){return T===void 0&&X(this),T};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(m,u1)),G},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=C,this}var L1=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dc(e),t.set(e,i)),i}},dc=class{constructor(e){this.id=L1++,this.code=e,this.usedTimes=0}};function H1(n,e,t,i,s,r,o){let a=new Mo,c=new fc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return b===0?"uv":`uv${b}`}function m(b,T,G,Z,pe){let U=Z.fog,z=pe.geometry,W=b.isMeshStandardMaterial?Z.environment:null,se=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),re=se&&se.mapping===zo?se.image.height:null,ie=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ye=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,de=ye!==void 0?ye.length:0,we=0;z.morphAttributes.position!==void 0&&(we=1),z.morphAttributes.normal!==void 0&&(we=2),z.morphAttributes.color!==void 0&&(we=3);let te,me,Pe,Be;if(ie){let Tt=Vn[ie];te=Tt.vertexShader,me=Tt.fragmentShader}else te=b.vertexShader,me=b.fragmentShader,c.update(b),Pe=c.getVertexShaderID(b),Be=c.getFragmentShaderID(b);let be=n.getRenderTarget(),qe=pe.isInstancedMesh===!0,ke=pe.isBatchedMesh===!0,Fe=!!b.map,Ve=!!b.matcap,H=!!se,ve=!!b.aoMap,oe=!!b.lightMap,$=!!b.bumpMap,k=!!b.normalMap,Te=!!b.displacementMap,ce=!!b.emissiveMap,v=!!b.metalnessMap,E=!!b.roughnessMap,w=b.anisotropy>0,L=b.clearcoat>0,F=b.iridescence>0,j=b.sheen>0,le=b.transmission>0,xe=w&&!!b.anisotropyMap,ge=L&&!!b.clearcoatMap,Me=L&&!!b.clearcoatNormalMap,Re=L&&!!b.clearcoatRoughnessMap,ee=F&&!!b.iridescenceMap,Ue=F&&!!b.iridescenceThicknessMap,P=j&&!!b.sheenColorMap,Y=j&&!!b.sheenRoughnessMap,ne=!!b.specularMap,ae=!!b.specularColorMap,Ie=!!b.specularIntensityMap,Ge=le&&!!b.transmissionMap,Je=le&&!!b.thicknessMap,Qe=!!b.gradientMap,Se=!!b.alphaMap,D=b.alphaTest>0,J=!!b.alphaHash,he=!!b.extensions,ze=!!z.attributes.uv1,Ne=!!z.attributes.uv2,ct=!!z.attributes.uv3,gt=Si;return b.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(gt=n.toneMapping),{isWebGL2:h,shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:me,defines:b.defines,customVertexShaderID:Pe,customFragmentShaderID:Be,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ke,instancing:qe,instancingColor:qe&&pe.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ri,map:Fe,matcap:Ve,envMap:H,envMapMode:H&&se.mapping,envMapCubeUVHeight:re,aoMap:ve,lightMap:oe,bumpMap:$,normalMap:k,displacementMap:f&&Te,emissiveMap:ce,normalMapObjectSpace:k&&b.normalMapType===Fd,normalMapTangentSpace:k&&b.normalMapType===Fc,metalnessMap:v,roughnessMap:E,anisotropy:w,anisotropyMap:xe,clearcoat:L,clearcoatMap:ge,clearcoatNormalMap:Me,clearcoatRoughnessMap:Re,iridescence:F,iridescenceMap:ee,iridescenceThicknessMap:Ue,sheen:j,sheenColorMap:P,sheenRoughnessMap:Y,specularMap:ne,specularColorMap:ae,specularIntensityMap:Ie,transmission:le,transmissionMap:Ge,thicknessMap:Je,gradientMap:Qe,opaque:b.transparent===!1&&b.blending===Is,alphaMap:Se,alphaTest:D,alphaHash:J,combine:b.combine,mapUv:Fe&&y(b.map.channel),aoMapUv:ve&&y(b.aoMap.channel),lightMapUv:oe&&y(b.lightMap.channel),bumpMapUv:$&&y(b.bumpMap.channel),normalMapUv:k&&y(b.normalMap.channel),displacementMapUv:Te&&y(b.displacementMap.channel),emissiveMapUv:ce&&y(b.emissiveMap.channel),metalnessMapUv:v&&y(b.metalnessMap.channel),roughnessMapUv:E&&y(b.roughnessMap.channel),anisotropyMapUv:xe&&y(b.anisotropyMap.channel),clearcoatMapUv:ge&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Me&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:P&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&y(b.sheenRoughnessMap.channel),specularMapUv:ne&&y(b.specularMap.channel),specularColorMapUv:ae&&y(b.specularColorMap.channel),specularIntensityMapUv:Ie&&y(b.specularIntensityMap.channel),transmissionMapUv:Ge&&y(b.transmissionMap.channel),thicknessMapUv:Je&&y(b.thicknessMap.channel),alphaMapUv:Se&&y(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(k||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:ze,vertexUv2s:Ne,vertexUv3s:ct,pointsUvs:pe.isPoints===!0&&!!z.attributes.uv&&(Fe||Se),fog:!!U,useFog:b.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:pe.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:we,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&G.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Fe&&b.map.isVideoTexture===!0&&Rt.getTransfer(b.map.colorSpace)===Dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===lt,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:he&&b.extensions.derivatives===!0,extensionFragDepth:he&&b.extensions.fragDepth===!0,extensionDrawBuffers:he&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:he&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:he&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let G in b.defines)T.push(G),T.push(b.defines[G]);return b.isRawShaderMaterial===!1&&(_(T,b),x(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function _(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function x(b,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function S(b){let T=g[b.type],G;if(T){let Z=Vn[T];G=Mp.clone(Z.uniforms)}else G=b.uniforms;return G}function I(b,T){let G;for(let Z=0,pe=l.length;Z<pe;Z++){let U=l[Z];if(U.cacheKey===T){G=U,++G.usedTimes;break}}return G===void 0&&(G=new I1(n,T,b,r),l.push(G)),G}function A(b){if(--b.usedTimes===0){let T=l.indexOf(b);l[T]=l[l.length-1],l.pop(),b.destroy()}}function C(b){c.remove(b)}function X(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:I,releaseProgram:A,releaseShaderCache:C,programs:l,dispose:X}}function D1(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function U1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Zh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,g,y,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),e++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||U1),i.length>1&&i.sort(f||Zh),s.length>1&&s.sort(f||Zh)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function N1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Jh,n.set(i,[o])):s>=r.length?(o=new Jh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function O1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new it};break;case"SpotLight":t={position:new R,direction:new R,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function F1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var B1=0;function z1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function G1(n,e){let t=new O1,i=F1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new R);let r=new R,o=new Wt,a=new Wt;function c(h,u){let f=0,d=0,g=0;for(let Z=0;Z<9;Z++)s.probe[Z].set(0,0,0);let y=0,m=0,p=0,_=0,x=0,S=0,I=0,A=0,C=0,X=0,b=0;h.sort(z1);let T=u===!0?Math.PI:1;for(let Z=0,pe=h.length;Z<pe;Z++){let U=h[Z],z=U.color,W=U.intensity,se=U.distance,re=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=z.r*W*T,d+=z.g*W*T,g+=z.b*W*T;else if(U.isLightProbe){for(let ie=0;ie<9;ie++)s.probe[ie].addScaledVector(U.sh.coefficients[ie],W);b++}else if(U.isDirectionalLight){let ie=t.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity*T),U.castShadow){let ye=U.shadow,de=i.get(U);de.shadowBias=ye.bias,de.shadowNormalBias=ye.normalBias,de.shadowRadius=ye.radius,de.shadowMapSize=ye.mapSize,s.directionalShadow[y]=de,s.directionalShadowMap[y]=re,s.directionalShadowMatrix[y]=U.shadow.matrix,S++}s.directional[y]=ie,y++}else if(U.isSpotLight){let ie=t.get(U);ie.position.setFromMatrixPosition(U.matrixWorld),ie.color.copy(z).multiplyScalar(W*T),ie.distance=se,ie.coneCos=Math.cos(U.angle),ie.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ie.decay=U.decay,s.spot[p]=ie;let ye=U.shadow;if(U.map&&(s.spotLightMap[C]=U.map,C++,ye.updateMatrices(U),U.castShadow&&X++),s.spotLightMatrix[p]=ye.matrix,U.castShadow){let de=i.get(U);de.shadowBias=ye.bias,de.shadowNormalBias=ye.normalBias,de.shadowRadius=ye.radius,de.shadowMapSize=ye.mapSize,s.spotShadow[p]=de,s.spotShadowMap[p]=re,A++}p++}else if(U.isRectAreaLight){let ie=t.get(U);ie.color.copy(z).multiplyScalar(W),ie.halfWidth.set(U.width*.5,0,0),ie.halfHeight.set(0,U.height*.5,0),s.rectArea[_]=ie,_++}else if(U.isPointLight){let ie=t.get(U);if(ie.color.copy(U.color).multiplyScalar(U.intensity*T),ie.distance=U.distance,ie.decay=U.decay,U.castShadow){let ye=U.shadow,de=i.get(U);de.shadowBias=ye.bias,de.shadowNormalBias=ye.normalBias,de.shadowRadius=ye.radius,de.shadowMapSize=ye.mapSize,de.shadowCameraNear=ye.camera.near,de.shadowCameraFar=ye.camera.far,s.pointShadow[m]=de,s.pointShadowMap[m]=re,s.pointShadowMatrix[m]=U.shadow.matrix,I++}s.point[m]=ie,m++}else if(U.isHemisphereLight){let ie=t.get(U);ie.skyColor.copy(U.color).multiplyScalar(W*T),ie.groundColor.copy(U.groundColor).multiplyScalar(W*T),s.hemi[x]=ie,x++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let G=s.hash;(G.directionalLength!==y||G.pointLength!==m||G.spotLength!==p||G.rectAreaLength!==_||G.hemiLength!==x||G.numDirectionalShadows!==S||G.numPointShadows!==I||G.numSpotShadows!==A||G.numSpotMaps!==C||G.numLightProbes!==b)&&(s.directional.length=y,s.spot.length=p,s.rectArea.length=_,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=A+C-X,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=X,s.numLightProbes=b,G.directionalLength=y,G.pointLength=m,G.spotLength=p,G.rectAreaLength=_,G.hemiLength=x,G.numDirectionalShadows=S,G.numPointShadows=I,G.numSpotShadows=A,G.numSpotMaps=C,G.numLightProbes=b,s.version=B1++)}function l(h,u){let f=0,d=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){let S=h[_];if(S.isDirectionalLight){let I=s.directional[f];I.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),f++}else if(S.isSpotLight){let I=s.spot[g];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let I=s.rectArea[y];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(p),a.identity(),o.copy(S.matrixWorld),o.premultiply(p),a.extractRotation(o),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let I=s.point[d];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let I=s.hemi[m];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function Kh(n,e){let t=new G1(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){t.setup(i,u)}function l(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function k1(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),c;return a===void 0?(c=new Kh(n,e),t.set(r,[c])):o>=a.length?(c=new Kh(n,e),a.push(c)):c=a[o],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var pc=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},V1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W1=`uniform sampler2D shadow_pass;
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
}`;function X1(n,e,t){let i=new dr,s=new ue,r=new ue,o=new Qt,a=new pc({depthPacking:Od}),c=new mc,l={},h=t.maxTextureSize,u={[Ri]:yn,[yn]:Ri,[lt]:lt},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:V1,fragmentShader:W1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ru;let p=this.type;this.render=function(A,C,X){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),T=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Ti),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let pe=p!==ii&&this.type===ii,U=p===ii&&this.type!==ii;for(let z=0,W=A.length;z<W;z++){let se=A[z],re=se.shadow;if(re===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;s.copy(re.mapSize);let ie=re.getFrameExtents();if(s.multiply(ie),r.copy(re.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,re.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,re.mapSize.y=r.y)),re.map===null||pe===!0||U===!0){let de=this.type!==ii?{minFilter:pn,magFilter:pn}:{};re.map!==null&&re.map.dispose(),re.map=new oi(s.x,s.y,de),re.map.texture.name=se.name+".shadowMap",re.camera.updateProjectionMatrix()}n.setRenderTarget(re.map),n.clear();let ye=re.getViewportCount();for(let de=0;de<ye;de++){let we=re.getViewport(de);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),Z.viewport(o),re.updateMatrices(se,de),i=re.getFrustum(),S(C,X,re.camera,se,this.type)}re.isPointLightShadow!==!0&&this.type===ii&&_(re,X),re.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,T,G)};function _(A,C){let X=e.update(y);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new oi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,X,f,y,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,X,d,y,null)}function x(A,C,X,b){let T=null,G=X.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(G!==void 0)T=G;else if(T=X.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Z=T.uuid,pe=C.uuid,U=l[Z];U===void 0&&(U={},l[Z]=U);let z=U[pe];z===void 0&&(z=T.clone(),U[pe]=z,C.addEventListener("dispose",I)),T=z}if(T.visible=C.visible,T.wireframe=C.wireframe,b===ii?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:u[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,X.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Z=n.properties.get(T);Z.light=X}return T}function S(A,C,X,b,T){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===ii)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld);let pe=e.update(A),U=A.material;if(Array.isArray(U)){let z=pe.groups;for(let W=0,se=z.length;W<se;W++){let re=z[W],ie=U[re.materialIndex];if(ie&&ie.visible){let ye=x(A,ie,b,T);A.onBeforeShadow(n,A,C,X,pe,ye,re),n.renderBufferDirect(X,null,pe,ye,A,re),A.onAfterShadow(n,A,C,X,pe,ye,re)}}}else if(U.visible){let z=x(A,U,b,T);A.onBeforeShadow(n,A,C,X,pe,z,null),n.renderBufferDirect(X,null,pe,z,A,null),A.onAfterShadow(n,A,C,X,pe,z,null)}}let Z=A.children;for(let pe=0,U=Z.length;pe<U;pe++)S(Z[pe],C,X,b,T)}function I(A){A.target.removeEventListener("dispose",I);for(let X in l){let b=l[X],T=A.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function q1(n,e,t){let i=t.isWebGL2;function s(){let D=!1,J=new Qt,he=null,ze=new Qt(0,0,0,0);return{setMask:function(Ne){he!==Ne&&!D&&(n.colorMask(Ne,Ne,Ne,Ne),he=Ne)},setLocked:function(Ne){D=Ne},setClear:function(Ne,ct,gt,At,Tt){Tt===!0&&(Ne*=At,ct*=At,gt*=At),J.set(Ne,ct,gt,At),ze.equals(J)===!1&&(n.clearColor(Ne,ct,gt,At),ze.copy(J))},reset:function(){D=!1,he=null,ze.set(-1,0,0,0)}}}function r(){let D=!1,J=null,he=null,ze=null;return{setTest:function(Ne){Ne?ke(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(Ne){J!==Ne&&!D&&(n.depthMask(Ne),J=Ne)},setFunc:function(Ne){if(he!==Ne){switch(Ne){case fd:n.depthFunc(n.NEVER);break;case dd:n.depthFunc(n.ALWAYS);break;case pd:n.depthFunc(n.LESS);break;case co:n.depthFunc(n.LEQUAL);break;case md:n.depthFunc(n.EQUAL);break;case gd:n.depthFunc(n.GEQUAL);break;case yd:n.depthFunc(n.GREATER);break;case xd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Ne}},setLocked:function(Ne){D=Ne},setClear:function(Ne){ze!==Ne&&(n.clearDepth(Ne),ze=Ne)},reset:function(){D=!1,J=null,he=null,ze=null}}}function o(){let D=!1,J=null,he=null,ze=null,Ne=null,ct=null,gt=null,At=null,Tt=null;return{setTest:function(Et){D||(Et?ke(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Et){J!==Et&&!D&&(n.stencilMask(Et),J=Et)},setFunc:function(Et,Ot,Hn){(he!==Et||ze!==Ot||Ne!==Hn)&&(n.stencilFunc(Et,Ot,Hn),he=Et,ze=Ot,Ne=Hn)},setOp:function(Et,Ot,Hn){(ct!==Et||gt!==Ot||At!==Hn)&&(n.stencilOp(Et,Ot,Hn),ct=Et,gt=Ot,At=Hn)},setLocked:function(Et){D=Et},setClear:function(Et){Tt!==Et&&(n.clearStencil(Et),Tt=Et)},reset:function(){D=!1,J=null,he=null,ze=null,Ne=null,ct=null,gt=null,At=null,Tt=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,y=[],m=null,p=!1,_=null,x=null,S=null,I=null,A=null,C=null,X=null,b=new it(0,0,0),T=0,G=!1,Z=null,pe=null,U=null,z=null,W=null,se=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,ie=0,ye=n.getParameter(n.VERSION);ye.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(ye)[1]),re=ie>=1):ye.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(ye)[1]),re=ie>=2);let de=null,we={},te=n.getParameter(n.SCISSOR_BOX),me=n.getParameter(n.VIEWPORT),Pe=new Qt().fromArray(te),Be=new Qt().fromArray(me);function be(D,J,he,ze){let Ne=new Uint8Array(4),ct=n.createTexture();n.bindTexture(D,ct),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<he;gt++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(J,0,n.RGBA,1,1,ze,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(J+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return ct}let qe={};qe[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),qe[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(qe[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qe[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ke(n.DEPTH_TEST),c.setFunc(co),ce(!1),v(Pl),ke(n.CULL_FACE),k(Ti);function ke(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function Fe(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function Ve(D,J){return d[D]!==J?(n.bindFramebuffer(D,J),d[D]=J,i&&(D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=J),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=J)),!0):!1}function H(D,J){let he=y,ze=!1;if(D)if(he=g.get(J),he===void 0&&(he=[],g.set(J,he)),D.isWebGLMultipleRenderTargets){let Ne=D.texture;if(he.length!==Ne.length||he[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,gt=Ne.length;ct<gt;ct++)he[ct]=n.COLOR_ATTACHMENT0+ct;he.length=Ne.length,ze=!0}}else he[0]!==n.COLOR_ATTACHMENT0&&(he[0]=n.COLOR_ATTACHMENT0,ze=!0);else he[0]!==n.BACK&&(he[0]=n.BACK,ze=!0);ze&&(t.isWebGL2?n.drawBuffers(he):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(he))}function ve(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let oe={[Wi]:n.FUNC_ADD,[jf]:n.FUNC_SUBTRACT,[$f]:n.FUNC_REVERSE_SUBTRACT};if(i)oe[Dl]=n.MIN,oe[Ul]=n.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(oe[Dl]=D.MIN_EXT,oe[Ul]=D.MAX_EXT)}let $={[Qf]:n.ZERO,[ed]:n.ONE,[td]:n.SRC_COLOR,[Ka]:n.SRC_ALPHA,[ad]:n.SRC_ALPHA_SATURATE,[rd]:n.DST_COLOR,[id]:n.DST_ALPHA,[nd]:n.ONE_MINUS_SRC_COLOR,[ja]:n.ONE_MINUS_SRC_ALPHA,[od]:n.ONE_MINUS_DST_COLOR,[sd]:n.ONE_MINUS_DST_ALPHA,[cd]:n.CONSTANT_COLOR,[ld]:n.ONE_MINUS_CONSTANT_COLOR,[hd]:n.CONSTANT_ALPHA,[ud]:n.ONE_MINUS_CONSTANT_ALPHA};function k(D,J,he,ze,Ne,ct,gt,At,Tt,Et){if(D===Ti){p===!0&&(Fe(n.BLEND),p=!1);return}if(p===!1&&(ke(n.BLEND),p=!0),D!==Kf){if(D!==_||Et!==G){if((x!==Wi||A!==Wi)&&(n.blendEquation(n.FUNC_ADD),x=Wi,A=Wi),Et)switch(D){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Il:n.blendFunc(n.ONE,n.ONE);break;case Ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Il:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,I=null,C=null,X=null,b.set(0,0,0),T=0,_=D,G=Et}return}Ne=Ne||J,ct=ct||he,gt=gt||ze,(J!==x||Ne!==A)&&(n.blendEquationSeparate(oe[J],oe[Ne]),x=J,A=Ne),(he!==S||ze!==I||ct!==C||gt!==X)&&(n.blendFuncSeparate($[he],$[ze],$[ct],$[gt]),S=he,I=ze,C=ct,X=gt),(At.equals(b)===!1||Tt!==T)&&(n.blendColor(At.r,At.g,At.b,Tt),b.copy(At),T=Tt),_=D,G=!1}function Te(D,J){D.side===lt?Fe(n.CULL_FACE):ke(n.CULL_FACE);let he=D.side===yn;J&&(he=!he),ce(he),D.blending===Is&&D.transparent===!1?k(Ti):k(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),c.setFunc(D.depthFunc),c.setTest(D.depthTest),c.setMask(D.depthWrite),a.setMask(D.colorWrite);let ze=D.stencilWrite;l.setTest(ze),ze&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),w(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ke(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(D){Z!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),Z=D)}function v(D){D!==Yf?(ke(n.CULL_FACE),D!==pe&&(D===Pl?n.cullFace(n.BACK):D===Zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),pe=D}function E(D){D!==U&&(re&&n.lineWidth(D),U=D)}function w(D,J,he){D?(ke(n.POLYGON_OFFSET_FILL),(z!==J||W!==he)&&(n.polygonOffset(J,he),z=J,W=he)):Fe(n.POLYGON_OFFSET_FILL)}function L(D){D?ke(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function F(D){D===void 0&&(D=n.TEXTURE0+se-1),de!==D&&(n.activeTexture(D),de=D)}function j(D,J,he){he===void 0&&(de===null?he=n.TEXTURE0+se-1:he=de);let ze=we[he];ze===void 0&&(ze={type:void 0,texture:void 0},we[he]=ze),(ze.type!==D||ze.texture!==J)&&(de!==he&&(n.activeTexture(he),de=he),n.bindTexture(D,J||qe[D]),ze.type=D,ze.texture=J)}function le(){let D=we[de];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function xe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function P(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(D){Pe.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Pe.copy(D))}function Ge(D){Be.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Be.copy(D))}function Je(D,J){let he=u.get(J);he===void 0&&(he=new WeakMap,u.set(J,he));let ze=he.get(D);ze===void 0&&(ze=n.getUniformBlockIndex(J,D.name),he.set(D,ze))}function Qe(D,J){let ze=u.get(J).get(D);h.get(J)!==ze&&(n.uniformBlockBinding(J,ze,D.__bindingPointIndex),h.set(J,ze))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},de=null,we={},d={},g=new WeakMap,y=[],m=null,p=!1,_=null,x=null,S=null,I=null,A=null,C=null,X=null,b=new it(0,0,0),T=0,G=!1,Z=null,pe=null,U=null,z=null,W=null,Pe.set(0,0,n.canvas.width,n.canvas.height),Be.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ke,disable:Fe,bindFramebuffer:Ve,drawBuffers:H,useProgram:ve,setBlending:k,setMaterial:Te,setFlipSided:ce,setCullFace:v,setLineWidth:E,setPolygonOffset:w,setScissorTest:L,activeTexture:F,bindTexture:j,unbindTexture:le,compressedTexImage2D:xe,compressedTexImage3D:ge,texImage2D:ne,texImage3D:ae,updateUBOMapping:Je,uniformBlockBinding:Qe,texStorage2D:P,texStorage3D:Y,texSubImage2D:Me,texSubImage3D:Re,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ue,scissor:Ie,viewport:Ge,reset:Se}}function Y1(n,e,t,i,s,r,o){let a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,E){return d?new OffscreenCanvas(v,E):yo("canvas")}function y(v,E,w,L){let F=1;if((v.width>L||v.height>L)&&(F=L/Math.max(v.width,v.height)),F<1||E===!0)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap){let j=E?go:Math.floor,le=j(F*v.width),xe=j(F*v.height);u===void 0&&(u=g(le,xe));let ge=w?g(le,xe):u;return ge.width=le,ge.height=xe,ge.getContext("2d").drawImage(v,0,0,le,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+v.width+"x"+v.height+") to ("+le+"x"+xe+")."),ge}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+v.width+"x"+v.height+")."),v;return v}function m(v){return ic(v.width)&&ic(v.height)}function p(v){return a?!1:v.wrapS!==Fn||v.wrapT!==Fn||v.minFilter!==pn&&v.minFilter!==wn}function _(v,E){return v.generateMipmaps&&E&&v.minFilter!==pn&&v.minFilter!==wn}function x(v){n.generateMipmap(v)}function S(v,E,w,L,F=!1){if(a===!1)return E;if(v!==null){if(n[v]!==void 0)return n[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let j=E;if(E===n.RED&&(w===n.FLOAT&&(j=n.R32F),w===n.HALF_FLOAT&&(j=n.R16F),w===n.UNSIGNED_BYTE&&(j=n.R8)),E===n.RED_INTEGER&&(w===n.UNSIGNED_BYTE&&(j=n.R8UI),w===n.UNSIGNED_SHORT&&(j=n.R16UI),w===n.UNSIGNED_INT&&(j=n.R32UI),w===n.BYTE&&(j=n.R8I),w===n.SHORT&&(j=n.R16I),w===n.INT&&(j=n.R32I)),E===n.RG&&(w===n.FLOAT&&(j=n.RG32F),w===n.HALF_FLOAT&&(j=n.RG16F),w===n.UNSIGNED_BYTE&&(j=n.RG8)),E===n.RGBA){let le=F?uo:Rt.getTransfer(L);w===n.FLOAT&&(j=n.RGBA32F),w===n.HALF_FLOAT&&(j=n.RGBA16F),w===n.UNSIGNED_BYTE&&(j=le===Dt?n.SRGB8_ALPHA8:n.RGBA8),w===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),w===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function I(v,E,w){return _(v,w)===!0||v.isFramebufferTexture&&v.minFilter!==pn&&v.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?E.mipmaps.length:1}function A(v){return v===pn||v===Nl||v===ga?n.NEAREST:n.LINEAR}function C(v){let E=v.target;E.removeEventListener("dispose",C),b(E),E.isVideoTexture&&h.delete(E)}function X(v){let E=v.target;E.removeEventListener("dispose",X),G(E)}function b(v){let E=i.get(v);if(E.__webglInit===void 0)return;let w=v.source,L=f.get(w);if(L){let F=L[E.__cacheKey];F.usedTimes--,F.usedTimes===0&&T(v),Object.keys(L).length===0&&f.delete(w)}i.remove(v)}function T(v){let E=i.get(v);n.deleteTexture(E.__webglTexture);let w=v.source,L=f.get(w);delete L[E.__cacheKey],o.memory.textures--}function G(v){let E=v.texture,w=i.get(v),L=i.get(E);if(L.__webglTexture!==void 0&&(n.deleteTexture(L.__webglTexture),o.memory.textures--),v.depthTexture&&v.depthTexture.dispose(),v.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(w.__webglFramebuffer[F]))for(let j=0;j<w.__webglFramebuffer[F].length;j++)n.deleteFramebuffer(w.__webglFramebuffer[F][j]);else n.deleteFramebuffer(w.__webglFramebuffer[F]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[F])}else{if(Array.isArray(w.__webglFramebuffer))for(let F=0;F<w.__webglFramebuffer.length;F++)n.deleteFramebuffer(w.__webglFramebuffer[F]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let F=0;F<w.__webglColorRenderbuffer.length;F++)w.__webglColorRenderbuffer[F]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[F]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}if(v.isWebGLMultipleRenderTargets)for(let F=0,j=E.length;F<j;F++){let le=i.get(E[F]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(E[F])}i.remove(E),i.remove(v)}let Z=0;function pe(){Z=0}function U(){let v=Z;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),Z+=1,v}function z(v){let E=[];return E.push(v.wrapS),E.push(v.wrapT),E.push(v.wrapR||0),E.push(v.magFilter),E.push(v.minFilter),E.push(v.anisotropy),E.push(v.internalFormat),E.push(v.format),E.push(v.type),E.push(v.generateMipmaps),E.push(v.premultiplyAlpha),E.push(v.flipY),E.push(v.unpackAlignment),E.push(v.colorSpace),E.join()}function W(v,E){let w=i.get(v);if(v.isVideoTexture&&Te(v),v.isRenderTargetTexture===!1&&v.version>0&&w.__version!==v.version){let L=v.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(w,v,E);return}}t.bindTexture(n.TEXTURE_2D,w.__webglTexture,n.TEXTURE0+E)}function se(v,E){let w=i.get(v);if(v.version>0&&w.__version!==v.version){Pe(w,v,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,w.__webglTexture,n.TEXTURE0+E)}function re(v,E){let w=i.get(v);if(v.version>0&&w.__version!==v.version){Pe(w,v,E);return}t.bindTexture(n.TEXTURE_3D,w.__webglTexture,n.TEXTURE0+E)}function ie(v,E){let w=i.get(v);if(v.version>0&&w.__version!==v.version){Be(w,v,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+E)}let ye={[sn]:n.REPEAT,[Fn]:n.CLAMP_TO_EDGE,[ec]:n.MIRRORED_REPEAT},de={[pn]:n.NEAREST,[Nl]:n.NEAREST_MIPMAP_NEAREST,[ga]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[Rd]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},we={[Bd]:n.NEVER,[Xd]:n.ALWAYS,[zd]:n.LESS,[mu]:n.LEQUAL,[Gd]:n.EQUAL,[Wd]:n.GEQUAL,[kd]:n.GREATER,[Vd]:n.NOTEQUAL};function te(v,E,w){if(w?(n.texParameteri(v,n.TEXTURE_WRAP_S,ye[E.wrapS]),n.texParameteri(v,n.TEXTURE_WRAP_T,ye[E.wrapT]),(v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY)&&n.texParameteri(v,n.TEXTURE_WRAP_R,ye[E.wrapR]),n.texParameteri(v,n.TEXTURE_MAG_FILTER,de[E.magFilter]),n.texParameteri(v,n.TEXTURE_MIN_FILTER,de[E.minFilter])):(n.texParameteri(v,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(v,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY)&&n.texParameteri(v,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==Fn||E.wrapT!==Fn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(v,n.TEXTURE_MAG_FILTER,A(E.magFilter)),n.texParameteri(v,n.TEXTURE_MIN_FILTER,A(E.minFilter)),E.minFilter!==pn&&E.minFilter!==wn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(v,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(v,n.TEXTURE_COMPARE_FUNC,we[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===pn||E.minFilter!==ga&&E.minFilter!==cr||E.type===bi&&e.has("OES_texture_float_linear")===!1||a===!1&&E.type===lr&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(v,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function me(v,E){let w=!1;v.__webglInit===void 0&&(v.__webglInit=!0,E.addEventListener("dispose",C));let L=E.source,F=f.get(L);F===void 0&&(F={},f.set(L,F));let j=z(E);if(j!==v.__cacheKey){F[j]===void 0&&(F[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,w=!0),F[j].usedTimes++;let le=F[v.__cacheKey];le!==void 0&&(F[v.__cacheKey].usedTimes--,le.usedTimes===0&&T(E)),v.__cacheKey=j,v.__webglTexture=F[j].texture}return w}function Pe(v,E,w){let L=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(L=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(L=n.TEXTURE_3D);let F=me(v,E),j=E.source;t.bindTexture(L,v.__webglTexture,n.TEXTURE0+w);let le=i.get(j);if(j.version!==le.__version||F===!0){t.activeTexture(n.TEXTURE0+w);let xe=Rt.getPrimaries(Rt.workingColorSpace),ge=E.colorSpace===Rn?null:Rt.getPrimaries(E.colorSpace),Me=E.colorSpace===Rn||xe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Re=p(E)&&m(E.image)===!1,ee=y(E.image,Re,!1,s.maxTextureSize);ee=ce(E,ee);let Ue=m(ee)||a,P=r.convert(E.format,E.colorSpace),Y=r.convert(E.type),ne=S(E.internalFormat,P,Y,E.colorSpace,E.isVideoTexture);te(L,E,Ue);let ae,Ie=E.mipmaps,Ge=a&&E.isVideoTexture!==!0&&ne!==du,Je=le.__version===void 0||F===!0,Qe=I(E,ee,Ue);if(E.isDepthTexture)ne=n.DEPTH_COMPONENT,a?E.type===bi?ne=n.DEPTH_COMPONENT32F:E.type===Mi?ne=n.DEPTH_COMPONENT24:E.type===Yi?ne=n.DEPTH24_STENCIL8:ne=n.DEPTH_COMPONENT16:E.type===bi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Zi&&ne===n.DEPTH_COMPONENT&&E.type!==Oc&&E.type!==Mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Mi,Y=r.convert(E.type)),E.format===Ns&&ne===n.DEPTH_COMPONENT&&(ne=n.DEPTH_STENCIL,E.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Yi,Y=r.convert(E.type))),Je&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,ne,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,ne,ee.width,ee.height,0,P,Y,null));else if(E.isDataTexture)if(Ie.length>0&&Ue){Ge&&Je&&t.texStorage2D(n.TEXTURE_2D,Qe,ne,Ie[0].width,Ie[0].height);for(let Se=0,D=Ie.length;Se<D;Se++)ae=Ie[Se],Ge?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,ae.width,ae.height,P,Y,ae.data):t.texImage2D(n.TEXTURE_2D,Se,ne,ae.width,ae.height,0,P,Y,ae.data);E.generateMipmaps=!1}else Ge?(Je&&t.texStorage2D(n.TEXTURE_2D,Qe,ne,ee.width,ee.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee.width,ee.height,P,Y,ee.data)):t.texImage2D(n.TEXTURE_2D,0,ne,ee.width,ee.height,0,P,Y,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ge&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,ne,Ie[0].width,Ie[0].height,ee.depth);for(let Se=0,D=Ie.length;Se<D;Se++)ae=Ie[Se],E.format!==Bn?P!==null?Ge?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,ae.width,ae.height,ee.depth,P,ae.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,ne,ae.width,ae.height,ee.depth,0,ae.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,ae.width,ae.height,ee.depth,P,Y,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,ne,ae.width,ae.height,ee.depth,0,P,Y,ae.data)}else{Ge&&Je&&t.texStorage2D(n.TEXTURE_2D,Qe,ne,Ie[0].width,Ie[0].height);for(let Se=0,D=Ie.length;Se<D;Se++)ae=Ie[Se],E.format!==Bn?P!==null?Ge?t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,ae.width,ae.height,P,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,ne,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,ae.width,ae.height,P,Y,ae.data):t.texImage2D(n.TEXTURE_2D,Se,ne,ae.width,ae.height,0,P,Y,ae.data)}else if(E.isDataArrayTexture)Ge?(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,ne,ee.width,ee.height,ee.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,P,Y,ee.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,ee.width,ee.height,ee.depth,0,P,Y,ee.data);else if(E.isData3DTexture)Ge?(Je&&t.texStorage3D(n.TEXTURE_3D,Qe,ne,ee.width,ee.height,ee.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,P,Y,ee.data)):t.texImage3D(n.TEXTURE_3D,0,ne,ee.width,ee.height,ee.depth,0,P,Y,ee.data);else if(E.isFramebufferTexture){if(Je)if(Ge)t.texStorage2D(n.TEXTURE_2D,Qe,ne,ee.width,ee.height);else{let Se=ee.width,D=ee.height;for(let J=0;J<Qe;J++)t.texImage2D(n.TEXTURE_2D,J,ne,Se,D,0,P,Y,null),Se>>=1,D>>=1}}else if(Ie.length>0&&Ue){Ge&&Je&&t.texStorage2D(n.TEXTURE_2D,Qe,ne,Ie[0].width,Ie[0].height);for(let Se=0,D=Ie.length;Se<D;Se++)ae=Ie[Se],Ge?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,P,Y,ae):t.texImage2D(n.TEXTURE_2D,Se,ne,P,Y,ae);E.generateMipmaps=!1}else Ge?(Je&&t.texStorage2D(n.TEXTURE_2D,Qe,ne,ee.width,ee.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,P,Y,ee)):t.texImage2D(n.TEXTURE_2D,0,ne,P,Y,ee);_(E,Ue)&&x(L),le.__version=j.version,E.onUpdate&&E.onUpdate(E)}v.__version=E.version}function Be(v,E,w){if(E.image.length!==6)return;let L=me(v,E),F=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+w);let j=i.get(F);if(F.version!==j.__version||L===!0){t.activeTexture(n.TEXTURE0+w);let le=Rt.getPrimaries(Rt.workingColorSpace),xe=E.colorSpace===Rn?null:Rt.getPrimaries(E.colorSpace),ge=E.colorSpace===Rn||le===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Me=E.isCompressedTexture||E.image[0].isCompressedTexture,Re=E.image[0]&&E.image[0].isDataTexture,ee=[];for(let Se=0;Se<6;Se++)!Me&&!Re?ee[Se]=y(E.image[Se],!1,!0,s.maxCubemapSize):ee[Se]=Re?E.image[Se].image:E.image[Se],ee[Se]=ce(E,ee[Se]);let Ue=ee[0],P=m(Ue)||a,Y=r.convert(E.format,E.colorSpace),ne=r.convert(E.type),ae=S(E.internalFormat,Y,ne,E.colorSpace),Ie=a&&E.isVideoTexture!==!0,Ge=j.__version===void 0||L===!0,Je=I(E,Ue,P);te(n.TEXTURE_CUBE_MAP,E,P);let Qe;if(Me){Ie&&Ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ae,Ue.width,Ue.height);for(let Se=0;Se<6;Se++){Qe=ee[Se].mipmaps;for(let D=0;D<Qe.length;D++){let J=Qe[D];E.format!==Bn?Y!==null?Ie?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,D,0,0,J.width,J.height,Y,J.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,D,ae,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,D,0,0,J.width,J.height,Y,ne,J.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,D,ae,J.width,J.height,0,Y,ne,J.data)}}}else{Qe=E.mipmaps,Ie&&Ge&&(Qe.length>0&&Je++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ae,ee[0].width,ee[0].height));for(let Se=0;Se<6;Se++)if(Re){Ie?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ee[Se].width,ee[Se].height,Y,ne,ee[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ae,ee[Se].width,ee[Se].height,0,Y,ne,ee[Se].data);for(let D=0;D<Qe.length;D++){let he=Qe[D].image[Se].image;Ie?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,D+1,0,0,he.width,he.height,Y,ne,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,D+1,ae,he.width,he.height,0,Y,ne,he.data)}}else{Ie?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Y,ne,ee[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ae,Y,ne,ee[Se]);for(let D=0;D<Qe.length;D++){let J=Qe[D];Ie?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,D+1,0,0,Y,ne,J.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,D+1,ae,Y,ne,J.image[Se])}}}_(E,P)&&x(n.TEXTURE_CUBE_MAP),j.__version=F.version,E.onUpdate&&E.onUpdate(E)}v.__version=E.version}function be(v,E,w,L,F,j){let le=r.convert(w.format,w.colorSpace),xe=r.convert(w.type),ge=S(w.internalFormat,le,xe,w.colorSpace);if(!i.get(E).__hasExternalTextures){let Re=Math.max(1,E.width>>j),ee=Math.max(1,E.height>>j);F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?t.texImage3D(F,j,ge,Re,ee,E.depth,0,le,xe,null):t.texImage2D(F,j,ge,Re,ee,0,le,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,v),k(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,L,F,i.get(w).__webglTexture,0,$(E)):(F===n.TEXTURE_2D||F>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,L,F,i.get(w).__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(v,E,w){if(n.bindRenderbuffer(n.RENDERBUFFER,v),E.depthBuffer&&!E.stencilBuffer){let L=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(w||k(E)){let F=E.depthTexture;F&&F.isDepthTexture&&(F.type===bi?L=n.DEPTH_COMPONENT32F:F.type===Mi&&(L=n.DEPTH_COMPONENT24));let j=$(E);k(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,L,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,j,L,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,L,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,v)}else if(E.depthBuffer&&E.stencilBuffer){let L=$(E);w&&k(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,L,n.DEPTH24_STENCIL8,E.width,E.height):k(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,v)}else{let L=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let F=0;F<L.length;F++){let j=L[F],le=r.convert(j.format,j.colorSpace),xe=r.convert(j.type),ge=S(j.internalFormat,le,xe,j.colorSpace),Me=$(E);w&&k(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ge,E.width,E.height):k(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,ge,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ge,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(v,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,v),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);let L=i.get(E.depthTexture).__webglTexture,F=$(E);if(E.depthTexture.format===Zi)k(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,L,0,F):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,L,0);else if(E.depthTexture.format===Ns)k(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,L,0,F):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,L,0);else throw new Error("Unknown depthTexture format")}function Fe(v){let E=i.get(v),w=v.isWebGLCubeRenderTarget===!0;if(v.depthTexture&&!E.__autoAllocateDepthBuffer){if(w)throw new Error("target.depthTexture not supported in Cube render targets");ke(E.__webglFramebuffer,v)}else if(w){E.__webglDepthbuffer=[];for(let L=0;L<6;L++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[L]),E.__webglDepthbuffer[L]=n.createRenderbuffer(),qe(E.__webglDepthbuffer[L],v,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),qe(E.__webglDepthbuffer,v,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(v,E,w){let L=i.get(v);E!==void 0&&be(L.__webglFramebuffer,v,v.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),w!==void 0&&Fe(v)}function H(v){let E=v.texture,w=i.get(v),L=i.get(E);v.addEventListener("dispose",X),v.isWebGLMultipleRenderTargets!==!0&&(L.__webglTexture===void 0&&(L.__webglTexture=n.createTexture()),L.__version=E.version,o.memory.textures++);let F=v.isWebGLCubeRenderTarget===!0,j=v.isWebGLMultipleRenderTargets===!0,le=m(v)||a;if(F){w.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(a&&E.mipmaps&&E.mipmaps.length>0){w.__webglFramebuffer[xe]=[];for(let ge=0;ge<E.mipmaps.length;ge++)w.__webglFramebuffer[xe][ge]=n.createFramebuffer()}else w.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){w.__webglFramebuffer=[];for(let xe=0;xe<E.mipmaps.length;xe++)w.__webglFramebuffer[xe]=n.createFramebuffer()}else w.__webglFramebuffer=n.createFramebuffer();if(j)if(s.drawBuffers){let xe=v.texture;for(let ge=0,Me=xe.length;ge<Me;ge++){let Re=i.get(xe[ge]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&v.samples>0&&k(v)===!1){let xe=j?E:[E];w.__webglMultisampledFramebuffer=n.createFramebuffer(),w.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let ge=0;ge<xe.length;ge++){let Me=xe[ge];w.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,w.__webglColorRenderbuffer[ge]);let Re=r.convert(Me.format,Me.colorSpace),ee=r.convert(Me.type),Ue=S(Me.internalFormat,Re,ee,Me.colorSpace,v.isXRRenderTarget===!0),P=$(v);n.renderbufferStorageMultisample(n.RENDERBUFFER,P,Ue,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,w.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),v.depthBuffer&&(w.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(w.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(F){t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture),te(n.TEXTURE_CUBE_MAP,E,le);for(let xe=0;xe<6;xe++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)be(w.__webglFramebuffer[xe][ge],v,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ge);else be(w.__webglFramebuffer[xe],v,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);_(E,le)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(j){let xe=v.texture;for(let ge=0,Me=xe.length;ge<Me;ge++){let Re=xe[ge],ee=i.get(Re);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture),te(n.TEXTURE_2D,Re,le),be(w.__webglFramebuffer,v,Re,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),_(Re,le)&&x(n.TEXTURE_2D)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(a?xe=v.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(xe,L.__webglTexture),te(xe,E,le),a&&E.mipmaps&&E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)be(w.__webglFramebuffer[ge],v,E,n.COLOR_ATTACHMENT0,xe,ge);else be(w.__webglFramebuffer,v,E,n.COLOR_ATTACHMENT0,xe,0);_(E,le)&&x(xe),t.unbindTexture()}v.depthBuffer&&Fe(v)}function ve(v){let E=m(v)||a,w=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let L=0,F=w.length;L<F;L++){let j=w[L];if(_(j,E)){let le=v.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,xe=i.get(j).__webglTexture;t.bindTexture(le,xe),x(le),t.unbindTexture()}}}function oe(v){if(a&&v.samples>0&&k(v)===!1){let E=v.isWebGLMultipleRenderTargets?v.texture:[v.texture],w=v.width,L=v.height,F=n.COLOR_BUFFER_BIT,j=[],le=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(v),ge=v.isWebGLMultipleRenderTargets===!0;if(ge)for(let Me=0;Me<E.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Me=0;Me<E.length;Me++){j.push(n.COLOR_ATTACHMENT0+Me),v.depthBuffer&&j.push(le);let Re=xe.__ignoreDepthValues!==void 0?xe.__ignoreDepthValues:!1;if(Re===!1&&(v.depthBuffer&&(F|=n.DEPTH_BUFFER_BIT),v.stencilBuffer&&(F|=n.STENCIL_BUFFER_BIT)),ge&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]),Re===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[le]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[le])),ge){let ee=i.get(E[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,w,L,0,0,w,L,F,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Me=0;Me<E.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]);let Re=i.get(E[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}}function $(v){return Math.min(s.maxSamples,v.samples)}function k(v){let E=i.get(v);return a&&v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Te(v){let E=o.render.frame;h.get(v)!==E&&(h.set(v,E),v.update())}function ce(v,E){let w=v.colorSpace,L=v.format,F=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||v.format===nc||w!==ri&&w!==Rn&&(Rt.getTransfer(w)===Dt?a===!1?e.has("EXT_sRGB")===!0&&L===Bn?(v.format=nc,v.minFilter=wn,v.generateMipmaps=!1):E=xo.sRGBToLinear(E):(L!==Bn||F!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",w)),E}this.allocateTextureUnit=U,this.resetTextureUnits=pe,this.setTexture2D=W,this.setTexture2DArray=se,this.setTexture3D=re,this.setTextureCube=ie,this.rebindTextures=Ve,this.setupRenderTarget=H,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=k}function Z1(n,e,t){let i=t.isWebGL2;function s(r,o=Rn){let a,c=Rt.getTransfer(o);if(r===wi)return n.UNSIGNED_BYTE;if(r===cu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===lu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Ad)return n.BYTE;if(r===Cd)return n.SHORT;if(r===Oc)return n.UNSIGNED_SHORT;if(r===au)return n.INT;if(r===Mi)return n.UNSIGNED_INT;if(r===bi)return n.FLOAT;if(r===lr)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Pd)return n.ALPHA;if(r===Bn)return n.RGBA;if(r===Id)return n.LUMINANCE;if(r===Ld)return n.LUMINANCE_ALPHA;if(r===Zi)return n.DEPTH_COMPONENT;if(r===Ns)return n.DEPTH_STENCIL;if(r===nc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Hd)return n.RED;if(r===hu)return n.RED_INTEGER;if(r===Dd)return n.RG;if(r===uu)return n.RG_INTEGER;if(r===fu)return n.RGBA_INTEGER;if(r===ya||r===xa||r===_a||r===Ea)if(c===Dt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ya)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===_a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ya)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===_a)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ea)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ol||r===Fl||r===Bl||r===zl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ol)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Fl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===du)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Gl||r===kl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Gl)return c===Dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===kl)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Vl||r===Wl||r===Xl||r===ql||r===Yl||r===Zl||r===Jl||r===Kl||r===jl||r===$l||r===Ql||r===eh||r===th||r===nh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Vl)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wl)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Xl)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ql)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Yl)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Zl)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Jl)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Kl)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===jl)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===$l)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ql)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===eh)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===th)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===nh)return c===Dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===va||r===ih||r===sh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===va)return c===Dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ih)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===sh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ud||r===rh||r===oh||r===ah)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===va)return a.COMPRESSED_RED_RGTC1_EXT;if(r===rh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===oh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ah)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Yi?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var gc=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ce=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},J1={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yc=class extends qn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,y=t.getContextAttributes(),m=null,p=null,_=[],x=[],S=new ue,I=null,A=new Mn;A.layers.enable(1),A.viewport=new Qt;let C=new Mn;C.layers.enable(2),C.viewport=new Qt;let X=[A,C],b=new gc;b.layers.enable(1),b.layers.enable(2);let T=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let me=_[te];return me===void 0&&(me=new rr,_[te]=me),me.getTargetRaySpace()},this.getControllerGrip=function(te){let me=_[te];return me===void 0&&(me=new rr,_[te]=me),me.getGripSpace()},this.getHand=function(te){let me=_[te];return me===void 0&&(me=new rr,_[te]=me),me.getHandSpace()};function Z(te){let me=x.indexOf(te.inputSource);if(me===-1)return;let Pe=_[me];Pe!==void 0&&(Pe.update(te.inputSource,te.frame,l||o),Pe.dispatchEvent({type:te.type,data:te.inputSource}))}function pe(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",pe),s.removeEventListener("inputsourceschange",U);for(let te=0;te<_.length;te++){let me=x[te];me!==null&&(x[te]=null,_[te].disconnect(me))}T=null,G=null,e.setRenderTarget(m),d=null,f=null,u=null,s=null,p=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",pe),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(S),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let me={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new oi(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let me=null,Pe=null,Be=null;y.depth&&(Be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?Ns:Zi,Pe=y.stencil?Yi:Mi);let be={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new oi(f.textureWidth,f.textureHeight,{format:Bn,type:wi,depthTexture:new Ao(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let qe=e.properties.get(p);qe.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(te){for(let me=0;me<te.removed.length;me++){let Pe=te.removed[me],Be=x.indexOf(Pe);Be>=0&&(x[Be]=null,_[Be].disconnect(Pe))}for(let me=0;me<te.added.length;me++){let Pe=te.added[me],Be=x.indexOf(Pe);if(Be===-1){for(let qe=0;qe<_.length;qe++)if(qe>=x.length){x.push(Pe),Be=qe;break}else if(x[qe]===null){x[qe]=Pe,Be=qe;break}if(Be===-1)break}let be=_[Be];be&&be.connect(Pe)}}let z=new R,W=new R;function se(te,me,Pe){z.setFromMatrixPosition(me.matrixWorld),W.setFromMatrixPosition(Pe.matrixWorld);let Be=z.distanceTo(W),be=me.projectionMatrix.elements,qe=Pe.projectionMatrix.elements,ke=be[14]/(be[10]-1),Fe=be[14]/(be[10]+1),Ve=(be[9]+1)/be[5],H=(be[9]-1)/be[5],ve=(be[8]-1)/be[0],oe=(qe[8]+1)/qe[0],$=ke*ve,k=ke*oe,Te=Be/(-ve+oe),ce=Te*-ve;me.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(ce),te.translateZ(Te),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert();let v=ke+Te,E=Fe+Te,w=$-ce,L=k+(Be-ce),F=Ve*Fe/E*v,j=H*Fe/E*v;te.projectionMatrix.makePerspective(w,L,F,j,v,E),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}function re(te,me){me===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(me.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;b.near=C.near=A.near=te.near,b.far=C.far=A.far=te.far,(T!==b.near||G!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,G=b.far);let me=te.parent,Pe=b.cameras;re(b,me);for(let Be=0;Be<Pe.length;Be++)re(Pe[Be],me);Pe.length===2?se(b,A,C):b.projectionMatrix.copy(A.projectionMatrix),ie(te,b,me)};function ie(te,me,Pe){Pe===null?te.matrix.copy(me.matrixWorld):(te.matrix.copy(Pe.matrixWorld),te.matrix.invert(),te.matrix.multiply(me.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(me.projectionMatrix),te.projectionMatrixInverse.copy(me.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=hr*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(te){c=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)};let ye=null;function de(te,me){if(h=me.getViewerPose(l||o),g=me,h!==null){let Pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let Be=!1;Pe.length!==b.cameras.length&&(b.cameras.length=0,Be=!0);for(let be=0;be<Pe.length;be++){let qe=Pe[be],ke=null;if(d!==null)ke=d.getViewport(qe);else{let Ve=u.getViewSubImage(f,qe);ke=Ve.viewport,be===0&&(e.setRenderTargetTextures(p,Ve.colorTexture,f.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(p))}let Fe=X[be];Fe===void 0&&(Fe=new Mn,Fe.layers.enable(be),Fe.viewport=new Qt,X[be]=Fe),Fe.matrix.fromArray(qe.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(qe.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(ke.x,ke.y,ke.width,ke.height),be===0&&(b.matrix.copy(Fe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Be===!0&&b.cameras.push(Fe)}}for(let Pe=0;Pe<_.length;Pe++){let Be=x[Pe],be=_[Pe];Be!==null&&be!==void 0&&be.update(Be,me,l||o)}ye&&ye(te,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),g=null}let we=new _u;we.setAnimationLoop(de),this.setAnimationLoop=function(te){ye=te},this.dispose=function(){}}};function K1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,xu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,x,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j1(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,x){let S=x.program;i.uniformBlockBinding(_,S)}function l(_,x){let S=s[_.id];S===void 0&&(g(_),S=h(_),s[_.id]=S,_.addEventListener("dispose",m));let I=x.program;i.updateUBOMapping(_,I);let A=e.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){let x=u();_.__bindingPointIndex=x;let S=n.createBuffer(),I=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,S),S}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let x=s[_.id],S=_.uniforms,I=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,C=S.length;A<C;A++){let X=Array.isArray(S[A])?S[A]:[S[A]];for(let b=0,T=X.length;b<T;b++){let G=X[b];if(d(G,A,b,I)===!0){let Z=G.__offset,pe=Array.isArray(G.value)?G.value:[G.value],U=0;for(let z=0;z<pe.length;z++){let W=pe[z],se=y(W);typeof W=="number"||typeof W=="boolean"?(G.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,Z+U,G.__data)):W.isMatrix3?(G.__data[0]=W.elements[0],G.__data[1]=W.elements[1],G.__data[2]=W.elements[2],G.__data[3]=0,G.__data[4]=W.elements[3],G.__data[5]=W.elements[4],G.__data[6]=W.elements[5],G.__data[7]=0,G.__data[8]=W.elements[6],G.__data[9]=W.elements[7],G.__data[10]=W.elements[8],G.__data[11]=0):(W.toArray(G.__data,U),U+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Z,G.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,S,I){let A=_.value,C=x+"_"+S;if(I[C]===void 0)return typeof A=="number"||typeof A=="boolean"?I[C]=A:I[C]=A.clone(),!0;{let X=I[C];if(typeof A=="number"||typeof A=="boolean"){if(X!==A)return I[C]=A,!0}else if(X.equals(A)===!1)return X.copy(A),!0}return!1}function g(_){let x=_.uniforms,S=0,I=16;for(let C=0,X=x.length;C<X;C++){let b=Array.isArray(x[C])?x[C]:[x[C]];for(let T=0,G=b.length;T<G;T++){let Z=b[T],pe=Array.isArray(Z.value)?Z.value:[Z.value];for(let U=0,z=pe.length;U<z;U++){let W=pe[U],se=y(W),re=S%I;re!==0&&I-re<se.boundary&&(S+=I-re),Z.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=S,S+=se.storage}}}let A=S%I;return A>0&&(S+=I-A),_.__size=S,_.__cache={},this}function y(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let S=o.indexOf(x.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var pr=class{constructor(e={}){let{canvas:t=op(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ot,this._useLegacyLights=!1,this.toneMapping=Si,this.toneMappingExposure=1;let x=this,S=!1,I=0,A=0,C=null,X=-1,b=null,T=new Qt,G=new Qt,Z=null,pe=new it(0),U=0,z=t.width,W=t.height,se=1,re=null,ie=null,ye=new Qt(0,0,z,W),de=new Qt(0,0,z,W),we=!1,te=new dr,me=!1,Pe=!1,Be=null,be=new Wt,qe=new ue,ke=new R,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ve(){return C===null?se:1}let H=i;function ve(M,O){for(let N=0;N<M.length;N++){let B=M[N],V=t.getContext(B,O);if(V!==null)return V}return null}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",J,!1),H===null){let O=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&O.shift(),H=ve(O,M),H===null)throw ve(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let oe,$,k,Te,ce,v,E,w,L,F,j,le,xe,ge,Me,Re,ee,Ue,P,Y,ne,ae,Ie,Ge;function Je(){oe=new gg(H),$=new hg(H,oe,e),oe.init($),ae=new Z1(H,oe,$),k=new q1(H,oe,$),Te=new _g(H),ce=new D1,v=new Y1(H,oe,k,ce,$,ae,Te),E=new fg(x),w=new mg(x),L=new Rp(H,$),Ie=new cg(H,oe,L,$),F=new yg(H,L,Te,Ie),j=new bg(H,F,L,Te),P=new Mg(H,$,v),Re=new ug(ce),le=new H1(x,E,w,oe,$,Ie,Re),xe=new K1(x,ce),ge=new N1,Me=new k1(oe,$),Ue=new ag(x,E,w,k,j,f,c),ee=new X1(x,j,$),Ge=new j1(H,Te,$,k),Y=new lg(H,oe,Te,$),ne=new xg(H,oe,Te,$),Te.programs=le.programs,x.capabilities=$,x.extensions=oe,x.properties=ce,x.renderLists=ge,x.shadowMap=ee,x.state=k,x.info=Te}Je();let Qe=new yc(x,H);this.xr=Qe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let M=oe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=oe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(M){M!==void 0&&(se=M,this.setSize(z,W,!1))},this.getSize=function(M){return M.set(z,W)},this.setSize=function(M,O,N=!0){if(Qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=M,W=O,t.width=Math.floor(M*se),t.height=Math.floor(O*se),N===!0&&(t.style.width=M+"px",t.style.height=O+"px"),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(z*se,W*se).floor()},this.setDrawingBufferSize=function(M,O,N){z=M,W=O,se=N,t.width=Math.floor(M*N),t.height=Math.floor(O*N),this.setViewport(0,0,M,O)},this.getCurrentViewport=function(M){return M.copy(T)},this.getViewport=function(M){return M.copy(ye)},this.setViewport=function(M,O,N,B){M.isVector4?ye.set(M.x,M.y,M.z,M.w):ye.set(M,O,N,B),k.viewport(T.copy(ye).multiplyScalar(se).floor())},this.getScissor=function(M){return M.copy(de)},this.setScissor=function(M,O,N,B){M.isVector4?de.set(M.x,M.y,M.z,M.w):de.set(M,O,N,B),k.scissor(G.copy(de).multiplyScalar(se).floor())},this.getScissorTest=function(){return we},this.setScissorTest=function(M){k.setScissorTest(we=M)},this.setOpaqueSort=function(M){re=M},this.setTransparentSort=function(M){ie=M},this.getClearColor=function(M){return M.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(M=!0,O=!0,N=!0){let B=0;if(M){let V=!1;if(C!==null){let Ee=C.texture.format;V=Ee===fu||Ee===uu||Ee===hu}if(V){let Ee=C.texture.type,Ae=Ee===wi||Ee===Mi||Ee===Oc||Ee===Yi||Ee===cu||Ee===lu,He=Ue.getClearColor(),je=Ue.getClearAlpha(),$e=He.r,et=He.g,Ze=He.b;Ae?(d[0]=$e,d[1]=et,d[2]=Ze,d[3]=je,H.clearBufferuiv(H.COLOR,0,d)):(g[0]=$e,g[1]=et,g[2]=Ze,g[3]=je,H.clearBufferiv(H.COLOR,0,g))}else B|=H.COLOR_BUFFER_BIT}O&&(B|=H.DEPTH_BUFFER_BIT),N&&(B|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",J,!1),ge.dispose(),Me.dispose(),ce.dispose(),E.dispose(),w.dispose(),j.dispose(),Ie.dispose(),Ge.dispose(),le.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",Tt),Qe.removeEventListener("sessionend",Et),Be&&(Be.dispose(),Be=null),Ot.stop()};function Se(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let M=Te.autoReset,O=ee.enabled,N=ee.autoUpdate,B=ee.needsUpdate,V=ee.type;Je(),Te.autoReset=M,ee.enabled=O,ee.autoUpdate=N,ee.needsUpdate=B,ee.type=V}function J(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function he(M){let O=M.target;O.removeEventListener("dispose",he),ze(O)}function ze(M){Ne(M),ce.remove(M)}function Ne(M){let O=ce.get(M).programs;O!==void 0&&(O.forEach(function(N){le.releaseProgram(N)}),M.isShaderMaterial&&le.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,N,B,V,Ee){O===null&&(O=Fe);let Ae=V.isMesh&&V.matrixWorld.determinant()<0,He=We(M,O,N,B,V);k.setMaterial(B,Ae);let je=N.index,$e=1;if(B.wireframe===!0){if(je=F.getWireframeAttribute(N),je===void 0)return;$e=2}let et=N.drawRange,Ze=N.attributes.position,yt=et.start*$e,Gt=(et.start+et.count)*$e;Ee!==null&&(yt=Math.max(yt,Ee.start*$e),Gt=Math.min(Gt,(Ee.start+Ee.count)*$e)),je!==null?(yt=Math.max(yt,0),Gt=Math.min(Gt,je.count)):Ze!=null&&(yt=Math.max(yt,0),Gt=Math.min(Gt,Ze.count));let Lt=Gt-yt;if(Lt<0||Lt===1/0)return;Ie.setup(V,B,He,N,je);let St,xt=Y;if(je!==null&&(St=L.get(je),xt=ne,xt.setIndex(St)),V.isMesh)B.wireframe===!0?(k.setLineWidth(B.wireframeLinewidth*Ve()),xt.setMode(H.LINES)):xt.setMode(H.TRIANGLES);else if(V.isLine){let rt=B.linewidth;rt===void 0&&(rt=1),k.setLineWidth(rt*Ve()),V.isLineSegments?xt.setMode(H.LINES):V.isLineLoop?xt.setMode(H.LINE_LOOP):xt.setMode(H.LINE_STRIP)}else V.isPoints?xt.setMode(H.POINTS):V.isSprite&&xt.setMode(H.TRIANGLES);if(V.isBatchedMesh)xt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)xt.renderInstances(yt,Lt,V.count);else if(N.isInstancedBufferGeometry){let rt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,jn=Math.min(N.instanceCount,rt);xt.renderInstances(yt,Lt,jn)}else xt.render(yt,Lt)};function ct(M,O,N){M.transparent===!0&&M.side===lt&&M.forceSinglePass===!1?(M.side=yn,M.needsUpdate=!0,Oe(M,O,N),M.side=Ri,M.needsUpdate=!0,Oe(M,O,N),M.side=lt):Oe(M,O,N)}this.compile=function(M,O,N=null){N===null&&(N=M),m=Me.get(N),m.init(),_.push(m),N.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),M!==N&&M.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights(x._useLegacyLights);let B=new Set;return M.traverse(function(V){let Ee=V.material;if(Ee)if(Array.isArray(Ee))for(let Ae=0;Ae<Ee.length;Ae++){let He=Ee[Ae];ct(He,N,V),B.add(He)}else ct(Ee,N,V),B.add(Ee)}),_.pop(),m=null,B},this.compileAsync=function(M,O,N=null){let B=this.compile(M,O,N);return new Promise(V=>{function Ee(){if(B.forEach(function(Ae){ce.get(Ae).currentProgram.isReady()&&B.delete(Ae)}),B.size===0){V(M);return}setTimeout(Ee,10)}oe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let gt=null;function At(M){gt&&gt(M)}function Tt(){Ot.stop()}function Et(){Ot.start()}let Ot=new _u;Ot.setAnimationLoop(At),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(M){gt=M,Qe.setAnimationLoop(M),M===null?Ot.stop():Ot.start()},Qe.addEventListener("sessionstart",Tt),Qe.addEventListener("sessionend",Et),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(O),O=Qe.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,O,C),m=Me.get(M,_.length),m.init(),_.push(m),be.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),te.setFromProjectionMatrix(be),Pe=this.localClippingEnabled,me=Re.init(this.clippingPlanes,Pe),y=ge.get(M,p.length),y.init(),p.push(y),Hn(M,O,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(re,ie),this.info.render.frame++,me===!0&&Re.beginShadows();let N=m.state.shadowsArray;if(ee.render(N,M,O),me===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ue.render(y,M),m.setupLights(x._useLegacyLights),O.isArrayCamera){let B=O.cameras;for(let V=0,Ee=B.length;V<Ee;V++){let Ae=B[V];q(y,M,Ae,Ae.viewport)}}else q(y,M,O);C!==null&&(v.updateMultisampleRenderTarget(C),v.updateRenderTargetMipmap(C)),M.isScene===!0&&M.onAfterRender(x,M,O),Ie.resetDefaultState(),X=-1,b=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function Hn(M,O,N,B){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)N=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||te.intersectsSprite(M)){B&&ke.setFromMatrixPosition(M.matrixWorld).applyMatrix4(be);let Ae=j.update(M),He=M.material;He.visible&&y.push(M,Ae,He,N,ke.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||te.intersectsObject(M))){let Ae=j.update(M),He=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ke.copy(M.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ke.copy(Ae.boundingSphere.center)),ke.applyMatrix4(M.matrixWorld).applyMatrix4(be)),Array.isArray(He)){let je=Ae.groups;for(let $e=0,et=je.length;$e<et;$e++){let Ze=je[$e],yt=He[Ze.materialIndex];yt&&yt.visible&&y.push(M,Ae,yt,N,ke.z,Ze)}}else He.visible&&y.push(M,Ae,He,N,ke.z,null)}}let Ee=M.children;for(let Ae=0,He=Ee.length;Ae<He;Ae++)Hn(Ee[Ae],O,N,B)}function q(M,O,N,B){let V=M.opaque,Ee=M.transmissive,Ae=M.transparent;m.setupLightsView(N),me===!0&&Re.setGlobalState(x.clippingPlanes,N),Ee.length>0&&K(V,Ee,O,N),B&&k.viewport(T.copy(B)),V.length>0&&_e(V,O,N),Ee.length>0&&_e(Ee,O,N),Ae.length>0&&_e(Ae,O,N),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function K(M,O,N,B){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;let Ee=$.isWebGL2;Be===null&&(Be=new oi(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")?lr:wi,minFilter:cr,samples:Ee?4:0})),x.getDrawingBufferSize(qe),Ee?Be.setSize(qe.x,qe.y):Be.setSize(go(qe.x),go(qe.y));let Ae=x.getRenderTarget();x.setRenderTarget(Be),x.getClearColor(pe),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear();let He=x.toneMapping;x.toneMapping=Si,_e(M,N,B),v.updateMultisampleRenderTarget(Be),v.updateRenderTargetMipmap(Be);let je=!1;for(let $e=0,et=O.length;$e<et;$e++){let Ze=O[$e],yt=Ze.object,Gt=Ze.geometry,Lt=Ze.material,St=Ze.group;if(Lt.side===lt&&yt.layers.test(B.layers)){let xt=Lt.side;Lt.side=yn,Lt.needsUpdate=!0,De(yt,N,B,Gt,Lt,St),Lt.side=xt,Lt.needsUpdate=!0,je=!0}}je===!0&&(v.updateMultisampleRenderTarget(Be),v.updateRenderTargetMipmap(Be)),x.setRenderTarget(Ae),x.setClearColor(pe,U),x.toneMapping=He}function _e(M,O,N){let B=O.isScene===!0?O.overrideMaterial:null;for(let V=0,Ee=M.length;V<Ee;V++){let Ae=M[V],He=Ae.object,je=Ae.geometry,$e=B===null?Ae.material:B,et=Ae.group;He.layers.test(N.layers)&&De(He,O,N,je,$e,et)}}function De(M,O,N,B,V,Ee){M.onBeforeRender(x,O,N,B,V,Ee),M.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(x,O,N,B,M,Ee),V.transparent===!0&&V.side===lt&&V.forceSinglePass===!1?(V.side=yn,V.needsUpdate=!0,x.renderBufferDirect(N,O,B,V,M,Ee),V.side=Ri,V.needsUpdate=!0,x.renderBufferDirect(N,O,B,V,M,Ee),V.side=lt):x.renderBufferDirect(N,O,B,V,M,Ee),M.onAfterRender(x,O,N,B,V,Ee)}function Oe(M,O,N){O.isScene!==!0&&(O=Fe);let B=ce.get(M),V=m.state.lights,Ee=m.state.shadowsArray,Ae=V.state.version,He=le.getParameters(M,V.state,Ee,O,N),je=le.getProgramCacheKey(He),$e=B.programs;B.environment=M.isMeshStandardMaterial?O.environment:null,B.fog=O.fog,B.envMap=(M.isMeshStandardMaterial?w:E).get(M.envMap||B.environment),$e===void 0&&(M.addEventListener("dispose",he),$e=new Map,B.programs=$e);let et=$e.get(je);if(et!==void 0){if(B.currentProgram===et&&B.lightsStateVersion===Ae)return ht(M,He),et}else He.uniforms=le.getUniforms(M),M.onBuild(N,He,x),M.onBeforeCompile(He,x),et=le.acquireProgram(He,je),$e.set(je,et),B.uniforms=He.uniforms;let Ze=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ze.clippingPlanes=Re.uniform),ht(M,He),B.needsLights=nt(M),B.lightsStateVersion=Ae,B.needsLights&&(Ze.ambientLightColor.value=V.state.ambient,Ze.lightProbe.value=V.state.probe,Ze.directionalLights.value=V.state.directional,Ze.directionalLightShadows.value=V.state.directionalShadow,Ze.spotLights.value=V.state.spot,Ze.spotLightShadows.value=V.state.spotShadow,Ze.rectAreaLights.value=V.state.rectArea,Ze.ltc_1.value=V.state.rectAreaLTC1,Ze.ltc_2.value=V.state.rectAreaLTC2,Ze.pointLights.value=V.state.point,Ze.pointLightShadows.value=V.state.pointShadow,Ze.hemisphereLights.value=V.state.hemi,Ze.directionalShadowMap.value=V.state.directionalShadowMap,Ze.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ze.spotShadowMap.value=V.state.spotShadowMap,Ze.spotLightMatrix.value=V.state.spotLightMatrix,Ze.spotLightMap.value=V.state.spotLightMap,Ze.pointShadowMap.value=V.state.pointShadowMap,Ze.pointShadowMatrix.value=V.state.pointShadowMatrix),B.currentProgram=et,B.uniformsList=null,et}function st(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=Hs.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function ht(M,O){let N=ce.get(M);N.outputColorSpace=O.outputColorSpace,N.batching=O.batching,N.instancing=O.instancing,N.instancingColor=O.instancingColor,N.skinning=O.skinning,N.morphTargets=O.morphTargets,N.morphNormals=O.morphNormals,N.morphColors=O.morphColors,N.morphTargetsCount=O.morphTargetsCount,N.numClippingPlanes=O.numClippingPlanes,N.numIntersection=O.numClipIntersection,N.vertexAlphas=O.vertexAlphas,N.vertexTangents=O.vertexTangents,N.toneMapping=O.toneMapping}function We(M,O,N,B,V){O.isScene!==!0&&(O=Fe),v.resetTextureUnits();let Ee=O.fog,Ae=B.isMeshStandardMaterial?O.environment:null,He=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ri,je=(B.isMeshStandardMaterial?w:E).get(B.envMap||Ae),$e=B.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,et=!!N.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ze=!!N.morphAttributes.position,yt=!!N.morphAttributes.normal,Gt=!!N.morphAttributes.color,Lt=Si;B.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Lt=x.toneMapping);let St=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,xt=St!==void 0?St.length:0,rt=ce.get(B),jn=m.state.lights;if(me===!0&&(Pe===!0||M!==b)){let Tn=M===b&&B.id===X;Re.setState(B,M,Tn)}let Bt=!1;B.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==jn.state.version||rt.outputColorSpace!==He||V.isBatchedMesh&&rt.batching===!1||!V.isBatchedMesh&&rt.batching===!0||V.isInstancedMesh&&rt.instancing===!1||!V.isInstancedMesh&&rt.instancing===!0||V.isSkinnedMesh&&rt.skinning===!1||!V.isSkinnedMesh&&rt.skinning===!0||V.isInstancedMesh&&rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&rt.instancingColor===!1&&V.instanceColor!==null||rt.envMap!==je||B.fog===!0&&rt.fog!==Ee||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==Re.numPlanes||rt.numIntersection!==Re.numIntersection)||rt.vertexAlphas!==$e||rt.vertexTangents!==et||rt.morphTargets!==Ze||rt.morphNormals!==yt||rt.morphColors!==Gt||rt.toneMapping!==Lt||$.isWebGL2===!0&&rt.morphTargetsCount!==xt)&&(Bt=!0):(Bt=!0,rt.__version=B.version);let Oi=rt.currentProgram;Bt===!0&&(Oi=Oe(B,O,V));let Al=!1,Zs=!1,da=!1,cn=Oi.getUniforms(),Fi=rt.uniforms;if(k.useProgram(Oi.program)&&(Al=!0,Zs=!0,da=!0),B.id!==X&&(X=B.id,Zs=!0),Al||b!==M){cn.setValue(H,"projectionMatrix",M.projectionMatrix),cn.setValue(H,"viewMatrix",M.matrixWorldInverse);let Tn=cn.map.cameraPosition;Tn!==void 0&&Tn.setValue(H,ke.setFromMatrixPosition(M.matrixWorld)),$.logarithmicDepthBuffer&&cn.setValue(H,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&cn.setValue(H,"isOrthographic",M.isOrthographicCamera===!0),b!==M&&(b=M,Zs=!0,da=!0)}if(V.isSkinnedMesh){cn.setOptional(H,V,"bindMatrix"),cn.setOptional(H,V,"bindMatrixInverse");let Tn=V.skeleton;Tn&&($.floatVertexTextures?(Tn.boneTexture===null&&Tn.computeBoneTexture(),cn.setValue(H,"boneTexture",Tn.boneTexture,v)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(cn.setOptional(H,V,"batchingTexture"),cn.setValue(H,"batchingTexture",V._matricesTexture,v));let pa=N.morphAttributes;if((pa.position!==void 0||pa.normal!==void 0||pa.color!==void 0&&$.isWebGL2===!0)&&P.update(V,N,Oi),(Zs||rt.receiveShadow!==V.receiveShadow)&&(rt.receiveShadow=V.receiveShadow,cn.setValue(H,"receiveShadow",V.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Fi.envMap.value=je,Fi.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),Zs&&(cn.setValue(H,"toneMappingExposure",x.toneMappingExposure),rt.needsLights&&Ke(Fi,da),Ee&&B.fog===!0&&xe.refreshFogUniforms(Fi,Ee),xe.refreshMaterialUniforms(Fi,B,se,W,Be),Hs.upload(H,st(rt),Fi,v)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Hs.upload(H,st(rt),Fi,v),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&cn.setValue(H,"center",V.center),cn.setValue(H,"modelViewMatrix",V.modelViewMatrix),cn.setValue(H,"normalMatrix",V.normalMatrix),cn.setValue(H,"modelMatrix",V.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Tn=B.uniformsGroups;for(let ma=0,qf=Tn.length;ma<qf;ma++)if($.isWebGL2){let Cl=Tn[ma];Ge.update(Cl,Oi),Ge.bind(Cl,Oi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Oi}function Ke(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function nt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(M,O,N){ce.get(M.texture).__webglTexture=O,ce.get(M.depthTexture).__webglTexture=N;let B=ce.get(M);B.__hasExternalTextures=!0,B.__hasExternalTextures&&(B.__autoAllocateDepthBuffer=N===void 0,B.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(M,O){let N=ce.get(M);N.__webglFramebuffer=O,N.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,N=0){C=M,I=O,A=N;let B=!0,V=null,Ee=!1,Ae=!1;if(M){let je=ce.get(M);je.__useDefaultFramebuffer!==void 0?(k.bindFramebuffer(H.FRAMEBUFFER,null),B=!1):je.__webglFramebuffer===void 0?v.setupRenderTarget(M):je.__hasExternalTextures&&v.rebindTextures(M,ce.get(M.texture).__webglTexture,ce.get(M.depthTexture).__webglTexture);let $e=M.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ae=!0);let et=ce.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(et[O])?V=et[O][N]:V=et[O],Ee=!0):$.isWebGL2&&M.samples>0&&v.useMultisampledRTT(M)===!1?V=ce.get(M).__webglMultisampledFramebuffer:Array.isArray(et)?V=et[N]:V=et,T.copy(M.viewport),G.copy(M.scissor),Z=M.scissorTest}else T.copy(ye).multiplyScalar(se).floor(),G.copy(de).multiplyScalar(se).floor(),Z=we;if(k.bindFramebuffer(H.FRAMEBUFFER,V)&&$.drawBuffers&&B&&k.drawBuffers(M,V),k.viewport(T),k.scissor(G),k.setScissorTest(Z),Ee){let je=ce.get(M.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,je.__webglTexture,N)}else if(Ae){let je=ce.get(M.texture),$e=O||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.__webglTexture,N||0,$e)}X=-1},this.readRenderTargetPixels=function(M,O,N,B,V,Ee,Ae){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=ce.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(He=He[Ae]),He){k.bindFramebuffer(H.FRAMEBUFFER,He);try{let je=M.texture,$e=je.format,et=je.type;if($e!==Bn&&ae.convert($e)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ze=et===lr&&(oe.has("EXT_color_buffer_half_float")||$.isWebGL2&&oe.has("EXT_color_buffer_float"));if(et!==wi&&ae.convert(et)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(et===bi&&($.isWebGL2||oe.has("OES_texture_float")||oe.has("WEBGL_color_buffer_float")))&&!Ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-B&&N>=0&&N<=M.height-V&&H.readPixels(O,N,B,V,ae.convert($e),ae.convert(et),Ee)}finally{let je=C!==null?ce.get(C).__webglFramebuffer:null;k.bindFramebuffer(H.FRAMEBUFFER,je)}}},this.copyFramebufferToTexture=function(M,O,N=0){let B=Math.pow(2,-N),V=Math.floor(O.image.width*B),Ee=Math.floor(O.image.height*B);v.setTexture2D(O,0),H.copyTexSubImage2D(H.TEXTURE_2D,N,0,0,M.x,M.y,V,Ee),k.unbindTexture()},this.copyTextureToTexture=function(M,O,N,B=0){let V=O.image.width,Ee=O.image.height,Ae=ae.convert(N.format),He=ae.convert(N.type);v.setTexture2D(N,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,N.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,N.unpackAlignment),O.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,B,M.x,M.y,V,Ee,Ae,He,O.image.data):O.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,B,M.x,M.y,O.mipmaps[0].width,O.mipmaps[0].height,Ae,O.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,B,M.x,M.y,Ae,He,O.image),B===0&&N.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),k.unbindTexture()},this.copyTextureToTexture3D=function(M,O,N,B,V=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ee=M.max.x-M.min.x+1,Ae=M.max.y-M.min.y+1,He=M.max.z-M.min.z+1,je=ae.convert(B.format),$e=ae.convert(B.type),et;if(B.isData3DTexture)v.setTexture3D(B,0),et=H.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)v.setTexture2DArray(B,0),et=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Ze=H.getParameter(H.UNPACK_ROW_LENGTH),yt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Gt=H.getParameter(H.UNPACK_SKIP_PIXELS),Lt=H.getParameter(H.UNPACK_SKIP_ROWS),St=H.getParameter(H.UNPACK_SKIP_IMAGES),xt=N.isCompressedTexture?N.mipmaps[V]:N.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,xt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,M.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,M.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,M.min.z),N.isDataTexture||N.isData3DTexture?H.texSubImage3D(et,V,O.x,O.y,O.z,Ee,Ae,He,je,$e,xt.data):N.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(et,V,O.x,O.y,O.z,Ee,Ae,He,je,xt.data)):H.texSubImage3D(et,V,O.x,O.y,O.z,Ee,Ae,He,je,$e,xt),H.pixelStorei(H.UNPACK_ROW_LENGTH,Ze),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,yt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Gt),H.pixelStorei(H.UNPACK_SKIP_ROWS,Lt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,St),V===0&&B.generateMipmaps&&H.generateMipmap(et),k.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?v.setTextureCube(M,0):M.isData3DTexture?v.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?v.setTexture2DArray(M,0):v.setTexture2D(M,0),k.unbindTexture()},this.resetState=function(){I=0,A=0,C=null,k.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Bc?"display-p3":"srgb",t.unpackColorSpace=Rt.workingColorSpace===Go?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ot?Ji:pu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ji?ot:ri}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},xc=class extends pr{};xc.prototype.isWebGL1Renderer=!0;var Co=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Po=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new R,mr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ai=class extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts,Qs=new R,Ss=new R,ws=new R,Rs=new ue,er=new ue,Su=new Wt,to=new R,tr=new R,no=new R,jh=new ue,Xa=new ue,$h=new ue,$i=class extends un{constructor(e=new Ai){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Io(t,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new mr(i,3,0,!1)),Ts.setAttribute("uv",new mr(i,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),Su.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-ws.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;io(to.set(-.5,-.5,0),ws,o,Ss,s,r),io(tr.set(.5,-.5,0),ws,o,Ss,s,r),io(no.set(.5,.5,0),ws,o,Ss,s,r),jh.set(0,0),Xa.set(1,0),$h.set(1,1);let a=e.ray.intersectTriangle(to,tr,no,!1,Qs);if(a===null&&(io(tr.set(-.5,.5,0),ws,o,Ss,s,r),Xa.set(0,1),a=e.ray.intersectTriangle(to,no,tr,!1,Qs),a===null))return;let c=e.ray.origin.distanceTo(Qs);c<e.near||c>e.far||t.push({distance:c,point:Qs.clone(),uv:qi.getInterpolation(Qs,to,tr,no,jh,Xa,$h,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function io(n,e,t,i,s,r){Rs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(er.x=r*Rs.x-s*Rs.y,er.y=s*Rs.x+r*Rs.y):er.copy(Rs),n.copy(e),n.x+=er.x,n.y+=er.y,n.applyMatrix4(Su)}var Ht=class extends xn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ue:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new R,s=[],r=[],o=[],a=new R,c=new Wt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(qt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},gr=class extends Cn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){let i=t||new ue,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_c=class extends gr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vc(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var so=new R,qa=new Vc,Ya=new Vc,Za=new Vc,pt=class extends Cn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new R){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(so.subVectors(s[0],s[1]).add(s[0]),l=so);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(so.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=so),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),qa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,y,m),Ya.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,y,m),Za.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ya.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Za.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(qa.calc(c),Ya.calc(c),Za.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function $1(n,e){let t=1-n;return t*t*e}function Q1(n,e){return 2*(1-n)*n*e}function ey(n,e){return n*n*e}function or(n,e,t,i){return $1(n,e)+Q1(n,t)+ey(n,i)}function ty(n,e){let t=1-n;return t*t*t*e}function ny(n,e){let t=1-n;return 3*t*t*n*e}function iy(n,e){return 3*(1-n)*n*n*e}function sy(n,e){return n*n*n*e}function ar(n,e,t,i,s){return ty(n,e)+ny(n,t)+iy(n,i)+sy(n,s)}var Lo=class extends Cn{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(e,s.x,r.x,o.x,a.x),ar(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ec=class extends Cn{constructor(e=new R,t=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(e,s.x,r.x,o.x,a.x),ar(e,s.y,r.y,o.y,a.y),ar(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ho=class extends Cn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ci=class extends Cn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Cn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(or(e,s.x,r.x,o.x),or(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ci=class extends Cn{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(or(e,s.x,r.x,o.x),or(e,s.y,r.y,o.y),or(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Qh(a,c.x,l.x,h.x,u.x),Qh(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Uo=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:pt,CubicBezierCurve:Lo,CubicBezierCurve3:Ec,EllipseCurve:gr,LineCurve:Ho,LineCurve3:ci,QuadraticBezierCurve:Do,QuadraticBezierCurve3:Ci,SplineCurve:Bs}),vc=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Uo[s.type]().fromJSON(s))}return this}},yr=class extends vc{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ho(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Do(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Lo(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Bs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new gr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},li=class n extends at{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=qt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new R,f=new ue,d=new R,g=new R,y=new R,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let _=0;_<=t;_++){let x=i+_*h*s,S=Math.sin(x),I=Math.cos(x);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*S,u.y=e[A].y,u.z=e[A].x*I,o.push(u.x,u.y,u.z),f.x=_/t,f.y=A/(e.length-1),a.push(f.x,f.y);let C=c[3*A+0]*S,X=c[3*A+1],b=c[3*A+0]*I;l.push(C,X,b)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let S=x+_*e.length,I=S,A=S+e.length,C=S+e.length+1,X=S+1;r.push(I,A,X),r.push(C,X,A)}this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Pn=class n extends li{constructor(e=1,t=1,i=4,s=8){let r=new yr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Pi=class n extends at{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new R,h=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nt=class n extends at{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],m=i/2,p=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function _(){let S=new R,I=new R,A=0,C=(t-e)/i;for(let X=0;X<=r;X++){let b=[],T=X/r,G=T*(t-e)+e;for(let Z=0;Z<=s;Z++){let pe=Z/s,U=pe*c+a,z=Math.sin(U),W=Math.cos(U);I.x=G*z,I.y=-T*i+m,I.z=G*W,u.push(I.x,I.y,I.z),S.set(z,C,W).normalize(),f.push(S.x,S.y,S.z),d.push(pe,1-T),b.push(g++)}y.push(b)}for(let X=0;X<s;X++)for(let b=0;b<r;b++){let T=y[b][X],G=y[b+1][X],Z=y[b+1][X+1],pe=y[b][X+1];h.push(T,G,pe),h.push(G,Z,pe),A+=6}l.addGroup(p,A,0),p+=A}function x(S){let I=g,A=new ue,C=new R,X=0,b=S===!0?e:t,T=S===!0?1:-1;for(let Z=1;Z<=s;Z++)u.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),g++;let G=g;for(let Z=0;Z<=s;Z++){let U=Z/s*c+a,z=Math.cos(U),W=Math.sin(U);C.x=b*W,C.y=m*T,C.z=b*z,u.push(C.x,C.y,C.z),f.push(0,T,0),A.x=z*.5+.5,A.y=W*.5*T+.5,d.push(A.x,A.y),g++}for(let Z=0;Z<s;Z++){let pe=I+Z,U=G+Z;S===!0?h.push(U,U+1,pe):h.push(U+1,U,pe),X+=3}l.addGroup(p,X,S===!0?1:2),p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ii=class n extends Nt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mt=class extends yr{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new yr().fromJSON(s))}return this}},ry={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=wu(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(i&&(r=hy(n,e,r,t)),n.length>80*t){a=l=n[0],c=h=n[1];for(let g=t;g<s;g+=t)u=n[g],f=n[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return xr(r,o,t,a,c,d,0),o}};function wu(n,e,t,i,s){let r,o;if(s===vy(n,e,t,i)>0)for(r=e;r<t;r+=i)o=eu(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=eu(r,n[r],n[r+1],o);return o&&Vo(o,o.next)&&(Er(o),o=o.next),o}function Qi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Vo(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Er(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&my(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?ay(n,i,s,r):oy(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Er(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=cy(Qi(n),e,t),xr(n,e,t,i,s,r,2)):o===2&&ly(n,e,t,i,s,r):xr(Qi(n),e,t,i,s,r,1);break}}}function oy(n){let e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ps(s,a,r,c,o,l,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ay(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ft(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,y=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=Mc(d,g,e,t,i),_=Mc(y,m,e,t,i),x=n.prevZ,S=n.nextZ;for(;x&&x.z>=p&&S&&S.z<=_;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ps(a,h,c,u,l,f,x.x,x.y)&&Ft(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=d&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Ps(a,h,c,u,l,f,S.x,S.y)&&Ft(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ps(a,h,c,u,l,f,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=y&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Ps(a,h,c,u,l,f,S.x,S.y)&&Ft(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function cy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Vo(s,r)&&Ru(s,i,i.next,r)&&_r(s,r)&&_r(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Er(i),Er(i.next),i=n=r),i=i.next}while(i!==n);return Qi(i)}function ly(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xy(o,a)){let c=Au(o,a);o=Qi(o,o.next),c=Qi(c,c.next),xr(o,e,t,i,s,r,0),xr(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function hy(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=wu(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(yy(l));for(s.sort(uy),r=0;r<s.length;r++)t=fy(s[r],t);return t}function uy(n,e){return n.x-e.x}function fy(n,e){let t=dy(n,e);if(!t)return e;let i=Au(t,n);return Qi(i,i.next),Qi(t,t.next)}function dy(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Ps(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),_r(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&py(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function py(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function my(n,e,t,i){let s=n;do s.z===0&&(s.z=Mc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,gy(s)}function gy(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function Mc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function yy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ps(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function xy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_y(n,e)&&(_r(n,e)&&_r(e,n)&&Ey(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||Vo(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vo(n,e){return n.x===e.x&&n.y===e.y}function Ru(n,e,t,i){let s=oo(Ft(n,e,t)),r=oo(Ft(n,e,i)),o=oo(Ft(t,i,n)),a=oo(Ft(t,i,e));return!!(s!==r&&o!==a||s===0&&ro(n,t,e)||r===0&&ro(n,i,e)||o===0&&ro(t,n,i)||a===0&&ro(t,e,i))}function ro(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function oo(n){return n>0?1:n<0?-1:0}function _y(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ru(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function _r(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function Ey(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Au(n,e){let t=new bc(n.i,n.x,n.y),i=new bc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function eu(n,e,t,i){let s=new bc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Er(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ki=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];tu(e),nu(i,e);let o=e.length;t.forEach(tu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,nu(i,t[c]);let a=ry.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function tu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function nu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Kt=class n extends at{constructor(e=new Mt([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:My,x,S=!1,I,A,C,X;p&&(x=p.getSpacedPoints(h),S=!0,f=!1,I=p.computeFrenetFrames(h,!1),A=new R,C=new R,X=new R),f||(m=0,d=0,g=0,y=0);let b=a.extractPoints(l),T=b.shape,G=b.holes;if(!Ki.isClockWise(T)){T=T.reverse();for(let H=0,ve=G.length;H<ve;H++){let oe=G[H];Ki.isClockWise(oe)&&(G[H]=oe.reverse())}}let pe=Ki.triangulateShape(T,G),U=T;for(let H=0,ve=G.length;H<ve;H++){let oe=G[H];T=T.concat(oe)}function z(H,ve,oe){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(ve,oe)}let W=T.length,se=pe.length;function re(H,ve,oe){let $,k,Te,ce=H.x-ve.x,v=H.y-ve.y,E=oe.x-H.x,w=oe.y-H.y,L=ce*ce+v*v,F=ce*w-v*E;if(Math.abs(F)>Number.EPSILON){let j=Math.sqrt(L),le=Math.sqrt(E*E+w*w),xe=ve.x-v/j,ge=ve.y+ce/j,Me=oe.x-w/le,Re=oe.y+E/le,ee=((Me-xe)*w-(Re-ge)*E)/(ce*w-v*E);$=xe+ce*ee-H.x,k=ge+v*ee-H.y;let Ue=$*$+k*k;if(Ue<=2)return new ue($,k);Te=Math.sqrt(Ue/2)}else{let j=!1;ce>Number.EPSILON?E>Number.EPSILON&&(j=!0):ce<-Number.EPSILON?E<-Number.EPSILON&&(j=!0):Math.sign(v)===Math.sign(w)&&(j=!0),j?($=-v,k=ce,Te=Math.sqrt(L)):($=ce,k=v,Te=Math.sqrt(L/2))}return new ue($/Te,k/Te)}let ie=[];for(let H=0,ve=U.length,oe=ve-1,$=H+1;H<ve;H++,oe++,$++)oe===ve&&(oe=0),$===ve&&($=0),ie[H]=re(U[H],U[oe],U[$]);let ye=[],de,we=ie.concat();for(let H=0,ve=G.length;H<ve;H++){let oe=G[H];de=[];for(let $=0,k=oe.length,Te=k-1,ce=$+1;$<k;$++,Te++,ce++)Te===k&&(Te=0),ce===k&&(ce=0),de[$]=re(oe[$],oe[Te],oe[ce]);ye.push(de),we=we.concat(de)}for(let H=0;H<m;H++){let ve=H/m,oe=d*Math.cos(ve*Math.PI/2),$=g*Math.sin(ve*Math.PI/2)+y;for(let k=0,Te=U.length;k<Te;k++){let ce=z(U[k],ie[k],$);be(ce.x,ce.y,-oe)}for(let k=0,Te=G.length;k<Te;k++){let ce=G[k];de=ye[k];for(let v=0,E=ce.length;v<E;v++){let w=z(ce[v],de[v],$);be(w.x,w.y,-oe)}}}let te=g+y;for(let H=0;H<W;H++){let ve=f?z(T[H],we[H],te):T[H];S?(C.copy(I.normals[0]).multiplyScalar(ve.x),A.copy(I.binormals[0]).multiplyScalar(ve.y),X.copy(x[0]).add(C).add(A),be(X.x,X.y,X.z)):be(ve.x,ve.y,0)}for(let H=1;H<=h;H++)for(let ve=0;ve<W;ve++){let oe=f?z(T[ve],we[ve],te):T[ve];S?(C.copy(I.normals[H]).multiplyScalar(oe.x),A.copy(I.binormals[H]).multiplyScalar(oe.y),X.copy(x[H]).add(C).add(A),be(X.x,X.y,X.z)):be(oe.x,oe.y,u/h*H)}for(let H=m-1;H>=0;H--){let ve=H/m,oe=d*Math.cos(ve*Math.PI/2),$=g*Math.sin(ve*Math.PI/2)+y;for(let k=0,Te=U.length;k<Te;k++){let ce=z(U[k],ie[k],$);be(ce.x,ce.y,u+oe)}for(let k=0,Te=G.length;k<Te;k++){let ce=G[k];de=ye[k];for(let v=0,E=ce.length;v<E;v++){let w=z(ce[v],de[v],$);S?be(w.x,w.y+x[h-1].y,x[h-1].x+oe):be(w.x,w.y,u+oe)}}}me(),Pe();function me(){let H=s.length/3;if(f){let ve=0,oe=W*ve;for(let $=0;$<se;$++){let k=pe[$];qe(k[2]+oe,k[1]+oe,k[0]+oe)}ve=h+m*2,oe=W*ve;for(let $=0;$<se;$++){let k=pe[$];qe(k[0]+oe,k[1]+oe,k[2]+oe)}}else{for(let ve=0;ve<se;ve++){let oe=pe[ve];qe(oe[2],oe[1],oe[0])}for(let ve=0;ve<se;ve++){let oe=pe[ve];qe(oe[0]+W*h,oe[1]+W*h,oe[2]+W*h)}}i.addGroup(H,s.length/3-H,0)}function Pe(){let H=s.length/3,ve=0;Be(U,ve),ve+=U.length;for(let oe=0,$=G.length;oe<$;oe++){let k=G[oe];Be(k,ve),ve+=k.length}i.addGroup(H,s.length/3-H,1)}function Be(H,ve){let oe=H.length;for(;--oe>=0;){let $=oe,k=oe-1;k<0&&(k=H.length-1);for(let Te=0,ce=h+m*2;Te<ce;Te++){let v=W*Te,E=W*(Te+1),w=ve+$+v,L=ve+k+v,F=ve+k+E,j=ve+$+E;ke(w,L,F,j)}}}function be(H,ve,oe){c.push(H),c.push(ve),c.push(oe)}function qe(H,ve,oe){Fe(H),Fe(ve),Fe(oe);let $=s.length/3,k=_.generateTopUV(i,s,$-3,$-2,$-1);Ve(k[0]),Ve(k[1]),Ve(k[2])}function ke(H,ve,oe,$){Fe(H),Fe(ve),Fe($),Fe(ve),Fe(oe),Fe($);let k=s.length/3,Te=_.generateSideWallUV(i,s,k-6,k-3,k-2,k-1);Ve(Te[0]),Ve(Te[1]),Ve(Te[3]),Ve(Te[1]),Ve(Te[2]),Ve(Te[3])}function Fe(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function Ve(H){r.push(H.x),r.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return by(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Uo[s.type]().fromJSON(s)),new n(i,e.options)}},My={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new ue(r,o),new ue(a,c),new ue(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-u),new ue(f,1-g),new ue(y,1-p)]:[new ue(a,1-c),new ue(h,1-u),new ue(d,1-g),new ue(m,1-p)]}};function by(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tt=class n extends at{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new R,f=new R,d=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let _=[],x=p/i,S=0;p===0&&o===0?S=.5/t:p===i&&c===Math.PI&&(S=-.5/t);for(let I=0;I<=t;I++){let A=I/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(A+S,1-x),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let x=h[p][_+1],S=h[p][_],I=h[p+1][_],A=h[p+1][_+1];(p!==0||o>0)&&d.push(x,S,A),(p!==i-1||c<Math.PI)&&d.push(S,I,A)}this.setIndex(d),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _t=class n extends at{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new R,u=new R,f=new R;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(y,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ut=class n extends at{constructor(e=new Ci(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,c=new R,l=new ue,h=new R,u=[],f=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function y(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),_(),p()}function m(x){h=e.getPointAt(x/t,h);let S=o.normals[x],I=o.binormals[x];for(let A=0;A<=s;A++){let C=A/s*Math.PI*2,X=Math.sin(C),b=-Math.cos(C);c.x=b*S.x+X*I.x,c.y=b*S.y+X*I.y,c.z=b*S.z+X*I.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let S=1;S<=s;S++){let I=(s+1)*(x-1)+(S-1),A=(s+1)*x+(S-1),C=(s+1)*x+S,X=(s+1)*(x-1)+S;g.push(I,A,X),g.push(A,C,X)}}function _(){for(let x=0;x<=t;x++)for(let S=0;S<=s;S++)l.x=x/t,l.y=S/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Uo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ct=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var No=class extends ai{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new it(16777215),this.specular=new it(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ao(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ty(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tc=class extends zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=e,a=2*t-i;break;case hh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:o=e,c=2*i-t;break;case hh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*y+.5*g,S=d*m-d*y;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+_*o[l+I]+x*o[c+I]+S*o[u+I];return r}},Sc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},wc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lo:t=this.InterpolantFactoryMethodDiscrete;break;case ho:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ty(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ma,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ho;var es=class extends zn{};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=lo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends zn{};Rc.prototype.ValueTypeName="color";var Ac=class extends zn{};Ac.prototype.ValueTypeName="number";var Cc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Yt.slerpFlat(r,0,o,l-a,o,l,c);return r}},vr=class extends zn{InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.DefaultInterpolation=ho;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends zn{};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=lo;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends zn{};Pc.prototype.ValueTypeName="vector";var Ic=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Sy=new Ic,Lc=class{constructor(e){this.manager=e!==void 0?e:Sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oo=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Fo=class extends Oo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ja=new Wt,iu=new R,su=new R,Hc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(iu),su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(su),t.updateMatrixWorld(),Ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Dc=class extends Hc{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bo=class extends Oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Dc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wc="\\[\\]\\.:\\/",wy=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",Ry="[^"+Wc.replace("\\.","")+"]",Ay=/((?:WC+[\/:])*)/.source.replace("WC",Xc),Cy=/(WCOD+)?/.source.replace("WCOD",Ry),Py=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),Iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),Ly=new RegExp("^"+Ay+Cy+Py+Iy+"$"),Hy=["material","materials","bones","map"],Uc=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wy,"")}static parseTrackName(e){let t=Ly.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Uc;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);var Mr=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Cu={type:"change"},qc={type:"start"},Pu={type:"end"},Wo=new fr,Iu=new On,Dy=Math.cos(70*ft.DEG2RAD),Xo=class extends qn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(P){P.addEventListener("keydown",j),this._domElementKeyEvents=P},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",j),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(Cu),i.update(),r=s.NONE},this.update=(function(){let P=new R,Y=new Yt().setFromUnitVectors(e.up,new R(0,1,0)),ne=Y.clone().invert(),ae=new R,Ie=new Yt,Ge=new R,Je=2*Math.PI;return function(Se=null){let D=i.object.position;P.copy(D).sub(i.target),P.applyQuaternion(Y),a.setFromVector3(P),i.autoRotate&&r===s.NONE&&G(b(Se)),i.enableDamping?(a.theta+=c.theta*i.dampingFactor,a.phi+=c.phi*i.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let J=i.minAzimuthAngle,he=i.maxAzimuthAngle;isFinite(J)&&isFinite(he)&&(J<-Math.PI?J+=Je:J>Math.PI&&(J-=Je),he<-Math.PI?he+=Je:he>Math.PI&&(he-=Je),J<=he?a.theta=Math.max(J,Math.min(he,a.theta)):a.theta=a.theta>(J+he)/2?Math.max(J,a.theta):Math.min(he,a.theta)),a.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,a.phi)),a.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&A||i.object.isOrthographicCamera?a.radius=ie(a.radius):a.radius=ie(a.radius*l),P.setFromSpherical(a),P.applyQuaternion(ne),D.copy(i.target).add(P),i.object.lookAt(i.target),i.enableDamping===!0?(c.theta*=1-i.dampingFactor,c.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let ze=!1;if(i.zoomToCursor&&A){let Ne=null;if(i.object.isPerspectiveCamera){let ct=P.length();Ne=ie(ct*l);let gt=ct-Ne;i.object.position.addScaledVector(S,gt),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let ct=new R(I.x,I.y,0);ct.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),ze=!0;let gt=new R(I.x,I.y,0);gt.unproject(i.object),i.object.position.sub(gt).add(ct),i.object.updateMatrixWorld(),Ne=P.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;Ne!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(Ne).add(i.object.position):(Wo.origin.copy(i.object.position),Wo.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(Wo.direction))<Dy?e.lookAt(i.target):(Iu.setFromNormalAndCoplanarPoint(i.object.up,i.target),Wo.intersectPlane(Iu,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),ze=!0);return l=1,A=!1,ze||ae.distanceToSquared(i.object.position)>o||8*(1-Ie.dot(i.object.quaternion))>o||Ge.distanceToSquared(i.target)>0?(i.dispatchEvent(Cu),ae.copy(i.object.position),Ie.copy(i.object.quaternion),Ge.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",ge),i.domElement.removeEventListener("pointerdown",ce),i.domElement.removeEventListener("pointercancel",E),i.domElement.removeEventListener("wheel",F),i.domElement.removeEventListener("pointermove",v),i.domElement.removeEventListener("pointerup",E),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",j),i._domElementKeyEvents=null)};let i=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Mr,c=new Mr,l=1,h=new R,u=new ue,f=new ue,d=new ue,g=new ue,y=new ue,m=new ue,p=new ue,_=new ue,x=new ue,S=new R,I=new ue,A=!1,C=[],X={};function b(P){return P!==null?2*Math.PI/60*i.autoRotateSpeed*P:2*Math.PI/60/60*i.autoRotateSpeed}function T(P){let Y=Math.abs(P)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*Y)}function G(P){c.theta-=P}function Z(P){c.phi-=P}let pe=(function(){let P=new R;return function(ne,ae){P.setFromMatrixColumn(ae,0),P.multiplyScalar(-ne),h.add(P)}})(),U=(function(){let P=new R;return function(ne,ae){i.screenSpacePanning===!0?P.setFromMatrixColumn(ae,1):(P.setFromMatrixColumn(ae,0),P.crossVectors(i.object.up,P)),P.multiplyScalar(ne),h.add(P)}})(),z=(function(){let P=new R;return function(ne,ae){let Ie=i.domElement;if(i.object.isPerspectiveCamera){let Ge=i.object.position;P.copy(Ge).sub(i.target);let Je=P.length();Je*=Math.tan(i.object.fov/2*Math.PI/180),pe(2*ne*Je/Ie.clientHeight,i.object.matrix),U(2*ae*Je/Ie.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(pe(ne*(i.object.right-i.object.left)/i.object.zoom/Ie.clientWidth,i.object.matrix),U(ae*(i.object.top-i.object.bottom)/i.object.zoom/Ie.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function W(P){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function se(P){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function re(P,Y){if(!i.zoomToCursor)return;A=!0;let ne=i.domElement.getBoundingClientRect(),ae=P-ne.left,Ie=Y-ne.top,Ge=ne.width,Je=ne.height;I.x=ae/Ge*2-1,I.y=-(Ie/Je)*2+1,S.set(I.x,I.y,1).unproject(i.object).sub(i.object.position).normalize()}function ie(P){return Math.max(i.minDistance,Math.min(i.maxDistance,P))}function ye(P){u.set(P.clientX,P.clientY)}function de(P){re(P.clientX,P.clientX),p.set(P.clientX,P.clientY)}function we(P){g.set(P.clientX,P.clientY)}function te(P){f.set(P.clientX,P.clientY),d.subVectors(f,u).multiplyScalar(i.rotateSpeed);let Y=i.domElement;G(2*Math.PI*d.x/Y.clientHeight),Z(2*Math.PI*d.y/Y.clientHeight),u.copy(f),i.update()}function me(P){_.set(P.clientX,P.clientY),x.subVectors(_,p),x.y>0?W(T(x.y)):x.y<0&&se(T(x.y)),p.copy(_),i.update()}function Pe(P){y.set(P.clientX,P.clientY),m.subVectors(y,g).multiplyScalar(i.panSpeed),z(m.x,m.y),g.copy(y),i.update()}function Be(P){re(P.clientX,P.clientY),P.deltaY<0?se(T(P.deltaY)):P.deltaY>0&&W(T(P.deltaY)),i.update()}function be(P){let Y=!1;switch(P.code){case i.keys.UP:P.ctrlKey||P.metaKey||P.shiftKey?Z(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(0,i.keyPanSpeed),Y=!0;break;case i.keys.BOTTOM:P.ctrlKey||P.metaKey||P.shiftKey?Z(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(0,-i.keyPanSpeed),Y=!0;break;case i.keys.LEFT:P.ctrlKey||P.metaKey||P.shiftKey?G(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(i.keyPanSpeed,0),Y=!0;break;case i.keys.RIGHT:P.ctrlKey||P.metaKey||P.shiftKey?G(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(-i.keyPanSpeed,0),Y=!0;break}Y&&(P.preventDefault(),i.update())}function qe(P){if(C.length===1)u.set(P.pageX,P.pageY);else{let Y=Ue(P),ne=.5*(P.pageX+Y.x),ae=.5*(P.pageY+Y.y);u.set(ne,ae)}}function ke(P){if(C.length===1)g.set(P.pageX,P.pageY);else{let Y=Ue(P),ne=.5*(P.pageX+Y.x),ae=.5*(P.pageY+Y.y);g.set(ne,ae)}}function Fe(P){let Y=Ue(P),ne=P.pageX-Y.x,ae=P.pageY-Y.y,Ie=Math.sqrt(ne*ne+ae*ae);p.set(0,Ie)}function Ve(P){i.enableZoom&&Fe(P),i.enablePan&&ke(P)}function H(P){i.enableZoom&&Fe(P),i.enableRotate&&qe(P)}function ve(P){if(C.length==1)f.set(P.pageX,P.pageY);else{let ne=Ue(P),ae=.5*(P.pageX+ne.x),Ie=.5*(P.pageY+ne.y);f.set(ae,Ie)}d.subVectors(f,u).multiplyScalar(i.rotateSpeed);let Y=i.domElement;G(2*Math.PI*d.x/Y.clientHeight),Z(2*Math.PI*d.y/Y.clientHeight),u.copy(f)}function oe(P){if(C.length===1)y.set(P.pageX,P.pageY);else{let Y=Ue(P),ne=.5*(P.pageX+Y.x),ae=.5*(P.pageY+Y.y);y.set(ne,ae)}m.subVectors(y,g).multiplyScalar(i.panSpeed),z(m.x,m.y),g.copy(y)}function $(P){let Y=Ue(P),ne=P.pageX-Y.x,ae=P.pageY-Y.y,Ie=Math.sqrt(ne*ne+ae*ae);_.set(0,Ie),x.set(0,Math.pow(_.y/p.y,i.zoomSpeed)),W(x.y),p.copy(_);let Ge=(P.pageX+Y.x)*.5,Je=(P.pageY+Y.y)*.5;re(Ge,Je)}function k(P){i.enableZoom&&$(P),i.enablePan&&oe(P)}function Te(P){i.enableZoom&&$(P),i.enableRotate&&ve(P)}function ce(P){i.enabled!==!1&&(C.length===0&&(i.domElement.setPointerCapture(P.pointerId),i.domElement.addEventListener("pointermove",v),i.domElement.addEventListener("pointerup",E)),Me(P),P.pointerType==="touch"?le(P):w(P))}function v(P){i.enabled!==!1&&(P.pointerType==="touch"?xe(P):L(P))}function E(P){Re(P),C.length===0&&(i.domElement.releasePointerCapture(P.pointerId),i.domElement.removeEventListener("pointermove",v),i.domElement.removeEventListener("pointerup",E)),i.dispatchEvent(Pu),r=s.NONE}function w(P){let Y;switch(P.button){case 0:Y=i.mouseButtons.LEFT;break;case 1:Y=i.mouseButtons.MIDDLE;break;case 2:Y=i.mouseButtons.RIGHT;break;default:Y=-1}switch(Y){case ns.DOLLY:if(i.enableZoom===!1)return;de(P),r=s.DOLLY;break;case ns.ROTATE:if(P.ctrlKey||P.metaKey||P.shiftKey){if(i.enablePan===!1)return;we(P),r=s.PAN}else{if(i.enableRotate===!1)return;ye(P),r=s.ROTATE}break;case ns.PAN:if(P.ctrlKey||P.metaKey||P.shiftKey){if(i.enableRotate===!1)return;ye(P),r=s.ROTATE}else{if(i.enablePan===!1)return;we(P),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(qc)}function L(P){switch(r){case s.ROTATE:if(i.enableRotate===!1)return;te(P);break;case s.DOLLY:if(i.enableZoom===!1)return;me(P);break;case s.PAN:if(i.enablePan===!1)return;Pe(P);break}}function F(P){i.enabled===!1||i.enableZoom===!1||r!==s.NONE||(P.preventDefault(),i.dispatchEvent(qc),Be(P),i.dispatchEvent(Pu))}function j(P){i.enabled===!1||i.enablePan===!1||be(P)}function le(P){switch(ee(P),C.length){case 1:switch(i.touches.ONE){case is.ROTATE:if(i.enableRotate===!1)return;qe(P),r=s.TOUCH_ROTATE;break;case is.PAN:if(i.enablePan===!1)return;ke(P),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(i.touches.TWO){case is.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Ve(P),r=s.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;H(P),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(qc)}function xe(P){switch(ee(P),r){case s.TOUCH_ROTATE:if(i.enableRotate===!1)return;ve(P),i.update();break;case s.TOUCH_PAN:if(i.enablePan===!1)return;oe(P),i.update();break;case s.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;k(P),i.update();break;case s.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;Te(P),i.update();break;default:r=s.NONE}}function ge(P){i.enabled!==!1&&P.preventDefault()}function Me(P){C.push(P.pointerId)}function Re(P){delete X[P.pointerId];for(let Y=0;Y<C.length;Y++)if(C[Y]==P.pointerId){C.splice(Y,1);return}}function ee(P){let Y=X[P.pointerId];Y===void 0&&(Y=new ue,X[P.pointerId]=Y),Y.set(P.pageX,P.pageY)}function Ue(P){let Y=P.pointerId===C[0]?C[1]:C[0];return X[Y]}i.domElement.addEventListener("contextmenu",ge),i.domElement.addEventListener("pointerdown",ce),i.domElement.addEventListener("pointercancel",E),i.domElement.addEventListener("wheel",F,{passive:!1}),this.update()}};var br=new R;function In(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;br.copy(e),br[i]=0,br.normalize();let l=.5*o/(o+a),h=1-br.angleTo(n)/c;return Math.sign(br[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Pt=class extends rn{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new R,c=new R,l=new R(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new R,y=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=In(g,c,"z","y",r,i),f[p+1]=1-In(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-In(g,c,"z","y",r,i),f[p+1]=1-In(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-In(g,c,"x","z",r,e),f[p+1]=In(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),f[p+0]=1-In(g,c,"x","z",r,e),f[p+1]=1-In(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),f[p+0]=1-In(g,c,"x","y",r,e),f[p+1]=1-In(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=In(g,c,"x","y",r,e),f[p+1]=1-In(g,c,"y","x",r,t);break}}};var Ny=null;var Lu={};function hi(n,e={}){let t=n+JSON.stringify(e);return Lu[t]||(Lu[t]=new Ct({color:n,roughness:.78,metalness:0,...e}))}function Li(n,e){return n.castShadow=!0,n.receiveShadow=!0,(e||Ny).add(n),n}function Yc(n,e=256){let t=document.createElement("canvas");t.width=t.height=e,n(t.getContext("2d"),e);let i=new Ht(t);return i.colorSpace=ot,i.wrapS=i.wrapT=sn,i.anisotropy=4,i}var t_=Yc((n,e)=>{n.fillStyle="#e9d6c4",n.fillRect(0,0,e,e);let t=e/8,i=e/4;for(let s=0;s<8;s++)for(let r=-1;r<5;r++){let o=r*i+(s%2?i/2:0),a=(s*7+r*13)%5;n.fillStyle=["#d9785e","#d26f56","#de8266","#cf6b52","#d97b60"][(a+5)%5],n.beginPath(),n.roundRect(o+2,s*t+2,i-4,t-4,3),n.fill()}});function Oy(n,e){return Yc((t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i),t.strokeStyle=e,t.lineWidth=2;let s=i/4,r=i/2;for(let o=0;o<4;o++){t.beginPath(),t.moveTo(0,o*s),t.lineTo(i,o*s),t.stroke();for(let a=0;a<3;a++){let c=a*r+(o%2?r/2:0);t.beginPath(),t.moveTo(c,o*s),t.lineTo(c,o*s+s),t.stroke()}}})}var n_=Oy("#f1e2c4","rgba(170,140,100,.35)"),i_=Yc((n,e)=>{let i=e/4;for(let s=0;s<4;s++)for(let r=0;r<4;r++)n.fillStyle=(s+r)%2?"#8fd06a":"#9ad874",n.fillRect(s*i,r*i,i,i);for(let s=0;s<260;s++)n.fillStyle=s%3?"rgba(70,140,50,.18)":"rgba(255,255,255,.18)",n.fillRect(s*97%e,s*61%e,2,3)});var Fy="#a8dcf0";var s_=hi(Fy,{roughness:.15,metalness:.1,emissive:1919580,emissiveIntensity:.15});var By="#7cc8f0";function zy(n,e,t,i){n.save(),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.clip();let s=[["#f4e4c4",0],["#d9a36a",.16],["#f0d6ab",.27],["#c98a55",.38],["#f6e8cc",.5],["#d39a62",.62],["#ecd0a3",.72],["#c7884f",.82],["#f1dcb5",.9]];s.forEach(([o,a],c)=>{let l=t-i+a*2*i,h=t-i+(s[c+1]||[0,1])[1]*2*i;n.fillStyle=o,n.beginPath(),n.moveTo(e-i,l);for(let u=0;u<=2*i;u+=8)n.lineTo(e-i+u,l+Math.sin(u*.05+c)*3);n.lineTo(e+i,h+4),n.lineTo(e-i,h+4),n.closePath(),n.fill()}),n.fillStyle="#c4573d",n.beginPath(),n.ellipse(e+i*.32,t+i*.3,i*.22,i*.12,-.08,0,Math.PI*2),n.fill(),n.fillStyle="#e48a6c",n.beginPath(),n.ellipse(e+i*.3,t+i*.29,i*.12,i*.06,-.08,0,Math.PI*2),n.fill();let r=n.createRadialGradient(e-i*.4,t-i*.45,i*.1,e,t,i*1.05);r.addColorStop(0,"rgba(255,255,255,.35)"),r.addColorStop(.6,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(90,50,30,.35)"),n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i),n.restore(),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.lineWidth=10,n.strokeStyle="#ffffff",n.stroke()}var Gy=(()=>{let n=document.createElement("canvas");n.width=550,n.height=340;let e=n.getContext("2d");e.fillStyle=By,e.fillRect(0,0,550,340),e.strokeStyle="#ffffff",e.lineWidth=14,e.strokeRect(7,7,536,326),zy(e,275,170,112);let t=new Ht(n);return t.colorSpace=ot,t.anisotropy=4,t})(),r_=(()=>{let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=[["#f4e4c4",0],["#d9a36a",.14],["#f0d6ab",.26],["#c98a55",.37],["#f6e8cc",.48],["#d39a62",.6],["#ecd0a3",.71],["#c7884f",.81],["#f1dcb5",.9]];t.forEach(([s,r],o)=>{let a=r*256,c=(t[o+1]||[0,1])[1]*256;e.fillStyle=s,e.beginPath(),e.moveTo(0,a);for(let l=0;l<=512;l+=8)e.lineTo(l,a+Math.sin(l*.04+o*1.7)*3);e.lineTo(512,c+4),e.lineTo(0,c+4),e.closePath(),e.fill()}),e.fillStyle="#c4573d",e.beginPath(),e.ellipse(330,168,34,16,0,0,Math.PI*2),e.fill(),e.fillStyle="#e48a6c",e.beginPath(),e.ellipse(328,167,18,8,0,0,Math.PI*2),e.fill();let i=new Ht(n);return i.colorSpace=ot,i.anisotropy=4,i})();var o_=new Ct({map:Gy,side:lt,roughness:.8});var jc={dino:"#e98561",aquarium:"#509fb4",zoo:"#e7ad58"},Uu={dino:[.051,-.118],aquarium:[-.029,-.119],zoo:[.038,-.121]};function ks(n,e,t,i,s,r,o,a,c){let l=Li(new Xe(new tt(1,12,8),hi(e,c)),n);return l.position.set(t,i,s),l.scale.set(r,o,a),l}var Jc=.38,Kc=.49,Nu=-.19,Ou=-.16,ui={roughness:.3,metalness:.13},Hu,Zc,Du;function Fu(n,[e,t,i,s]){let r=new Kt(n,{curveSegments:8,depth:.037,bevelEnabled:!0,bevelSegments:3,bevelSize:.012,bevelThickness:.025,steps:1});r.translate(0,0,-.0185);let o=r.getAttribute("position"),a=r.getAttribute("uv");for(let c=0;c<o.count;c++)a.setXY(c,(o.getX(c)-e)/i,(o.getY(c)-t)/s);return r}function fi(n,e,t){n.fillStyle=e,n.beginPath(),t(n),n.closePath(),n.fill()}function Vs(n,e,t,i,s,r){fi(n,e,o=>o.ellipse(t,i,s,r,0,0,Math.PI*2))}function ky([n,e,t,i],s,r){let o=document.createElement("canvas");o.width=384,o.height=320;let a=o.getContext("2d");a.fillStyle=s,a.fillRect(0,0,o.width,o.height),a.translate(-n*o.width/t,o.height+e*o.height/i),a.scale(o.width/t,-o.height/i),r(a);let c=new Ht(o);return c.colorSpace=ot,new Ct({map:c,...ui})}function Bu(n,e,t,i){return[Fu(n,e),ky(e,t,i)]}var Vy={};function Wy(){let n=new Mt;return n.moveTo(-.218,.045),n.bezierCurveTo(-.164,.025,-.131,.053,-.084,.065),n.quadraticCurveTo(-.028,.093,.014,.076),n.quadraticCurveTo(.039,.093,.054,.126),n.quadraticCurveTo(.078,.159,.129,.151),n.quadraticCurveTo(.145,.151,.151,.141),n.bezierCurveTo(.192,.143,.219,.137,.22,.107),n.quadraticCurveTo(.226,.082,.206,.074),n.quadraticCurveTo(.221,.064,.202,.052),n.quadraticCurveTo(.168,.033,.123,.044),n.quadraticCurveTo(.1,.045,.093,.013),n.lineTo(.128,-.007),n.quadraticCurveTo(.145,-.026,.119,-.026),n.lineTo(.07,-.015),n.quadraticCurveTo(.062,-.039,.041,-.05),n.lineTo(.059,-.088),n.quadraticCurveTo(.091,-.095,.083,-.109),n.quadraticCurveTo(.066,-.126,.034,-.114),n.lineTo(.009,-.089),n.lineTo(-.005,-.062),n.lineTo(-.037,-.087),n.quadraticCurveTo(-.016,-.098,-.025,-.109),n.quadraticCurveTo(-.046,-.123,-.076,-.108),n.quadraticCurveTo(-.088,-.1,-.079,-.082),n.lineTo(-.061,-.035),n.quadraticCurveTo(-.089,-.021,-.093,.002),n.quadraticCurveTo(-.151,-.009,-.219,.028),n.quadraticCurveTo(-.233,.037,-.218,.045),Bu(n,[-.25,-.145,.5,.33],jc.dino,e=>{fi(e,"#ffbc7e",t=>{t.moveTo(-.081,.008),t.bezierCurveTo(-.032,-.016,.064,.001,.107,.051),t.bezierCurveTo(.128,.038,.147,.036,.169,.038),t.bezierCurveTo(.125,.03,.097,.023,.083,-.008),t.bezierCurveTo(.057,-.056,-.01,-.071,-.062,-.037)});for(let[t,i,s]of[[-.146,.033,.01],[-.11,.044,.012],[-.072,.06,.015],[-.036,.072,.018],[.001,.07,.016]])fi(e,"#ab4e40",r=>{r.moveTo(t-s,i+.012),r.quadraticCurveTo(t,i-.031,t+s,i+.01),r.quadraticCurveTo(t,i+.02,t-s,i+.012)});fi(e,"#663841",t=>{t.moveTo(.208,.088),t.quadraticCurveTo(.16,.079,.128,.064),t.quadraticCurveTo(.164,.042,.207,.069),t.quadraticCurveTo(.212,.076,.208,.088)});for(let[t,i]of[[.158,.072],[.175,.077],[.192,.081]])fi(e,"#fff0c6",s=>{s.moveTo(t-.007,i),s.lineTo(t+.006,i+.004),s.lineTo(t+.003,i-.01)});Vs(e,"#fff0c6",.133,.109,.017,.015),Vs(e,"#452f36",.138,.109,.01,.011),Vs(e,"#fff6e3",.141,.113,.003,.003),Vs(e,"#8e4540",.197,.109,.006,.004),fi(e,"#bc5542",t=>{t.moveTo(.021,-.004),t.quadraticCurveTo(.034,-.023,.062,-.016),t.quadraticCurveTo(.074,-.025,.062,-.03),t.quadraticCurveTo(.031,-.034,.021,-.004)})})}function Xy(){let n=new Mt;return n.moveTo(.215,.045),n.bezierCurveTo(.221,.005,.184,-.03,.132,-.053),n.quadraticCurveTo(.095,-.068,.056,-.064),n.quadraticCurveTo(.02,-.102,-.02,-.112),n.quadraticCurveTo(-.055,-.121,-.048,-.101),n.quadraticCurveTo(-.047,-.081,-.017,-.057),n.bezierCurveTo(-.079,-.048,-.134,-.02,-.16,.017),n.quadraticCurveTo(-.205,.019,-.229,.049),n.quadraticCurveTo(-.235,.062,-.214,.059),n.quadraticCurveTo(-.176,.054,-.159,.059),n.quadraticCurveTo(-.155,.082,-.117,.105),n.quadraticCurveTo(-.096,.116,-.104,.096),n.quadraticCurveTo(-.106,.064,-.129,.038),n.bezierCurveTo(-.081,.005,-.044,.021,-.018,.044),n.quadraticCurveTo(-.012,.061,-.026,.076),n.quadraticCurveTo(-.012,.085,.013,.063),n.bezierCurveTo(.08,.098,.208,.104,.215,.045),Bu(n,[-.25,-.15,.5,.29],jc.aquarium,e=>{fi(e,"#bde7df",t=>{t.moveTo(-.183,.023),t.bezierCurveTo(-.11,-.022,.012,-.041,.089,-.036),t.quadraticCurveTo(.17,-.033,.217,.024),t.lineTo(.231,-.134),t.lineTo(-.183,-.135)}),fi(e,"#277184",t=>{t.moveTo(.085,-.03),t.quadraticCurveTo(.054,-.086,-.027,-.112),t.quadraticCurveTo(-.067,-.125,-.041,-.089),t.quadraticCurveTo(-.017,-.049,.044,-.025),t.quadraticCurveTo(.066,-.017,.085,-.03)}),fi(e,"#7ac8d4",t=>{t.moveTo(.015,.04),t.quadraticCurveTo(.095,.093,.174,.058),t.quadraticCurveTo(.194,.048,.185,.042),t.quadraticCurveTo(.1,.068,.015,.04)}),e.strokeStyle="#286778",e.lineWidth=.004,e.lineCap="round",e.beginPath(),e.moveTo(.202,.016),e.quadraticCurveTo(.158,-.019,.105,-.007),e.stroke(),Vs(e,"#224d5e",.126,.024,.01,.012),Vs(e,"#ecf9ec",.13,.028,.003,.004)})}function qy(){let n=new Mt;return n.moveTo(-.151,.027),n.quadraticCurveTo(-.17,.073,-.126,.088),n.bezierCurveTo(-.086,.106,-.043,.077,-.004,.087),n.bezierCurveTo(.028,.098,.039,.176,.052,.227),n.quadraticCurveTo(.057,.246,.071,.253),n.quadraticCurveTo(.054,.291,.087,.278),n.quadraticCurveTo(.099,.273,.104,.26),n.quadraticCurveTo(.139,.27,.144,.249),n.quadraticCurveTo(.169,.251,.174,.23),n.quadraticCurveTo(.179,.206,.145,.202),n.quadraticCurveTo(.127,.196,.106,.207),n.bezierCurveTo(.096,.161,.074,.079,.062,.034),n.quadraticCurveTo(.057,.009,.054,-.017),n.lineTo(.058,-.108),n.quadraticCurveTo(.039,-.125,.018,-.112),n.lineTo(.005,-.025),n.quadraticCurveTo(-.035,-.039,-.078,-.027),n.lineTo(-.097,-.111),n.quadraticCurveTo(-.116,-.125,-.135,-.11),n.lineTo(-.125,-.018),n.quadraticCurveTo(-.146,-.006,-.151,.027),Fu(n,[Nu,Ou,Jc,Kc])}function Yy(){let n=document.createElement("canvas");n.width=256,n.height=320;let e=n.getContext("2d");e.fillStyle="#ffc65e",e.fillRect(0,0,256,320),e.save(),e.translate(-Nu*256/Jc,320+Ou*320/Kc),e.scale(256/Jc,-320/Kc),e.fillStyle="#a75d38";for(let[s,[r,o,a,c]]of[[-.119,.053,.023,.019],[-.067,.064,.021,.017],[-.022,.053,.019,.015],[-.09,.022,.025,.017],[-.043,.015,.018,.019],[.006,.012,.019,.016],[.035,.059,.015,.019],[.05,.099,.015,.018],[.065,.131,.014,.017],[.074,.172,.015,.019],[.083,.2,.012,.012],[-.113,-.054,.01,.017],[.03,-.054,.011,.017],[-.125,.014,.015,.013]].entries()){let l=Array.from({length:6},(h,u)=>{let f=(u+s*.13)*Math.PI/3,d=.82+.16*Math.sin(u*4.21+s*1.3);return[r+a*Math.cos(f)*d,o+c*Math.sin(f)*d]});e.beginPath();for(let h=0;h<l.length;h++){let[u,f]=l[h],[d,g]=l[(h+1)%l.length];if(h===0){let y=l.at(-1);e.moveTo((u+y[0])/2,(f+y[1])/2)}e.quadraticCurveTo(u,f,(u+d)/2,(f+g)/2)}e.fill()}let t=(s,r,o,a,c)=>{e.fillStyle=s,e.beginPath(),e.ellipse(r,o,a,c,0,0,Math.PI*2),e.fill()};t("#ffe3a4",.154,.223,.023,.014),t("#52372d",.12,.244,.008,.009),t("#fff6d7",.122,.247,.0027,.003),t("#a05f43",.165,.225,.0037,.0028),e.restore();let i=new Ht(n);return i.colorSpace=ot,new Ct({map:i,...ui})}function Zy(n){Hu??=qy(),Zc??=Yy(),Li(new Xe(Hu,[Zc,Zc]),n);let e="#e9a84b",t="#9b5c3a";for(let[s,r,o]of[[-.069,-.057,-.07],[-.011,-.057,.11]]){let a=ks(n,e,s,r,-.036,.016,.06,.019,ui);a.rotation.z=o,ks(n,t,s,-.111,-.036,.019,.014,.02,ui)}for(let s of[-.117,.038])ks(n,t,s,-.109,.002,.02,.014,.026,ui);for(let[s,r,o]of[[.108,.271,.02],[.13,.267,-.021]])ks(n,e,s,r+.012,o,.009,.024,.01,ui),ks(n,t,s,r+.031,o,.01,.01,.011,ui);let i=new pt([new R(-.137,.052,0),new R(-.166,.034,0),new R(-.177,-.004,0)]);Li(new Xe(new ut(i,7,.007,5,!1),hi(e,ui)),n),ks(n,t,-.177,-.004,0,.011,.016,.01,ui)}function Jy(n,e){Du??=new ut(new pt([new R(0,0,0),new R(.022,.25,.012),new R(-.017,.57,-.014),new R(.009,.84,.008),new R(0,1,0)]),11,.0033,5,!1);let t=new Xe(Du,hi("#f3e6c8",{roughness:.88}));return t.scale.set(e,n,e),t}function Ky(n){let e=new Ce;if(n==="zoo")Zy(e);else{let[r,o]=Vy[n]??=n==="aquarium"?Xy():Wy();Li(new Xe(r,[o,o]),e)}let t=Li(new Xe(new Ii(.015,.026,6),hi(jc[n])),e),[i,s]=Uu[n];return t.position.set(i,s,0),e.traverse(r=>{r.castShadow=!1,r.receiveShadow=!1,r.userData.noRay=!0}),e}function $c(n,e=1){let t=new Ce,[i,s]=Uu[n],r=Jy(.57+s-.013,.83);t.add(r),r.castShadow=!1;let o=Ky(n);return o.position.set(-i,.57,0),t.add(o),t.position.z=.025,t.scale.setScalar(e),t}function zu(n){let e=new Ce,t=Li(new Xe(new _t(n,.018,7,22,Math.PI*.91),hi("#aa785b")),e);t.rotation.z=.045*Math.PI,t.position.z=.018;let i=hi("#8a6043"),s=hi("#ad825c");for(let r of[-1,1]){let o=(c,l,h)=>new R(r*c*n,l*n,h*n),a=(c,l,h)=>{let u=new pt(c.map(f=>o(...f)));Li(new Xe(new ut(u,7,l*n,5,!1),h),e)};a([[.47,.88,.07],[.7,1.17,.01],[.86,1.48,-.13],[.88,1.79,-.17]],.087,i),a([[.72,1.23,.01],[1.03,1.3,-.07],[1.16,1.51,-.12]],.064,s),a([[.83,1.43,-.08],[.6,1.53,-.13],[.56,1.73,-.17]],.058,s)}return e.traverse(r=>{r.castShadow=!1,r.receiveShadow=!1}),e}var jy=[{id:"xmas",name:"\u8056\u8A95\u8DE8\u5E74",from:[12,15],to:[1,1]},{id:"cny",name:"\u65B0\u5E74\u5143\u5BB5",from:[2,1],to:[2,20],year:2027},{id:"easter",name:"\u5FA9\u6D3B\u7BC0",from:[3,18],to:[3,28],year:2027},{id:"dragonboat",name:"\u7AEF\u5348\u7BC0",from:[5,30],to:[6,9],year:2027},{id:"qixi",name:"\u4E03\u5915\u60C5\u4EBA\u7BC0",from:[7,29],to:[8,8],year:2027},{id:"midautumn",name:"\u4E2D\u79CB\u7BC0",from:[9,5],to:[9,15],year:2027},{id:"national",name:"\u570B\u6176\u65E5",from:[9,30],to:[10,10]},{id:"halloween",name:"\u842C\u8056\u7BC0",from:[10,21],to:[10,31]}];var Gu;var $y=(n,e)=>{let t=n.from[0]*100+n.from[1],i=n.to[0]*100+n.to[1];return t<=i?e>=t&&e<=i:e>=t||e<=i};function di(n=new Date){if(Gu!==void 0)return Gu;let e=typeof location<"u"&&new URLSearchParams(location.search).get("festival");if(e)return e==="none"?null:e;let t=(n.getMonth()+1)*100+n.getDate();for(let i of jy)if($y(i,t)){if(i.year){let s=i.from[0]*100+i.from[1]>i.to[0]*100+i.to[1];if(n.getFullYear()-(s&&t<=i.to[0]*100+i.to[1]?1:0)!==i.year)continue}return i.id}return null}function Vu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new at,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ku(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let g=ku(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ku(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new e(r),a=0;for(let l=0;l<n.length;++l)o.set(n[l].array,a),a+=n[l].array.length;let c=new kt(o,t,i);return s!==void 0&&(c.gpuType=s),c}var fe=(n,e={})=>new Ct({color:n,roughness:.8,metalness:0,...e});function Q(n,e,t,i=[0,0,0],s=[0,0,0],r=[1,1,1]){let o=new Xe(e,t);return o.position.set(...i),o.rotation.set(...s),o.scale.set(...r),o.castShadow=!0,o.receiveShadow=!0,n.add(o),o}var Qy=(n,e=.55)=>fe(n,{roughness:e}),w_=new bt({color:"#77382e",side:lt}),R_=fe("#22202a",{roughness:.3}),A_=fe("#f7a0a0",{transparent:!0,opacity:.35}),C_=fe("#b5533f"),P_=Qy("#3b3036",.5);var I_=(()=>{let n=new Bs([new ue(0,0),new ue(0,.3),new ue(.05,.61),new ue(.17,.88),new ue(.39,1.1),new ue(.65,1.13),new ue(.81,1.04)]),e=[1.02,.84,.66,.48,.29,.15,.065],t=12,i=18,s=[],r=[];for(let h=0;h<=t;h++){let u=h/t,f=n.getPoint(u),d=n.getTangent(u),g=u*(e.length-1),y=Math.min(Math.floor(g),e.length-2),m=ft.lerp(e[y],e[y+1],g-y);for(let p=0;p<i;p++){let _=p/i*Math.PI*2,x=m*Math.cos(_);if(s.push(f.x+d.y*x,f.y-d.x*x,m*Math.sin(_)),h<t){let S=h*i+p,I=h*i+(p+1)%i;r.push(S,S+i,I,I,S+i,I+i)}}}let o=(t+1)*i,a=o+1,c=n.getPoint(1);s.push(0,0,0,c.x,c.y,0);for(let h=0;h<i;h++){let u=(h+1)%i;r.push(o,h,u,a,t*i+u,t*i+h)}let l=new at;return l.setAttribute("position",new Ye(s,3)),l.setIndex(r),l.computeVertexNormals(),{cloth:l,tip:c}})();var L_=fe("#f5c234",{roughness:.35}),H_=fe("#f27a24",{roughness:.6,side:lt}),D_=fe("#eef3f6",{roughness:.25,metalness:.3}),U_=fe("#e2c98c",{roughness:.9,flatShading:!0}),N_=fe("#b99a5a",{roughness:.9}),O_=fe("#fbfbf8",{roughness:.7}),F_=fe("#ffffff",{roughness:.55,side:lt,emissive:"#6a6e72"}),B_=fe("#d9dde2",{roughness:.6}),z_=fe("#9aa3ad",{roughness:.4});var ex=new Ct({vertexColors:!0,roughness:.7,side:lt});function Wu(n){let e=[];n.traverse(t=>{t!==n&&!t.visible&&!t.userData.keep&&e.push(t)});for(let t of e)t.parent&&t.parent.remove(t)}function Xu(n){let e=[];n.traverse(t=>e.push(t));for(let t of e){let i=t.children.filter(a=>a.isMesh&&!a.isSprite&&!a.userData.noMerge&&!a.children.length&&a.material&&!Array.isArray(a.material)&&!a.material.map&&!a.material.transparent&&a.visible);if(i.length<2)continue;let s=[];for(let a of i){a.updateMatrix();let c=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let d of Object.keys(c.attributes))d!=="position"&&d!=="normal"&&c.deleteAttribute(d);c.applyMatrix4(a.matrix);let l=a.material.color,h=a.material.emissive||l,u=c.attributes.position.count,f=new Float32Array(u*3);for(let d=0;d<u;d++)f[d*3]=Math.min(1,l.r+h.r*.5),f[d*3+1]=Math.min(1,l.g+h.g*.5),f[d*3+2]=Math.min(1,l.b+h.b*.5);c.setAttribute("color",new kt(f,3)),s.push(c)}let r=Vu(s,!1);if(!r)continue;for(let a of i)t.remove(a);let o=new Xe(r,ex);o.castShadow=!0,o.receiveShadow=!0,t.add(o)}}var G_=new R(0,-1,0);function nl(n,e){let t=document.createElement("canvas");return t.width=t.height=n,e(t.getContext("2d"),n),new Ht(t)}var Qc=new Map;function Di(n){if(Qc.has(n))return Qc.get(n);let e=n==="linen",t=n==="sleeve",i=nl(96,(r,o)=>{r.fillStyle=e?"#e8e8e8":"#c2c2c2",r.fillRect(0,0,o,o);for(let a=0;a<o;a+=8)for(let c=0;c<o;c+=8){r.fillStyle=e?"#d1d1d1":"#909090";let l=(c+(a%16?4:0))%o;r.fillRect(l,a,4,5),r.fillStyle=e?"#fff":"#ddd",r.fillRect(l,a,4,2)}});i.wrapS=i.wrapT=sn,i.anisotropy=4,i.repeat.set(e?4:t?5:10,e?4:t?2:3);let s=new Ct({color:e?"#fff0d5":"#a34c59",map:i,bumpMap:i,bumpScale:e?65e-5:.0014,roughness:.95});return Qc.set(n,s),s}function Zu(){let n=nl(256,e=>{e.lineCap="round",e.lineJoin="round",e.strokeStyle="#f8ca6a",e.fillStyle="#eeb24e",e.lineWidth=8,e.beginPath(),e.ellipse(111,109,69,58,0,0,2*Math.PI),e.stroke();for(let t of[25,48])e.beginPath(),e.ellipse(111,109,t,58,0,0,2*Math.PI),e.stroke();e.beginPath(),e.arc(111,33,11,0,2*Math.PI),e.stroke();for(let[t,i,s,r]of[[87,45,48,9],[84,167,54,9],[101,178,20,8]])e.fillRect(t,i,s,r);for(let t=-2;t<=2;t++)e.beginPath(),e.moveTo(111+3*t,187),e.lineTo(111+8*t,225),e.stroke();e.beginPath();for(let t=0;t<8;t++){let i=t*Math.PI/4-Math.PI/2,s=t%2?8:23,r=201+Math.cos(i)*s,o=45+Math.sin(i)*s;t?e.lineTo(r,o):e.moveTo(r,o)}e.closePath(),e.fill(),e.fillStyle="#fff0a8";for(let t=0;t<35;t++){let i=t*Math.PI*2/35;e.fillRect(111+69*Math.cos(i),109+58*Math.sin(i),2,2)}});return n.colorSpace=ot,n}var tx=new tt(1,14,10),Gn=fe("#e9a94e",{roughness:.42,metalness:.28}),Ju=fe("#a62527",{roughness:.8}),Tr=fe("#fff2d9",{roughness:1}),qu=fe("#f4c5a5",{roughness:.92}),Yu=fe("#80543b"),el=fe("#39231c"),on=(n,e,t,i)=>Q(n,tx,e,t,[0,0,0],i),Hi=(n,e,t,i,s=Math.max(12,e.length*2))=>Q(n,new ut(new pt(e.map(r=>new R(...r))),s,t,6,!1),i);function nx(){let n=new Ce;on(n,Tr,[0,.032,0],[.049,.05,.036]),on(n,Tr,[0,.089,.005],[.064,.061,.048]),on(n,qu,[0,.085,.045],[.045,.042,.017]);for(let e of[-1,1]){let t=on(n,qu,[e*.057,.083,.01],[.025,.013,.018]);t.rotation.z=e*-.35,on(n,Tr,[e*.051,.111,.024],[.021,.024,.022]),on(n,el,[e*.016,.087,.059],[.0048,.0065,.003]),on(n,Tr,[e*.017-.001,.089,.062],[.0018,.0018,.001]),on(n,fe("#df8e82"),[e*.027,.079,.056],[.007,.004,.0025]),on(n,Yu,[e*.025,-.01,.012],[.014,.012,.015]),on(n,Yu,[e*.045,.025,.016],[.014,.016,.011]);let i=[];for(let s=0;s<=21;s++){let r=s/21,o=.35+r*Math.PI*1.68,a=.022*(1-.78*r);i.push([e*(.049+a*Math.cos(o)),.12+a*Math.sin(o),.019+r*.01])}Hi(n,i,.008,Gn)}for(let[e,t,i]of[[-.03,.13,.038],[-.01,.143,.029],[.012,.144,.029],[.033,.131,.038]])on(n,Tr,[e,t,i],[.018,.018,.016]);on(n,Ju,[0,.028,.015],[.046,.032,.03]),Hi(n,[[0,.005,.041],[0,.041,.046],[0,.054,.039]],.0018,Gn);for(let e of[.023,.039]){on(n,Gn,[0,e,.046],[.0055,.003,.0026]);for(let t of[-1,1]){let i=on(n,Gn,[t*.009,e,.045],[.006,.0028,.002]);i.rotation.z=.35*t}}return on(n,el,[0,.077,.061],[.0032,.0023,.002]),Hi(n,[[-.008,.072,.06],[-.004,.07,.061],[0,.075,.062],[.004,.07,.061],[.008,.072,.06]],.0014,el),n}function Ku(){let n=new Ce;n.name="\u7D05\u8863\u96D9\u7F8A\u9AEE\u7B8D";let e=s=>new R(.245*Math.cos(s),.038+.218*Math.sin(s),.074+.012*Math.sin(s)),t=Array.from({length:37},(s,r)=>e(-.2+r*(Math.PI+.4)/36).toArray());Hi(n,t,.015,Di("sleeve"));let i=[];for(let s of[-1,1]){let r=e(s<0?2.17:.97),o=new Ce;o.position.copy(r),o.userData.keep=1,n.add(o);let a=[];for(let u=0;u<=28;u++){let f=u/28,d=f*7*Math.PI;a.push([.011*Math.cos(d)+s*.027*f,.054*f,.011*Math.sin(d)])}Hi(o,a,.0031,Gn);let c=nx();c.position.set(s*.028,.071,0),o.add(c);let l=e(s<0?2.87:.27),h=Q(n,new Nt(.016,.016,.005,14),Gn,[l.x,l.y-.014,l.z+.018],[Math.PI/2,0,0]);Q(h,new Pt(.009,.009,.001,1,3e-4),Ju,[0,.003,0],[Math.PI/2,0,0]),i.push({pivot:o,s})}return n.userData.animate=(s,r)=>{i.forEach(({pivot:o,s:a})=>{o.rotation.z=-a*.19+Math.sin(s*(r?9:3.4)+a*.8)*(r?.14:.038),o.rotation.x=Math.sin(s*4+a)*.047})},n}function tl(n){let e=nl(96,(t,i)=>{let s=i/2;if(n==="halo"){let r=t.createRadialGradient(s,s,8,s,s,s);r.addColorStop(0,"rgba(255,201,111,.53)"),r.addColorStop(.42,"rgba(255,177,80,.29)"),r.addColorStop(1,"rgba(255,151,47,0)"),t.fillStyle=r,t.fillRect(0,0,i,i);return}if(t.fillStyle="#ffe5a0",n==="plum"){for(let r=0;r<5;r++){let o=r*Math.PI*2/5-Math.PI/2;t.beginPath(),t.ellipse(s+17*Math.cos(o),s+17*Math.sin(o),17,12,o,0,Math.PI*2),t.fill()}t.fillStyle="#cb7236",t.beginPath(),t.arc(s,s,8,0,Math.PI*2),t.fill()}else{t.beginPath();for(let r=0;r<8;r++){let o=r*Math.PI/4,a=r%2?7:34,c=s+Math.cos(o)*a,l=s+Math.sin(o)*a;r?t.lineTo(c,l):t.moveTo(c,l)}t.closePath(),t.fill()}});return e.colorSpace=ot,e}function ju(n,e){let t=new Ce;t.name="\u4E00\u822C\u6728\u661F\u5149\u5C3E",n.add(t);let i=23,s=(f,d,g)=>{let y=new at,m=new Float32Array((i+1)*6),p=[],_=[];for(let A=0;A<=i;A++)if(p.push(A/i,0,A/i,1),A<i){let C=A*2;_.push(C,C+2,C+1,C+2,C+3,C+1)}let x=new kt(m,3).setUsage(zc);y.setAttribute("position",x),y.setAttribute("uv",new Ye(p,2)),y.setIndex(_);let S=new An({side:lt,transparent:!0,depthWrite:!1,uniforms:{tint:{value:new it(f)}},vertexShader:"varying vec2 trailUV; void main(){trailUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 trailUV; uniform vec3 tint; void main(){
        float edge=1.-abs(2.*trailUV.y-1.);
        float alpha=pow(edge,1.5)*pow(1.-trailUV.x,1.45)*smoothstep(0.,.09,trailUV.x);
        gl_FragColor=vec4(tint,alpha);
        #include <colorspace_fragment>
      }`}),I=new Xe(y,S);return I.frustumCulled=!1,t.add(I),{attribute:x,offset:d,width:g}},r=[s("#ffe3a0",.003,.014),s("#df6948",-.013,.019)],o=(f,d=t)=>{let g=new $i(new Ai({map:f,transparent:!0,depthWrite:!1,toneMapped:!1}));return d.add(g),g},a=o(tl("halo"),e);a.scale.setScalar(.29);let c=tl("star"),l=[o(c),o(c),o(c)],h=o(tl("plum")),u=Array.from({length:5},()=>o(c));return{root:t,halo:a,tick(f,d,g){for(let{attribute:I,offset:A,width:C}of r){for(let X=0;X<=i;X++){let b=X/i,T=f-.84*b,[G,Z,pe]=g(T,d-.35*b),U=C*(1-.87*b);I.setXYZ(X*2,G+Math.cos(T)*U,Z+A+U*.4,pe+Math.sin(T)*U),I.setXYZ(X*2+1,G-Math.cos(T)*U,Z+A-U*.4,pe-Math.sin(T)*U)}I.needsUpdate=!0}l.forEach((I,A)=>{let[C,X,b]=g(f-.22-A*.22,d-.13*A);I.position.set(C,X+.039*Math.sin(d*3+A),b),I.scale.setScalar(.026-.004*A),I.material.opacity=.4+.22*Math.sin(d*4+A*1.8)});let y=(d+1.1)%6.8,m=y<.83;h.visible=m;for(let I of u)I.visible=m;if(!m)return;let[p,_,x]=g(f-.47,d-.22),S=Math.sin(Math.PI*y/.83);h.position.set(p,_+.052+y*.033,x),h.scale.setScalar(.051+y*.026),h.material.opacity=.87*S,u.forEach((I,A)=>{let C=A*Math.PI*2/5,X=.026+y*.082;I.position.set(p+X*Math.cos(C),_+.053+X*Math.sin(C),x+.012),I.scale.setScalar(.013),I.material.opacity=.52*S})}}}function $u({suspension:n=!0}={}){let e=new Ce;e.name="\u6728\u661F\u4E0B\u7684\u5C0F\u7D05\u71C8\u7C60",e.position.y=-.066;let t=new Ce;e.add(t);let i=fe("#e84229",{roughness:.62,emissive:"#9c2412",emissiveIntensity:.32});n&&Hi(e,[[0,0,0],[0,-.011,0],[0,-.025,0]],.0021,Gn),t.position.y=-.024,on(t,i,[0,-.028,0],[.029,.025,.029]);for(let s of[-.008,-.048])Q(t,new Nt(.015,.015,.006,16),Gn,[0,s,0]);for(let s=0;s<8;s++){let r=s*Math.PI/4,o=[];for(let a=0;a<=10;a++){let c=.21*Math.PI+a*.58*Math.PI/10,l=.0295*Math.sin(c);o.push([l*Math.cos(r),-.028+.025*Math.cos(c),l*Math.sin(r)])}Hi(t,o,.00135,Gn)}on(t,Gn,[0,-.054,0],[.006,.005,.006]);for(let s=0;s<5;s++){let r=s/5*Math.PI*2;Hi(t,[[.003*Math.cos(r),-.055,.003*Math.sin(r)],[.005*Math.cos(r),-.067,.005*Math.sin(r)]],.0012,Gn)}return e}var ss=fe("#f4ca72",{metalness:.25,roughness:.4,emissive:"#ffb844",emissiveIntensity:1.15}),Qu=fe("#553420",{roughness:.85});function Sr(n,e,t,i=ss,s=!1){let r=new pt(e.map(o=>new R(...o)),s);return Q(n,new ut(r,Math.max(16,e.length*3),t,6,s),i)}function ix(n,e,t,i){let s={2:[[-.018,.048],[-.016,.062],[0,.068],[.017,.058],[.016,.041],[-.018,.003],[.02,.003]],7:[[-.02,.066],[.022,.066],[.011,.045],[-.011,0]]};if(e===0){let r=Array.from({length:24},(o,a)=>{let c=a*Math.PI/12;return[t+.02*Math.cos(c),i+.034+.034*Math.sin(c),.088]});Sr(n,r,.0048,ss,!0)}else Sr(n,s[e].map(([r,o])=>[t+r,i+o,.088]),.0048);Sr(n,[[t,i-.003,.085],[t,i-.022,.08]],.0024)}function qo(){let n=new Ce;n.name="2027\u91D1\u661F\u9234\u943A\u9AEE\u7B8D";let e=Di("sleeve").clone();e.color.set("#963b4a");let t=l=>[.247*Math.cos(l),.035+.225*Math.sin(l),.074];Sr(n,Array.from({length:43},(l,h)=>t(-.18+h*(Math.PI+.36)/42)),.013,e);let i=[];for(let l of[-1,1]){let h=l<0?2.23:.91,u=t(h),f=new Ce;f.position.set(...u),f.userData.keep=1,n.add(f);let d=Array.from({length:37},(m,p)=>{let _=p/36,x=_*Math.PI*8;return[l*.027*_+.009*Math.cos(x),_*.055,.009*Math.sin(x)]});Sr(f,d,.0025);let g=new Mt;for(let m=0;m<10;m++){let p=m*Math.PI/5+Math.PI/2,_=m%2?.021:.045,x=Math.cos(p)*_,S=Math.sin(p)*_;m?g.lineTo(x,S):g.moveTo(x,S)}g.closePath(),Q(f,new Kt(g,{depth:.009,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:1,steps:1}),ss,[l*.027,.099,-.003]),i.push({pivot:f,side:l});let y=new Ce;y.position.set(...t(l<0?2.91:.23)),n.add(y),Q(y,new _t(.007,.002,5,12),ss,[0,-.017,.009]),Q(y,new tt(.017,16,10),ss,[0,-.04,.009],[0,0,0],[1,1.08,1]),Q(y,new _t(.017,.002,5,16),ss,[0,-.044,.009],[Math.PI/2,0,0]),Q(y,new rn(.0025,.012,.001),Qu,[0,-.047,.0255]),Q(y,new tt(.0036,8,6),Qu,[0,-.042,.0255])}[2,0,2,7].forEach((l,h)=>ix(n,l,-.086+h*.057,.277-Math.abs(h-1.5)*.005)),n.traverse(l=>{l.isMesh&&l.material===ss&&(l.userData.noMerge=1)});let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d"),o=r.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(255,212,116,.33)"),o.addColorStop(.38,"rgba(255,190,69,.13)"),o.addColorStop(1,"rgba(255,176,47,0)"),r.fillStyle=o,r.fillRect(0,0,64,64);let a=new Ht(s),c=new bt({map:a,transparent:!0,depthWrite:!1,toneMapped:!1,side:lt});for(let{pivot:l,side:h}of i)Q(l,new mn(.145,.145),c,[h*.027,.099,-.013]);for(let l=0;l<4;l++)Q(n,new mn(.09,.11),c,[-.086+l*.057,.307,.072]);return n.userData.animate=(l,h)=>{for(let{pivot:u,side:f}of i)u.rotation.z=-f*.17+Math.sin(l*(h?8:3)+f)*(h?.11:.035),u.rotation.x=Math.sin(l*3.2+f)*.032},n}function Yo(n=new Date){let e=di(n);if(e==="newyear")return!0;if(e!=="xmas")return!1;if((typeof location>"u"?null:new URLSearchParams(location.search))?.get("countdown")==="2027")return!0;let i=n.getFullYear(),s=n.getMonth(),r=n.getDate();return i===2026&&s===11&&r>=26||i===2027&&s===0&&r===1}var sl=.56;function Jo(n,e,t,i=sl){Wu(n),Xu(n);let s=new Ce,r=new Ce;r.scale.setScalar(i),r.add(n),s.add(r);let o=t*i,a=new Xe(new rn(o*.55,o,o*.55),new bt({visible:!1}));return a.position.y=o/2,s.add(a),{obj:s,hit:a,h:o,...e}}var tf=n=>n[Math.floor(Math.random()*n.length)];var sx={clap:2.6,handshake:1.5,proud:4,pray:4,pat:6,nyGive:14,nyGet:14},rx=new Set(["clap","handshake","proud","crouch","pray","waitdoor","dance","pat","nyGive","nyGet"]),ef=new Set(["chat","icecream","gingerbread","tea"]),Zo=n=>n*n*(3-2*n),Yn=ft.clamp;function Ko(n,e,t){let i=new Map;function s(r){if(!r.isMesh||r.material.map||r.material.transparent)return;r.userData.noMerge=1;let o=r.material;if(!i.has(o)){let a=o.color.clone().add((o.emissive??o.color).clone().multiplyScalar(.5));a.r=Math.min(1,a.r),a.g=Math.min(1,a.g),a.b=Math.min(1,a.b),i.set(o,fe(a,{roughness:.7,side:lt}))}r.material=i.get(o)}for(let r of n)for(let o of r.children)(o.position.y<-.19||o.geometry?.type==="CapsuleGeometry")&&s(o);for(let r of e)for(let o of r.children)o.position.y<=-.149&&s(o);t&&s(t)}var Ws={};var il=(n,e,t)=>ft.smoothstep(n,e,e+t);function jo(n,{body:e,head:t,arms:i,legs:s,skin:r,avery:o,expressions:a,face:c,radius:l,dress:h,headwear:u}){Ws[o?"avery":"mayor"]=n,n.bowBody=e;let f=[],d=()=>o&&Ws.mayor&&Ws.mayor.nyTime!=null?Ws.mayor.nyTime:n.nyTime||0,g=null;function y($,k,Te){let ce=(Y,ne)=>il($,Y,ne),v=(Y,ne)=>Math.sin(Math.PI*ce(Y,ne)),E=v(7.23,.77),w=o?Te:n,L=o?n:Te,F=w.obj.getWorldPosition(_(0,0,0)),j=L.obj.getWorldPosition(_(0,0,0)),le=j.clone().sub(F).setY(0);if(le.lengthSq()<1e-6)return;le.normalize();let xe=_(-le.z,0,le.x),ge=(Y,ne,ae)=>le.clone().multiplyScalar(Y).add(_(0,ne,0)).addScaledVector(xe,ae),Me=F.clone().add(j).multiplyScalar(.5).add(_(0,.233,0)).addScaledVector(xe,.02),Re=o?{h:.8,k:ce(1.23,.48)-ce(3.22,.54),n:v(1.77,1.02)+E,drop:ce(3.03,.56)}:{h:1,k:ce(1.84,.55)-ce(3.65,.36),n:v(2.47,.94)+.42*v(7.46,.62),drop:ce(3.46,.54)};if(e.rotation.x+=.19*Re.n*k,o&&(n.nyYaw=2.61*ce(8.19,.94)*k),Re.k>0)for(let Y of[-1,1]){let ne=_(Y*(.013+.069*Re.drop)*Re.h,(.249+.012*Y-.072*Re.drop)*Re.h,(.115+.013*Re.n)*Re.h);f.push([Y,n.obj.localToWorld(ne),Re.k*k])}let ee=ce(4.17,.97)-ce(6.02,.51),Ue=ce(4.59,.8)-ce(8.04,.61),P=ce(4.65,.65)-ce(6.35,.76);for(let Y of[-1,1])!o&&ee>0&&f.push([Y,Me.clone().add(ge(-.025,.017-.101*ce(5.78,.58),-Y*(.038+.049*ce(5.78,.54)))),ee*k]),o&&Ue>0&&f.push([Y,n.obj.localToWorld(_(Y*.034,.193-.009*E,.092+.021*E)).lerp(Me.clone().add(ge(.024,-.018,Y*.036)),P),Ue*k]);if(!o){if(!g){let Ie=fe("#e6b64d"),Ge=new Ce,Je=new Xe(new Pt(.069,.103,.012,2,.005),fe("#cc3023"));Je.position.y=-.052,Ge.add(Je);let Qe=new Xe(new tt(.018,10,8),Ie);Qe.position.set(0,.008,.008),Qe.scale.z=.2,Ge.add(Qe);let Se=new Xe(new Pt(.06,.005,.004,2,.001),Ie);Se.position.set(0,.033,.008),Ge.add(Se),Ge.traverse(D=>{D.userData.noMerge=1,D.userData.keep=1,D.castShadow=!1}),g=Ge}let Y=n.obj.parent;Y&&g.parent!==Y&&Y.add(g);let ne=Ie=>Ie.obj.getObjectByName("VIP palm +X").getWorldPosition(_(0,0,0)).lerp(Ie.obj.getObjectByName("VIP palm -X").getWorldPosition(_(0,0,0)),.5),ae=ne(w).add(ge(.024,-.012,0)).lerp(ne(L).add(ge(-.018,.018,0)),ce(5.35,.35));Y&&g.position.copy(Y.worldToLocal(ae)),g.rotation.set(0,.88-1.69*ce(5.19,.76)+Math.atan2(le.x,le.z)-Math.PI/2-(Y?Y.rotation.y:0),-.11+.22*E),g.scale.setScalar(Math.max(.001,.86*(ce(4.24,.41)-ce(8.01,.28)))),g.visible=$>4.24&&$<8.19}}let m=n.anim,p=new R(0,-1,0),_=($,k,Te)=>new R($,k,Te),x=i.map(($,k)=>{let Te=o?-.215:-.222,ce=new Ce;ce.name=k===0?"VIP palm +X":"VIP palm -X",ce.position.y=Te;let v=$.children.filter(F=>F.position.y<-.19);$.add(ce);for(let F of v)F.position.y-=Te,ce.add(F);let E=$.children.find(F=>F.geometry?.type==="CapsuleGeometry"),w=E?.position.y,L=Q($,new Pn(o?.032:.028,.064,4,12),E?.material??r);return L.visible=!1,{arm:$,palm:ce,handY:Te,upper:E,restY:w,forearm:L,side:k===0?1:-1}}),S=s.map($=>$.position.clone()),I=new R(0,0,1),A=_(0,S[0].y,0),C=new Yt,X=s.map($=>{let k=new Ce;k.position.y=-.12;let Te=$.children.filter(ce=>ce.position.y<=-.149);if($.add(k),o){let ce=new Xe(new Pn(.039,.037,3,12),r);ce.position.y=-.0185,ce.userData.noMerge=!0,k.add(ce)}for(let ce of Te)ce.position.y+=.12,k.add(ce);return k}),b=X.map($=>{let k=new Ce;k.position.y=-.083;for(let Te of[...$.children])Te.position.y>-.073||(Te.position.y+=.083,k.add(Te));return $.add(k),k}),T=new Ce;x[1].palm.add(T),Q(T,new Ii(.038,.096,14),fe("#bb8268"),[0,.012,.038],[0,0,Math.PI]),Q(T,new tt(.043,16,12),fe("#ebafbc"),[0,.071,.038]),T.scale.setScalar(o?.83:1),T.visible=!1;let G=new Ce;x[1].palm.add(G),n.dogPalm=G,n.dogEyePoint=new R;let Z=new R,pe=0,U=0,z=0,W=new Ce;x[1].palm.add(W),W.position.set(0,0,.04);let se=fe("#b97945"),re=fe("#fff3da");Q(W,new tt(.038,8,6),se,[0,0,0]);for(let $ of[-.032,.032])Q(W,new tt(.014,6,5),se,[$,-.041,0]);for(let $ of[-.035,.035])Q(W,new tt(.014,6,5),se,[$,.032,0]);Q(W,new tt(.019,8,6),se,[0,.052,0]);for(let $ of[-.008,.008])Q(W,new tt(.003,5,4),re,[$,.056,.018]);W.visible=!1;let ie=new Ce;x[1].palm.add(ie),Q(ie,new Nt(.028,.021,.038,12),fe("#fff0da"),[0,.014,.037]),Q(ie,new Nt(.024,.024,.004,12),fe("#967346"),[0,.034,.037]),ie.visible=!1;let ye=new Map,de,we,te=0,me=!1;function Pe(){we&&(we.visible=!1,we===de&&u&&(u.visible=me))}n.receiveVisitSouvenir=$=>{if(Pe(),$==="antlers")de||(de=zu(l*(o?1.24:1.16)),t.add(de)),me=u?.visible??!1,u&&(u.visible=!1),we=de;else{if(!ye.has($)){let k=$c($,o?1.03:1.13);G.add(k),ye.set($,k)}we=ye.get($)}return we.visible=!0,te=36,!0};let Be=0,be,qe=0,ke=0,Fe,Ve=0,H=0,ve=0;function oe($,k,Te,ce=!1){let{arm:v,palm:E,handY:w,upper:L,restY:F,forearm:j,side:le}=$;if(E.position.set(0,w,0),E.quaternion.identity(),L&&(L.position.y=F,L.scale.y=1),j.visible=!!(k&&Te>.001),!j.visible)return;let ge=E.position.clone().applyQuaternion(v.quaternion).add(v.position).lerp(k,Te),Me;if(ce){let ne=o?.112:.115,ae=-w-ne,Ie=ge.clone().sub(v.position),Ge=Yn(Ie.length(),.097,ne+ae-2e-4-.005*Te),Je=Ie.normalize();ge.copy(v.position).addScaledVector(Je,Ge);let Qe=ft.smoothstep(-Je.z,0,.75),Se=_(le*(.42+.84*Qe),-Je.z,Je.y);Se.addScaledVector(Je,-Se.dot(Je)).normalize();let D=(ne**2-ae**2+Ge**2)/(2*Ge),J=Math.sqrt(Math.max(0,ne**2-D**2));Me=v.position.clone().addScaledVector(Je,D).addScaledVector(Se,J)}else Me=v.position.clone().lerp(ge,.43),Me.x+=le*.08*Te,Me.y-=.075*Te,Me.z+=.04*Te;let Re=Me.clone().sub(v.position);v.quaternion.setFromUnitVectors(p,Re.clone().normalize());let ee=v.quaternion.clone().invert(),Ue=ge.sub(v.position).applyQuaternion(ee),P=Re.applyQuaternion(ee),Y=Ue.clone().sub(P);L&&(L.position.y=ft.lerp(F,-Re.length()/2,ce?1:Te),L.scale.y=ft.lerp(1,Re.length()/.17,ce?1:Te)),j.position.copy(P).addScaledVector(Y,.5),j.quaternion.setFromUnitVectors(p,Y.clone().normalize()),j.scale.y=Y.length()/.12,E.position.copy(Ue),E.quaternion.copy(ee)}n.r={body:e,legs:s,knees:X,ankles:b,head:t,rigs:x,poseHand:oe,dress:h,skin:r},n.canHoldHand=$=>$>0||!(te>0&&we!==de),n.holdHand=($,k,Te)=>{oe(x[$>0?0:1],e.worldToLocal(k.clone()),Te,!0)},n.sitDrop=.125,n.sitK=0,n.anim=($,k)=>{!o&&n.nyTime!=null&&il(n.nyTime,7.84,.5)-il(n.nyTime,8.6,.4)>.35&&(k={...k,wave:!0});let Te=k.act??(k.cheer?"clap":void 0),v=(rx.has(Te)||ef.has(Te))&&(o?!["handshake","proud","nyGive"].includes(Te):!["waitdoor","nyGet"].includes(Te))&&!k.walk&&(!k.sit&&Be===0||ef.has(Te))?Te:void 0;v!==Fe&&(Fe=void 0),!be&&v&&v!==Fe&&(be=v,Fe=v,qe=0),be&&(qe+=$);let E=sx[be]??1/0,w=v===be&&!!be&&qe<E;ke=Yn(ke+(w?$:-$)/.45,0,1);let L=Zo(ke);!w&&ke===0&&(be=void 0);let F=Math.min(qe,E);if(W.visible=be==="gingerbread"&&L>.05,ie.visible=be==="tea"&&L>.05,W.visible){let J=qe%5.2;W.scale.setScalar(ft.smoothstep(J,0,.4)-ft.smoothstep(J,2.1,3.05))}let j=be==="chat",le=k.cover&&!j,xe=le?"laugh":w?{clap:"laugh",handshake:"smile",proud:"smile",crouch:"laugh",pat:"laugh",pray:"calm",chat:"smile",dance:"smile",nyGive:"smile",nyGet:d()>5.83?"laugh":"smile"}[be]:void 0,ge=n.dogGesture?.food&&Te==="pat"&&!k.walk,Me=k.dogPlay&&!k.walk;z=Me?z+$:0;let Re=(z+(o?0:.23))%5.7,ee=Me&&!ge&&(Re>.58&&Re<1.34||Re>4.64&&Re<5.25);if(a.tick($,k.wave,Me?ee?"smile":"normal":k.face,xe),m($,k),Me&&(e.position.y=0,e.rotation.z=0),e.position.x=0,e.rotation.x=e.rotation.y=t.rotation.x=0,s.forEach((J,he)=>{J.position.copy(S[he]),J.rotation.y=J.rotation.z=0}),Be=Yn(Be+(k.sit?$:-$)/.9,0,1),n.sitK=Zo(Be),n.sitK>0){for(let J of s)J.rotation.x=ft.lerp(J.rotation.x,-1.48,n.sitK);e.position.y+=.115*n.sitK;for(let J of i)J.rotation.x-=.35*n.sitK}let Ue=0;if(!!(k.look&&["chat","handshake","crouch","waitdoor","pat"].includes(be))){let J=n.obj.getWorldPosition(_(0,0,0)),he=n.obj.getWorldQuaternion(new Yt).invert(),ze=_(k.look.x-J.x,0,k.look.z-J.z).applyQuaternion(he);Ue=Yn(Math.atan2(ze.x,ze.z),-.9,.9)}ve=ft.damp(ve,Ue,7,$),e.rotation.y=ve*.24*L,t.rotation.y+=ve*.7*L;let Y,ne;Ve=Yn(Ve+(le?$:-$)/.45,0,1),H=Yn(H+(k.talk?$:-$)/.45,0,1);let ae=L,Ie=o?.45:.46;for(let J of X)J.rotation.x=0;switch(h&&(h.morphTargetInfluences[0]=be==="crouch"||be==="pat"?L:0),f=[],o&&be!=="nyGet"&&(n.nyYaw=0),be!=="nyGive"&&(n.nyTime=null,g&&(g.visible=!1)),be){case"clap":{let J=.036+.065*(.5+.5*Math.cos(F*Math.PI*4));Y=_(J,Ie,.207),ne=_(-J,Ie,.207);break}case"handshake":{let J=Math.sin(F*Math.PI*4/1.5);i[1].rotation.x-=L*(1.05+.14*J),i[1].rotation.z+=L*.16;break}case"proud":Y=_(.163,.348,.048),ne=_(-.163,.348,.048),t.rotation.x=-.14*L;break;case"icecream":ne=_(o?-.16:-.178,.345+.063*(.5+.5*Math.sin(F*1.5)),.143);break;case"crouch":e.position.y-=.068*L;for(let J of s)J.rotation.x-=.77*L;for(let J of X)J.rotation.x=1.55*L;t.rotation.x=.18*L,Y=_(.122,.294,.155),ne=_(-.122,.294,.155);break;case"pat":{e.position.y-=.068*L;for(let J of s)J.rotation.x-=.77*L;for(let J of X)J.rotation.x=1.55*L;t.rotation.x=.26*L,Y=_(.122,.294,.155),ne=_(-.07,.25+.03*(.5+.5*Math.sin(F*6)),.27);break}case"tea":{let J=ft.smoothstep(F%5.4,1,1.8)-ft.smoothstep(F%5.4,2.9,3.7);ne=_(-.13+.07*J,.3+.23*J,.12+.062*J),t.rotation.x=.32*L*J,ie.rotation.x=.19*J;break}case"gingerbread":{let J=qe%5.2,he=ft.smoothstep(J,1.05,1.95)-ft.smoothstep(J,3.1,4);ne=_(-.13+.07*he,.3+.225*he,.12+.065*he),t.rotation.x=.33*L*he;break}case"nyGive":case"nyGet":{let J=o?Ws.mayor:Ws.avery;o||(n.nyTime=F),J&&y(o?d():F,L,J);break}case"pray":{Y=_(.035,Ie+.044,.175),ne=_(-.035,Ie+.044,.175),t.rotation.x=.27*L*(.5-.5*Math.cos(F*Math.PI*1.5));break}case"waitdoor":{let J=.5-.5*Math.cos(F*.68);t.rotation.y+=L*(.42*Math.sin(F*1.6)*(1-J)+ve*.25*J);break}case"chat":e.rotation.z+=.026*L*Math.sin(F*2+(o?Math.PI:0)),t.rotation.z-=ve*.15*L*(1-H),t.rotation.x=L*(.045+.028*H)*Math.sin(F*2.6);break;case"dance":{let J=F*2.55+(o?.34:0),he=L*.23*Math.sin(J),ze=e.rotation.z;e.position.add(A.clone().sub(A.clone().applyAxisAngle(I,he)).applyAxisAngle(I,ze)),e.rotation.z+=he,C.setFromAxisAngle(I,-he);for(let ct of s)ct.position.sub(A).applyQuaternion(C).add(A),ct.quaternion.premultiply(C);t.rotation.z-=he*.34;let Ne=Math.cos(J);i[0].rotation.z+=L*(.25+.17*Ne),i[1].rotation.z-=L*(.25-.17*Ne),i[0].rotation.x-=L*(.16+.2*Ne),i[1].rotation.x-=L*(.16-.2*Ne);break}}let Ge=Zo(Ve);if(Ge>0){t.rotation.x+=Ge*.17,t.rotation.z-=Ge*.07;let J=c.localToWorld(_(-l*.6,-l*.69,l*.78));ne=e.worldToLocal(J),ae=Ge}if(te>0&&(te-=$,te<=0&&Pe()),te>0&&we!==de||k.balloonReach>0){let J=k.balloonReach||0;ne=_(o?-.147:-.157,.24+.045*J,.105+.085*J),ae=1}let Je=n.dogGesture;if(Je&&Te==="pat"&&!k.walk){let{age:J,food:he,reach:ze}=Je,Ne=(At,Tt)=>Zo(Yn((J-At)/(Tt-At),0,1)),ct=Ne(.12,.58)-Ne(.6,.96),gt=he?Ne(.18,.94)-Ne(1.25,1.88):Ne(.58,.91)-Ne(.99,1.43);if(ae=Math.max(ze,Ne(0,.27)*(1-Ne(he?1.45:1.05,he?1.94:1.48))),ae>0){let At=_(-.13+.09*(gt+ze),.31+(he?.21*gt:.3*ct+.12*gt)-.02*ze,.085+(he?.14:.145)*(gt+ze)-(he?0:.16*ct));ne=(ne||At).lerp(At,ae),ae=Math.max(L,ae)}else ae=L}let Qe=(be==="pat"||Te==="pat")&&(k.dogPlay||!!Je);if(e.position.z=0,Qe){let J=L*(.105+(ge?.085*Math.sin(Math.PI*Yn(Je.age/2.8,0,1)):0));e.rotation.x=J,e.position.z=-A.y*Math.sin(J),e.position.y+=A.y*(1-Math.cos(J));for(let he of s)he.rotation.x-=J;t.rotation.x-=J}for(let J of b)J.rotation.x=Qe?-.78*L:0;Qe&&(e.position.y+=.068*L-.12*(1-Math.cos(.77*L))-.083*(1-Math.cos(.78*L)));let Se=0,D=0;if(Me&&n.yardDogHead&&(n.yardDogHead.localToWorld(Z.set(0,.195,.208)),e.worldToLocal(Z).sub(t.position),Se=Yn(-Math.atan2(Z.y,Math.hypot(Z.x,Z.z))-.02,-.52,.56)-t.rotation.x,D=Yn(Math.atan2(Z.x,Z.z),-.76,.76)-t.rotation.y),pe=ft.damp(pe,Se,14,$),U=ft.damp(U,D,12,$),t.rotation.x+=pe,t.rotation.y+=U,Me?t.localToWorld(n.dogEyePoint.set(0,-.006,.22)):n.yardDogHead=null,be==="pat"&&k.patDog&&n.yardDogHead){let J=Math.sin((k.patAge-1.3)*5),he=n.yardDogHead.localToWorld(_(.055,.276+.015*J,.086+.025*J));ne=e.worldToLocal(he)}oe(x[0],Y,L,Qe),oe(x[1],ne,ae,Qe||be==="gingerbread"||be==="tea"||Ge>0);for(let[J,he,ze]of f)oe(x[J>0?0:1],e.worldToLocal(he.clone()),ze,!0);G.quaternion.copy(x[1].arm.quaternion).multiply(x[1].palm.quaternion).invert(),te>0&&we!==de&&(we.rotation.z=.12+Math.sin(k.ph||0)*.06),T.visible=Te==="icecream"&&be==="icecream"&&w}}function $o({originalMouth:n,P:e,HR:t,face:i,mInk:s,mouthPitch:r,lashes:o=!1}){let a={\u539F\u7248:n,\u5FAE\u7B11:n,\u9589\u773C:n};function c(y,m,p,_,x=.003){let S=e(y,m),I=new Yt().setFromUnitVectors(new R(0,0,1),S.clone().normalize());return new R(p,_,0).applyQuaternion(I).add(S).normalize().multiplyScalar(t+x)}function l(y,m,p,_,x){let S=p.map(b=>new ue(...b));S[0].distanceTo(S.at(-1))<1e-7&&S.pop();let I=Ki.triangulateShape(S,[]),A=[];for(let b of I){let U=function(z,W){let se=z/pe,re=W/pe;return c(y,m,T.x+(G.x-T.x)*se+(Z.x-T.x)*re,T.y+(G.y-T.y)*se+(Z.y-T.y)*re,x).toArray()},[T,G,Z]=b.map(z=>S[z]),pe=8;for(let z=0;z<pe;z++)for(let W=0;W<pe-z;W++)A.push(...U(z,W),...U(z+1,W),...U(z,W+1)),z+W<pe-1&&A.push(...U(z+1,W),...U(z+1,W+1),...U(z,W+1))}let C=new at;C.setAttribute("position",new Ye(A,3)),C.computeVertexNormals();let X=new Xe(C,new bt({color:_,side:lt}));return i.add(X),X}function h(y,m){let p=new Ce;i.add(p);let _=l(0,r,y,"#793b2c",.004);if(p.add(_),m){let x=l(0,r,m,"#e77e68",.005);p.add(x)}return p}let u=new Mt;u.moveTo(-.042,-.018),u.quadraticCurveTo(0,-.032,.042,-.018),u.bezierCurveTo(.039,-.052,.022,-.072,0,-.073),u.bezierCurveTo(-.022,-.072,-.039,-.052,-.042,-.018),u.closePath();let f=new Mt;f.moveTo(-.025,-.057),f.quadraticCurveTo(0,-.043,.025,-.057),f.quadraticCurveTo(.015,-.07,0,-.07),f.quadraticCurveTo(-.015,-.07,-.025,-.057),f.closePath(),a.\u958B\u5FC3\u5927\u7B11=h(u.getPoints(24).map(y=>[y.x,y.y]),f.getPoints(24).map(y=>[y.x,y.y]));let d=[];for(let y of[-1,1]){let m=Array.from({length:25},(_,x)=>{let S=(x/24*2-1)*.023;return c(y*.33,-.03,S,.014*(1-(S/.023)**2)-.005,.006)}),p=new Xe(new ut(new pt(m),32,.0045,8,!1),s);if(i.add(p),d.push(p),o){let _=[c(y*.33,-.03,y*.021,-.004,.006),c(y*.33,-.03,y*.031,.003,.006),c(y*.33,-.03,y*.036,.009,.006)],x=new Xe(new ut(new pt(_),12,.003,8,!1),s);i.add(x),d.push(x)}}let g=[-1,1].map(y=>{let m=Array.from({length:17},(_,x)=>{let S=x/8-1;return c(y*.33,-.03,S*.024,.012*S*S-.009,.007)}),p=new Xe(new ut(new pt(m),20,.0038,6,!1),s);return i.add(p),p});return{mouths:a,smileEyes:d,calmEyes:g}}var rl={normal:"\u539F\u7248",smile:"\u5FAE\u7B11",laugh:"\u958B\u5FC3\u5927\u7B11",calm:"\u9589\u773C"};function Qo(n){let e="\u539F\u7248",t="\u539F\u7248",i=0;return n(e),{react(s,r=3){Object.values(rl).includes(s)&&(i=Math.max(0,r),t=e=s,n(e))},tick(s,r,o,a){i=Math.max(0,i-s);let c=rl[o]??rl[a]??(r?"\u958B\u5FC3\u5927\u7B11":i>0?t:"\u539F\u7248");c!==e&&(e=c,n(c))}}}var ox="#3e4c32",ea="#f1dfb7",ol=new Map;function al(n,e){if(!ol.has(n)){let t=document.createElement("canvas");t.width=t.height=256,e(t.getContext("2d"));let i=window.preTex(n==="\u725B\u4ED4\u8932\u7BA1"?"legs":"waist",t);i.colorSpace=ot,ol.set(n,i)}return ol.get(n)}function nf(n,e,t,i){n.save(),n.translate(e,t),n.strokeStyle=ea,n.lineWidth=Math.max(2,i*.15),n.lineCap="round",n.beginPath();for(let s=0;s<6;s++)n.moveTo(0,0),n.lineTo(0,-i),n.moveTo(-i*.28,-i*.69),n.lineTo(0,-i*.45),n.lineTo(i*.28,-i*.69),n.rotate(Math.PI/3);n.stroke(),n.restore()}function cl(n=!1){let e=al(n?"\u8896\u91DD\u7E54":"\u8863\u8EAB\u91DD\u7E54",t=>{t.fillStyle=ox,t.fillRect(0,0,256,256);let i=n?8:4;for(let s=0;s<256;s+=i){t.fillStyle=s%(i*4)===0?"#465338":"#34432d",t.fillRect(s,0,1,256),t.strokeStyle="rgba(201,216,169,.10)",t.lineWidth=1,t.beginPath();for(let r=0;r<256;r+=8)t.moveTo(s+1,r+2),t.lineTo(s+i*.5,r+6),t.lineTo(s+i-1,r+2);t.stroke()}if(n)for(let s of[32,96,160,224])t.save(),t.translate(s,85),t.scale(.38,1),nf(t,0,0,30),t.restore()});return fe("#ffffff",{map:e,roughness:.87})}function sf(){return al("\u8056\u8A95\u6A39\u8207\u96EA\u82B1",n=>{for(let[e,t]of[[29,12],[72,15],[128,20],[184,15],[227,12]])nf(n,e,47,t);n.fillStyle="#81613c",n.fillRect(117,191,22,25);for(let[e,t,i,s]of[[145,66,59,"#73874c"],[119,53,58,"#819653"],[96,41,53,"#92a462"]])n.fillStyle=s,n.beginPath(),n.moveTo(128,e),n.quadraticCurveTo(128-t*.4,e+i*.55,128-t,e+i*.86),n.quadraticCurveTo(128,e+i*1.18,128+t,e+i*.86),n.quadraticCurveTo(128+t*.4,e+i*.55,128,e),n.fill();n.fillStyle="#eac270",n.beginPath();for(let e=0;e<10;e++){let t=-Math.PI/2+e*Math.PI/5,i=e%2?7:15,s=128+Math.cos(t)*i,r=90+Math.sin(t)*i;e===0?n.moveTo(s,r):n.lineTo(s,r)}n.closePath(),n.fill();for(let[e,t,i]of[[119,126,"#b75649"],[145,142,ea],[126,162,ea],[96,183,ea],[153,178,"#a9473f"]])n.fillStyle=i,n.beginPath(),n.arc(e,t,6,0,Math.PI*2),n.fill()})}function ll(n=!1){let e=al(n?"\u725B\u4ED4\u8932\u7BA1":"\u725B\u4ED4\u8932\u8170",t=>{let i=t.createLinearGradient(0,0,256,0);for(let[s,r]of[[0,"#536e8b"],[.17,"#415d79"],[.25,"#304964"],[.5,"#425e7b"],[.75,"#304964"],[.83,"#415d79"],[1,"#536e8b"]])i.addColorStop(s,r);if(t.fillStyle=i,t.fillRect(0,0,256,256),n)for(let s of[0,256]){t.save(),t.translate(s,115),t.scale(1,1.55);let r=t.createRadialGradient(0,0,0,0,0,45);r.addColorStop(0,"rgba(153,182,205,.30)"),r.addColorStop(1,"rgba(153,182,205,0)"),t.fillStyle=r,t.fillRect(-45,-45,90,90),t.restore()}for(let[s,r]of[[0,"rgba(189,208,225,.16)"],[1,"rgba(15,33,58,.19)"]]){t.strokeStyle=r,t.lineWidth=1,t.beginPath();for(let o=-256+s;o<256;o+=4)t.moveTo(o,256),t.lineTo(o+256,0);t.stroke()}if(n){t.strokeStyle="rgba(32,47,62,.62)",t.lineWidth=3;for(let s of[64,192])t.beginPath(),t.moveTo(s,0),t.lineTo(s,256),t.stroke();t.strokeStyle="#be9b70",t.lineWidth=1.15,t.setLineDash([4,4]);for(let s of[62,66,190,194])t.beginPath(),t.moveTo(s,0),t.lineTo(s,256),t.stroke();t.setLineDash([])}});return fe("#ffffff",{map:e,roughness:.88})}function rf(n,e,t){let i=fe("#3c2b21",{roughness:.72}),s=fe("#684832",{roughness:.7}),r=fe("#76543b",{roughness:.68}),o=fe("#793d34",{roughness:.86}),c=Q(n,t([[0,-.191],[.042,-.191],[.045,-.177],[.048,-.154],[.05,-.132],[.052,-.113],[.055,-.092],[.06,-.066],[.064,-.04],[.066,-.012],[.064,.016],[0,.016]],28),e,[0,0,0],[0,0,0],[1,1,.9]);c.userData.noMerge=1;let l=c.geometry.attributes.position.array.slice(),h=Q(n,new Pt(.107,.025,.163,3,.01),i,[0,-.248,.026]);Q(n,new Pt(.103,.054,.151,4,.025),s,[0,-.224,.027]),Q(n,new Pt(.083,.085,.086,4,.023),s,[0,-.19,-.004]),Q(n,new Pt(.096,.038,.065,4,.017),r,[0,-.224,.067]);for(let[f,d,g]of[[0,-.179,.043],[1,-.189,.047],[2,-.197,.054]]){let y=f%2?.004:-.004,m=new ci(new R(-.025,d+.2+y,g),new R(.025,d+.2-y,g));Q(n,new ut(m,1,.0028,6),o,[0,-.2,0])}let u=0;return function(){let d=h.parent.parent===n?h.parent:h.parent.parent,g=d.quaternion.toArray().join(",");if(g===u)return;u=g;let{geometry:y}=c,m=y.attributes.position,p=d.position.y,_=new R;for(let x=0;x<l.length;x+=3){let S=l[x+1],I=l[x+2],A=S-p,C=1-ft.smoothstep(S,p-.025,p+.025);_.set(l[x],A,I*.9).applyQuaternion(d.quaternion),m.array[x]=l[x]+C*(_.x-l[x]),m.array[x+1]=S+C*(_.y-A),m.array[x+2]=I+C*(_.z/.9-I)}m.needsUpdate=!0,y.computeVertexNormals()}}var fl={shirt:"#849879",trim:"#f1e5ce"},wr;function of(){if(wr)return wr;let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.save(),e.translate(128,128),e.beginPath(),e.ellipse(0,0,99,94,0,0,Math.PI*2),e.clip(),e.rotate(-.15),e.fillStyle="#efc99b",e.fillRect(-130,-110,260,220);for(let[t,i,s]of[[-99,26,"#b77a51"],[-76,24,"#f1d6ac"],[-58,23,"#dc9c6b"],[-37,16,"#f7e2bc"],[-23,26,"#ad704d"],[-4,24,"#e9ba89"],[16,16,"#f6dcb2"],[32,25,"#ce8e64"],[57,20,"#f5d9ad"],[75,28,"#b77a51"]])e.fillStyle=s,e.beginPath(),e.moveTo(-120,t),e.bezierCurveTo(-62,t-13,60,t+10,120,t-2),e.lineTo(120,t+i-2),e.bezierCurveTo(60,t+i+10,-62,t+i-13,-120,t+i),e.closePath(),e.fill();for(let[t,i,s,r,o]of[[36,34,32,13,"#f9ddb5"],[39,34,24,10,"#bd6550"],[41,35,14,5,"#d68564"]])e.beginPath(),e.ellipse(t,i,s,r,.07,0,Math.PI*2),e.fillStyle=o,e.fill();return e.restore(),e.strokeStyle="#885638",e.lineWidth=3,e.beginPath(),e.ellipse(128,128,99,94,0,0,Math.PI*2),e.stroke(),wr=window.preTex("print",n),wr.colorSpace=ot,wr}var hl=new Map;function ul(n,e,t){let i=[n,e,t].join(":");if(hl.has(i))return hl.get(i);let s=document.createElement("canvas"),r=96;s.width=s.height=r;let o=s.getContext("2d");if(o.fillStyle="#f4f4f4",o.fillRect(0,0,r,r),n==="twill"){for(let c=-r;c<r;c+=8)o.strokeStyle="rgba(255,255,255,.58)",o.lineWidth=2,o.beginPath(),o.moveTo(c+1,r),o.lineTo(c+r+1,0),o.stroke(),o.strokeStyle="rgba(53,53,53,.14)",o.lineWidth=2,o.beginPath(),o.moveTo(c+4,r),o.lineTo(c+r+4,0),o.stroke();for(let c=2;c<r;c+=4)o.fillStyle="rgba(75,75,75,.09)",o.fillRect(c,0,1,r)}else for(let c=0;c<12;c++)for(let l=0;l<12;l++){let h=l*8,u=c*8,f=(c+l)%2===0;o.fillStyle="rgba(46,46,46,.09)",o.fillRect(h+(f?0:5),u+(f?5:0),f?8:2,f?2:8),o.fillStyle="rgba(255,255,255,.56)",o.fillRect(h+(f?0:2),u+(f?2:0),f?8:2,f?2:8),o.fillStyle="rgba(83,83,83,.07)",o.fillRect(h+6,u+6,1,1)}let a=window.preTex(n,s);return a.colorSpace=ot,a.wrapS=a.wrapT=sn,a.repeat.set(e,t),a.anisotropy=4,hl.set(i,a),a}function dl(n=!1){let e=n?ul("cotton",4,1.2):ul("cotton",11,3.4);return new Ct({color:fl.shirt,map:e,bumpMap:e,bumpScale:17e-5,roughness:.84})}function ta(n){let e=ul("twill",12,8);return new Ct({color:n,map:e,bumpMap:e,bumpScale:24e-5,roughness:.85,side:lt})}var pl=fe("#ae292f",{roughness:.88}),af=fe("#fff0d7",{roughness:.9}),ax=fe("#b78158",{roughness:.83}),cx=fe("#e7af96",{roughness:.86}),cf=fe("#986543",{roughness:.8}),lf=fe("#416d43",{roughness:.79,side:lt}),lx=fe("#bc3038",{roughness:.56}),hx=new tt(1,18,12);function na(n,e,t,i,s=0){return Q(n,hx,e,t,[0,0,s],i)}function hf(n,e,t,i,s,r=0){let o=new Ce;o.position.set(e,t,i),o.scale.setScalar(s),n.add(o);let a=new Mt;a.moveTo(0,0);for(let[l,h]of[[-.2,.15],[-.61,.28],[-.38,.41],[-.62,.63],[-.32,.69],[0,1],[.31,.69],[.59,.62],[.37,.43],[.56,.28],[.19,.15],[0,0]])a.lineTo(l,h);let c=new Kt(a,{depth:.045,bevelEnabled:!0,bevelThickness:.026,bevelSize:.024,bevelSegments:2});Q(o,c,lf,[0,0,0],[0,0,.56+r]),Q(o,c,lf,[0,0,0],[0,0,-.82+r],[.91,.87,1]);for(let[l,h]of[[-.16,.01],[.16,.09],[.02,-.2]])na(o,lx,[l,h,.13],[.16,.16,.13]);return o}function ux(){let n=new Ce;n.name="\u8056\u8A95\u8EDF\u5E3D";let e=[];for(let u=0;u<=44;u++){let f=u/44*Math.PI*2;e.push(new R(.207*Math.cos(f),.122+.012*Math.sin(f),.201*Math.sin(f)))}Q(n,new ut(new pt(e.slice(0,-1),!0),60,.026,12,!0),af);let t=[[[0,.124,0],.212,.205,0],[[0,.155,0],.222,.216,0],[[-.005,.201,.003],.216,.206,0],[[-.017,.246,.005],.198,.179,.08],[[-.046,.286,.008],.164,.148,.16],[[-.09,.313,.01],.119,.112,.38],[[-.145,.323,.013],.08,.078,.81],[[-.191,.314,.017],.054,.056,1.4],[[-.229,.285,.024],.038,.043,1.9],[[-.253,.25,.033],.025,.03,2.2],[[-.263,.218,.04],.012,.017,2.38]],i=new pt(t.map(([u])=>new R(...u)),!1,"catmullrom"),s=new pt(t.map(([,u,f,d])=>new R(u,f,d)),!1,"catmullrom"),r=[],o=[],a=40,c=35;for(let u=0;u<=c;u++){let f=u/c,d=i.getPoint(f),{x:g,y,z:m}=s.getPoint(f),p=new R(Math.cos(m),Math.sin(m),0);for(let _=0;_<a;_++){let x=_/a*Math.PI*2,S=d.clone().addScaledVector(p,g*Math.cos(x));if(S.z+=y*Math.sin(x),r.push(S.x,S.y,S.z),u===0)continue;let I=(u-1)*a+_,A=(u-1)*a+(_+1)%a;o.push(I,I+a,A,A,I+a,A+a)}}let l=new at;return l.setAttribute("position",new Ye(r,3)),l.setIndex(o),l.computeVertexNormals(),Q(n,l,pl),na(n,af,[-.269,.2,.044],[.043,.04,.04]),hf(n,.082,.17,.207,.087,-.17).rotation.set(-.54,.37,0),n}function fx(n,e){let t=new Mt;t.moveTo(.003,-.009),t.bezierCurveTo(.025,-.023,.069,-.012,.098,.012),t.bezierCurveTo(.125,.035,.132,.063,.137,.087),t.bezierCurveTo(.138,.094,.135,.097,.13,.096),t.bezierCurveTo(.108,.091,.083,.091,.054,.074),t.bezierCurveTo(.026,.058,.009,.033,.001,.014),t.bezierCurveTo(-.004,.004,-.003,-.005,.003,-.009);let i=t.getSpacedPoints(32).slice(0,-1),s=new ue(.066,.035),r=[[0,-.025],[.65,-.023],[.93,-.011],[1,0],[.91,.01],[.76,.013],[.64,.009],[.38,.001],[0,-.002]],o=[],a=[],c=new at,l=i.length;for(let[u,[f,d]]of r.entries())for(let[g,y]of i.entries()){let m=ft.lerp(s.x,y.x,f),p=ft.lerp(s.y,y.y,f);if(o.push(e*(.199+m),.133+p,.064+d-.16*m+.15*p),u===0)continue;let _=(u-1)*l+g,x=(u-1)*l+(g+1)%l;e>0?a.push(_,x,_+l,x,x+l,_+l):a.push(_,_+l,x,x,_+l,x+l)}let h=5*l*6;c.addGroup(0,h,0),c.addGroup(h,a.length-h,1),c.setAttribute("position",new Ye(o,3)),c.setIndex(a),c.computeVertexNormals(),Q(n,c,[ax,cx])}function dx(){let n=new Ce;n.name="\u8056\u8A95\u9E8B\u9E7F\u9AEE\u7B8D";let e=new _t(.253,.013,9,44,Math.PI*1.04);Q(n,e,pl,[0,.005,.045],[0,0,-.02]);let t=(i,s,r)=>{let o=new pt(s.map(([h,u,f])=>new R(i*h,u,f)));Q(n,new ut(o,9,r,7,!1),cf);let[a,c,l]=s.at(-1);na(n,cf,[i*a,c,l],[r,r,r])};for(let i of[-1,1])fx(n,i),t(i,[[.145,.188,.042],[.165,.235,.033],[.177,.287,.016],[.17,.34,.005]],.018),t(i,[[.167,.248,.029],[.207,.264,.025],[.225,.292,.022]],.014),t(i,[[.176,.282,.017],[.145,.301,.025],[.137,.327,.027]],.012),hf(n,i*.16,.18,.068,.054,i*.3),na(n,pl,[i*.157,.174,.089],[.026,.009,.009],i*.31);return n}function ia(n){return n==="reindeer"?dx():ux()}function Rr(n,e,t=new Date){let i=typeof location>"u"?null:new URLSearchParams(location.search).get(n);if(e.includes(i))return i;let s=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5;return e[(s%e.length+e.length)%e.length]}var px=fl;function uf({countdown:n=Yo(),newYear:e=["cny","lantern"].includes(di()),christmas:t=n||di()==="xmas",christmasHat:i=Rr("mayorHat",["santa","reindeer"])}={}){let s=fe("#f6c9ab",{roughness:.82}),r=e?Di("pique"):t?cl():dl(),o=fe(e?"#773d48":t?"#39482f":px.trim,{roughness:.55}),a=ll(),c=fe("#25212a",{roughness:.48}),l=fe("#a8523f"),h=new Ce,u=new Ce;h.add(u);let f=e?Di("sleeve"):t?cl(!0):dl(!0),d=ll(!0),g=(q,K=36)=>new li(q.map(([_e,De])=>new ue(_e,De)),K),y=[[.29,.126],[.32,.136],[.45,.13],[.5,.106],[.525,.06]],m=q=>{for(let K=1;K<y.length;K++){let[_e,De]=y[K];if(q<=_e){let[Oe,st]=y[K-1];return ft.lerp(st,De,(q-Oe)/(_e-Oe))}}return y.at(-1)[1]},p=g([[0,.29],...y.map(([q,K])=>[K,q]),[0,.525]]);if(e||!t){let{position:q,uv:K}=p.attributes;for(let _e=0;_e<K.count;_e++)K.setY(_e,(q.getY(_e)-.29)/.235)}Q(u,p,r,[0,0,0],[0,0,0],[1,1,.8]),Q(u,g([[0,.215],[.086,.216],[.113,.225],[.132,.25],[.136,.3],[0,.3]]),a,[0,0,0],[0,0,0],[1,1,.8]),t&&Q(u,g([[.125,.291],[.132,.294],[.134,.306],[.131,.313]]),o,[0,0,0],[0,0,0],[1,1,.8]),Q(u,new Nt(.043,.048,.06,16),s,[0,.535,0]),Q(u,new _t(.054,.009,8,28),o,[0,.521,0],[Math.PI/2,0,0],[1,.85,1]);{let q=e?Zu():t?sf():of();q.anisotropy=4;let K=new Ct({map:q,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-4}),_e=24,De=e?.101:t?.215:.17,Oe=e?.092:t?.198:.17,st=e?.406:t?.41:.418,ht=[],We=[],Ke=[];for(let O=0;O<=_e;O++)for(let N=0;N<=_e;N++){let B=N/_e,V=O/_e,Ee=(B-.5)*De+(e?.065:0),Ae=st+(V-.5)*Oe,He=m(Ae)+.003;ht.push(Ee,Ae,Math.sqrt(Math.max(0,He*He-Ee*Ee))),We.push(B,V)}for(let O=0;O<_e;O++)for(let N=0;N<_e;N++){let B=O*(_e+1)+N;Ke.push(B,B+1,B+_e+1,B+1,B+_e+2,B+_e+1)}let nt=new at;nt.setAttribute("position",new Ye(ht,3)),nt.setAttribute("uv",new Ye(We,2)),nt.setIndex(Ke),nt.computeVertexNormals();let M=new Xe(nt,K);M.scale.set(1,1,.8),u.add(M)}let _=[];function x(q){let K=new Ce;return K.position.set(q,.26,0),u.add(K),_.push(rf(K,d,g)),K}let S=x(.064),I=x(-.064),A=fe("#a68053",{roughness:.95});for(let q of[-1,1]){let K=[[.105,.285,.07],[.091,.271,.083],[.075,.258,.091]].map(([_e,De,Oe])=>new R(q*_e,De,Oe));Q(u,new ut(new pt(K),12,.0022,6,!1),A)}function C(q){let K=new Ce;return K.position.set(q,.482,0),u.add(K),Q(K,new tt(.047,14,10),r),Q(K,new Nt(.047,.05,.08,16),f,[0,-.04,0]),Q(K,new _t(.05,.0075,8,24),o,[0,-.078,0],[Math.PI/2,0,0]),e&&(Q(K,new Nt(.047,.046,.024,20),Di("linen"),[0,-.092,0]),Q(K,new _t(.046,.0032,6,20),Di("linen"),[0,-.103,0],[Math.PI/2,0,0]),Q(K,new _t(.0505,.0017,5,24),fe("#eeb55e"),[0,-.067,0],[Math.PI/2,0,0])),Q(K,new Pn(.03,.13,4,12),s,[0,-.115,0]),Q(K,new tt(1,14,10),s,[0,-.222,.004],[0,0,0],[.034,.046,.04]),Q(K,new tt(1,10,8),s,[q>0?.02:-.02,-.205,.022],[0,0,0],[.011,.026,.012]),K}let X=C(.138),b=C(-.138),T=new Ce;T.position.set(0,.76,0),u.add(T);let G=new Ce;T.add(G),G.scale.set(1.05,.97,1);let Z=.23,pe=q=>(q=ft.clamp(q,0,1),q*q*(3-2*q)),U=q=>{let K=ft.clamp(q.y/Z,-1,1),_e=pe((-K-.02)/.52),De=pe((-K-.6)/.3),Oe=_e*(1-De);return q.x*=1+.1*Oe+.12*De,q.z*=1+.04*Oe+.05*De,q},z=new tt(Z,48,32),W=z.attributes.position;for(let q=0;q<W.count;q++){let K=U(new R(W.getX(q),W.getY(q),W.getZ(q)));W.setXYZ(q,K.x,K.y,K.z)}W.needsUpdate=!0,z.computeVertexNormals(),Q(G,z,s);let se=(q,K,_e=Z)=>U(new R(Math.sin(q)*Math.cos(K),Math.sin(K),Math.cos(q)*Math.cos(K)).multiplyScalar(_e));function re(q,K,_e,De=Z){let Oe=se(K,_e,De);return q.position.copy(Oe),q.quaternion.setFromUnitVectors(new R(0,0,1),Oe.clone().normalize()),G.add(q),q}let ie=(q,K=0)=>{let _e=new Ce,De=new Ce;return De.add(q),De.rotation.z=K,_e.add(De),_e},ye=[],de=[],we=new bt({color:"#302923"}),te=new bt({color:"#fff9ec"}),me=new bt({color:"#ffffff"});function Pe(q,K,_e,De,Oe,st,ht,We,Ke,nt="oval"){let M=se(K,_e,1),O=new Yt().setFromUnitVectors(new R(0,0,1),M),N=M.clone().multiplyScalar(Z),B=[],V=[],Ee=4,Ae=28;for(let $e=0;$e<=Ee;$e++)for(let et=0;et<=Ae;et++){let Ze=et/Ae*Math.PI*2,yt=$e/Ee,Gt=Math.cos(Ze),Lt=Math.sin(Ze),St=st+De*yt*Gt*(nt==="round"?.92+.12*Lt:1),xt=ht+Oe*yt*(nt==="arch"?Math.max(Lt,-.48):Lt),rt=new R(St,xt,0).applyQuaternion(O).add(N).normalize().multiplyScalar(Z+Ke);B.push(rt.x,rt.y,rt.z)}for(let $e=0;$e<Ee;$e++)for(let et=0;et<Ae;et++){let Ze=$e*(Ae+1)+et,yt=Ze+Ae+1;V.push(Ze,yt,Ze+1,Ze+1,yt,yt+1)}let He=new at;He.setAttribute("position",new Ye(B,3)),He.setIndex(V),He.computeVertexNormals();let je=new Xe(He,We);je.material.side=lt,q.add(je)}for(let q of[-1,1]){let K=q*.33,_e=-.03,De=new Ce;G.add(De);let Oe=(B,V,Ee,Ae,He,je,$e)=>Pe(De,K,_e,B,V,Ee,Ae,He,je,$e);{let B=new bt({color:"#49342e"}),V=new bt({color:"#765342"}),Ee=new bt({color:"#513b32"}),Ae=new bt({color:"#302629"});Oe(.027,.033,0,0,B,.0015,"round"),Oe(.0235,.029,0,0,V,.0023,"round"),Oe(.019,.024,0,.001,Ee,.0031,"round"),Oe(.014,.019,0,.002,Ae,.0039,"round"),Oe(.007,.009,-.009,.011,me,.0047),Oe(.0025,.003,.01,-.014,new bt({color:"#b08a6e"}),.0047)}let st=new Ce;G.add(st),Pe(st,K,_e,.024,.003,0,0,we,.002),de.push({eye:De,lid:st});let ht=new Xe(new _t(.06,.0085,12,32,Math.PI*.36),fe("#51403a",{roughness:.85}));ht.rotation.z=Math.PI/2-Math.PI*.18,ht.position.y=-.06,ht.scale.z=.6,re(ie(ht,q*.1),q*.33,.19,Z*.995);let We=document.createElement("canvas");We.width=We.height=128;let Ke=We.getContext("2d"),nt=Ke.createRadialGradient(64,64,4,64,64,62);nt.addColorStop(0,"rgba(231,122,105,0.36)"),nt.addColorStop(.5,"rgba(231,122,105,0.23)"),nt.addColorStop(1,"rgba(231,122,105,0)"),Ke.fillStyle=nt,Ke.fillRect(0,0,128,128);let M=new Ht(We);M.colorSpace=ot;let O=new Xe(new mn(.087,.052),new bt({map:M,transparent:!0,depthWrite:!1}));re(O,q*.58,-.22,Z*1.002);let N=new Ce;N.position.set(q*Z*1,-.035,-.004),N.rotation.y=q*.28,G.add(N),Q(N,new tt(1,16,12),s,[q*.004,0,0],[0,0,0],[.016,.05,.04]),Q(N,new tt(1,12,10),fe("#e6b196"),[q*.013,.002,.002],[0,0,0],[.005,.028,.02])}{let q=new Mt;q.moveTo(-.016,-.018),q.quadraticCurveTo(-.019,-.018,-.017,-.013),q.lineTo(-.003,.023),q.quadraticCurveTo(0,.028,.003,.023),q.lineTo(.017,-.013),q.quadraticCurveTo(.019,-.018,.014,-.018),q.closePath();let K=new Kt(q,{depth:.007,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12}),_e=new Xe(K,fe("#dc925e"));re(_e,0,-.15,Z*.997)}let Be=(()=>{let q=Math.PI*.6,K=new Xe(new _t(.046,.0055,8,24,q),l);return K.rotation.z=Math.PI+(Math.PI-q)/2,re(ie(K,0),0,-.27,Z*.994)})(),{mouths:be,smileEyes:qe,calmEyes:ke}=$o({originalMouth:Be,P:se,HR:Z,face:G,mInk:c,mouthPitch:-.27,lashes:!1}),Fe=Z*1.05,Ve=(q,K,_e)=>{let De=Math.min(1,Math.max(0,(_e-q)/(K-q)));return De*De*(3-2*De)};function H(q){let K=Math.abs(q),_e=[[0,.285],[.65,.29],[1.05,.25],[1.28,.1],[1.52,.23],[1.76,.2],[2,-.03],[2.35,-.36],[2.75,-.5],[Math.PI,-.55]];for(let De=1;De<_e.length;De++)if(K<=_e[De][0]){let[Oe,st]=_e[De-1],[ht,We]=_e[De];return st+(We-st)*Ve(Oe,ht,K)}return-.55}function ve(q){let K=Math.abs(q),_e=1-Ve(.8,1.28,K);return H(q)+_e*(.035*Math.cos(3.4*q-.7)+.024*Math.sin(7*q-.5))}function oe(q,K){let _e=(K-ve(q))/(Math.PI/2-ve(q));return Math.sin(Math.PI*Math.max(0,Math.min(1,_e)))*(.009*Math.cos(5*q+2.2*_e)+.005*Math.cos(9*q+3*_e))}{let _e=[],De=[];for(let We=0;We<=96;We++){let Ke=-Math.PI+2*Math.PI*We/96,nt=ve(Ke);for(let M=0;M<=28;M++){let O=M/28,N=nt+(Math.PI/2-nt)*O,B=Ve(.9,2.4,Math.abs(Ke)),V=Math.sin(Math.PI*O),Ee=Z*(1+.014+.067*Ve(0,.13,O)+oe(Ke,N)+V*(B*.055+.014*Math.cos(12*(Ke+.45*O)))),Ae=se(Ke,N,Ee);_e.push(Ae.x,Ae.y,Ae.z)}}for(let We=0;We<96;We++)for(let Ke=0;Ke<28;Ke++){let nt=We*29+Ke,M=nt+28+1;De.push(nt,M,nt+1,M,M+1,nt+1)}let Oe=new at;Oe.setAttribute("position",new Ye(_e,3)),Oe.setIndex(De),Oe.computeVertexNormals();let st=[];for(let We=0;We<=96;We++){let Ke=-Math.PI+2*Math.PI*We/96;for(let nt=0;nt<=28;nt++){let M=nt/28,O=.25+.65*Math.sin(Math.PI*M)*(.5+.5*Math.cos(9*(Ke+.45*M))),N=new it("#24232a").lerp(new it("#393740"),O);st.push(N.r,N.g,N.b)}}Oe.setAttribute("color",new Ye(st,3));let ht=new Xe(Oe,new Ct({vertexColors:!0,roughness:.85,side:lt}));ht.castShadow=!0,ht.userData.noMerge=1,G.add(ht)}let $=11,k=()=>($=$*16807%2147483647,$/2147483647),Te=[];function ce(q,K,_e,De,Oe){let st=new Ci(new R(...q),new R(...K),new R(..._e)),ht=[],We=[],Ke=32,nt=24;for(let N=0;N<=Ke;N++){let B=N/Ke,V=st.getPoint(B),Ee=st.getTangent(B).normalize(),Ae=new R(0,0,1).cross(Ee).normalize(),He=Ee.clone().cross(Ae).normalize(),je=Math.pow(1-B,.85)*(.85+.35*Math.sin(Math.PI*B));for(let $e=0;$e<=nt;$e++){let et=$e/nt*Math.PI*2,Ze=V.clone().addScaledVector(Ae,Math.cos(et)*De*je).addScaledVector(He,Math.sin(et)*Oe*je);ht.push(Ze.x,Ze.y,Ze.z)}}for(let N=0;N<Ke;N++)for(let B=0;B<nt;B++){let V=N*(nt+1)+B,Ee=V+nt+1;We.push(V,V+1,Ee,Ee,V+1,Ee+1)}let M=new at;M.setAttribute("position",new Ye(ht,3)),M.setIndex(We),M.computeVertexNormals();let O=new Xe(M,new Ct({color:"#24232a",roughness:.85,side:lt}));O.castShadow=!0,G.add(O),Te.push(O)}ce([-.075,.205,.025],[-.085,.251,.016],[-.127,.272,.005],.04,.03),ce([-.012,.224,.005],[-.024,.27,-.002],[-.065,.294,-.015],.038,.027);function v(q,K){let _e=document.createElement("canvas");_e.width=_e.height=q,K(_e.getContext("2d"),q);let De=window.preTex("glow"+q,_e);return De.colorSpace=ot,De}let E=q=>v(256,(K,_e)=>{let De=K.createRadialGradient(_e/2,_e/2,0,_e/2,_e/2,_e/2);for(let[Oe,st]of q)De.addColorStop(Oe,st);K.fillStyle=De,K.fillRect(0,0,_e,_e)}),w=new Ce;w.position.y=.004,h.add(w);let L=q=>new bt({map:q,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1}),F=new Xe(new Pi(.5,56),L(E([[0,"rgba(255,226,120,.95)"],[.4,"rgba(255,200,70,.6)"],[.75,"rgba(255,176,46,.22)"],[1,"rgba(255,170,40,0)"]])));F.rotation.x=-Math.PI/2;let j=E([[0,"rgba(255,200,70,0)"],[.7,"rgba(255,200,70,0)"],[.86,"rgba(255,232,140,.95)"],[.94,"rgba(255,196,64,.5)"],[1,"rgba(255,190,50,0)"]]),le=[0,1].map(q=>{let K=new Xe(new Pi(.5,56),L(j.clone()));return K.material.map.needsUpdate=!0,K.rotation.x=-Math.PI/2,K.position.y=.002,K}),xe=v(64,(q,K)=>{let _e=q.createRadialGradient(K/2,K/2,0,K/2,K/2,K/2);_e.addColorStop(0,"rgba(255,255,255,1)"),_e.addColorStop(.25,"rgba(255,236,150,.9)"),_e.addColorStop(1,"rgba(255,200,60,0)"),q.fillStyle=_e,q.fillRect(0,0,K,K),q.fillStyle="rgba(255,246,200,.95)";for(let[De,Oe]of[[3,60],[60,3]])q.beginPath(),q.ellipse(K/2,K/2,De/2,Oe/2,0,0,7),q.fill()}),ge=[];for(let q=0;q<8;q++){let K=new $i(new Ai({map:xe,transparent:!0,depthWrite:!1,toneMapped:!1}));K.userData={a:k()*6.283,r:.24+k()*.26,ph:k(),sp:.28+k()*.25,sz:.035+k()*.035},w.add(K),ge.push(K)}let Me=new Ce;h.add(Me);{let q=document.createElement("canvas");q.width=512,q.height=256;let K=q.getContext("2d");K.fillStyle="#ecc28a",K.fillRect(0,0,512,256);let _e=[[0,22,"#b8743d"],[22,18,"#f6e3bd"],[40,26,"#d08a4c"],[66,16,"#faecd0"],[82,26,"#c27a45"],[108,22,"#f6e0b6"],[130,26,"#d9935a"],[156,16,"#faecd0"],[172,26,"#bf7c47"],[198,20,"#f4dcae"],[218,38,"#b5703a"]];for(let[st,ht,We]of _e){K.fillStyle=We,K.beginPath(),K.moveTo(0,st);for(let Ke=0;Ke<=512;Ke+=32)K.lineTo(Ke,st+Math.sin(Ke/40+st)*2.5);K.lineTo(512,st+ht);for(let Ke=512;Ke>=0;Ke-=32)K.lineTo(Ke,st+ht+Math.sin(Ke/37+st)*2.5);K.closePath(),K.fill()}K.fillStyle="#c9503a",K.beginPath(),K.ellipse(330,150,40,17,0,0,7),K.fill(),K.strokeStyle="#f6e3bd",K.lineWidth=5,K.stroke();let De=window.preTex("orbit",q);De.colorSpace=ot,De.anisotropy=4;let Oe=new Xe(new tt(.068,32,20),new Ct({map:De,roughness:.55,emissive:"#5a3410",emissiveIntensity:.25}));Oe.rotation.z=.05,Oe.castShadow=!0,Me.add(Oe),Me.userData.ball=Oe}let Re=ju(h,Me),ee=e?$u():null;ee&&Me.userData.ball.add(ee),e&&(w.visible=!1);function Ue(q){ee&&(ee.visible=q==="lantern")}let P=0,Y=0,ne=0,ae=.44,Ie=.39,Ge=(q,K)=>[Math.cos(q)*ae,Ie+Math.sin(K*1.8)*.025+Math.sin(q*2)*.02,Math.sin(q)*(ae-.15*ne)-.2*ne];function Je(q,K,_e){Y=_e?Math.min(1,Y+q*2):Math.max(0,Y-q),P+=q*(2.1+Y*4.2),Me.position.set(...Ge(P,K)),Me.userData.ball.rotation.y+=q*2.2,Re.tick(P,K,Ge)}function Qe(q){F.scale.setScalar(.9+.07*Math.sin(q*2.4)),F.material.opacity=.85+.15*Math.sin(q*2.4),le.forEach((K,_e)=>{let De=(q*.45+_e*.5)%1;K.scale.setScalar(.45+De*.95),K.material.opacity=Math.sin(Math.PI*Math.min(1,De*1.05))*.9});for(let K of ge){let _e=K.userData,De=(q*_e.sp+_e.ph)%1,Oe=_e.a+q*.5;K.position.set(Math.cos(Oe)*_e.r,.03+De*.62,Math.sin(Oe)*_e.r);let st=Math.sin(Math.PI*De);K.scale.setScalar(_e.sz*(.4+st)*(1+.25*Math.sin(q*9+_e.ph*20))),K.material.opacity=st}}let Se=[],D=new Ce;G.add(D),D.position.set(0,.022,-.008),D.rotation.x=-.17;{let q=ta("#B7A273"),K=fe("#927A50",{roughness:.8}),_e=fe("#D6C294",{roughness:.82}),De=[ta("#927A50"),ta("#D6C294")],Oe=Z*1.1,st=1.27,ht=Oe*Math.cos(st),We=Oe*Math.sin(st),Ke=new tt(Oe,64,24,0,Math.PI*2,0,st);{let N=Ke.attributes.position;for(let B=0;B<N.count;B++){let V=N.getZ(B),Ee=N.getY(B);V>0&&N.setZ(B,V*(1+.05*Math.max(0,Ee/Oe)))}Ke.computeVertexNormals()}{let N=Ke.attributes.position,B=Ke.index.array,V=[],Ee=Math.PI/2-st,Ae=He=>{let je=N.getX(He),$e=N.getY(He),et=N.getZ(He),Ze=Math.abs(Math.atan2(je,et)),yt=Math.asin(Math.max(-1,Math.min(1,$e/Oe))),Gt=(yt-Ee)/.36;return Gt<1&&Math.PI-Ze<.44*Math.sqrt(Math.max(0,1-Gt*Gt))};for(let He=0;He<B.length;He+=3)Ae(B[He])&&Ae(B[He+1])&&Ae(B[He+2])||V.push(B[He],B[He+1],B[He+2]);Ke.setIndex(V)}let nt=new Xe(Ke,q);nt.castShadow=!0,D.add(nt);let M=(N,B,V=Oe)=>{let Ee=se(N,B,V);return Ee.z>0&&(Ee.z*=1+.05*Math.max(0,Ee.y/Oe)),Ee};for(let N=0;N<6;N++){let B=Math.PI/6+N*Math.PI/3,V=[];for(let Ee=0;Ee<=14;Ee++)V.push(M(B,Math.PI/2-st+(st-.05)*Ee/14,Oe*1.004));Q(D,new ut(new pt(V),24,.0026,5,!1),K)}for(let N=0;N<6;N++)J(D,new Xe(new Pi(.008,14),_e),N*Math.PI/3,1,Oe*1.006,M);Q(D,new tt(1,16,10),q,[0,Oe,0],[0,0,0],[.022,.012,.022]);{let V=new Mt,Ee=40,Ae=Math.sqrt(Math.max(0,(We*We-.235*.235)/(1-.235*.235/(.41*.41)))),He=Math.sqrt(Math.max(0,We*We-Ae*Ae)),je=Math.asin(Math.min(1,Ae/.41));for(let St=0;St<=Ee;St++){let xt=je+(Math.PI-2*je)*St/Ee,rt=.235*Math.cos(xt),jn=.41*Math.sin(xt);St?V.lineTo(rt,jn):V.moveTo(rt,jn)}let $e=Math.atan2(Ae,-He),et=Math.atan2(Ae,He);for(let St=1;St<Ee;St++){let xt=$e+(et-$e)*St/Ee;V.lineTo(We*.985*Math.cos(xt),We*.985*Math.sin(xt))}V.closePath();let Ze=new Kt(V,{depth:.012,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:8,steps:1});Ze.rotateX(Math.PI/2);let yt=Ze.attributes.position,Gt=Ze.attributes.uv;for(let St=0;St<yt.count;St++){let xt=yt.getX(St),rt=yt.getZ(St),jn=Math.max(0,Math.hypot(xt,rt)-We*.97);yt.setY(St,yt.getY(St)-.2*jn-1.2*xt*xt*Math.min(1,jn/.1)),Gt.setXY(St,xt*.68+.5,rt*1.02)}Ze.computeVertexNormals();let Lt=new Xe(Ze,De);Lt.position.y=ht+.004,Lt.castShadow=!0,D.add(Lt)}{let N=[];for(let B=0;B<=10;B++)N.push(M(Math.PI-.42+.84*B/10,Math.PI/2-st+.045,Oe*1));Q(D,new ut(new pt(N),20,.011,6,!1),K)}let O=v(128,(N,B)=>{N.clearRect(0,0,B,B),N.fillStyle="#ffffff",N.font="900 96px Arial Black, Arial, sans-serif",N.textAlign="center",N.textBaseline="middle",N.fillText("W",B/2,B/2+5)});J(D,new Xe(new mn(.095,.095),new Ct({map:O,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2})),0,.6,Oe*1.012,M)}function J(q,K,_e,De,Oe,st){let ht=st(_e,De,Oe),We=ht.clone().normalize();return K.position.copy(ht),K.quaternion.setFromUnitVectors(new R(0,0,1),We),q.add(K),K}let he=new Ce;G.add(he);{let _e=function(ht,We,Ke){let nt=new Mt,M=ht/2,O=ht/2*.82;return nt.moveTo(-M+Ke,We/2),nt.lineTo(M-Ke,We/2),nt.quadraticCurveTo(M,We/2,M,We/2-Ke),nt.lineTo(O,-We/2+Ke*1.4),nt.quadraticCurveTo(O*.9,-We/2,O-Ke*1.6,-We/2),nt.lineTo(-O+Ke*1.6,-We/2),nt.quadraticCurveTo(-O*.9,-We/2,-O,-We/2+Ke*1.4),nt.lineTo(-M,We/2-Ke),nt.quadraticCurveTo(-M,We/2,-M+Ke,We/2),nt},q=fe("#14151b",{roughness:.35}),K=new Ct({color:"#1b2233",roughness:.06,metalness:.55}),De=.112,Oe=.074;for(let ht of[-1,1]){let We=new Ce;We.rotation.order="YXZ",We.rotation.set(.04,ht*.34,0),he.add(We);let Ke=new Xe(new Kt(_e(De+.018,Oe+.016,.018),{depth:.008,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2}),q);Ke.position.z=Z*1.035,Ke.castShadow=!0,We.add(Ke);let nt=new Xe(new Kt(_e(De,Oe,.014),{depth:.004,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2}),K);nt.position.z=Z*1.035+.008,We.add(nt);let M=new Xe(new mn(.014,.07),new bt({color:"#ffffff",transparent:!0,opacity:.45}));M.rotation.z=-.6,M.position.set(-.018,.006,Z*1.035+.0145),We.add(M);let O=M.clone();O.scale.set(.45,.6,1),O.position.x=.004,We.add(O);let N=new pt([se(ht*.59,.07,Z*1.04),se(ht*.9,.09,Z*1.03),se(ht*1.2,.09,Z*1.012),se(ht*1.42,.07,Z*.99)]);Q(he,new ut(N,20,.0075,8,!1),q)}let st=new pt([se(-.105,.05,Z*1.045),se(0,.075,Z*1.05),se(.105,.05,Z*1.045)]);Q(he,new ut(st,12,.0075,8,!1),q)}let ze=n?qo():e?Ku():t?ia(i):D;D.visible=!n&&!e&&!t,(n||e||t)&&G.add(ze);for(let q of Te)q.visible=!1;he.visible=!1;let Ne=[...new Set(Object.values(be)),...qe,...ke,...de.flatMap(q=>[q.eye,q.lid])];for(let q of Ne)q.userData.keep=1,q.traverse(K=>{K.userData.noMerge=1,K.userData.keep=1});let ct="\u539F\u7248",At=Qo(q=>{ct=q;for(let K of ke)K.visible=q==="\u9589\u773C";for(let K of new Set(Object.values(be)))K.visible=K===be[q];for(let K of qe)K.visible=q==="\u5FAE\u7B11"||q==="\u958B\u5FC3\u5927\u7B11"}),Tt=0,Et=2;Ko([X,b],[S,I]);let Ot=Jo(h,{mayor:!0},1);Ot.react=At.react,Ot.setJupiterStyle=Ue,Ue(e?"lantern":"classic"),Ot.anim=(q,K)=>{Tt+=q,Qe(Tt);let _e=K.walk,De=K.wave,Oe=_e?Math.sin(K.ph)*(K.stride??1):0;ne=ft.damp(ne,K.dogPlay?1:0,10,q),Je(q,Tt,De),ze.userData.animate?.(Tt,_e),S.rotation.x=Oe*.5,I.rotation.x=-Oe*.5,u.position.y=_e?(1-Math.cos(K.ph*2))*.007:Math.sin(Tt*2)*.003,u.rotation.z=_e?Math.sin(K.ph)*.022:Math.sin(Tt*1.2)*.004,X.rotation.x=-Oe*.5,X.rotation.z=.18,b.rotation.x=De?-.5:Oe*.5,b.rotation.z=De?-2.2+Math.sin(Tt*9)*.3:-.18,T.rotation.z=De?Math.sin(Tt*4.5)*.05:_e?-Math.sin(K.ph)*.012:Math.sin(Tt*.8)*.009,T.rotation.y=_e||De?0:Math.sin(Tt*.6)*.12,Et-=q;let st=Et<0;Et<-.12&&(Et=2.5+Math.random()*2.5);let ht=ct==="\u5FAE\u7B11"||ct==="\u958B\u5FC3\u5927\u7B11"||ct==="\u9589\u773C";for(let{eye:We,lid:Ke}of de)We.visible=!ht&&!st,Ke.visible=!ht&&st},jo(Ot,{body:u,head:T,arms:[X,b],legs:[S,I],skin:s,avery:!1,expressions:At,face:G,headwear:ze,radius:Z});let Hn=Ot.anim;return Ot.fit=()=>{for(let q of _)q()},Ot}function df(n,e,t){return new Kt(n,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:2,curveSegments:8})}var sa;function mx(){if(sa)return sa;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#bc3443",e.fillRect(0,0,128,128);for(let i=8;i<128;i+=29)e.fillStyle="rgba(107,27,43,.52)",e.fillRect(i,0,11,128),e.fillRect(0,i,128,11),e.fillStyle="rgba(252,172,165,.68)",e.fillRect(i+14,0,2,128),e.fillRect(0,i+14,128,2);let t=new Ht(n);return t.colorSpace=ot,sa=fe("#ffffff",{map:t,roughness:.82}),sa}function ff(n){let e=df(n,.13,.05),t=e.attributes.position,i=e.attributes.uv;for(let s=0;s<t.count;s++)i.setXY(s,(t.getX(s)+1.28)/2.56,(t.getY(s)+.82)/1.54);return e}function gx(){let n=new Mt;return n.moveTo(-.17,.16),n.bezierCurveTo(-.56,.45,-.37,.86,0,.85),n.bezierCurveTo(.37,.86,.56,.45,.17,.16),n.bezierCurveTo(.39,.14,.65,.25,.66,.02),n.quadraticCurveTo(.66,-.13,.33,-.19),n.quadraticCurveTo(.29,-.24,.44,-.52),n.bezierCurveTo(.55,-.8,.24,-.92,.1,-.68),n.lineTo(0,-.5),n.lineTo(-.1,-.68),n.bezierCurveTo(-.24,-.92,-.55,-.8,-.44,-.52),n.quadraticCurveTo(-.29,-.24,-.33,-.19),n.quadraticCurveTo(-.66,-.13,-.66,.02),n.bezierCurveTo(-.65,.25,-.39,.14,-.17,.16),n}function pf(){let n=new Ce;n.name="Avery \u8591\u9905\u4EBA\u8774\u8776\u7D50\u9AEE\u593E",n.scale.setScalar(.058);let e=mx(),t=fe("#b97945",{roughness:.79}),i=fe("#fff0db",{roughness:.82}),s=fe("#d58da9",{roughness:.73}),r=new tt(1,12,8);for(let c of[-1,1]){let l=new Mt;l.moveTo(0,0),l.bezierCurveTo(c*.4,.22,c*.78,.63,c*1.13,.6),l.quadraticCurveTo(c*1.35,.23,c*1.11,-.22),l.quadraticCurveTo(c*.68,-.31,0,0),Q(n,ff(l),e,[0,0,.16]);let h=new Mt;h.moveTo(c*.2,.04),h.quadraticCurveTo(c*.72,-.15,c*1,-.62),h.lineTo(c*.7,-.55),h.lineTo(c*.57,-.76),h.quadraticCurveTo(c*.43,-.28,0,-.13),h.closePath(),Q(n,ff(h),e,[0,0,.09])}let o=new Ce;n.add(o),o.position.set(.01,-.02,.29),o.rotation.z=.1,o.scale.setScalar(.86),Q(o,df(gx(),.13,.045),t);let a=(c,l,h,u)=>Q(o,r,u,[c,l,.166],[0,0,0],[h,h,h*.43]);a(-.13,.55,.048,i),a(.13,.55,.048,i),a(0,-.07,.06,s),a(0,-.25,.053,i);for(let c of[[[-.14,.39],[0,.32],[.14,.39]],[[-.53,.09],[-.48,.025],[-.51,-.064]],[[.53,.09],[.48,.025],[.51,-.064]],[[-.4,-.59],[-.31,-.64],[-.22,-.62]],[[.4,-.59],[.31,-.64],[.22,-.62]]]){let l=new pt(c.map(([h,u])=>new R(h,u,.166)));Q(o,new ut(l,9,.024,6),i)}return n}var bn={shirt:"#bf8eaf",rib:"#aa759c",skirt:"#754461",check:"#54354f",line:"#d19cbd",green:"#495a55",lace:"#dcaede"},ml=new Map;function gl(n,e,t,i,s){n.save(),n.translate(e,t),n.strokeStyle=s,n.lineWidth=Math.max(1.3,i*.17),n.lineCap="round",n.beginPath();for(let r=0;r<6;r++)n.moveTo(0,0),n.lineTo(0,-i),n.moveTo(-i*.26,-i*.71),n.lineTo(0,-i*.47),n.lineTo(i*.26,-i*.71),n.rotate(Math.PI/3);n.stroke(),n.restore()}function yx(n){n.fillStyle="#8a5d40",n.fillRect(-7,125,14,18);for(let[e,t,i]of[[92,56,"#536e48"],[70,45,"#617b50"],[48,34,"#708957"]])n.fillStyle=i,n.beginPath(),n.moveTo(0,e),n.quadraticCurveTo(t*.4,e+25,t,e+37),n.quadraticCurveTo(t*.76,e+48,0,e+44),n.quadraticCurveTo(-t*.76,e+48,-t,e+37),n.quadraticCurveTo(-t*.4,e+25,0,e),n.fill(),n.strokeStyle="#f0d4a6",n.lineWidth=2.8,n.setLineDash([2,3]),n.beginPath(),n.moveTo(-t*.66,e+36),n.quadraticCurveTo(0,e+42,t*.63,e+24),n.stroke(),n.setLineDash([]);n.fillStyle="#f2c76e",n.beginPath();for(let e=0;e<10;e++){let t=e*Math.PI/5-Math.PI/2,i=e%2?5.4:11;e===0?n.moveTo(i*Math.cos(t),44+i*Math.sin(t)):n.lineTo(i*Math.cos(t),44+i*Math.sin(t))}n.closePath(),n.fill();for(let[e,t,i]of[[-13,74,"#eaa3af"],[16,91,"#f1c773"],[-23,108,"#dd859b"],[26,124,"#edb6c5"],[-5,130,"#f1c773"]])n.fillStyle=i,n.beginPath(),n.arc(e,t,4.2,0,Math.PI*2),n.fill()}function yl(n,e){if(!ml.has(n)){let t=document.createElement("canvas");t.width=512,t.height=256,e(t.getContext("2d"));let i=new Ht(t);i.colorSpace=ot,i.wrapS=sn,i.anisotropy=4,ml.set(n,i)}return fe("#ffffff",{map:ml.get(n),roughness:.89,side:lt})}function xx(){return yl("shirt",n=>{n.fillStyle=bn.shirt,n.fillRect(0,0,512,256),n.fillStyle=bn.rib,n.fillRect(0,0,512,21),n.fillRect(0,232,512,24);for(let e=2;e<512;e+=6){n.fillStyle="rgba(96,51,67,.08)",n.fillRect(e,0,1,256),n.strokeStyle="rgba(255,239,232,.15)",n.lineWidth=1,n.beginPath();for(let t=24;t<230;t+=7)n.moveTo(e-1,t),n.lineTo(e+1,t+4),n.lineTo(e+3,t);n.stroke()}for(let e of[0,512])n.save(),n.translate(e,28),n.scale(.82,1.12),gl(n,-51,59,13,"#fff1dc"),gl(n,51,59,13,"#fff1dc"),yx(n),n.restore()})}function _x(){return yl("skirt",n=>{n.fillStyle=bn.skirt,n.fillRect(0,0,512,256);for(let e=0;e<512;e+=64)n.fillStyle=bn.check,n.fillRect(e,0,24,256),n.fillStyle=bn.green,n.globalAlpha=.76,n.fillRect(e+28,0,9,256),n.globalAlpha=1,n.fillStyle=bn.line,n.fillRect(e+12,0,2,256),n.fillRect(e+48,0,2,256);for(let e=5;e<256;e+=51)n.globalAlpha=.43,n.fillStyle=bn.check,n.fillRect(0,e,512,23),n.fillStyle=bn.green,n.fillRect(0,e+25,512,10),n.globalAlpha=.85,n.fillStyle=bn.line,n.fillRect(0,e+43,512,2),n.fillRect(0,e+48,512,1);n.globalAlpha=1;for(let e=0;e<256;e+=3)n.fillStyle="rgba(250,231,222,.045)",n.fillRect(0,e,512,1)})}function Ex(){let n=[],e=[],t=[],s=[[.128,.392,0],[.14,.359,.006],[.154,.325,.011],[.17,.278,.016],[.18,.231,.02],[.182,.21,.021],[.17,.208,.012]],r=[0,.3,.63,.92,1,.57,.15,0];for(let[a,[c,l,h]]of s.entries())for(let u=0;u<=96;u++){let f=u/96*2*Math.PI,d=c+h*r[u%8];if(n.push(d*Math.sin(f),l+.004*r[u%8]*h/.021,.81*d*Math.cos(f)),e.push(u/96,(l-.208)/.184),a===0||u===96)continue;let g=(a-1)*97+u,y=g+96+1;t.push(g,y,g+1,y,y+1,g+1)}let o=new at;return o.setAttribute("position",new Ye(n,3)),o.setAttribute("uv",new Ye(e,2)),o.setIndex(t),o.computeVertexNormals(),o}function mf(){let n=xx(),e=fe(bn.rib,{roughness:.88}),t=fe(bn.shirt,{roughness:.88}),i=fe("#a9754d",{roughness:.74}),s=fe("#b98457",{roughness:.7}),r=fe("#60422f",{roughness:.82}),o=fe(bn.lace,{roughness:.86}),a=yl("boot-snowflake",c=>{c.scale(2,1),gl(c,128,128,105,bn.lace)});return a.transparent=!0,a.depthWrite=!1,{torso(c,l){Q(c,l([[0,.375],[.134,.375],[.142,.389],[.139,.421],[.127,.472],[.111,.503],[.064,.523],[.048,.524],[0,.523]]),n,[0,0,0],[0,0,0],[1,1,.8]).name="Avery Christmas shirt",Q(c,new _t(.053,.006,8,36),e,[0,.521,0],[Math.PI/2,0,0],[1,.8,1]);let h=Q(c,Ex(),_x());return h.name="Avery Christmas plaid skirt",h},sleeve(c,l){Q(c,l([[0,-.089],[.047,-.089],[.052,-.08],[.053,-.027],[.047,.013],[.032,.034],[0,.04]],22),t,[0,0,0],[0,0,0],[1,1,1.04]),Q(c,new _t(.047,.006,8,22),e,[0,-.083,0],[Math.PI/2,0,0],[1,1.04,1])},boots(c,l){Q(c,new Pt(.111,.021,.147,3,.009),r,[0,-.249,.024]).name="Avery Christmas boots",Q(c,new Pt(.106,.052,.139,4,.025),i,[0,-.224,.024]),Q(c,new Pt(.097,.043,.075,4,.02),s,[0,-.222,.06]),Q(c,new Pt(.087,.088,.088,4,.022),i,[0,-.176,-.004]),Q(c,new _t(.041,.004,8,24),i,[0,-.151,-.005],[Math.PI/2,0,0]);for(let[h,u]of[[-.16,.043],[-.172,.044],[-.184,.047],[-.196,.054]])for(let f of[-1,1]){let d=new ci(new R(-.023,-.004*f,0),new R(.023,.004*f,0));Q(c,new ut(d,1,.0024,6),o,[0,h,u+f*7e-4])}for(let h of[-1,1]){let u=new pt([[0,0,0],[.014,.007,0],[.026,.008,-.003],[.021,-.003,-.003],[0,0,0]].map(([f,d,g])=>new R(h*f,d,g)));Q(c,new ut(u,10,.0025,6),o,[0,-.156,.053])}Q(c,new mn(.024,.024),a,[l*.04,-.179,.036],[0,l*.68,0])}}}var Ar=fe("#fff4e7",{roughness:.86}),yf=fe("#a994cb",{roughness:.86}),vx=fe("#dd9aaf",{roughness:.72}),Mx=fe("#aa737e",{roughness:.86}),gf=fe("#edb1c1",{roughness:.58}),bx=fe("#c7b5e6",{roughness:.89}),Tx=fe("#fde5e5",{roughness:.7}),xf=fe("#ecc382",{roughness:.55,metalness:.12}),Sx=fe("#fff0e9",{roughness:.91}),wx=fe("#d997aa",{roughness:.94}),Ui=new tt(1,16,10),ra;function Rx(n,e,t,i){n.fillStyle="#faf0ee";for(let s=0;s<5;s++){let r=s*Math.PI*2/5;n.beginPath(),n.ellipse(e+Math.cos(r)*i*.51,t+Math.sin(r)*i*.51,i*.45,i*.29,r,0,Math.PI*2),n.fill()}n.fillStyle="#e7ba78",n.beginPath(),n.arc(e,t,i*.25,0,Math.PI*2),n.fill()}function Ax(){if(ra)return ra;let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d");e.fillStyle="#c7b5e6",e.fillRect(0,0,512,256);for(let i=0;i<512;i+=4)e.fillStyle=i%16===0?"rgba(255,255,255,.12)":"rgba(112,80,153,.05)",e.fillRect(i,0,1,256);for(let i=0;i<256;i+=5)e.fillStyle="rgba(253,242,255,.10)",e.fillRect(0,i,512,1);e.fillStyle="#f1e5f4",e.fillRect(0,238,512,18),e.strokeStyle="#9e83bd",e.lineWidth=1.2,e.beginPath(),e.moveTo(0,240),e.lineTo(512,240),e.stroke();for(let i=0;i<=512;i+=16)e.fillStyle="#d0badb",e.beginPath(),e.arc(i,254,2,0,Math.PI*2),e.fill();for(let[i,s,r]of[[14,208,8],[40,190,6],[68,217,7],[103,194,8],[130,216,6],[160,193,7],[186,216,7],[220,192,6],[244,218,8],[276,192,6],[309,215,8],[340,193,7],[368,216,6],[396,192,8],[424,215,7],[453,193,6],[485,215,8]])Rx(e,i,s,r);let t=window.preTex("dress",n);return t.colorSpace=ot,t.wrapS=sn,t.anisotropy=4,ra=fe("#ffffff",{map:t,roughness:.9,side:lt}),ra}function _f(n,e){let i=e([[0,.219],[.165,.219],[.183,.228],[.185,.243],[.168,.286],[.149,.333],[.124,.369],[.118,.386],[.126,.413],[.118,.455],[.107,.49],[.072,.515],[.054,.525],[0,.525]],90),s=i.attributes.position,r=i.attributes.uv;for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getY(a),h=s.getZ(a),u=Math.atan2(c,h),f=1-ft.smoothstep(l,.228,.378),d=1+f*(.047*Math.cos(10*u)+.011*Math.sin(20*u));s.setXYZ(a,c*d,l+f*.003*Math.cos(10*u),h*.81*d),r.setY(a,(l-.219)/(.525-.219))}i.computeVertexNormals();let o=Q(n,i,Ax());o.name="Avery daily lavender dress";for(let a of[-1,1])Q(o,Ui,Ar,[a*.032,.491,.077],[.13,a*.26,a*.28],[.035,.014,.017]);for(let[a,c]of[[.453,.098],[.429,.105]])Q(o,Ui,xf,[0,a,c],[0,0,0],[.006,.006,.003]);return o}function Ef(n){Q(n,Ui,bx,[0,-.008,0],[0,0,0],[.045,.046,.046]).userData={averySleeve:!0,noMerge:1,keep:1},Q(n,new _t(.037,.005,7,20),yf,[0,-.043,0],[Math.PI/2,0,0]).userData={averySleeve:!0,noMerge:1,keep:1}}function vf(n,e){Q(n,new Nt(.045,.044,.069,20),Ar,[0,-.181,0]),Q(n,new _t(.045,.005,8,24),Ar,[0,-.153,0],[Math.PI/2,0,0]);for(let a=0;a<12;a++){let c=Math.PI*2*a/12;Q(n,Ui,Ar,[.043*Math.cos(c),-.15,.043*Math.sin(c)],[0,0,0],[.006,.006,.006])}let t=new Pt(.111,.111,.139,4,.035);t.scale(1,.19,1);let i=Q(n,t,Mx,[0,-.249,.026]);i.name="Avery daily Mary Janes";let s=new Pt(.106,.106,.131,4,.032);s.scale(1,.46,1),Q(n,s,gf,[0,-.227,.026]),Q(n,Ui,gf,[0,-.216,-.018],[0,0,0],[.047,.025,.03]);let r=new pt([[-.046,-.214,.031],[-.038,-.197,.037],[0,-.187,.051],[.038,-.197,.037],[.046,-.214,.031]].map(([a,c,l])=>new R(a,c+.195,l)));Q(n,new ut(r,14,.0065,8),vx,[0,-.195,0]);for(let a=-3;a<=3;a++){let c=a*.009;Q(n,Ui,Tx,[c,-.203-36e-5*a*a,.066-.00105*a*a],[0,0,0],[.0025,.0011,.0011])}let o=new Ce;o.position.set(e*.044,-.196,.039),o.rotation.y=e*.63,n.add(o);for(let a=0;a<5;a++){let c=a*Math.PI*2/5;Q(o,Ui,Ar,[Math.cos(c)*.007,Math.sin(c)*.007,0],[0,0,c],[.006,.004,.0028])}Q(o,Ui,xf,[0,0,.0025],[0,0,0],[.004,.004,.0026])}function Cx(){let n=new Mt;n.moveTo(-.02,0),n.bezierCurveTo(-.04,.039,-.054,.108,-.049,.158),n.bezierCurveTo(-.046,.199,-.025,.238,-.004,.241),n.bezierCurveTo(.022,.248,.046,.219,.052,.178),n.bezierCurveTo(.063,.112,.045,.063,.023,.004),n.quadraticCurveTo(0,-.009,-.02,0);let e=n.getSpacedPoints(36).slice(0,-1),t=[[0,-.03],[.62,-.03],[.91,-.018],[1,-.004],[.95,.012],[.78,.017],[.65,.011],[.38,.002],[0,-.002]],i=[],s=[],r=new at,o=e.length;for(let[c,[l,h]]of t.entries())for(let[u,f]of e.entries()){let d=f.x*l,g=.119+(f.y-.119)*l;if(i.push(d,g,h-.46*g*g+.09*d),c===0)continue;let y=(c-1)*o+u,m=(c-1)*o+(u+1)%o;s.push(y,y+o,m,m,y+o,m+o)}let a=5*o*6;return r.addGroup(0,a,0),r.addGroup(a,s.length-a,1),r.setAttribute("position",new Ye(i,3)),r.setIndex(s),r.computeVertexNormals(),r}function Mf(n){let e=new Ce;e.name="Avery daily rabbit ears",e.position.set(0,.002,.057),e.rotation.x=.05;let t=n*1.1;Q(e,new _t(t,.012,9,44,Math.PI*.96),yf,[0,0,0],[0,0,Math.PI*.02]);let i=Cx(),s=[];for(let r of[-1,1]){let o=new Ce;o.position.set(r*.084,Math.sqrt(t*t-.084**2)-.004,0),o.rotation.set(0,r*.1,-r*(r>0?.23:.16)),o.scale.setScalar(r>0?.93:1),Q(o,i,[Sx,wx]),e.add(o),s.push(o)}return{band:e,ears:s}}function Px(n,e){let t=document.createElement("canvas");return t.width=t.height=n,e(t.getContext("2d"),n),new Ht(t)}var xl=new Map;function Ix(n){if(xl.has(n))return xl.get(n);let e=n==="linen",t=n==="sleeve",i=Px(96,(r,o)=>{r.fillStyle=e?"#e8e8e8":"#c2c2c2",r.fillRect(0,0,o,o);for(let a=0;a<o;a+=8)for(let c=0;c<o;c+=8){r.fillStyle=e?"#d1d1d1":"#909090";let l=(c+(a%16?4:0))%o;r.fillRect(l,a,4,5),r.fillStyle=e?"#fff":"#ddd",r.fillRect(l,a,4,2)}});i.wrapS=i.wrapT=sn,i.anisotropy=4,i.repeat.set(e?4:t?5:10,e?4:t?2:3);let s=new Ct({color:e?"#fff0d5":"#a34c59",map:i,bumpMap:i,bumpScale:e?65e-5:.0014,roughness:.95});return xl.set(n,s),s}var Lx=new tt(1,14,10),kn=fe("#e9a94e",{roughness:.42,metalness:.28}),Sf=fe("#a62527",{roughness:.8}),Cr=fe("#fff2d9",{roughness:1}),bf=fe("#f4c5a5",{roughness:.92}),Tf=fe("#80543b"),_l=fe("#39231c"),an=(n,e,t,i)=>Q(n,Lx,e,t,[0,0,0],i),Ni=(n,e,t,i,s=Math.max(12,e.length*2))=>Q(n,new ut(new pt(e.map(r=>new R(...r))),s,t,6,!1),i);function Hx(){let n=new Ce;an(n,Cr,[0,.032,0],[.049,.05,.036]),an(n,Cr,[0,.089,.005],[.064,.061,.048]),an(n,bf,[0,.085,.045],[.045,.042,.017]);for(let e of[-1,1]){let t=an(n,bf,[e*.057,.083,.01],[.025,.013,.018]);t.rotation.z=e*-.35,an(n,Cr,[e*.051,.111,.024],[.021,.024,.022]),an(n,_l,[e*.016,.087,.059],[.0048,.0065,.003]),an(n,Cr,[e*.017-.001,.089,.062],[.0018,.0018,.001]),an(n,fe("#df8e82"),[e*.027,.079,.056],[.007,.004,.0025]),an(n,Tf,[e*.025,-.01,.012],[.014,.012,.015]),an(n,Tf,[e*.045,.025,.016],[.014,.016,.011]);let i=[];for(let s=0;s<=21;s++){let r=s/21,o=.35+r*Math.PI*1.68,a=.022*(1-.78*r);i.push([e*(.049+a*Math.cos(o)),.12+a*Math.sin(o),.019+r*.01])}Ni(n,i,.008,kn)}for(let[e,t,i]of[[-.03,.13,.038],[-.01,.143,.029],[.012,.144,.029],[.033,.131,.038]])an(n,Cr,[e,t,i],[.018,.018,.016]);an(n,Sf,[0,.028,.015],[.046,.032,.03]),Ni(n,[[0,.005,.041],[0,.041,.046],[0,.054,.039]],.0018,kn);for(let e of[.023,.039]){an(n,kn,[0,e,.046],[.0055,.003,.0026]);for(let t of[-1,1]){let i=an(n,kn,[t*.009,e,.045],[.006,.0028,.002]);i.rotation.z=.35*t}}return an(n,_l,[0,.077,.061],[.0032,.0023,.002]),Ni(n,[[-.008,.072,.06],[-.004,.07,.061],[0,.075,.062],[.004,.07,.061],[.008,.072,.06]],.0014,_l),n}function wf(){let n=new Ce;n.name="\u7D05\u8863\u96D9\u7F8A\u9AEE\u7B8D";let e=s=>new R(.245*Math.cos(s),.038+.218*Math.sin(s),.074+.012*Math.sin(s)),t=Array.from({length:37},(s,r)=>e(-.2+r*(Math.PI+.4)/36).toArray());Ni(n,t,.015,Ix("sleeve"));let i=[];for(let s of[-1,1]){let r=e(s<0?2.17:.97),o=new Ce;o.position.copy(r),o.userData.keep=1,n.add(o);let a=[];for(let u=0;u<=28;u++){let f=u/28,d=f*7*Math.PI;a.push([.011*Math.cos(d)+s*.027*f,.054*f,.011*Math.sin(d)])}Ni(o,a,.0031,kn);let c=Hx();c.position.set(s*.028,.071,0),o.add(c);let l=e(s<0?2.87:.27),h=Q(n,new Nt(.016,.016,.005,14),kn,[l.x,l.y-.014,l.z+.018],[Math.PI/2,0,0]);Q(h,new Pt(.009,.009,.001,1,3e-4),Sf,[0,.003,0],[Math.PI/2,0,0]),i.push({pivot:o,s})}return n.userData.animate=(s,r)=>{i.forEach(({pivot:o,s:a})=>{o.rotation.z=-a*.19+Math.sin(s*(r?9:3.4)+a*.8)*(r?.14:.038),o.rotation.x=Math.sin(s*4+a)*.047})},n}function Rf({suspension:n=!0}={}){let e=new Ce;e.name="\u6728\u661F\u4E0B\u7684\u5C0F\u7D05\u71C8\u7C60",e.position.y=-.066;let t=new Ce;e.add(t);let i=fe("#e84229",{roughness:.62,emissive:"#9c2412",emissiveIntensity:.32});n&&Ni(e,[[0,0,0],[0,-.011,0],[0,-.025,0]],.0021,kn),t.position.y=-.024,an(t,i,[0,-.028,0],[.029,.025,.029]);for(let s of[-.008,-.048])Q(t,new Nt(.015,.015,.006,16),kn,[0,s,0]);for(let s=0;s<8;s++){let r=s*Math.PI/4,o=[];for(let a=0;a<=10;a++){let c=.21*Math.PI+a*.58*Math.PI/10,l=.0295*Math.sin(c);o.push([l*Math.cos(r),-.028+.025*Math.cos(c),l*Math.sin(r)])}Ni(t,o,.00135,kn)}an(t,kn,[0,-.054,0],[.006,.005,.006]);for(let s=0;s<5;s++){let r=s/5*Math.PI*2;Ni(t,[[.003*Math.cos(r),-.055,.003*Math.sin(r)],[.005*Math.cos(r),-.067,.005*Math.sin(r)]],.0012,kn)}return e}var rs={shirt:"#d68e9c",rib:"#ba7284",skirt:"#a34c59",check:"#a34c59",line:"#f1cc77",green:"#a34c59",lace:"#a34c59"},El=new Map;function vl(n,e,t,i,s){n.fillStyle=s,n.beginPath();for(let r=0;r<10;r++){let o=r*Math.PI/5-Math.PI/2,a=r%2?i*.43:i,c=e+Math.cos(o)*a,l=t+Math.sin(o)*a;r?n.lineTo(c,l):n.moveTo(c,l)}n.closePath(),n.fill()}function oa(n,e,t,i,s){n.strokeStyle=s,n.lineWidth=1.5;for(let r=0;r<12;r++){let o=r*Math.PI/6;n.beginPath(),n.moveTo(e+Math.cos(o)*i*.25,t+Math.sin(o)*i*.25),n.lineTo(e+Math.cos(o)*i,t+Math.sin(o)*i),n.stroke()}}function Dx(n){oa(n,0,88,33,"#f8d486"),vl(n,-36,135,8,"#f8d486"),vl(n,31,44,7,"#f8d486")}function Ml(n,e){if(!El.has(n)){let t=document.createElement("canvas");t.width=512,t.height=256,e(t.getContext("2d"));let i=new Ht(t);i.colorSpace=ot,i.wrapS=sn,i.anisotropy=4,El.set(n,i)}return fe("#ffffff",{map:El.get(n),roughness:.89,side:lt})}function Ux(){return Ml("shirt",n=>{n.fillStyle=rs.shirt,n.fillRect(0,0,512,256),n.fillStyle=rs.rib,n.fillRect(0,0,512,21),n.fillRect(0,232,512,24);for(let e=2;e<512;e+=6){n.fillStyle="rgba(96,51,67,.08)",n.fillRect(e,0,1,256),n.strokeStyle="rgba(255,239,232,.15)",n.lineWidth=1,n.beginPath();for(let t=24;t<230;t+=7)n.moveTo(e-1,t),n.lineTo(e+1,t+4),n.lineTo(e+3,t);n.stroke()}for(let e of[0,512])n.save(),n.translate(e,28),n.scale(.82,1.12),oa(n,-51,59,13,"#fff1dc"),oa(n,51,59,13,"#fff1dc"),Dx(n),n.restore()})}function Nx(){return Ml("skirt",n=>{n.fillStyle=rs.skirt,n.fillRect(0,0,512,256);for(let e=24;e<512;e+=70)for(let t=30;t<235;t+=62)vl(n,e+(t%2?12:0),t,7,"#f2cf80");n.fillStyle="#e9bc67",n.fillRect(0,0,512,8);for(let e=0;e<256;e+=3)n.fillStyle="rgba(250,231,222,.045)",n.fillRect(0,e,512,1)})}function Ox(){let n=[],e=[],t=[],s=[[.128,.392,0],[.14,.359,.006],[.154,.325,.011],[.17,.278,.016],[.18,.231,.02],[.182,.21,.021],[.17,.208,.012]],r=[0,.3,.63,.92,1,.57,.15,0];for(let[a,[c,l,h]]of s.entries())for(let u=0;u<=96;u++){let f=u/96*2*Math.PI,d=c+h*r[u%8];if(n.push(d*Math.sin(f),l+.004*r[u%8]*h/.021,.81*d*Math.cos(f)),e.push(u/96,(l-.208)/.184),a===0||u===96)continue;let g=(a-1)*97+u,y=g+96+1;t.push(g,y,g+1,y,y+1,g+1)}let o=new at;return o.setAttribute("position",new Ye(n,3)),o.setAttribute("uv",new Ye(e,2)),o.setIndex(t),o.computeVertexNormals(),o}function Af(){let n=Ux(),e=fe(rs.rib,{roughness:.88}),t=fe(rs.shirt,{roughness:.88}),i=fe("#bd9b7a",{roughness:.74}),s=fe("#cbaa88",{roughness:.7}),r=fe("#60422f",{roughness:.82}),o=fe(rs.lace,{roughness:.86}),a=Ml("boot-snowflake",c=>{c.scale(2,1),oa(c,128,128,105,rs.lace)});return a.transparent=!0,a.depthWrite=!1,{torso(c,l){Q(c,l([[0,.375],[.134,.375],[.142,.389],[.139,.421],[.127,.472],[.111,.503],[.064,.523],[.048,.524],[0,.523]]),n,[0,0,0],[0,0,0],[1,1,.8]).name="Avery Christmas shirt",Q(c,new _t(.053,.006,8,36),e,[0,.521,0],[Math.PI/2,0,0],[1,.8,1]);let h=Q(c,Ox(),Nx());return h.name="Avery Christmas plaid skirt",h},sleeve(c,l){Q(c,l([[0,-.089],[.047,-.089],[.052,-.08],[.053,-.027],[.047,.013],[.032,.034],[0,.04]],22),t,[0,0,0],[0,0,0],[1,1,1.04]),Q(c,new _t(.047,.006,8,22),e,[0,-.083,0],[Math.PI/2,0,0],[1,1.04,1])},boots(c,l){Q(c,new Pt(.111,.021,.147,3,.009),r,[0,-.249,.024]).name="Avery Christmas boots",Q(c,new Pt(.106,.052,.139,4,.025),i,[0,-.224,.024]),Q(c,new Pt(.097,.043,.075,4,.02),s,[0,-.222,.06]),Q(c,new Pt(.087,.088,.088,4,.022),i,[0,-.176,-.004]),Q(c,new _t(.041,.004,8,24),i,[0,-.151,-.005],[Math.PI/2,0,0]);for(let[h,u]of[[-.16,.043],[-.172,.044],[-.184,.047],[-.196,.054]])for(let f of[-1,1]){let d=new ci(new R(-.023,-.004*f,0),new R(.023,.004*f,0));Q(c,new ut(d,1,.0024,6),o,[0,h,u+f*7e-4])}for(let h of[-1,1]){let u=new pt([[0,0,0],[.014,.007,0],[.026,.008,-.003],[.021,-.003,-.003],[0,0,0]].map(([f,d,g])=>new R(h*f,d,g)));Q(c,new ut(u,10,.0025,6),o,[0,-.156,.053])}Q(c,new mn(.024,.024),a,[l*.04,-.179,.036],[0,l*.68,0])}}}function Cf({countdown:n=Yo(),newYear:e=["cny","lantern"].includes(di()),newYearHeadwear:t=Rr("averyNewYearHeadwear",["clip","band"]),christmas:i=n||di()==="xmas",christmasHeadwear:s=Rr("averyHeadwear",["bow","reindeer"])}={}){let r=e?Af():i?mf():null,o=fe("#f2c4a2",{roughness:.6}),a=fe("#503b32",{roughness:.78,side:lt}),c=fe("#22202a",{roughness:.3}),l=fe("#c0604f"),h=fe("#fdeef2",{roughness:1}),u=fe("#f58fa6",{roughness:.9}),f=new Ce,d=new Ce;f.add(d);let g=(w,L=36)=>new li(w.map(([F,j])=>new ue(F,j)),L),y=r?.torso(d,g)??_f(d,g),m=y.geometry.attributes.position,p=m.clone();for(let w=0;w<m.count;w++){let L=m.getY(w),F=ft.clamp((.4-L)/.13,0,1),j=F*F*(3-2*F);p.setXYZ(w,m.getX(w)*(1+.045*j),L-.078*j,m.getZ(w)*(1+.13*j))}y.geometry.morphAttributes.position=[p],y.updateMorphTargets(),Q(d,new Nt(.045,.05,.06,16),o,[0,.535,0]);function _(w){let L=new Ce;return L.position.set(w,.26,0),d.add(L),Q(L,new Pn(.042,.12,4,14),o,[0,-.06,0]),r?(r.boots(L,Math.sign(w)),L):(vf(L,Math.sign(w)),L)}let x=_(.062),S=_(-.062);function I(w){let L=new Ce;return L.position.set(w,.485,0),d.add(L),Q(L,new tt(.04,12,10),o),Q(L,new Pn(.034,.15,4,12),o,[0,-.1,0]),Q(L,new tt(1,14,10),o,[0,-.215,0],[0,0,0],[.036,.044,.04]),r?r.sleeve(L,g):Ef(L),L}let A=I(.118),C=I(-.118),X=new Ce;X.position.set(0,.76,0),d.add(X);let b=new Ce;X.add(b),b.scale.set(1.05,.97,1);let T=.23,G=w=>(w=ft.clamp(w,0,1),w*w*(3-2*w)),Z=w=>{let L=ft.clamp(w.y/T,-1,1),F=G((-L-.02)/.52),j=G((-L-.6)/.3),le=F*(1-j);return w.x*=1+.1*le+.12*j,w.z*=1+.04*le+.05*j,w},pe=new tt(T,48,32),U=pe.attributes.position;for(let w=0;w<U.count;w++){let L=Z(new R(U.getX(w),U.getY(w),U.getZ(w)));U.setXYZ(w,L.x,L.y,L.z)}U.needsUpdate=!0,pe.computeVertexNormals(),Q(b,pe,o);let z=(w,L,F=T)=>Z(new R(Math.sin(w)*Math.cos(L),Math.sin(L),Math.cos(w)*Math.cos(L)).multiplyScalar(F));function W(w,L,F,j=T){let le=z(L,F,j);return w.position.copy(le),w.quaternion.setFromUnitVectors(new R(0,0,1),le.clone().normalize()),b.add(w),w}let se=(w,L=0)=>{let F=new Ce;return F.add(w),F.rotation.z=L,F},re=[],ie=[];for(let w of[-1,1]){let L=new Xe(new tt(1,16,12),fe("#4b3430",{roughness:.76}));L.scale.set(.024,.034,.012),W(L,w*.33,-.02,T*.995),re.push(L);for(let[F,j,le]of[["#634638",[0,-.1,.75],[.69,.77,.26]],["#302629",[0,.02,.96],[.47,.59,.12]],["#fff9ef",[-.26,.32,1.02],[.19,.15,.1]]]){let xe=new Xe(new tt(1,24,16),new bt({color:F}));xe.position.set(...j),xe.scale.set(...le),L.add(xe)}{let F=[];for(let j=0;j<=16;j++){let le=j/16;F.push(z(w*(.405+.1*le),.015+.055*le*le,T+.006))}ie.push(Q(b,new ut(new pt(F),20,.0035,8,!1),c))}{let F=[],j=[];for(let Me=0;Me<=48;Me++){let Re=Me/48,ee=(Re-.5)*.054,Ue=.009*Math.sin(Math.PI*Re)-.001*Re,P=.006*Math.pow(Math.sin(Math.PI*Re),.48)*(1-.43*Re);for(let Y=0;Y<=8;Y++){let ne=Y/8*2-1,ae=z(w*.33+w*ee/T,.21+(Ue+P*ne)/T,T+.004+.0018*(1-ne*ne));F.push(ae.x,ae.y,ae.z)}}for(let Me=0;Me<48;Me++)for(let Re=0;Re<8;Re++){let ee=Me*9+Re,Ue=ee+8+1;j.push(ee,Ue,ee+1,Ue,Ue+1,ee+1)}let ge=new at;ge.setAttribute("position",new Ye(F,3)),ge.setIndex(j),ge.computeVertexNormals(),Q(b,ge,new bt({color:"#49352e",side:lt}))}{let F=[],j=[],le=[];for(let P=0;P<=12;P++){let Y=P/12;for(let ne=0;ne<=48;ne++){let ae=ne*2*Math.PI/48,Ie=.041*Y*Math.cos(ae),Ge=.025*Y*Math.sin(ae),Je=z(w*.55+Ie/T,-.2+Ge/T,T+.0015);F.push(Je.x,Je.y,Je.z),j.push(.5+.5*Y*Math.cos(ae),.5+.5*Y*Math.sin(ae))}}for(let P=0;P<12;P++)for(let Y=0;Y<48;Y++){let ne=P*49+Y,ae=ne+48+1;le.push(ne,ae,ne+1,ae,ae+1,ne+1)}let Me=new at;Me.setAttribute("position",new Ye(F,3)),Me.setAttribute("uv",new Ye(j,2)),Me.setIndex(le);let Re=document.createElement("canvas");Re.width=Re.height=128;let ee=Re.getContext("2d"),Ue=ee.createRadialGradient(64,64,0,64,64,64);Ue.addColorStop(0,"rgba(239,128,133,0.48)"),Ue.addColorStop(.45,"rgba(239,128,133,0.30)"),Ue.addColorStop(1,"rgba(239,128,133,0)"),ee.fillStyle=Ue,ee.fillRect(0,0,128,128),Q(b,Me,new bt({map:new Ht(Re),transparent:!0,depthWrite:!1,side:lt}))}Q(b,new tt(1,14,10),o,[w*T*1,-.035,0],[0,0,0],[.028,.046,.036])}{let w=new Mt;w.moveTo(-.016,-.018),w.quadraticCurveTo(-.019,-.018,-.017,-.013),w.lineTo(-.003,.023),w.quadraticCurveTo(0,.028,.003,.023),w.lineTo(.017,-.013),w.quadraticCurveTo(.019,-.018,.014,-.018),w.closePath();let L=new Xe(new Kt(w,{depth:.007,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12}),fe("#dc925e"));L.scale.set(.85,.85,.85),W(L,0,-.15,T*.997)}let ye;{let w=Math.PI*.62,L=new Xe(new _t(.036,.0052,8,20,w),l);L.rotation.z=Math.PI+(Math.PI-w)/2,ye=W(se(L),0,-.24,T*.994)}let{mouths:de,smileEyes:we,calmEyes:te}=$o({originalMouth:ye,P:z,HR:T,face:b,mInk:c,mouthPitch:-.24,lashes:!0}),me=w=>(w=Math.max(0,Math.min(1,w)),w*w*(3-2*w));function Pe(w){let L=Math.abs(w),F=[[0,.49],[.45,.48],[.72,.43],[.95,.31],[1.18,-.1],[1.5,-.43],[2.2,-.56],[Math.PI,-.58]],j=-.58;for(let le=1;le<F.length;le++)if(L<=F[le][0]){j=F[le-1][1]+(F[le][1]-F[le-1][1])*me((L-F[le-1][0])/(F[le][0]-F[le-1][0]));break}return j+(1-me(L/1))*(.065*Math.sin(3*w+.4)+.025*Math.cos(7*w))+.045*me((L-1)/.6)*Math.cos(6*w)}{let w=[],L=[];for(let xe=0;xe<=96;xe++){let ge=-Math.PI+2*Math.PI*xe/96,Me=Pe(ge);for(let Re=0;Re<=32;Re++){let ee=Re/32,Ue=Me+(Math.PI/2-Me)*ee,P=.018+.082*me(ee/.12),Y=.023*Math.sin(Math.PI*ee)*Math.cos(9*ge+3*ee),ae=me((Math.abs(ge)-.95)/1.5)*Math.pow(Math.sin(Math.PI*ee),.8)*(.095+.025*Math.cos(11*ge+2.4*ee)),Ie=ge+.48*ee,Ge=.014*Math.sin(Math.PI*ee)*Math.cos(18*Ie),Qe=.033*(1-me(Math.abs(ge)/1.4))*Math.sin(Math.PI*ee)*Math.cos(5*(ge+.65*ee)),Se=T*(1+P+Y+ae+Ge+Qe),D=z(ge,Ue,Se);w.push(D.x,D.y,D.z)}}for(let xe=0;xe<96;xe++)for(let ge=0;ge<32;ge++){let Me=xe*33+ge,Re=Me+32+1;L.push(Me,Re,Me+1,Re,Re+1,Me+1)}let le=new at;le.setAttribute("position",new Ye(w,3)),le.setIndex(L),le.computeVertexNormals(),Q(b,le,a)}function Be(w,L,F,j,le){let xe=[],ge=[];for(let Ue=0;Ue<=40;Ue++){let P=Ue/40,Y=w+(F-w)*P,ne=L+(j-L)*P,ae=le*Math.pow(Math.sin(Math.PI*P),.65);for(let Ie=0;Ie<=20;Ie++){let Ge=Ie/20*2-1,Je=Y+Ge*ae,Qe=T*(1.095+.065*Math.sin(Math.PI*P)*Math.sqrt(Math.max(0,1-Ge*Ge))),Se=z(Je,ne,Qe);xe.push(Se.x,Se.y,Se.z)}}for(let Ue=0;Ue<40;Ue++)for(let P=0;P<20;P++){let Y=Ue*21+P,ne=Y+20+1;ge.push(Y,ne,Y+1,ne,ne+1,Y+1)}let ee=new at;ee.setAttribute("position",new Ye(xe,3)),ee.setIndex(ge),ee.computeVertexNormals(),Q(b,ee,a)}let{band:be,ears:qe}=Mf(T);b.add(be);let ke=new Ce;W(ke,.72,.65,T*1.08),ke.rotation.z=-.25,Q(ke,new tt(1,20,14),h,[0,0,.014],[0,0,0],[.038,.03,.014]);for(let w of[-1,1])Q(ke,new tt(1,14,10),h,[w*.017,.037,.012],[0,0,-w*.22],[.012,.027,.009]),Q(ke,new tt(1,12,8),u,[w*.017,.038,.02],[0,0,-w*.22],[.006,.017,.004]),Q(ke,new tt(.004,10,8),c,[w*.012,.003,.027]);Q(ke,new tt(.004,10,8),u,[0,-.009,.028]);let Fe=tf(["\u5154\u593E","\u5154\u8033"]);be.visible=!e&&!i&&Fe==="\u5154\u8033",ke.visible=!e&&!i&&Fe==="\u5154\u593E";let Ve=be.visible?be:ke,H=n?qo():e?wf():null,ve;if(e){b.add(H),H.visible=t==="band",H.userData.keep=1,ve=new Ce,ve.userData.keep=1;let w=Rf({suspension:!1});w.position.set(-.014,.035,.006),w.scale.set(1.15,1.15,.16),ve.add(w),Q(ve,new rn(.082,.009,.006),fe("#d8aa56"),[0,0,.006]);let L=new Mt;for(let F=0;F<8;F++){let j=F*Math.PI/4,le=F%2?.006:.019,xe=.031+Math.cos(j)*le,ge=.005+Math.sin(j)*le;F?L.lineTo(xe,ge):L.moveTo(xe,ge)}L.closePath(),Q(ve,new Kt(L,{depth:.002,bevelEnabled:!1}),fe("#e8b44d"),[0,0,.008]),W(ve,.72,.83,T*1.105),ve.visible=t!=="band",Ve=t==="band"?H:ve}n&&(b.add(H),be.visible=!1,ke.visible=!1,Ve=H),!n&&!e&&i&&(s==="reindeer"?(Ve=ia("reindeer"),Ve.scale.set(1.05,1,1.04),Ve.position.set(0,.016,.011),b.add(Ve)):(Ve=W(pf(),.72,.65,T*1.1),Ve.rotateZ(-.21)));let oe=[...new Set(Object.values(de)),...we,...te,...re,...ie];for(let w of oe)w.userData.keep=1,w.traverse(L=>{L.userData.noMerge=1,L.userData.keep=1});let $="\u539F\u7248",Te=Qo(w=>{$=w;for(let F of te)F.visible=w==="\u9589\u773C";let L=w==="\u5FAE\u7B11"||w==="\u958B\u5FC3\u5927\u7B11";for(let F of new Set(Object.values(de)))F.visible=F===de[w];for(let F of we)F.visible=L&&w!=="\u9589\u773C";for(let F of ie)F.visible=!L&&w!=="\u9589\u773C";for(let F of re)F.visible=!L&&w!=="\u9589\u773C"}),ce=0,v=2;Ko([A,C],[x,S],y);let E=Jo(f,{avery:!0},.98,sl*.8);return E.react=Te.react,E.setHeadwear=w=>{e&&(H.visible=w==="band",ve.visible=w!=="band")},E.anim=(w,L)=>{ce+=w,H?.userData.animate?.(ce,L.walk);let F=L.walk,j=L.wave,le=F?Math.sin(L.ph):0;x.rotation.x=le*.5,S.rotation.x=-le*.5,d.position.y=F?Math.abs(Math.cos(L.ph))*.02:Math.sin(ce*2)*.004,d.rotation.z=F?Math.sin(L.ph)*.03:0,y.rotation.y=F?Math.sin(L.ph)*.06:0,A.rotation.x=-le*.45,A.rotation.z=.2,C.rotation.x=j?-.5:le*.45,C.rotation.z=j?-2.2+Math.sin(ce*9)*.3:-.2,X.rotation.z=j?Math.sin(ce*4.5)*.05:0,X.rotation.y=F||j?0:Math.sin(ce*.6)*.12;let xe=F?Math.sin(L.ph*2)*.05:Math.sin(ce*2)*.015;qe[0].rotation.x=xe,qe[1].rotation.x=xe*.8,v-=w;let ge=v<0;v<-.12&&(v=2.5+Math.random()*2.5);for(let Me of re)Me.scale.y=ge?.004:.034},jo(E,{body:d,head:X,arms:[A,C],legs:[x,S],skin:o,avery:!0,expressions:Te,face:b,headwear:Ve,radius:T,dress:y}),E}var Zn=n=>document.querySelector(n),ca=Zn("main"),nn=new Po,Jn=new Fs(-1,1,1,-1,.01,40),mi=new pr({antialias:!0,precision:"highp"}),gi=new Xo(Jn,mi.domElement);ca.append(mi.domElement);mi.setPixelRatio(Math.min(2,devicePixelRatio));gi.enablePan=!1;gi.maxPolarAngle=1.54;gi.minZoom=.6;gi.maxZoom=4;var{sin:zt,cos:_n,PI:gn}=Math,Ln=(...n)=>new R(...n),aa=(n,e,t)=>ft.smoothstep(t,n,e),Hf=new Bo(16773333,2.1);Hf.position.set(-3,6,4);nn.add(Hf,new Fo(16776190,16772051,1.65));nn.background=new it(12183278);nn.fog=new Co(13495274,.105);function os(n,e=0,t=0,i=0){let s=new Ce;return n.add(s),s.position.set(e,t,i),s}var Fx=new tt(1,16,12),bl=new Map;function jt(n,e,t,i,s,r,o=r,a=r,c=Fx){bl.has(e)||bl.set(e,e.isMaterial?e:new Ct({color:e}));let l=new Xe(c,bl.get(e));return l.scale.set(r,o,a),l.position.set(t,i,s),n.add(l),l}var Pf=[7649152,5347700,10144889],Bx=[16746086,16775391,16758182];jt(nn,11982988,0,-.15,0,25,.15,25);function Df(n,e,t,i,s,r){let o=os(n,e,t,i);for(let a=0;a<5;a++){let c=a*1.257;jt(o,r,s*zt(c),s*_n(c),0,s*.78,s,s*.54).rotation.z=-c}return jt(o,16761675,0,0,s*.4,s*.68),o}for(let n=0;n<36;n++){let e=n*gn/18,t=1.4*zt(e),i=1.4*_n(e);jt(nn,Pf[n%3],t,0,i,.28,.19+.09*zt(n*7),.28),n%3===0&&i<-.6&&(jt(nn,9792329,t,.29,i,.055,.54,.055),jt(nn,Pf[(n+1)%3],t,.82+.14*zt(n),i,.37,.46,.37)),jt(nn,5802321,1.12*zt(e),.017,1.12*_n(e),.005,.036,.005);let s=Df(nn,1.12*zt(e),.045,1.12*_n(e),.027,Bx[n%3]);s.rotation.y=e+gn,s.rotation.x=-.5}for(let n=0;n<16;n++){let e=n*2.4;jt(nn,10209141,.47*zt(e),0,.47*_n(e),.048,.004,.019).rotation.y=e}var Uf=new Map;await Promise.all("dress cotton waist legs print glow256 glow64 orbit twill glow128".split(" ").map(async n=>{let e=new Image;e.src="../garden/dist/"+n+".png";try{await e.decode(),Uf.set(n,e)}catch{}}));window.preTex=(n,e)=>{let t=new xn(Uf.get(n)||e);return t.needsUpdate=!0,t.anisotropy=1,t};var Nf={christmas:!1,newYear:!1,countdown:!1},vt=Cf(Nf),tn=uf(Nf),Sl=["\u5439\u6CE1\u6CE1","\u9577\u6905\u9EDE\u5FC3","\u5674\u6CC9\u8A31\u9858","\u64BF\u82B1\u9001\u5E02\u9577","\u8DF3\u683C\u5B50","\u4E92\u770B\u7B11","\u5FAE\u7B11\u9EDE\u982D","\u5DE6\u53F3\u6643","\u62CD\u624B","\u727D\u8D77\u624B"],zx=["bubbles","bench","wish","flower","hop","smileEach","nodEach","swayEach","clapShort","takeHand"],Ir=[14,20,13,14,12,3,3,3.6,3,4],Of=Sl.map(()=>os(nn)),[Ff,Ys,as,Gx,If]=Of;function Lr(n,e,t,i,s,r,o,a){return jt(n,e,t,i,s,1,1,1,new rn(r,o,a))}function Kn(n,e,t,i,s,r,o){return jt(n,e,t,i,s,1,1,1,new Nt(r,r,o,28))}function Bf(n,e,t,i,s,r,o){return jt(n,e,t,i,s,1,1,1,new _t(r,o,8,32))}var Pr=os(Ff);Kn(Pr,16749396,0,.027,0,.005,.06);var kx=Bf(Pr,16292679,0,.078,0,.023,.004),Vx=Array.from({length:9},(n,e)=>{let t=os(Ff);return jt(t,new No({color:[10944511,16760814,12369919][e%3],transparent:!0,opacity:.42,depthWrite:!1}),0,0,0,.038),jt(t,16777215,-.014,.019,.027,.008,.004,.004),t});for(let n=0;n<4;n++)Lr(Ys,12020536,0,.093,-.069+.046*n,.77,.019,.041);for(let n=0;n<3;n++)Lr(Ys,14128462,0,.15+.05*n,-.104,.77,.044,.02);for(let n of[-1,1]){for(let e of[-.065,.065])Lr(Ys,3170645,n*.32,.046,e,.034,.092,.032);Lr(Ys,3170645,n*.32,.17,-.119,.025,.2,.025)}var Wx=[tn,vt].map(()=>{let n=os(Ys),e=os(Ys);jt(n,15838550,0,0,0,.032,.032,.011);for(let t=0;t<5;t++)jt(n,8471079,.018*_n(t*2.51),.018*zt(t*2.51),.01,.004);return Kn(e,5222041,0,0,0,.025,.066),Kn(e,16774876,0,.034,0,.028,.008),Kn(e,15564885,0,.054,0,.003,.036),{cookie:n,cup:e}}),wl=15323298,zf=5753311;Kn(as,wl,0,.052,.3,.225,.1);Kn(as,zf,0,.105,.3,.207,.01);Bf(as,16772037,0,.109,.3,.218,.014).rotation.x=gn/2;Kn(as,wl,0,.16,.3,.038,.115);Kn(as,wl,0,.214,.3,.09,.024);var Xx=Array.from({length:32},()=>jt(as,zf,0,0,0,.009,.015,.009)),qx=[tn,vt].map(()=>Kn(as,16759040,0,0,0,.019,.006)),qs=os(Gx);Kn(qs,4621385,0,.008,0,.004,.104);Df(qs,0,.064,0,.023,16741980);jt(qs,7976521,.012,.02,0,.02,.008,.006).rotation.z=.5;var Yx=Array.from({length:6},(n,e)=>{let t=.17+(e%2?.034:-.034),i=-.45+e*.18,s=Lr(If,[16756342,16639130,9229005][e%3],t,.004,i,.168,.007,.168);for(let r=0;r<=e;r++)jt(If,16775138,t+(r%3-1)*.036,.009,i+(Math.floor(r/3)-.5)*.044,.011,.002,.011);return s});for(let n of[tn,vt])n.hips=n.r.legs.map(e=>e.position.clone()),nn.add(n.obj),n.sh=jt(nn,9615213,0,.002,0,.12,.002,.067),n.s=n===vt?.448:.56;var Xt=0,It=0,ha=!1,Tl=!1,Rl=0,la=Zn("input"),Gf=n=>n.getWorldPosition(Ln()),Xs=(n,e)=>Gf(n.r.rigs[e].palm);function pi(n,e,t,i,s,r){n.r.poseHand(n.r.rigs[e],Ln(t,i,s),r,!0)}function kf(n){let e=(c,l)=>aa(c,l,It),t=(c,l,h,u)=>e(c,l)-e(h,u),i=Ir[Xt],s=t(0,.55,i-.55,i),r=zt(It*gn*2),o=(...c)=>{Zn("b").textContent=c.filter((l,h)=>h%2===0)[c.filter((l,h)=>h%2&&It>l).length]};for(let[c,l]of[tn,vt].entries()){let{head:h,body:u,legs:f,knees:d,ankles:g,dress:y}=l.r;l.obj.position.set(c?.188:-.188,0,0),l.obj.rotation.y=(c?-1:1)*.25,l.r.legs.forEach((m,p)=>m.position.copy(l.hips[p])),l.anim(n,{walk:!1,ph:It,face:Xt===9?It>3.14+c*.1?"smile":"normal":Xt===2&&It>6&&It<9?"calm":s>.3?"smile":"normal"}),h.rotation.set(0,0,0),u.position.set(0,.004*zt(3*It+c),0),u.rotation.set(0,0,0),f.forEach((m,p)=>{m.rotation.set(0,0,0),d[p].rotation.set(0,0,0),g[p].rotation.set(0,0,0)}),y&&(y.scale.z=1,y.morphTargetInfluences[0]=0)}function a(c,l){for(let h of[0,1])pi(c,h,(h?-1:1)*(.03+.082*(1+_n(l))),.445,.152,s)}switch(Xt){case 0:{o("\u62FF\u8D77\u6CE1\u6CE1\u68D2",1.8,"Avery \u5439\u6CE1\u6CE1",6,"\u5E02\u9577\u4F38\u624B\u78B0\u6CE1\u6CE1",11,"\u6536\u597D\u6CE1\u6CE1\u68D2");let c=t(.5,2,10,12);pi(vt,1,-.091,.472,.205,c),vt.r.head.rotation.set(.16*c,-.39*c,0),Pr.position.copy(Xs(vt,1)),Pr.scale.setScalar(t(.3,1,11.6,12.5)),Pr.rotation.set(.57,-.64,0,"YXZ");let l=t(5,6.5,7,8);pi(tn,0,.273,.57,.112,l),tn.r.head.rotation.set(-.23*c,.48*c,0),Vx.forEach((h,u)=>{let f=It-2-u*.86,d=f/3.1;h.visible=d>0&&d<1;let g=Gf(kx).add(Ln(-.006,0,.009)),y=u===2?Ln(-.024,.316,.028):Ln(-.37+.15*_n(u),.61+.11*zt(u),.24+.037*_n(u));h.position.copy(g.lerp(y,d)),h.position.y+=.045*zt(gn*d),h.position.z+=.065*zt(gn*d),h.scale.setScalar((.8+.23*zt(u))*aa(0,.17,d)*(1-aa(.93,1,d)))});break}case 1:{o("\u8F49\u8EAB\u5750\u4E0B",3,"\u62FF\u51FA\u9905\u4E7E",5,"\u54AC\u4E00\u53E3\uFF0C\u6162\u6162\u56BC",10,"\u62FF\u8D77\u98F2\u6599",12,"\u559D\u4E00\u53E3",16,"\u653E\u4E0B\u676F\u5B50",18,"\u4E00\u8D77\u8D77\u8EAB");for(let[c,l]of[tn,vt].entries()){let h=t(.6,2.8,17.4,19.6),{legs:u,knees:f,ankles:d,dress:g,head:y,body:m}=l.r;l.obj.rotation.y=0,l.obj.position.z=.202-.177*h,m.position.y=(.113/l.s-.26)*h,u.forEach((I,A)=>{I.rotation.x=-1.53*h,f[A].rotation.x=1.47*h,d[A].rotation.x=.06*h}),g&&(g.morphTargetInfluences[0]=h,g.scale.z=1+.18*h);let p=t(4,5,5.5,6.2)+t(7,8,8.5,9),_=t(11,12,14.5,16),{cookie:x,cup:S}=Wx[c];pi(l,0,.125-.058*p,.34+.15*p,.15+.03*p,t(2.7,4,9,10)),pi(l,1,-.127+.055*_,.332+.103*_,.15+.046*_,t(10,11,16,17)),y.rotation.x=.21*p+.12*_+.045*r*t(5,5.3,9,9.4),x.position.copy(Xs(l,0)).add(Ln(-.014,.021+.039*p,.006)),x.scale.setScalar(t(3,3.5,8.24,8.5)-.34*t(5.23,5.45,8.24,8.5)),S.position.copy(Xs(l,1)).add(Ln(.018,.036*_,.01)),S.scale.setScalar(t(10,10.7,16,16.8)),S.rotation.x=-.29*_}break}case 2:{o("\u62FF\u51FA\u5E78\u904B\u786C\u5E63",3,"\u628A\u786C\u5E63\u62CB\u9032\u6C34\u6C60",5,"\u96D9\u624B\u5408\u5341",6,"\u9589\u773C\u8A31\u9858",9,"\u775C\u958B\u773C\u775B\uFF0C\u7B11\u4E00\u7B11"),Xx.forEach((c,l)=>{let h=(It*1.27+l/32)%1,u=l%8*gn/4;c.position.set(.15*h*_n(u),.23+.45*h*(1-h)-.117*h,.3+.15*h*zt(u))});for(let[c,l]of[tn,vt].entries()){let h=c?-1:1,u=t(.5,2,3.3,4.6),f=t(4.8,6,9.4,11),d=aa(3,4.2,It);l.obj.rotation.y=.57*h,l.r.head.rotation.x=.23*(f+u);for(let y of[0,1])pi(l,y,(y?-1:1)*(.116-.087*f),.444+.13*d*u,.155,f+(c===y?u:0));let g=qx[c];g.position.copy(Xs(l,c)).lerp(Ln(-h*.092,.11,.28),d),g.position.y+=.2*zt(d*gn),g.rotation.x=It*9,g.scale.setScalar(t(.6,1,4.14,4.3))}break}case 3:{o("\u770B\u898B\u5C0F\u82B1",1,"Avery \u5F4E\u8170\u64BF\u82B1",4,"\u8D70\u5411\u5E02\u9577",7,"\u628A\u82B1\u9001\u7D66\u5E02\u9577",9,"\u5E02\u9577\u63A5\u904E\u82B1",11,"\u7B11\u8457\u9053\u8B1D");let c=t(.7,2.3,2.85,4),l=e(4,7),h=zt(4*gn*l),u=t(6.3,7.6,9.3,10.5),f=t(7.3,8.5,10,11.6);vt.obj.position.x=.398-.234*l,vt.obj.rotation.y=-.55-.55*l,tn.obj.rotation.y=1.1;let d=1.16*c;vt.r.body.position.y=-.203*(1-_n(d))+.017*Math.abs(h),vt.r.body.rotation.x=.48*c,vt.r.legs.forEach((p,_)=>{p.rotation.x=-d-.48*c+(_?1:-1)*h*.42,vt.r.knees[_].rotation.x=2*d,vt.r.ankles[_].rotation.x=-d}),vt.r.head.rotation.x=.22*c,tn.r.head.rotation.x=.18*s+.16*zt(gn*e(10.6,11.8)),pi(vt,1,-.136,.29+.26*u,.081+.11*u,c+t(2.9,4,9.3,10.6)*(1-c)),pi(tn,0,.13,.389,.19,f);let g=Ln(-.005,.213,.082);vt.obj.position.x-=.036*u,tn.obj.position.x+=.038*f,vt.holdHand(-1,g,u),tn.holdHand(1,g,f);let y=Xs(vt,1),m=Xs(tn,0);qs.position.copy(Ln(.318,.043,.027)).lerp(y,e(2,2.4)).lerp(m,e(8.1,8.8)),qs.rotation.z=.5*(1-l)-.27*l,qs.scale.setScalar(1-e(12.6,13.5));break}case 4:{o("\u55AE\u8173\u6E96\u5099",1.4,"\u4E00\u683C\u4E00\u683C\u8DF3",8.8,"\u96D9\u8173\u843D\u5730",10,"\u4E00\u8D77\u62CD\u624B");let c=5*ft.clamp((It-1.4)/7.6,0,1),l=Math.floor(c),h=c-l,u=4*h*(1-h),f=t(.4,1.4,9,9.8);vt.obj.position.set(.17-.034*_n(gn*c),.01+.09*u,-.45+.18*c),vt.obj.rotation.y=0,vt.r.legs[1].rotation.x=-.38*f,vt.r.knees[1].rotation.x=1.44*f,vt.r.head.rotation.x=.26*f;for(let d of[0,1])pi(vt,d,(d?-1:1)*.309,.442+.08*u,.03,f);It>9.8&&a(vt,It*9),tn.obj.rotation.y=1.12-.65*c/5,a(tn,9*It),Yx.forEach((d,g)=>d.scale.y=g===l?1.7:1);break}default:Zn("b").textContent=Sl[Xt];for(let[c,l]of[tn,vt].entries()){let h=c?-1:1,u=l.r.head;if(Xt<=6&&(u.rotation.y=h*.76*s,u.rotation.x=(c?-.18:.18)*s+(Xt===6?.27*s*(1-_n(4*gn*e(.55,2.4)))/2:0),u.rotation.z=h*.09*s),Xt===7){let{body:f,legs:d}=l.r,g=.315,y=4*gn*(It-.09*c)/i,m=(c?.122:.106)*zt(y)*s;f.rotation.z=m,f.position.set(g*zt(m),g*(1-_n(m)),0),d.forEach((p,_)=>{p.position.copy(l.hips[_]).sub(f.position).applyAxisAngle(Ln(0,0,1),-m),p.rotation.z=-m}),u.rotation.z=.038*s*zt(y-.43)-.52*m}if(Xt===8&&a(l,6*gn*It/i),Xt===9){o("\u727D\u8D77\u624B",1.15,"\u8F15\u8F15\u524D\u5F8C\u64FA\u624B",2.65,"\u8F49\u982D\u770B\u5C0D\u65B9",3.22,"\u76F8\u8996\u800C\u7B11");let f=e(.18,1.1),d=zt(2*gn*(It-1.08)/1.32)*t(1.05,1.41,2.39,2.88),g=e(2.52+.12*c,3.21+.12*c);l.obj.rotation.y=h*.09,l.obj.position.x=-h*(.164-.027*e(0,.85)),u.rotation.set((c?-.19:.19)*g,h*1.04*g,h*.068*e(3.13,3.65)),l.holdHand(h,Ln(0,.186+.014*d*d,.024+.055*d),f)}}}for(let c of[tn,vt])c.sh.position.set(c.obj.position.x,.002,c.obj.position.z);la.value=It,Zn("time").textContent=It.toFixed(1)+" / "+i+" s",gi.update(),mi.render(nn,Jn)}function Vf(){let n=ca.clientWidth,e=ca.clientHeight,t=Math.max(Xt===4?.62:.46,(Xt===3?.64:.51)*e/n)/(Rl===2?1.18:1);Object.assign(Jn,{left:-t*n/e,right:t*n/e,top:t,bottom:-t}),Jn.updateProjectionMatrix(),mi.setSize(n,e),mi.render(nn,Jn)}gi.addEventListener("change",()=>{ha&&mi.render(nn,Jn)});function Wf(n){Rl=n,Jn.zoom=1,gi.target.set(Xt===3?.08:0,.26,0),Jn.position.set(0,n===1?2.6:Xt===4?2:1.17,3),Vf(),gi.update(),mi.render(nn,Jn)}function ua(n){ha=n,Zn("#play").textContent=n?"\u7E7C\u7E8C":"\u66AB\u505C"}function fa(n){Xt=n,It=0,la.max=Ir[n],Of.forEach((e,t)=>e.visible=t===n),document.querySelectorAll("nav button").forEach((e,t)=>e.classList.toggle("on",n===t)),Wf(Rl),ua(!1)}Sl.forEach((n,e)=>{let t=document.createElement("button");t.textContent=n,t.onclick=()=>fa(e),document.querySelectorAll("nav")[e<5?0:1].append(t)});["front","topview","near"].forEach((n,e)=>Zn("#"+n).onclick=()=>Wf(e));Zn("#play").onclick=()=>It>=Ir[Xt]?fa(Xt):ua(!ha);Zn("#again").onclick=()=>fa(Xt);Zn("#slow").onclick=n=>n.target.classList.toggle("on",Tl=!Tl);la.oninput=()=>{ua(!0),It=+la.value,kf(0)};new ResizeObserver(Vf).observe(ca);fa(Math.max(0,zx.indexOf(location.hash.slice(1))));var Lf=performance.now();function Xf(n){let e=Math.min(.06,(n-Lf)/1e3);Lf=n,ha?gi.update()&&mi.render(nn,Jn):(It=Math.min(Ir[Xt],It+e*(Tl?.43:1)*[1,1.25,1.25,1.5,1.5,1,1,1,1,1][Xt]),kf(e),It>=Ir[Xt]&&ua(!0)),requestAnimationFrame(Xf)}requestAnimationFrame(Xf);
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
