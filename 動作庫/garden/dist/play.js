var es={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kf=0,Rl=1,Vf=2;var iu=1,Wf=2,ni=3,vi=0,mn=1,lt=2;var xi=0,Ps=1,Al=2,Cl=3,Pl=4,Xf=5,ki=100,qf=101,Yf=102,Il=103,Ll=104,Zf=200,Jf=201,Kf=202,$f=203,Za=204,Ja=205,jf=206,Qf=207,ed=208,td=209,nd=210,id=211,sd=212,rd=213,od=214,ad=0,cd=1,ld=2,ao=3,hd=4,ud=5,fd=6,dd=7,su=0,pd=1,md=2,_i=0,gd=1,yd=2,xd=3,_d=4,Ed=5,vd=6;var ru=300,Hs=301,Ds=302,Ka=303,$a=304,Bo=306,tn=1e3,On=1001,ja=1002,un=1003,Hl=1004;var pa=1005;var wn=1006,Md=1007;var lr=1008;var Ei=1009,bd=1010,Td=1011,Uc=1012,ou=1013,gi=1014,yi=1015,hr=1016,au=1017,cu=1018,Xi=1020,Sd=1021,Fn=1023,wd=1024,Rd=1025,qi=1026,Us=1027,Ad=1028,lu=1029,Cd=1030,hu=1031,uu=1033,ma=33776,ga=33777,ya=33778,xa=33779,Dl=35840,Ul=35841,Nl=35842,Ol=35843,fu=36196,Fl=37492,Bl=37496,zl=37808,Gl=37809,kl=37810,Vl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,Jl=37817,Kl=37818,$l=37819,jl=37820,Ql=37821,_a=36492,eh=36494,th=36495,Pd=36283,nh=36284,ih=36285,sh=36286;var co=2300,lo=2301,Ea=2302,rh=2400,oh=2401,ah=2402;var du=3e3,Yi=3001,Id=3200,Ld=3201,pu=0,Hd=1,Rn="",rt="srgb",si="srgb-linear",Nc="display-p3",zo="display-p3-linear",ho="linear",Nt="srgb",uo="rec709",fo="p3";var as=7680;var ch=519,Dd=512,Ud=513,Nd=514,mu=515,Od=516,Fd=517,Bd=518,zd=519,Qa=35044,Oc=35048;var lh="300 es",ec=1035,ii=2e3,po=2001,qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hh=1234567,ir=Math.PI/180,ur=180/Math.PI;function Xn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Zt(n,e,t){return Math.max(e,Math.min(t,n))}function Fc(n,e){return(n%e+e)%e}function Gd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function kd(n,e,t){return n!==e?(t-n)/(e-n):0}function sr(n,e,t){return(1-t)*n+t*e}function Vd(n,e,t,i){return sr(n,e,1-Math.exp(-t*i))}function Wd(n,e=1){return e-Math.abs(Fc(n,e*2)-e)}function Xd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function qd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Yd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zd(n,e){return n+Math.random()*(e-n)}function Jd(n){return n*(.5-Math.random())}function Kd(n){n!==void 0&&(hh=n);let e=hh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $d(n){return n*ir}function jd(n){return n*ur}function tc(n){return(n&n-1)===0&&n!==0}function Qd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ep(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ht={DEG2RAD:ir,RAD2DEG:ur,generateUUID:Xn,clamp:Zt,euclideanModulo:Fc,mapLinear:Gd,inverseLerp:kd,lerp:sr,damp:Vd,pingpong:Wd,smoothstep:Xd,smootherstep:qd,randInt:Yd,randFloat:Zd,randFloatSpread:Jd,seededRandom:Kd,degToRad:$d,radToDeg:jd,isPowerOfTwo:tc,ceilPowerOfTwo:Qd,floorPowerOfTwo:mo,setQuaternionFromProperEuler:ep,normalize:wt,denormalize:Wn},ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],_=s[1],y=s[4],M=s[7],P=s[2],w=s[5],R=s[8];return r[0]=o*x+a*_+c*P,r[3]=o*m+a*y+c*w,r[6]=o*p+a*M+c*R,r[1]=l*x+h*_+u*P,r[4]=l*m+h*y+u*w,r[7]=l*p+h*M+u*R,r[2]=f*x+d*_+g*P,r[5]=f*m+d*y+g*w,r[8]=f*p+d*M+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(va.makeScale(e,t)),this}rotate(e){return this.premultiply(va.makeRotation(-e)),this}translate(e,t){return this.premultiply(va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},va=new mt;function gu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tp(){let n=go("canvas");return n.style.display="block",n}var uh={};function rr(n){n in uh||(uh[n]=!0,console.warn(n))}var fh=new mt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dh=new mt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Lr={[si]:{transfer:ho,primaries:uo,toReference:n=>n,fromReference:n=>n},[rt]:{transfer:Nt,primaries:uo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[zo]:{transfer:ho,primaries:fo,toReference:n=>n.applyMatrix3(dh),fromReference:n=>n.applyMatrix3(fh)},[Nc]:{transfer:Nt,primaries:fo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(dh),fromReference:n=>n.applyMatrix3(fh).convertLinearToSRGB()}},np=new Set([si,zo]),Rt={enabled:!0,_workingColorSpace:si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!np.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Lr[e].toReference,s=Lr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Lr[n].primaries},getTransfer:function(n){return n===Rn?ho:Lr[n].transfer}};function Is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cs,yo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cs===void 0&&(cs=go("canvas")),cs.width=e.width,cs.height=e.height;let i=cs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Is(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Is(t[i]/255)*255):t[i]=Is(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ip=0,xo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Xn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ba(s[o].image)):r.push(ba(s[o]))}else r=ba(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ba(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sp=0,gn=class n extends qn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=On,s=On,r=wn,o=lr,a=Fn,c=Ei,l=n.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Xn(),this.name="",this.source=new xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Yi?rt:Rn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tn:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tn:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===rt?Yi:du}set encoding(e){rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Yi?rt:Rn}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=ru;gn.DEFAULT_ANISOTROPY=1;var Qt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(d+1)/2,P=(p+1)/2,w=(h+f)/4,R=(u+x)/4,N=(g+m)/4;return y>M&&y>P?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=R/i):M>P?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=N/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=N/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends qn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(rr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Yi?rt:Rn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new gn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends nc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_o=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ic=class extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let P=Math.sqrt(y),w=Math.atan2(P,p*_);m=Math.sin(m*w)/P,a=Math.sin(a*w)/P}let M=a*_;if(c=c*m+f*M,l=l*m+d*M,h=h*m+g*M,u=u*m+x*M,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new A,ph=new kt,Ji=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hr.copy(i.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),Dr.subVectors(this.max,Ks),ls.subVectors(e.a,Ks),hs.subVectors(e.b,Ks),us.subVectors(e.c,Ks),ui.subVectors(hs,ls),fi.subVectors(us,hs),Oi.subVectors(ls,us);let t=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Oi.z,Oi.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Oi.z,0,-Oi.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Oi.y,Oi.x,0];return!Sa(t,ls,hs,us,Dr)||(t=[1,0,0,0,1,0,0,0,1],!Sa(t,ls,hs,us,Dr))?!1:(Ur.crossVectors(ui,fi),t=[Ur.x,Ur.y,Ur.z],Sa(t,ls,hs,us,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$n=[new A,new A,new A,new A,new A,new A,new A,new A],Hn=new A,Hr=new Ji,ls=new A,hs=new A,us=new A,ui=new A,fi=new A,Oi=new A,Ks=new A,Dr=new A,Ur=new A,Fi=new A;function Sa(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fi.fromArray(n,r);let a=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),c=e.dot(Fi),l=t.dot(Fi),h=i.dot(Fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var rp=new Ji,$s=new A,wa=new A,fr=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):rp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($s,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(wa)),this.expandByPoint($s.copy(e.center).sub(wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new A,Ra=new A,Nr=new A,di=new A,Aa=new A,Or=new A,Ca=new A,dr=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ra.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),di.copy(this.origin).sub(Ra);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Nr),a=di.dot(this.direction),c=-di.dot(Nr),l=di.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ra).addScaledVector(Nr,f),d}intersectSphere(e,t){jn.subVectors(e.center,this.origin);let i=jn.dot(this.direction),s=jn.dot(jn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,i,s,r){Aa.subVectors(t,e),Or.subVectors(i,e),Ca.crossVectors(Aa,Or);let o=this.direction.dot(Ca),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,e);let c=a*this.direction.dot(Or.crossVectors(di,Or));if(c<0)return null;let l=a*this.direction.dot(Aa.cross(di));if(l<0||c+l>o)return null;let h=-a*di.dot(Ca);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/fs.setFromMatrixColumn(e,0).length(),r=1/fs.setFromMatrixColumn(e,1).length(),o=1/fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(op,e,ap)}lookAt(e,t,i){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),pi.crossVectors(i,_n),pi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),pi.crossVectors(i,_n)),pi.normalize(),Fr.crossVectors(_n,pi),s[0]=pi.x,s[4]=Fr.x,s[8]=_n.x,s[1]=pi.y,s[5]=Fr.y,s[9]=_n.y,s[2]=pi.z,s[6]=Fr.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],y=i[7],M=i[11],P=i[15],w=s[0],R=s[4],N=s[8],v=s[12],b=s[1],F=s[5],X=s[9],fe=s[13],D=s[2],z=s[6],k=s[10],ee=s[14],te=s[3],ne=s[7],de=s[11],le=s[15];return r[0]=o*w+a*b+c*D+l*te,r[4]=o*R+a*F+c*z+l*ne,r[8]=o*N+a*X+c*k+l*de,r[12]=o*v+a*fe+c*ee+l*le,r[1]=h*w+u*b+f*D+d*te,r[5]=h*R+u*F+f*z+d*ne,r[9]=h*N+u*X+f*k+d*de,r[13]=h*v+u*fe+f*ee+d*le,r[2]=g*w+x*b+m*D+p*te,r[6]=g*R+x*F+m*z+p*ne,r[10]=g*N+x*X+m*k+p*de,r[14]=g*v+x*fe+m*ee+p*le,r[3]=_*w+y*b+M*D+P*te,r[7]=_*R+y*F+M*z+P*ne,r[11]=_*N+y*X+M*k+P*de,r[15]=_*v+y*fe+M*ee+P*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,M=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,P=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=t*_+i*y+s*M+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=_*R,e[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*R,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*R,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*R,e[4]=y*R,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*R,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*R,e[8]=M*R,e[9]=(g*u*r-h*x*r-g*i*d+t*x*d+h*i*p-t*u*p)*R,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*R,e[12]=P*R,e[13]=(h*x*s-g*u*s+g*i*f-t*x*f-h*i*m+t*u*m)*R,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,_=c*l,y=c*h,M=c*u,P=i.x,w=i.y,R=i.z;return s[0]=(1-(x+p))*P,s[1]=(d+M)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+p))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+y)*R,s[9]=(m-_)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),a=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);let l=1/r,h=1/o,u=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,t.setFromRotationMatrix(Dn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ii){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(a===ii)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===po)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ii){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(o-r),f=(t+e)*l,d=(i+s)*h,g,x;if(a===ii)g=(o+r)*u,x=-2*u;else if(a===po)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fs=new A,Dn=new Yt,op=new A(0,0,0),ap=new A(1,1,1),pi=new A,Fr=new A,_n=new A,mh=new Yt,gh=new kt,Ns=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gh.setFromEuler(this),this.setFromQuaternion(gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ns.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cp=0,yh=new A,ds=new kt,Qn=new Yt,Br=new A,js=new A,lp=new A,hp=new kt,xh=new A(1,0,0),_h=new A(0,1,0),Eh=new A(0,0,1),up={type:"added"},fp={type:"removed"},cn=class n extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new Ns,i=new kt,s=new A(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new mt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(_h,e)}rotateZ(e){return this.rotateOnAxis(Eh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(_h,e)}translateZ(e){return this.translateOnAxis(Eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Br.copy(e):Br.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(js,Br,this.up):Qn.lookAt(Br,js,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(Qn),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(up)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};cn.DEFAULT_UP=new A(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new A,ei=new A,Pa=new A,ti=new A,ps=new A,ms=new A,vh=new A,Ia=new A,La=new A,Ha=new A,zr=!1,Wi=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Un.subVectors(s,t),ei.subVectors(i,t),Pa.subVectors(e,t);let o=Un.dot(Un),a=Un.dot(ei),c=Un.dot(Pa),l=ei.dot(ei),h=ei.dot(Pa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getUV(e,t,i,s,r,o,a,c){return zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zr=!0),this.getInterpolation(e,t,i,s,r,o,a,c)}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static isFrontFacing(e,t,i,s){return Un.subVectors(i,t),ei.subVectors(e,t),Un.cross(ei).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Un.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),zr=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ps.subVectors(s,i),ms.subVectors(r,i),Ia.subVectors(e,i);let c=ps.dot(Ia),l=ms.dot(Ia);if(c<=0&&l<=0)return t.copy(i);La.subVectors(e,s);let h=ps.dot(La),u=ms.dot(La);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(ps,o);Ha.subVectors(e,r);let d=ps.dot(Ha),g=ms.dot(Ha);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(ms,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return vh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(vh,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(ps,o).addScaledVector(ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Da(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Rt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Rt.workingColorSpace){if(e=Fc(e,1),t=Zt(t,0,1),i=Zt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Da(o,r,e+1/3),this.g=Da(o,r,e),this.b=Da(o,r,e-1/3)}return Rt.toWorkingColorSpace(this,s),this}setStyle(e,t=rt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let i=yu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return Rt.fromWorkingColorSpace(an.copy(this),e),Math.round(Zt(an.r*255,0,255))*65536+Math.round(Zt(an.g*255,0,255))*256+Math.round(Zt(an.b*255,0,255))}getHexString(e=rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=rt){Rt.fromWorkingColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Gr);let i=sr(mi.h,Gr.h,t),s=sr(mi.s,Gr.s,t),r=sr(mi.l,Gr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ot;ot.NAMES=yu;var dp=0,Mi=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=Ps,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ja,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Za&&(i.blendSrc=this.blendSrc),this.blendDst!==Ja&&(i.blendDst=this.blendDst),this.blendEquation!==ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ch&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bt=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new A,kr=new ue,Xt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qa&&(e.usage=this.usage),e}};var vo=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Mo=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var pp=0,Sn=new Yt,Ua=new cn,gs=new A,En=new Ji,Qs=new Ji,jt=new A,at=class n extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?Mo:vo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return Ua.lookAt(e),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Xe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new A,1/0);return}if(e){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(En.min,Qs.min),En.expandByPoint(jt),jt.addVectors(En.max,Qs.max),En.expandByPoint(jt)):(En.expandByPoint(Qs.min),En.expandByPoint(Qs.max))}En.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)jt.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(e,l),jt.add(gs)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<a;b++)l[b]=new A,h[b]=new A;let u=new A,f=new A,d=new A,g=new ue,x=new ue,m=new ue,p=new A,_=new A;function y(b,F,X){u.fromArray(s,b*3),f.fromArray(s,F*3),d.fromArray(s,X*3),g.fromArray(o,b*2),x.fromArray(o,F*2),m.fromArray(o,X*2),f.sub(u),d.sub(u),x.sub(g),m.sub(g);let fe=1/(x.x*m.y-m.x*x.y);isFinite(fe)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-x.y).multiplyScalar(fe),_.copy(d).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(fe),l[b].add(p),l[F].add(p),l[X].add(p),h[b].add(_),h[F].add(_),h[X].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let b=0,F=M.length;b<F;++b){let X=M[b],fe=X.start,D=X.count;for(let z=fe,k=fe+D;z<k;z+=3)y(i[z+0],i[z+1],i[z+2])}let P=new A,w=new A,R=new A,N=new A;function v(b){R.fromArray(r,b*3),N.copy(R);let F=l[b];P.copy(F),P.sub(R.multiplyScalar(R.dot(F))).normalize(),w.crossVectors(N,F);let fe=w.dot(h[b])<0?-1:1;c[b*4]=P.x,c[b*4+1]=P.y,c[b*4+2]=P.z,c[b*4+3]=fe}for(let b=0,F=M.length;b<F;++b){let X=M[b],fe=X.start,D=X.count;for(let z=fe,k=fe+D;z<k;z+=3)v(i[z+0]),v(i[z+1]),v(i[z+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Xt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mh=new Yt,Bi=new dr,Vr=new fr,bh=new A,ys=new A,xs=new A,_s=new A,Na=new A,Wr=new A,Xr=new ue,qr=new ue,Yr=new ue,Th=new A,Sh=new A,wh=new A,Zr=new A,Jr=new A,Ye=class extends cn{constructor(e=new at,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Na.fromBufferAttribute(u,e),o?Wr.addScaledVector(Na,h):Wr.addScaledVector(Na.sub(t),h))}t.add(Wr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(Vr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Vr,bh)===null||Bi.origin.distanceToSquared(bh)>(e.far-e.near)**2))&&(Mh.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(Mh),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,P=y;M<P;M+=3){let w=a.getX(M),R=a.getX(M+1),N=a.getX(M+2);s=Kr(this,p,e,i,l,h,u,w,R,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Kr(this,o,e,i,l,h,u,_,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,P=y;M<P;M+=3){let w=M,R=M+1,N=M+2;s=Kr(this,p,e,i,l,h,u,w,R,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,M=m+2;s=Kr(this,o,e,i,l,h,u,_,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function mp(n,e,t,i,s,r,o,a){let c;if(e.side===mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===vi,a),c===null)return null;Jr.copy(a),Jr.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:n}}function Kr(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,ys),n.getVertexPosition(c,xs),n.getVertexPosition(l,_s);let h=mp(n,e,t,i,ys,xs,_s,Zr);if(h){s&&(Xr.fromBufferAttribute(s,a),qr.fromBufferAttribute(s,c),Yr.fromBufferAttribute(s,l),h.uv=Wi.getInterpolation(Zr,ys,xs,_s,Xr,qr,Yr,new ue)),r&&(Xr.fromBufferAttribute(r,a),qr.fromBufferAttribute(r,c),Yr.fromBufferAttribute(r,l),h.uv1=Wi.getInterpolation(Zr,ys,xs,_s,Xr,qr,Yr,new ue),h.uv2=h.uv1),o&&(Th.fromBufferAttribute(o,a),Sh.fromBufferAttribute(o,c),wh.fromBufferAttribute(o,l),h.normal=Wi.getInterpolation(Zr,ys,xs,_s,Th,Sh,wh,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new A,materialIndex:0};Wi.getNormal(ys,xs,_s,u.normal),h.face=u}return h}var fn=class n extends at{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function g(x,m,p,_,y,M,P,w,R,N,v){let b=M/R,F=P/N,X=M/2,fe=P/2,D=w/2,z=R+1,k=N+1,ee=0,te=0,ne=new A;for(let de=0;de<k;de++){let le=de*F-fe;for(let ye=0;ye<z;ye++){let J=ye*b-X;ne[x]=J*_,ne[m]=le*y,ne[p]=D,l.push(ne.x,ne.y,ne.z),ne[x]=0,ne[m]=0,ne[p]=w>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(ye/R),u.push(1-de/N),ee+=1}}for(let de=0;de<N;de++)for(let le=0;le<R;le++){let ye=f+le+z*de,J=f+le+z*(de+1),he=f+(le+1)+z*(de+1),Ce=f+(le+1)+z*de;c.push(ye,J,Ce),c.push(J,he,Ce),te+=6}a.addGroup(d,te,v),d+=te,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=Os(n[t]);for(let s in i)e[s]=i[s]}return e}function gp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xu(n){return n.getRenderTarget()===null?n.outputColorSpace:Rt.workingColorSpace}var yp={clone:Os,merge:hn},xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},bo=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=class extends bo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ir*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Es=-90,vs=1,sc=class extends cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Es,vs,e,t);s.layers=this.layers,this.add(s);let r=new vn(Es,vs,e,t);r.layers=this.layers,this.add(r);let o=new vn(Es,vs,e,t);o.layers=this.layers,this.add(o);let a=new vn(Es,vs,e,t);a.layers=this.layers,this.add(a);let c=new vn(Es,vs,e,t);c.layers=this.layers,this.add(c);let l=new vn(Es,vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},To=class extends gn{constructor(e,t,i,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Hs,super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rc=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(rr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Yi?rt:Rn),this.texture=new To(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:xi});r.uniforms.tEquirect.value=t;let o=new Ye(s,r),a=t.minFilter;return t.minFilter===lr&&(t.minFilter=wn),new sc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Oa=new A,Ep=new A,vp=new mt,Nn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Oa.subVectors(i,t).cross(Ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Oa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vp.getNormalMatrix(e),s=this.coplanarPoint(Oa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new fr,$r=new A,pr=class{constructor(e=new Nn,t=new Nn,i=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],_=s[13],y=s[14],M=s[15];if(i[0].setComponents(c-r,f-l,m-d,M-p).normalize(),i[1].setComponents(c+r,f+l,m+d,M+p).normalize(),i[2].setComponents(c+o,f+h,m+g,M+_).normalize(),i[3].setComponents(c-o,f-h,m-g,M-_).normalize(),i[4].setComponents(c-a,f-u,m-x,M-y).normalize(),t===ii)i[5].setComponents(c+a,f+u,m+x,M+y).normalize();else if(t===po)i[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if($r.x=s.normal.x>0?e.max.x:e.min.x,$r.y=s.normal.y>0?e.max.y:e.min.y,$r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _u(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Mp(n,e){let t=e.isWebGL2,i=new WeakMap;function s(l,h){let u=l.array,f=l.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,f),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,l),d.count===-1&&g.length===0&&n.bufferSubData(u,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?n.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var dn=class n extends at{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let y=0;y<l;y++){let M=y*u-r;g.push(M,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,M=_+l*(p+1),P=_+1+l*(p+1),w=_+1+l*p;d.push(y,M,w),d.push(M,P,w)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,Sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Np=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`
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
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,M0=`struct PhysicalMaterial {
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
}`,b0=`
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,C0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,Jm=`#define TOON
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
}`,Km=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:bp,alphahash_pars_fragment:Tp,alphamap_fragment:Sp,alphamap_pars_fragment:wp,alphatest_fragment:Rp,alphatest_pars_fragment:Ap,aomap_fragment:Cp,aomap_pars_fragment:Pp,batching_pars_vertex:Ip,batching_vertex:Lp,begin_vertex:Hp,beginnormal_vertex:Dp,bsdfs:Up,iridescence_fragment:Np,bumpmap_pars_fragment:Op,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Gp,color_fragment:kp,color_pars_fragment:Vp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Jp,displacementmap_vertex:Kp,emissivemap_fragment:$p,emissivemap_pars_fragment:jp,colorspace_fragment:Qp,colorspace_pars_fragment:e0,envmap_fragment:t0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:g0,envmap_vertex:r0,fog_vertex:o0,fog_pars_vertex:a0,fog_fragment:c0,fog_pars_fragment:l0,gradientmap_pars_fragment:h0,lightmap_fragment:u0,lightmap_pars_fragment:f0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:y0,lights_toon_pars_fragment:x0,lights_phong_fragment:_0,lights_phong_pars_fragment:E0,lights_physical_fragment:v0,lights_physical_pars_fragment:M0,lights_fragment_begin:b0,lights_fragment_maps:T0,lights_fragment_end:S0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:C0,map_fragment:P0,map_pars_fragment:I0,map_particle_fragment:L0,map_particle_pars_fragment:H0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:U0,morphcolor_vertex:N0,morphnormal_vertex:O0,morphtarget_pars_vertex:F0,morphtarget_vertex:B0,normal_fragment_begin:z0,normal_fragment_maps:G0,normal_pars_fragment:k0,normal_pars_vertex:V0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:J0,opaque_fragment:K0,packing:$0,premultiplied_alpha_fragment:j0,project_vertex:Q0,dithering_fragment:em,dithering_pars_fragment:tm,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:om,shadowmask_pars_fragment:am,skinbase_vertex:cm,skinning_pars_vertex:lm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:fm,specularmap_pars_fragment:dm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:ym,uv_pars_fragment:xm,uv_pars_vertex:_m,uv_vertex:Em,worldpos_vertex:vm,background_vert:Mm,background_frag:bm,backgroundCube_vert:Tm,backgroundCube_frag:Sm,cube_vert:wm,cube_frag:Rm,depth_vert:Am,depth_frag:Cm,distanceRGBA_vert:Pm,distanceRGBA_frag:Im,equirect_vert:Lm,equirect_frag:Hm,linedashed_vert:Dm,linedashed_frag:Um,meshbasic_vert:Nm,meshbasic_frag:Om,meshlambert_vert:Fm,meshlambert_frag:Bm,meshmatcap_vert:zm,meshmatcap_frag:Gm,meshnormal_vert:km,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Zm,meshtoon_frag:Jm,points_vert:Km,points_frag:$m,shadow_vert:jm,shadow_frag:Qm,sprite_vert:eg,sprite_frag:tg},Le={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Vn={basic:{uniforms:hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ot(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:hn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:hn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new ot(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:hn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:hn([Le.points,Le.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:hn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:hn([Le.common,Le.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:hn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:hn([Le.sprite,Le.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:hn([Le.common,Le.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:hn([Le.lights,Le.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Vn.physical={uniforms:hn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var jr={r:0,b:0,g:0};function ng(n,e,t,i,s,r,o){let a=new ot(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(m,p){let _=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,c):y&&y.isColor&&(x(y,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Bo)?(h===void 0&&(h=new Ye(new fn(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Os(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Rt.getTransfer(y.colorSpace)!==Nt,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ye(new dn(2,2),new An({name:"BackgroundMaterial",uniforms:Os(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(y.colorSpace)!==Nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,p){m.getRGB(jr,xu(n)),i.buffers.color.setClear(jr.r,jr.g,jr.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:g}}function ig(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(D,z,k,ee,te){let ne=!1;if(o){let de=x(ee,k,z);l!==de&&(l=de,d(l.object)),ne=p(D,ee,k,te),ne&&_(D,ee,k,te)}else{let de=z.wireframe===!0;(l.geometry!==ee.id||l.program!==k.id||l.wireframe!==de)&&(l.geometry=ee.id,l.program=k.id,l.wireframe=de,ne=!0)}te!==null&&t.update(te,n.ELEMENT_ARRAY_BUFFER),(ne||h)&&(h=!1,N(D,z,k,ee),te!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(te).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(D){return i.isWebGL2?n.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return i.isWebGL2?n.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function x(D,z,k){let ee=k.wireframe===!0,te=a[D.id];te===void 0&&(te={},a[D.id]=te);let ne=te[z.id];ne===void 0&&(ne={},te[z.id]=ne);let de=ne[ee];return de===void 0&&(de=m(f()),ne[ee]=de),de}function m(D){let z=[],k=[],ee=[];for(let te=0;te<s;te++)z[te]=0,k[te]=0,ee[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:ee,object:D,attributes:{},index:null}}function p(D,z,k,ee){let te=l.attributes,ne=z.attributes,de=0,le=k.getAttributes();for(let ye in le)if(le[ye].location>=0){let he=te[ye],Ce=ne[ye];if(Ce===void 0&&(ye==="instanceMatrix"&&D.instanceMatrix&&(Ce=D.instanceMatrix),ye==="instanceColor"&&D.instanceColor&&(Ce=D.instanceColor)),he===void 0||he.attribute!==Ce||Ce&&he.data!==Ce.data)return!0;de++}return l.attributesNum!==de||l.index!==ee}function _(D,z,k,ee){let te={},ne=z.attributes,de=0,le=k.getAttributes();for(let ye in le)if(le[ye].location>=0){let he=ne[ye];he===void 0&&(ye==="instanceMatrix"&&D.instanceMatrix&&(he=D.instanceMatrix),ye==="instanceColor"&&D.instanceColor&&(he=D.instanceColor));let Ce={};Ce.attribute=he,he&&he.data&&(Ce.data=he.data),te[ye]=Ce,de++}l.attributes=te,l.attributesNum=de,l.index=ee}function y(){let D=l.newAttributes;for(let z=0,k=D.length;z<k;z++)D[z]=0}function M(D){P(D,0)}function P(D,z){let k=l.newAttributes,ee=l.enabledAttributes,te=l.attributeDivisors;k[D]=1,ee[D]===0&&(n.enableVertexAttribArray(D),ee[D]=1),te[D]!==z&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,z),te[D]=z)}function w(){let D=l.newAttributes,z=l.enabledAttributes;for(let k=0,ee=z.length;k<ee;k++)z[k]!==D[k]&&(n.disableVertexAttribArray(k),z[k]=0)}function R(D,z,k,ee,te,ne,de){de===!0?n.vertexAttribIPointer(D,z,k,te,ne):n.vertexAttribPointer(D,z,k,ee,te,ne)}function N(D,z,k,ee){if(i.isWebGL2===!1&&(D.isInstancedMesh||ee.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let te=ee.attributes,ne=k.getAttributes(),de=z.defaultAttributeValues;for(let le in ne){let ye=ne[le];if(ye.location>=0){let J=te[le];if(J===void 0&&(le==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),le==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let he=J.normalized,Ce=J.itemSize,Ne=t.get(J);if(Ne===void 0)continue;let Me=Ne.buffer,Ge=Ne.type,ze=Ne.bytesPerElement,Ue=i.isWebGL2===!0&&(Ge===n.INT||Ge===n.UNSIGNED_INT||J.gpuType===ou);if(J.isInterleavedBufferAttribute){let ke=J.data,H=ke.stride,_e=J.offset;if(ke.isInstancedInterleavedBuffer){for(let oe=0;oe<ye.locationSize;oe++)P(ye.location+oe,ke.meshPerAttribute);D.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let oe=0;oe<ye.locationSize;oe++)M(ye.location+oe);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let oe=0;oe<ye.locationSize;oe++)R(ye.location+oe,Ce/ye.locationSize,Ge,he,H*ze,(_e+Ce/ye.locationSize*oe)*ze,Ue)}else{if(J.isInstancedBufferAttribute){for(let ke=0;ke<ye.locationSize;ke++)P(ye.location+ke,J.meshPerAttribute);D.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ke=0;ke<ye.locationSize;ke++)M(ye.location+ke);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let ke=0;ke<ye.locationSize;ke++)R(ye.location+ke,Ce/ye.locationSize,Ge,he,Ce*ze,Ce/ye.locationSize*ke*ze,Ue)}}else if(de!==void 0){let he=de[le];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(ye.location,he);break;case 3:n.vertexAttrib3fv(ye.location,he);break;case 4:n.vertexAttrib4fv(ye.location,he);break;default:n.vertexAttrib1fv(ye.location,he)}}}}w()}function v(){X();for(let D in a){let z=a[D];for(let k in z){let ee=z[k];for(let te in ee)g(ee[te].object),delete ee[te];delete z[k]}delete a[D]}}function b(D){if(a[D.id]===void 0)return;let z=a[D.id];for(let k in z){let ee=z[k];for(let te in ee)g(ee[te].object),delete ee[te];delete z[k]}delete a[D.id]}function F(D){for(let z in a){let k=a[z];if(k[D.id]===void 0)continue;let ee=k[D.id];for(let te in ee)g(ee[te].object),delete ee[te];delete k[D.id]}}function X(){fe(),h=!0,l!==c&&(l=c,d(l.object))}function fe(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:X,resetDefaultState:fe,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:F,initAttributes:y,enableAttribute:M,disableUnusedAttributes:w}}function sg(n,e,t,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,f){if(f===0)return;let d,g;if(s)d=n,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),t.update(u,r,f)}function l(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function rg(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,M=o||e.has("OES_texture_float"),P=y&&M,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:P,maxSamples:w}}function og(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Nn,a=new mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:i,y=_*4,M=p.clippingState||null;c.value=M,M=h(g,f,y,d);for(let P=0;P!==y;++P)M[P]=t[P];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=d;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function ag(n){let e=new WeakMap;function t(o,a){return a===Ka?o.mapping=Hs:a===$a&&(o.mapping=Ds),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ka||a===$a)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new rc(c.height/2);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Fs=class extends bo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rs=4,Rh=[.125,.215,.35,.446,.526,.582],Vi=20,Fa=new Fs,Ah=new ot,Ba=null,za=0,Ga=0,Gi=(1+Math.sqrt(5))/2,Ms=1/Gi,Ch=[new A(1,1,1),new A(-1,1,1),new A(1,1,-1),new A(-1,1,-1),new A(0,Gi,Ms),new A(0,Gi,-Ms),new A(Ms,0,Gi),new A(-Ms,0,Gi),new A(Gi,Ms,0),new A(-Gi,Ms,0)],So=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ba,za,Ga),e.scissorTest=!1,Qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:hr,format:Fn,colorSpace:si,depthBuffer:!1},s=Ph(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cg(r)),this._blurMaterial=lg(r,e,t)}return s}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,Fa)}_sceneToCubeUV(e,t,i,s){let a=new vn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ah),h.toneMapping=_i,h.autoClear=!1;let d=new bt({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),g=new Ye(new fn,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(Ah),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;Qr(s,_*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Hs||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Qr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Fa)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ch[(s-1)%Ch.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ye(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);let p=[],_=0;for(let R=0;R<Vi;++R){let N=R/x,v=Math.exp(-N*N/2);p.push(v),R===0?_+=v:R<m&&(_+=2*v)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let M=this._sizeLods[s],P=3*M*(s>y-Rs?s-y+Rs:0),w=4*(this._cubeSize-M);Qr(t,P,w,3*M,2*M),c.setRenderTarget(t),c.render(u,Fa)}};function cg(n){let e=[],t=[],i=[],s=n,r=n-Rs+1+Rh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Rs?c=Rh[o-n+Rs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),y=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let w=0;w<d;w++){let R=w%3*2/3-1,N=w>2?0:-1,v=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];_.set(v,x*g*w),y.set(f,m*g*w);let b=[w,w,w,w,w,w];M.set(b,p*g*w)}let P=new at;P.setAttribute("position",new Xt(_,x)),P.setAttribute("uv",new Xt(y,m)),P.setAttribute("faceIndex",new Xt(M,p)),e.push(P),s>Rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ph(n,e,t){let i=new ri(n,e,t);return i.texture.mapping=Bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function lg(n,e,t){let i=new Float32Array(Vi),s=new A(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ih(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Lh(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Bc(){return`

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
	`}function hg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ka||c===$a,h=c===Hs||c===Ds;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new So(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new So(n));let f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ug(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function fg(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],n.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,M=_.length;y<M;y+=3){let P=_[y+0],w=_[y+1],R=_[y+2];f.push(P,w,w,R,R,P)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,M=_.length/3-1;y<M;y+=3){let P=y+0,w=y+1,R=y+2;f.push(P,w,w,R,R,P)}}else return;let m=new(gu(f)?Mo:vo)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function dg(n,e,t,i){let s=i.isWebGL2,r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function h(d,g){n.drawElements(r,g,a,d*c),t.update(g,r,1)}function u(d,g,x){if(x===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,d*c,x),t.update(g,r,x)}function f(d,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(d[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,x);let p=0;for(let _=0;_<x;_++)p+=g[_];t.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function pg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function mg(n,e){return n[0]-e[0]}function gg(n,e){return Math.abs(e[1])-Math.abs(n[1])}function yg(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new Qt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==g){let D=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],N=0;_===!0&&(N=1),y===!0&&(N=2),M===!0&&(N=3);let v=h.attributes.position.count*N,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let F=new Float32Array(v*b*4*g),X=new _o(F,v,b,g);X.type=yi,X.needsUpdate=!0;let fe=N*4;for(let z=0;z<g;z++){let k=P[z],ee=w[z],te=R[z],ne=v*b*4*z;for(let de=0;de<k.count;de++){let le=de*fe;_===!0&&(o.fromBufferAttribute(k,de),F[ne+le+0]=o.x,F[ne+le+1]=o.y,F[ne+le+2]=o.z,F[ne+le+3]=0),y===!0&&(o.fromBufferAttribute(ee,de),F[ne+le+4]=o.x,F[ne+le+5]=o.y,F[ne+le+6]=o.z,F[ne+le+7]=0),M===!0&&(o.fromBufferAttribute(te,de),F[ne+le+8]=o.x,F[ne+le+9]=o.y,F[ne+le+10]=o.z,F[ne+le+11]=te.itemSize===4?o.w:1)}}x={count:g,texture:X,size:new ue(v,b)},r.set(h,x),h.addEventListener("dispose",D)}let m=0;for(let _=0;_<f.length;_++)m+=f[_];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",f),u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=i[h.id];if(g===void 0||g.length!==d){g=[];for(let y=0;y<d;y++)g[y]=[y,0];i[h.id]=g}for(let y=0;y<d;y++){let M=g[y];M[0]=y,M[1]=f[y]}g.sort(gg);for(let y=0;y<8;y++)y<d&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(mg);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let M=a[y],P=M[0],w=M[1];P!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+y)!==x[P]&&h.setAttribute("morphTarget"+y,x[P]),m&&h.getAttribute("morphNormal"+y)!==m[P]&&h.setAttribute("morphNormal"+y,m[P]),s[y]=w,p+=w):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let _=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",_),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function xg(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var wo=class extends gn{constructor(e,t,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:qi,h!==qi&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qi&&(i=gi),i===void 0&&h===Us&&(i=Xi),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Eu=new gn,vu=new wo(1,1);vu.compareFunction=mu;var Mu=new _o,bu=new ic,Tu=new To,Hh=[],Dh=[],Uh=new Float32Array(16),Nh=new Float32Array(9),Oh=new Float32Array(4);function Gs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Hh[s];if(r===void 0&&(r=new Float32Array(s),Hh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Go(n,e){let t=Dh[e];t===void 0&&(t=new Int32Array(e),Dh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _g(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function Mg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function bg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;Oh.set(i),n.uniformMatrix2fv(this.addr,!1,Oh),Kt(t,i)}}function Tg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;Nh.set(i),n.uniformMatrix3fv(this.addr,!1,Nh),Kt(t,i)}}function Sg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;Uh.set(i),n.uniformMatrix4fv(this.addr,!1,Uh),Kt(t,i)}}function wg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function Ag(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function Cg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function Pg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ig(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function Lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function Hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function Dg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?vu:Eu;t.setTexture2D(e||r,s)}function Ug(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||bu,s)}function Ng(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Tu,s)}function Og(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Mu,s)}function Fg(n){switch(n){case 5126:return _g;case 35664:return Eg;case 35665:return vg;case 35666:return Mg;case 35674:return bg;case 35675:return Tg;case 35676:return Sg;case 5124:case 35670:return wg;case 35667:case 35671:return Rg;case 35668:case 35672:return Ag;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Ig;case 36295:return Lg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Og}}function Bg(n,e){n.uniform1fv(this.addr,e)}function zg(n,e){let t=Gs(e,this.size,2);n.uniform2fv(this.addr,t)}function Gg(n,e){let t=Gs(e,this.size,3);n.uniform3fv(this.addr,t)}function kg(n,e){let t=Gs(e,this.size,4);n.uniform4fv(this.addr,t)}function Vg(n,e){let t=Gs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wg(n,e){let t=Gs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xg(n,e){let t=Gs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qg(n,e){n.uniform1iv(this.addr,e)}function Yg(n,e){n.uniform2iv(this.addr,e)}function Zg(n,e){n.uniform3iv(this.addr,e)}function Jg(n,e){n.uniform4iv(this.addr,e)}function Kg(n,e){n.uniform1uiv(this.addr,e)}function $g(n,e){n.uniform2uiv(this.addr,e)}function jg(n,e){n.uniform3uiv(this.addr,e)}function Qg(n,e){n.uniform4uiv(this.addr,e)}function e1(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Eu,r[o])}function t1(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bu,r[o])}function n1(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Tu,r[o])}function i1(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Mu,r[o])}function s1(n){switch(n){case 5126:return Bg;case 35664:return zg;case 35665:return Gg;case 35666:return kg;case 35674:return Vg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Kg;case 36294:return $g;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}var oc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Fg(t.type)}},ac=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s1(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ka=/(\w+)(\])?(\[|\.)?/g;function Fh(n,e){n.seq.push(e),n.map[e.id]=e}function r1(n,e,t){let i=n.name,s=i.length;for(ka.lastIndex=0;;){let r=ka.exec(i),o=ka.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Fh(t,l===void 0?new oc(a,n,e):new ac(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new cc(a),Fh(t,u)),t=u}}}var Ls=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);r1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Bh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var o1=37297,a1=0;function c1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function l1(n){let e=Rt.getPrimaries(Rt.workingColorSpace),t=Rt.getPrimaries(n),i;switch(e===t?i="":e===fo&&t===uo?i="LinearDisplayP3ToLinearSRGB":e===uo&&t===fo&&(i="LinearSRGBToLinearDisplayP3"),n){case si:case zo:return[i,"LinearTransferOETF"];case rt:case Nc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function zh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+c1(n.getShaderSource(e),o)}else return s}function h1(n,e){let t=l1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function u1(n,e){let t;switch(e){case gd:t="Linear";break;case yd:t="Reinhard";break;case xd:t="OptimizedCineon";break;case _d:t="ACESFilmic";break;case vd:t="AgX";break;case Ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function f1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(As).join(`
`)}function d1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(As).join(`
`)}function p1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function m1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function As(n){return n!==""}function Gh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(n){return n.replace(g1,x1)}var y1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function x1(n,e){let t=dt[e];if(t===void 0){let i=y1.get(e);if(i!==void 0)t=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return lc(t)}var _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(n){return n.replace(_1,E1)}function E1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function v1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===iu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function M1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hs:case Ds:e="ENVMAP_TYPE_CUBE";break;case Bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function b1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ds&&(e="ENVMAP_MODE_REFRACTION"),e}function T1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case su:e="ENVMAP_BLENDING_MULTIPLY";break;case pd:e="ENVMAP_BLENDING_MIX";break;case md:e="ENVMAP_BLENDING_ADD";break}return e}function S1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function w1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=v1(t),l=M1(t),h=b1(t),u=T1(t),f=S1(t),d=t.isWebGL2?"":f1(t),g=d1(t),x=p1(r),m=s.createProgram(),p,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(As).join(`
`),p.length>0&&(p+=`
`),_=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(As).join(`
`),_.length>0&&(_+=`
`)):(p=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),_=[d,Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?dt.tonemapping_pars_fragment:"",t.toneMapping!==_i?u1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,h1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(As).join(`
`)),o=lc(o),o=Gh(o,t),o=kh(o,t),a=lc(a),a=Gh(a,t),a=kh(a,t),o=Vh(o),a=Vh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=y+p+o,P=y+_+a,w=Bh(s,s.VERTEX_SHADER,M),R=Bh(s,s.FRAGMENT_SHADER,P);s.attachShader(m,w),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function N(X){if(n.debug.checkShaderErrors){let fe=s.getProgramInfoLog(m).trim(),D=s.getShaderInfoLog(w).trim(),z=s.getShaderInfoLog(R).trim(),k=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,R);else{let te=zh(s,w,"vertex"),ne=zh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+fe+`
`+te+`
`+ne)}else fe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",fe):(D===""||z==="")&&(ee=!1);ee&&(X.diagnostics={runnable:k,programLog:fe,vertexShader:{log:D,prefix:p},fragmentShader:{log:z,prefix:_}})}s.deleteShader(w),s.deleteShader(R),v=new Ls(s,m),b=m1(s,m)}let v;this.getUniforms=function(){return v===void 0&&N(this),v};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,o1)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=R,this}var R1=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uc(e),t.set(e,i)),i}},uc=class{constructor(e){this.id=R1++,this.code=e,this.usedTimes=0}};function A1(n,e,t,i,s,r,o){let a=new Eo,c=new hc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function m(v,b,F,X,fe){let D=X.fog,z=fe.geometry,k=v.isMeshStandardMaterial?X.environment:null,ee=(v.isMeshStandardMaterial?t:e).get(v.envMap||k),te=ee&&ee.mapping===Bo?ee.image.height:null,ne=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let de=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,le=de!==void 0?de.length:0,ye=0;z.morphAttributes.position!==void 0&&(ye=1),z.morphAttributes.normal!==void 0&&(ye=2),z.morphAttributes.color!==void 0&&(ye=3);let J,he,Ce,Ne;if(ne){let Tt=Vn[ne];J=Tt.vertexShader,he=Tt.fragmentShader}else J=v.vertexShader,he=v.fragmentShader,c.update(v),Ce=c.getVertexShaderID(v),Ne=c.getFragmentShaderID(v);let Me=n.getRenderTarget(),Ge=fe.isInstancedMesh===!0,ze=fe.isBatchedMesh===!0,Ue=!!v.map,ke=!!v.matcap,H=!!ee,_e=!!v.aoMap,oe=!!v.lightMap,j=!!v.bumpMap,W=!!v.normalMap,Se=!!v.displacementMap,ce=!!v.emissiveMap,T=!!v.metalnessMap,E=!!v.roughnessMap,C=v.anisotropy>0,L=v.clearcoat>0,G=v.iridescence>0,Q=v.sheen>0,pe=v.transmission>0,Ee=C&&!!v.anisotropyMap,xe=L&&!!v.clearcoatMap,Te=L&&!!v.clearcoatNormalMap,Re=L&&!!v.clearcoatRoughnessMap,se=G&&!!v.iridescenceMap,Oe=G&&!!v.iridescenceThicknessMap,I=Q&&!!v.sheenColorMap,Z=Q&&!!v.sheenRoughnessMap,re=!!v.specularMap,ae=!!v.specularColorMap,Ie=!!v.specularIntensityMap,We=pe&&!!v.transmissionMap,Je=pe&&!!v.thicknessMap,Qe=!!v.gradientMap,we=!!v.alphaMap,U=v.alphaTest>0,K=!!v.alphaHash,me=!!v.extensions,Ve=!!z.attributes.uv1,Fe=!!z.attributes.uv2,ct=!!z.attributes.uv3,gt=_i;return v.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(gt=n.toneMapping),{isWebGL2:h,shaderID:ne,shaderType:v.type,shaderName:v.name,vertexShader:J,fragmentShader:he,defines:v.defines,customVertexShaderID:Ce,customFragmentShaderID:Ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:ze,instancing:Ge,instancingColor:Ge&&fe.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:si,map:Ue,matcap:ke,envMap:H,envMapMode:H&&ee.mapping,envMapCubeUVHeight:te,aoMap:_e,lightMap:oe,bumpMap:j,normalMap:W,displacementMap:f&&Se,emissiveMap:ce,normalMapObjectSpace:W&&v.normalMapType===Hd,normalMapTangentSpace:W&&v.normalMapType===pu,metalnessMap:T,roughnessMap:E,anisotropy:C,anisotropyMap:Ee,clearcoat:L,clearcoatMap:xe,clearcoatNormalMap:Te,clearcoatRoughnessMap:Re,iridescence:G,iridescenceMap:se,iridescenceThicknessMap:Oe,sheen:Q,sheenColorMap:I,sheenRoughnessMap:Z,specularMap:re,specularColorMap:ae,specularIntensityMap:Ie,transmission:pe,transmissionMap:We,thicknessMap:Je,gradientMap:Qe,opaque:v.transparent===!1&&v.blending===Ps,alphaMap:we,alphaTest:U,alphaHash:K,combine:v.combine,mapUv:Ue&&x(v.map.channel),aoMapUv:_e&&x(v.aoMap.channel),lightMapUv:oe&&x(v.lightMap.channel),bumpMapUv:j&&x(v.bumpMap.channel),normalMapUv:W&&x(v.normalMap.channel),displacementMapUv:Se&&x(v.displacementMap.channel),emissiveMapUv:ce&&x(v.emissiveMap.channel),metalnessMapUv:T&&x(v.metalnessMap.channel),roughnessMapUv:E&&x(v.roughnessMap.channel),anisotropyMapUv:Ee&&x(v.anisotropyMap.channel),clearcoatMapUv:xe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Te&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:I&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&x(v.sheenRoughnessMap.channel),specularMapUv:re&&x(v.specularMap.channel),specularColorMapUv:ae&&x(v.specularColorMap.channel),specularIntensityMapUv:Ie&&x(v.specularIntensityMap.channel),transmissionMapUv:We&&x(v.transmissionMap.channel),thicknessMapUv:Je&&x(v.thicknessMap.channel),alphaMapUv:we&&x(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(W||C),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:Fe,vertexUv3s:ct,pointsUvs:fe.isPoints===!0&&!!z.attributes.uv&&(Ue||we),fog:!!D,useFog:v.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:fe.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ye,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ue&&v.map.isVideoTexture===!0&&Rt.getTransfer(v.map.colorSpace)===Nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===lt,flipSided:v.side===mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:me&&v.extensions.derivatives===!0,extensionFragDepth:me&&v.extensions.fragDepth===!0,extensionDrawBuffers:me&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&v.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)b.push(F),b.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(_(b,v),y(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function y(v,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function M(v){let b=g[v.type],F;if(b){let X=Vn[b];F=yp.clone(X.uniforms)}else F=v.uniforms;return F}function P(v,b){let F;for(let X=0,fe=l.length;X<fe;X++){let D=l[X];if(D.cacheKey===b){F=D,++F.usedTimes;break}}return F===void 0&&(F=new w1(n,b,v,r),l.push(F)),F}function w(v){if(--v.usedTimes===0){let b=l.indexOf(v);l[b]=l[l.length-1],l.pop(),v.destroy()}}function R(v){c.remove(v)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:w,releaseShaderCache:R,programs:l,dispose:N}}function C1(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function P1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Xh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||P1),i.length>1&&i.sort(f||Xh),s.length>1&&s.sort(f||Xh)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function I1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new qh,n.set(i,[o])):s>=r.length?(o=new qh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function L1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new ot};break;case"SpotLight":t={position:new A,direction:new A,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new A,halfWidth:new A,halfHeight:new A};break}return n[e.id]=t,t}}}function H1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var D1=0;function U1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function N1(n,e){let t=new L1,i=H1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new A);let r=new A,o=new Yt,a=new Yt;function c(h,u){let f=0,d=0,g=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let x=0,m=0,p=0,_=0,y=0,M=0,P=0,w=0,R=0,N=0,v=0;h.sort(U1);let b=u===!0?Math.PI:1;for(let X=0,fe=h.length;X<fe;X++){let D=h[X],z=D.color,k=D.intensity,ee=D.distance,te=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=z.r*k*b,d+=z.g*k*b,g+=z.b*k*b;else if(D.isLightProbe){for(let ne=0;ne<9;ne++)s.probe[ne].addScaledVector(D.sh.coefficients[ne],k);v++}else if(D.isDirectionalLight){let ne=t.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity*b),D.castShadow){let de=D.shadow,le=i.get(D);le.shadowBias=de.bias,le.shadowNormalBias=de.normalBias,le.shadowRadius=de.radius,le.shadowMapSize=de.mapSize,s.directionalShadow[x]=le,s.directionalShadowMap[x]=te,s.directionalShadowMatrix[x]=D.shadow.matrix,M++}s.directional[x]=ne,x++}else if(D.isSpotLight){let ne=t.get(D);ne.position.setFromMatrixPosition(D.matrixWorld),ne.color.copy(z).multiplyScalar(k*b),ne.distance=ee,ne.coneCos=Math.cos(D.angle),ne.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ne.decay=D.decay,s.spot[p]=ne;let de=D.shadow;if(D.map&&(s.spotLightMap[R]=D.map,R++,de.updateMatrices(D),D.castShadow&&N++),s.spotLightMatrix[p]=de.matrix,D.castShadow){let le=i.get(D);le.shadowBias=de.bias,le.shadowNormalBias=de.normalBias,le.shadowRadius=de.radius,le.shadowMapSize=de.mapSize,s.spotShadow[p]=le,s.spotShadowMap[p]=te,w++}p++}else if(D.isRectAreaLight){let ne=t.get(D);ne.color.copy(z).multiplyScalar(k),ne.halfWidth.set(D.width*.5,0,0),ne.halfHeight.set(0,D.height*.5,0),s.rectArea[_]=ne,_++}else if(D.isPointLight){let ne=t.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity*b),ne.distance=D.distance,ne.decay=D.decay,D.castShadow){let de=D.shadow,le=i.get(D);le.shadowBias=de.bias,le.shadowNormalBias=de.normalBias,le.shadowRadius=de.radius,le.shadowMapSize=de.mapSize,le.shadowCameraNear=de.camera.near,le.shadowCameraFar=de.camera.far,s.pointShadow[m]=le,s.pointShadowMap[m]=te,s.pointShadowMatrix[m]=D.shadow.matrix,P++}s.point[m]=ne,m++}else if(D.isHemisphereLight){let ne=t.get(D);ne.skyColor.copy(D.color).multiplyScalar(k*b),ne.groundColor.copy(D.groundColor).multiplyScalar(k*b),s.hemi[y]=ne,y++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let F=s.hash;(F.directionalLength!==x||F.pointLength!==m||F.spotLength!==p||F.rectAreaLength!==_||F.hemiLength!==y||F.numDirectionalShadows!==M||F.numPointShadows!==P||F.numSpotShadows!==w||F.numSpotMaps!==R||F.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=_,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=w+R-N,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=v,F.directionalLength=x,F.pointLength=m,F.spotLength=p,F.rectAreaLength=_,F.hemiLength=y,F.numDirectionalShadows=M,F.numPointShadows=P,F.numSpotShadows=w,F.numSpotMaps=R,F.numLightProbes=v,s.version=D1++)}function l(h,u){let f=0,d=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let M=h[_];if(M.isDirectionalLight){let P=s.directional[f];P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),f++}else if(M.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let P=s.rectArea[x];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let P=s.point[d];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let P=s.hemi[m];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function Yh(n,e){let t=new N1(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){t.setup(i,u)}function l(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function O1(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),c;return a===void 0?(c=new Yh(n,e),t.set(r,[c])):o>=a.length?(c=new Yh(n,e),a.push(c)):c=a[o],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var fc=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B1=`uniform sampler2D shadow_pass;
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
}`;function z1(n,e,t){let i=new pr,s=new ue,r=new ue,o=new Qt,a=new fc({depthPacking:Ld}),c=new dc,l={},h=t.maxTextureSize,u={[vi]:mn,[mn]:vi,[lt]:lt},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:F1,fragmentShader:B1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let p=this.type;this.render=function(w,R,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let v=n.getRenderTarget(),b=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),X=n.state;X.setBlending(xi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let fe=p!==ni&&this.type===ni,D=p===ni&&this.type!==ni;for(let z=0,k=w.length;z<k;z++){let ee=w[z],te=ee.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let ne=te.getFrameExtents();if(s.multiply(ne),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,te.mapSize.y=r.y)),te.map===null||fe===!0||D===!0){let le=this.type!==ni?{minFilter:un,magFilter:un}:{};te.map!==null&&te.map.dispose(),te.map=new ri(s.x,s.y,le),te.map.texture.name=ee.name+".shadowMap",te.camera.updateProjectionMatrix()}n.setRenderTarget(te.map),n.clear();let de=te.getViewportCount();for(let le=0;le<de;le++){let ye=te.getViewport(le);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),X.viewport(o),te.updateMatrices(ee,le),i=te.getFrustum(),M(R,N,te.camera,ee,this.type)}te.isPointLightShadow!==!0&&this.type===ni&&_(te,N),te.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,b,F)};function _(w,R){let N=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ri(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,N,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,N,d,x,null)}function y(w,R,N,v){let b=null,F=N.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)b=F;else if(b=N.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let X=b.uuid,fe=R.uuid,D=l[X];D===void 0&&(D={},l[X]=D);let z=D[fe];z===void 0&&(z=b.clone(),D[fe]=z,R.addEventListener("dispose",P)),b=z}if(b.visible=R.visible,b.wireframe=R.wireframe,v===ni?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let X=n.properties.get(b);X.light=N}return b}function M(w,R,N,v,b){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ni)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,w.matrixWorld);let fe=e.update(w),D=w.material;if(Array.isArray(D)){let z=fe.groups;for(let k=0,ee=z.length;k<ee;k++){let te=z[k],ne=D[te.materialIndex];if(ne&&ne.visible){let de=y(w,ne,v,b);w.onBeforeShadow(n,w,R,N,fe,de,te),n.renderBufferDirect(N,null,fe,de,w,te),w.onAfterShadow(n,w,R,N,fe,de,te)}}}else if(D.visible){let z=y(w,D,v,b);w.onBeforeShadow(n,w,R,N,fe,z,null),n.renderBufferDirect(N,null,fe,z,w,null),w.onAfterShadow(n,w,R,N,fe,z,null)}}let X=w.children;for(let fe=0,D=X.length;fe<D;fe++)M(X[fe],R,N,v,b)}function P(w){w.target.removeEventListener("dispose",P);for(let N in l){let v=l[N],b=w.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}function G1(n,e,t){let i=t.isWebGL2;function s(){let U=!1,K=new Qt,me=null,Ve=new Qt(0,0,0,0);return{setMask:function(Fe){me!==Fe&&!U&&(n.colorMask(Fe,Fe,Fe,Fe),me=Fe)},setLocked:function(Fe){U=Fe},setClear:function(Fe,ct,gt,Pt,Tt){Tt===!0&&(Fe*=Pt,ct*=Pt,gt*=Pt),K.set(Fe,ct,gt,Pt),Ve.equals(K)===!1&&(n.clearColor(Fe,ct,gt,Pt),Ve.copy(K))},reset:function(){U=!1,me=null,Ve.set(-1,0,0,0)}}}function r(){let U=!1,K=null,me=null,Ve=null;return{setTest:function(Fe){Fe?ze(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(Fe){K!==Fe&&!U&&(n.depthMask(Fe),K=Fe)},setFunc:function(Fe){if(me!==Fe){switch(Fe){case ad:n.depthFunc(n.NEVER);break;case cd:n.depthFunc(n.ALWAYS);break;case ld:n.depthFunc(n.LESS);break;case ao:n.depthFunc(n.LEQUAL);break;case hd:n.depthFunc(n.EQUAL);break;case ud:n.depthFunc(n.GEQUAL);break;case fd:n.depthFunc(n.GREATER);break;case dd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Fe}},setLocked:function(Fe){U=Fe},setClear:function(Fe){Ve!==Fe&&(n.clearDepth(Fe),Ve=Fe)},reset:function(){U=!1,K=null,me=null,Ve=null}}}function o(){let U=!1,K=null,me=null,Ve=null,Fe=null,ct=null,gt=null,Pt=null,Tt=null;return{setTest:function(vt){U||(vt?ze(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(vt){K!==vt&&!U&&(n.stencilMask(vt),K=vt)},setFunc:function(vt,zt,Ln){(me!==vt||Ve!==zt||Fe!==Ln)&&(n.stencilFunc(vt,zt,Ln),me=vt,Ve=zt,Fe=Ln)},setOp:function(vt,zt,Ln){(ct!==vt||gt!==zt||Pt!==Ln)&&(n.stencilOp(vt,zt,Ln),ct=vt,gt=zt,Pt=Ln)},setLocked:function(vt){U=vt},setClear:function(vt){Tt!==vt&&(n.clearStencil(vt),Tt=vt)},reset:function(){U=!1,K=null,me=null,Ve=null,Fe=null,ct=null,gt=null,Pt=null,Tt=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,x=[],m=null,p=!1,_=null,y=null,M=null,P=null,w=null,R=null,N=null,v=new ot(0,0,0),b=0,F=!1,X=null,fe=null,D=null,z=null,k=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ne=0,de=n.getParameter(n.VERSION);de.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(de)[1]),te=ne>=1):de.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),te=ne>=2);let le=null,ye={},J=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),Ce=new Qt().fromArray(J),Ne=new Qt().fromArray(he);function Me(U,K,me,Ve){let Fe=new Uint8Array(4),ct=n.createTexture();n.bindTexture(U,ct),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<me;gt++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(K,0,n.RGBA,1,1,Ve,0,n.RGBA,n.UNSIGNED_BYTE,Fe):n.texImage2D(K+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Fe);return ct}let Ge={};Ge[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ge[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ze(n.DEPTH_TEST),c.setFunc(ao),ce(!1),T(Rl),ze(n.CULL_FACE),W(xi);function ze(U){f[U]!==!0&&(n.enable(U),f[U]=!0)}function Ue(U){f[U]!==!1&&(n.disable(U),f[U]=!1)}function ke(U,K){return d[U]!==K?(n.bindFramebuffer(U,K),d[U]=K,i&&(U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=K),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=K)),!0):!1}function H(U,K){let me=x,Ve=!1;if(U)if(me=g.get(K),me===void 0&&(me=[],g.set(K,me)),U.isWebGLMultipleRenderTargets){let Fe=U.texture;if(me.length!==Fe.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,gt=Fe.length;ct<gt;ct++)me[ct]=n.COLOR_ATTACHMENT0+ct;me.length=Fe.length,Ve=!0}}else me[0]!==n.COLOR_ATTACHMENT0&&(me[0]=n.COLOR_ATTACHMENT0,Ve=!0);else me[0]!==n.BACK&&(me[0]=n.BACK,Ve=!0);Ve&&(t.isWebGL2?n.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function _e(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let oe={[ki]:n.FUNC_ADD,[qf]:n.FUNC_SUBTRACT,[Yf]:n.FUNC_REVERSE_SUBTRACT};if(i)oe[Il]=n.MIN,oe[Ll]=n.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(oe[Il]=U.MIN_EXT,oe[Ll]=U.MAX_EXT)}let j={[Zf]:n.ZERO,[Jf]:n.ONE,[Kf]:n.SRC_COLOR,[Za]:n.SRC_ALPHA,[nd]:n.SRC_ALPHA_SATURATE,[ed]:n.DST_COLOR,[jf]:n.DST_ALPHA,[$f]:n.ONE_MINUS_SRC_COLOR,[Ja]:n.ONE_MINUS_SRC_ALPHA,[td]:n.ONE_MINUS_DST_COLOR,[Qf]:n.ONE_MINUS_DST_ALPHA,[id]:n.CONSTANT_COLOR,[sd]:n.ONE_MINUS_CONSTANT_COLOR,[rd]:n.CONSTANT_ALPHA,[od]:n.ONE_MINUS_CONSTANT_ALPHA};function W(U,K,me,Ve,Fe,ct,gt,Pt,Tt,vt){if(U===xi){p===!0&&(Ue(n.BLEND),p=!1);return}if(p===!1&&(ze(n.BLEND),p=!0),U!==Xf){if(U!==_||vt!==F){if((y!==ki||w!==ki)&&(n.blendEquation(n.FUNC_ADD),y=ki,w=ki),vt)switch(U){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Al:n.blendFunc(n.ONE,n.ONE);break;case Cl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Al:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Cl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,P=null,R=null,N=null,v.set(0,0,0),b=0,_=U,F=vt}return}Fe=Fe||K,ct=ct||me,gt=gt||Ve,(K!==y||Fe!==w)&&(n.blendEquationSeparate(oe[K],oe[Fe]),y=K,w=Fe),(me!==M||Ve!==P||ct!==R||gt!==N)&&(n.blendFuncSeparate(j[me],j[Ve],j[ct],j[gt]),M=me,P=Ve,R=ct,N=gt),(Pt.equals(v)===!1||Tt!==b)&&(n.blendColor(Pt.r,Pt.g,Pt.b,Tt),v.copy(Pt),b=Tt),_=U,F=!1}function Se(U,K){U.side===lt?Ue(n.CULL_FACE):ze(n.CULL_FACE);let me=U.side===mn;K&&(me=!me),ce(me),U.blending===Ps&&U.transparent===!1?W(xi):W(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),a.setMask(U.colorWrite);let Ve=U.stencilWrite;l.setTest(Ve),Ve&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),C(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ze(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(U){X!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),X=U)}function T(U){U!==kf?(ze(n.CULL_FACE),U!==fe&&(U===Rl?n.cullFace(n.BACK):U===Vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),fe=U}function E(U){U!==D&&(te&&n.lineWidth(U),D=U)}function C(U,K,me){U?(ze(n.POLYGON_OFFSET_FILL),(z!==K||k!==me)&&(n.polygonOffset(K,me),z=K,k=me)):Ue(n.POLYGON_OFFSET_FILL)}function L(U){U?ze(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function G(U){U===void 0&&(U=n.TEXTURE0+ee-1),le!==U&&(n.activeTexture(U),le=U)}function Q(U,K,me){me===void 0&&(le===null?me=n.TEXTURE0+ee-1:me=le);let Ve=ye[me];Ve===void 0&&(Ve={type:void 0,texture:void 0},ye[me]=Ve),(Ve.type!==U||Ve.texture!==K)&&(le!==me&&(n.activeTexture(me),le=me),n.bindTexture(U,K||Ge[U]),Ve.type=U,Ve.texture=K)}function pe(){let U=ye[le];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ee(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function I(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(U){Ce.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ce.copy(U))}function We(U){Ne.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Ne.copy(U))}function Je(U,K){let me=u.get(K);me===void 0&&(me=new WeakMap,u.set(K,me));let Ve=me.get(U);Ve===void 0&&(Ve=n.getUniformBlockIndex(K,U.name),me.set(U,Ve))}function Qe(U,K){let Ve=u.get(K).get(U);h.get(K)!==Ve&&(n.uniformBlockBinding(K,Ve,U.__bindingPointIndex),h.set(K,Ve))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},le=null,ye={},d={},g=new WeakMap,x=[],m=null,p=!1,_=null,y=null,M=null,P=null,w=null,R=null,N=null,v=new ot(0,0,0),b=0,F=!1,X=null,fe=null,D=null,z=null,k=null,Ce.set(0,0,n.canvas.width,n.canvas.height),Ne.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ze,disable:Ue,bindFramebuffer:ke,drawBuffers:H,useProgram:_e,setBlending:W,setMaterial:Se,setFlipSided:ce,setCullFace:T,setLineWidth:E,setPolygonOffset:C,setScissorTest:L,activeTexture:G,bindTexture:Q,unbindTexture:pe,compressedTexImage2D:Ee,compressedTexImage3D:xe,texImage2D:re,texImage3D:ae,updateUBOMapping:Je,uniformBlockBinding:Qe,texStorage2D:I,texStorage3D:Z,texSubImage2D:Te,texSubImage3D:Re,compressedTexSubImage2D:se,compressedTexSubImage3D:Oe,scissor:Ie,viewport:We,reset:we}}function k1(n,e,t,i,s,r,o){let a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,E){return d?new OffscreenCanvas(T,E):go("canvas")}function x(T,E,C,L){let G=1;if((T.width>L||T.height>L)&&(G=L/Math.max(T.width,T.height)),G<1||E===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let Q=E?mo:Math.floor,pe=Q(G*T.width),Ee=Q(G*T.height);u===void 0&&(u=g(pe,Ee));let xe=C?g(pe,Ee):u;return xe.width=pe,xe.height=Ee,xe.getContext("2d").drawImage(T,0,0,pe,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+pe+"x"+Ee+")."),xe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return tc(T.width)&&tc(T.height)}function p(T){return a?!1:T.wrapS!==On||T.wrapT!==On||T.minFilter!==un&&T.minFilter!==wn}function _(T,E){return T.generateMipmaps&&E&&T.minFilter!==un&&T.minFilter!==wn}function y(T){n.generateMipmap(T)}function M(T,E,C,L,G=!1){if(a===!1)return E;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=E;if(E===n.RED&&(C===n.FLOAT&&(Q=n.R32F),C===n.HALF_FLOAT&&(Q=n.R16F),C===n.UNSIGNED_BYTE&&(Q=n.R8)),E===n.RED_INTEGER&&(C===n.UNSIGNED_BYTE&&(Q=n.R8UI),C===n.UNSIGNED_SHORT&&(Q=n.R16UI),C===n.UNSIGNED_INT&&(Q=n.R32UI),C===n.BYTE&&(Q=n.R8I),C===n.SHORT&&(Q=n.R16I),C===n.INT&&(Q=n.R32I)),E===n.RG&&(C===n.FLOAT&&(Q=n.RG32F),C===n.HALF_FLOAT&&(Q=n.RG16F),C===n.UNSIGNED_BYTE&&(Q=n.RG8)),E===n.RGBA){let pe=G?ho:Rt.getTransfer(L);C===n.FLOAT&&(Q=n.RGBA32F),C===n.HALF_FLOAT&&(Q=n.RGBA16F),C===n.UNSIGNED_BYTE&&(Q=pe===Nt?n.SRGB8_ALPHA8:n.RGBA8),C===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),C===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function P(T,E,C){return _(T,C)===!0||T.isFramebufferTexture&&T.minFilter!==un&&T.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function w(T){return T===un||T===Hl||T===pa?n.NEAREST:n.LINEAR}function R(T){let E=T.target;E.removeEventListener("dispose",R),v(E),E.isVideoTexture&&h.delete(E)}function N(T){let E=T.target;E.removeEventListener("dispose",N),F(E)}function v(T){let E=i.get(T);if(E.__webglInit===void 0)return;let C=T.source,L=f.get(C);if(L){let G=L[E.__cacheKey];G.usedTimes--,G.usedTimes===0&&b(T),Object.keys(L).length===0&&f.delete(C)}i.remove(T)}function b(T){let E=i.get(T);n.deleteTexture(E.__webglTexture);let C=T.source,L=f.get(C);delete L[E.__cacheKey],o.memory.textures--}function F(T){let E=T.texture,C=i.get(T),L=i.get(E);if(L.__webglTexture!==void 0&&(n.deleteTexture(L.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(C.__webglFramebuffer[G]))for(let Q=0;Q<C.__webglFramebuffer[G].length;Q++)n.deleteFramebuffer(C.__webglFramebuffer[G][Q]);else n.deleteFramebuffer(C.__webglFramebuffer[G]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[G])}else{if(Array.isArray(C.__webglFramebuffer))for(let G=0;G<C.__webglFramebuffer.length;G++)n.deleteFramebuffer(C.__webglFramebuffer[G]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let G=0;G<C.__webglColorRenderbuffer.length;G++)C.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[G]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let G=0,Q=E.length;G<Q;G++){let pe=i.get(E[G]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(E[G])}i.remove(E),i.remove(T)}let X=0;function fe(){X=0}function D(){let T=X;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function z(T){let E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function k(T,E){let C=i.get(T);if(T.isVideoTexture&&Se(T),T.isRenderTargetTexture===!1&&T.version>0&&C.__version!==T.version){let L=T.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(C,T,E);return}}t.bindTexture(n.TEXTURE_2D,C.__webglTexture,n.TEXTURE0+E)}function ee(T,E){let C=i.get(T);if(T.version>0&&C.__version!==T.version){Ce(C,T,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,C.__webglTexture,n.TEXTURE0+E)}function te(T,E){let C=i.get(T);if(T.version>0&&C.__version!==T.version){Ce(C,T,E);return}t.bindTexture(n.TEXTURE_3D,C.__webglTexture,n.TEXTURE0+E)}function ne(T,E){let C=i.get(T);if(T.version>0&&C.__version!==T.version){Ne(C,T,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+E)}let de={[tn]:n.REPEAT,[On]:n.CLAMP_TO_EDGE,[ja]:n.MIRRORED_REPEAT},le={[un]:n.NEAREST,[Hl]:n.NEAREST_MIPMAP_NEAREST,[pa]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[Md]:n.LINEAR_MIPMAP_NEAREST,[lr]:n.LINEAR_MIPMAP_LINEAR},ye={[Dd]:n.NEVER,[zd]:n.ALWAYS,[Ud]:n.LESS,[mu]:n.LEQUAL,[Nd]:n.EQUAL,[Bd]:n.GEQUAL,[Od]:n.GREATER,[Fd]:n.NOTEQUAL};function J(T,E,C){if(C?(n.texParameteri(T,n.TEXTURE_WRAP_S,de[E.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,de[E.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,de[E.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,le[E.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,le[E.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==On||E.wrapT!==On)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,w(E.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,w(E.minFilter)),E.minFilter!==un&&E.minFilter!==wn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ye[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===un||E.minFilter!==pa&&E.minFilter!==lr||E.type===yi&&e.has("OES_texture_float_linear")===!1||a===!1&&E.type===hr&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(T,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function he(T,E){let C=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",R));let L=E.source,G=f.get(L);G===void 0&&(G={},f.set(L,G));let Q=z(E);if(Q!==T.__cacheKey){G[Q]===void 0&&(G[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,C=!0),G[Q].usedTimes++;let pe=G[T.__cacheKey];pe!==void 0&&(G[T.__cacheKey].usedTimes--,pe.usedTimes===0&&b(E)),T.__cacheKey=Q,T.__webglTexture=G[Q].texture}return C}function Ce(T,E,C){let L=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(L=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(L=n.TEXTURE_3D);let G=he(T,E),Q=E.source;t.bindTexture(L,T.__webglTexture,n.TEXTURE0+C);let pe=i.get(Q);if(Q.version!==pe.__version||G===!0){t.activeTexture(n.TEXTURE0+C);let Ee=Rt.getPrimaries(Rt.workingColorSpace),xe=E.colorSpace===Rn?null:Rt.getPrimaries(E.colorSpace),Te=E.colorSpace===Rn||Ee===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Re=p(E)&&m(E.image)===!1,se=x(E.image,Re,!1,s.maxTextureSize);se=ce(E,se);let Oe=m(se)||a,I=r.convert(E.format,E.colorSpace),Z=r.convert(E.type),re=M(E.internalFormat,I,Z,E.colorSpace,E.isVideoTexture);J(L,E,Oe);let ae,Ie=E.mipmaps,We=a&&E.isVideoTexture!==!0&&re!==fu,Je=pe.__version===void 0||G===!0,Qe=P(E,se,Oe);if(E.isDepthTexture)re=n.DEPTH_COMPONENT,a?E.type===yi?re=n.DEPTH_COMPONENT32F:E.type===gi?re=n.DEPTH_COMPONENT24:E.type===Xi?re=n.DEPTH24_STENCIL8:re=n.DEPTH_COMPONENT16:E.type===yi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===qi&&re===n.DEPTH_COMPONENT&&E.type!==Uc&&E.type!==gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=gi,Z=r.convert(E.type)),E.format===Us&&re===n.DEPTH_COMPONENT&&(re=n.DEPTH_STENCIL,E.type!==Xi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Xi,Z=r.convert(E.type))),Je&&(We?t.texStorage2D(n.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,I,Z,null));else if(E.isDataTexture)if(Ie.length>0&&Oe){We&&Je&&t.texStorage2D(n.TEXTURE_2D,Qe,re,Ie[0].width,Ie[0].height);for(let we=0,U=Ie.length;we<U;we++)ae=Ie[we],We?t.texSubImage2D(n.TEXTURE_2D,we,0,0,ae.width,ae.height,I,Z,ae.data):t.texImage2D(n.TEXTURE_2D,we,re,ae.width,ae.height,0,I,Z,ae.data);E.generateMipmaps=!1}else We?(Je&&t.texStorage2D(n.TEXTURE_2D,Qe,re,se.width,se.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,se.width,se.height,I,Z,se.data)):t.texImage2D(n.TEXTURE_2D,0,re,se.width,se.height,0,I,Z,se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){We&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,re,Ie[0].width,Ie[0].height,se.depth);for(let we=0,U=Ie.length;we<U;we++)ae=Ie[we],E.format!==Fn?I!==null?We?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,ae.width,ae.height,se.depth,I,ae.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,re,ae.width,ae.height,se.depth,0,ae.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,ae.width,ae.height,se.depth,I,Z,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,re,ae.width,ae.height,se.depth,0,I,Z,ae.data)}else{We&&Je&&t.texStorage2D(n.TEXTURE_2D,Qe,re,Ie[0].width,Ie[0].height);for(let we=0,U=Ie.length;we<U;we++)ae=Ie[we],E.format!==Fn?I!==null?We?t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,ae.width,ae.height,I,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,we,re,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?t.texSubImage2D(n.TEXTURE_2D,we,0,0,ae.width,ae.height,I,Z,ae.data):t.texImage2D(n.TEXTURE_2D,we,re,ae.width,ae.height,0,I,Z,ae.data)}else if(E.isDataArrayTexture)We?(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,re,se.width,se.height,se.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,I,Z,se.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,I,Z,se.data);else if(E.isData3DTexture)We?(Je&&t.texStorage3D(n.TEXTURE_3D,Qe,re,se.width,se.height,se.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,I,Z,se.data)):t.texImage3D(n.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,I,Z,se.data);else if(E.isFramebufferTexture){if(Je)if(We)t.texStorage2D(n.TEXTURE_2D,Qe,re,se.width,se.height);else{let we=se.width,U=se.height;for(let K=0;K<Qe;K++)t.texImage2D(n.TEXTURE_2D,K,re,we,U,0,I,Z,null),we>>=1,U>>=1}}else if(Ie.length>0&&Oe){We&&Je&&t.texStorage2D(n.TEXTURE_2D,Qe,re,Ie[0].width,Ie[0].height);for(let we=0,U=Ie.length;we<U;we++)ae=Ie[we],We?t.texSubImage2D(n.TEXTURE_2D,we,0,0,I,Z,ae):t.texImage2D(n.TEXTURE_2D,we,re,I,Z,ae);E.generateMipmaps=!1}else We?(Je&&t.texStorage2D(n.TEXTURE_2D,Qe,re,se.width,se.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,I,Z,se)):t.texImage2D(n.TEXTURE_2D,0,re,I,Z,se);_(E,Oe)&&y(L),pe.__version=Q.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Ne(T,E,C){if(E.image.length!==6)return;let L=he(T,E),G=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+C);let Q=i.get(G);if(G.version!==Q.__version||L===!0){t.activeTexture(n.TEXTURE0+C);let pe=Rt.getPrimaries(Rt.workingColorSpace),Ee=E.colorSpace===Rn?null:Rt.getPrimaries(E.colorSpace),xe=E.colorSpace===Rn||pe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Te=E.isCompressedTexture||E.image[0].isCompressedTexture,Re=E.image[0]&&E.image[0].isDataTexture,se=[];for(let we=0;we<6;we++)!Te&&!Re?se[we]=x(E.image[we],!1,!0,s.maxCubemapSize):se[we]=Re?E.image[we].image:E.image[we],se[we]=ce(E,se[we]);let Oe=se[0],I=m(Oe)||a,Z=r.convert(E.format,E.colorSpace),re=r.convert(E.type),ae=M(E.internalFormat,Z,re,E.colorSpace),Ie=a&&E.isVideoTexture!==!0,We=Q.__version===void 0||L===!0,Je=P(E,Oe,I);J(n.TEXTURE_CUBE_MAP,E,I);let Qe;if(Te){Ie&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ae,Oe.width,Oe.height);for(let we=0;we<6;we++){Qe=se[we].mipmaps;for(let U=0;U<Qe.length;U++){let K=Qe[U];E.format!==Fn?Z!==null?Ie?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,U,0,0,K.width,K.height,Z,K.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,U,ae,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,U,0,0,K.width,K.height,Z,re,K.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,U,ae,K.width,K.height,0,Z,re,K.data)}}}else{Qe=E.mipmaps,Ie&&We&&(Qe.length>0&&Je++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ae,se[0].width,se[0].height));for(let we=0;we<6;we++)if(Re){Ie?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,se[we].width,se[we].height,Z,re,se[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ae,se[we].width,se[we].height,0,Z,re,se[we].data);for(let U=0;U<Qe.length;U++){let me=Qe[U].image[we].image;Ie?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,U+1,0,0,me.width,me.height,Z,re,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,U+1,ae,me.width,me.height,0,Z,re,me.data)}}else{Ie?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Z,re,se[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ae,Z,re,se[we]);for(let U=0;U<Qe.length;U++){let K=Qe[U];Ie?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,U+1,0,0,Z,re,K.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,U+1,ae,Z,re,K.image[we])}}}_(E,I)&&y(n.TEXTURE_CUBE_MAP),Q.__version=G.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Me(T,E,C,L,G,Q){let pe=r.convert(C.format,C.colorSpace),Ee=r.convert(C.type),xe=M(C.internalFormat,pe,Ee,C.colorSpace);if(!i.get(E).__hasExternalTextures){let Re=Math.max(1,E.width>>Q),se=Math.max(1,E.height>>Q);G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?t.texImage3D(G,Q,xe,Re,se,E.depth,0,pe,Ee,null):t.texImage2D(G,Q,xe,Re,se,0,pe,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),W(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,L,G,i.get(C).__webglTexture,0,j(E)):(G===n.TEXTURE_2D||G>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,L,G,i.get(C).__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(T,E,C){if(n.bindRenderbuffer(n.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let L=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(C||W(E)){let G=E.depthTexture;G&&G.isDepthTexture&&(G.type===yi?L=n.DEPTH_COMPONENT32F:G.type===gi&&(L=n.DEPTH_COMPONENT24));let Q=j(E);W(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,L,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,L,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,L,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){let L=j(E);C&&W(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,L,n.DEPTH24_STENCIL8,E.width,E.height):W(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let L=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let G=0;G<L.length;G++){let Q=L[G],pe=r.convert(Q.format,Q.colorSpace),Ee=r.convert(Q.type),xe=M(Q.internalFormat,pe,Ee,Q.colorSpace),Te=j(E);C&&W(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,xe,E.width,E.height):W(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,xe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,xe,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(T,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let L=i.get(E.depthTexture).__webglTexture,G=j(E);if(E.depthTexture.format===qi)W(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,L,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,L,0);else if(E.depthTexture.format===Us)W(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,L,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,L,0);else throw new Error("Unknown depthTexture format")}function Ue(T){let E=i.get(T),C=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");ze(E.__webglFramebuffer,T)}else if(C){E.__webglDepthbuffer=[];for(let L=0;L<6;L++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[L]),E.__webglDepthbuffer[L]=n.createRenderbuffer(),Ge(E.__webglDepthbuffer[L],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),Ge(E.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(T,E,C){let L=i.get(T);E!==void 0&&Me(L.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),C!==void 0&&Ue(T)}function H(T){let E=T.texture,C=i.get(T),L=i.get(E);T.addEventListener("dispose",N),T.isWebGLMultipleRenderTargets!==!0&&(L.__webglTexture===void 0&&(L.__webglTexture=n.createTexture()),L.__version=E.version,o.memory.textures++);let G=T.isWebGLCubeRenderTarget===!0,Q=T.isWebGLMultipleRenderTargets===!0,pe=m(T)||a;if(G){C.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(a&&E.mipmaps&&E.mipmaps.length>0){C.__webglFramebuffer[Ee]=[];for(let xe=0;xe<E.mipmaps.length;xe++)C.__webglFramebuffer[Ee][xe]=n.createFramebuffer()}else C.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){C.__webglFramebuffer=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)C.__webglFramebuffer[Ee]=n.createFramebuffer()}else C.__webglFramebuffer=n.createFramebuffer();if(Q)if(s.drawBuffers){let Ee=T.texture;for(let xe=0,Te=Ee.length;xe<Te;xe++){let Re=i.get(Ee[xe]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&W(T)===!1){let Ee=Q?E:[E];C.__webglMultisampledFramebuffer=n.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let xe=0;xe<Ee.length;xe++){let Te=Ee[xe];C.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,C.__webglColorRenderbuffer[xe]);let Re=r.convert(Te.format,Te.colorSpace),se=r.convert(Te.type),Oe=M(Te.internalFormat,Re,se,Te.colorSpace,T.isXRRenderTarget===!0),I=j(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,I,Oe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,C.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(C.__webglDepthRenderbuffer=n.createRenderbuffer(),Ge(C.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture),J(n.TEXTURE_CUBE_MAP,E,pe);for(let Ee=0;Ee<6;Ee++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let xe=0;xe<E.mipmaps.length;xe++)Me(C.__webglFramebuffer[Ee][xe],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,xe);else Me(C.__webglFramebuffer[Ee],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);_(E,pe)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let Ee=T.texture;for(let xe=0,Te=Ee.length;xe<Te;xe++){let Re=Ee[xe],se=i.get(Re);t.bindTexture(n.TEXTURE_2D,se.__webglTexture),J(n.TEXTURE_2D,Re,pe),Me(C.__webglFramebuffer,T,Re,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,0),_(Re,pe)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?Ee=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ee,L.__webglTexture),J(Ee,E,pe),a&&E.mipmaps&&E.mipmaps.length>0)for(let xe=0;xe<E.mipmaps.length;xe++)Me(C.__webglFramebuffer[xe],T,E,n.COLOR_ATTACHMENT0,Ee,xe);else Me(C.__webglFramebuffer,T,E,n.COLOR_ATTACHMENT0,Ee,0);_(E,pe)&&y(Ee),t.unbindTexture()}T.depthBuffer&&Ue(T)}function _e(T){let E=m(T)||a,C=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let L=0,G=C.length;L<G;L++){let Q=C[L];if(_(Q,E)){let pe=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ee=i.get(Q).__webglTexture;t.bindTexture(pe,Ee),y(pe),t.unbindTexture()}}}function oe(T){if(a&&T.samples>0&&W(T)===!1){let E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],C=T.width,L=T.height,G=n.COLOR_BUFFER_BIT,Q=[],pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(T),xe=T.isWebGLMultipleRenderTargets===!0;if(xe)for(let Te=0;Te<E.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Te=0;Te<E.length;Te++){Q.push(n.COLOR_ATTACHMENT0+Te),T.depthBuffer&&Q.push(pe);let Re=Ee.__ignoreDepthValues!==void 0?Ee.__ignoreDepthValues:!1;if(Re===!1&&(T.depthBuffer&&(G|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(G|=n.STENCIL_BUFFER_BIT)),xe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]),Re===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[pe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[pe])),xe){let se=i.get(E[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,C,L,0,0,C,L,G,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let Te=0;Te<E.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let Re=i.get(E[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}}function j(T){return Math.min(s.maxSamples,T.samples)}function W(T){let E=i.get(T);return a&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Se(T){let E=o.render.frame;h.get(T)!==E&&(h.set(T,E),T.update())}function ce(T,E){let C=T.colorSpace,L=T.format,G=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===ec||C!==si&&C!==Rn&&(Rt.getTransfer(C)===Nt?a===!1?e.has("EXT_sRGB")===!0&&L===Fn?(T.format=ec,T.minFilter=wn,T.generateMipmaps=!1):E=yo.sRGBToLinear(E):(L!==Fn||G!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),E}this.allocateTextureUnit=D,this.resetTextureUnits=fe,this.setTexture2D=k,this.setTexture2DArray=ee,this.setTexture3D=te,this.setTextureCube=ne,this.rebindTextures=ke,this.setupRenderTarget=H,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=W}function V1(n,e,t){let i=t.isWebGL2;function s(r,o=Rn){let a,c=Rt.getTransfer(o);if(r===Ei)return n.UNSIGNED_BYTE;if(r===au)return n.UNSIGNED_SHORT_4_4_4_4;if(r===cu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===bd)return n.BYTE;if(r===Td)return n.SHORT;if(r===Uc)return n.UNSIGNED_SHORT;if(r===ou)return n.INT;if(r===gi)return n.UNSIGNED_INT;if(r===yi)return n.FLOAT;if(r===hr)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Sd)return n.ALPHA;if(r===Fn)return n.RGBA;if(r===wd)return n.LUMINANCE;if(r===Rd)return n.LUMINANCE_ALPHA;if(r===qi)return n.DEPTH_COMPONENT;if(r===Us)return n.DEPTH_STENCIL;if(r===ec)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Ad)return n.RED;if(r===lu)return n.RED_INTEGER;if(r===Cd)return n.RG;if(r===hu)return n.RG_INTEGER;if(r===uu)return n.RGBA_INTEGER;if(r===ma||r===ga||r===ya||r===xa)if(c===Nt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ma)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ma)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ga)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ya)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Dl||r===Ul||r===Nl||r===Ol)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Dl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ul)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Nl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ol)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===fu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Fl||r===Bl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Fl)return c===Nt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Bl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===zl||r===Gl||r===kl||r===Vl||r===Wl||r===Xl||r===ql||r===Yl||r===Zl||r===Jl||r===Kl||r===$l||r===jl||r===Ql)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===zl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Gl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Vl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Wl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Xl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ql)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Yl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Zl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Kl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$l)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jl)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ql)return c===Nt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_a||r===eh||r===th)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===_a)return c===Nt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===eh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===th)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Pd||r===nh||r===ih||r===sh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===_a)return a.COMPRESSED_RED_RGTC1_EXT;if(r===nh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ih)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===sh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Xi?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var pc=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pe=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},W1={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(W1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},mc=class extends qn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=t.getContextAttributes(),m=null,p=null,_=[],y=[],M=new ue,P=null,w=new vn;w.layers.enable(1),w.viewport=new Qt;let R=new vn;R.layers.enable(2),R.viewport=new Qt;let N=[w,R],v=new pc;v.layers.enable(1),v.layers.enable(2);let b=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=_[J];return he===void 0&&(he=new or,_[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=_[J];return he===void 0&&(he=new or,_[J]=he),he.getGripSpace()},this.getHand=function(J){let he=_[J];return he===void 0&&(he=new or,_[J]=he),he.getHandSpace()};function X(J){let he=y.indexOf(J.inputSource);if(he===-1)return;let Ce=_[he];Ce!==void 0&&(Ce.update(J.inputSource,J.frame,l||o),Ce.dispatchEvent({type:J.type,data:J.inputSource}))}function fe(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",fe),s.removeEventListener("inputsourceschange",D);for(let J=0;J<_.length;J++){let he=y[J];he!==null&&(y[J]=null,_[J].disconnect(he))}b=null,F=null,e.setRenderTarget(m),d=null,f=null,u=null,s=null,p=null,ye.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",fe),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let he={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new ri(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let he=null,Ce=null,Ne=null;x.depth&&(Ne=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?Us:qi,Ce=x.stencil?Xi:gi);let Me={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new ri(f.textureWidth,f.textureHeight,{format:Fn,type:Ei,depthTexture:new wo(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ge=e.properties.get(p);Ge.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ye.setContext(s),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(J){for(let he=0;he<J.removed.length;he++){let Ce=J.removed[he],Ne=y.indexOf(Ce);Ne>=0&&(y[Ne]=null,_[Ne].disconnect(Ce))}for(let he=0;he<J.added.length;he++){let Ce=J.added[he],Ne=y.indexOf(Ce);if(Ne===-1){for(let Ge=0;Ge<_.length;Ge++)if(Ge>=y.length){y.push(Ce),Ne=Ge;break}else if(y[Ge]===null){y[Ge]=Ce,Ne=Ge;break}if(Ne===-1)break}let Me=_[Ne];Me&&Me.connect(Ce)}}let z=new A,k=new A;function ee(J,he,Ce){z.setFromMatrixPosition(he.matrixWorld),k.setFromMatrixPosition(Ce.matrixWorld);let Ne=z.distanceTo(k),Me=he.projectionMatrix.elements,Ge=Ce.projectionMatrix.elements,ze=Me[14]/(Me[10]-1),Ue=Me[14]/(Me[10]+1),ke=(Me[9]+1)/Me[5],H=(Me[9]-1)/Me[5],_e=(Me[8]-1)/Me[0],oe=(Ge[8]+1)/Ge[0],j=ze*_e,W=ze*oe,Se=Ne/(-_e+oe),ce=Se*-_e;he.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ce),J.translateZ(Se),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let T=ze+Se,E=Ue+Se,C=j-ce,L=W+(Ne-ce),G=ke*Ue/E*T,Q=H*Ue/E*T;J.projectionMatrix.makePerspective(C,L,G,Q,T,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function te(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;v.near=R.near=w.near=J.near,v.far=R.far=w.far=J.far,(b!==v.near||F!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,F=v.far);let he=J.parent,Ce=v.cameras;te(v,he);for(let Ne=0;Ne<Ce.length;Ne++)te(Ce[Ne],he);Ce.length===2?ee(v,w,R):v.projectionMatrix.copy(w.projectionMatrix),ne(J,v,he)};function ne(J,he,Ce){Ce===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(Ce.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ur*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)};let de=null;function le(J,he){if(h=he.getViewerPose(l||o),g=he,h!==null){let Ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let Ne=!1;Ce.length!==v.cameras.length&&(v.cameras.length=0,Ne=!0);for(let Me=0;Me<Ce.length;Me++){let Ge=Ce[Me],ze=null;if(d!==null)ze=d.getViewport(Ge);else{let ke=u.getViewSubImage(f,Ge);ze=ke.viewport,Me===0&&(e.setRenderTargetTextures(p,ke.colorTexture,f.ignoreDepthValues?void 0:ke.depthStencilTexture),e.setRenderTarget(p))}let Ue=N[Me];Ue===void 0&&(Ue=new vn,Ue.layers.enable(Me),Ue.viewport=new Qt,N[Me]=Ue),Ue.matrix.fromArray(Ge.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ge.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(ze.x,ze.y,ze.width,ze.height),Me===0&&(v.matrix.copy(Ue.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Ne===!0&&v.cameras.push(Ue)}}for(let Ce=0;Ce<_.length;Ce++){let Ne=y[Ce],Me=_[Ce];Ne!==null&&Me!==void 0&&Me.update(Ne,he,l||o)}de&&de(J,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),g=null}let ye=new _u;ye.setAnimationLoop(le),this.setAnimationLoop=function(J){de=J},this.dispose=function(){}}};function X1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,xu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*y,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function q1(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,y){let M=y.program;i.uniformBlockBinding(_,M)}function l(_,y){let M=s[_.id];M===void 0&&(g(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",m));let P=y.program;i.updateUBOMapping(_,P);let w=e.render.frame;r[_.id]!==w&&(f(_),r[_.id]=w)}function h(_){let y=u();_.__bindingPointIndex=y;let M=n.createBuffer(),P=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,P,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],M=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,R=M.length;w<R;w++){let N=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,b=N.length;v<b;v++){let F=N[v];if(d(F,w,v,P)===!0){let X=F.__offset,fe=Array.isArray(F.value)?F.value:[F.value],D=0;for(let z=0;z<fe.length;z++){let k=fe[z],ee=x(k);typeof k=="number"||typeof k=="boolean"?(F.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,X+D,F.__data)):k.isMatrix3?(F.__data[0]=k.elements[0],F.__data[1]=k.elements[1],F.__data[2]=k.elements[2],F.__data[3]=0,F.__data[4]=k.elements[3],F.__data[5]=k.elements[4],F.__data[6]=k.elements[5],F.__data[7]=0,F.__data[8]=k.elements[6],F.__data[9]=k.elements[7],F.__data[10]=k.elements[8],F.__data[11]=0):(k.toArray(F.__data,D),D+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,M,P){let w=_.value,R=y+"_"+M;if(P[R]===void 0)return typeof w=="number"||typeof w=="boolean"?P[R]=w:P[R]=w.clone(),!0;{let N=P[R];if(typeof w=="number"||typeof w=="boolean"){if(N!==w)return P[R]=w,!0}else if(N.equals(w)===!1)return N.copy(w),!0}return!1}function g(_){let y=_.uniforms,M=0,P=16;for(let R=0,N=y.length;R<N;R++){let v=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,F=v.length;b<F;b++){let X=v[b],fe=Array.isArray(X.value)?X.value:[X.value];for(let D=0,z=fe.length;D<z;D++){let k=fe[D],ee=x(k),te=M%P;te!==0&&P-te<ee.boundary&&(M+=P-te),X.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=M,M+=ee.storage}}}let w=M%P;return w>0&&(M+=P-w),_.__size=M,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var mr=class{constructor(e={}){let{canvas:t=tp(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rt,this._useLegacyLights=!1,this.toneMapping=_i,this.toneMappingExposure=1;let y=this,M=!1,P=0,w=0,R=null,N=-1,v=null,b=new Qt,F=new Qt,X=null,fe=new ot(0),D=0,z=t.width,k=t.height,ee=1,te=null,ne=null,de=new Qt(0,0,z,k),le=new Qt(0,0,z,k),ye=!1,J=new pr,he=!1,Ce=!1,Ne=null,Me=new Yt,Ge=new ue,ze=new A,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ke(){return R===null?ee:1}let H=i;function _e(S,B){for(let O=0;O<S.length;O++){let V=S[O],q=t.getContext(V,B);if(q!==null)return q}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",K,!1),H===null){let B=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&B.shift(),H=_e(B,S),H===null)throw _e(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let oe,j,W,Se,ce,T,E,C,L,G,Q,pe,Ee,xe,Te,Re,se,Oe,I,Z,re,ae,Ie,We;function Je(){oe=new ug(H),j=new rg(H,oe,e),oe.init(j),ae=new V1(H,oe,j),W=new G1(H,oe,j),Se=new pg(H),ce=new C1,T=new k1(H,oe,W,ce,j,ae,Se),E=new ag(y),C=new hg(y),L=new Mp(H,j),Ie=new ig(H,oe,L,j),G=new fg(H,L,Se,Ie),Q=new xg(H,G,L,Se),I=new yg(H,j,T),Re=new og(ce),pe=new A1(y,E,C,oe,j,Ie,Re),Ee=new X1(y,ce),xe=new I1,Te=new O1(oe,j),Oe=new ng(y,E,C,W,Q,f,c),se=new z1(y,Q,j),We=new q1(H,Se,j,W),Z=new sg(H,oe,Se,j),re=new dg(H,oe,Se,j),Se.programs=pe.programs,y.capabilities=j,y.extensions=oe,y.properties=ce,y.renderLists=xe,y.shadowMap=se,y.state=W,y.info=Se}Je();let Qe=new mc(y,H);this.xr=Qe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let S=oe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=oe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(S){S!==void 0&&(ee=S,this.setSize(z,k,!1))},this.getSize=function(S){return S.set(z,k)},this.setSize=function(S,B,O=!0){if(Qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=S,k=B,t.width=Math.floor(S*ee),t.height=Math.floor(B*ee),O===!0&&(t.style.width=S+"px",t.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(z*ee,k*ee).floor()},this.setDrawingBufferSize=function(S,B,O){z=S,k=B,ee=O,t.width=Math.floor(S*O),t.height=Math.floor(B*O),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(de)},this.setViewport=function(S,B,O,V){S.isVector4?de.set(S.x,S.y,S.z,S.w):de.set(S,B,O,V),W.viewport(b.copy(de).multiplyScalar(ee).floor())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,B,O,V){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,B,O,V),W.scissor(F.copy(le).multiplyScalar(ee).floor())},this.getScissorTest=function(){return ye},this.setScissorTest=function(S){W.setScissorTest(ye=S)},this.setOpaqueSort=function(S){te=S},this.setTransparentSort=function(S){ne=S},this.getClearColor=function(S){return S.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(S=!0,B=!0,O=!0){let V=0;if(S){let q=!1;if(R!==null){let be=R.texture.format;q=be===uu||be===hu||be===lu}if(q){let be=R.texture.type,Ae=be===Ei||be===gi||be===Uc||be===Xi||be===au||be===cu,He=Oe.getClearColor(),$e=Oe.getClearAlpha(),je=He.r,et=He.g,Ze=He.b;Ae?(d[0]=je,d[1]=et,d[2]=Ze,d[3]=$e,H.clearBufferuiv(H.COLOR,0,d)):(g[0]=je,g[1]=et,g[2]=Ze,g[3]=$e,H.clearBufferiv(H.COLOR,0,g))}else V|=H.COLOR_BUFFER_BIT}B&&(V|=H.DEPTH_BUFFER_BIT),O&&(V|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",K,!1),xe.dispose(),Te.dispose(),ce.dispose(),E.dispose(),C.dispose(),Q.dispose(),Ie.dispose(),We.dispose(),pe.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",Tt),Qe.removeEventListener("sessionend",vt),Ne&&(Ne.dispose(),Ne=null),zt.stop()};function we(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let S=Se.autoReset,B=se.enabled,O=se.autoUpdate,V=se.needsUpdate,q=se.type;Je(),Se.autoReset=S,se.enabled=B,se.autoUpdate=O,se.needsUpdate=V,se.type=q}function K(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function me(S){let B=S.target;B.removeEventListener("dispose",me),Ve(B)}function Ve(S){Fe(S),ce.remove(S)}function Fe(S){let B=ce.get(S).programs;B!==void 0&&(B.forEach(function(O){pe.releaseProgram(O)}),S.isShaderMaterial&&pe.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,O,V,q,be){B===null&&(B=Ue);let Ae=q.isMesh&&q.matrixWorld.determinant()<0,He=qe(S,B,O,V,q);W.setMaterial(V,Ae);let $e=O.index,je=1;if(V.wireframe===!0){if($e=G.getWireframeAttribute(O),$e===void 0)return;je=2}let et=O.drawRange,Ze=O.attributes.position,yt=et.start*je,Wt=(et.start+et.count)*je;be!==null&&(yt=Math.max(yt,be.start*je),Wt=Math.min(Wt,(be.start+be.count)*je)),$e!==null?(yt=Math.max(yt,0),Wt=Math.min(Wt,$e.count)):Ze!=null&&(yt=Math.max(yt,0),Wt=Math.min(Wt,Ze.count));let Dt=Wt-yt;if(Dt<0||Dt===1/0)return;Ie.setup(q,V,He,O,$e);let St,xt=Z;if($e!==null&&(St=L.get($e),xt=re,xt.setIndex(St)),q.isMesh)V.wireframe===!0?(W.setLineWidth(V.wireframeLinewidth*ke()),xt.setMode(H.LINES)):xt.setMode(H.TRIANGLES);else if(q.isLine){let st=V.linewidth;st===void 0&&(st=1),W.setLineWidth(st*ke()),q.isLineSegments?xt.setMode(H.LINES):q.isLineLoop?xt.setMode(H.LINE_LOOP):xt.setMode(H.LINE_STRIP)}else q.isPoints?xt.setMode(H.POINTS):q.isSprite&&xt.setMode(H.TRIANGLES);if(q.isBatchedMesh)xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)xt.renderInstances(yt,Dt,q.count);else if(O.isInstancedBufferGeometry){let st=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Kn=Math.min(O.instanceCount,st);xt.renderInstances(yt,Dt,Kn)}else xt.render(yt,Dt)};function ct(S,B,O){S.transparent===!0&&S.side===lt&&S.forceSinglePass===!1?(S.side=mn,S.needsUpdate=!0,Be(S,B,O),S.side=vi,S.needsUpdate=!0,Be(S,B,O),S.side=lt):Be(S,B,O)}this.compile=function(S,B,O=null){O===null&&(O=S),m=Te.get(O),m.init(),_.push(m),O.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),S!==O&&S.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(y._useLegacyLights);let V=new Set;return S.traverse(function(q){let be=q.material;if(be)if(Array.isArray(be))for(let Ae=0;Ae<be.length;Ae++){let He=be[Ae];ct(He,O,q),V.add(He)}else ct(be,O,q),V.add(be)}),_.pop(),m=null,V},this.compileAsync=function(S,B,O=null){let V=this.compile(S,B,O);return new Promise(q=>{function be(){if(V.forEach(function(Ae){ce.get(Ae).currentProgram.isReady()&&V.delete(Ae)}),V.size===0){q(S);return}setTimeout(be,10)}oe.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let gt=null;function Pt(S){gt&&gt(S)}function Tt(){zt.stop()}function vt(){zt.start()}let zt=new _u;zt.setAnimationLoop(Pt),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(S){gt=S,Qe.setAnimationLoop(S),S===null?zt.stop():zt.start()},Qe.addEventListener("sessionstart",Tt),Qe.addEventListener("sessionend",vt),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(B),B=Qe.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,B,R),m=Te.get(S,_.length),m.init(),_.push(m),Me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),J.setFromProjectionMatrix(Me),Ce=this.localClippingEnabled,he=Re.init(this.clippingPlanes,Ce),x=xe.get(S,p.length),x.init(),p.push(x),Ln(S,B,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(te,ne),this.info.render.frame++,he===!0&&Re.beginShadows();let O=m.state.shadowsArray;if(se.render(O,S,B),he===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset(),Oe.render(x,S),m.setupLights(y._useLegacyLights),B.isArrayCamera){let V=B.cameras;for(let q=0,be=V.length;q<be;q++){let Ae=V[q];Y(x,S,Ae,Ae.viewport)}}else Y(x,S,B);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(y,S,B),Ie.resetDefaultState(),N=-1,v=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Ln(S,B,O,V){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)O=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||J.intersectsSprite(S)){V&&ze.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Me);let Ae=Q.update(S),He=S.material;He.visible&&x.push(S,Ae,He,O,ze.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||J.intersectsObject(S))){let Ae=Q.update(S),He=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ze.copy(S.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ze.copy(Ae.boundingSphere.center)),ze.applyMatrix4(S.matrixWorld).applyMatrix4(Me)),Array.isArray(He)){let $e=Ae.groups;for(let je=0,et=$e.length;je<et;je++){let Ze=$e[je],yt=He[Ze.materialIndex];yt&&yt.visible&&x.push(S,Ae,yt,O,ze.z,Ze)}}else He.visible&&x.push(S,Ae,He,O,ze.z,null)}}let be=S.children;for(let Ae=0,He=be.length;Ae<He;Ae++)Ln(be[Ae],B,O,V)}function Y(S,B,O,V){let q=S.opaque,be=S.transmissive,Ae=S.transparent;m.setupLightsView(O),he===!0&&Re.setGlobalState(y.clippingPlanes,O),be.length>0&&$(q,be,B,O),V&&W.viewport(b.copy(V)),q.length>0&&ve(q,B,O),be.length>0&&ve(be,B,O),Ae.length>0&&ve(Ae,B,O),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function $(S,B,O,V){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;let be=j.isWebGL2;Ne===null&&(Ne=new ri(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")?hr:Ei,minFilter:lr,samples:be?4:0})),y.getDrawingBufferSize(Ge),be?Ne.setSize(Ge.x,Ge.y):Ne.setSize(mo(Ge.x),mo(Ge.y));let Ae=y.getRenderTarget();y.setRenderTarget(Ne),y.getClearColor(fe),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear();let He=y.toneMapping;y.toneMapping=_i,ve(S,O,V),T.updateMultisampleRenderTarget(Ne),T.updateRenderTargetMipmap(Ne);let $e=!1;for(let je=0,et=B.length;je<et;je++){let Ze=B[je],yt=Ze.object,Wt=Ze.geometry,Dt=Ze.material,St=Ze.group;if(Dt.side===lt&&yt.layers.test(V.layers)){let xt=Dt.side;Dt.side=mn,Dt.needsUpdate=!0,De(yt,O,V,Wt,Dt,St),Dt.side=xt,Dt.needsUpdate=!0,$e=!0}}$e===!0&&(T.updateMultisampleRenderTarget(Ne),T.updateRenderTargetMipmap(Ne)),y.setRenderTarget(Ae),y.setClearColor(fe,D),y.toneMapping=He}function ve(S,B,O){let V=B.isScene===!0?B.overrideMaterial:null;for(let q=0,be=S.length;q<be;q++){let Ae=S[q],He=Ae.object,$e=Ae.geometry,je=V===null?Ae.material:V,et=Ae.group;He.layers.test(O.layers)&&De(He,B,O,$e,je,et)}}function De(S,B,O,V,q,be){S.onBeforeRender(y,B,O,V,q,be),S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(y,B,O,V,S,be),q.transparent===!0&&q.side===lt&&q.forceSinglePass===!1?(q.side=mn,q.needsUpdate=!0,y.renderBufferDirect(O,B,V,q,S,be),q.side=vi,q.needsUpdate=!0,y.renderBufferDirect(O,B,V,q,S,be),q.side=lt):y.renderBufferDirect(O,B,V,q,S,be),S.onAfterRender(y,B,O,V,q,be)}function Be(S,B,O){B.isScene!==!0&&(B=Ue);let V=ce.get(S),q=m.state.lights,be=m.state.shadowsArray,Ae=q.state.version,He=pe.getParameters(S,q.state,be,B,O),$e=pe.getProgramCacheKey(He),je=V.programs;V.environment=S.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(S.isMeshStandardMaterial?C:E).get(S.envMap||V.environment),je===void 0&&(S.addEventListener("dispose",me),je=new Map,V.programs=je);let et=je.get($e);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===Ae)return ut(S,He),et}else He.uniforms=pe.getUniforms(S),S.onBuild(O,He,y),S.onBeforeCompile(He,y),et=pe.acquireProgram(He,$e),je.set($e,et),V.uniforms=He.uniforms;let Ze=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ze.clippingPlanes=Re.uniform),ut(S,He),V.needsLights=nt(S),V.lightsStateVersion=Ae,V.needsLights&&(Ze.ambientLightColor.value=q.state.ambient,Ze.lightProbe.value=q.state.probe,Ze.directionalLights.value=q.state.directional,Ze.directionalLightShadows.value=q.state.directionalShadow,Ze.spotLights.value=q.state.spot,Ze.spotLightShadows.value=q.state.spotShadow,Ze.rectAreaLights.value=q.state.rectArea,Ze.ltc_1.value=q.state.rectAreaLTC1,Ze.ltc_2.value=q.state.rectAreaLTC2,Ze.pointLights.value=q.state.point,Ze.pointLightShadows.value=q.state.pointShadow,Ze.hemisphereLights.value=q.state.hemi,Ze.directionalShadowMap.value=q.state.directionalShadowMap,Ze.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ze.spotShadowMap.value=q.state.spotShadowMap,Ze.spotLightMatrix.value=q.state.spotLightMatrix,Ze.spotLightMap.value=q.state.spotLightMap,Ze.pointShadowMap.value=q.state.pointShadowMap,Ze.pointShadowMatrix.value=q.state.pointShadowMatrix),V.currentProgram=et,V.uniformsList=null,et}function it(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=Ls.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function ut(S,B){let O=ce.get(S);O.outputColorSpace=B.outputColorSpace,O.batching=B.batching,O.instancing=B.instancing,O.instancingColor=B.instancingColor,O.skinning=B.skinning,O.morphTargets=B.morphTargets,O.morphNormals=B.morphNormals,O.morphColors=B.morphColors,O.morphTargetsCount=B.morphTargetsCount,O.numClippingPlanes=B.numClippingPlanes,O.numIntersection=B.numClipIntersection,O.vertexAlphas=B.vertexAlphas,O.vertexTangents=B.vertexTangents,O.toneMapping=B.toneMapping}function qe(S,B,O,V,q){B.isScene!==!0&&(B=Ue),T.resetTextureUnits();let be=B.fog,Ae=V.isMeshStandardMaterial?B.environment:null,He=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:si,$e=(V.isMeshStandardMaterial?C:E).get(V.envMap||Ae),je=V.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,et=!!O.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ze=!!O.morphAttributes.position,yt=!!O.morphAttributes.normal,Wt=!!O.morphAttributes.color,Dt=_i;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Dt=y.toneMapping);let St=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,xt=St!==void 0?St.length:0,st=ce.get(V),Kn=m.state.lights;if(he===!0&&(Ce===!0||S!==v)){let Tn=S===v&&V.id===N;Re.setState(V,S,Tn)}let Vt=!1;V.version===st.__version?(st.needsLights&&st.lightsStateVersion!==Kn.state.version||st.outputColorSpace!==He||q.isBatchedMesh&&st.batching===!1||!q.isBatchedMesh&&st.batching===!0||q.isInstancedMesh&&st.instancing===!1||!q.isInstancedMesh&&st.instancing===!0||q.isSkinnedMesh&&st.skinning===!1||!q.isSkinnedMesh&&st.skinning===!0||q.isInstancedMesh&&st.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&st.instancingColor===!1&&q.instanceColor!==null||st.envMap!==$e||V.fog===!0&&st.fog!==be||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==Re.numPlanes||st.numIntersection!==Re.numIntersection)||st.vertexAlphas!==je||st.vertexTangents!==et||st.morphTargets!==Ze||st.morphNormals!==yt||st.morphColors!==Wt||st.toneMapping!==Dt||j.isWebGL2===!0&&st.morphTargetsCount!==xt)&&(Vt=!0):(Vt=!0,st.__version=V.version);let Ui=st.currentProgram;Vt===!0&&(Ui=Be(V,B,q));let Sl=!1,Js=!1,ua=!1,rn=Ui.getUniforms(),Ni=st.uniforms;if(W.useProgram(Ui.program)&&(Sl=!0,Js=!0,ua=!0),V.id!==N&&(N=V.id,Js=!0),Sl||v!==S){rn.setValue(H,"projectionMatrix",S.projectionMatrix),rn.setValue(H,"viewMatrix",S.matrixWorldInverse);let Tn=rn.map.cameraPosition;Tn!==void 0&&Tn.setValue(H,ze.setFromMatrixPosition(S.matrixWorld)),j.logarithmicDepthBuffer&&rn.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&rn.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Js=!0,ua=!0)}if(q.isSkinnedMesh){rn.setOptional(H,q,"bindMatrix"),rn.setOptional(H,q,"bindMatrixInverse");let Tn=q.skeleton;Tn&&(j.floatVertexTextures?(Tn.boneTexture===null&&Tn.computeBoneTexture(),rn.setValue(H,"boneTexture",Tn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(rn.setOptional(H,q,"batchingTexture"),rn.setValue(H,"batchingTexture",q._matricesTexture,T));let fa=O.morphAttributes;if((fa.position!==void 0||fa.normal!==void 0||fa.color!==void 0&&j.isWebGL2===!0)&&I.update(q,O,Ui),(Js||st.receiveShadow!==q.receiveShadow)&&(st.receiveShadow=q.receiveShadow,rn.setValue(H,"receiveShadow",q.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ni.envMap.value=$e,Ni.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),Js&&(rn.setValue(H,"toneMappingExposure",y.toneMappingExposure),st.needsLights&&Ke(Ni,ua),be&&V.fog===!0&&Ee.refreshFogUniforms(Ni,be),Ee.refreshMaterialUniforms(Ni,V,ee,k,Ne),Ls.upload(H,it(st),Ni,T)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ls.upload(H,it(st),Ni,T),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&rn.setValue(H,"center",q.center),rn.setValue(H,"modelViewMatrix",q.modelViewMatrix),rn.setValue(H,"normalMatrix",q.normalMatrix),rn.setValue(H,"modelMatrix",q.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Tn=V.uniformsGroups;for(let da=0,Gf=Tn.length;da<Gf;da++)if(j.isWebGL2){let wl=Tn[da];We.update(wl,Ui),We.bind(wl,Ui)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ui}function Ke(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function nt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,B,O){ce.get(S.texture).__webglTexture=B,ce.get(S.depthTexture).__webglTexture=O;let V=ce.get(S);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=O===void 0,V.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,B){let O=ce.get(S);O.__webglFramebuffer=B,O.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,O=0){R=S,P=B,w=O;let V=!0,q=null,be=!1,Ae=!1;if(S){let $e=ce.get(S);$e.__useDefaultFramebuffer!==void 0?(W.bindFramebuffer(H.FRAMEBUFFER,null),V=!1):$e.__webglFramebuffer===void 0?T.setupRenderTarget(S):$e.__hasExternalTextures&&T.rebindTextures(S,ce.get(S.texture).__webglTexture,ce.get(S.depthTexture).__webglTexture);let je=S.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ae=!0);let et=ce.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(et[B])?q=et[B][O]:q=et[B],be=!0):j.isWebGL2&&S.samples>0&&T.useMultisampledRTT(S)===!1?q=ce.get(S).__webglMultisampledFramebuffer:Array.isArray(et)?q=et[O]:q=et,b.copy(S.viewport),F.copy(S.scissor),X=S.scissorTest}else b.copy(de).multiplyScalar(ee).floor(),F.copy(le).multiplyScalar(ee).floor(),X=ye;if(W.bindFramebuffer(H.FRAMEBUFFER,q)&&j.drawBuffers&&V&&W.drawBuffers(S,q),W.viewport(b),W.scissor(F),W.setScissorTest(X),be){let $e=ce.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,$e.__webglTexture,O)}else if(Ae){let $e=ce.get(S.texture),je=B||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,$e.__webglTexture,O||0,je)}N=-1},this.readRenderTargetPixels=function(S,B,O,V,q,be,Ae){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ae!==void 0&&(He=He[Ae]),He){W.bindFramebuffer(H.FRAMEBUFFER,He);try{let $e=S.texture,je=$e.format,et=$e.type;if(je!==Fn&&ae.convert(je)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ze=et===hr&&(oe.has("EXT_color_buffer_half_float")||j.isWebGL2&&oe.has("EXT_color_buffer_float"));if(et!==Ei&&ae.convert(et)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(et===yi&&(j.isWebGL2||oe.has("OES_texture_float")||oe.has("WEBGL_color_buffer_float")))&&!Ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-V&&O>=0&&O<=S.height-q&&H.readPixels(B,O,V,q,ae.convert(je),ae.convert(et),be)}finally{let $e=R!==null?ce.get(R).__webglFramebuffer:null;W.bindFramebuffer(H.FRAMEBUFFER,$e)}}},this.copyFramebufferToTexture=function(S,B,O=0){let V=Math.pow(2,-O),q=Math.floor(B.image.width*V),be=Math.floor(B.image.height*V);T.setTexture2D(B,0),H.copyTexSubImage2D(H.TEXTURE_2D,O,0,0,S.x,S.y,q,be),W.unbindTexture()},this.copyTextureToTexture=function(S,B,O,V=0){let q=B.image.width,be=B.image.height,Ae=ae.convert(O.format),He=ae.convert(O.type);T.setTexture2D(O,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment),B.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,V,S.x,S.y,q,be,Ae,He,B.image.data):B.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,V,S.x,S.y,B.mipmaps[0].width,B.mipmaps[0].height,Ae,B.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,V,S.x,S.y,Ae,He,B.image),V===0&&O.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),W.unbindTexture()},this.copyTextureToTexture3D=function(S,B,O,V,q=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let be=S.max.x-S.min.x+1,Ae=S.max.y-S.min.y+1,He=S.max.z-S.min.z+1,$e=ae.convert(V.format),je=ae.convert(V.type),et;if(V.isData3DTexture)T.setTexture3D(V,0),et=H.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)T.setTexture2DArray(V,0),et=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let Ze=H.getParameter(H.UNPACK_ROW_LENGTH),yt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Wt=H.getParameter(H.UNPACK_SKIP_PIXELS),Dt=H.getParameter(H.UNPACK_SKIP_ROWS),St=H.getParameter(H.UNPACK_SKIP_IMAGES),xt=O.isCompressedTexture?O.mipmaps[q]:O.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,xt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,S.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,S.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,S.min.z),O.isDataTexture||O.isData3DTexture?H.texSubImage3D(et,q,B.x,B.y,B.z,be,Ae,He,$e,je,xt.data):O.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(et,q,B.x,B.y,B.z,be,Ae,He,$e,xt.data)):H.texSubImage3D(et,q,B.x,B.y,B.z,be,Ae,He,$e,je,xt),H.pixelStorei(H.UNPACK_ROW_LENGTH,Ze),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,yt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Wt),H.pixelStorei(H.UNPACK_SKIP_ROWS,Dt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,St),q===0&&V.generateMipmaps&&H.generateMipmap(et),W.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),W.unbindTexture()},this.resetState=function(){P=0,w=0,R=null,W.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Nc?"display-p3":"srgb",t.unpackColorSpace=Rt.workingColorSpace===zo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===rt?Yi:du}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Yi?rt:si}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},gc=class extends mr{};gc.prototype.isWebGL1Renderer=!0;var Ro=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ao=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new A,gr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bi=class extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bs,er=new A,Ts=new A,Ss=new A,ws=new ue,tr=new ue,Su=new Yt,eo=new A,nr=new A,to=new A,Zh=new ue,Va=new ue,Jh=new ue,Ki=class extends cn{constructor(e=new bi){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Co(t,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new gr(i,3,0,!1)),bs.setAttribute("uv",new gr(i,2,3,!1))}this.geometry=bs,this.material=e,this.center=new ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),Su.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-Ss.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;no(eo.set(-.5,-.5,0),Ss,o,Ts,s,r),no(nr.set(.5,-.5,0),Ss,o,Ts,s,r),no(to.set(.5,.5,0),Ss,o,Ts,s,r),Zh.set(0,0),Va.set(1,0),Jh.set(1,1);let a=e.ray.intersectTriangle(eo,nr,to,!1,er);if(a===null&&(no(nr.set(-.5,.5,0),Ss,o,Ts,s,r),Va.set(0,1),a=e.ray.intersectTriangle(eo,to,nr,!1,er),a===null))return;let c=e.ray.origin.distanceTo(er);c<e.near||c>e.far||t.push({distance:c,point:er.clone(),uv:Wi.getInterpolation(er,eo,nr,to,Zh,Va,Jh,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function no(n,e,t,i,s,r){ws.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(tr.x=r*ws.x-s*ws.y,tr.y=s*ws.x+r*ws.y):tr.copy(ws),n.copy(e),n.x+=tr.x,n.y+=tr.y,n.applyMatrix4(Su)}var Ut=class extends gn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ue:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new A,s=[],r=[],o=[],a=new A,c=new Yt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Zt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yr=class extends Cn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){let i=t||new ue,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yc=class extends yr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zc(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var io=new A,Wa=new zc,Xa=new zc,qa=new zc,pt=class extends Cn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new A){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(io.subVectors(s[0],s[1]).add(s[0]),l=io);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(io.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=io),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Wa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Xa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),qa.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Xa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),qa.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Wa.calc(c),Xa.calc(c),qa.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Y1(n,e){let t=1-n;return t*t*e}function Z1(n,e){return 2*(1-n)*n*e}function J1(n,e){return n*n*e}function ar(n,e,t,i){return Y1(n,e)+Z1(n,t)+J1(n,i)}function K1(n,e){let t=1-n;return t*t*t*e}function $1(n,e){let t=1-n;return 3*t*t*n*e}function j1(n,e){return 3*(1-n)*n*n*e}function Q1(n,e){return n*n*n*e}function cr(n,e,t,i,s){return K1(n,e)+$1(n,t)+j1(n,i)+Q1(n,s)}var Po=class extends Cn{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends Cn{constructor(e=new A,t=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(cr(e,s.x,r.x,o.x,a.x),cr(e,s.y,r.y,o.y,a.y),cr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends Cn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oi=class extends Cn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Cn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ti=class extends Cn{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ar(e,s.x,r.x,o.x),ar(e,s.y,r.y,o.y),ar(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Kh(a,c.x,l.x,h.x,u.x),Kh(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:pt,CubicBezierCurve:Po,CubicBezierCurve3:xc,EllipseCurve:yr,LineCurve:Io,LineCurve3:oi,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:Ti,SplineCurve:Bs}),_c=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ho[s.type]().fromJSON(s))}return this}},xr=class extends _c{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Io(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Lo(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Po(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Bs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new yr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bn=class n extends at{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Zt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new A,f=new ue,d=new A,g=new A,x=new A,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=t;_++){let y=i+_*h*s,M=Math.sin(y),P=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*P,o.push(u.x,u.y,u.z),f.x=_/t,f.y=w/(e.length-1),a.push(f.x,f.y);let R=c[3*w+0]*M,N=c[3*w+1],v=c[3*w+0]*P;l.push(R,N,v)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let M=y+_*e.length,P=M,w=M+e.length,R=M+e.length+1,N=M+1;r.push(P,w,N),r.push(R,N,w)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Pn=class n extends Bn{constructor(e=1,t=1,i=4,s=8){let r=new xr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Si=class n extends at{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new A,h=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bt=class n extends at{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function _(){let M=new A,P=new A,w=0,R=(t-e)/i;for(let N=0;N<=r;N++){let v=[],b=N/r,F=b*(t-e)+e;for(let X=0;X<=s;X++){let fe=X/s,D=fe*c+a,z=Math.sin(D),k=Math.cos(D);P.x=F*z,P.y=-b*i+m,P.z=F*k,u.push(P.x,P.y,P.z),M.set(z,R,k).normalize(),f.push(M.x,M.y,M.z),d.push(fe,1-b),v.push(g++)}x.push(v)}for(let N=0;N<s;N++)for(let v=0;v<r;v++){let b=x[v][N],F=x[v+1][N],X=x[v+1][N+1],fe=x[v][N+1];h.push(b,F,fe),h.push(F,X,fe),w+=6}l.addGroup(p,w,0),p+=w}function y(M){let P=g,w=new ue,R=new A,N=0,v=M===!0?e:t,b=M===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let F=g;for(let X=0;X<=s;X++){let D=X/s*c+a,z=Math.cos(D),k=Math.sin(D);R.x=v*k,R.y=m*b,R.z=v*z,u.push(R.x,R.y,R.z),f.push(0,b,0),w.x=z*.5+.5,w.y=k*.5*b+.5,d.push(w.x,w.y),g++}for(let X=0;X<s;X++){let fe=P+X,D=F+X;M===!0?h.push(D,D+1,fe):h.push(D+1,D,fe),N+=3}l.addGroup(p,N,M===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yn=class n extends Bt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ec=class n extends at{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new A,M=new A,P=new A;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],M),d(t[w+2],P),c(y,M,P,_)}function c(_,y,M,P){let w=P+1,R=[];for(let N=0;N<=w;N++){R[N]=[];let v=_.clone().lerp(M,N/w),b=y.clone().lerp(M,N/w),F=w-N;for(let X=0;X<=F;X++)X===0&&N===w?R[N][X]=v:R[N][X]=v.clone().lerp(b,X/F)}for(let N=0;N<w;N++)for(let v=0;v<2*(w-N)-1;v++){let b=Math.floor(v/2);v%2===0?(f(R[N][b+1]),f(R[N+1][b]),f(R[N][b])):(f(R[N][b+1]),f(R[N+1][b+1]),f(R[N+1][b]))}}function l(_){let y=new A;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new A;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=m(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;o.push(M,1-P)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],M=o[_+2],P=o[_+4],w=Math.max(y,M,P),R=Math.min(y,M,P);w>.9&&R<.1&&(y<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),P<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){let _=new A,y=new A,M=new A,P=new A,w=new ue,R=new ue,N=new ue;for(let v=0,b=0;v<r.length;v+=9,b+=6){_.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),w.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),N.set(o[b+4],o[b+5]),P.copy(_).add(y).add(M).divideScalar(3);let F=m(P);x(w,b+0,_,F),x(R,b+2,y,F),x(N,b+4,M,F)}}function x(_,y,M,P){P<0&&_.x===1&&(o[y]=_.x-1),M.x===0&&M.z===0&&(o[y]=P/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Mt=class extends xr{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new xr().fromJSON(s))}return this}},ey={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=wu(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(i&&(r=ry(n,e,r,t)),n.length>80*t){a=l=n[0],c=h=n[1];for(let g=t;g<s;g+=t)u=n[g],f=n[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return _r(r,o,t,a,c,d,0),o}};function wu(n,e,t,i,s){let r,o;if(s===gy(n,e,t,i)>0)for(r=e;r<t;r+=i)o=$h(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=$h(r,n[r],n[r+1],o);return o&&ko(o,o.next)&&(vr(o),o=o.next),o}function $i(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ko(t,t.next)||Gt(t.prev,t,t.next)===0)){if(vr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function _r(n,e,t,i,s,r,o){if(!n)return;!o&&r&&hy(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?ny(n,i,s,r):ty(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),vr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=iy($i(n),e,t),_r(n,e,t,i,s,r,2)):o===2&&sy(n,e,t,i,s,r):_r($i(n),e,t,i,s,r,1);break}}}function ty(n){let e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Cs(s,a,r,c,o,l,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ny(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Gt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=vc(d,g,e,t,i),_=vc(x,m,e,t,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=p&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Cs(a,h,c,u,l,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Cs(a,h,c,u,l,f,M.x,M.y)&&Gt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Cs(a,h,c,u,l,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Cs(a,h,c,u,l,f,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function iy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!ko(s,r)&&Ru(s,i,i.next,r)&&Er(s,r)&&Er(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),vr(i),vr(i.next),i=n=r),i=i.next}while(i!==n);return $i(i)}function sy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dy(o,a)){let c=Au(o,a);o=$i(o,o.next),c=$i(c,c.next),_r(o,e,t,i,s,r,0),_r(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ry(n,e,t,i){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=wu(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(fy(l));for(s.sort(oy),r=0;r<s.length;r++)t=ay(s[r],t);return t}function oy(n,e){return n.x-e.x}function ay(n,e){let t=cy(n,e);if(!t)return e;let i=Au(t,n);return $i(i,i.next),$i(t,t.next)}function cy(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Cs(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Er(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&ly(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function ly(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function hy(n,e,t,i){let s=n;do s.z===0&&(s.z=vc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,uy(s)}function uy(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function vc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function fy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cs(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function dy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!py(n,e)&&(Er(n,e)&&Er(e,n)&&my(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||ko(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ko(n,e){return n.x===e.x&&n.y===e.y}function Ru(n,e,t,i){let s=ro(Gt(n,e,t)),r=ro(Gt(n,e,i)),o=ro(Gt(t,i,n)),a=ro(Gt(t,i,e));return!!(s!==r&&o!==a||s===0&&so(n,t,e)||r===0&&so(n,i,e)||o===0&&so(t,n,i)||a===0&&so(t,e,i))}function so(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ro(n){return n>0?1:n<0?-1:0}function py(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ru(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Er(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function my(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Au(n,e){let t=new Mc(n.i,n.x,n.y),i=new Mc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function $h(n,e,t,i){let s=new Mc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Zi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];jh(e),Qh(i,e);let o=e.length;t.forEach(jh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Qh(i,t[c]);let a=ey.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function jh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Qh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var $t=class n extends at{constructor(e=new Mt([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:yy,y,M=!1,P,w,R,N;p&&(y=p.getSpacedPoints(h),M=!0,f=!1,P=p.computeFrenetFrames(h,!1),w=new A,R=new A,N=new A),f||(m=0,d=0,g=0,x=0);let v=a.extractPoints(l),b=v.shape,F=v.holes;if(!Zi.isClockWise(b)){b=b.reverse();for(let H=0,_e=F.length;H<_e;H++){let oe=F[H];Zi.isClockWise(oe)&&(F[H]=oe.reverse())}}let fe=Zi.triangulateShape(b,F),D=b;for(let H=0,_e=F.length;H<_e;H++){let oe=F[H];b=b.concat(oe)}function z(H,_e,oe){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(_e,oe)}let k=b.length,ee=fe.length;function te(H,_e,oe){let j,W,Se,ce=H.x-_e.x,T=H.y-_e.y,E=oe.x-H.x,C=oe.y-H.y,L=ce*ce+T*T,G=ce*C-T*E;if(Math.abs(G)>Number.EPSILON){let Q=Math.sqrt(L),pe=Math.sqrt(E*E+C*C),Ee=_e.x-T/Q,xe=_e.y+ce/Q,Te=oe.x-C/pe,Re=oe.y+E/pe,se=((Te-Ee)*C-(Re-xe)*E)/(ce*C-T*E);j=Ee+ce*se-H.x,W=xe+T*se-H.y;let Oe=j*j+W*W;if(Oe<=2)return new ue(j,W);Se=Math.sqrt(Oe/2)}else{let Q=!1;ce>Number.EPSILON?E>Number.EPSILON&&(Q=!0):ce<-Number.EPSILON?E<-Number.EPSILON&&(Q=!0):Math.sign(T)===Math.sign(C)&&(Q=!0),Q?(j=-T,W=ce,Se=Math.sqrt(L)):(j=ce,W=T,Se=Math.sqrt(L/2))}return new ue(j/Se,W/Se)}let ne=[];for(let H=0,_e=D.length,oe=_e-1,j=H+1;H<_e;H++,oe++,j++)oe===_e&&(oe=0),j===_e&&(j=0),ne[H]=te(D[H],D[oe],D[j]);let de=[],le,ye=ne.concat();for(let H=0,_e=F.length;H<_e;H++){let oe=F[H];le=[];for(let j=0,W=oe.length,Se=W-1,ce=j+1;j<W;j++,Se++,ce++)Se===W&&(Se=0),ce===W&&(ce=0),le[j]=te(oe[j],oe[Se],oe[ce]);de.push(le),ye=ye.concat(le)}for(let H=0;H<m;H++){let _e=H/m,oe=d*Math.cos(_e*Math.PI/2),j=g*Math.sin(_e*Math.PI/2)+x;for(let W=0,Se=D.length;W<Se;W++){let ce=z(D[W],ne[W],j);Me(ce.x,ce.y,-oe)}for(let W=0,Se=F.length;W<Se;W++){let ce=F[W];le=de[W];for(let T=0,E=ce.length;T<E;T++){let C=z(ce[T],le[T],j);Me(C.x,C.y,-oe)}}}let J=g+x;for(let H=0;H<k;H++){let _e=f?z(b[H],ye[H],J):b[H];M?(R.copy(P.normals[0]).multiplyScalar(_e.x),w.copy(P.binormals[0]).multiplyScalar(_e.y),N.copy(y[0]).add(R).add(w),Me(N.x,N.y,N.z)):Me(_e.x,_e.y,0)}for(let H=1;H<=h;H++)for(let _e=0;_e<k;_e++){let oe=f?z(b[_e],ye[_e],J):b[_e];M?(R.copy(P.normals[H]).multiplyScalar(oe.x),w.copy(P.binormals[H]).multiplyScalar(oe.y),N.copy(y[H]).add(R).add(w),Me(N.x,N.y,N.z)):Me(oe.x,oe.y,u/h*H)}for(let H=m-1;H>=0;H--){let _e=H/m,oe=d*Math.cos(_e*Math.PI/2),j=g*Math.sin(_e*Math.PI/2)+x;for(let W=0,Se=D.length;W<Se;W++){let ce=z(D[W],ne[W],j);Me(ce.x,ce.y,u+oe)}for(let W=0,Se=F.length;W<Se;W++){let ce=F[W];le=de[W];for(let T=0,E=ce.length;T<E;T++){let C=z(ce[T],le[T],j);M?Me(C.x,C.y+y[h-1].y,y[h-1].x+oe):Me(C.x,C.y,u+oe)}}}he(),Ce();function he(){let H=s.length/3;if(f){let _e=0,oe=k*_e;for(let j=0;j<ee;j++){let W=fe[j];Ge(W[2]+oe,W[1]+oe,W[0]+oe)}_e=h+m*2,oe=k*_e;for(let j=0;j<ee;j++){let W=fe[j];Ge(W[0]+oe,W[1]+oe,W[2]+oe)}}else{for(let _e=0;_e<ee;_e++){let oe=fe[_e];Ge(oe[2],oe[1],oe[0])}for(let _e=0;_e<ee;_e++){let oe=fe[_e];Ge(oe[0]+k*h,oe[1]+k*h,oe[2]+k*h)}}i.addGroup(H,s.length/3-H,0)}function Ce(){let H=s.length/3,_e=0;Ne(D,_e),_e+=D.length;for(let oe=0,j=F.length;oe<j;oe++){let W=F[oe];Ne(W,_e),_e+=W.length}i.addGroup(H,s.length/3-H,1)}function Ne(H,_e){let oe=H.length;for(;--oe>=0;){let j=oe,W=oe-1;W<0&&(W=H.length-1);for(let Se=0,ce=h+m*2;Se<ce;Se++){let T=k*Se,E=k*(Se+1),C=_e+j+T,L=_e+W+T,G=_e+W+E,Q=_e+j+E;ze(C,L,G,Q)}}}function Me(H,_e,oe){c.push(H),c.push(_e),c.push(oe)}function Ge(H,_e,oe){Ue(H),Ue(_e),Ue(oe);let j=s.length/3,W=_.generateTopUV(i,s,j-3,j-2,j-1);ke(W[0]),ke(W[1]),ke(W[2])}function ze(H,_e,oe,j){Ue(H),Ue(_e),Ue(j),Ue(_e),Ue(oe),Ue(j);let W=s.length/3,Se=_.generateSideWallUV(i,s,W-6,W-3,W-2,W-1);ke(Se[0]),ke(Se[1]),ke(Se[3]),ke(Se[1]),ke(Se[2]),ke(Se[3])}function Ue(H){s.push(c[H*3+0]),s.push(c[H*3+1]),s.push(c[H*3+2])}function ke(H){r.push(H.x),r.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return xy(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ho[s.type]().fromJSON(s)),new n(i,e.options)}},yy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new ue(r,o),new ue(a,c),new ue(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-u),new ue(f,1-g),new ue(x,1-p)]:[new ue(a,1-c),new ue(h,1-u),new ue(d,1-g),new ue(m,1-p)]}};function xy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Do=class n extends Ec{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var tt=class n extends at{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new A,f=new A,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],y=p/i,M=0;p===0&&o===0?M=.5/t:p===i&&c===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let w=P/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+M,1-y),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=h[p][_+1],M=h[p][_],P=h[p+1][_],w=h[p+1][_+1];(p!==0||o>0)&&d.push(y,M,w),(p!==i-1||c<Math.PI)&&d.push(M,P,w)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Et=class n extends at{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new A,u=new A,f=new A;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ft=class n extends at{constructor(e=new Ti(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,c=new A,l=new ue,h=new A,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),_(),p()}function m(y){h=e.getPointAt(y/t,h);let M=o.normals[y],P=o.binormals[y];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,N=Math.sin(R),v=-Math.cos(R);c.x=v*M.x+N*P.x,c.y=v*M.y+N*P.y,c.z=v*M.z+N*P.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){let P=(s+1)*(y-1)+(M-1),w=(s+1)*y+(M-1),R=(s+1)*y+M,N=(s+1)*(y-1)+M;g.push(P,w,N),g.push(w,R,N)}}function _(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)l.x=y/t,l.y=M/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ho[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var It=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function oo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _y(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bc=class extends zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oh:r=e,a=2*t-i;break;case ah:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case oh:o=e,c=2*i-t;break;case ah:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,M=d*m-d*x;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+_*o[l+P]+y*o[c+P]+M*o[u+P];return r}},Tc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Sc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oo(t,this.TimeBufferType),this.values=oo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:oo(e.times,Array),values:oo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case co:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&_y(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=lo;var ji=class extends zn{};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=co;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends zn{};wc.prototype.ValueTypeName="color";var Rc=class extends zn{};Rc.prototype.ValueTypeName="number";var Ac=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)kt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mr=class extends zn{InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.DefaultInterpolation=lo;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends zn{};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=co;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends zn{};Cc.prototype.ValueTypeName="vector";var Pc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Ey=new Pc,Ic=class{constructor(e){this.manager=e!==void 0?e:Ey,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},No=class extends Uo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ya=new Yt,eu=new A,tu=new A,Lc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),Ya.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ya),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ya)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Hc=class extends Lc{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oo=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Hc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=nu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function nu(){return(typeof performance>"u"?Date:performance).now()}var Gc="\\[\\]\\.:\\/",vy=new RegExp("["+Gc+"]","g"),kc="[^"+Gc+"]",My="[^"+Gc.replace("\\.","")+"]",by=/((?:WC+[\/:])*)/.source.replace("WC",kc),Ty=/(WCOD+)?/.source.replace("WCOD",My),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),Ry=new RegExp("^"+by+Ty+Sy+wy+"$"),Ay=["material","materials","bones","map"],Dc=class{constructor(e,t,i){let s=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vy,"")}static parseTrackName(e){let t=Ry.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ay.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Dc;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gx=new Float32Array(1);var br=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Zt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Cu={type:"change"},Vc={type:"start"},Pu={type:"end"},Vo=new dr,Iu=new Nn,Cy=Math.cos(70*ht.DEG2RAD),Wo=class extends qn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:es.ROTATE,MIDDLE:es.DOLLY,RIGHT:es.PAN},this.touches={ONE:ts.ROTATE,TWO:ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(I){I.addEventListener("keydown",Q),this._domElementKeyEvents=I},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Q),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(Cu),i.update(),r=s.NONE},this.update=(function(){let I=new A,Z=new kt().setFromUnitVectors(e.up,new A(0,1,0)),re=Z.clone().invert(),ae=new A,Ie=new kt,We=new A,Je=2*Math.PI;return function(we=null){let U=i.object.position;I.copy(U).sub(i.target),I.applyQuaternion(Z),a.setFromVector3(I),i.autoRotate&&r===s.NONE&&F(v(we)),i.enableDamping?(a.theta+=c.theta*i.dampingFactor,a.phi+=c.phi*i.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let K=i.minAzimuthAngle,me=i.maxAzimuthAngle;isFinite(K)&&isFinite(me)&&(K<-Math.PI?K+=Je:K>Math.PI&&(K-=Je),me<-Math.PI?me+=Je:me>Math.PI&&(me-=Je),K<=me?a.theta=Math.max(K,Math.min(me,a.theta)):a.theta=a.theta>(K+me)/2?Math.max(K,a.theta):Math.min(me,a.theta)),a.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,a.phi)),a.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&w||i.object.isOrthographicCamera?a.radius=ne(a.radius):a.radius=ne(a.radius*l),I.setFromSpherical(a),I.applyQuaternion(re),U.copy(i.target).add(I),i.object.lookAt(i.target),i.enableDamping===!0?(c.theta*=1-i.dampingFactor,c.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let Ve=!1;if(i.zoomToCursor&&w){let Fe=null;if(i.object.isPerspectiveCamera){let ct=I.length();Fe=ne(ct*l);let gt=ct-Fe;i.object.position.addScaledVector(M,gt),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let ct=new A(P.x,P.y,0);ct.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Ve=!0;let gt=new A(P.x,P.y,0);gt.unproject(i.object),i.object.position.sub(gt).add(ct),i.object.updateMatrixWorld(),Fe=I.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;Fe!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(Fe).add(i.object.position):(Vo.origin.copy(i.object.position),Vo.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(Vo.direction))<Cy?e.lookAt(i.target):(Iu.setFromNormalAndCoplanarPoint(i.object.up,i.target),Vo.intersectPlane(Iu,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Ve=!0);return l=1,w=!1,Ve||ae.distanceToSquared(i.object.position)>o||8*(1-Ie.dot(i.object.quaternion))>o||We.distanceToSquared(i.target)>0?(i.dispatchEvent(Cu),ae.copy(i.object.position),Ie.copy(i.object.quaternion),We.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",xe),i.domElement.removeEventListener("pointerdown",ce),i.domElement.removeEventListener("pointercancel",E),i.domElement.removeEventListener("wheel",G),i.domElement.removeEventListener("pointermove",T),i.domElement.removeEventListener("pointerup",E),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",Q),i._domElementKeyEvents=null)};let i=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new br,c=new br,l=1,h=new A,u=new ue,f=new ue,d=new ue,g=new ue,x=new ue,m=new ue,p=new ue,_=new ue,y=new ue,M=new A,P=new ue,w=!1,R=[],N={};function v(I){return I!==null?2*Math.PI/60*i.autoRotateSpeed*I:2*Math.PI/60/60*i.autoRotateSpeed}function b(I){let Z=Math.abs(I)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*Z)}function F(I){c.theta-=I}function X(I){c.phi-=I}let fe=(function(){let I=new A;return function(re,ae){I.setFromMatrixColumn(ae,0),I.multiplyScalar(-re),h.add(I)}})(),D=(function(){let I=new A;return function(re,ae){i.screenSpacePanning===!0?I.setFromMatrixColumn(ae,1):(I.setFromMatrixColumn(ae,0),I.crossVectors(i.object.up,I)),I.multiplyScalar(re),h.add(I)}})(),z=(function(){let I=new A;return function(re,ae){let Ie=i.domElement;if(i.object.isPerspectiveCamera){let We=i.object.position;I.copy(We).sub(i.target);let Je=I.length();Je*=Math.tan(i.object.fov/2*Math.PI/180),fe(2*re*Je/Ie.clientHeight,i.object.matrix),D(2*ae*Je/Ie.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(fe(re*(i.object.right-i.object.left)/i.object.zoom/Ie.clientWidth,i.object.matrix),D(ae*(i.object.top-i.object.bottom)/i.object.zoom/Ie.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function k(I){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function ee(I){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function te(I,Z){if(!i.zoomToCursor)return;w=!0;let re=i.domElement.getBoundingClientRect(),ae=I-re.left,Ie=Z-re.top,We=re.width,Je=re.height;P.x=ae/We*2-1,P.y=-(Ie/Je)*2+1,M.set(P.x,P.y,1).unproject(i.object).sub(i.object.position).normalize()}function ne(I){return Math.max(i.minDistance,Math.min(i.maxDistance,I))}function de(I){u.set(I.clientX,I.clientY)}function le(I){te(I.clientX,I.clientX),p.set(I.clientX,I.clientY)}function ye(I){g.set(I.clientX,I.clientY)}function J(I){f.set(I.clientX,I.clientY),d.subVectors(f,u).multiplyScalar(i.rotateSpeed);let Z=i.domElement;F(2*Math.PI*d.x/Z.clientHeight),X(2*Math.PI*d.y/Z.clientHeight),u.copy(f),i.update()}function he(I){_.set(I.clientX,I.clientY),y.subVectors(_,p),y.y>0?k(b(y.y)):y.y<0&&ee(b(y.y)),p.copy(_),i.update()}function Ce(I){x.set(I.clientX,I.clientY),m.subVectors(x,g).multiplyScalar(i.panSpeed),z(m.x,m.y),g.copy(x),i.update()}function Ne(I){te(I.clientX,I.clientY),I.deltaY<0?ee(b(I.deltaY)):I.deltaY>0&&k(b(I.deltaY)),i.update()}function Me(I){let Z=!1;switch(I.code){case i.keys.UP:I.ctrlKey||I.metaKey||I.shiftKey?X(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(0,i.keyPanSpeed),Z=!0;break;case i.keys.BOTTOM:I.ctrlKey||I.metaKey||I.shiftKey?X(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(0,-i.keyPanSpeed),Z=!0;break;case i.keys.LEFT:I.ctrlKey||I.metaKey||I.shiftKey?F(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(i.keyPanSpeed,0),Z=!0;break;case i.keys.RIGHT:I.ctrlKey||I.metaKey||I.shiftKey?F(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):z(-i.keyPanSpeed,0),Z=!0;break}Z&&(I.preventDefault(),i.update())}function Ge(I){if(R.length===1)u.set(I.pageX,I.pageY);else{let Z=Oe(I),re=.5*(I.pageX+Z.x),ae=.5*(I.pageY+Z.y);u.set(re,ae)}}function ze(I){if(R.length===1)g.set(I.pageX,I.pageY);else{let Z=Oe(I),re=.5*(I.pageX+Z.x),ae=.5*(I.pageY+Z.y);g.set(re,ae)}}function Ue(I){let Z=Oe(I),re=I.pageX-Z.x,ae=I.pageY-Z.y,Ie=Math.sqrt(re*re+ae*ae);p.set(0,Ie)}function ke(I){i.enableZoom&&Ue(I),i.enablePan&&ze(I)}function H(I){i.enableZoom&&Ue(I),i.enableRotate&&Ge(I)}function _e(I){if(R.length==1)f.set(I.pageX,I.pageY);else{let re=Oe(I),ae=.5*(I.pageX+re.x),Ie=.5*(I.pageY+re.y);f.set(ae,Ie)}d.subVectors(f,u).multiplyScalar(i.rotateSpeed);let Z=i.domElement;F(2*Math.PI*d.x/Z.clientHeight),X(2*Math.PI*d.y/Z.clientHeight),u.copy(f)}function oe(I){if(R.length===1)x.set(I.pageX,I.pageY);else{let Z=Oe(I),re=.5*(I.pageX+Z.x),ae=.5*(I.pageY+Z.y);x.set(re,ae)}m.subVectors(x,g).multiplyScalar(i.panSpeed),z(m.x,m.y),g.copy(x)}function j(I){let Z=Oe(I),re=I.pageX-Z.x,ae=I.pageY-Z.y,Ie=Math.sqrt(re*re+ae*ae);_.set(0,Ie),y.set(0,Math.pow(_.y/p.y,i.zoomSpeed)),k(y.y),p.copy(_);let We=(I.pageX+Z.x)*.5,Je=(I.pageY+Z.y)*.5;te(We,Je)}function W(I){i.enableZoom&&j(I),i.enablePan&&oe(I)}function Se(I){i.enableZoom&&j(I),i.enableRotate&&_e(I)}function ce(I){i.enabled!==!1&&(R.length===0&&(i.domElement.setPointerCapture(I.pointerId),i.domElement.addEventListener("pointermove",T),i.domElement.addEventListener("pointerup",E)),Te(I),I.pointerType==="touch"?pe(I):C(I))}function T(I){i.enabled!==!1&&(I.pointerType==="touch"?Ee(I):L(I))}function E(I){Re(I),R.length===0&&(i.domElement.releasePointerCapture(I.pointerId),i.domElement.removeEventListener("pointermove",T),i.domElement.removeEventListener("pointerup",E)),i.dispatchEvent(Pu),r=s.NONE}function C(I){let Z;switch(I.button){case 0:Z=i.mouseButtons.LEFT;break;case 1:Z=i.mouseButtons.MIDDLE;break;case 2:Z=i.mouseButtons.RIGHT;break;default:Z=-1}switch(Z){case es.DOLLY:if(i.enableZoom===!1)return;le(I),r=s.DOLLY;break;case es.ROTATE:if(I.ctrlKey||I.metaKey||I.shiftKey){if(i.enablePan===!1)return;ye(I),r=s.PAN}else{if(i.enableRotate===!1)return;de(I),r=s.ROTATE}break;case es.PAN:if(I.ctrlKey||I.metaKey||I.shiftKey){if(i.enableRotate===!1)return;de(I),r=s.ROTATE}else{if(i.enablePan===!1)return;ye(I),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(Vc)}function L(I){switch(r){case s.ROTATE:if(i.enableRotate===!1)return;J(I);break;case s.DOLLY:if(i.enableZoom===!1)return;he(I);break;case s.PAN:if(i.enablePan===!1)return;Ce(I);break}}function G(I){i.enabled===!1||i.enableZoom===!1||r!==s.NONE||(I.preventDefault(),i.dispatchEvent(Vc),Ne(I),i.dispatchEvent(Pu))}function Q(I){i.enabled===!1||i.enablePan===!1||Me(I)}function pe(I){switch(se(I),R.length){case 1:switch(i.touches.ONE){case ts.ROTATE:if(i.enableRotate===!1)return;Ge(I),r=s.TOUCH_ROTATE;break;case ts.PAN:if(i.enablePan===!1)return;ze(I),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(i.touches.TWO){case ts.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;ke(I),r=s.TOUCH_DOLLY_PAN;break;case ts.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;H(I),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(Vc)}function Ee(I){switch(se(I),r){case s.TOUCH_ROTATE:if(i.enableRotate===!1)return;_e(I),i.update();break;case s.TOUCH_PAN:if(i.enablePan===!1)return;oe(I),i.update();break;case s.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;W(I),i.update();break;case s.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;Se(I),i.update();break;default:r=s.NONE}}function xe(I){i.enabled!==!1&&I.preventDefault()}function Te(I){R.push(I.pointerId)}function Re(I){delete N[I.pointerId];for(let Z=0;Z<R.length;Z++)if(R[Z]==I.pointerId){R.splice(Z,1);return}}function se(I){let Z=N[I.pointerId];Z===void 0&&(Z=new ue,N[I.pointerId]=Z),Z.set(I.pageX,I.pageY)}function Oe(I){let Z=I.pointerId===R[0]?R[1]:R[0];return N[Z]}i.domElement.addEventListener("contextmenu",xe),i.domElement.addEventListener("pointerdown",ce),i.domElement.addEventListener("pointercancel",E),i.domElement.addEventListener("wheel",G,{passive:!1}),this.update()}};var Tr=new A;function In(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Tr.copy(e),Tr[i]=0,Tr.normalize();let l=.5*o/(o+a),h=1-Tr.angleTo(n)/c;return Math.sign(Tr[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Lt=class extends fn{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new A,c=new A,l=new A(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new A,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=In(g,c,"z","y",r,i),f[p+1]=1-In(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-In(g,c,"z","y",r,i),f[p+1]=1-In(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-In(g,c,"x","z",r,e),f[p+1]=In(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),f[p+0]=1-In(g,c,"x","z",r,e),f[p+1]=1-In(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),f[p+0]=1-In(g,c,"x","y",r,e),f[p+1]=1-In(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=In(g,c,"x","y",r,e),f[p+1]=1-In(g,c,"y","x",r,t);break}}};var Iy=null;var Lu={};function ai(n,e={}){let t=n+JSON.stringify(e);return Lu[t]||(Lu[t]=new It({color:n,roughness:.78,metalness:0,...e}))}function wi(n,e){return n.castShadow=!0,n.receiveShadow=!0,(e||Iy).add(n),n}function Wc(n,e=256){let t=document.createElement("canvas");t.width=t.height=e,n(t.getContext("2d"),e);let i=new Ut(t);return i.colorSpace=rt,i.wrapS=i.wrapT=tn,i.anisotropy=4,i}var Zx=Wc((n,e)=>{n.fillStyle="#e9d6c4",n.fillRect(0,0,e,e);let t=e/8,i=e/4;for(let s=0;s<8;s++)for(let r=-1;r<5;r++){let o=r*i+(s%2?i/2:0),a=(s*7+r*13)%5;n.fillStyle=["#d9785e","#d26f56","#de8266","#cf6b52","#d97b60"][(a+5)%5],n.beginPath(),n.roundRect(o+2,s*t+2,i-4,t-4,3),n.fill()}});function Ly(n,e){return Wc((t,i)=>{t.fillStyle=n,t.fillRect(0,0,i,i),t.strokeStyle=e,t.lineWidth=2;let s=i/4,r=i/2;for(let o=0;o<4;o++){t.beginPath(),t.moveTo(0,o*s),t.lineTo(i,o*s),t.stroke();for(let a=0;a<3;a++){let c=a*r+(o%2?r/2:0);t.beginPath(),t.moveTo(c,o*s),t.lineTo(c,o*s+s),t.stroke()}}})}var Jx=Ly("#f1e2c4","rgba(170,140,100,.35)"),Kx=Wc((n,e)=>{let i=e/4;for(let s=0;s<4;s++)for(let r=0;r<4;r++)n.fillStyle=(s+r)%2?"#8fd06a":"#9ad874",n.fillRect(s*i,r*i,i,i);for(let s=0;s<260;s++)n.fillStyle=s%3?"rgba(70,140,50,.18)":"rgba(255,255,255,.18)",n.fillRect(s*97%e,s*61%e,2,3)});var Hy="#a8dcf0";var $x=ai(Hy,{roughness:.15,metalness:.1,emissive:1919580,emissiveIntensity:.15});var Dy="#7cc8f0";function Uy(n,e,t,i){n.save(),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.clip();let s=[["#f4e4c4",0],["#d9a36a",.16],["#f0d6ab",.27],["#c98a55",.38],["#f6e8cc",.5],["#d39a62",.62],["#ecd0a3",.72],["#c7884f",.82],["#f1dcb5",.9]];s.forEach(([o,a],c)=>{let l=t-i+a*2*i,h=t-i+(s[c+1]||[0,1])[1]*2*i;n.fillStyle=o,n.beginPath(),n.moveTo(e-i,l);for(let u=0;u<=2*i;u+=8)n.lineTo(e-i+u,l+Math.sin(u*.05+c)*3);n.lineTo(e+i,h+4),n.lineTo(e-i,h+4),n.closePath(),n.fill()}),n.fillStyle="#c4573d",n.beginPath(),n.ellipse(e+i*.32,t+i*.3,i*.22,i*.12,-.08,0,Math.PI*2),n.fill(),n.fillStyle="#e48a6c",n.beginPath(),n.ellipse(e+i*.3,t+i*.29,i*.12,i*.06,-.08,0,Math.PI*2),n.fill();let r=n.createRadialGradient(e-i*.4,t-i*.45,i*.1,e,t,i*1.05);r.addColorStop(0,"rgba(255,255,255,.35)"),r.addColorStop(.6,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(90,50,30,.35)"),n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i),n.restore(),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.lineWidth=10,n.strokeStyle="#ffffff",n.stroke()}var Ny=(()=>{let n=document.createElement("canvas");n.width=550,n.height=340;let e=n.getContext("2d");e.fillStyle=Dy,e.fillRect(0,0,550,340),e.strokeStyle="#ffffff",e.lineWidth=14,e.strokeRect(7,7,536,326),Uy(e,275,170,112);let t=new Ut(n);return t.colorSpace=rt,t.anisotropy=4,t})(),jx=(()=>{let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=[["#f4e4c4",0],["#d9a36a",.14],["#f0d6ab",.26],["#c98a55",.37],["#f6e8cc",.48],["#d39a62",.6],["#ecd0a3",.71],["#c7884f",.81],["#f1dcb5",.9]];t.forEach(([s,r],o)=>{let a=r*256,c=(t[o+1]||[0,1])[1]*256;e.fillStyle=s,e.beginPath(),e.moveTo(0,a);for(let l=0;l<=512;l+=8)e.lineTo(l,a+Math.sin(l*.04+o*1.7)*3);e.lineTo(512,c+4),e.lineTo(0,c+4),e.closePath(),e.fill()}),e.fillStyle="#c4573d",e.beginPath(),e.ellipse(330,168,34,16,0,0,Math.PI*2),e.fill(),e.fillStyle="#e48a6c",e.beginPath(),e.ellipse(328,167,18,8,0,0,Math.PI*2),e.fill();let i=new Ut(n);return i.colorSpace=rt,i.anisotropy=4,i})();var Qx=new It({map:Ny,side:lt,roughness:.8});var Zc={dino:"#e98561",aquarium:"#509fb4",zoo:"#e7ad58"},Uu={dino:[.051,-.118],aquarium:[-.029,-.119],zoo:[.038,-.121]};function ks(n,e,t,i,s,r,o,a,c){let l=wi(new Ye(new tt(1,12,8),ai(e,c)),n);return l.position.set(t,i,s),l.scale.set(r,o,a),l}var qc=.38,Yc=.49,Nu=-.19,Ou=-.16,ci={roughness:.3,metalness:.13},Hu,Xc,Du;function Fu(n,[e,t,i,s]){let r=new $t(n,{curveSegments:8,depth:.037,bevelEnabled:!0,bevelSegments:3,bevelSize:.012,bevelThickness:.025,steps:1});r.translate(0,0,-.0185);let o=r.getAttribute("position"),a=r.getAttribute("uv");for(let c=0;c<o.count;c++)a.setXY(c,(o.getX(c)-e)/i,(o.getY(c)-t)/s);return r}function li(n,e,t){n.fillStyle=e,n.beginPath(),t(n),n.closePath(),n.fill()}function Vs(n,e,t,i,s,r){li(n,e,o=>o.ellipse(t,i,s,r,0,0,Math.PI*2))}function Oy([n,e,t,i],s,r){let o=document.createElement("canvas");o.width=384,o.height=320;let a=o.getContext("2d");a.fillStyle=s,a.fillRect(0,0,o.width,o.height),a.translate(-n*o.width/t,o.height+e*o.height/i),a.scale(o.width/t,-o.height/i),r(a);let c=new Ut(o);return c.colorSpace=rt,new It({map:c,...ci})}function Bu(n,e,t,i){return[Fu(n,e),Oy(e,t,i)]}var Fy={};function By(){let n=new Mt;return n.moveTo(-.218,.045),n.bezierCurveTo(-.164,.025,-.131,.053,-.084,.065),n.quadraticCurveTo(-.028,.093,.014,.076),n.quadraticCurveTo(.039,.093,.054,.126),n.quadraticCurveTo(.078,.159,.129,.151),n.quadraticCurveTo(.145,.151,.151,.141),n.bezierCurveTo(.192,.143,.219,.137,.22,.107),n.quadraticCurveTo(.226,.082,.206,.074),n.quadraticCurveTo(.221,.064,.202,.052),n.quadraticCurveTo(.168,.033,.123,.044),n.quadraticCurveTo(.1,.045,.093,.013),n.lineTo(.128,-.007),n.quadraticCurveTo(.145,-.026,.119,-.026),n.lineTo(.07,-.015),n.quadraticCurveTo(.062,-.039,.041,-.05),n.lineTo(.059,-.088),n.quadraticCurveTo(.091,-.095,.083,-.109),n.quadraticCurveTo(.066,-.126,.034,-.114),n.lineTo(.009,-.089),n.lineTo(-.005,-.062),n.lineTo(-.037,-.087),n.quadraticCurveTo(-.016,-.098,-.025,-.109),n.quadraticCurveTo(-.046,-.123,-.076,-.108),n.quadraticCurveTo(-.088,-.1,-.079,-.082),n.lineTo(-.061,-.035),n.quadraticCurveTo(-.089,-.021,-.093,.002),n.quadraticCurveTo(-.151,-.009,-.219,.028),n.quadraticCurveTo(-.233,.037,-.218,.045),Bu(n,[-.25,-.145,.5,.33],Zc.dino,e=>{li(e,"#ffbc7e",t=>{t.moveTo(-.081,.008),t.bezierCurveTo(-.032,-.016,.064,.001,.107,.051),t.bezierCurveTo(.128,.038,.147,.036,.169,.038),t.bezierCurveTo(.125,.03,.097,.023,.083,-.008),t.bezierCurveTo(.057,-.056,-.01,-.071,-.062,-.037)});for(let[t,i,s]of[[-.146,.033,.01],[-.11,.044,.012],[-.072,.06,.015],[-.036,.072,.018],[.001,.07,.016]])li(e,"#ab4e40",r=>{r.moveTo(t-s,i+.012),r.quadraticCurveTo(t,i-.031,t+s,i+.01),r.quadraticCurveTo(t,i+.02,t-s,i+.012)});li(e,"#663841",t=>{t.moveTo(.208,.088),t.quadraticCurveTo(.16,.079,.128,.064),t.quadraticCurveTo(.164,.042,.207,.069),t.quadraticCurveTo(.212,.076,.208,.088)});for(let[t,i]of[[.158,.072],[.175,.077],[.192,.081]])li(e,"#fff0c6",s=>{s.moveTo(t-.007,i),s.lineTo(t+.006,i+.004),s.lineTo(t+.003,i-.01)});Vs(e,"#fff0c6",.133,.109,.017,.015),Vs(e,"#452f36",.138,.109,.01,.011),Vs(e,"#fff6e3",.141,.113,.003,.003),Vs(e,"#8e4540",.197,.109,.006,.004),li(e,"#bc5542",t=>{t.moveTo(.021,-.004),t.quadraticCurveTo(.034,-.023,.062,-.016),t.quadraticCurveTo(.074,-.025,.062,-.03),t.quadraticCurveTo(.031,-.034,.021,-.004)})})}function zy(){let n=new Mt;return n.moveTo(.215,.045),n.bezierCurveTo(.221,.005,.184,-.03,.132,-.053),n.quadraticCurveTo(.095,-.068,.056,-.064),n.quadraticCurveTo(.02,-.102,-.02,-.112),n.quadraticCurveTo(-.055,-.121,-.048,-.101),n.quadraticCurveTo(-.047,-.081,-.017,-.057),n.bezierCurveTo(-.079,-.048,-.134,-.02,-.16,.017),n.quadraticCurveTo(-.205,.019,-.229,.049),n.quadraticCurveTo(-.235,.062,-.214,.059),n.quadraticCurveTo(-.176,.054,-.159,.059),n.quadraticCurveTo(-.155,.082,-.117,.105),n.quadraticCurveTo(-.096,.116,-.104,.096),n.quadraticCurveTo(-.106,.064,-.129,.038),n.bezierCurveTo(-.081,.005,-.044,.021,-.018,.044),n.quadraticCurveTo(-.012,.061,-.026,.076),n.quadraticCurveTo(-.012,.085,.013,.063),n.bezierCurveTo(.08,.098,.208,.104,.215,.045),Bu(n,[-.25,-.15,.5,.29],Zc.aquarium,e=>{li(e,"#bde7df",t=>{t.moveTo(-.183,.023),t.bezierCurveTo(-.11,-.022,.012,-.041,.089,-.036),t.quadraticCurveTo(.17,-.033,.217,.024),t.lineTo(.231,-.134),t.lineTo(-.183,-.135)}),li(e,"#277184",t=>{t.moveTo(.085,-.03),t.quadraticCurveTo(.054,-.086,-.027,-.112),t.quadraticCurveTo(-.067,-.125,-.041,-.089),t.quadraticCurveTo(-.017,-.049,.044,-.025),t.quadraticCurveTo(.066,-.017,.085,-.03)}),li(e,"#7ac8d4",t=>{t.moveTo(.015,.04),t.quadraticCurveTo(.095,.093,.174,.058),t.quadraticCurveTo(.194,.048,.185,.042),t.quadraticCurveTo(.1,.068,.015,.04)}),e.strokeStyle="#286778",e.lineWidth=.004,e.lineCap="round",e.beginPath(),e.moveTo(.202,.016),e.quadraticCurveTo(.158,-.019,.105,-.007),e.stroke(),Vs(e,"#224d5e",.126,.024,.01,.012),Vs(e,"#ecf9ec",.13,.028,.003,.004)})}function Gy(){let n=new Mt;return n.moveTo(-.151,.027),n.quadraticCurveTo(-.17,.073,-.126,.088),n.bezierCurveTo(-.086,.106,-.043,.077,-.004,.087),n.bezierCurveTo(.028,.098,.039,.176,.052,.227),n.quadraticCurveTo(.057,.246,.071,.253),n.quadraticCurveTo(.054,.291,.087,.278),n.quadraticCurveTo(.099,.273,.104,.26),n.quadraticCurveTo(.139,.27,.144,.249),n.quadraticCurveTo(.169,.251,.174,.23),n.quadraticCurveTo(.179,.206,.145,.202),n.quadraticCurveTo(.127,.196,.106,.207),n.bezierCurveTo(.096,.161,.074,.079,.062,.034),n.quadraticCurveTo(.057,.009,.054,-.017),n.lineTo(.058,-.108),n.quadraticCurveTo(.039,-.125,.018,-.112),n.lineTo(.005,-.025),n.quadraticCurveTo(-.035,-.039,-.078,-.027),n.lineTo(-.097,-.111),n.quadraticCurveTo(-.116,-.125,-.135,-.11),n.lineTo(-.125,-.018),n.quadraticCurveTo(-.146,-.006,-.151,.027),Fu(n,[Nu,Ou,qc,Yc])}function ky(){let n=document.createElement("canvas");n.width=256,n.height=320;let e=n.getContext("2d");e.fillStyle="#ffc65e",e.fillRect(0,0,256,320),e.save(),e.translate(-Nu*256/qc,320+Ou*320/Yc),e.scale(256/qc,-320/Yc),e.fillStyle="#a75d38";for(let[s,[r,o,a,c]]of[[-.119,.053,.023,.019],[-.067,.064,.021,.017],[-.022,.053,.019,.015],[-.09,.022,.025,.017],[-.043,.015,.018,.019],[.006,.012,.019,.016],[.035,.059,.015,.019],[.05,.099,.015,.018],[.065,.131,.014,.017],[.074,.172,.015,.019],[.083,.2,.012,.012],[-.113,-.054,.01,.017],[.03,-.054,.011,.017],[-.125,.014,.015,.013]].entries()){let l=Array.from({length:6},(h,u)=>{let f=(u+s*.13)*Math.PI/3,d=.82+.16*Math.sin(u*4.21+s*1.3);return[r+a*Math.cos(f)*d,o+c*Math.sin(f)*d]});e.beginPath();for(let h=0;h<l.length;h++){let[u,f]=l[h],[d,g]=l[(h+1)%l.length];if(h===0){let x=l.at(-1);e.moveTo((u+x[0])/2,(f+x[1])/2)}e.quadraticCurveTo(u,f,(u+d)/2,(f+g)/2)}e.fill()}let t=(s,r,o,a,c)=>{e.fillStyle=s,e.beginPath(),e.ellipse(r,o,a,c,0,0,Math.PI*2),e.fill()};t("#ffe3a4",.154,.223,.023,.014),t("#52372d",.12,.244,.008,.009),t("#fff6d7",.122,.247,.0027,.003),t("#a05f43",.165,.225,.0037,.0028),e.restore();let i=new Ut(n);return i.colorSpace=rt,new It({map:i,...ci})}function Vy(n){Hu??=Gy(),Xc??=ky(),wi(new Ye(Hu,[Xc,Xc]),n);let e="#e9a84b",t="#9b5c3a";for(let[s,r,o]of[[-.069,-.057,-.07],[-.011,-.057,.11]]){let a=ks(n,e,s,r,-.036,.016,.06,.019,ci);a.rotation.z=o,ks(n,t,s,-.111,-.036,.019,.014,.02,ci)}for(let s of[-.117,.038])ks(n,t,s,-.109,.002,.02,.014,.026,ci);for(let[s,r,o]of[[.108,.271,.02],[.13,.267,-.021]])ks(n,e,s,r+.012,o,.009,.024,.01,ci),ks(n,t,s,r+.031,o,.01,.01,.011,ci);let i=new pt([new A(-.137,.052,0),new A(-.166,.034,0),new A(-.177,-.004,0)]);wi(new Ye(new ft(i,7,.007,5,!1),ai(e,ci)),n),ks(n,t,-.177,-.004,0,.011,.016,.01,ci)}function Wy(n,e){Du??=new ft(new pt([new A(0,0,0),new A(.022,.25,.012),new A(-.017,.57,-.014),new A(.009,.84,.008),new A(0,1,0)]),11,.0033,5,!1);let t=new Ye(Du,ai("#f3e6c8",{roughness:.88}));return t.scale.set(e,n,e),t}function Xy(n){let e=new Pe;if(n==="zoo")Vy(e);else{let[r,o]=Fy[n]??=n==="aquarium"?zy():By();wi(new Ye(r,[o,o]),e)}let t=wi(new Ye(new Yn(.015,.026,6),ai(Zc[n])),e),[i,s]=Uu[n];return t.position.set(i,s,0),e.traverse(r=>{r.castShadow=!1,r.receiveShadow=!1,r.userData.noRay=!0}),e}function Jc(n,e=1){let t=new Pe,[i,s]=Uu[n],r=Wy(.57+s-.013,.83);t.add(r),r.castShadow=!1;let o=Xy(n);return o.position.set(-i,.57,0),t.add(o),t.position.z=.025,t.scale.setScalar(e),t}function zu(n){let e=new Pe,t=wi(new Ye(new Et(n,.018,7,22,Math.PI*.91),ai("#aa785b")),e);t.rotation.z=.045*Math.PI,t.position.z=.018;let i=ai("#8a6043"),s=ai("#ad825c");for(let r of[-1,1]){let o=(c,l,h)=>new A(r*c*n,l*n,h*n),a=(c,l,h)=>{let u=new pt(c.map(f=>o(...f)));wi(new Ye(new ft(u,7,l*n,5,!1),h),e)};a([[.47,.88,.07],[.7,1.17,.01],[.86,1.48,-.13],[.88,1.79,-.17]],.087,i),a([[.72,1.23,.01],[1.03,1.3,-.07],[1.16,1.51,-.12]],.064,s),a([[.83,1.43,-.08],[.6,1.53,-.13],[.56,1.73,-.17]],.058,s)}return e.traverse(r=>{r.castShadow=!1,r.receiveShadow=!1}),e}var qy=[{id:"xmas",name:"\u8056\u8A95\u8DE8\u5E74",from:[12,15],to:[1,1]},{id:"cny",name:"\u65B0\u5E74\u5143\u5BB5",from:[2,1],to:[2,20],year:2027},{id:"easter",name:"\u5FA9\u6D3B\u7BC0",from:[3,18],to:[3,28],year:2027},{id:"dragonboat",name:"\u7AEF\u5348\u7BC0",from:[5,30],to:[6,9],year:2027},{id:"qixi",name:"\u4E03\u5915\u60C5\u4EBA\u7BC0",from:[7,29],to:[8,8],year:2027},{id:"midautumn",name:"\u4E2D\u79CB\u7BC0",from:[9,5],to:[9,15],year:2027},{id:"national",name:"\u570B\u6176\u65E5",from:[9,30],to:[10,10]},{id:"halloween",name:"\u842C\u8056\u7BC0",from:[10,21],to:[10,31]}];var Gu;var Yy=(n,e)=>{let t=n.from[0]*100+n.from[1],i=n.to[0]*100+n.to[1];return t<=i?e>=t&&e<=i:e>=t||e<=i};function hi(n=new Date){if(Gu!==void 0)return Gu;let e=typeof location<"u"&&new URLSearchParams(location.search).get("festival");if(e)return e==="none"?null:e;let t=(n.getMonth()+1)*100+n.getDate();for(let i of qy)if(Yy(i,t)){if(i.year){let s=i.from[0]*100+i.from[1]>i.to[0]*100+i.to[1];if(n.getFullYear()-(s&&t<=i.to[0]*100+i.to[1]?1:0)!==i.year)continue}return i.id}return null}function Vu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new at,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ku(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=ku(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ku(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new e(r),a=0;for(let l=0;l<n.length;++l)o.set(n[l].array,a),a+=n[l].array.length;let c=new Xt(o,t,i);return s!==void 0&&(c.gpuType=s),c}var ge=(n,e={})=>new It({color:n,roughness:.8,metalness:0,...e});function ie(n,e,t,i=[0,0,0],s=[0,0,0],r=[1,1,1]){let o=new Ye(e,t);return o.position.set(...i),o.rotation.set(...s),o.scale.set(...r),o.castShadow=!0,o.receiveShadow=!0,n.add(o),o}var Zy=(n,e=.55)=>ge(n,{roughness:e}),__=new bt({color:"#77382e",side:lt}),E_=ge("#22202a",{roughness:.3}),v_=ge("#f7a0a0",{transparent:!0,opacity:.35}),M_=ge("#b5533f"),b_=Zy("#3b3036",.5);var T_=(()=>{let n=new Bs([new ue(0,0),new ue(0,.3),new ue(.05,.61),new ue(.17,.88),new ue(.39,1.1),new ue(.65,1.13),new ue(.81,1.04)]),e=[1.02,.84,.66,.48,.29,.15,.065],t=12,i=18,s=[],r=[];for(let h=0;h<=t;h++){let u=h/t,f=n.getPoint(u),d=n.getTangent(u),g=u*(e.length-1),x=Math.min(Math.floor(g),e.length-2),m=ht.lerp(e[x],e[x+1],g-x);for(let p=0;p<i;p++){let _=p/i*Math.PI*2,y=m*Math.cos(_);if(s.push(f.x+d.y*y,f.y-d.x*y,m*Math.sin(_)),h<t){let M=h*i+p,P=h*i+(p+1)%i;r.push(M,M+i,P,P,M+i,P+i)}}}let o=(t+1)*i,a=o+1,c=n.getPoint(1);s.push(0,0,0,c.x,c.y,0);for(let h=0;h<i;h++){let u=(h+1)%i;r.push(o,h,u,a,t*i+u,t*i+h)}let l=new at;return l.setAttribute("position",new Xe(s,3)),l.setIndex(r),l.computeVertexNormals(),{cloth:l,tip:c}})();var S_=ge("#f5c234",{roughness:.35}),w_=ge("#f27a24",{roughness:.6,side:lt}),R_=ge("#eef3f6",{roughness:.25,metalness:.3}),A_=ge("#e2c98c",{roughness:.9,flatShading:!0}),C_=ge("#b99a5a",{roughness:.9}),P_=ge("#fbfbf8",{roughness:.7}),I_=ge("#ffffff",{roughness:.55,side:lt,emissive:"#6a6e72"}),L_=ge("#d9dde2",{roughness:.6}),H_=ge("#9aa3ad",{roughness:.4});var Jy=new It({vertexColors:!0,roughness:.7,side:lt});function Wu(n){let e=[];n.traverse(t=>{t!==n&&!t.visible&&!t.userData.keep&&e.push(t)});for(let t of e)t.parent&&t.parent.remove(t)}function Xu(n){let e=[];n.traverse(t=>e.push(t));for(let t of e){let i=t.children.filter(a=>a.isMesh&&!a.isSprite&&!a.userData.noMerge&&!a.children.length&&a.material&&!Array.isArray(a.material)&&!a.material.map&&!a.material.transparent&&a.visible);if(i.length<2)continue;let s=[];for(let a of i){a.updateMatrix();let c=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let d of Object.keys(c.attributes))d!=="position"&&d!=="normal"&&c.deleteAttribute(d);c.applyMatrix4(a.matrix);let l=a.material.color,h=a.material.emissive||l,u=c.attributes.position.count,f=new Float32Array(u*3);for(let d=0;d<u;d++)f[d*3]=Math.min(1,l.r+h.r*.5),f[d*3+1]=Math.min(1,l.g+h.g*.5),f[d*3+2]=Math.min(1,l.b+h.b*.5);c.setAttribute("color",new Xt(f,3)),s.push(c)}let r=Vu(s,!1);if(!r)continue;for(let a of i)t.remove(a);let o=new Ye(r,Jy);o.castShadow=!0,o.receiveShadow=!0,t.add(o)}}var D_=new A(0,-1,0);function Qc(n,e){let t=document.createElement("canvas");return t.width=t.height=n,e(t.getContext("2d"),n),new Ut(t)}var Kc=new Map;function Ai(n){if(Kc.has(n))return Kc.get(n);let e=n==="linen",t=n==="sleeve",i=Qc(96,(r,o)=>{r.fillStyle=e?"#e8e8e8":"#c2c2c2",r.fillRect(0,0,o,o);for(let a=0;a<o;a+=8)for(let c=0;c<o;c+=8){r.fillStyle=e?"#d1d1d1":"#909090";let l=(c+(a%16?4:0))%o;r.fillRect(l,a,4,5),r.fillStyle=e?"#fff":"#ddd",r.fillRect(l,a,4,2)}});i.wrapS=i.wrapT=tn,i.anisotropy=4,i.repeat.set(e?4:t?5:10,e?4:t?2:3);let s=new It({color:e?"#fff0d5":"#a34c59",map:i,bumpMap:i,bumpScale:e?65e-5:.0014,roughness:.95});return Kc.set(n,s),s}function Zu(){let n=Qc(256,e=>{e.lineCap="round",e.lineJoin="round",e.strokeStyle="#f8ca6a",e.fillStyle="#eeb24e",e.lineWidth=8,e.beginPath(),e.ellipse(111,109,69,58,0,0,2*Math.PI),e.stroke();for(let t of[25,48])e.beginPath(),e.ellipse(111,109,t,58,0,0,2*Math.PI),e.stroke();e.beginPath(),e.arc(111,33,11,0,2*Math.PI),e.stroke();for(let[t,i,s,r]of[[87,45,48,9],[84,167,54,9],[101,178,20,8]])e.fillRect(t,i,s,r);for(let t=-2;t<=2;t++)e.beginPath(),e.moveTo(111+3*t,187),e.lineTo(111+8*t,225),e.stroke();e.beginPath();for(let t=0;t<8;t++){let i=t*Math.PI/4-Math.PI/2,s=t%2?8:23,r=201+Math.cos(i)*s,o=45+Math.sin(i)*s;t?e.lineTo(r,o):e.moveTo(r,o)}e.closePath(),e.fill(),e.fillStyle="#fff0a8";for(let t=0;t<35;t++){let i=t*Math.PI*2/35;e.fillRect(111+69*Math.cos(i),109+58*Math.sin(i),2,2)}});return n.colorSpace=rt,n}var Ky=new tt(1,14,10),Gn=ge("#e9a94e",{roughness:.42,metalness:.28}),Ju=ge("#a62527",{roughness:.8}),Sr=ge("#fff2d9",{roughness:1}),qu=ge("#f4c5a5",{roughness:.92}),Yu=ge("#80543b"),$c=ge("#39231c"),nn=(n,e,t,i)=>ie(n,Ky,e,t,[0,0,0],i),Ri=(n,e,t,i,s=Math.max(12,e.length*2))=>ie(n,new ft(new pt(e.map(r=>new A(...r))),s,t,6,!1),i);function $y(){let n=new Pe;nn(n,Sr,[0,.032,0],[.049,.05,.036]),nn(n,Sr,[0,.089,.005],[.064,.061,.048]),nn(n,qu,[0,.085,.045],[.045,.042,.017]);for(let e of[-1,1]){let t=nn(n,qu,[e*.057,.083,.01],[.025,.013,.018]);t.rotation.z=e*-.35,nn(n,Sr,[e*.051,.111,.024],[.021,.024,.022]),nn(n,$c,[e*.016,.087,.059],[.0048,.0065,.003]),nn(n,Sr,[e*.017-.001,.089,.062],[.0018,.0018,.001]),nn(n,ge("#df8e82"),[e*.027,.079,.056],[.007,.004,.0025]),nn(n,Yu,[e*.025,-.01,.012],[.014,.012,.015]),nn(n,Yu,[e*.045,.025,.016],[.014,.016,.011]);let i=[];for(let s=0;s<=21;s++){let r=s/21,o=.35+r*Math.PI*1.68,a=.022*(1-.78*r);i.push([e*(.049+a*Math.cos(o)),.12+a*Math.sin(o),.019+r*.01])}Ri(n,i,.008,Gn)}for(let[e,t,i]of[[-.03,.13,.038],[-.01,.143,.029],[.012,.144,.029],[.033,.131,.038]])nn(n,Sr,[e,t,i],[.018,.018,.016]);nn(n,Ju,[0,.028,.015],[.046,.032,.03]),Ri(n,[[0,.005,.041],[0,.041,.046],[0,.054,.039]],.0018,Gn);for(let e of[.023,.039]){nn(n,Gn,[0,e,.046],[.0055,.003,.0026]);for(let t of[-1,1]){let i=nn(n,Gn,[t*.009,e,.045],[.006,.0028,.002]);i.rotation.z=.35*t}}return nn(n,$c,[0,.077,.061],[.0032,.0023,.002]),Ri(n,[[-.008,.072,.06],[-.004,.07,.061],[0,.075,.062],[.004,.07,.061],[.008,.072,.06]],.0014,$c),n}function Ku(){let n=new Pe;n.name="\u7D05\u8863\u96D9\u7F8A\u9AEE\u7B8D";let e=s=>new A(.245*Math.cos(s),.038+.218*Math.sin(s),.074+.012*Math.sin(s)),t=Array.from({length:37},(s,r)=>e(-.2+r*(Math.PI+.4)/36).toArray());Ri(n,t,.015,Ai("sleeve"));let i=[];for(let s of[-1,1]){let r=e(s<0?2.17:.97),o=new Pe;o.position.copy(r),o.userData.keep=1,n.add(o);let a=[];for(let u=0;u<=28;u++){let f=u/28,d=f*7*Math.PI;a.push([.011*Math.cos(d)+s*.027*f,.054*f,.011*Math.sin(d)])}Ri(o,a,.0031,Gn);let c=$y();c.position.set(s*.028,.071,0),o.add(c);let l=e(s<0?2.87:.27),h=ie(n,new Bt(.016,.016,.005,14),Gn,[l.x,l.y-.014,l.z+.018],[Math.PI/2,0,0]);ie(h,new Lt(.009,.009,.001,1,3e-4),Ju,[0,.003,0],[Math.PI/2,0,0]),i.push({pivot:o,s})}return n.userData.animate=(s,r)=>{i.forEach(({pivot:o,s:a})=>{o.rotation.z=-a*.19+Math.sin(s*(r?9:3.4)+a*.8)*(r?.14:.038),o.rotation.x=Math.sin(s*4+a)*.047})},n}function jc(n){let e=Qc(96,(t,i)=>{let s=i/2;if(n==="halo"){let r=t.createRadialGradient(s,s,8,s,s,s);r.addColorStop(0,"rgba(255,201,111,.53)"),r.addColorStop(.42,"rgba(255,177,80,.29)"),r.addColorStop(1,"rgba(255,151,47,0)"),t.fillStyle=r,t.fillRect(0,0,i,i);return}if(t.fillStyle="#ffe5a0",n==="plum"){for(let r=0;r<5;r++){let o=r*Math.PI*2/5-Math.PI/2;t.beginPath(),t.ellipse(s+17*Math.cos(o),s+17*Math.sin(o),17,12,o,0,Math.PI*2),t.fill()}t.fillStyle="#cb7236",t.beginPath(),t.arc(s,s,8,0,Math.PI*2),t.fill()}else{t.beginPath();for(let r=0;r<8;r++){let o=r*Math.PI/4,a=r%2?7:34,c=s+Math.cos(o)*a,l=s+Math.sin(o)*a;r?t.lineTo(c,l):t.moveTo(c,l)}t.closePath(),t.fill()}});return e.colorSpace=rt,e}function $u(n,e){let t=new Pe;t.name="\u4E00\u822C\u6728\u661F\u5149\u5C3E",n.add(t);let i=23,s=(f,d,g)=>{let x=new at,m=new Float32Array((i+1)*6),p=[],_=[];for(let w=0;w<=i;w++)if(p.push(w/i,0,w/i,1),w<i){let R=w*2;_.push(R,R+2,R+1,R+2,R+3,R+1)}let y=new Xt(m,3).setUsage(Oc);x.setAttribute("position",y),x.setAttribute("uv",new Xe(p,2)),x.setIndex(_);let M=new An({side:lt,transparent:!0,depthWrite:!1,uniforms:{tint:{value:new ot(f)}},vertexShader:"varying vec2 trailUV; void main(){trailUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 trailUV; uniform vec3 tint; void main(){
        float edge=1.-abs(2.*trailUV.y-1.);
        float alpha=pow(edge,1.5)*pow(1.-trailUV.x,1.45)*smoothstep(0.,.09,trailUV.x);
        gl_FragColor=vec4(tint,alpha);
        #include <colorspace_fragment>
      }`}),P=new Ye(x,M);return P.frustumCulled=!1,t.add(P),{attribute:y,offset:d,width:g}},r=[s("#ffe3a0",.003,.014),s("#df6948",-.013,.019)],o=(f,d=t)=>{let g=new Ki(new bi({map:f,transparent:!0,depthWrite:!1,toneMapped:!1}));return d.add(g),g},a=o(jc("halo"),e);a.scale.setScalar(.29);let c=jc("star"),l=[o(c),o(c),o(c)],h=o(jc("plum")),u=Array.from({length:5},()=>o(c));return{root:t,halo:a,tick(f,d,g){for(let{attribute:P,offset:w,width:R}of r){for(let N=0;N<=i;N++){let v=N/i,b=f-.84*v,[F,X,fe]=g(b,d-.35*v),D=R*(1-.87*v);P.setXYZ(N*2,F+Math.cos(b)*D,X+w+D*.4,fe+Math.sin(b)*D),P.setXYZ(N*2+1,F-Math.cos(b)*D,X+w-D*.4,fe-Math.sin(b)*D)}P.needsUpdate=!0}l.forEach((P,w)=>{let[R,N,v]=g(f-.22-w*.22,d-.13*w);P.position.set(R,N+.039*Math.sin(d*3+w),v),P.scale.setScalar(.026-.004*w),P.material.opacity=.4+.22*Math.sin(d*4+w*1.8)});let x=(d+1.1)%6.8,m=x<.83;h.visible=m;for(let P of u)P.visible=m;if(!m)return;let[p,_,y]=g(f-.47,d-.22),M=Math.sin(Math.PI*x/.83);h.position.set(p,_+.052+x*.033,y),h.scale.setScalar(.051+x*.026),h.material.opacity=.87*M,u.forEach((P,w)=>{let R=w*Math.PI*2/5,N=.026+x*.082;P.position.set(p+N*Math.cos(R),_+.053+N*Math.sin(R),y+.012),P.scale.setScalar(.013),P.material.opacity=.52*M})}}}function ju({suspension:n=!0}={}){let e=new Pe;e.name="\u6728\u661F\u4E0B\u7684\u5C0F\u7D05\u71C8\u7C60",e.position.y=-.066;let t=new Pe;e.add(t);let i=ge("#e84229",{roughness:.62,emissive:"#9c2412",emissiveIntensity:.32});n&&Ri(e,[[0,0,0],[0,-.011,0],[0,-.025,0]],.0021,Gn),t.position.y=-.024,nn(t,i,[0,-.028,0],[.029,.025,.029]);for(let s of[-.008,-.048])ie(t,new Bt(.015,.015,.006,16),Gn,[0,s,0]);for(let s=0;s<8;s++){let r=s*Math.PI/4,o=[];for(let a=0;a<=10;a++){let c=.21*Math.PI+a*.58*Math.PI/10,l=.0295*Math.sin(c);o.push([l*Math.cos(r),-.028+.025*Math.cos(c),l*Math.sin(r)])}Ri(t,o,.00135,Gn)}nn(t,Gn,[0,-.054,0],[.006,.005,.006]);for(let s=0;s<5;s++){let r=s/5*Math.PI*2;Ri(t,[[.003*Math.cos(r),-.055,.003*Math.sin(r)],[.005*Math.cos(r),-.067,.005*Math.sin(r)]],.0012,Gn)}return e}var ns=ge("#f4ca72",{metalness:.25,roughness:.4,emissive:"#ffb844",emissiveIntensity:1.15}),Qu=ge("#553420",{roughness:.85});function wr(n,e,t,i=ns,s=!1){let r=new pt(e.map(o=>new A(...o)),s);return ie(n,new ft(r,Math.max(16,e.length*3),t,6,s),i)}function jy(n,e,t,i){let s={2:[[-.018,.048],[-.016,.062],[0,.068],[.017,.058],[.016,.041],[-.018,.003],[.02,.003]],7:[[-.02,.066],[.022,.066],[.011,.045],[-.011,0]]};if(e===0){let r=Array.from({length:24},(o,a)=>{let c=a*Math.PI/12;return[t+.02*Math.cos(c),i+.034+.034*Math.sin(c),.088]});wr(n,r,.0048,ns,!0)}else wr(n,s[e].map(([r,o])=>[t+r,i+o,.088]),.0048);wr(n,[[t,i-.003,.085],[t,i-.022,.08]],.0024)}function Xo(){let n=new Pe;n.name="2027\u91D1\u661F\u9234\u943A\u9AEE\u7B8D";let e=Ai("sleeve").clone();e.color.set("#963b4a");let t=l=>[.247*Math.cos(l),.035+.225*Math.sin(l),.074];wr(n,Array.from({length:43},(l,h)=>t(-.18+h*(Math.PI+.36)/42)),.013,e);let i=[];for(let l of[-1,1]){let h=l<0?2.23:.91,u=t(h),f=new Pe;f.position.set(...u),f.userData.keep=1,n.add(f);let d=Array.from({length:37},(m,p)=>{let _=p/36,y=_*Math.PI*8;return[l*.027*_+.009*Math.cos(y),_*.055,.009*Math.sin(y)]});wr(f,d,.0025);let g=new Mt;for(let m=0;m<10;m++){let p=m*Math.PI/5+Math.PI/2,_=m%2?.021:.045,y=Math.cos(p)*_,M=Math.sin(p)*_;m?g.lineTo(y,M):g.moveTo(y,M)}g.closePath(),ie(f,new $t(g,{depth:.009,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:1,steps:1}),ns,[l*.027,.099,-.003]),i.push({pivot:f,side:l});let x=new Pe;x.position.set(...t(l<0?2.91:.23)),n.add(x),ie(x,new Et(.007,.002,5,12),ns,[0,-.017,.009]),ie(x,new tt(.017,16,10),ns,[0,-.04,.009],[0,0,0],[1,1.08,1]),ie(x,new Et(.017,.002,5,16),ns,[0,-.044,.009],[Math.PI/2,0,0]),ie(x,new fn(.0025,.012,.001),Qu,[0,-.047,.0255]),ie(x,new tt(.0036,8,6),Qu,[0,-.042,.0255])}[2,0,2,7].forEach((l,h)=>jy(n,l,-.086+h*.057,.277-Math.abs(h-1.5)*.005)),n.traverse(l=>{l.isMesh&&l.material===ns&&(l.userData.noMerge=1)});let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d"),o=r.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(255,212,116,.33)"),o.addColorStop(.38,"rgba(255,190,69,.13)"),o.addColorStop(1,"rgba(255,176,47,0)"),r.fillStyle=o,r.fillRect(0,0,64,64);let a=new Ut(s),c=new bt({map:a,transparent:!0,depthWrite:!1,toneMapped:!1,side:lt});for(let{pivot:l,side:h}of i)ie(l,new dn(.145,.145),c,[h*.027,.099,-.013]);for(let l=0;l<4;l++)ie(n,new dn(.09,.11),c,[-.086+l*.057,.307,.072]);return n.userData.animate=(l,h)=>{for(let{pivot:u,side:f}of i)u.rotation.z=-f*.17+Math.sin(l*(h?8:3)+f)*(h?.11:.035),u.rotation.x=Math.sin(l*3.2+f)*.032},n}function qo(n=new Date){let e=hi(n);if(e==="newyear")return!0;if(e!=="xmas")return!1;if((typeof location>"u"?null:new URLSearchParams(location.search))?.get("countdown")==="2027")return!0;let i=n.getFullYear(),s=n.getMonth(),r=n.getDate();return i===2026&&s===11&&r>=26||i===2027&&s===0&&r===1}var tl=.56;function Zo(n,e,t,i=tl){Wu(n),Xu(n);let s=new Pe,r=new Pe;r.scale.setScalar(i),r.add(n),s.add(r);let o=t*i,a=new Ye(new fn(o*.55,o,o*.55),new bt({visible:!1}));return a.position.y=o/2,s.add(a),{obj:s,hit:a,h:o,...e}}var tf=n=>n[Math.floor(Math.random()*n.length)];var Qy={clap:2.6,handshake:1.5,proud:4,pray:4,pat:6,nyGive:14,nyGet:14},ex=new Set(["clap","handshake","proud","crouch","pray","waitdoor","dance","pat","nyGive","nyGet"]),ef=new Set(["chat","icecream","gingerbread","tea"]),Yo=n=>n*n*(3-2*n),Zn=ht.clamp;function Jo(n,e,t){let i=new Map;function s(r){if(!r.isMesh||r.material.map||r.material.transparent)return;r.userData.noMerge=1;let o=r.material;if(!i.has(o)){let a=o.color.clone().add((o.emissive??o.color).clone().multiplyScalar(.5));a.r=Math.min(1,a.r),a.g=Math.min(1,a.g),a.b=Math.min(1,a.b),i.set(o,ge(a,{roughness:.7,side:lt}))}r.material=i.get(o)}for(let r of n)for(let o of r.children)(o.position.y<-.19||o.geometry?.type==="CapsuleGeometry")&&s(o);for(let r of e)for(let o of r.children)o.position.y<=-.149&&s(o);t&&s(t)}var Ws={};var el=(n,e,t)=>ht.smoothstep(n,e,e+t);function Ko(n,{body:e,head:t,arms:i,legs:s,skin:r,avery:o,expressions:a,face:c,radius:l,dress:h,headwear:u}){Ws[o?"avery":"mayor"]=n,n.bowBody=e;let f=[],d=()=>o&&Ws.mayor&&Ws.mayor.nyTime!=null?Ws.mayor.nyTime:n.nyTime||0,g=null;function x(j,W,Se){let ce=(Z,re)=>el(j,Z,re),T=(Z,re)=>Math.sin(Math.PI*ce(Z,re)),E=T(7.23,.77),C=o?Se:n,L=o?n:Se,G=C.obj.getWorldPosition(_(0,0,0)),Q=L.obj.getWorldPosition(_(0,0,0)),pe=Q.clone().sub(G).setY(0);if(pe.lengthSq()<1e-6)return;pe.normalize();let Ee=_(-pe.z,0,pe.x),xe=(Z,re,ae)=>pe.clone().multiplyScalar(Z).add(_(0,re,0)).addScaledVector(Ee,ae),Te=G.clone().add(Q).multiplyScalar(.5).add(_(0,.233,0)).addScaledVector(Ee,.02),Re=o?{h:.8,k:ce(1.23,.48)-ce(3.22,.54),n:T(1.77,1.02)+E,drop:ce(3.03,.56)}:{h:1,k:ce(1.84,.55)-ce(3.65,.36),n:T(2.47,.94)+.42*T(7.46,.62),drop:ce(3.46,.54)};if(e.rotation.x+=.19*Re.n*W,o&&(n.nyYaw=2.61*ce(8.19,.94)*W),Re.k>0)for(let Z of[-1,1]){let re=_(Z*(.013+.069*Re.drop)*Re.h,(.249+.012*Z-.072*Re.drop)*Re.h,(.115+.013*Re.n)*Re.h);f.push([Z,n.obj.localToWorld(re),Re.k*W])}let se=ce(4.17,.97)-ce(6.02,.51),Oe=ce(4.59,.8)-ce(8.04,.61),I=ce(4.65,.65)-ce(6.35,.76);for(let Z of[-1,1])!o&&se>0&&f.push([Z,Te.clone().add(xe(-.025,.017-.101*ce(5.78,.58),-Z*(.038+.049*ce(5.78,.54)))),se*W]),o&&Oe>0&&f.push([Z,n.obj.localToWorld(_(Z*.034,.193-.009*E,.092+.021*E)).lerp(Te.clone().add(xe(.024,-.018,Z*.036)),I),Oe*W]);if(!o){if(!g){let Ie=ge("#e6b64d"),We=new Pe,Je=new Ye(new Lt(.069,.103,.012,2,.005),ge("#cc3023"));Je.position.y=-.052,We.add(Je);let Qe=new Ye(new tt(.018,10,8),Ie);Qe.position.set(0,.008,.008),Qe.scale.z=.2,We.add(Qe);let we=new Ye(new Lt(.06,.005,.004,2,.001),Ie);we.position.set(0,.033,.008),We.add(we),We.traverse(U=>{U.userData.noMerge=1,U.userData.keep=1,U.castShadow=!1}),g=We}let Z=n.obj.parent;Z&&g.parent!==Z&&Z.add(g);let re=Ie=>Ie.obj.getObjectByName("VIP palm +X").getWorldPosition(_(0,0,0)).lerp(Ie.obj.getObjectByName("VIP palm -X").getWorldPosition(_(0,0,0)),.5),ae=re(C).add(xe(.024,-.012,0)).lerp(re(L).add(xe(-.018,.018,0)),ce(5.35,.35));Z&&g.position.copy(Z.worldToLocal(ae)),g.rotation.set(0,.88-1.69*ce(5.19,.76)+Math.atan2(pe.x,pe.z)-Math.PI/2-(Z?Z.rotation.y:0),-.11+.22*E),g.scale.setScalar(Math.max(.001,.86*(ce(4.24,.41)-ce(8.01,.28)))),g.visible=j>4.24&&j<8.19}}let m=n.anim,p=new A(0,-1,0),_=(j,W,Se)=>new A(j,W,Se),y=i.map((j,W)=>{let Se=o?-.215:-.222,ce=new Pe;ce.name=W===0?"VIP palm +X":"VIP palm -X",ce.position.y=Se;let T=j.children.filter(G=>G.position.y<-.19);j.add(ce);for(let G of T)G.position.y-=Se,ce.add(G);let E=j.children.find(G=>G.geometry?.type==="CapsuleGeometry"),C=E?.position.y,L=ie(j,new Pn(o?.032:.028,.064,4,12),E?.material??r);return L.visible=!1,{arm:j,palm:ce,handY:Se,upper:E,restY:C,forearm:L,side:W===0?1:-1}}),M=s.map(j=>j.position.clone()),P=new A(0,0,1),w=_(0,M[0].y,0),R=new kt,N=s.map(j=>{let W=new Pe;W.position.y=-.12;let Se=j.children.filter(ce=>ce.position.y<=-.149);if(j.add(W),o){let ce=new Ye(new Pn(.039,.037,3,12),r);ce.position.y=-.0185,ce.userData.noMerge=!0,W.add(ce)}for(let ce of Se)ce.position.y+=.12,W.add(ce);return W}),v=N.map(j=>{let W=new Pe;W.position.y=-.083;for(let Se of[...j.children])Se.position.y>-.073||(Se.position.y+=.083,W.add(Se));return j.add(W),W}),b=new Pe;y[1].palm.add(b),ie(b,new Yn(.038,.096,14),ge("#bb8268"),[0,.012,.038],[0,0,Math.PI]),ie(b,new tt(.043,16,12),ge("#ebafbc"),[0,.071,.038]),b.scale.setScalar(o?.83:1),b.visible=!1;let F=new Pe;y[1].palm.add(F),n.dogPalm=F,n.dogEyePoint=new A;let X=new A,fe=0,D=0,z=0,k=new Pe;y[1].palm.add(k),k.position.set(0,0,.04);let ee=ge("#b97945"),te=ge("#fff3da");ie(k,new tt(.038,8,6),ee,[0,0,0]);for(let j of[-.032,.032])ie(k,new tt(.014,6,5),ee,[j,-.041,0]);for(let j of[-.035,.035])ie(k,new tt(.014,6,5),ee,[j,.032,0]);ie(k,new tt(.019,8,6),ee,[0,.052,0]);for(let j of[-.008,.008])ie(k,new tt(.003,5,4),te,[j,.056,.018]);k.visible=!1;let ne=new Pe;y[1].palm.add(ne),ie(ne,new Bt(.028,.021,.038,12),ge("#fff0da"),[0,.014,.037]),ie(ne,new Bt(.024,.024,.004,12),ge("#967346"),[0,.034,.037]),ne.visible=!1;let de=new Map,le,ye,J=0,he=!1;function Ce(){ye&&(ye.visible=!1,ye===le&&u&&(u.visible=he))}n.receiveVisitSouvenir=j=>{if(Ce(),j==="antlers")le||(le=zu(l*(o?1.24:1.16)),t.add(le)),he=u?.visible??!1,u&&(u.visible=!1),ye=le;else{if(!de.has(j)){let W=Jc(j,o?1.03:1.13);F.add(W),de.set(j,W)}ye=de.get(j)}return ye.visible=!0,J=36,!0};let Ne=0,Me,Ge=0,ze=0,Ue,ke=0,H=0,_e=0;function oe(j,W,Se,ce=!1){let{arm:T,palm:E,handY:C,upper:L,restY:G,forearm:Q,side:pe}=j;if(E.position.set(0,C,0),E.quaternion.identity(),L&&(L.position.y=G,L.scale.y=1),Q.visible=!!(W&&Se>.001),!Q.visible)return;let xe=E.position.clone().applyQuaternion(T.quaternion).add(T.position).lerp(W,Se),Te;if(ce){let re=o?.112:.115,ae=-C-re,Ie=xe.clone().sub(T.position),We=Zn(Ie.length(),.097,re+ae-2e-4-.005*Se),Je=Ie.normalize();xe.copy(T.position).addScaledVector(Je,We);let Qe=ht.smoothstep(-Je.z,0,.75),we=_(pe*(.42+.84*Qe),-Je.z,Je.y);we.addScaledVector(Je,-we.dot(Je)).normalize();let U=(re**2-ae**2+We**2)/(2*We),K=Math.sqrt(Math.max(0,re**2-U**2));Te=T.position.clone().addScaledVector(Je,U).addScaledVector(we,K)}else Te=T.position.clone().lerp(xe,.43),Te.x+=pe*.08*Se,Te.y-=.075*Se,Te.z+=.04*Se;let Re=Te.clone().sub(T.position);T.quaternion.setFromUnitVectors(p,Re.clone().normalize());let se=T.quaternion.clone().invert(),Oe=xe.sub(T.position).applyQuaternion(se),I=Re.applyQuaternion(se),Z=Oe.clone().sub(I);L&&(L.position.y=ht.lerp(G,-Re.length()/2,ce?1:Se),L.scale.y=ht.lerp(1,Re.length()/.17,ce?1:Se)),Q.position.copy(I).addScaledVector(Z,.5),Q.quaternion.setFromUnitVectors(p,Z.clone().normalize()),Q.scale.y=Z.length()/.12,E.position.copy(Oe),E.quaternion.copy(se)}n.r={body:e,legs:s,knees:N,ankles:v,head:t,rigs:y,poseHand:oe,dress:h,skin:r},n.canHoldHand=j=>j>0||!(J>0&&ye!==le),n.holdHand=(j,W,Se)=>{oe(y[j>0?0:1],e.worldToLocal(W.clone()),Se,!0)},n.sitDrop=.125,n.sitK=0,n.anim=(j,W)=>{!o&&n.nyTime!=null&&el(n.nyTime,7.84,.5)-el(n.nyTime,8.6,.4)>.35&&(W={...W,wave:!0});let Se=W.act??(W.cheer?"clap":void 0),T=(ex.has(Se)||ef.has(Se))&&(o?!["handshake","proud","nyGive"].includes(Se):!["waitdoor","nyGet"].includes(Se))&&!W.walk&&(!W.sit&&Ne===0||ef.has(Se))?Se:void 0;T!==Ue&&(Ue=void 0),!Me&&T&&T!==Ue&&(Me=T,Ue=T,Ge=0),Me&&(Ge+=j);let E=Qy[Me]??1/0,C=T===Me&&!!Me&&Ge<E;ze=Zn(ze+(C?j:-j)/.45,0,1);let L=Yo(ze);!C&&ze===0&&(Me=void 0);let G=Math.min(Ge,E);if(k.visible=Me==="gingerbread"&&L>.05,ne.visible=Me==="tea"&&L>.05,k.visible){let K=Ge%5.2;k.scale.setScalar(ht.smoothstep(K,0,.4)-ht.smoothstep(K,2.1,3.05))}let Q=Me==="chat",pe=W.cover&&!Q,Ee=pe?"laugh":C?{clap:"laugh",handshake:"smile",proud:"smile",crouch:"laugh",pat:"laugh",pray:"calm",chat:"smile",dance:"smile",nyGive:"smile",nyGet:d()>5.83?"laugh":"smile"}[Me]:void 0,xe=n.dogGesture?.food&&Se==="pat"&&!W.walk,Te=W.dogPlay&&!W.walk;z=Te?z+j:0;let Re=(z+(o?0:.23))%5.7,se=Te&&!xe&&(Re>.58&&Re<1.34||Re>4.64&&Re<5.25);if(a.tick(j,W.wave,Te?se?"smile":"normal":W.face,Ee),m(j,W),Te&&(e.position.y=0,e.rotation.z=0),e.position.x=0,e.rotation.x=e.rotation.y=t.rotation.x=0,s.forEach((K,me)=>{K.position.copy(M[me]),K.rotation.y=K.rotation.z=0}),Ne=Zn(Ne+(W.sit?j:-j)/.9,0,1),n.sitK=Yo(Ne),n.sitK>0){for(let K of s)K.rotation.x=ht.lerp(K.rotation.x,-1.48,n.sitK);e.position.y+=.115*n.sitK;for(let K of i)K.rotation.x-=.35*n.sitK}let Oe=0;if(!!(W.look&&["chat","handshake","crouch","waitdoor","pat"].includes(Me))){let K=n.obj.getWorldPosition(_(0,0,0)),me=n.obj.getWorldQuaternion(new kt).invert(),Ve=_(W.look.x-K.x,0,W.look.z-K.z).applyQuaternion(me);Oe=Zn(Math.atan2(Ve.x,Ve.z),-.9,.9)}_e=ht.damp(_e,Oe,7,j),e.rotation.y=_e*.24*L,t.rotation.y+=_e*.7*L;let Z,re;ke=Zn(ke+(pe?j:-j)/.45,0,1),H=Zn(H+(W.talk?j:-j)/.45,0,1);let ae=L,Ie=o?.45:.46;for(let K of N)K.rotation.x=0;switch(h&&(h.morphTargetInfluences[0]=Me==="crouch"||Me==="pat"?L:0),f=[],o&&Me!=="nyGet"&&(n.nyYaw=0),Me!=="nyGive"&&(n.nyTime=null,g&&(g.visible=!1)),Me){case"clap":{let K=.036+.065*(.5+.5*Math.cos(G*Math.PI*4));Z=_(K,Ie,.207),re=_(-K,Ie,.207);break}case"handshake":{let K=Math.sin(G*Math.PI*4/1.5);i[1].rotation.x-=L*(1.05+.14*K),i[1].rotation.z+=L*.16;break}case"proud":Z=_(.163,.348,.048),re=_(-.163,.348,.048),t.rotation.x=-.14*L;break;case"icecream":re=_(o?-.16:-.178,.345+.063*(.5+.5*Math.sin(G*1.5)),.143);break;case"crouch":e.position.y-=.068*L;for(let K of s)K.rotation.x-=.77*L;for(let K of N)K.rotation.x=1.55*L;t.rotation.x=.18*L,Z=_(.122,.294,.155),re=_(-.122,.294,.155);break;case"pat":{e.position.y-=.068*L;for(let K of s)K.rotation.x-=.77*L;for(let K of N)K.rotation.x=1.55*L;t.rotation.x=.26*L,Z=_(.122,.294,.155),re=_(-.07,.25+.03*(.5+.5*Math.sin(G*6)),.27);break}case"tea":{let K=ht.smoothstep(G%5.4,1,1.8)-ht.smoothstep(G%5.4,2.9,3.7);re=_(-.13+.07*K,.3+.23*K,.12+.062*K),t.rotation.x=.32*L*K,ne.rotation.x=.19*K;break}case"gingerbread":{let K=Ge%5.2,me=ht.smoothstep(K,1.05,1.95)-ht.smoothstep(K,3.1,4);re=_(-.13+.07*me,.3+.225*me,.12+.065*me),t.rotation.x=.33*L*me;break}case"nyGive":case"nyGet":{let K=o?Ws.mayor:Ws.avery;o||(n.nyTime=G),K&&x(o?d():G,L,K);break}case"pray":{Z=_(.035,Ie+.044,.175),re=_(-.035,Ie+.044,.175),t.rotation.x=.27*L*(.5-.5*Math.cos(G*Math.PI*1.5));break}case"waitdoor":{let K=.5-.5*Math.cos(G*.68);t.rotation.y+=L*(.42*Math.sin(G*1.6)*(1-K)+_e*.25*K);break}case"chat":e.rotation.z+=.026*L*Math.sin(G*2+(o?Math.PI:0)),t.rotation.z-=_e*.15*L*(1-H),t.rotation.x=L*(.045+.028*H)*Math.sin(G*2.6);break;case"dance":{let K=G*2.55+(o?.34:0),me=L*.23*Math.sin(K),Ve=e.rotation.z;e.position.add(w.clone().sub(w.clone().applyAxisAngle(P,me)).applyAxisAngle(P,Ve)),e.rotation.z+=me,R.setFromAxisAngle(P,-me);for(let ct of s)ct.position.sub(w).applyQuaternion(R).add(w),ct.quaternion.premultiply(R);t.rotation.z-=me*.34;let Fe=Math.cos(K);i[0].rotation.z+=L*(.25+.17*Fe),i[1].rotation.z-=L*(.25-.17*Fe),i[0].rotation.x-=L*(.16+.2*Fe),i[1].rotation.x-=L*(.16-.2*Fe);break}}let We=Yo(ke);if(We>0){t.rotation.x+=We*.17,t.rotation.z-=We*.07;let K=c.localToWorld(_(-l*.6,-l*.69,l*.78));re=e.worldToLocal(K),ae=We}if(J>0&&(J-=j,J<=0&&Ce()),J>0&&ye!==le||W.balloonReach>0){let K=W.balloonReach||0;re=_(o?-.147:-.157,.24+.045*K,.105+.085*K),ae=1}let Je=n.dogGesture;if(Je&&Se==="pat"&&!W.walk){let{age:K,food:me,reach:Ve}=Je,Fe=(Pt,Tt)=>Yo(Zn((K-Pt)/(Tt-Pt),0,1)),ct=Fe(.12,.58)-Fe(.6,.96),gt=me?Fe(.18,.94)-Fe(1.25,1.88):Fe(.58,.91)-Fe(.99,1.43);if(ae=Math.max(Ve,Fe(0,.27)*(1-Fe(me?1.45:1.05,me?1.94:1.48))),ae>0){let Pt=_(-.13+.09*(gt+Ve),.31+(me?.21*gt:.3*ct+.12*gt)-.02*Ve,.085+(me?.14:.145)*(gt+Ve)-(me?0:.16*ct));re=(re||Pt).lerp(Pt,ae),ae=Math.max(L,ae)}else ae=L}let Qe=(Me==="pat"||Se==="pat")&&(W.dogPlay||!!Je);if(e.position.z=0,Qe){let K=L*(.105+(xe?.085*Math.sin(Math.PI*Zn(Je.age/2.8,0,1)):0));e.rotation.x=K,e.position.z=-w.y*Math.sin(K),e.position.y+=w.y*(1-Math.cos(K));for(let me of s)me.rotation.x-=K;t.rotation.x-=K}for(let K of v)K.rotation.x=Qe?-.78*L:0;Qe&&(e.position.y+=.068*L-.12*(1-Math.cos(.77*L))-.083*(1-Math.cos(.78*L)));let we=0,U=0;if(Te&&n.yardDogHead&&(n.yardDogHead.localToWorld(X.set(0,.195,.208)),e.worldToLocal(X).sub(t.position),we=Zn(-Math.atan2(X.y,Math.hypot(X.x,X.z))-.02,-.52,.56)-t.rotation.x,U=Zn(Math.atan2(X.x,X.z),-.76,.76)-t.rotation.y),fe=ht.damp(fe,we,14,j),D=ht.damp(D,U,12,j),t.rotation.x+=fe,t.rotation.y+=D,Te?t.localToWorld(n.dogEyePoint.set(0,-.006,.22)):n.yardDogHead=null,Me==="pat"&&W.patDog&&n.yardDogHead){let K=Math.sin((W.patAge-1.3)*5),me=n.yardDogHead.localToWorld(_(.055,.276+.015*K,.086+.025*K));re=e.worldToLocal(me)}oe(y[0],Z,L,Qe),oe(y[1],re,ae,Qe||Me==="gingerbread"||Me==="tea"||We>0);for(let[K,me,Ve]of f)oe(y[K>0?0:1],e.worldToLocal(me.clone()),Ve,!0);F.quaternion.copy(y[1].arm.quaternion).multiply(y[1].palm.quaternion).invert(),J>0&&ye!==le&&(ye.rotation.z=.12+Math.sin(W.ph||0)*.06),b.visible=Se==="icecream"&&Me==="icecream"&&C}}function $o({originalMouth:n,P:e,HR:t,face:i,mInk:s,mouthPitch:r,lashes:o=!1}){let a={\u539F\u7248:n,\u5FAE\u7B11:n,\u9589\u773C:n};function c(x,m,p,_,y=.003){let M=e(x,m),P=new kt().setFromUnitVectors(new A(0,0,1),M.clone().normalize());return new A(p,_,0).applyQuaternion(P).add(M).normalize().multiplyScalar(t+y)}function l(x,m,p,_,y){let M=p.map(v=>new ue(...v));M[0].distanceTo(M.at(-1))<1e-7&&M.pop();let P=Zi.triangulateShape(M,[]),w=[];for(let v of P){let D=function(z,k){let ee=z/fe,te=k/fe;return c(x,m,b.x+(F.x-b.x)*ee+(X.x-b.x)*te,b.y+(F.y-b.y)*ee+(X.y-b.y)*te,y).toArray()},[b,F,X]=v.map(z=>M[z]),fe=8;for(let z=0;z<fe;z++)for(let k=0;k<fe-z;k++)w.push(...D(z,k),...D(z+1,k),...D(z,k+1)),z+k<fe-1&&w.push(...D(z+1,k),...D(z+1,k+1),...D(z,k+1))}let R=new at;R.setAttribute("position",new Xe(w,3)),R.computeVertexNormals();let N=new Ye(R,new bt({color:_,side:lt}));return i.add(N),N}function h(x,m){let p=new Pe;i.add(p);let _=l(0,r,x,"#793b2c",.004);if(p.add(_),m){let y=l(0,r,m,"#e77e68",.005);p.add(y)}return p}let u=new Mt;u.moveTo(-.042,-.018),u.quadraticCurveTo(0,-.032,.042,-.018),u.bezierCurveTo(.039,-.052,.022,-.072,0,-.073),u.bezierCurveTo(-.022,-.072,-.039,-.052,-.042,-.018),u.closePath();let f=new Mt;f.moveTo(-.025,-.057),f.quadraticCurveTo(0,-.043,.025,-.057),f.quadraticCurveTo(.015,-.07,0,-.07),f.quadraticCurveTo(-.015,-.07,-.025,-.057),f.closePath(),a.\u958B\u5FC3\u5927\u7B11=h(u.getPoints(24).map(x=>[x.x,x.y]),f.getPoints(24).map(x=>[x.x,x.y]));let d=[];for(let x of[-1,1]){let m=Array.from({length:25},(_,y)=>{let M=(y/24*2-1)*.023;return c(x*.33,-.03,M,.014*(1-(M/.023)**2)-.005,.006)}),p=new Ye(new ft(new pt(m),32,.0045,8,!1),s);if(i.add(p),d.push(p),o){let _=[c(x*.33,-.03,x*.021,-.004,.006),c(x*.33,-.03,x*.031,.003,.006),c(x*.33,-.03,x*.036,.009,.006)],y=new Ye(new ft(new pt(_),12,.003,8,!1),s);i.add(y),d.push(y)}}let g=[-1,1].map(x=>{let m=Array.from({length:17},(_,y)=>{let M=y/8-1;return c(x*.33,-.03,M*.024,.012*M*M-.009,.007)}),p=new Ye(new ft(new pt(m),20,.0038,6,!1),s);return i.add(p),p});return{mouths:a,smileEyes:d,calmEyes:g}}var nl={normal:"\u539F\u7248",smile:"\u5FAE\u7B11",laugh:"\u958B\u5FC3\u5927\u7B11",calm:"\u9589\u773C"};function jo(n){let e="\u539F\u7248",t="\u539F\u7248",i=0;return n(e),{react(s,r=3){Object.values(nl).includes(s)&&(i=Math.max(0,r),t=e=s,n(e))},tick(s,r,o,a){i=Math.max(0,i-s);let c=nl[o]??nl[a]??(r?"\u958B\u5FC3\u5927\u7B11":i>0?t:"\u539F\u7248");c!==e&&(e=c,n(c))}}}var tx="#3e4c32",Qo="#f1dfb7",il=new Map;function sl(n,e){if(!il.has(n)){let t=document.createElement("canvas");t.width=t.height=256,e(t.getContext("2d"));let i=window.preTex(n==="\u725B\u4ED4\u8932\u7BA1"?"legs":"waist",t);i.colorSpace=rt,il.set(n,i)}return il.get(n)}function nf(n,e,t,i){n.save(),n.translate(e,t),n.strokeStyle=Qo,n.lineWidth=Math.max(2,i*.15),n.lineCap="round",n.beginPath();for(let s=0;s<6;s++)n.moveTo(0,0),n.lineTo(0,-i),n.moveTo(-i*.28,-i*.69),n.lineTo(0,-i*.45),n.lineTo(i*.28,-i*.69),n.rotate(Math.PI/3);n.stroke(),n.restore()}function rl(n=!1){let e=sl(n?"\u8896\u91DD\u7E54":"\u8863\u8EAB\u91DD\u7E54",t=>{t.fillStyle=tx,t.fillRect(0,0,256,256);let i=n?8:4;for(let s=0;s<256;s+=i){t.fillStyle=s%(i*4)===0?"#465338":"#34432d",t.fillRect(s,0,1,256),t.strokeStyle="rgba(201,216,169,.10)",t.lineWidth=1,t.beginPath();for(let r=0;r<256;r+=8)t.moveTo(s+1,r+2),t.lineTo(s+i*.5,r+6),t.lineTo(s+i-1,r+2);t.stroke()}if(n)for(let s of[32,96,160,224])t.save(),t.translate(s,85),t.scale(.38,1),nf(t,0,0,30),t.restore()});return ge("#ffffff",{map:e,roughness:.87})}function sf(){return sl("\u8056\u8A95\u6A39\u8207\u96EA\u82B1",n=>{for(let[e,t]of[[29,12],[72,15],[128,20],[184,15],[227,12]])nf(n,e,47,t);n.fillStyle="#81613c",n.fillRect(117,191,22,25);for(let[e,t,i,s]of[[145,66,59,"#73874c"],[119,53,58,"#819653"],[96,41,53,"#92a462"]])n.fillStyle=s,n.beginPath(),n.moveTo(128,e),n.quadraticCurveTo(128-t*.4,e+i*.55,128-t,e+i*.86),n.quadraticCurveTo(128,e+i*1.18,128+t,e+i*.86),n.quadraticCurveTo(128+t*.4,e+i*.55,128,e),n.fill();n.fillStyle="#eac270",n.beginPath();for(let e=0;e<10;e++){let t=-Math.PI/2+e*Math.PI/5,i=e%2?7:15,s=128+Math.cos(t)*i,r=90+Math.sin(t)*i;e===0?n.moveTo(s,r):n.lineTo(s,r)}n.closePath(),n.fill();for(let[e,t,i]of[[119,126,"#b75649"],[145,142,Qo],[126,162,Qo],[96,183,Qo],[153,178,"#a9473f"]])n.fillStyle=i,n.beginPath(),n.arc(e,t,6,0,Math.PI*2),n.fill()})}function ol(n=!1){let e=sl(n?"\u725B\u4ED4\u8932\u7BA1":"\u725B\u4ED4\u8932\u8170",t=>{let i=t.createLinearGradient(0,0,256,0);for(let[s,r]of[[0,"#536e8b"],[.17,"#415d79"],[.25,"#304964"],[.5,"#425e7b"],[.75,"#304964"],[.83,"#415d79"],[1,"#536e8b"]])i.addColorStop(s,r);if(t.fillStyle=i,t.fillRect(0,0,256,256),n)for(let s of[0,256]){t.save(),t.translate(s,115),t.scale(1,1.55);let r=t.createRadialGradient(0,0,0,0,0,45);r.addColorStop(0,"rgba(153,182,205,.30)"),r.addColorStop(1,"rgba(153,182,205,0)"),t.fillStyle=r,t.fillRect(-45,-45,90,90),t.restore()}for(let[s,r]of[[0,"rgba(189,208,225,.16)"],[1,"rgba(15,33,58,.19)"]]){t.strokeStyle=r,t.lineWidth=1,t.beginPath();for(let o=-256+s;o<256;o+=4)t.moveTo(o,256),t.lineTo(o+256,0);t.stroke()}if(n){t.strokeStyle="rgba(32,47,62,.62)",t.lineWidth=3;for(let s of[64,192])t.beginPath(),t.moveTo(s,0),t.lineTo(s,256),t.stroke();t.strokeStyle="#be9b70",t.lineWidth=1.15,t.setLineDash([4,4]);for(let s of[62,66,190,194])t.beginPath(),t.moveTo(s,0),t.lineTo(s,256),t.stroke();t.setLineDash([])}});return ge("#ffffff",{map:e,roughness:.88})}function rf(n,e,t){let i=ge("#3c2b21",{roughness:.72}),s=ge("#684832",{roughness:.7}),r=ge("#76543b",{roughness:.68}),o=ge("#793d34",{roughness:.86}),c=ie(n,t([[0,-.191],[.042,-.191],[.045,-.177],[.048,-.154],[.05,-.132],[.052,-.113],[.055,-.092],[.06,-.066],[.064,-.04],[.066,-.012],[.064,.016],[0,.016]],28),e,[0,0,0],[0,0,0],[1,1,.9]);c.userData.noMerge=1;let l=c.geometry.attributes.position.array.slice(),h=ie(n,new Lt(.107,.025,.163,3,.01),i,[0,-.248,.026]);ie(n,new Lt(.103,.054,.151,4,.025),s,[0,-.224,.027]),ie(n,new Lt(.083,.085,.086,4,.023),s,[0,-.19,-.004]),ie(n,new Lt(.096,.038,.065,4,.017),r,[0,-.224,.067]);for(let[f,d,g]of[[0,-.179,.043],[1,-.189,.047],[2,-.197,.054]]){let x=f%2?.004:-.004,m=new oi(new A(-.025,d+.2+x,g),new A(.025,d+.2-x,g));ie(n,new ft(m,1,.0028,6),o,[0,-.2,0])}let u=0;return function(){let d=h.parent.parent===n?h.parent:h.parent.parent,g=d.quaternion.toArray().join(",");if(g===u)return;u=g;let{geometry:x}=c,m=x.attributes.position,p=d.position.y,_=new A;for(let y=0;y<l.length;y+=3){let M=l[y+1],P=l[y+2],w=M-p,R=1-ht.smoothstep(M,p-.025,p+.025);_.set(l[y],w,P*.9).applyQuaternion(d.quaternion),m.array[y]=l[y]+R*(_.x-l[y]),m.array[y+1]=M+R*(_.y-w),m.array[y+2]=P+R*(_.z/.9-P)}m.needsUpdate=!0,x.computeVertexNormals()}}var ll={shirt:"#849879",trim:"#f1e5ce"},Rr;function of(){if(Rr)return Rr;let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.save(),e.translate(128,128),e.beginPath(),e.ellipse(0,0,99,94,0,0,Math.PI*2),e.clip(),e.rotate(-.15),e.fillStyle="#efc99b",e.fillRect(-130,-110,260,220);for(let[t,i,s]of[[-99,26,"#b77a51"],[-76,24,"#f1d6ac"],[-58,23,"#dc9c6b"],[-37,16,"#f7e2bc"],[-23,26,"#ad704d"],[-4,24,"#e9ba89"],[16,16,"#f6dcb2"],[32,25,"#ce8e64"],[57,20,"#f5d9ad"],[75,28,"#b77a51"]])e.fillStyle=s,e.beginPath(),e.moveTo(-120,t),e.bezierCurveTo(-62,t-13,60,t+10,120,t-2),e.lineTo(120,t+i-2),e.bezierCurveTo(60,t+i+10,-62,t+i-13,-120,t+i),e.closePath(),e.fill();for(let[t,i,s,r,o]of[[36,34,32,13,"#f9ddb5"],[39,34,24,10,"#bd6550"],[41,35,14,5,"#d68564"]])e.beginPath(),e.ellipse(t,i,s,r,.07,0,Math.PI*2),e.fillStyle=o,e.fill();return e.restore(),e.strokeStyle="#885638",e.lineWidth=3,e.beginPath(),e.ellipse(128,128,99,94,0,0,Math.PI*2),e.stroke(),Rr=window.preTex("print",n),Rr.colorSpace=rt,Rr}var al=new Map;function cl(n,e,t){let i=[n,e,t].join(":");if(al.has(i))return al.get(i);let s=document.createElement("canvas"),r=96;s.width=s.height=r;let o=s.getContext("2d");if(o.fillStyle="#f4f4f4",o.fillRect(0,0,r,r),n==="twill"){for(let c=-r;c<r;c+=8)o.strokeStyle="rgba(255,255,255,.58)",o.lineWidth=2,o.beginPath(),o.moveTo(c+1,r),o.lineTo(c+r+1,0),o.stroke(),o.strokeStyle="rgba(53,53,53,.14)",o.lineWidth=2,o.beginPath(),o.moveTo(c+4,r),o.lineTo(c+r+4,0),o.stroke();for(let c=2;c<r;c+=4)o.fillStyle="rgba(75,75,75,.09)",o.fillRect(c,0,1,r)}else for(let c=0;c<12;c++)for(let l=0;l<12;l++){let h=l*8,u=c*8,f=(c+l)%2===0;o.fillStyle="rgba(46,46,46,.09)",o.fillRect(h+(f?0:5),u+(f?5:0),f?8:2,f?2:8),o.fillStyle="rgba(255,255,255,.56)",o.fillRect(h+(f?0:2),u+(f?2:0),f?8:2,f?2:8),o.fillStyle="rgba(83,83,83,.07)",o.fillRect(h+6,u+6,1,1)}let a=window.preTex(n,s);return a.colorSpace=rt,a.wrapS=a.wrapT=tn,a.repeat.set(e,t),a.anisotropy=4,al.set(i,a),a}function hl(n=!1){let e=n?cl("cotton",4,1.2):cl("cotton",11,3.4);return new It({color:ll.shirt,map:e,bumpMap:e,bumpScale:17e-5,roughness:.84})}function ea(n){let e=cl("twill",12,8);return new It({color:n,map:e,bumpMap:e,bumpScale:24e-5,roughness:.85,side:lt})}var ul=ge("#ae292f",{roughness:.88}),af=ge("#fff0d7",{roughness:.9}),nx=ge("#b78158",{roughness:.83}),ix=ge("#e7af96",{roughness:.86}),cf=ge("#986543",{roughness:.8}),lf=ge("#416d43",{roughness:.79,side:lt}),sx=ge("#bc3038",{roughness:.56}),rx=new tt(1,18,12);function ta(n,e,t,i,s=0){return ie(n,rx,e,t,[0,0,s],i)}function hf(n,e,t,i,s,r=0){let o=new Pe;o.position.set(e,t,i),o.scale.setScalar(s),n.add(o);let a=new Mt;a.moveTo(0,0);for(let[l,h]of[[-.2,.15],[-.61,.28],[-.38,.41],[-.62,.63],[-.32,.69],[0,1],[.31,.69],[.59,.62],[.37,.43],[.56,.28],[.19,.15],[0,0]])a.lineTo(l,h);let c=new $t(a,{depth:.045,bevelEnabled:!0,bevelThickness:.026,bevelSize:.024,bevelSegments:2});ie(o,c,lf,[0,0,0],[0,0,.56+r]),ie(o,c,lf,[0,0,0],[0,0,-.82+r],[.91,.87,1]);for(let[l,h]of[[-.16,.01],[.16,.09],[.02,-.2]])ta(o,sx,[l,h,.13],[.16,.16,.13]);return o}function ox(){let n=new Pe;n.name="\u8056\u8A95\u8EDF\u5E3D";let e=[];for(let u=0;u<=44;u++){let f=u/44*Math.PI*2;e.push(new A(.207*Math.cos(f),.122+.012*Math.sin(f),.201*Math.sin(f)))}ie(n,new ft(new pt(e.slice(0,-1),!0),60,.026,12,!0),af);let t=[[[0,.124,0],.212,.205,0],[[0,.155,0],.222,.216,0],[[-.005,.201,.003],.216,.206,0],[[-.017,.246,.005],.198,.179,.08],[[-.046,.286,.008],.164,.148,.16],[[-.09,.313,.01],.119,.112,.38],[[-.145,.323,.013],.08,.078,.81],[[-.191,.314,.017],.054,.056,1.4],[[-.229,.285,.024],.038,.043,1.9],[[-.253,.25,.033],.025,.03,2.2],[[-.263,.218,.04],.012,.017,2.38]],i=new pt(t.map(([u])=>new A(...u)),!1,"catmullrom"),s=new pt(t.map(([,u,f,d])=>new A(u,f,d)),!1,"catmullrom"),r=[],o=[],a=40,c=35;for(let u=0;u<=c;u++){let f=u/c,d=i.getPoint(f),{x:g,y:x,z:m}=s.getPoint(f),p=new A(Math.cos(m),Math.sin(m),0);for(let _=0;_<a;_++){let y=_/a*Math.PI*2,M=d.clone().addScaledVector(p,g*Math.cos(y));if(M.z+=x*Math.sin(y),r.push(M.x,M.y,M.z),u===0)continue;let P=(u-1)*a+_,w=(u-1)*a+(_+1)%a;o.push(P,P+a,w,w,P+a,w+a)}}let l=new at;return l.setAttribute("position",new Xe(r,3)),l.setIndex(o),l.computeVertexNormals(),ie(n,l,ul),ta(n,af,[-.269,.2,.044],[.043,.04,.04]),hf(n,.082,.17,.207,.087,-.17).rotation.set(-.54,.37,0),n}function ax(n,e){let t=new Mt;t.moveTo(.003,-.009),t.bezierCurveTo(.025,-.023,.069,-.012,.098,.012),t.bezierCurveTo(.125,.035,.132,.063,.137,.087),t.bezierCurveTo(.138,.094,.135,.097,.13,.096),t.bezierCurveTo(.108,.091,.083,.091,.054,.074),t.bezierCurveTo(.026,.058,.009,.033,.001,.014),t.bezierCurveTo(-.004,.004,-.003,-.005,.003,-.009);let i=t.getSpacedPoints(32).slice(0,-1),s=new ue(.066,.035),r=[[0,-.025],[.65,-.023],[.93,-.011],[1,0],[.91,.01],[.76,.013],[.64,.009],[.38,.001],[0,-.002]],o=[],a=[],c=new at,l=i.length;for(let[u,[f,d]]of r.entries())for(let[g,x]of i.entries()){let m=ht.lerp(s.x,x.x,f),p=ht.lerp(s.y,x.y,f);if(o.push(e*(.199+m),.133+p,.064+d-.16*m+.15*p),u===0)continue;let _=(u-1)*l+g,y=(u-1)*l+(g+1)%l;e>0?a.push(_,y,_+l,y,y+l,_+l):a.push(_,_+l,y,y,_+l,y+l)}let h=5*l*6;c.addGroup(0,h,0),c.addGroup(h,a.length-h,1),c.setAttribute("position",new Xe(o,3)),c.setIndex(a),c.computeVertexNormals(),ie(n,c,[nx,ix])}function cx(){let n=new Pe;n.name="\u8056\u8A95\u9E8B\u9E7F\u9AEE\u7B8D";let e=new Et(.253,.013,9,44,Math.PI*1.04);ie(n,e,ul,[0,.005,.045],[0,0,-.02]);let t=(i,s,r)=>{let o=new pt(s.map(([h,u,f])=>new A(i*h,u,f)));ie(n,new ft(o,9,r,7,!1),cf);let[a,c,l]=s.at(-1);ta(n,cf,[i*a,c,l],[r,r,r])};for(let i of[-1,1])ax(n,i),t(i,[[.145,.188,.042],[.165,.235,.033],[.177,.287,.016],[.17,.34,.005]],.018),t(i,[[.167,.248,.029],[.207,.264,.025],[.225,.292,.022]],.014),t(i,[[.176,.282,.017],[.145,.301,.025],[.137,.327,.027]],.012),hf(n,i*.16,.18,.068,.054,i*.3),ta(n,ul,[i*.157,.174,.089],[.026,.009,.009],i*.31);return n}function na(n){return n==="reindeer"?cx():ox()}function Ar(n,e,t=new Date){let i=typeof location>"u"?null:new URLSearchParams(location.search).get(n);if(e.includes(i))return i;let s=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5;return e[(s%e.length+e.length)%e.length]}var lx=ll;function uf({countdown:n=qo(),newYear:e=["cny","lantern"].includes(hi()),christmas:t=n||hi()==="xmas",christmasHat:i=Ar("mayorHat",["santa","reindeer"])}={}){let s=ge("#f6c9ab",{roughness:.82}),r=e?Ai("pique"):t?rl():hl(),o=ge(e?"#773d48":t?"#39482f":lx.trim,{roughness:.55}),a=ol(),c=ge("#25212a",{roughness:.48}),l=ge("#a8523f"),h=new Pe,u=new Pe;h.add(u);let f=e?Ai("sleeve"):t?rl(!0):hl(!0),d=ol(!0),g=(Y,$=36)=>new Bn(Y.map(([ve,De])=>new ue(ve,De)),$),x=[[.29,.126],[.32,.136],[.45,.13],[.5,.106],[.525,.06]],m=Y=>{for(let $=1;$<x.length;$++){let[ve,De]=x[$];if(Y<=ve){let[Be,it]=x[$-1];return ht.lerp(it,De,(Y-Be)/(ve-Be))}}return x.at(-1)[1]},p=g([[0,.29],...x.map(([Y,$])=>[$,Y]),[0,.525]]);if(e||!t){let{position:Y,uv:$}=p.attributes;for(let ve=0;ve<$.count;ve++)$.setY(ve,(Y.getY(ve)-.29)/.235)}ie(u,p,r,[0,0,0],[0,0,0],[1,1,.8]),ie(u,g([[0,.215],[.086,.216],[.113,.225],[.132,.25],[.136,.3],[0,.3]]),a,[0,0,0],[0,0,0],[1,1,.8]),t&&ie(u,g([[.125,.291],[.132,.294],[.134,.306],[.131,.313]]),o,[0,0,0],[0,0,0],[1,1,.8]),ie(u,new Bt(.043,.048,.06,16),s,[0,.535,0]),ie(u,new Et(.054,.009,8,28),o,[0,.521,0],[Math.PI/2,0,0],[1,.85,1]);{let Y=e?Zu():t?sf():of();Y.anisotropy=4;let $=new It({map:Y,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-4}),ve=24,De=e?.101:t?.215:.17,Be=e?.092:t?.198:.17,it=e?.406:t?.41:.418,ut=[],qe=[],Ke=[];for(let B=0;B<=ve;B++)for(let O=0;O<=ve;O++){let V=O/ve,q=B/ve,be=(V-.5)*De+(e?.065:0),Ae=it+(q-.5)*Be,He=m(Ae)+.003;ut.push(be,Ae,Math.sqrt(Math.max(0,He*He-be*be))),qe.push(V,q)}for(let B=0;B<ve;B++)for(let O=0;O<ve;O++){let V=B*(ve+1)+O;Ke.push(V,V+1,V+ve+1,V+1,V+ve+2,V+ve+1)}let nt=new at;nt.setAttribute("position",new Xe(ut,3)),nt.setAttribute("uv",new Xe(qe,2)),nt.setIndex(Ke),nt.computeVertexNormals();let S=new Ye(nt,$);S.scale.set(1,1,.8),u.add(S)}let _=[];function y(Y){let $=new Pe;return $.position.set(Y,.26,0),u.add($),_.push(rf($,d,g)),$}let M=y(.064),P=y(-.064),w=ge("#a68053",{roughness:.95});for(let Y of[-1,1]){let $=[[.105,.285,.07],[.091,.271,.083],[.075,.258,.091]].map(([ve,De,Be])=>new A(Y*ve,De,Be));ie(u,new ft(new pt($),12,.0022,6,!1),w)}function R(Y){let $=new Pe;return $.position.set(Y,.482,0),u.add($),ie($,new tt(.047,14,10),r),ie($,new Bt(.047,.05,.08,16),f,[0,-.04,0]),ie($,new Et(.05,.0075,8,24),o,[0,-.078,0],[Math.PI/2,0,0]),e&&(ie($,new Bt(.047,.046,.024,20),Ai("linen"),[0,-.092,0]),ie($,new Et(.046,.0032,6,20),Ai("linen"),[0,-.103,0],[Math.PI/2,0,0]),ie($,new Et(.0505,.0017,5,24),ge("#eeb55e"),[0,-.067,0],[Math.PI/2,0,0])),ie($,new Pn(.03,.13,4,12),s,[0,-.115,0]),ie($,new tt(1,14,10),s,[0,-.222,.004],[0,0,0],[.034,.046,.04]),ie($,new tt(1,10,8),s,[Y>0?.02:-.02,-.205,.022],[0,0,0],[.011,.026,.012]),$}let N=R(.138),v=R(-.138),b=new Pe;b.position.set(0,.76,0),u.add(b);let F=new Pe;b.add(F),F.scale.set(1.05,.97,1);let X=.23,fe=Y=>(Y=ht.clamp(Y,0,1),Y*Y*(3-2*Y)),D=Y=>{let $=ht.clamp(Y.y/X,-1,1),ve=fe((-$-.02)/.52),De=fe((-$-.6)/.3),Be=ve*(1-De);return Y.x*=1+.1*Be+.12*De,Y.z*=1+.04*Be+.05*De,Y},z=new tt(X,48,32),k=z.attributes.position;for(let Y=0;Y<k.count;Y++){let $=D(new A(k.getX(Y),k.getY(Y),k.getZ(Y)));k.setXYZ(Y,$.x,$.y,$.z)}k.needsUpdate=!0,z.computeVertexNormals(),ie(F,z,s);let ee=(Y,$,ve=X)=>D(new A(Math.sin(Y)*Math.cos($),Math.sin($),Math.cos(Y)*Math.cos($)).multiplyScalar(ve));function te(Y,$,ve,De=X){let Be=ee($,ve,De);return Y.position.copy(Be),Y.quaternion.setFromUnitVectors(new A(0,0,1),Be.clone().normalize()),F.add(Y),Y}let ne=(Y,$=0)=>{let ve=new Pe,De=new Pe;return De.add(Y),De.rotation.z=$,ve.add(De),ve},de=[],le=[],ye=new bt({color:"#302923"}),J=new bt({color:"#fff9ec"}),he=new bt({color:"#ffffff"});function Ce(Y,$,ve,De,Be,it,ut,qe,Ke,nt="oval"){let S=ee($,ve,1),B=new kt().setFromUnitVectors(new A(0,0,1),S),O=S.clone().multiplyScalar(X),V=[],q=[],be=4,Ae=28;for(let je=0;je<=be;je++)for(let et=0;et<=Ae;et++){let Ze=et/Ae*Math.PI*2,yt=je/be,Wt=Math.cos(Ze),Dt=Math.sin(Ze),St=it+De*yt*Wt*(nt==="round"?.92+.12*Dt:1),xt=ut+Be*yt*(nt==="arch"?Math.max(Dt,-.48):Dt),st=new A(St,xt,0).applyQuaternion(B).add(O).normalize().multiplyScalar(X+Ke);V.push(st.x,st.y,st.z)}for(let je=0;je<be;je++)for(let et=0;et<Ae;et++){let Ze=je*(Ae+1)+et,yt=Ze+Ae+1;q.push(Ze,yt,Ze+1,Ze+1,yt,yt+1)}let He=new at;He.setAttribute("position",new Xe(V,3)),He.setIndex(q),He.computeVertexNormals();let $e=new Ye(He,qe);$e.material.side=lt,Y.add($e)}for(let Y of[-1,1]){let $=Y*.33,ve=-.03,De=new Pe;F.add(De);let Be=(V,q,be,Ae,He,$e,je)=>Ce(De,$,ve,V,q,be,Ae,He,$e,je);{let V=new bt({color:"#49342e"}),q=new bt({color:"#765342"}),be=new bt({color:"#513b32"}),Ae=new bt({color:"#302629"});Be(.027,.033,0,0,V,.0015,"round"),Be(.0235,.029,0,0,q,.0023,"round"),Be(.019,.024,0,.001,be,.0031,"round"),Be(.014,.019,0,.002,Ae,.0039,"round"),Be(.007,.009,-.009,.011,he,.0047),Be(.0025,.003,.01,-.014,new bt({color:"#b08a6e"}),.0047)}let it=new Pe;F.add(it),Ce(it,$,ve,.024,.003,0,0,ye,.002),le.push({eye:De,lid:it});let ut=new Ye(new Et(.06,.0085,12,32,Math.PI*.36),ge("#51403a",{roughness:.85}));ut.rotation.z=Math.PI/2-Math.PI*.18,ut.position.y=-.06,ut.scale.z=.6,te(ne(ut,Y*.1),Y*.33,.19,X*.995);let qe=document.createElement("canvas");qe.width=qe.height=128;let Ke=qe.getContext("2d"),nt=Ke.createRadialGradient(64,64,4,64,64,62);nt.addColorStop(0,"rgba(231,122,105,0.36)"),nt.addColorStop(.5,"rgba(231,122,105,0.23)"),nt.addColorStop(1,"rgba(231,122,105,0)"),Ke.fillStyle=nt,Ke.fillRect(0,0,128,128);let S=new Ut(qe);S.colorSpace=rt;let B=new Ye(new dn(.087,.052),new bt({map:S,transparent:!0,depthWrite:!1}));te(B,Y*.58,-.22,X*1.002);let O=new Pe;O.position.set(Y*X*1,-.035,-.004),O.rotation.y=Y*.28,F.add(O),ie(O,new tt(1,16,12),s,[Y*.004,0,0],[0,0,0],[.016,.05,.04]),ie(O,new tt(1,12,10),ge("#e6b196"),[Y*.013,.002,.002],[0,0,0],[.005,.028,.02])}{let Y=new Mt;Y.moveTo(-.016,-.018),Y.quadraticCurveTo(-.019,-.018,-.017,-.013),Y.lineTo(-.003,.023),Y.quadraticCurveTo(0,.028,.003,.023),Y.lineTo(.017,-.013),Y.quadraticCurveTo(.019,-.018,.014,-.018),Y.closePath();let $=new $t(Y,{depth:.007,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12}),ve=new Ye($,ge("#dc925e"));te(ve,0,-.15,X*.997)}let Ne=(()=>{let Y=Math.PI*.6,$=new Ye(new Et(.046,.0055,8,24,Y),l);return $.rotation.z=Math.PI+(Math.PI-Y)/2,te(ne($,0),0,-.27,X*.994)})(),{mouths:Me,smileEyes:Ge,calmEyes:ze}=$o({originalMouth:Ne,P:ee,HR:X,face:F,mInk:c,mouthPitch:-.27,lashes:!1}),Ue=X*1.05,ke=(Y,$,ve)=>{let De=Math.min(1,Math.max(0,(ve-Y)/($-Y)));return De*De*(3-2*De)};function H(Y){let $=Math.abs(Y),ve=[[0,.285],[.65,.29],[1.05,.25],[1.28,.1],[1.52,.23],[1.76,.2],[2,-.03],[2.35,-.36],[2.75,-.5],[Math.PI,-.55]];for(let De=1;De<ve.length;De++)if($<=ve[De][0]){let[Be,it]=ve[De-1],[ut,qe]=ve[De];return it+(qe-it)*ke(Be,ut,$)}return-.55}function _e(Y){let $=Math.abs(Y),ve=1-ke(.8,1.28,$);return H(Y)+ve*(.035*Math.cos(3.4*Y-.7)+.024*Math.sin(7*Y-.5))}function oe(Y,$){let ve=($-_e(Y))/(Math.PI/2-_e(Y));return Math.sin(Math.PI*Math.max(0,Math.min(1,ve)))*(.009*Math.cos(5*Y+2.2*ve)+.005*Math.cos(9*Y+3*ve))}{let ve=[],De=[];for(let qe=0;qe<=96;qe++){let Ke=-Math.PI+2*Math.PI*qe/96,nt=_e(Ke);for(let S=0;S<=28;S++){let B=S/28,O=nt+(Math.PI/2-nt)*B,V=ke(.9,2.4,Math.abs(Ke)),q=Math.sin(Math.PI*B),be=X*(1+.014+.067*ke(0,.13,B)+oe(Ke,O)+q*(V*.055+.014*Math.cos(12*(Ke+.45*B)))),Ae=ee(Ke,O,be);ve.push(Ae.x,Ae.y,Ae.z)}}for(let qe=0;qe<96;qe++)for(let Ke=0;Ke<28;Ke++){let nt=qe*29+Ke,S=nt+28+1;De.push(nt,S,nt+1,S,S+1,nt+1)}let Be=new at;Be.setAttribute("position",new Xe(ve,3)),Be.setIndex(De),Be.computeVertexNormals();let it=[];for(let qe=0;qe<=96;qe++){let Ke=-Math.PI+2*Math.PI*qe/96;for(let nt=0;nt<=28;nt++){let S=nt/28,B=.25+.65*Math.sin(Math.PI*S)*(.5+.5*Math.cos(9*(Ke+.45*S))),O=new ot("#24232a").lerp(new ot("#393740"),B);it.push(O.r,O.g,O.b)}}Be.setAttribute("color",new Xe(it,3));let ut=new Ye(Be,new It({vertexColors:!0,roughness:.85,side:lt}));ut.castShadow=!0,ut.userData.noMerge=1,F.add(ut)}let j=11,W=()=>(j=j*16807%2147483647,j/2147483647),Se=[];function ce(Y,$,ve,De,Be){let it=new Ti(new A(...Y),new A(...$),new A(...ve)),ut=[],qe=[],Ke=32,nt=24;for(let O=0;O<=Ke;O++){let V=O/Ke,q=it.getPoint(V),be=it.getTangent(V).normalize(),Ae=new A(0,0,1).cross(be).normalize(),He=be.clone().cross(Ae).normalize(),$e=Math.pow(1-V,.85)*(.85+.35*Math.sin(Math.PI*V));for(let je=0;je<=nt;je++){let et=je/nt*Math.PI*2,Ze=q.clone().addScaledVector(Ae,Math.cos(et)*De*$e).addScaledVector(He,Math.sin(et)*Be*$e);ut.push(Ze.x,Ze.y,Ze.z)}}for(let O=0;O<Ke;O++)for(let V=0;V<nt;V++){let q=O*(nt+1)+V,be=q+nt+1;qe.push(q,q+1,be,be,q+1,be+1)}let S=new at;S.setAttribute("position",new Xe(ut,3)),S.setIndex(qe),S.computeVertexNormals();let B=new Ye(S,new It({color:"#24232a",roughness:.85,side:lt}));B.castShadow=!0,F.add(B),Se.push(B)}ce([-.075,.205,.025],[-.085,.251,.016],[-.127,.272,.005],.04,.03),ce([-.012,.224,.005],[-.024,.27,-.002],[-.065,.294,-.015],.038,.027);function T(Y,$){let ve=document.createElement("canvas");ve.width=ve.height=Y,$(ve.getContext("2d"),Y);let De=window.preTex("glow"+Y,ve);return De.colorSpace=rt,De}let E=Y=>T(256,($,ve)=>{let De=$.createRadialGradient(ve/2,ve/2,0,ve/2,ve/2,ve/2);for(let[Be,it]of Y)De.addColorStop(Be,it);$.fillStyle=De,$.fillRect(0,0,ve,ve)}),C=new Pe;C.position.y=.004,h.add(C);let L=Y=>new bt({map:Y,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1}),G=new Ye(new Si(.5,56),L(E([[0,"rgba(255,226,120,.95)"],[.4,"rgba(255,200,70,.6)"],[.75,"rgba(255,176,46,.22)"],[1,"rgba(255,170,40,0)"]])));G.rotation.x=-Math.PI/2;let Q=E([[0,"rgba(255,200,70,0)"],[.7,"rgba(255,200,70,0)"],[.86,"rgba(255,232,140,.95)"],[.94,"rgba(255,196,64,.5)"],[1,"rgba(255,190,50,0)"]]),pe=[0,1].map(Y=>{let $=new Ye(new Si(.5,56),L(Q.clone()));return $.material.map.needsUpdate=!0,$.rotation.x=-Math.PI/2,$.position.y=.002,$}),Ee=T(64,(Y,$)=>{let ve=Y.createRadialGradient($/2,$/2,0,$/2,$/2,$/2);ve.addColorStop(0,"rgba(255,255,255,1)"),ve.addColorStop(.25,"rgba(255,236,150,.9)"),ve.addColorStop(1,"rgba(255,200,60,0)"),Y.fillStyle=ve,Y.fillRect(0,0,$,$),Y.fillStyle="rgba(255,246,200,.95)";for(let[De,Be]of[[3,60],[60,3]])Y.beginPath(),Y.ellipse($/2,$/2,De/2,Be/2,0,0,7),Y.fill()}),xe=[];for(let Y=0;Y<8;Y++){let $=new Ki(new bi({map:Ee,transparent:!0,depthWrite:!1,toneMapped:!1}));$.userData={a:W()*6.283,r:.24+W()*.26,ph:W(),sp:.28+W()*.25,sz:.035+W()*.035},C.add($),xe.push($)}let Te=new Pe;h.add(Te);{let Y=document.createElement("canvas");Y.width=512,Y.height=256;let $=Y.getContext("2d");$.fillStyle="#ecc28a",$.fillRect(0,0,512,256);let ve=[[0,22,"#b8743d"],[22,18,"#f6e3bd"],[40,26,"#d08a4c"],[66,16,"#faecd0"],[82,26,"#c27a45"],[108,22,"#f6e0b6"],[130,26,"#d9935a"],[156,16,"#faecd0"],[172,26,"#bf7c47"],[198,20,"#f4dcae"],[218,38,"#b5703a"]];for(let[it,ut,qe]of ve){$.fillStyle=qe,$.beginPath(),$.moveTo(0,it);for(let Ke=0;Ke<=512;Ke+=32)$.lineTo(Ke,it+Math.sin(Ke/40+it)*2.5);$.lineTo(512,it+ut);for(let Ke=512;Ke>=0;Ke-=32)$.lineTo(Ke,it+ut+Math.sin(Ke/37+it)*2.5);$.closePath(),$.fill()}$.fillStyle="#c9503a",$.beginPath(),$.ellipse(330,150,40,17,0,0,7),$.fill(),$.strokeStyle="#f6e3bd",$.lineWidth=5,$.stroke();let De=window.preTex("orbit",Y);De.colorSpace=rt,De.anisotropy=4;let Be=new Ye(new tt(.068,32,20),new It({map:De,roughness:.55,emissive:"#5a3410",emissiveIntensity:.25}));Be.rotation.z=.05,Be.castShadow=!0,Te.add(Be),Te.userData.ball=Be}let Re=$u(h,Te),se=e?ju():null;se&&Te.userData.ball.add(se),e&&(C.visible=!1);function Oe(Y){se&&(se.visible=Y==="lantern")}let I=0,Z=0,re=0,ae=.44,Ie=.39,We=(Y,$)=>[Math.cos(Y)*ae,Ie+Math.sin($*1.8)*.025+Math.sin(Y*2)*.02,Math.sin(Y)*(ae-.15*re)-.2*re];function Je(Y,$,ve){Z=ve?Math.min(1,Z+Y*2):Math.max(0,Z-Y),I+=Y*(2.1+Z*4.2),Te.position.set(...We(I,$)),Te.userData.ball.rotation.y+=Y*2.2,Re.tick(I,$,We)}function Qe(Y){G.scale.setScalar(.9+.07*Math.sin(Y*2.4)),G.material.opacity=.85+.15*Math.sin(Y*2.4),pe.forEach(($,ve)=>{let De=(Y*.45+ve*.5)%1;$.scale.setScalar(.45+De*.95),$.material.opacity=Math.sin(Math.PI*Math.min(1,De*1.05))*.9});for(let $ of xe){let ve=$.userData,De=(Y*ve.sp+ve.ph)%1,Be=ve.a+Y*.5;$.position.set(Math.cos(Be)*ve.r,.03+De*.62,Math.sin(Be)*ve.r);let it=Math.sin(Math.PI*De);$.scale.setScalar(ve.sz*(.4+it)*(1+.25*Math.sin(Y*9+ve.ph*20))),$.material.opacity=it}}let we=[],U=new Pe;F.add(U),U.position.set(0,.022,-.008),U.rotation.x=-.17;{let Y=ea("#B7A273"),$=ge("#927A50",{roughness:.8}),ve=ge("#D6C294",{roughness:.82}),De=[ea("#927A50"),ea("#D6C294")],Be=X*1.1,it=1.27,ut=Be*Math.cos(it),qe=Be*Math.sin(it),Ke=new tt(Be,64,24,0,Math.PI*2,0,it);{let O=Ke.attributes.position;for(let V=0;V<O.count;V++){let q=O.getZ(V),be=O.getY(V);q>0&&O.setZ(V,q*(1+.05*Math.max(0,be/Be)))}Ke.computeVertexNormals()}{let O=Ke.attributes.position,V=Ke.index.array,q=[],be=Math.PI/2-it,Ae=He=>{let $e=O.getX(He),je=O.getY(He),et=O.getZ(He),Ze=Math.abs(Math.atan2($e,et)),yt=Math.asin(Math.max(-1,Math.min(1,je/Be))),Wt=(yt-be)/.36;return Wt<1&&Math.PI-Ze<.44*Math.sqrt(Math.max(0,1-Wt*Wt))};for(let He=0;He<V.length;He+=3)Ae(V[He])&&Ae(V[He+1])&&Ae(V[He+2])||q.push(V[He],V[He+1],V[He+2]);Ke.setIndex(q)}let nt=new Ye(Ke,Y);nt.castShadow=!0,U.add(nt);let S=(O,V,q=Be)=>{let be=ee(O,V,q);return be.z>0&&(be.z*=1+.05*Math.max(0,be.y/Be)),be};for(let O=0;O<6;O++){let V=Math.PI/6+O*Math.PI/3,q=[];for(let be=0;be<=14;be++)q.push(S(V,Math.PI/2-it+(it-.05)*be/14,Be*1.004));ie(U,new ft(new pt(q),24,.0026,5,!1),$)}for(let O=0;O<6;O++)K(U,new Ye(new Si(.008,14),ve),O*Math.PI/3,1,Be*1.006,S);ie(U,new tt(1,16,10),Y,[0,Be,0],[0,0,0],[.022,.012,.022]);{let q=new Mt,be=40,Ae=Math.sqrt(Math.max(0,(qe*qe-.235*.235)/(1-.235*.235/(.41*.41)))),He=Math.sqrt(Math.max(0,qe*qe-Ae*Ae)),$e=Math.asin(Math.min(1,Ae/.41));for(let St=0;St<=be;St++){let xt=$e+(Math.PI-2*$e)*St/be,st=.235*Math.cos(xt),Kn=.41*Math.sin(xt);St?q.lineTo(st,Kn):q.moveTo(st,Kn)}let je=Math.atan2(Ae,-He),et=Math.atan2(Ae,He);for(let St=1;St<be;St++){let xt=je+(et-je)*St/be;q.lineTo(qe*.985*Math.cos(xt),qe*.985*Math.sin(xt))}q.closePath();let Ze=new $t(q,{depth:.012,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:8,steps:1});Ze.rotateX(Math.PI/2);let yt=Ze.attributes.position,Wt=Ze.attributes.uv;for(let St=0;St<yt.count;St++){let xt=yt.getX(St),st=yt.getZ(St),Kn=Math.max(0,Math.hypot(xt,st)-qe*.97);yt.setY(St,yt.getY(St)-.2*Kn-1.2*xt*xt*Math.min(1,Kn/.1)),Wt.setXY(St,xt*.68+.5,st*1.02)}Ze.computeVertexNormals();let Dt=new Ye(Ze,De);Dt.position.y=ut+.004,Dt.castShadow=!0,U.add(Dt)}{let O=[];for(let V=0;V<=10;V++)O.push(S(Math.PI-.42+.84*V/10,Math.PI/2-it+.045,Be*1));ie(U,new ft(new pt(O),20,.011,6,!1),$)}let B=T(128,(O,V)=>{O.clearRect(0,0,V,V),O.fillStyle="#ffffff",O.font="900 96px Arial Black, Arial, sans-serif",O.textAlign="center",O.textBaseline="middle",O.fillText("W",V/2,V/2+5)});K(U,new Ye(new dn(.095,.095),new It({map:B,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2})),0,.6,Be*1.012,S)}function K(Y,$,ve,De,Be,it){let ut=it(ve,De,Be),qe=ut.clone().normalize();return $.position.copy(ut),$.quaternion.setFromUnitVectors(new A(0,0,1),qe),Y.add($),$}let me=new Pe;F.add(me);{let ve=function(ut,qe,Ke){let nt=new Mt,S=ut/2,B=ut/2*.82;return nt.moveTo(-S+Ke,qe/2),nt.lineTo(S-Ke,qe/2),nt.quadraticCurveTo(S,qe/2,S,qe/2-Ke),nt.lineTo(B,-qe/2+Ke*1.4),nt.quadraticCurveTo(B*.9,-qe/2,B-Ke*1.6,-qe/2),nt.lineTo(-B+Ke*1.6,-qe/2),nt.quadraticCurveTo(-B*.9,-qe/2,-B,-qe/2+Ke*1.4),nt.lineTo(-S,qe/2-Ke),nt.quadraticCurveTo(-S,qe/2,-S+Ke,qe/2),nt},Y=ge("#14151b",{roughness:.35}),$=new It({color:"#1b2233",roughness:.06,metalness:.55}),De=.112,Be=.074;for(let ut of[-1,1]){let qe=new Pe;qe.rotation.order="YXZ",qe.rotation.set(.04,ut*.34,0),me.add(qe);let Ke=new Ye(new $t(ve(De+.018,Be+.016,.018),{depth:.008,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2}),Y);Ke.position.z=X*1.035,Ke.castShadow=!0,qe.add(Ke);let nt=new Ye(new $t(ve(De,Be,.014),{depth:.004,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2}),$);nt.position.z=X*1.035+.008,qe.add(nt);let S=new Ye(new dn(.014,.07),new bt({color:"#ffffff",transparent:!0,opacity:.45}));S.rotation.z=-.6,S.position.set(-.018,.006,X*1.035+.0145),qe.add(S);let B=S.clone();B.scale.set(.45,.6,1),B.position.x=.004,qe.add(B);let O=new pt([ee(ut*.59,.07,X*1.04),ee(ut*.9,.09,X*1.03),ee(ut*1.2,.09,X*1.012),ee(ut*1.42,.07,X*.99)]);ie(me,new ft(O,20,.0075,8,!1),Y)}let it=new pt([ee(-.105,.05,X*1.045),ee(0,.075,X*1.05),ee(.105,.05,X*1.045)]);ie(me,new ft(it,12,.0075,8,!1),Y)}let Ve=n?Xo():e?Ku():t?na(i):U;U.visible=!n&&!e&&!t,(n||e||t)&&F.add(Ve);for(let Y of Se)Y.visible=!1;me.visible=!1;let Fe=[...new Set(Object.values(Me)),...Ge,...ze,...le.flatMap(Y=>[Y.eye,Y.lid])];for(let Y of Fe)Y.userData.keep=1,Y.traverse($=>{$.userData.noMerge=1,$.userData.keep=1});let ct="\u539F\u7248",Pt=jo(Y=>{ct=Y;for(let $ of ze)$.visible=Y==="\u9589\u773C";for(let $ of new Set(Object.values(Me)))$.visible=$===Me[Y];for(let $ of Ge)$.visible=Y==="\u5FAE\u7B11"||Y==="\u958B\u5FC3\u5927\u7B11"}),Tt=0,vt=2;Jo([N,v],[M,P]);let zt=Zo(h,{mayor:!0},1);zt.react=Pt.react,zt.setJupiterStyle=Oe,Oe(e?"lantern":"classic"),zt.anim=(Y,$)=>{Tt+=Y,Qe(Tt);let ve=$.walk,De=$.wave,Be=ve?Math.sin($.ph)*($.stride??1):0;re=ht.damp(re,$.dogPlay?1:0,10,Y),Je(Y,Tt,De),Ve.userData.animate?.(Tt,ve),M.rotation.x=Be*.5,P.rotation.x=-Be*.5,u.position.y=ve?(1-Math.cos($.ph*2))*.007:Math.sin(Tt*2)*.003,u.rotation.z=ve?Math.sin($.ph)*.022:Math.sin(Tt*1.2)*.004,N.rotation.x=-Be*.5,N.rotation.z=.18,v.rotation.x=De?-.5:Be*.5,v.rotation.z=De?-2.2+Math.sin(Tt*9)*.3:-.18,b.rotation.z=De?Math.sin(Tt*4.5)*.05:ve?-Math.sin($.ph)*.012:Math.sin(Tt*.8)*.009,b.rotation.y=ve||De?0:Math.sin(Tt*.6)*.12,vt-=Y;let it=vt<0;vt<-.12&&(vt=2.5+Math.random()*2.5);let ut=ct==="\u5FAE\u7B11"||ct==="\u958B\u5FC3\u5927\u7B11"||ct==="\u9589\u773C";for(let{eye:qe,lid:Ke}of le)qe.visible=!ut&&!it,Ke.visible=!ut&&it},Ko(zt,{body:u,head:b,arms:[N,v],legs:[M,P],skin:s,avery:!1,expressions:Pt,face:F,headwear:Ve,radius:X});let Ln=zt.anim;return zt.fit=()=>{for(let Y of _)Y()},zt}function df(n,e,t){return new $t(n,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:2,curveSegments:8})}var ia;function hx(){if(ia)return ia;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.fillStyle="#bc3443",e.fillRect(0,0,128,128);for(let i=8;i<128;i+=29)e.fillStyle="rgba(107,27,43,.52)",e.fillRect(i,0,11,128),e.fillRect(0,i,128,11),e.fillStyle="rgba(252,172,165,.68)",e.fillRect(i+14,0,2,128),e.fillRect(0,i+14,128,2);let t=new Ut(n);return t.colorSpace=rt,ia=ge("#ffffff",{map:t,roughness:.82}),ia}function ff(n){let e=df(n,.13,.05),t=e.attributes.position,i=e.attributes.uv;for(let s=0;s<t.count;s++)i.setXY(s,(t.getX(s)+1.28)/2.56,(t.getY(s)+.82)/1.54);return e}function ux(){let n=new Mt;return n.moveTo(-.17,.16),n.bezierCurveTo(-.56,.45,-.37,.86,0,.85),n.bezierCurveTo(.37,.86,.56,.45,.17,.16),n.bezierCurveTo(.39,.14,.65,.25,.66,.02),n.quadraticCurveTo(.66,-.13,.33,-.19),n.quadraticCurveTo(.29,-.24,.44,-.52),n.bezierCurveTo(.55,-.8,.24,-.92,.1,-.68),n.lineTo(0,-.5),n.lineTo(-.1,-.68),n.bezierCurveTo(-.24,-.92,-.55,-.8,-.44,-.52),n.quadraticCurveTo(-.29,-.24,-.33,-.19),n.quadraticCurveTo(-.66,-.13,-.66,.02),n.bezierCurveTo(-.65,.25,-.39,.14,-.17,.16),n}function pf(){let n=new Pe;n.name="Avery \u8591\u9905\u4EBA\u8774\u8776\u7D50\u9AEE\u593E",n.scale.setScalar(.058);let e=hx(),t=ge("#b97945",{roughness:.79}),i=ge("#fff0db",{roughness:.82}),s=ge("#d58da9",{roughness:.73}),r=new tt(1,12,8);for(let c of[-1,1]){let l=new Mt;l.moveTo(0,0),l.bezierCurveTo(c*.4,.22,c*.78,.63,c*1.13,.6),l.quadraticCurveTo(c*1.35,.23,c*1.11,-.22),l.quadraticCurveTo(c*.68,-.31,0,0),ie(n,ff(l),e,[0,0,.16]);let h=new Mt;h.moveTo(c*.2,.04),h.quadraticCurveTo(c*.72,-.15,c*1,-.62),h.lineTo(c*.7,-.55),h.lineTo(c*.57,-.76),h.quadraticCurveTo(c*.43,-.28,0,-.13),h.closePath(),ie(n,ff(h),e,[0,0,.09])}let o=new Pe;n.add(o),o.position.set(.01,-.02,.29),o.rotation.z=.1,o.scale.setScalar(.86),ie(o,df(ux(),.13,.045),t);let a=(c,l,h,u)=>ie(o,r,u,[c,l,.166],[0,0,0],[h,h,h*.43]);a(-.13,.55,.048,i),a(.13,.55,.048,i),a(0,-.07,.06,s),a(0,-.25,.053,i);for(let c of[[[-.14,.39],[0,.32],[.14,.39]],[[-.53,.09],[-.48,.025],[-.51,-.064]],[[.53,.09],[.48,.025],[.51,-.064]],[[-.4,-.59],[-.31,-.64],[-.22,-.62]],[[.4,-.59],[.31,-.64],[.22,-.62]]]){let l=new pt(c.map(([h,u])=>new A(h,u,.166)));ie(o,new ft(l,9,.024,6),i)}return n}var Mn={shirt:"#bf8eaf",rib:"#aa759c",skirt:"#754461",check:"#54354f",line:"#d19cbd",green:"#495a55",lace:"#dcaede"},fl=new Map;function dl(n,e,t,i,s){n.save(),n.translate(e,t),n.strokeStyle=s,n.lineWidth=Math.max(1.3,i*.17),n.lineCap="round",n.beginPath();for(let r=0;r<6;r++)n.moveTo(0,0),n.lineTo(0,-i),n.moveTo(-i*.26,-i*.71),n.lineTo(0,-i*.47),n.lineTo(i*.26,-i*.71),n.rotate(Math.PI/3);n.stroke(),n.restore()}function fx(n){n.fillStyle="#8a5d40",n.fillRect(-7,125,14,18);for(let[e,t,i]of[[92,56,"#536e48"],[70,45,"#617b50"],[48,34,"#708957"]])n.fillStyle=i,n.beginPath(),n.moveTo(0,e),n.quadraticCurveTo(t*.4,e+25,t,e+37),n.quadraticCurveTo(t*.76,e+48,0,e+44),n.quadraticCurveTo(-t*.76,e+48,-t,e+37),n.quadraticCurveTo(-t*.4,e+25,0,e),n.fill(),n.strokeStyle="#f0d4a6",n.lineWidth=2.8,n.setLineDash([2,3]),n.beginPath(),n.moveTo(-t*.66,e+36),n.quadraticCurveTo(0,e+42,t*.63,e+24),n.stroke(),n.setLineDash([]);n.fillStyle="#f2c76e",n.beginPath();for(let e=0;e<10;e++){let t=e*Math.PI/5-Math.PI/2,i=e%2?5.4:11;e===0?n.moveTo(i*Math.cos(t),44+i*Math.sin(t)):n.lineTo(i*Math.cos(t),44+i*Math.sin(t))}n.closePath(),n.fill();for(let[e,t,i]of[[-13,74,"#eaa3af"],[16,91,"#f1c773"],[-23,108,"#dd859b"],[26,124,"#edb6c5"],[-5,130,"#f1c773"]])n.fillStyle=i,n.beginPath(),n.arc(e,t,4.2,0,Math.PI*2),n.fill()}function pl(n,e){if(!fl.has(n)){let t=document.createElement("canvas");t.width=512,t.height=256,e(t.getContext("2d"));let i=new Ut(t);i.colorSpace=rt,i.wrapS=tn,i.anisotropy=4,fl.set(n,i)}return ge("#ffffff",{map:fl.get(n),roughness:.89,side:lt})}function dx(){return pl("shirt",n=>{n.fillStyle=Mn.shirt,n.fillRect(0,0,512,256),n.fillStyle=Mn.rib,n.fillRect(0,0,512,21),n.fillRect(0,232,512,24);for(let e=2;e<512;e+=6){n.fillStyle="rgba(96,51,67,.08)",n.fillRect(e,0,1,256),n.strokeStyle="rgba(255,239,232,.15)",n.lineWidth=1,n.beginPath();for(let t=24;t<230;t+=7)n.moveTo(e-1,t),n.lineTo(e+1,t+4),n.lineTo(e+3,t);n.stroke()}for(let e of[0,512])n.save(),n.translate(e,28),n.scale(.82,1.12),dl(n,-51,59,13,"#fff1dc"),dl(n,51,59,13,"#fff1dc"),fx(n),n.restore()})}function px(){return pl("skirt",n=>{n.fillStyle=Mn.skirt,n.fillRect(0,0,512,256);for(let e=0;e<512;e+=64)n.fillStyle=Mn.check,n.fillRect(e,0,24,256),n.fillStyle=Mn.green,n.globalAlpha=.76,n.fillRect(e+28,0,9,256),n.globalAlpha=1,n.fillStyle=Mn.line,n.fillRect(e+12,0,2,256),n.fillRect(e+48,0,2,256);for(let e=5;e<256;e+=51)n.globalAlpha=.43,n.fillStyle=Mn.check,n.fillRect(0,e,512,23),n.fillStyle=Mn.green,n.fillRect(0,e+25,512,10),n.globalAlpha=.85,n.fillStyle=Mn.line,n.fillRect(0,e+43,512,2),n.fillRect(0,e+48,512,1);n.globalAlpha=1;for(let e=0;e<256;e+=3)n.fillStyle="rgba(250,231,222,.045)",n.fillRect(0,e,512,1)})}function mx(){let n=[],e=[],t=[],s=[[.128,.392,0],[.14,.359,.006],[.154,.325,.011],[.17,.278,.016],[.18,.231,.02],[.182,.21,.021],[.17,.208,.012]],r=[0,.3,.63,.92,1,.57,.15,0];for(let[a,[c,l,h]]of s.entries())for(let u=0;u<=96;u++){let f=u/96*2*Math.PI,d=c+h*r[u%8];if(n.push(d*Math.sin(f),l+.004*r[u%8]*h/.021,.81*d*Math.cos(f)),e.push(u/96,(l-.208)/.184),a===0||u===96)continue;let g=(a-1)*97+u,x=g+96+1;t.push(g,x,g+1,x,x+1,g+1)}let o=new at;return o.setAttribute("position",new Xe(n,3)),o.setAttribute("uv",new Xe(e,2)),o.setIndex(t),o.computeVertexNormals(),o}function mf(){let n=dx(),e=ge(Mn.rib,{roughness:.88}),t=ge(Mn.shirt,{roughness:.88}),i=ge("#a9754d",{roughness:.74}),s=ge("#b98457",{roughness:.7}),r=ge("#60422f",{roughness:.82}),o=ge(Mn.lace,{roughness:.86}),a=pl("boot-snowflake",c=>{c.scale(2,1),dl(c,128,128,105,Mn.lace)});return a.transparent=!0,a.depthWrite=!1,{torso(c,l){ie(c,l([[0,.375],[.134,.375],[.142,.389],[.139,.421],[.127,.472],[.111,.503],[.064,.523],[.048,.524],[0,.523]]),n,[0,0,0],[0,0,0],[1,1,.8]).name="Avery Christmas shirt",ie(c,new Et(.053,.006,8,36),e,[0,.521,0],[Math.PI/2,0,0],[1,.8,1]);let h=ie(c,mx(),px());return h.name="Avery Christmas plaid skirt",h},sleeve(c,l){ie(c,l([[0,-.089],[.047,-.089],[.052,-.08],[.053,-.027],[.047,.013],[.032,.034],[0,.04]],22),t,[0,0,0],[0,0,0],[1,1,1.04]),ie(c,new Et(.047,.006,8,22),e,[0,-.083,0],[Math.PI/2,0,0],[1,1.04,1])},boots(c,l){ie(c,new Lt(.111,.021,.147,3,.009),r,[0,-.249,.024]).name="Avery Christmas boots",ie(c,new Lt(.106,.052,.139,4,.025),i,[0,-.224,.024]),ie(c,new Lt(.097,.043,.075,4,.02),s,[0,-.222,.06]),ie(c,new Lt(.087,.088,.088,4,.022),i,[0,-.176,-.004]),ie(c,new Et(.041,.004,8,24),i,[0,-.151,-.005],[Math.PI/2,0,0]);for(let[h,u]of[[-.16,.043],[-.172,.044],[-.184,.047],[-.196,.054]])for(let f of[-1,1]){let d=new oi(new A(-.023,-.004*f,0),new A(.023,.004*f,0));ie(c,new ft(d,1,.0024,6),o,[0,h,u+f*7e-4])}for(let h of[-1,1]){let u=new pt([[0,0,0],[.014,.007,0],[.026,.008,-.003],[.021,-.003,-.003],[0,0,0]].map(([f,d,g])=>new A(h*f,d,g)));ie(c,new ft(u,10,.0025,6),o,[0,-.156,.053])}ie(c,new dn(.024,.024),a,[l*.04,-.179,.036],[0,l*.68,0])}}}var Cr=ge("#fff4e7",{roughness:.86}),yf=ge("#a994cb",{roughness:.86}),gx=ge("#dd9aaf",{roughness:.72}),yx=ge("#aa737e",{roughness:.86}),gf=ge("#edb1c1",{roughness:.58}),xx=ge("#c7b5e6",{roughness:.89}),_x=ge("#fde5e5",{roughness:.7}),xf=ge("#ecc382",{roughness:.55,metalness:.12}),Ex=ge("#fff0e9",{roughness:.91}),vx=ge("#d997aa",{roughness:.94}),Ci=new tt(1,16,10),sa;function Mx(n,e,t,i){n.fillStyle="#faf0ee";for(let s=0;s<5;s++){let r=s*Math.PI*2/5;n.beginPath(),n.ellipse(e+Math.cos(r)*i*.51,t+Math.sin(r)*i*.51,i*.45,i*.29,r,0,Math.PI*2),n.fill()}n.fillStyle="#e7ba78",n.beginPath(),n.arc(e,t,i*.25,0,Math.PI*2),n.fill()}function bx(){if(sa)return sa;let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d");e.fillStyle="#c7b5e6",e.fillRect(0,0,512,256);for(let i=0;i<512;i+=4)e.fillStyle=i%16===0?"rgba(255,255,255,.12)":"rgba(112,80,153,.05)",e.fillRect(i,0,1,256);for(let i=0;i<256;i+=5)e.fillStyle="rgba(253,242,255,.10)",e.fillRect(0,i,512,1);e.fillStyle="#f1e5f4",e.fillRect(0,238,512,18),e.strokeStyle="#9e83bd",e.lineWidth=1.2,e.beginPath(),e.moveTo(0,240),e.lineTo(512,240),e.stroke();for(let i=0;i<=512;i+=16)e.fillStyle="#d0badb",e.beginPath(),e.arc(i,254,2,0,Math.PI*2),e.fill();for(let[i,s,r]of[[14,208,8],[40,190,6],[68,217,7],[103,194,8],[130,216,6],[160,193,7],[186,216,7],[220,192,6],[244,218,8],[276,192,6],[309,215,8],[340,193,7],[368,216,6],[396,192,8],[424,215,7],[453,193,6],[485,215,8]])Mx(e,i,s,r);let t=window.preTex("dress",n);return t.colorSpace=rt,t.wrapS=tn,t.anisotropy=4,sa=ge("#ffffff",{map:t,roughness:.9,side:lt}),sa}function _f(n,e){let i=e([[0,.219],[.165,.219],[.183,.228],[.185,.243],[.168,.286],[.149,.333],[.124,.369],[.118,.386],[.126,.413],[.118,.455],[.107,.49],[.072,.515],[.054,.525],[0,.525]],90),s=i.attributes.position,r=i.attributes.uv;for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getY(a),h=s.getZ(a),u=Math.atan2(c,h),f=1-ht.smoothstep(l,.228,.378),d=1+f*(.047*Math.cos(10*u)+.011*Math.sin(20*u));s.setXYZ(a,c*d,l+f*.003*Math.cos(10*u),h*.81*d),r.setY(a,(l-.219)/(.525-.219))}i.computeVertexNormals();let o=ie(n,i,bx());o.name="Avery daily lavender dress";for(let a of[-1,1])ie(o,Ci,Cr,[a*.032,.491,.077],[.13,a*.26,a*.28],[.035,.014,.017]);for(let[a,c]of[[.453,.098],[.429,.105]])ie(o,Ci,xf,[0,a,c],[0,0,0],[.006,.006,.003]);return o}function Ef(n){ie(n,Ci,xx,[0,-.008,0],[0,0,0],[.045,.046,.046]).userData={averySleeve:!0,noMerge:1,keep:1},ie(n,new Et(.037,.005,7,20),yf,[0,-.043,0],[Math.PI/2,0,0]).userData={averySleeve:!0,noMerge:1,keep:1}}function vf(n,e){ie(n,new Bt(.045,.044,.069,20),Cr,[0,-.181,0]),ie(n,new Et(.045,.005,8,24),Cr,[0,-.153,0],[Math.PI/2,0,0]);for(let a=0;a<12;a++){let c=Math.PI*2*a/12;ie(n,Ci,Cr,[.043*Math.cos(c),-.15,.043*Math.sin(c)],[0,0,0],[.006,.006,.006])}let t=new Lt(.111,.111,.139,4,.035);t.scale(1,.19,1);let i=ie(n,t,yx,[0,-.249,.026]);i.name="Avery daily Mary Janes";let s=new Lt(.106,.106,.131,4,.032);s.scale(1,.46,1),ie(n,s,gf,[0,-.227,.026]),ie(n,Ci,gf,[0,-.216,-.018],[0,0,0],[.047,.025,.03]);let r=new pt([[-.046,-.214,.031],[-.038,-.197,.037],[0,-.187,.051],[.038,-.197,.037],[.046,-.214,.031]].map(([a,c,l])=>new A(a,c+.195,l)));ie(n,new ft(r,14,.0065,8),gx,[0,-.195,0]);for(let a=-3;a<=3;a++){let c=a*.009;ie(n,Ci,_x,[c,-.203-36e-5*a*a,.066-.00105*a*a],[0,0,0],[.0025,.0011,.0011])}let o=new Pe;o.position.set(e*.044,-.196,.039),o.rotation.y=e*.63,n.add(o);for(let a=0;a<5;a++){let c=a*Math.PI*2/5;ie(o,Ci,Cr,[Math.cos(c)*.007,Math.sin(c)*.007,0],[0,0,c],[.006,.004,.0028])}ie(o,Ci,xf,[0,0,.0025],[0,0,0],[.004,.004,.0026])}function Tx(){let n=new Mt;n.moveTo(-.02,0),n.bezierCurveTo(-.04,.039,-.054,.108,-.049,.158),n.bezierCurveTo(-.046,.199,-.025,.238,-.004,.241),n.bezierCurveTo(.022,.248,.046,.219,.052,.178),n.bezierCurveTo(.063,.112,.045,.063,.023,.004),n.quadraticCurveTo(0,-.009,-.02,0);let e=n.getSpacedPoints(36).slice(0,-1),t=[[0,-.03],[.62,-.03],[.91,-.018],[1,-.004],[.95,.012],[.78,.017],[.65,.011],[.38,.002],[0,-.002]],i=[],s=[],r=new at,o=e.length;for(let[c,[l,h]]of t.entries())for(let[u,f]of e.entries()){let d=f.x*l,g=.119+(f.y-.119)*l;if(i.push(d,g,h-.46*g*g+.09*d),c===0)continue;let x=(c-1)*o+u,m=(c-1)*o+(u+1)%o;s.push(x,x+o,m,m,x+o,m+o)}let a=5*o*6;return r.addGroup(0,a,0),r.addGroup(a,s.length-a,1),r.setAttribute("position",new Xe(i,3)),r.setIndex(s),r.computeVertexNormals(),r}function Mf(n){let e=new Pe;e.name="Avery daily rabbit ears",e.position.set(0,.002,.057),e.rotation.x=.05;let t=n*1.1;ie(e,new Et(t,.012,9,44,Math.PI*.96),yf,[0,0,0],[0,0,Math.PI*.02]);let i=Tx(),s=[];for(let r of[-1,1]){let o=new Pe;o.position.set(r*.084,Math.sqrt(t*t-.084**2)-.004,0),o.rotation.set(0,r*.1,-r*(r>0?.23:.16)),o.scale.setScalar(r>0?.93:1),ie(o,i,[Ex,vx]),e.add(o),s.push(o)}return{band:e,ears:s}}function Sx(n,e){let t=document.createElement("canvas");return t.width=t.height=n,e(t.getContext("2d"),n),new Ut(t)}var ml=new Map;function wx(n){if(ml.has(n))return ml.get(n);let e=n==="linen",t=n==="sleeve",i=Sx(96,(r,o)=>{r.fillStyle=e?"#e8e8e8":"#c2c2c2",r.fillRect(0,0,o,o);for(let a=0;a<o;a+=8)for(let c=0;c<o;c+=8){r.fillStyle=e?"#d1d1d1":"#909090";let l=(c+(a%16?4:0))%o;r.fillRect(l,a,4,5),r.fillStyle=e?"#fff":"#ddd",r.fillRect(l,a,4,2)}});i.wrapS=i.wrapT=tn,i.anisotropy=4,i.repeat.set(e?4:t?5:10,e?4:t?2:3);let s=new It({color:e?"#fff0d5":"#a34c59",map:i,bumpMap:i,bumpScale:e?65e-5:.0014,roughness:.95});return ml.set(n,s),s}var Rx=new tt(1,14,10),kn=ge("#e9a94e",{roughness:.42,metalness:.28}),Sf=ge("#a62527",{roughness:.8}),Pr=ge("#fff2d9",{roughness:1}),bf=ge("#f4c5a5",{roughness:.92}),Tf=ge("#80543b"),gl=ge("#39231c"),sn=(n,e,t,i)=>ie(n,Rx,e,t,[0,0,0],i),Pi=(n,e,t,i,s=Math.max(12,e.length*2))=>ie(n,new ft(new pt(e.map(r=>new A(...r))),s,t,6,!1),i);function Ax(){let n=new Pe;sn(n,Pr,[0,.032,0],[.049,.05,.036]),sn(n,Pr,[0,.089,.005],[.064,.061,.048]),sn(n,bf,[0,.085,.045],[.045,.042,.017]);for(let e of[-1,1]){let t=sn(n,bf,[e*.057,.083,.01],[.025,.013,.018]);t.rotation.z=e*-.35,sn(n,Pr,[e*.051,.111,.024],[.021,.024,.022]),sn(n,gl,[e*.016,.087,.059],[.0048,.0065,.003]),sn(n,Pr,[e*.017-.001,.089,.062],[.0018,.0018,.001]),sn(n,ge("#df8e82"),[e*.027,.079,.056],[.007,.004,.0025]),sn(n,Tf,[e*.025,-.01,.012],[.014,.012,.015]),sn(n,Tf,[e*.045,.025,.016],[.014,.016,.011]);let i=[];for(let s=0;s<=21;s++){let r=s/21,o=.35+r*Math.PI*1.68,a=.022*(1-.78*r);i.push([e*(.049+a*Math.cos(o)),.12+a*Math.sin(o),.019+r*.01])}Pi(n,i,.008,kn)}for(let[e,t,i]of[[-.03,.13,.038],[-.01,.143,.029],[.012,.144,.029],[.033,.131,.038]])sn(n,Pr,[e,t,i],[.018,.018,.016]);sn(n,Sf,[0,.028,.015],[.046,.032,.03]),Pi(n,[[0,.005,.041],[0,.041,.046],[0,.054,.039]],.0018,kn);for(let e of[.023,.039]){sn(n,kn,[0,e,.046],[.0055,.003,.0026]);for(let t of[-1,1]){let i=sn(n,kn,[t*.009,e,.045],[.006,.0028,.002]);i.rotation.z=.35*t}}return sn(n,gl,[0,.077,.061],[.0032,.0023,.002]),Pi(n,[[-.008,.072,.06],[-.004,.07,.061],[0,.075,.062],[.004,.07,.061],[.008,.072,.06]],.0014,gl),n}function wf(){let n=new Pe;n.name="\u7D05\u8863\u96D9\u7F8A\u9AEE\u7B8D";let e=s=>new A(.245*Math.cos(s),.038+.218*Math.sin(s),.074+.012*Math.sin(s)),t=Array.from({length:37},(s,r)=>e(-.2+r*(Math.PI+.4)/36).toArray());Pi(n,t,.015,wx("sleeve"));let i=[];for(let s of[-1,1]){let r=e(s<0?2.17:.97),o=new Pe;o.position.copy(r),o.userData.keep=1,n.add(o);let a=[];for(let u=0;u<=28;u++){let f=u/28,d=f*7*Math.PI;a.push([.011*Math.cos(d)+s*.027*f,.054*f,.011*Math.sin(d)])}Pi(o,a,.0031,kn);let c=Ax();c.position.set(s*.028,.071,0),o.add(c);let l=e(s<0?2.87:.27),h=ie(n,new Bt(.016,.016,.005,14),kn,[l.x,l.y-.014,l.z+.018],[Math.PI/2,0,0]);ie(h,new Lt(.009,.009,.001,1,3e-4),Sf,[0,.003,0],[Math.PI/2,0,0]),i.push({pivot:o,s})}return n.userData.animate=(s,r)=>{i.forEach(({pivot:o,s:a})=>{o.rotation.z=-a*.19+Math.sin(s*(r?9:3.4)+a*.8)*(r?.14:.038),o.rotation.x=Math.sin(s*4+a)*.047})},n}function Rf({suspension:n=!0}={}){let e=new Pe;e.name="\u6728\u661F\u4E0B\u7684\u5C0F\u7D05\u71C8\u7C60",e.position.y=-.066;let t=new Pe;e.add(t);let i=ge("#e84229",{roughness:.62,emissive:"#9c2412",emissiveIntensity:.32});n&&Pi(e,[[0,0,0],[0,-.011,0],[0,-.025,0]],.0021,kn),t.position.y=-.024,sn(t,i,[0,-.028,0],[.029,.025,.029]);for(let s of[-.008,-.048])ie(t,new Bt(.015,.015,.006,16),kn,[0,s,0]);for(let s=0;s<8;s++){let r=s*Math.PI/4,o=[];for(let a=0;a<=10;a++){let c=.21*Math.PI+a*.58*Math.PI/10,l=.0295*Math.sin(c);o.push([l*Math.cos(r),-.028+.025*Math.cos(c),l*Math.sin(r)])}Pi(t,o,.00135,kn)}sn(t,kn,[0,-.054,0],[.006,.005,.006]);for(let s=0;s<5;s++){let r=s/5*Math.PI*2;Pi(t,[[.003*Math.cos(r),-.055,.003*Math.sin(r)],[.005*Math.cos(r),-.067,.005*Math.sin(r)]],.0012,kn)}return e}var is={shirt:"#d68e9c",rib:"#ba7284",skirt:"#a34c59",check:"#a34c59",line:"#f1cc77",green:"#a34c59",lace:"#a34c59"},yl=new Map;function xl(n,e,t,i,s){n.fillStyle=s,n.beginPath();for(let r=0;r<10;r++){let o=r*Math.PI/5-Math.PI/2,a=r%2?i*.43:i,c=e+Math.cos(o)*a,l=t+Math.sin(o)*a;r?n.lineTo(c,l):n.moveTo(c,l)}n.closePath(),n.fill()}function ra(n,e,t,i,s){n.strokeStyle=s,n.lineWidth=1.5;for(let r=0;r<12;r++){let o=r*Math.PI/6;n.beginPath(),n.moveTo(e+Math.cos(o)*i*.25,t+Math.sin(o)*i*.25),n.lineTo(e+Math.cos(o)*i,t+Math.sin(o)*i),n.stroke()}}function Cx(n){ra(n,0,88,33,"#f8d486"),xl(n,-36,135,8,"#f8d486"),xl(n,31,44,7,"#f8d486")}function _l(n,e){if(!yl.has(n)){let t=document.createElement("canvas");t.width=512,t.height=256,e(t.getContext("2d"));let i=new Ut(t);i.colorSpace=rt,i.wrapS=tn,i.anisotropy=4,yl.set(n,i)}return ge("#ffffff",{map:yl.get(n),roughness:.89,side:lt})}function Px(){return _l("shirt",n=>{n.fillStyle=is.shirt,n.fillRect(0,0,512,256),n.fillStyle=is.rib,n.fillRect(0,0,512,21),n.fillRect(0,232,512,24);for(let e=2;e<512;e+=6){n.fillStyle="rgba(96,51,67,.08)",n.fillRect(e,0,1,256),n.strokeStyle="rgba(255,239,232,.15)",n.lineWidth=1,n.beginPath();for(let t=24;t<230;t+=7)n.moveTo(e-1,t),n.lineTo(e+1,t+4),n.lineTo(e+3,t);n.stroke()}for(let e of[0,512])n.save(),n.translate(e,28),n.scale(.82,1.12),ra(n,-51,59,13,"#fff1dc"),ra(n,51,59,13,"#fff1dc"),Cx(n),n.restore()})}function Ix(){return _l("skirt",n=>{n.fillStyle=is.skirt,n.fillRect(0,0,512,256);for(let e=24;e<512;e+=70)for(let t=30;t<235;t+=62)xl(n,e+(t%2?12:0),t,7,"#f2cf80");n.fillStyle="#e9bc67",n.fillRect(0,0,512,8);for(let e=0;e<256;e+=3)n.fillStyle="rgba(250,231,222,.045)",n.fillRect(0,e,512,1)})}function Lx(){let n=[],e=[],t=[],s=[[.128,.392,0],[.14,.359,.006],[.154,.325,.011],[.17,.278,.016],[.18,.231,.02],[.182,.21,.021],[.17,.208,.012]],r=[0,.3,.63,.92,1,.57,.15,0];for(let[a,[c,l,h]]of s.entries())for(let u=0;u<=96;u++){let f=u/96*2*Math.PI,d=c+h*r[u%8];if(n.push(d*Math.sin(f),l+.004*r[u%8]*h/.021,.81*d*Math.cos(f)),e.push(u/96,(l-.208)/.184),a===0||u===96)continue;let g=(a-1)*97+u,x=g+96+1;t.push(g,x,g+1,x,x+1,g+1)}let o=new at;return o.setAttribute("position",new Xe(n,3)),o.setAttribute("uv",new Xe(e,2)),o.setIndex(t),o.computeVertexNormals(),o}function Af(){let n=Px(),e=ge(is.rib,{roughness:.88}),t=ge(is.shirt,{roughness:.88}),i=ge("#bd9b7a",{roughness:.74}),s=ge("#cbaa88",{roughness:.7}),r=ge("#60422f",{roughness:.82}),o=ge(is.lace,{roughness:.86}),a=_l("boot-snowflake",c=>{c.scale(2,1),ra(c,128,128,105,is.lace)});return a.transparent=!0,a.depthWrite=!1,{torso(c,l){ie(c,l([[0,.375],[.134,.375],[.142,.389],[.139,.421],[.127,.472],[.111,.503],[.064,.523],[.048,.524],[0,.523]]),n,[0,0,0],[0,0,0],[1,1,.8]).name="Avery Christmas shirt",ie(c,new Et(.053,.006,8,36),e,[0,.521,0],[Math.PI/2,0,0],[1,.8,1]);let h=ie(c,Lx(),Ix());return h.name="Avery Christmas plaid skirt",h},sleeve(c,l){ie(c,l([[0,-.089],[.047,-.089],[.052,-.08],[.053,-.027],[.047,.013],[.032,.034],[0,.04]],22),t,[0,0,0],[0,0,0],[1,1,1.04]),ie(c,new Et(.047,.006,8,22),e,[0,-.083,0],[Math.PI/2,0,0],[1,1.04,1])},boots(c,l){ie(c,new Lt(.111,.021,.147,3,.009),r,[0,-.249,.024]).name="Avery Christmas boots",ie(c,new Lt(.106,.052,.139,4,.025),i,[0,-.224,.024]),ie(c,new Lt(.097,.043,.075,4,.02),s,[0,-.222,.06]),ie(c,new Lt(.087,.088,.088,4,.022),i,[0,-.176,-.004]),ie(c,new Et(.041,.004,8,24),i,[0,-.151,-.005],[Math.PI/2,0,0]);for(let[h,u]of[[-.16,.043],[-.172,.044],[-.184,.047],[-.196,.054]])for(let f of[-1,1]){let d=new oi(new A(-.023,-.004*f,0),new A(.023,.004*f,0));ie(c,new ft(d,1,.0024,6),o,[0,h,u+f*7e-4])}for(let h of[-1,1]){let u=new pt([[0,0,0],[.014,.007,0],[.026,.008,-.003],[.021,-.003,-.003],[0,0,0]].map(([f,d,g])=>new A(h*f,d,g)));ie(c,new ft(u,10,.0025,6),o,[0,-.156,.053])}ie(c,new dn(.024,.024),a,[l*.04,-.179,.036],[0,l*.68,0])}}}function Cf({countdown:n=qo(),newYear:e=["cny","lantern"].includes(hi()),newYearHeadwear:t=Ar("averyNewYearHeadwear",["clip","band"]),christmas:i=n||hi()==="xmas",christmasHeadwear:s=Ar("averyHeadwear",["bow","reindeer"])}={}){let r=e?Af():i?mf():null,o=ge("#f2c4a2",{roughness:.6}),a=ge("#503b32",{roughness:.78,side:lt}),c=ge("#22202a",{roughness:.3}),l=ge("#c0604f"),h=ge("#fdeef2",{roughness:1}),u=ge("#f58fa6",{roughness:.9}),f=new Pe,d=new Pe;f.add(d);let g=(C,L=36)=>new Bn(C.map(([G,Q])=>new ue(G,Q)),L),x=r?.torso(d,g)??_f(d,g),m=x.geometry.attributes.position,p=m.clone();for(let C=0;C<m.count;C++){let L=m.getY(C),G=ht.clamp((.4-L)/.13,0,1),Q=G*G*(3-2*G);p.setXYZ(C,m.getX(C)*(1+.045*Q),L-.078*Q,m.getZ(C)*(1+.13*Q))}x.geometry.morphAttributes.position=[p],x.updateMorphTargets(),ie(d,new Bt(.045,.05,.06,16),o,[0,.535,0]);function _(C){let L=new Pe;return L.position.set(C,.26,0),d.add(L),ie(L,new Pn(.042,.12,4,14),o,[0,-.06,0]),r?(r.boots(L,Math.sign(C)),L):(vf(L,Math.sign(C)),L)}let y=_(.062),M=_(-.062);function P(C){let L=new Pe;return L.position.set(C,.485,0),d.add(L),ie(L,new tt(.04,12,10),o),ie(L,new Pn(.034,.15,4,12),o,[0,-.1,0]),ie(L,new tt(1,14,10),o,[0,-.215,0],[0,0,0],[.036,.044,.04]),r?r.sleeve(L,g):Ef(L),L}let w=P(.118),R=P(-.118),N=new Pe;N.position.set(0,.76,0),d.add(N);let v=new Pe;N.add(v),v.scale.set(1.05,.97,1);let b=.23,F=C=>(C=ht.clamp(C,0,1),C*C*(3-2*C)),X=C=>{let L=ht.clamp(C.y/b,-1,1),G=F((-L-.02)/.52),Q=F((-L-.6)/.3),pe=G*(1-Q);return C.x*=1+.1*pe+.12*Q,C.z*=1+.04*pe+.05*Q,C},fe=new tt(b,48,32),D=fe.attributes.position;for(let C=0;C<D.count;C++){let L=X(new A(D.getX(C),D.getY(C),D.getZ(C)));D.setXYZ(C,L.x,L.y,L.z)}D.needsUpdate=!0,fe.computeVertexNormals(),ie(v,fe,o);let z=(C,L,G=b)=>X(new A(Math.sin(C)*Math.cos(L),Math.sin(L),Math.cos(C)*Math.cos(L)).multiplyScalar(G));function k(C,L,G,Q=b){let pe=z(L,G,Q);return C.position.copy(pe),C.quaternion.setFromUnitVectors(new A(0,0,1),pe.clone().normalize()),v.add(C),C}let ee=(C,L=0)=>{let G=new Pe;return G.add(C),G.rotation.z=L,G},te=[],ne=[];for(let C of[-1,1]){let L=new Ye(new tt(1,16,12),ge("#4b3430",{roughness:.76}));L.scale.set(.024,.034,.012),k(L,C*.33,-.02,b*.995),te.push(L);for(let[G,Q,pe]of[["#634638",[0,-.1,.75],[.69,.77,.26]],["#302629",[0,.02,.96],[.47,.59,.12]],["#fff9ef",[-.26,.32,1.02],[.19,.15,.1]]]){let Ee=new Ye(new tt(1,24,16),new bt({color:G}));Ee.position.set(...Q),Ee.scale.set(...pe),L.add(Ee)}{let G=[];for(let Q=0;Q<=16;Q++){let pe=Q/16;G.push(z(C*(.405+.1*pe),.015+.055*pe*pe,b+.006))}ne.push(ie(v,new ft(new pt(G),20,.0035,8,!1),c))}{let G=[],Q=[];for(let Te=0;Te<=48;Te++){let Re=Te/48,se=(Re-.5)*.054,Oe=.009*Math.sin(Math.PI*Re)-.001*Re,I=.006*Math.pow(Math.sin(Math.PI*Re),.48)*(1-.43*Re);for(let Z=0;Z<=8;Z++){let re=Z/8*2-1,ae=z(C*.33+C*se/b,.21+(Oe+I*re)/b,b+.004+.0018*(1-re*re));G.push(ae.x,ae.y,ae.z)}}for(let Te=0;Te<48;Te++)for(let Re=0;Re<8;Re++){let se=Te*9+Re,Oe=se+8+1;Q.push(se,Oe,se+1,Oe,Oe+1,se+1)}let xe=new at;xe.setAttribute("position",new Xe(G,3)),xe.setIndex(Q),xe.computeVertexNormals(),ie(v,xe,new bt({color:"#49352e",side:lt}))}{let G=[],Q=[],pe=[];for(let I=0;I<=12;I++){let Z=I/12;for(let re=0;re<=48;re++){let ae=re*2*Math.PI/48,Ie=.041*Z*Math.cos(ae),We=.025*Z*Math.sin(ae),Je=z(C*.55+Ie/b,-.2+We/b,b+.0015);G.push(Je.x,Je.y,Je.z),Q.push(.5+.5*Z*Math.cos(ae),.5+.5*Z*Math.sin(ae))}}for(let I=0;I<12;I++)for(let Z=0;Z<48;Z++){let re=I*49+Z,ae=re+48+1;pe.push(re,ae,re+1,ae,ae+1,re+1)}let Te=new at;Te.setAttribute("position",new Xe(G,3)),Te.setAttribute("uv",new Xe(Q,2)),Te.setIndex(pe);let Re=document.createElement("canvas");Re.width=Re.height=128;let se=Re.getContext("2d"),Oe=se.createRadialGradient(64,64,0,64,64,64);Oe.addColorStop(0,"rgba(239,128,133,0.48)"),Oe.addColorStop(.45,"rgba(239,128,133,0.30)"),Oe.addColorStop(1,"rgba(239,128,133,0)"),se.fillStyle=Oe,se.fillRect(0,0,128,128),ie(v,Te,new bt({map:new Ut(Re),transparent:!0,depthWrite:!1,side:lt}))}ie(v,new tt(1,14,10),o,[C*b*1,-.035,0],[0,0,0],[.028,.046,.036])}{let C=new Mt;C.moveTo(-.016,-.018),C.quadraticCurveTo(-.019,-.018,-.017,-.013),C.lineTo(-.003,.023),C.quadraticCurveTo(0,.028,.003,.023),C.lineTo(.017,-.013),C.quadraticCurveTo(.019,-.018,.014,-.018),C.closePath();let L=new Ye(new $t(C,{depth:.007,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12}),ge("#dc925e"));L.scale.set(.85,.85,.85),k(L,0,-.15,b*.997)}let de;{let C=Math.PI*.62,L=new Ye(new Et(.036,.0052,8,20,C),l);L.rotation.z=Math.PI+(Math.PI-C)/2,de=k(ee(L),0,-.24,b*.994)}let{mouths:le,smileEyes:ye,calmEyes:J}=$o({originalMouth:de,P:z,HR:b,face:v,mInk:c,mouthPitch:-.24,lashes:!0}),he=C=>(C=Math.max(0,Math.min(1,C)),C*C*(3-2*C));function Ce(C){let L=Math.abs(C),G=[[0,.49],[.45,.48],[.72,.43],[.95,.31],[1.18,-.1],[1.5,-.43],[2.2,-.56],[Math.PI,-.58]],Q=-.58;for(let pe=1;pe<G.length;pe++)if(L<=G[pe][0]){Q=G[pe-1][1]+(G[pe][1]-G[pe-1][1])*he((L-G[pe-1][0])/(G[pe][0]-G[pe-1][0]));break}return Q+(1-he(L/1))*(.065*Math.sin(3*C+.4)+.025*Math.cos(7*C))+.045*he((L-1)/.6)*Math.cos(6*C)}{let C=[],L=[];for(let Ee=0;Ee<=96;Ee++){let xe=-Math.PI+2*Math.PI*Ee/96,Te=Ce(xe);for(let Re=0;Re<=32;Re++){let se=Re/32,Oe=Te+(Math.PI/2-Te)*se,I=.018+.082*he(se/.12),Z=.023*Math.sin(Math.PI*se)*Math.cos(9*xe+3*se),ae=he((Math.abs(xe)-.95)/1.5)*Math.pow(Math.sin(Math.PI*se),.8)*(.095+.025*Math.cos(11*xe+2.4*se)),Ie=xe+.48*se,We=.014*Math.sin(Math.PI*se)*Math.cos(18*Ie),Qe=.033*(1-he(Math.abs(xe)/1.4))*Math.sin(Math.PI*se)*Math.cos(5*(xe+.65*se)),we=b*(1+I+Z+ae+We+Qe),U=z(xe,Oe,we);C.push(U.x,U.y,U.z)}}for(let Ee=0;Ee<96;Ee++)for(let xe=0;xe<32;xe++){let Te=Ee*33+xe,Re=Te+32+1;L.push(Te,Re,Te+1,Re,Re+1,Te+1)}let pe=new at;pe.setAttribute("position",new Xe(C,3)),pe.setIndex(L),pe.computeVertexNormals(),ie(v,pe,a)}function Ne(C,L,G,Q,pe){let Ee=[],xe=[];for(let Oe=0;Oe<=40;Oe++){let I=Oe/40,Z=C+(G-C)*I,re=L+(Q-L)*I,ae=pe*Math.pow(Math.sin(Math.PI*I),.65);for(let Ie=0;Ie<=20;Ie++){let We=Ie/20*2-1,Je=Z+We*ae,Qe=b*(1.095+.065*Math.sin(Math.PI*I)*Math.sqrt(Math.max(0,1-We*We))),we=z(Je,re,Qe);Ee.push(we.x,we.y,we.z)}}for(let Oe=0;Oe<40;Oe++)for(let I=0;I<20;I++){let Z=Oe*21+I,re=Z+20+1;xe.push(Z,re,Z+1,re,re+1,Z+1)}let se=new at;se.setAttribute("position",new Xe(Ee,3)),se.setIndex(xe),se.computeVertexNormals(),ie(v,se,a)}let{band:Me,ears:Ge}=Mf(b);v.add(Me);let ze=new Pe;k(ze,.72,.65,b*1.08),ze.rotation.z=-.25,ie(ze,new tt(1,20,14),h,[0,0,.014],[0,0,0],[.038,.03,.014]);for(let C of[-1,1])ie(ze,new tt(1,14,10),h,[C*.017,.037,.012],[0,0,-C*.22],[.012,.027,.009]),ie(ze,new tt(1,12,8),u,[C*.017,.038,.02],[0,0,-C*.22],[.006,.017,.004]),ie(ze,new tt(.004,10,8),c,[C*.012,.003,.027]);ie(ze,new tt(.004,10,8),u,[0,-.009,.028]);let Ue=tf(["\u5154\u593E","\u5154\u8033"]);Me.visible=!e&&!i&&Ue==="\u5154\u8033",ze.visible=!e&&!i&&Ue==="\u5154\u593E";let ke=Me.visible?Me:ze,H=n?Xo():e?wf():null,_e;if(e){v.add(H),H.visible=t==="band",H.userData.keep=1,_e=new Pe,_e.userData.keep=1;let C=Rf({suspension:!1});C.position.set(-.014,.035,.006),C.scale.set(1.15,1.15,.16),_e.add(C),ie(_e,new fn(.082,.009,.006),ge("#d8aa56"),[0,0,.006]);let L=new Mt;for(let G=0;G<8;G++){let Q=G*Math.PI/4,pe=G%2?.006:.019,Ee=.031+Math.cos(Q)*pe,xe=.005+Math.sin(Q)*pe;G?L.lineTo(Ee,xe):L.moveTo(Ee,xe)}L.closePath(),ie(_e,new $t(L,{depth:.002,bevelEnabled:!1}),ge("#e8b44d"),[0,0,.008]),k(_e,.72,.83,b*1.105),_e.visible=t!=="band",ke=t==="band"?H:_e}n&&(v.add(H),Me.visible=!1,ze.visible=!1,ke=H),!n&&!e&&i&&(s==="reindeer"?(ke=na("reindeer"),ke.scale.set(1.05,1,1.04),ke.position.set(0,.016,.011),v.add(ke)):(ke=k(pf(),.72,.65,b*1.1),ke.rotateZ(-.21)));let oe=[...new Set(Object.values(le)),...ye,...J,...te,...ne];for(let C of oe)C.userData.keep=1,C.traverse(L=>{L.userData.noMerge=1,L.userData.keep=1});let j="\u539F\u7248",Se=jo(C=>{j=C;for(let G of J)G.visible=C==="\u9589\u773C";let L=C==="\u5FAE\u7B11"||C==="\u958B\u5FC3\u5927\u7B11";for(let G of new Set(Object.values(le)))G.visible=G===le[C];for(let G of ye)G.visible=L&&C!=="\u9589\u773C";for(let G of ne)G.visible=!L&&C!=="\u9589\u773C";for(let G of te)G.visible=!L&&C!=="\u9589\u773C"}),ce=0,T=2;Jo([w,R],[y,M],x);let E=Zo(f,{avery:!0},.98,tl*.8);return E.react=Se.react,E.setHeadwear=C=>{e&&(H.visible=C==="band",_e.visible=C!=="band")},E.anim=(C,L)=>{ce+=C,H?.userData.animate?.(ce,L.walk);let G=L.walk,Q=L.wave,pe=G?Math.sin(L.ph):0;y.rotation.x=pe*.5,M.rotation.x=-pe*.5,d.position.y=G?Math.abs(Math.cos(L.ph))*.02:Math.sin(ce*2)*.004,d.rotation.z=G?Math.sin(L.ph)*.03:0,x.rotation.y=G?Math.sin(L.ph)*.06:0,w.rotation.x=-pe*.45,w.rotation.z=.2,R.rotation.x=Q?-.5:pe*.45,R.rotation.z=Q?-2.2+Math.sin(ce*9)*.3:-.2,N.rotation.z=Q?Math.sin(ce*4.5)*.05:0,N.rotation.y=G||Q?0:Math.sin(ce*.6)*.12;let Ee=G?Math.sin(L.ph*2)*.05:Math.sin(ce*2)*.015;Ge[0].rotation.x=Ee,Ge[1].rotation.x=Ee*.8,T-=C;let xe=T<0;T<-.12&&(T=2.5+Math.random()*2.5);for(let Te of te)Te.scale.y=xe?.004:.034},Ko(E,{body:d,head:N,arms:[w,R],legs:[y,M],skin:o,avery:!0,expressions:Se,face:v,headwear:ke,radius:b,dress:x}),E}var xn=n=>document.querySelector(n),oa=xn("main"),yn=new Ao,Jn=new Fs(-1,1,1,-1,.01,40),qs=new mr({antialias:!0,precision:"highp"}),Ys=new Wo(Jn,qs.domElement);oa.append(qs.domElement);qs.setPixelRatio(Math.min(2,devicePixelRatio));Ys.enablePan=!1;Ys.maxPolarAngle=1.54;Ys.minZoom=.6;Ys.maxZoom=4;var{sin:Ct,cos:Ot,PI:Hi}=Math,pn=(...n)=>new A(...n),Ii=(n,e,t)=>ht.smoothstep(t,n,e),Lf=new Oo(16773333,2.1);Lf.position.set(-3,6,4);yn.add(Lf,new No(16776190,16772051,1.65));yn.background=new ot(12183278);yn.fog=new Ro(13495274,.105);function bn(n,e=0,t=0,i=0){let s=new Pe;return n.add(s),s.position.set(e,t,i),s}var Hx=new tt(1,16,12),El=new Map;function Ht(n,e,t,i,s,r,o=r,a=r,c=Hx){El.has(e)||El.set(e,e.isMaterial?e:new It({color:e}));let l=new Ye(c,El.get(e));return l.scale.set(r,o,a),l.position.set(t,i,s),n.add(l),l}var Pf=[7649152,5347700,10144889],Hf=[16746086,16775391,16758182];Ht(yn,11982988,0,-.15,0,25,.15,25);function Ml(n,e,t,i,s,r){let o=bn(n,e,t,i);for(let a=0;a<5;a++){let c=a*1.257;Ht(o,r,s*Ct(c),s*Ot(c),0,s*.78,s,s*.54).rotation.z=-c}return Ht(o,16761675,0,0,s*.4,s*.68),o}for(let n=0;n<36;n++){let e=n*Hi/18,t=1.4*Ct(e),i=1.4*Ot(e);Ht(yn,Pf[n%3],t,0,i,.28,.19+.09*Ct(n*7),.28),n%3===0&&i<-.6&&(Ht(yn,9792329,t,.29,i,.055,.54,.055),Ht(yn,Pf[(n+1)%3],t,.82+.14*Ct(n),i,.37,.46,.37)),Ht(yn,5802321,1.12*Ct(e),.017,1.12*Ot(e),.005,.036,.005);let s=Ml(yn,1.12*Ct(e),.045,1.12*Ot(e),.027,Hf[n%3]);s.rotation.y=e+Hi,s.rotation.x=-.5}for(let n=0;n<16;n++){let e=n*2.4;Ht(yn,10209141,.47*Ct(e),0,.47*Ot(e),.048,.004,.019).rotation.y=e}var Df=new Map;await Promise.all("dress cotton waist legs print glow256 glow64 orbit twill glow128".split(" ").map(async n=>{let e=new Image;e.src="./"+n+".png";try{await e.decode(),Df.set(n,e)}catch{}}));window.preTex=(n,e)=>{let t=new gn(Df.get(n)||e);return t.needsUpdate=!0,t.anisotropy=1,t};var Uf={christmas:!1,newYear:!1,countdown:!1},Li=Cf(Uf),os=uf(Uf);for(let n of[Li,os]){yn.add(n.obj);let e=n.r,t=e.hula=bn(e.body),i=e.sk=bn(t,0,.36,0);e.costume=[],n.obj.traverse(s=>{let r=s.material;if(s.userData.averySleeve){let c=r.clone();c.color.set(16740424),e.costume.push([s,r,c]);return}if(!r?.map||!r.map.image?.src)return;let o=r.map.image.src.split("/").pop().split(".")[0];if(!["dress","cotton","print","legs","waist"].includes(o))return;let a=r.clone();a.bumpMap=null,o==="print"?a.visible=!1:o==="legs"||o==="waist"?(a.map=null,a.color.set(15121532)):(a.map=null,a.color.set(n===Li?16740424:2664608)),e.costume.push([s,r,a])}),e.fronds=[];for(let s=0;s<32;s++){let r=s*Hi/16,o=bn(i,.136*Ct(r),0,.136*Ot(r));o.rotation.y=r;let a=bn(o);e.fronds.push(a),Ht(a,[3703904,7716197,5022553,12048728][s%4],0,-.115,0,.032,.134,.012)}Ht(i,16628041,0,0,0,.158,.028,.158);for(let s=0;s<9;s++){let r=(s-4)*.345,o=.067*Ct(r),a=.502-.088*Ot(r),c=(n===Li?.108:.113)+.018*Ot(r);Ml(t,o,a,Math.sqrt(c*c-o*o)*(n===Li?1:.8)+.008,.0115,Hf[s%3]).rotation.y=.46*Ct(r)}Ml(i,.09,0,.134,.024,16741462)}var If=Ht(yn,9615991,0,5e-4,0,.123,.002,.073),Xs=Li.r.rigs[1].palm,aa=bn(Xs),bl=bn(aa),XE=Li.r.skin,Ir=bn(os.r.body);for(let n=0;n<9;n++)Ht(Ir,n%2?16760119:16774573,0,0,0,.011,.028,.011,new Do(1));var Dx=Array.from({length:6},(n,e)=>Ht(bl,16762913,.014*Ot(e*2.4),.043,.002+.012*Ct(e*2.4),.008,.006,.009)),Di=bn(yn),rs=bn(Di,0,.04,0),Zs=bn(rs,0,.022,.025),Nf=[];Ht(rs,4688830,0,0,0,.034,.033,.052);Ht(rs,16770723,0,-.006,.014,.031,.029,.04);Ht(Zs,5479884,0,0,0,.034,.033,.034);Ht(Zs,16772816,0,-.009,.012,.032,.023,.026);Ht(Zs,16227376,0,-.005,.041,.009,.022,.009,new Yn(1,1,10)).rotation.x=Hi/2;for(let n of[-1,1]){Ht(Zs,2108482,.022*n,.003,.025,.006),Ht(Zs,16777215,.024*n,.005,.029,.002),Ht(rs,2447749,n*.009,.006,-.052,.012,.008,.044).rotation.x=.24;let e=bn(rs,.027*n,.009,-.006);Nf.push(e),Ht(e,2584222,.033*n,0,0,.045,.009,.025);for(let t=0;t<3;t++)Ht(e,5414350,.061*n,0,-.02+t*.015,.03,.006,.009);Ht(Di,15308856,n*.012,.012,0,.003,.013,.003),Ht(Di,15308856,n*.012,.003,.003,.004,.003,.012)}Di.scale.setScalar(.58);var ss=bn(os.r.body),Ux=new Bn([[0,-.1],[.023,-.1],[.024,-.09],[.015,-.085],[.015,.087],[.018,.14],[.032,.26],[.036,.36],[.036,.421],[.032,.43],[0,.432]].map(n=>new ue(...n)),24);Ht(ss,15050588,0,0,0,1,1,1,Ux);function la(n,e,t,i){Ht(ss,i,0,n,0,1,1,1,new Bt(e,e,t,20))}la(-.004,.016,.16,2378839);la(.354,.0369,.026,12075058);la(.382,.037,.012,16773067);la(-.094,.025,.014,2312024);var Nx=pn(0,1,0);function Ox(n){let{body:e,head:t,legs:i,knees:s,ankles:r,rigs:o,poseHand:a}=os.r,c=(k,ee)=>Ii(k,ee,n),l=c(.12,1.06)-c(11.16,11.92),h=c(2.38,2.96)-c(9.39,10.1),u=c(2.85,3.7)-c(8.25,9.32),f=c(4.03,4.86)-c(5.1,5.58),d=c(4.6,5.23)-c(8.05,8.85),g=c(4.29,4.81)-c(4.88,5.21)+c(7.96,8.21)-c(8.33,8.85),x=c(5.09,5.69)-c(7.1,8.26),m=c(5.24,5.94)-c(7,8.3),p=c(5.77,6.43)-c(6.94,8.42),_=-.39*u-.21*f+1.49*m;e.rotation.y=_,e.position.x=-.035*f+.042*x,e.position.y=-.035*h-.011*f+.009*p,t.rotation.y=1.05*u-_*.88,t.rotation.x=.07*u,t.rotation.z=0,i.forEach((k,ee)=>{let te=ee?-1:1,ne=.064*te,de=-.17*u+.91*x,le=ne*Ot(de),ye=-ne*Ct(de);k.position.set(le*Ot(_)-ye*Ct(_),.26,le*Ct(_)+ye*Ot(_));let J=te*(.064+.026*h)+(ee?0:.05*d)-le-e.position.x,he=-.203-e.position.y+(ee?.014*x:.046*g),Ce=-ye,Ne=pn(J,he,Ce),Me=Ne.length(),Ge=Ne.normalize(),ze=pn(Ct(de),0,Ot(de));ze.addScaledVector(Ge,-Ge.dot(ze)).normalize();let Ue=ht.clamp((Me*Me+.12**2-.083**2)/(2*Me),0,.12),ke=Ge.clone().multiplyScalar(Ue).addScaledVector(ze,Math.sqrt(.12**2-Ue*Ue)),H=Ge.multiplyScalar(Me).sub(ke),_e=pn(0,-1,0),oe=new kt().setFromUnitVectors(_e,ke.normalize()),j=new kt().setFromUnitVectors(_e,H.normalize());k.quaternion.copy(e.quaternion).invert().multiply(oe),s[ee].quaternion.copy(oe).invert().multiply(j),r[ee].quaternion.copy(j).invert().multiply(new kt().setFromEuler(new Ns(ee?.31*x:0,ee?.94*x:.38*d,0,"YXZ")))});let y=n>9.32?Math.max(.2,2.95-(n-9.32)*1.08):n,M=[[0,-.184,.429,.17,-.31,.94,.12],[1.08,-.184,.429,.17,-.31,.94,.12],[1.65,-.198,.454,.176,-.49,.84,.21],[2.17,-.179,.395,.18,-.92,.35,.24],[2.95,0,.411,.142,-.74,.28,.68],[3.7,-.026,.476,.156,-.79,.573,.23],[4.91,-.035,.49,.143,-.77,.59,.24],[5.23,-.035,.487,.145,-.82,.52,.22],[5.48,-.024,.442,.152,-.946,.23,.31],[5.72,0,.404,.155,-.58,-.145,.8],[5.92,.024,.423,.156,.04,-.06,1],[6.4,.021,.487,.151,.79,.48,.29],[6.95,.021,.487,.151,.79,.48,.29],[7.68,.01,.407,.15,.14,.18,.97],[8.38,0,.39,.149,-.57,.09,.82],[9.32,0,.411,.142,-.74,.28,.68]],P=M.findIndex(k=>k[0]>=y);P=Math.max(1,P);let w=M[P-1],R=M[P],N=(y-w[0])/(R[0]-w[0]),v=w.map((k,ee)=>{let te=R[0]-w[0],ne=M[P-2]||w,de=M[P+1]||R;return k+(R[ee]-k)*N*N*(3-2*N)+te*N*(1-N)*((1-N)*(R[ee]-ne[ee])/(R[0]-ne[0])-N*(de[ee]-k)/(de[0]-w[0]))}),b=pn(...v.slice(1,4)),F=pn(...v.slice(4)).normalize(),X=c(1.24,1.52)-c(10.55,10.83);if(ss.visible=X>0,ss.scale.setScalar(X),Ir.visible=X>0&&X<1,Ir.children.forEach((k,ee)=>{let te=ee*2.4,ne=.045+.095*X;k.position.set(ne*Ot(te),ne*Ct(te),.045),k.rotation.z=te,k.scale.set(.012,.027,.012).multiplyScalar(Ct(Hi*X))}),ss.quaternion.setFromUnitVectors(Nx,F),h>.001){let k=b.clone();for(let ee=0;ee<6;ee++)for(let te=0;te<2;te++){let ne=o[te].arm.position.clone().addScaledVector(F,te?-.035:.035);k.sub(ne).clampLength(0,.215).add(ne)}b.lerp(k,h)}let fe=b.clone().addScaledVector(F,.035),D=b.clone().addScaledVector(F,-.035);a(o[1],fe,l,!0),a(o[0],D,h,!0);let z=e.worldToLocal(o[1].palm.getWorldPosition(pn()));Ir.position.copy(z),ss.position.copy(z).addScaledVector(F,-.035*X),xn("#phase").textContent=n<1.22?"\u4F38\u624B\u7A7A\u6293":n<2.1?"\u8B8A\u51FA\u7403\u68D2":n<4?"\u63E1\u68D2\u7AD9\u7A69":n<5.2?"\u84C4\u529B\u8DE8\u6B65":n<5.94?"\u8F49\u9AD6\u63EE\u68D2":n<7.15?"\u9806\u52E2\u6536\u68D2":n<9.5?"\u56DE\u5230\u9810\u5099\u59FF\u52E2":"\u6536\u68D2\u653E\u9B06"}function Fx(n,e){n.r.hula.visible=e;for(let[t,i,s]of n.r.costume)t.material=e?s:i}var At=0,_t=0,ca=!1,Tl=!1;function Of(){let n=oa.clientWidth,e=oa.clientHeight,t=Math.max(At===3?.42:At===2?.45:At===1?.4:.35,(At===3?.39:.31)*e/n);Jn.top=t,Jn.bottom=-t,Jn.right=t*n/e,Jn.left=-Jn.right,Jn.updateProjectionMatrix(),qs.setSize(n,e)}new ResizeObserver(Of).observe(oa);function Ff(){let n=At===2?.36:At===1?.302:At===3?.31:.26;Ys.target.set(0,n,0),Jn.position.set(At===3?-.22:At?-.11:.26,n+(At?.14:.19),.68),Jn.zoom=1,Ys.update(),Of()}function Bx(n){let e=At>=2?os:Li,{body:t,head:i,legs:s,knees:r,ankles:o,poseHand:a,rigs:c,sk:l,fronds:h,dress:u}=e.r,f=(ye,J)=>Ii(ye,J,_t),d=At===1||At===2,g=d?f(1.47,2.1)-f(9.18,9.64):f(.25,1.55)-f(10.35,11.8),x=f(.24,1.55)-f(10.32,11.68),m=(_t-1)*Hi*(At===2?1.22:1.48),p=Ct(m),_=Ot(m),y=_t<6?_t:_t-9.55,M=d&&y>.53&&y<1.17?Ct(Hi*(y-.53)/.64):0,P=d?.46*(Ii(.09,.41,y)-Ii(.41,.57,y))+.32*(Ii(1.1,1.23,y)-Ii(1.23,1.46,y)):0,w=P+g*(At?.35+.14*Ot(2*m):0);e.obj.position.y=.085*M,If.scale.x=.123-.042*M,If.scale.z=.073-.027*M,e.anim(n,{ph:_t,walk:!1,face:At&&At!==3?"smile":"normal"}),t.position.set(0,-.203*(1-Ot(w)),0),t.rotation.set(0,0,0);let R=At?g*p*.21:0;if(t.position.x=.203*Ct(R)*Ot(w),t.position.y-=.203*(1-Ot(R))*Ot(w),s.forEach((ye,J)=>{ye.rotation.set(-w,0,-R,"ZXY"),r[J].rotation.set(2*w,0,0),o[J].rotation.set(-w,0,R)}),u&&(u.scale.z=1,u.morphTargetInfluences[0]=0),Fx(e,d&&_t>=.85&&_t<10.4),ss.visible=Ir.visible=!1,At===3){Ox(_t<9.32?_t:_t-zf);return}if(i.rotation.set(At?.065*_*g:.34*x,At?.3*p*g:-.45*x,At?-.14*p*g:.075*x),At){l.rotation.y=.26*_*g,l.rotation.z=.12*p*g,h.forEach((ye,J)=>ye.rotation.x=-.57-.09*Ct(m+J*.3)*g);for(let ye=0;ye<2;ye++){let J=ye?-1:1,he=m+ye*.55,Ce=At===2?.48+.094*Ct(he*.5):.45+.078*Ot(he),Ne=.14*J+.135*Ct(he),Me=.163+.018*Ot(he);a(c[ye],M?pn(J*.286,.42,.085):pn(Ne,Ce,Me),Math.max(g,M*M),!0)}xn("#phase").textContent=_t<.53?"\u5C48\u819D\u6E96\u5099":_t<1.47?"\u8DF3\u8D77\u63DB\u821E\u8863":_t<9.18?At===1?"\u5DE6\u53F3\u64FA\u81C0\u30FB\u96D9\u624B\u756B\u6D6A":"\u8E0F\u62CD\u64FA\u81C0\u30FB\u62AC\u624B\u8FCE\u98A8":_t<10.08?"\u6536\u52E2":_t<11.05?"\u8DF3\u8D77\u63DB\u56DE\u65E5\u5E38\u670D":"\u5B8C\u6210";return}a(c[1],pn(-.198,.405,.173),x,!0),aa.visible=x>.001,aa.scale.setScalar(x),bl.scale.setScalar(f(1.66,2.09)),i.rotation.x=.47*x;let N=f(2.15,4.2),v=f(8.25,10.15),b=1-N+v,F=Xs.getWorldPosition(pn()),X=F.clone().sub(c[1].forearm.getWorldPosition(pn())).normalize(),fe=Xs.getWorldScale(pn()).x,D=F.clone().addScaledVector(X,-.083*fe);D.y+=.032*fe;let z=bl.localToWorld(pn(0,.043,.002)).sub(D),k=Math.atan2(z.x,z.z);Di.position.copy(D).add(pn(-.86*(1-N)-.96*v,.39*b+.075*Ct(Hi*b),.19*b)),Di.rotation.y=k+.8*(1-N)-1.65*f(8.25,8.96),Di.visible=_t>2&&_t<10.3;let ee=1-f(4.05,4.55)+f(7.95,8.36);Nf.forEach((ye,J)=>ye.rotation.set(0,(J?1:-1)*1.48*(1-ee),(J?1:-1)*(-.17*(1-ee)+ee*Ct(_t*35)*.97),"YXZ"));let te=0;Dx.forEach((ye,J)=>{let he=_t-4.8-J*.49;te+=Ii(0,.2,he)-Ii(.22,.42,he),ye.visible=he<.21});let ne=Math.hypot(z.x,z.z)/.58,de=.04-z.y/.58;rs.rotation.x=.44*te;let le=Math.asin(ht.clamp((de+.022*Ot(.44)-.025*Ct(.44))/.0632,-1,1));Zs.rotation.x=(le-.44-.079)*te+.09*Ct(6*_t)*(1-te),rs.position.z=te*(ne-.025*Ot(.44)-.022*Ct(.44)-.0632*Ot(le)),xn("#phase").textContent=_t<1?"Avery \u4F38\u624B":_t<2.15?"\u6E96\u5099\u5C0F\u7C73":_t<4.3?"\u5C0F\u9CE5\u98DB\u4F86":_t<8.25?"\u5544\u98DF\u5C0F\u7C73":_t<10?"\u5C0F\u9CE5\u98DB\u8D70":"\u6536\u624B"}function ha(n){ca=n,xn("#play").textContent=n?"\u7E7C\u7E8C":"\u66AB\u505C"}function Bf(n){At=n,_t=0,ha(!1),Li.obj.visible=n<2,os.obj.visible=n>=2,Di.visible=aa.visible=!1,Xs.rotation.x=0,Xs.children[0].rotation.z=0,Xs.children[0].scale.set(.036,.044,.04),document.querySelectorAll("nav button").forEach((e,t)=>e.classList.toggle("on",n===t)),Ff()}document.querySelectorAll("nav button").forEach((n,e)=>n.onclick=()=>Bf(e));var zf=9.32-2.95,vl=()=>At===3?12+zf:12;xn("#reset").onclick=Ff;xn("#again").onclick=()=>{_t=0,ha(!1)};xn("#play").onclick=()=>ha(!ca);xn("#slow").onclick=()=>xn("#slow").classList.toggle("on",Tl=!Tl);xn("input").oninput=n=>{ha(!0),_t=+n.target.value};Bf(0);var zx=new Fo;qs.setAnimationLoop(()=>{let n=Math.min(.07,zx.getDelta())*(Tl?.35:1);ca||(_t=(_t+n)%vl()),Bx(ca?0:n),At>=2&&os.fit(),xn("input").max=vl(),xn("input").value=_t,xn("time").textContent=_t.toFixed(1)+" / "+ +vl().toFixed(1)+" s",qs.render(yn,Jn)});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
